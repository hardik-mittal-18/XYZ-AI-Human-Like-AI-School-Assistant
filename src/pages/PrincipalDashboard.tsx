// Principal & School Management Dashboard — Real Database Integration, Approvals, Fee Structures & Zero Demo Accounts
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart4,
  Users,
  CalendarCheck2,
  TrendingUp,
  ShieldCheck,
  Building2,
  Bot,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  GraduationCap,
  Briefcase,
  AlertCircle,
  RefreshCw,
  RotateCcw,
  Search,
  UserPlus,
  Receipt,
  Building,
  Bus,
  ShieldAlert,
  Layers,
  PlusCircle,
  IndianRupee
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { SchoolAnalyticsData, RegistrationRequest, AuditLogItem } from '../types';

export const PrincipalDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<SchoolAnalyticsData | null>(null);
  const [registrations, setRegistrations] = useState<RegistrationRequest[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [allocations, setAllocations] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'approvals' | 'students' | 'faculty' | 'allocations' | 'fees' | 'audit'>('overview');
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [sectionFilter, setSectionFilter] = useState('all');

  // Class Allocation Form States
  const [allocTeacherId, setAllocTeacherId] = useState('');
  const [allocClassName, setAllocClassName] = useState('Class 10');
  const [allocSectionName, setAllocSectionName] = useState('A');
  const [allocSubjectName, setAllocSubjectName] = useState('Mathematics');
  const [allocAcademicYear, setAllocAcademicYear] = useState('2026-2027');
  const [isAllocating, setIsAllocating] = useState(false);

  // Fee Structure Form States
  const [feeStudentId, setFeeStudentId] = useState('');
  const [feeType, setFeeType] = useState<'SEMESTER' | 'HOSTEL' | 'TRANSPORT' | 'FINE'>('SEMESTER');

  // Semester Fee State
  const [semAcademicYear, setSemAcademicYear] = useState('2025-2026');
  const [semYearOfStudy, setSemYearOfStudy] = useState('1');
  const [semNumber, setSemNumber] = useState('1');
  const [semAmount, setSemAmount] = useState('65000');
  const [semConcession, setSemConcession] = useState('5000');

  // Hostel Fee State
  const [hostelCampus, setHostelCampus] = useState('South Campus Block C');
  const [hostelRoomType, setHostelRoomType] = useState('2-Bed AC');
  const [hostelRent, setHostelRent] = useState('28000');
  const [hostelReg, setHostelReg] = useState('2000');
  const [hostelElec, setHostelElec] = useState('3000');
  const [hostelMess, setHostelMess] = useState('18000');
  const [hostelWaiver, setHostelWaiver] = useState('0');

  // Transport Fee State
  const [transRoute, setTransRoute] = useState('Route 14 - Metro Junction to University');
  const [transPickup, setTransPickup] = useState('Indira Nagar Metro');
  const [transAmount, setTransAmount] = useState('12000');
  const [transWaiver, setTransWaiver] = useState('0');

  // Fine Fee State
  const [fineReason, setFineReason] = useState('Late Library Return & Laboratory Damage');
  const [fineAmount, setFineAmount] = useState('1500');

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsRes, regRes, stuRes, tchRes, allocRes, audRes] = await Promise.all([
        apiService.getPrincipalStats(),
        apiService.getPrincipalRegistrations(),
        apiService.getPrincipalStudents(),
        apiService.getPrincipalTeachers(),
        apiService.getPrincipalAllocations(),
        apiService.getAuditLogs(),
      ]);

      if (statsRes.stats) setStats(statsRes.stats);
      if (regRes.requests) setRegistrations(regRes.requests);
      if (stuRes.students) setStudents(stuRes.students);
      if (tchRes.teachers) setTeachers(tchRes.teachers);
      if (allocRes.allocations) setAllocations(allocRes.allocations);
      if (audRes.logs) setAuditLogs(audRes.logs);
    } catch (err) {
      console.error('Error loading principal data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const visibleStudents = students.filter((student: any) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesQuery = !query || [student.name, student.admission_no, student.id].some(value => String(value || '').toLowerCase().includes(query));
    const matchesClass = classFilter === 'all' || student.class_name === classFilter;
    const matchesSection = sectionFilter === 'all' || student.section_name === sectionFilter;
    return matchesQuery && matchesClass && matchesSection;
  });

  const classStructure = Array.from({ length: 12 }, (_, index) => {
    const className = `Class ${index + 1}`;
    return {
      className,
      sections: ['A', 'B', 'C'].map(sectionName => ({
        sectionName,
        count: students.filter(student => student.class_name === className && student.section_name === sectionName).length,
      })),
    };
  });

  const handleAllocateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!allocTeacherId || !allocClassName || !allocSectionName) {
      setActionNotice('Please select a faculty member, class name, and section.');
      return;
    }
    setIsAllocating(true);
    try {
      const res = await apiService.allocateTeacherClass({
        teacherId: allocTeacherId,
        className: allocClassName,
        sectionName: allocSectionName,
        subjectName: allocSubjectName,
        academicYear: allocAcademicYear,
      });
      if (res.success) {
        setActionNotice(res.message);
        loadData();
      } else {
        setActionNotice(res.message || 'Failed to allocate class.');
      }
    } catch (err: any) {
      setActionNotice(err.message || 'Allocation error.');
    } finally {
      setIsAllocating(false);
    }
  };

  const handleDeleteAllocation = async (id: string) => {
    try {
      const res = await apiService.deleteTeacherAllocation(id);
      if (res.success) {
        setActionNotice('Faculty class allocation removed successfully.');
        loadData();
      }
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleApprove = async (id: string, name: string) => {
    try {
      const res = await apiService.approveRegistration(id);
      if (res.success) {
        setActionNotice(`Approved registration for ${name}. Account is now active.`);
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleReject = async (id: string, name: string) => {
    try {
      const res = await apiService.rejectRegistration(id);
      if (res.success) {
        setActionNotice(`Declined registration for ${name}.`);
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddFeeRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feeStudentId) {
      setActionNotice('Please select a student.');
      return;
    }

    try {
      let res: any;
      if (feeType === 'SEMESTER') {
        res = await apiService.addSemesterFee({
          studentId: feeStudentId,
          academicYear: semAcademicYear,
          yearOfStudy: Number(semYearOfStudy),
          semester: Number(semNumber),
          totalAmountWithoutConcession: Number(semAmount),
          totalConcessionAmount: Number(semConcession),
        });
      } else if (feeType === 'HOSTEL') {
        res = await apiService.addHostelFee({
          studentId: feeStudentId,
          academicYear: semAcademicYear,
          yearOfStudy: Number(semYearOfStudy),
          semester: Number(semNumber),
          campusName: hostelCampus,
          roomType: hostelRoomType,
          roomRent: Number(hostelRent),
          roomRegistrationFee: Number(hostelReg),
          electricityDeposit: Number(hostelElec),
          messFee: Number(hostelMess),
          feeWaiver: Number(hostelWaiver),
        });
      } else if (feeType === 'TRANSPORT') {
        res = await apiService.addTransportFee({
          studentId: feeStudentId,
          academicYear: semAcademicYear,
          yearOfStudy: Number(semYearOfStudy),
          semester: Number(semNumber),
          routeName: transRoute,
          pickupPoint: transPickup,
          toPay: Number(transAmount),
          feeWaiver: Number(transWaiver),
        });
      } else if (feeType === 'FINE') {
        res = await apiService.addFineFee({
          studentId: feeStudentId,
          academicYear: semAcademicYear,
          yearOfStudy: Number(semYearOfStudy),
          semester: Number(semNumber),
          fineReason,
          toPay: Number(fineAmount),
        });
      }

      if (res?.success) {
        setActionNotice(`Added ${feeType} fee ledger entry successfully for student!`);
        loadData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSystemReset = async () => {
    const confirmReset = window.confirm(
      'CRITICAL WARNING: This will purge all transaction data and reset the system. Are you completely sure?'
    );
    if (!confirmReset) return;

    try {
      const res = await apiService.resetSystemData();
      if (res.success) {
        alert('System successfully reset. Please register institutional accounts afresh.');
        window.location.href = '/login';
      }
    } catch (err) {
      console.error(err);
    }
  };

  const pendingList = registrations.filter(r => r.status === 'PENDING');

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Principal Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                {user?.schoolName || 'Academic Institution'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                Principal & Chancellor Portal
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Principal: <span className="text-white font-semibold">{user?.name || 'Administrator'}</span> • Code: <span className="font-mono text-cyan-300 font-bold">{user?.schoolCode || 'SCH-101'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/chat', { state: { initialPrompt: 'Give me a comprehensive executive summary of institutional attendance, pending approvals, and fee collections.' } })}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all cursor-pointer"
          >
            <Bot className="w-4 h-4 text-white" />
            <span>Ask XYZ AI Institutional Analyst</span>
          </button>
        </div>
      </div>

      {actionNotice && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Approved Students</span>
            <GraduationCap className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-['Outfit']">
            {stats?.totalStudents ?? students.length}
          </div>
          <div className="text-xs text-slate-400 mt-2">Active Enrolled Scholars</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Faculty Roster</span>
            <Briefcase className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold text-white font-['Outfit']">
            {stats?.totalTeachers ?? teachers.length}
          </div>
          <div className="text-xs text-slate-400 mt-2">Teaching & Academic Staff</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Attendance Index</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-['Outfit']">
            {stats?.overallAttendance ?? 0}%
          </div>
          <div className="text-xs text-slate-400 mt-2">Verified Attendance Rate</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pending Registrations</span>
            <UserPlus className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-extrabold text-amber-400 font-['Outfit']">
            {pendingList.length}
          </div>
          <div className="text-xs text-slate-400 mt-2">Awaiting Principal Approval</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'overview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Institutional Overview
        </button>

        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'approvals' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <span>Approval Queue</span>
          {pendingList.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-black">
              {pendingList.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('students')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'students' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Student Registry ({students.length})
        </button>

        <button
          onClick={() => setActiveTab('faculty')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'faculty' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Faculty Directory ({teachers.length})
        </button>

        <button
          onClick={() => setActiveTab('allocations')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'allocations' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Class Allocations ({allocations.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('fees')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'fees' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Fee Structures & Billing
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'audit' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Audit Logs ({auditLogs.length})
        </button>
      </div>

      {/* 1. OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart4 className="w-4 h-4 text-indigo-400" />
                Live Student Enrollment Breakdown
              </h3>
              <div className="space-y-3">
                {students.map((st: any) => (
                  <div key={st.id} className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-white">{st.name}</div>
                      <div className="text-[11px] text-slate-400">{st.class_name}-{st.section_name} • Adm: {st.admission_no}</div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-emerald-400">{st.attendanceStats?.overallPercentage ?? 0}%</span>
                      <div className="text-[10px] text-slate-500">Attendance</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Institutional Security & Governance
              </h3>
              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700">
                  <strong className="text-white block mb-1">Zero Demo Accounts Policy:</strong>
                  All accounts are strictly linked to verified registration credentials with role-based JWT authentication and audit trails.
                </div>
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700">
                  <strong className="text-white block mb-1">HMAC-SHA256 Razorpay Verification:</strong>
                  Fee transactions are validated server-side against cryptographic signatures before updating institutional ledgers.
                </div>
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700">
                  <strong className="text-white block mb-1">Strict Rule #19 Isolation:</strong>
                  Parents have visibility strictly over student marks and faculty remarks, while raw question papers and evaluated scripts remain isolated to student examination portals.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. APPROVALS */}
      {activeTab === 'approvals' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2 font-['Outfit']">
            <UserPlus className="w-5 h-5 text-amber-400" />
            Principal Registration Approval Queue
          </h2>
          {pendingList.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              No pending registrations. All user registrations have been verified and processed.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                    <th className="p-3">Applicant Name</th>
                    <th className="p-3">Role</th>
                    <th className="p-3">Email & Contact</th>
                    <th className="p-3">Target Reference ID</th>
                    <th className="p-3">Registered At</th>
                    <th className="p-3 text-right">Decision Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-300">
                  {pendingList.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3 font-semibold text-white">{req.full_name}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-bold">
                          {req.role}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">{req.email} <br /> {req.details?.phone || '-'}</td>
                      <td className="p-3 font-mono text-cyan-300">{req.identifier_id || req.details?.linkedStudentId || '-'}</td>
                      <td className="p-3 text-slate-400">{new Date(req.created_at).toLocaleDateString()}</td>
                      <td className="p-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            onClick={() => handleApprove(req.id, req.full_name)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleReject(req.id, req.full_name)}
                            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs transition-colors cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3. STUDENTS */}
      {activeTab === 'students' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                Approved Student Roster & Class Allocation
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Students do not pick their classes during registration. Classes and sections are officially allocated by authorized faculty.
              </p>
            </div>
            <div className="text-xs px-3 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700">
              Total Enrolled: <span className="font-bold text-white">{students.length}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name, student ID, or admission no."
              className="sm:col-span-2 rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <select
              value={classFilter}
              onChange={(event) => {
                setClassFilter(event.target.value);
                setSectionFilter('all');
              }}
              className="rounded-lg bg-slate-800 border border-slate-700 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
              aria-label="Filter by class"
            >
              <option value="all">All classes</option>
              {classStructure.map(item => <option key={item.className} value={item.className}>{item.className}</option>)}
            </select>
            <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 px-3 py-2 text-xs text-cyan-200 flex items-center justify-between">
              <span>{classFilter === 'all' ? 'Visible students' : `${classFilter}${sectionFilter === 'all' ? '' : `-${sectionFilter}`} roster`}</span><strong>{visibleStudents.length}</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {classStructure.map(item => (
              <button
                key={item.className}
                type="button"
                onClick={() => {
                  setClassFilter(item.className);
                  setSectionFilter('all');
                }}
                className={`text-left rounded-lg border px-3 py-2 transition-colors ${classFilter === item.className ? 'border-cyan-500/60 bg-cyan-500/10' : 'border-slate-800 bg-slate-950/40 hover:border-slate-600'}`}
              >
                <div className="text-xs font-semibold text-white">{item.className}</div>
                <div className="mt-1 flex gap-1 text-[10px] text-slate-400">
                  {item.sections.map(section => (
                    <span
                      key={section.sectionName}
                      onClick={(event) => {
                        event.stopPropagation();
                        setClassFilter(item.className);
                        setSectionFilter(section.sectionName);
                      }}
                      className={`cursor-pointer rounded px-1 ${classFilter === item.className && sectionFilter === section.sectionName ? 'bg-cyan-500/20 text-cyan-200' : 'hover:bg-slate-800 hover:text-white'}`}
                      title={`Show ${item.className}-${section.sectionName} roster`}
                    >
                      {section.sectionName}: {section.count}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                  <th className="p-3">#</th>
                  <th className="p-3">Full Name</th>
                  <th className="p-3">Admission No</th>
                  <th className="p-3">Allocated Class & Section</th>
                  <th className="p-3">Attendance Rate</th>
                  <th className="p-3">Parent / Guardian</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {visibleStudents.map((st: any, idx: number) => {
                  const isUnallocated = !st.class_name || st.class_name === 'Unallocated' || st.class_name === '-';
                  return (
                    <tr key={st.id} className="hover:bg-slate-800/40">
                      <td className="p-3 text-slate-500">{idx + 1}</td>
                      <td className="p-3 font-semibold text-white">{st.name}</td>
                      <td className="p-3 font-mono text-cyan-300">{st.admission_no}</td>
                      <td className="p-3">
                        {isUnallocated ? (
                          <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[11px] font-semibold flex items-center gap-1.5 w-fit">
                            <Clock className="w-3 h-3 text-amber-400" />
                            Pending Faculty Allocation
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 text-[11px] font-semibold flex items-center gap-1.5 w-fit">
                            <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                            {st.class_name} - Section {st.section_name}
                          </span>
                        )}
                      </td>
                      <td className="p-3 font-bold text-emerald-400">{st.attendanceStats?.overallPercentage ?? st.attendance ?? 0}%</td>
                      <td className="p-3 text-slate-400">{st.parent_name || 'Guardian'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. FACULTY */}
      {activeTab === 'faculty' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-indigo-400" />
                Teaching Faculty & Class Assignments
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Principal-authorized teaching staff and their designated academic classes.
              </p>
            </div>
            <button
              onClick={() => setActiveTab('allocations')}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer w-fit"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Allocate Class to Teacher</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                  <th className="p-3">#</th>
                  <th className="p-3">Faculty Name</th>
                  <th className="p-3">Employee ID</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Allocated Classes & Sections</th>
                  <th className="p-3">Email & Contact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {teachers.map((tc: any, idx: number) => {
                  const teacherAllocs = allocations.filter(a => a.teacher_id === tc.id || a.teacher_id === tc.user_id);
                  return (
                    <tr key={tc.id} className="hover:bg-slate-800/40">
                      <td className="p-3 text-slate-500">{idx + 1}</td>
                      <td className="p-3 font-semibold text-white">{tc.name}</td>
                      <td className="p-3 font-mono text-indigo-300">{tc.employee_id}</td>
                      <td className="p-3">{tc.department || 'Academics'}</td>
                      <td className="p-3">
                        {teacherAllocs.length === 0 ? (
                          <span className="text-slate-500 italic text-[11px]">No classes assigned yet</span>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {teacherAllocs.map((al: any) => (
                              <span key={al.id} className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-semibold border border-indigo-500/30">
                                {al.class_name} ({al.section_name}) - {al.subject_name}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="p-3 text-slate-400">{tc.email}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 5. CLASS & SECTION ALLOCATION */}
      {activeTab === 'allocations' && (
        <div className="space-y-6">
          {/* Allocation Creation Form */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-5">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-['Outfit']">
                <Layers className="w-5 h-5 text-indigo-400" />
                Principal Class & Section Allocation Authority
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                As Principal, allocate specific classes, sections, and subjects to verified faculty members. Teachers will then admit and manage students inside their designated classes.
              </p>
            </div>

            <form onSubmit={handleAllocateClass} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Select Registered Teacher *</label>
                  <select
                    value={allocTeacherId}
                    onChange={(e) => setAllocTeacherId(e.target.value)}
                    required
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    <option value="">-- Choose Faculty Member --</option>
                    {teachers.map((tc: any) => (
                      <option key={tc.id} value={tc.id}>
                        {tc.name} ({tc.employee_id}) — {tc.department || 'Academics'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Class Name *</label>
                  <input
                    type="text"
                    required
                    value={allocClassName}
                    onChange={(e) => setAllocClassName(e.target.value)}
                    placeholder="e.g. Class 10, Class 11, Year 2 B.Tech"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Section *</label>
                  <input
                    type="text"
                    required
                    value={allocSectionName}
                    onChange={(e) => setAllocSectionName(e.target.value.toUpperCase())}
                    placeholder="e.g. A, B, C, Science, Commerce"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500 uppercase"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Teaching Subject</label>
                  <input
                    type="text"
                    value={allocSubjectName}
                    onChange={(e) => setAllocSubjectName(e.target.value)}
                    placeholder="e.g. Mathematics, AI & ML, Physics"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Academic Year</label>
                  <input
                    type="text"
                    value={allocAcademicYear}
                    onChange={(e) => setAllocAcademicYear(e.target.value)}
                    placeholder="2026-2027"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isAllocating}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <PlusCircle className="w-4 h-4" />
                    <span>{isAllocating ? 'Allocating...' : 'Allocate Class & Section'}</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Allocation Records Table */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Active Faculty Class & Section Allocations ({allocations.length})
            </h3>

            {allocations.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                No class allocations configured yet. Use the form above to assign classes and sections to teachers.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                      <th className="p-3">#</th>
                      <th className="p-3">Faculty Member</th>
                      <th className="p-3">Employee ID</th>
                      <th className="p-3">Allocated Class</th>
                      <th className="p-3">Section</th>
                      <th className="p-3">Subject</th>
                      <th className="p-3">Academic Year</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {allocations.map((al: any, idx: number) => (
                      <tr key={al.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 text-slate-500">{idx + 1}</td>
                        <td className="p-3 font-semibold text-white">{al.teacher_name}</td>
                        <td className="p-3 font-mono text-indigo-300">{al.employee_id}</td>
                        <td className="p-3 font-semibold text-cyan-300">{al.class_name}</td>
                        <td className="p-3 font-bold text-white">{al.section_name}</td>
                        <td className="p-3 text-slate-300">{al.subject_name || 'General'}</td>
                        <td className="p-3 text-slate-400 font-mono">{al.academic_year || '2026-2027'}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDeleteAllocation(al.id)}
                            className="px-2.5 py-1 rounded-lg bg-rose-600/20 text-rose-300 hover:bg-rose-600 hover:text-white border border-rose-500/30 text-xs font-semibold transition-all cursor-pointer"
                          >
                            Deallocate
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. FEE STRUCTURES & BILLING */}
      {activeTab === 'fees' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-3xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-400" />
              Institutional Fee Structure & Ledger Creation
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Add semester tuition, campus hostel accommodation, transport bus routes, or fine charges directly to student ledgers.
            </p>
          </div>

          <form onSubmit={handleAddFeeRecord} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Target Student</label>
                <select
                  value={feeStudentId}
                  onChange={(e) => setFeeStudentId(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="">-- Choose Student --</option>
                  {students.map((s: any) => (
                    <option key={s.id} value={s.id}>{s.name} ({s.admission_no})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Fee Category</label>
                <select
                  value={feeType}
                  onChange={(e: any) => setFeeType(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  <option value="SEMESTER">Semester Tuition Fee</option>
                  <option value="HOSTEL">Campus Hostel Fee</option>
                  <option value="TRANSPORT">Institutional Transport Fee</option>
                  <option value="FINE">Disciplinary / Late Fine</option>
                </select>
              </div>
            </div>

            {/* Dynamic Category Sub-Forms */}
            {feeType === 'SEMESTER' && (
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 space-y-3">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Academic Year</label>
                    <input type="text" value={semAcademicYear} onChange={(e) => setSemAcademicYear(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Year of Study</label>
                    <input type="number" value={semYearOfStudy} onChange={(e) => setSemYearOfStudy(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Semester</label>
                    <input type="number" value={semNumber} onChange={(e) => setSemNumber(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Tuition Amount (₹)</label>
                    <input type="number" value={semAmount} onChange={(e) => setSemAmount(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Concession Amount (₹)</label>
                    <input type="number" value={semConcession} onChange={(e) => setSemConcession(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                </div>
              </div>
            )}

            {feeType === 'HOSTEL' && (
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Campus Block</label>
                    <input type="text" value={hostelCampus} onChange={(e) => setHostelCampus(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Room Type</label>
                    <input type="text" value={hostelRoomType} onChange={(e) => setHostelRoomType(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Rent (₹)</label>
                    <input type="number" value={hostelRent} onChange={(e) => setHostelRent(e.target.value)} className="w-full px-2 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Reg Fee (₹)</label>
                    <input type="number" value={hostelReg} onChange={(e) => setHostelReg(e.target.value)} className="w-full px-2 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Deposit (₹)</label>
                    <input type="number" value={hostelElec} onChange={(e) => setHostelElec(e.target.value)} className="w-full px-2 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 block mb-1">Mess (₹)</label>
                    <input type="number" value={hostelMess} onChange={(e) => setHostelMess(e.target.value)} className="w-full px-2 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                </div>
              </div>
            )}

            {feeType === 'TRANSPORT' && (
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 space-y-3">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Bus Route</label>
                  <input type="text" value={transRoute} onChange={(e) => setTransRoute(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Pickup Stop</label>
                    <input type="text" value={transPickup} onChange={(e) => setTransPickup(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Route Fee (₹)</label>
                    <input type="number" value={transAmount} onChange={(e) => setTransAmount(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                  </div>
                </div>
              </div>
            )}

            {feeType === 'FINE' && (
              <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700 space-y-3">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Violation / Fine Reason</label>
                  <input type="text" value={fineReason} onChange={(e) => setFineReason(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs" />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Fine Amount (₹)</label>
                  <input type="number" value={fineAmount} onChange={(e) => setFineAmount(e.target.value)} className="w-full px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-mono" />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Publish Fee Structure to Student Ledger</span>
            </button>
          </form>
        </div>
      )}

      {/* 6. AUDIT LOGS & ZERO RESET */}
      {activeTab === 'audit' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              Institutional Audit Trail & Governance Log
            </h2>
            <div className="divide-y divide-slate-800 text-xs">
              {auditLogs.map((log: any) => (
                <div key={log.id} className="py-3 flex items-center justify-between">
                  <div>
                    <span className="font-semibold text-white">{log.action}</span>
                    <div className="text-[11px] text-slate-400 mt-0.5">{log.details}</div>
                  </div>
                  <div className="text-right text-[11px] text-slate-500">
                    <div>{log.user_name || 'System'} ({log.user_role})</div>
                    <div>{new Date(log.timestamp).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Danger Zone: System Purge / Zero Reset */}
          <div className="p-6 rounded-2xl bg-rose-950/20 border border-rose-500/30 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-rose-300">Purge Transaction Records / Zero State Reset</h3>
              <p className="text-xs text-rose-400/80 mt-0.5">
                Resets the database cleanly to initial zero state. Removes all registration and payment records.
              </p>
            </div>
            <button
              onClick={handleSystemReset}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/30 flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Factory Reset ERP</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
