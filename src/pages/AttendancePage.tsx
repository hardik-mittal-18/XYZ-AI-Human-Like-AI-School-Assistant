// Detailed Attendance Records & Calendar View — Real Database Integration
import React, { useState, useEffect } from 'react';
import { CalendarCheck2, Filter, Download, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { AttendanceRecordItem } from '../types';

export const AttendancePage: React.FC = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState<AttendanceRecordItem[]>([]);
  const [studentAttendance, setStudentAttendance] = useState<any[]>([]);
  const [overallRate, setOverallRate] = useState<number>(0);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        if (user?.role === 'parent') {
          const res = await apiService.getParentDashboard();
          if (res.children && res.children.length > 0) {
            const child = res.children[0];
            setHistory(child.attendanceStats?.history || []);
            setOverallRate(child.attendanceStats?.overallPercentage ?? 0);
          }
        } else if (user?.role === 'student') {
          const res = await apiService.getStudentDashboard();
          if (res.attendanceStats) {
            setHistory(res.attendanceStats.history || []);
            setOverallRate(res.attendanceStats.overallPercentage ?? 0);
          }
        } else if (user?.role === 'teacher') {
          const res = await apiService.getTeacherDashboard();
          const students = res.students || [];
          setStudentAttendance(students);
          const totalDays = students.reduce((sum, student) => sum + (student.attendanceStats?.totalDays || 0), 0);
          const presentDays = students.reduce((sum, student) => sum + (student.attendanceStats?.presentDays || 0), 0);
          const lateDays = students.reduce((sum, student) => sum + (student.attendanceStats?.lateDays || 0), 0);
          setOverallRate(totalDays > 0 ? Number((((presentDays + lateDays) / totalDays) * 100).toFixed(1)) : 0);
        } else {
          const res = await apiService.getPrincipalStats();
          if (res.stats) {
            setOverallRate(res.stats.overallAttendance ?? 0);
          }
        }
      } catch (err) {
        console.error('Error fetching attendance:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, [user]);

  const filtered = history.filter(item => {
    if (filterStatus === 'all') return true;
    return item.status.toLowerCase() === filterStatus.toLowerCase();
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-['Outfit'] flex items-center gap-2.5">
            <CalendarCheck2 className="w-6 h-6 text-indigo-400" />
            <span>Official Attendance Registry</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Verified academic presence records • Academic Session 2026-2027
          </p>
        </div>

        {/* Quick Stats Pill */}
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2">
            <span className="text-xs text-slate-400">Attendance Rate:</span>
            <span className="text-sm font-bold text-indigo-400">{overallRate}%</span>
          </div>

          <button
            onClick={() => {
              const dataStr = JSON.stringify(history, null, 2);
              const blob = new Blob([dataStr], { type: 'application/json' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `attendance-export-${new Date().toISOString().slice(0, 10)}.json`;
              a.click();
            }}
            className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export Records</span>
          </button>
        </div>
      </div>

      {user?.role === 'teacher' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">Student Attendance Overview</div>
              <p className="text-xs text-slate-500 mt-1">Randomized academic attendance records for every student in your assigned classes.</p>
            </div>
            <span className="text-xs text-slate-400">{studentAttendance.length} students</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-800/70 text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="p-3">Student</th>
                  <th className="p-3">Class</th>
                  <th className="p-3">Attendance</th>
                  <th className="p-3">Present</th>
                  <th className="p-3">Absent</th>
                  <th className="p-3">Late</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {studentAttendance.map((student) => (
                  <tr key={student.id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-semibold text-white">{student.name}<span className="block text-[10px] text-cyan-300 font-mono">{student.admission_no}</span></td>
                    <td className="p-3">{student.class_name}-{student.section_name || '-'}</td>
                    <td className="p-3 font-bold text-emerald-400">{student.attendanceStats?.overallPercentage ?? 0}%</td>
                    <td className="p-3 text-emerald-300">{student.attendanceStats?.presentDays ?? 0}</td>
                    <td className="p-3 text-rose-300">{student.attendanceStats?.absentDays ?? 0}</td>
                    <td className="p-3 text-amber-300">{student.attendanceStats?.lateDays ?? 0}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <Filter className="w-4 h-4 text-slate-400" />
        <span className="text-xs text-slate-400 font-semibold mr-2">Filter:</span>
        {['all', 'present', 'absent', 'late'].map(st => (
          <button
            key={st}
            onClick={() => setFilterStatus(st)}
            className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase transition-all cursor-pointer ${
              filterStatus === st
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
            Attendance Logs ({filtered.length} entries)
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500 text-xs animate-pulse">
            Loading attendance records...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-500 text-xs">
            No attendance records recorded for this filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/60 text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-3.5 pl-4">Date</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Class / Section</th>
                  <th className="p-3.5 pr-4">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {filtered.map(row => (
                  <tr key={row.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3.5 pl-4 font-mono text-slate-300">{row.date}</td>
                    <td className="p-3.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          row.status === 'PRESENT'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : row.status === 'LATE'
                            ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                            : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {row.status === 'PRESENT' && <CheckCircle2 className="w-3 h-3" />}
                        {row.status === 'LATE' && <Clock className="w-3 h-3" />}
                        {row.status === 'ABSENT' && <AlertCircle className="w-3 h-3" />}
                        <span>{row.status}</span>
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-400">
                      {row.class_name ? `${row.class_name} - ${row.section_name || 'A'}` : '—'}
                    </td>
                    <td className="p-3.5 pr-4 text-slate-400">{row.remarks || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
