// Teacher Dashboard — Real Classroom Attendance, Exam Scheduling, Question Paper Upload, Marks Evaluation & Script Upload
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CalendarCheck2,
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  Bot,
  Search,
  BookOpen,
  Award,
  Upload,
  PlusCircle,
  FileText,
  Calendar,
  FileCode,
  FileUp,
  AlertCircle,
  Layers,
  UserPlus,
  UserCheck,
  UserX,
  GraduationCap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/api';

export const TeacherDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState<any>(null);
  const [availableStudents, setAvailableStudents] = useState<any[]>([]);
  const [examinations, setExaminations] = useState<any[]>([]);
  const [questionPapers, setQuestionPapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'myClasses' | 'register' | 'exams' | 'questionPapers' | 'results' | 'remarks' | 'scripts'>('myClasses');
  const [notice, setNotice] = useState<string | null>(null);

  // Student Intake State
  const [selectedStudentToTake, setSelectedStudentToTake] = useState('');
  const [targetClassForIntake, setTargetClassForIntake] = useState('');
  const [targetSectionForIntake, setTargetSectionForIntake] = useState('');
  const [isIntaking, setIsIntaking] = useState(false);

  // Forms
  const [selectedStudentForRemark, setSelectedStudentForRemark] = useState('');
  const [remarkText, setRemarkText] = useState('');
  const [remarkCategory, setRemarkCategory] = useState('ACADEMIC');

  const [selectedStudentForResult, setSelectedStudentForResult] = useState('');
  const [subjectName, setSubjectName] = useState('Machine Learning');
  const [marksObtained, setMarksObtained] = useState('85');
  const [maxMarks, setMaxMarks] = useState('100');
  const [resultRemarks, setResultRemarks] = useState('Well explained core architecture.');

  // Exam Form
  const [examName, setExamName] = useState('Mid Term Assessment 2026');
  const [examSubject, setExamSubject] = useState('Machine Learning');
  const [examDate, setExamDate] = useState('2026-09-15');
  const [examTime, setExamTime] = useState('10:00 AM - 01:00 PM');
  const [examRoom, setExamRoom] = useState('Hall B-201');

  // QP Form
  const [qpSubject, setQpSubject] = useState('Machine Learning');
  const [qpClassName, setQpClassName] = useState('');
  const [qpSectionName, setQpSectionName] = useState('');
  const [qpFile, setQpFile] = useState<File | null>(null);
  const [isPublishingQP, setIsPublishingQP] = useState(false);

  // Script Form
  const [selectedStudentForScript, setSelectedStudentForScript] = useState('');
  const [scriptFile, setScriptFile] = useState<File | null>(null);
  const [scriptMarks, setScriptMarks] = useState('88');

  const loadData = async () => {
    setLoading(true);
    try {
      const [tRes, avRes, exRes, qpRes] = await Promise.all([
        apiService.getTeacherDashboard(),
        apiService.getTeacherAvailableStudents(),
        apiService.getExaminations(),
        apiService.getStudentQuestionPapers(),
      ]);
      if (tRes.teacher) {
        setDashboardData(tRes);
        if (tRes.assignedClasses && tRes.assignedClasses.length > 0) {
          setTargetClassForIntake(tRes.assignedClasses[0].class_name);
          setTargetSectionForIntake(tRes.assignedClasses[0].section_name);
        }
      }
      if (avRes.students) setAvailableStudents(avRes.students);
      if (exRes.examinations) setExaminations(exRes.examinations);
      if (qpRes.questionPapers) setQuestionPapers(qpRes.questionPapers);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleTakeStudent = async (studentId: string, className?: string, sectionName?: string) => {
    const cls = className || targetClassForIntake;
    const sec = sectionName || targetSectionForIntake;
    if (!studentId || !cls || !sec) {
      setNotice('Please select a student and your designated class/section.');
      return;
    }
    setIsIntaking(true);
    try {
      const res = await apiService.takeStudentIntoClass({
        studentId,
        className: cls,
        sectionName: sec,
      });
      if (res.success) {
        setNotice(`Enrolled ${res.student?.name || 'student'} into ${cls} - Section ${sec}!`);
        setSelectedStudentToTake('');
        loadData();
      } else {
        setNotice(res.message || 'Failed to take student.');
      }
    } catch (err: any) {
      setNotice(err.message || 'Error taking student into class.');
    } finally {
      setIsIntaking(false);
    }
  };

  const handleRemoveStudentFromClass = async (studentId: string, studentName: string) => {
    try {
      const res = await apiService.removeStudentFromClass(studentId);
      if (res.success) {
        setNotice(`Removed ${studentName} from class. Student is now unallocated.`);
        loadData();
      } else {
        setNotice(res.message || `Could not remove ${studentName} from class.`);
      }
    } catch (err: any) {
      console.error('Remove student error:', err);
      setNotice(err.message || 'Could not remove the student from class.');
    }
  };

  const handleMarkStatus = async (studentId: string, status: string, name: string) => {
    try {
      const res = await apiService.markAttendance({ studentId, status });
      if (res.success) {
        setNotice(`Marked ${name} as ${status} for today.`);
        setTimeout(() => setNotice(null), 3000);
        loadData();
      } else {
        setNotice(res.message || `Could not mark ${name} as ${status}.`);
      }
    } catch (err: any) {
      console.error('Attendance update error:', err);
      setNotice(err.message || 'Could not update attendance.');
    }
  };

  const handleAddRemark = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForRemark || !remarkText) return;
    try {
      const res = await apiService.submitRemark({
        studentId: selectedStudentForRemark,
        remarkText,
        category: remarkCategory,
        subjectName,
      });
      if (res.success) {
        setNotice(`Remark added successfully!`);
        setRemarkText('');
        loadData();
      } else {
        setNotice((res as any).error || 'Could not add the remark.');
      }
    } catch (err: any) {
      console.error('Remark submission error:', err);
      setNotice(err.message || 'Could not add the remark.');
    }
  };

  const handleAddResult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForResult || !marksObtained) return;
    try {
      const res = await apiService.submitResult({
        studentId: selectedStudentForResult,
        subjectName,
        marksObtained: Number(marksObtained),
        maxMarks: Number(maxMarks || 100),
        remarks: resultRemarks,
      });
      if (res.success) {
        setNotice(`Examination result published for student!`);
        setResultRemarks('');
        loadData();
      } else {
        setNotice((res as any).error || 'Could not publish the examination result.');
      }
    } catch (err: any) {
      console.error('Result submission error:', err);
      setNotice(err.message || 'Could not publish the examination result.');
    }
  };

  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await apiService.createExamination({
        name: examName,
        subjectName: examSubject,
        examDate,
        examTime,
        roomNo: examRoom,
        maxMarks: 100,
      });
      if (res.success) {
        setNotice(`Examination '${examName}' created successfully!`);
        loadData();
      } else {
        setNotice(res.error || 'Could not schedule the examination.');
      }
    } catch (err: any) {
      console.error('Examination creation error:', err);
      setNotice(err.message || 'Could not schedule the examination.');
    }
  };

  const handleUploadQP = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qpFile) {
      setNotice('Please select a question paper file before publishing.');
      return;
    }
    setIsPublishingQP(true);
    const formData = new FormData();
    formData.append('subjectName', qpSubject);
    if (qpClassName) formData.append('className', qpClassName);
    if (qpSectionName) formData.append('sectionName', qpSectionName);
    if (qpFile) formData.append('paperFile', qpFile);
    try {
      const res = await apiService.uploadQuestionPaper(formData);
      if (res.success) {
        setNotice(`Question paper for '${qpSubject}' published!`);
        setQpFile(null);
        loadData();
      } else {
        setNotice(res.error || 'Could not publish the question paper.');
      }
    } catch (err: any) {
      console.error('Question paper upload error:', err);
      setNotice(err.message || 'Could not publish the question paper.');
    } finally {
      setIsPublishingQP(false);
    }
  };

  const handleUploadScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentForScript) {
      setNotice('Please select a student before uploading an evaluated script.');
      return;
    }
    if (!scriptFile) {
      setNotice('Please select an evaluated script file before uploading.');
      return;
    }
    const formData = new FormData();
    formData.append('studentId', selectedStudentForScript);
    formData.append('subjectName', subjectName);
    formData.append('marks', scriptMarks);
    if (scriptFile) formData.append('scriptFile', scriptFile);
    try {
      const res = await apiService.uploadAnswerScript(formData);
      if (res.success) {
        setNotice(`Evaluated answer script uploaded!`);
        setScriptFile(null);
        loadData();
      } else {
        setNotice((res as any).error || 'Could not upload the evaluated answer script.');
      }
    } catch (err: any) {
      console.error('Answer script upload error:', err);
      setNotice(err.message || 'Could not upload the evaluated answer script.');
    }
  };

  const students = dashboardData?.students || [];
  const assignedClasses = dashboardData?.assignedClasses || [];
  const filteredStudents = students.filter((s: any) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.admission_no.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Teacher Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
            <Briefcase className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
                {user?.name || 'Faculty Member'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
                Department of Engineering & Science
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Faculty ID: <span className="font-mono text-cyan-300 font-bold">{user?.identifierId || 'FAC-101'}</span> • {user?.schoolName || 'School ERP'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => navigate('/chat', { state: { initialPrompt: 'Show class performance analytics and students below 75% attendance.' } })}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 flex items-center gap-2 transition-all cursor-pointer"
        >
          <Bot className="w-4 h-4 text-white" />
          <span>Ask XYZ AI Faculty Assistant</span>
        </button>
      </div>

      {notice && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('myClasses')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
            activeTab === 'myClasses' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>My Classes & Student Intake ({assignedClasses.length} Classes)</span>
          {availableStudents.length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-black">
              {availableStudents.length} Available
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('register')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'register' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Classroom Attendance Register ({students.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('exams')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'exams' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Schedule Examination ({examinations.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('questionPapers')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'questionPapers' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Publish Question Paper ({questionPapers.length})
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('results')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'results' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Marks & Grading Entry
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('scripts')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'scripts' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Upload Evaluated Script
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('remarks')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === 'remarks' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
          }`}
        >
          Teacher Remarks
        </button>
      </div>

      {/* 0. MY CLASSES & STUDENT INTAKE */}
      {activeTab === 'myClasses' && (
        <div className="space-y-6">
          {/* Allocated Classes Card */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-white flex items-center gap-2 font-['Outfit']">
                  <Layers className="w-5 h-5 text-indigo-400" />
                  Principal-Allocated Teaching Classes & Sections
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Classes and sections officially assigned to you by the Principal. You have classroom authority to enroll and manage students in these designated sections.
                </p>
              </div>
            </div>

            {assignedClasses.length === 0 ? (
              <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-3">
                <AlertCircle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">No Classes Allocated by Principal Yet</p>
                  <p className="mt-0.5">Please contact the Principal or switch to the Principal account to allocate classes & sections to your faculty profile.</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {assignedClasses.map((ac: any) => (
                  <div key={ac.id || `${ac.class_name}-${ac.section_name}`} className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/80 hover:border-indigo-500/50 transition-all space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-cyan-300 uppercase tracking-wide">
                        {ac.class_name}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold">
                        Section {ac.section_name}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-white">
                      Subject: {ac.subject_name || 'Academic Class'}
                    </div>
                    <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-700/50">
                      <span>Academic Year: {ac.academic_year || '2026-2027'}</span>
                      <span className="text-emerald-400 font-semibold">Active Class</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Student Intake / Take Student into Class Form */}
          {assignedClasses.length > 0 && (
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-5">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
                  <UserPlus className="w-4 h-4 text-emerald-400" />
                  Take Student into Class (Classroom Enrollment)
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Students register without choosing classes. Select any registered student to admit them into one of your allocated classes.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Select Student *</label>
                  <select
                    value={selectedStudentToTake}
                    onChange={(e) => setSelectedStudentToTake(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    <option value="">-- Choose Student to Enroll --</option>
                    {availableStudents.map((st: any) => (
                      <option key={st.id} value={st.id}>
                        {st.name} ({st.admission_no}) — {st.class_name && st.class_name !== 'Unallocated' ? `Currently: ${st.class_name}-${st.section_name}` : 'Unallocated'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">Target Assigned Class *</label>
                  <select
                    value={`${targetClassForIntake}:::${targetSectionForIntake}`}
                    onChange={(e) => {
                      const [cls, sec] = e.target.value.split(':::');
                      setTargetClassForIntake(cls);
                      setTargetSectionForIntake(sec);
                    }}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                  >
                    {assignedClasses.map((ac: any) => (
                      <option key={ac.id || `${ac.class_name}-${ac.section_name}`} value={`${ac.class_name}:::${ac.section_name}`}>
                        {ac.class_name} - Section {ac.section_name} ({ac.subject_name || 'Class'})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => handleTakeStudent(selectedStudentToTake)}
                    disabled={!selectedStudentToTake || isIntaking}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-semibold text-xs shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>{isIntaking ? 'Enrolling...' : 'Take Student into Class'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Available Unallocated Students Pool */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                  Available Student Pool ({availableStudents.length})
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Students waiting for classroom allocation or eligible for enrollment into your classes.
                </p>
              </div>
            </div>

            {availableStudents.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                No unallocated students in the registry at this moment.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                      <th className="p-3">#</th>
                      <th className="p-3">Student Name</th>
                      <th className="p-3">Admission No</th>
                      <th className="p-3">Current Status</th>
                      <th className="p-3">Email & Contact</th>
                      <th className="p-3 text-right">Enroll Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {availableStudents.map((st: any, idx: number) => (
                      <tr key={st.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 text-slate-500">{idx + 1}</td>
                        <td className="p-3 font-semibold text-white">{st.name}</td>
                        <td className="p-3 font-mono text-cyan-300">{st.admission_no}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-[10px] font-semibold">
                            {st.class_name && st.class_name !== 'Unallocated' ? `${st.class_name}-${st.section_name}` : 'Unallocated'}
                          </span>
                        </td>
                        <td className="p-3 text-slate-400">{st.email}</td>
                        <td className="p-3 text-right">
                          {assignedClasses.length > 0 ? (
                            <button
                              type="button"
                              onClick={() => handleTakeStudent(st.id, targetClassForIntake, targetSectionForIntake)}
                              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors cursor-pointer inline-flex items-center gap-1.5"
                            >
                              <UserPlus className="w-3.5 h-3.5" />
                              <span>Take in {targetClassForIntake || 'Class'} ({targetSectionForIntake || 'A'})</span>
                            </button>
                          ) : (
                            <span className="text-slate-500 text-[11px] italic">No class allocated</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Enrolled Students in Teacher's Classes */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 font-['Outfit']">
              <Users className="w-4 h-4 text-indigo-400" />
              Students Enrolled in Your Classes ({students.length})
            </h3>

            {students.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 border border-dashed border-slate-800 rounded-xl">
                No students currently enrolled in your classes. Use the section above to take students into your class.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                      <th className="p-3">#</th>
                      <th className="p-3">Student Name</th>
                      <th className="p-3">Admission No</th>
                      <th className="p-3">Class & Section</th>
                      <th className="p-3">Attendance Rate</th>
                      <th className="p-3">Parent / Guardian</th>
                      <th className="p-3 text-right">Class Management</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-300">
                    {students.map((st: any, idx: number) => (
                      <tr key={st.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 text-slate-500">{idx + 1}</td>
                        <td className="p-3 font-semibold text-white">{st.name}</td>
                        <td className="p-3 font-mono text-cyan-300">{st.admission_no}</td>
                        <td className="p-3 font-semibold text-indigo-300">{st.class_name} - {st.section_name}</td>
                        <td className="p-3 font-bold text-emerald-400">{st.attendanceStats?.overallPercentage ?? 0}%</td>
                        <td className="p-3 text-slate-400">{st.parent_name || 'Guardian'}</td>
                        <td className="p-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveStudentFromClass(st.id, st.name)}
                            className="px-2.5 py-1 rounded-lg bg-rose-600/20 text-rose-300 hover:bg-rose-600 hover:text-white border border-rose-500/30 text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1"
                          >
                            <UserX className="w-3.5 h-3.5" />
                            <span>Remove from Class</span>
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

      {/* 1. ATTENDANCE REGISTER */}
      {activeTab === 'register' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2 font-['Outfit']">
              <CalendarCheck2 className="w-5 h-5 text-indigo-400" />
              Daily Classroom Attendance Register
            </h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search student or ID..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 text-[11px] border-b border-slate-700">
                  <th className="p-3">#</th>
                  <th className="p-3">Student Name</th>
                  <th className="p-3">Admission No</th>
                  <th className="p-3">Class & Section</th>
                  <th className="p-3">Current Attendance Rate</th>
                  <th className="p-3 text-right">Mark Today</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filteredStudents.map((st: any, idx: number) => (
                  <tr key={st.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-semibold text-white">{st.name}</td>
                    <td className="p-3 font-mono text-cyan-300">{st.admission_no}</td>
                    <td className="p-3">{st.class_name}-{st.section_name}</td>
                    <td className="p-3">
                      <span className="font-bold text-emerald-400">{st.attendanceStats?.overallPercentage ?? 0}%</span> ({st.attendanceStats?.presentDays ?? 0}/{st.attendanceStats?.totalDays ?? 0} days)
                    </td>
                    <td className="p-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleMarkStatus(st.id, 'PRESENT', st.name)}
                          className="px-2.5 py-1 rounded bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMarkStatus(st.id, 'ABSENT', st.name)}
                          className="px-2.5 py-1 rounded bg-rose-600/20 text-rose-300 border border-rose-500/30 hover:bg-rose-600 hover:text-white font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          Absent
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMarkStatus(st.id, 'LATE', st.name)}
                          className="px-2.5 py-1 rounded bg-amber-600/20 text-amber-300 border border-amber-500/30 hover:bg-amber-600 hover:text-white font-semibold text-[11px] transition-colors cursor-pointer"
                        >
                          Late
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 2. SCHEDULE EXAM */}
      {activeTab === 'exams' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              Schedule Official Examination
            </h2>
            <p className="text-xs text-slate-400 mt-1">Configure date, timing, and classroom for academic evaluations.</p>
          </div>

          <form onSubmit={handleCreateExam} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Examination Title</label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Subject</label>
                <input
                  type="text"
                  value={examSubject}
                  onChange={(e) => setExamSubject(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Exam Date</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Time Slot</label>
                <input
                  type="text"
                  value={examTime}
                  onChange={(e) => setExamTime(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Examination Room / Hall</label>
                <input
                  type="text"
                  value={examRoom}
                  onChange={(e) => setExamRoom(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Schedule & Broadcast Examination</span>
            </button>
          </form>

        </div>
      )}

      {/* 3. QUESTION PAPER UPLOAD */}
      {activeTab === 'questionPapers' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileCode className="w-5 h-5 text-purple-400" />
              Publish Examination Question Paper
            </h2>
            <p className="text-xs text-slate-400 mt-1">Upload verified PDF question papers for enrolled students.</p>
          </div>

          <form onSubmit={handleUploadQP} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Subject Name</label>
              <input
                type="text"
                value={qpSubject}
                onChange={(e) => setQpSubject(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Target Class</label>
                <select
                  value={qpClassName}
                  onChange={(e) => setQpClassName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
                >
                  <option value="">Use examination class</option>
                  {[...new Set(assignedClasses.map((item: any) => item.class_name))].map((className: any) => (
                    <option key={className} value={className}>{className}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Target Section</label>
                <select
                  value={qpSectionName}
                  onChange={(e) => setQpSectionName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-purple-500"
                >
                  <option value="">All sections</option>
                  {['A', 'B', 'C'].map(section => <option key={section} value={section}>Section {section}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Select Question Paper File (PDF/PNG)</label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => setQpFile(e.target.files?.[0] || null)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={isPublishingQP || !qpFile}
              className="w-full py-3 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <FileUp className="w-4 h-4" />
              <span>{isPublishingQP ? 'Publishing...' : 'Publish Question Paper to Student Portal'}</span>
            </button>
          </form>

          <div className="border-t border-slate-800 pt-4 space-y-3">
            <h3 className="text-sm font-bold text-white">Published Papers ({questionPapers.length})</h3>
            {questionPapers.length === 0 ? (
              <p className="text-xs text-slate-500">No question papers published yet.</p>
            ) : (
              questionPapers.map((paper: any) => (
                <div key={paper.id} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-xs">
                  <div>
                    <div className="font-semibold text-white">{paper.file_name}</div>
                    <div className="text-slate-400">{paper.subject_name} • {paper.class_name}-{paper.section_name}</div>
                  </div>
                  <span className="text-emerald-300 font-semibold">Published</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* 4. MARKS ENTRY */}
      {activeTab === 'results' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-400" />
              Direct Marks & Evaluation Entry
            </h2>
            <p className="text-xs text-slate-400 mt-1">Submit marks and generate automatic letter grades for students.</p>
          </div>

          <form onSubmit={handleAddResult} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Select Student</label>
              <select
                value={selectedStudentForResult}
                onChange={(e) => setSelectedStudentForResult(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-emerald-500"
              >
                <option value="">-- Choose Student --</option>
                {students.map((s: any) => (
                  <option key={s.id} value={s.id}>{s.name} ({s.admission_no})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Subject</label>
                <input
                  type="text"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Marks Obtained</label>
                <input
                  type="number"
                  value={marksObtained}
                  onChange={(e) => setMarksObtained(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Max Marks</label>
                <input
                  type="number"
                  value={maxMarks}
                  onChange={(e) => setMaxMarks(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Evaluation Note / Comments</label>
              <input
                type="text"
                value={resultRemarks}
                onChange={(e) => setResultRemarks(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Publish Marks & Grade to ERP</span>
            </button>
          </form>
        </div>
      )}

      {/* 5. EVALUATED SCRIPT UPLOAD */}
      {activeTab === 'scripts' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              Upload Evaluated Student Answer Script
            </h2>
            <p className="text-xs text-slate-400 mt-1">Attach evaluated PDF script with instructor annotations for the student.</p>
          </div>

          <form onSubmit={handleUploadScript} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Select Student</label>
              <select
                value={selectedStudentForScript}
                onChange={(e) => setSelectedStudentForScript(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-indigo-500"
              >
                <option value="">-- Choose Student --</option>
                {students.map((s: any) => (
                  <option key={s.id} value={s.id}>{s.name} ({s.admission_no})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Subject</label>
                <input
                  type="text"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">Total Marks</label>
                <input
                  type="number"
                  value={scriptMarks}
                  onChange={(e) => setScriptMarks(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Select Script File (PDF)</label>
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                onChange={(e) => setScriptFile(e.target.files?.[0] || null)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Evaluated Answer Script</span>
            </button>
          </form>
        </div>
      )}

      {/* 6. REMARKS */}
      {activeTab === 'remarks' && (
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl max-w-2xl space-y-6">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-400" />
              Add Official Teacher Remark
            </h2>
            <p className="text-xs text-slate-400 mt-1">Record academic commendations or behavioral observations.</p>
          </div>

          <form onSubmit={handleAddRemark} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Select Student</label>
              <select
                value={selectedStudentForRemark}
                onChange={(e) => setSelectedStudentForRemark(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
              >
                <option value="">-- Choose Student --</option>
                {students.map((s: any) => (
                  <option key={s.id} value={s.id}>{s.name} ({s.admission_no})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Category</label>
              <select
                value={remarkCategory}
                onChange={(e) => setRemarkCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500"
              >
                <option value="ACADEMIC">Academic Performance & Improvement</option>
                <option value="BEHAVIORAL">Behavioral & Class Participation</option>
                <option value="ACHIEVEMENT">Special Achievement & Recognition</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">Remark Note</label>
              <textarea
                value={remarkText}
                onChange={(e) => setRemarkText(e.target.value)}
                required
                rows={3}
                placeholder="Write specific feedback for student and parents..."
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs focus:outline-none focus:border-amber-500 placeholder-slate-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-lg shadow-amber-600/30 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Record Teacher Remark</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
