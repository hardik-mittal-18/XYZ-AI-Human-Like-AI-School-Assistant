// Parent Dashboard — Child Academic Tracking, Rule #19 Restricted Examination Portal, & Fee Payments
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  CalendarCheck2,
  PhoneCall,
  CheckCircle2,
  Bot,
  Award,
  BookOpen,
  Receipt,
  Clock,
  Send,
  AlertCircle,
  ShieldCheck,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { FeeTablesView } from '../components/FeeTablesView';

export const ParentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'attendance' | 'results' | 'fees' | 'callRequest'>('overview');

  // Call form state
  const [callTarget, setCallTarget] = useState('Mrs. Ananya Sharma (Class Teacher)');
  const [callReason, setCallReason] = useState('');
  const [preferredTime, setPreferredTime] = useState('After School (3:30 PM - 4:30 PM)');
  const [callPhone, setCallPhone] = useState('+91 98765 43210');
  const [isSubmittingCall, setIsSubmittingCall] = useState(false);
  const [callNotice, setCallNotice] = useState<string | null>(null);

  useEffect(() => {
    const loadParentData = async () => {
      try {
        const res = await apiService.getParentDashboard();
        if (res.children && res.children.length > 0) {
          const firstChild = res.children[0];
          setData({
            child: firstChild,
            attendanceStats: firstChild.attendanceStats,
            results: firstChild.results || [],
            remarks: firstChild.remarks || [],
            supportRequests: res.supportRequests || [],
          });
        }
      } catch (err) {
        console.error('Error fetching parent dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    loadParentData();
  }, []);

  const handleAskAi = (prompt: string) => {
    navigate('/chat', { state: { initialPrompt: prompt } });
  };

  const handleScheduleCall = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!callReason) return;
    setIsSubmittingCall(true);
    try {
      const res = await apiService.scheduleCallRequest({
        targetTeacher: callTarget,
        reason: callReason,
        preferredTime,
        contactPhone: callPhone,
      });
      if (res.success) {
        setCallNotice(`Support inquiry registered! Reference Ticket: ${res.ticket?.id || 'TKT-102'}. The school faculty will contact you.`);
        setCallReason('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingCall(false);
    }
  };

  const child = data?.child;
  const attendanceStats = data?.attendanceStats;
  const results = data?.results || [];
  const remarks = data?.remarks || [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Parent Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                {user?.name || 'Parent Guardian'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30">
                Verified Guardian
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Linked Child: <span className="font-semibold text-white">{child?.name || 'Student'}</span> (Adm ID: <span className="font-mono text-cyan-300 font-bold">{child?.admission_no || '-'}</span>) • {user?.schoolName || 'School ERP'}
            </p>
          </div>
        </div>

        <button
          onClick={() => handleAskAi(`How is ${child?.name || 'my child'} doing in attendance, exam scores, and fee status?`)}
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs shadow-lg shadow-amber-600/30 flex items-center gap-2 transition-all cursor-pointer"
        >
          <Bot className="w-4 h-4 text-white" />
          <span>Ask XYZ AI About Child</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'overview' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Overview & Insights
        </button>

        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'attendance' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Verified Attendance ({attendanceStats?.overallPercentage ?? 0}%)
        </button>

        <button
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'results' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Examination Results ({results.length})
        </button>

        <button
          onClick={() => setActiveTab('fees')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'fees' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Fee Ledgers & Online Payment
        </button>

        <button
          onClick={() => setActiveTab('callRequest')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
            activeTab === 'callRequest' ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Teacher Call / Meeting
        </button>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Attendance Rate</span>
                <CalendarCheck2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-3xl font-extrabold text-emerald-400 font-['Outfit']">
                {attendanceStats?.overallPercentage ?? 0}%
              </div>
              <div className="text-xs text-slate-400 mt-2">{attendanceStats?.presentDays ?? 0} Present / {attendanceStats?.totalDays ?? 0} Working Days</div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Assessments</span>
                <Award className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-3xl font-extrabold text-white font-['Outfit']">{results.length}</div>
              <div className="text-xs text-slate-400 mt-2">Official Subject Scores</div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Teacher Remarks</span>
                <BookOpen className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-3xl font-extrabold text-cyan-400 font-['Outfit']">{remarks.length}</div>
              <div className="text-xs text-slate-400 mt-2">Faculty Evaluation Notes</div>
            </div>
          </div>

          {/* Recent Teacher Notes */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              Recent Faculty Remarks for {child?.name}
            </h3>
            {remarks.length === 0 ? (
              <p className="text-xs text-slate-500">No teacher remarks recorded yet.</p>
            ) : (
              <div className="space-y-3">
                {remarks.map((rem: any) => (
                  <div key={rem.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-xs">{rem.teacher_name} ({rem.subject_name})</span>
                      <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">{rem.category}</span>
                    </div>
                    <p className="text-xs text-slate-200 italic">"{rem.remark_text}"</p>
                    <div className="text-[10px] text-slate-500">{rem.date}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <CalendarCheck2 className="w-5 h-5 text-emerald-400" />
            Verified Attendance Register for {child?.name}
          </h2>
          <div className="divide-y divide-slate-800">
            {(attendanceStats?.history || []).map((item: any, i: number) => (
              <div key={i} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-200">{new Date(item.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">{item.remarks || 'Recorded by Class Faculty'}</div>
                </div>
                <span className={`px-2.5 py-1 rounded text-[11px] font-bold ${
                  item.status === 'PRESENT'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : item.status === 'ABSENT'
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: RESULTS (Strict Rule #19 Compliance) */}
      {activeTab === 'results' && (
        <div className="space-y-4">
          {/* Rule #19 Restrictive Privacy Notice Banner */}
          <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex items-start gap-3 text-xs text-indigo-200">
            <ShieldCheck className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold block text-white">Institutional Privacy & Examination Policy (Rule #19 Enforced):</strong>
              Per school regulations, parents are authorized to view subject scores, grades, percentages, and faculty remarks. Raw question papers and student answer scripts are strictly restricted to authenticated student examination portals.
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              Published Academic Marks & Grades
            </h2>
            {results.length === 0 ? (
              <p className="text-xs text-slate-500">No published examination results available yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.map((res: any) => (
                  <div key={res.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white text-sm">{res.subject_name}</span>
                      <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold">Grade {res.grade}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-emerald-400 font-['Outfit']">{res.marks_obtained}</span>
                      <span className="text-xs text-slate-400">/ {res.max_marks} marks ({res.percentage || Math.round((res.marks_obtained/res.max_marks)*100)}%)</span>
                    </div>
                    {res.remarks && <p className="text-xs text-slate-300 italic">"{res.remarks}"</p>}
                    <div className="text-[10px] text-slate-500">{res.examination_name} • Faculty: {res.teacher_name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: FEES & RAZORPAY PAYMENT */}
      {activeTab === 'fees' && (
        <FeeTablesView studentId={child?.id} role="parent" />
      )}

      {/* TAB 5: CALL / INQUIRY REQUEST */}
      {activeTab === 'callRequest' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <PhoneCall className="w-5 h-5 text-amber-400" />
              Schedule Teacher Consultation or Inquiry
            </h2>
            <p className="text-xs text-slate-400 mt-1">Request a scheduled phone call or meeting with your child's teachers.</p>
          </div>

          {callNotice && (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{callNotice}</span>
            </div>
          )}

          <form onSubmit={handleScheduleCall} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Select Target Faculty / Officer</label>
              <select
                value={callTarget}
                onChange={(e) => setCallTarget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
              >
                <option>Mrs. Ananya Sharma (Class Teacher)</option>
                <option>Dr. Rajesh Verma (Mathematics Faculty)</option>
                <option>Science Department Head</option>
                <option>School Accounts & Fees Department</option>
                <option>Principal Office</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Reason for Consultation</label>
              <textarea
                value={callReason}
                onChange={(e) => setCallReason(e.target.value)}
                required
                rows={3}
                placeholder="e.g. Discuss recent midterm mathematics score or attendance pattern..."
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500 placeholder-slate-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Preferred Time Slot</label>
                <select
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  <option>Morning (08:30 AM - 09:30 AM)</option>
                  <option>Lunch Break (01:00 PM - 01:45 PM)</option>
                  <option>After School (03:30 PM - 04:30 PM)</option>
                  <option>Saturday Morning (10:00 AM - 12:00 PM)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Contact Phone Number</label>
                <input
                  type="text"
                  value={callPhone}
                  onChange={(e) => setCallPhone(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmittingCall}
              className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-lg shadow-amber-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmittingCall ? 'Submitting Request...' : 'Submit Call Request to School'}</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
