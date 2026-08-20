// Student Dashboard — Real Student Academics, Examination Schedule, Question Papers, Results, Evaluated Scripts & Fees
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  CalendarCheck2,
  BookOpen,
  Award,
  FileText,
  Bot,
  ArrowRight,
  TrendingUp,
  Download,
  CheckCircle2,
  Clock,
  Receipt,
  FileCode,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';
import { FeeTablesView } from '../components/FeeTablesView';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [data, setData] = useState<any>(null);
  const [examinations, setExaminations] = useState<any[]>([]);
  const [questionPapers, setQuestionPapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'attendance' | 'exams' | 'questionPapers' | 'results' | 'scripts' | 'fees' | 'remarks'>('attendance');

  useEffect(() => {
    const loadStudentData = async () => {
      try {
        const [dashRes, examsRes, qpRes] = await Promise.all([
          apiService.getStudentDashboard(),
          apiService.getExaminations(),
          apiService.getStudentQuestionPapers(),
        ]);
        if (dashRes.student) setData(dashRes);
        if (examsRes.examinations) setExaminations(examsRes.examinations);
        if (qpRes.questionPapers) setQuestionPapers(qpRes.questionPapers);
      } catch (err) {
        console.error('Error loading student dashboard:', err);
      } finally {
        setLoading(false);
      }
    };
    loadStudentData();
  }, []);

  const handleAskAi = (prompt: string) => {
    navigate('/chat', { state: { initialPrompt: prompt } });
  };

  const handleDownloadQuestionPaper = async (paper: any) => {
    try {
      const token = localStorage.getItem('xyz_token');
      const response = await fetch(paper.file_url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!response.ok) throw new Error(`Download failed with status ${response.status}.`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = paper.file_name;
      link.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Question paper download error:', error);
      window.alert('Unable to download this question paper. Please try again.');
    }
  };

  const student = data?.student;
  const attendanceStats = data?.attendanceStats;
  const results = data?.results || [];
  const remarks = data?.remarks || [];
  const scripts = data?.scripts || [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Student Welcome Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-cyan-950/40 to-slate-900 border border-cyan-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                {student?.name || user?.name || 'Student'}
              </h1>
              {!student?.class_name || student?.class_name === 'Unallocated' ? (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold border border-amber-500/30 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  Pending Faculty Class Allocation
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold border border-cyan-500/30">
                  {student?.class_name}-{student?.section_name || 'A'} • Roll {student?.roll_no || '-'}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Admission ID: <span className="font-mono text-cyan-300 font-bold">{student?.admission_no || user?.identifierId || '-'}</span> • {user?.schoolName || 'School ERP'}
            </p>
          </div>
        </div>

        <button
          onClick={() => handleAskAi('What is my current attendance percentage, exam results, and fee dues?')}
          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-lg shadow-cyan-600/30 flex items-center gap-2 transition-all cursor-pointer"
        >
          <Bot className="w-4 h-4 text-white" />
          <span>Ask XYZ AI Assistant</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Attendance</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-emerald-400 font-['Outfit']">
            {attendanceStats?.overallPercentage ?? 0}%
          </div>
          <div className="text-xs text-slate-400 mt-2">
            {attendanceStats?.presentDays ?? 0} Present / {attendanceStats?.totalDays ?? 0} Days
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Results Published</span>
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-['Outfit']">
            {results.length}
          </div>
          <div className="text-xs text-slate-400 mt-2">Graded Assessments</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Question Papers</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <FileCode className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-purple-400 font-['Outfit']">
            {questionPapers.length}
          </div>
          <div className="text-xs text-slate-400 mt-2">Published Papers</div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Answer Scripts</span>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-extrabold text-white font-['Outfit']">
            {scripts.length}
          </div>
          <div className="text-xs text-slate-400 mt-2">Evaluated PDF Sheets</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'attendance' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Attendance Breakdown
        </button>

        <button
          onClick={() => setActiveTab('exams')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'exams' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Examination Schedule ({examinations.length})
        </button>

        <button
          onClick={() => setActiveTab('questionPapers')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'questionPapers' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Question Papers ({questionPapers.length})
        </button>

        <button
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'results' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Results & Grades ({results.length})
        </button>

        <button
          onClick={() => setActiveTab('scripts')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'scripts' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Answer Scripts ({scripts.length})
        </button>

        <button
          onClick={() => setActiveTab('fees')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'fees' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Fee Ledgers & Online Payment
        </button>

        <button
          onClick={() => setActiveTab('remarks')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'remarks' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Teacher Remarks ({remarks.length})
        </button>
      </div>

      {/* 1. ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <CalendarCheck2 className="w-5 h-5 text-cyan-400" />
            Verified Attendance History
          </h2>
          <div className="divide-y divide-slate-800">
            {(attendanceStats?.history || []).map((item: any, i: number) => (
              <div key={i} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-slate-200">{new Date(item.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}</div>
                  <div className="text-slate-400 text-[11px] mt-0.5">{item.remarks || 'Standard classroom attendance'}</div>
                </div>
                <div>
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
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. EXAM SCHEDULE */}
      {activeTab === 'exams' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-cyan-400" />
            Institutional Examination Timetable
          </h2>
          {examinations.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No upcoming examinations scheduled for your class.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {examinations.map((ex: any) => (
                <div key={ex.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white text-sm">{ex.subject_name}</span>
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[11px] font-semibold">{ex.status}</span>
                  </div>
                  <div className="text-xs text-slate-300">{ex.name}</div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-400 pt-2 border-t border-slate-700/60">
                    <div>Date: <strong className="text-white">{ex.exam_date}</strong></div>
                    <div>Time: <strong className="text-white">{ex.exam_time}</strong></div>
                    <div>Room: <strong className="text-white">{ex.room_no}</strong></div>
                    <div>Max Marks: <strong className="text-emerald-400">{ex.max_marks}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 3. QUESTION PAPERS */}
      {activeTab === 'questionPapers' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileCode className="w-5 h-5 text-purple-400" />
            Published Examination Question Papers
          </h2>
          {questionPapers.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No question papers published for your enrolled subjects yet.</p>
          ) : (
            <div className="space-y-3">
              {questionPapers.map((qp: any) => (
                <div key={qp.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white text-sm">{qp.file_name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {qp.subject_name} • {qp.examination_name} • Uploaded by {qp.uploaded_by_name} ({qp.upload_date})
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadQuestionPaper(qp)}
                    className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. RESULTS */}
      {activeTab === 'results' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            Academic Examination Scores & Performance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {results.map((res: any) => (
              <div key={res.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{res.subject_name}</span>
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold font-['Outfit']">Grade {res.grade}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-emerald-400 font-['Outfit']">{res.marks_obtained}</span>
                  <span className="text-xs text-slate-400">/ {res.max_marks} marks</span>
                </div>
                <p className="text-xs text-slate-300 italic">"{res.remarks}"</p>
                <div className="text-[10px] text-slate-400">{res.examination_name} • Evaluator: {res.teacher_name}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. ANSWER SCRIPTS */}
      {activeTab === 'scripts' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-400" />
            Evaluated Answer Scripts & Marksheets
          </h2>
          <div className="space-y-3">
            {scripts.map((sc: any) => (
              <div key={sc.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
                <div>
                  <div className="font-bold text-white text-sm">{sc.file_name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{sc.subject_name} • Marks: <strong className="text-emerald-400">{sc.marks}/{sc.max_marks}</strong></div>
                  <p className="text-xs text-slate-300 italic mt-1">"{sc.remarks}"</p>
                </div>
                <button
                  onClick={() => alert(`Opening evaluated script annotations: ${sc.file_name}`)}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>View Script</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. FEES & ONLINE PAYMENT */}
      {activeTab === 'fees' && (
        <FeeTablesView studentId={student?.id} role="student" />
      )}

      {/* 7. REMARKS */}
      {activeTab === 'remarks' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-400" />
            Official Teacher Remarks
          </h2>
          <div className="space-y-3">
            {remarks.map((rem: any) => (
              <div key={rem.id} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">Instructor: {rem.teacher_name} ({rem.subject_name})</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">{rem.category}</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">"{rem.remark_text}"</p>
                <div className="text-[10px] text-slate-500">Date recorded: {rem.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
