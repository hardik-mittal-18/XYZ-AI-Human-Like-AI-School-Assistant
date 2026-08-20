// Analytics & Reports Deep-Dive Page — Real Database Analytics & Reporting
import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, Users, Calendar, Download, Building2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';

export const AnalyticsPage: React.FC = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await apiService.getPrincipalDashboard();
        if (res.stats) {
          setStats(res.stats);
          setStudents(res.students || []);
        }
      } catch (err) {
        console.error('Error fetching analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalytics();
  }, []);

  const totalStudents = stats?.totalStudents ?? students.length;
  const overallAttendance = stats?.overallAttendance ?? 0;
  const presentToday = stats?.presentToday ?? 0;
  const absentToday = stats?.absentToday ?? 0;
  const lateToday = stats?.lateToday ?? 0;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white font-['Outfit'] flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-purple-400" />
            <span>School-Wide Analytics & Intelligence</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Aggregated institutional trends, departmental metrics, and compliance audits
          </p>
        </div>

        <button
          onClick={() => {
            const report = JSON.stringify({ stats, students }, null, 2);
            const blob = new Blob([report], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `XYZ-School-Analytics-${new Date().toISOString().slice(0, 10)}.json`;
            a.click();
          }}
          className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Analytics Report</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400">Total Enrolled Students</div>
          <div className="text-3xl font-extrabold text-white mt-2">{totalStudents}</div>
          <div className="text-xs text-emerald-400 mt-1">Active Approved Registrations</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400">Institutional Attendance</div>
          <div className="text-3xl font-extrabold text-purple-400 mt-2">{overallAttendance}%</div>
          <div className="text-xs text-slate-400 mt-1">Live Calculated Rate</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400">Present Today</div>
          <div className="text-3xl font-extrabold text-emerald-400 mt-2">{presentToday}</div>
          <div className="text-xs text-slate-400 mt-1">{lateToday} Late Arrivals</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
          <div className="text-xs text-slate-400">Absent Today</div>
          <div className="text-3xl font-extrabold text-rose-400 mt-2">{absentToday}</div>
          <div className="text-xs text-slate-400 mt-1">Recorded Absences</div>
        </div>
      </div>

      {/* Class breakdown */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-400" />
          Class-Wise Attendance Registry
        </h2>
        <div className="divide-y divide-slate-800">
          {(stats?.classBreakdown || []).map((cls: any, i: number) => (
            <div key={i} className="py-3.5 flex items-center justify-between text-xs">
              <div>
                <div className="font-semibold text-slate-200">{cls.className}</div>
                <div className="text-slate-400 text-[11px] mt-0.5">{cls.totalStudents} Students enrolled</div>
              </div>
              <div className="text-right">
                <span className="font-bold text-white text-sm font-['Outfit']">{cls.percentage}%</span>
                <div className="text-[10px] text-slate-400">Attendance</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
