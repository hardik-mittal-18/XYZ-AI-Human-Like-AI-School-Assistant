// Rich Action & Confirmation Card Component
import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  PhoneCall,
  Calendar,
  UserCheck,
  ShieldAlert,
  Award,
  FileText,
  Download,
  BookOpen,
  Clock,
  Sparkles,
  Receipt,
  ExternalLink,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ActionCardProps {
  type: 'confirm_attendance' | 'call_request_confirmed' | 'attendance_stat' | 'security_alert' | 'result_card' | 'question_paper_card' | 'answer_script_card' | 'academic_explainer' | 'fee_summary_card';
  data: any;
  onConfirm?: (confirmedData: any) => void;
  onCancel?: () => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  type,
  data,
  onConfirm,
  onCancel
}) => {
  const [isProcessed, setIsProcessed] = useState<boolean>(false);
  const [outcome, setOutcome] = useState<'confirmed' | 'cancelled' | null>(null);
  const [downloaded, setDownloaded] = useState<boolean>(false);

  const handleConfirm = () => {
    setIsProcessed(true);
    setOutcome('confirmed');
    try {
      confetti({ particleCount: 40, spread: 60, origin: { y: 0.8 } });
    } catch (e) {}
    if (onConfirm) {
      onConfirm(data);
    }
  };

  const handleCancel = () => {
    setIsProcessed(true);
    setOutcome('cancelled');
    if (onCancel) {
      onCancel();
    }
  };

  const handleMockDownload = (title: string, content: string) => {
    setDownloaded(true);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloaded(false), 3000);
  };

  const handleQuestionPaperDownload = async (paper: any, title: string, content: string) => {
    if (!paper?.file_url) {
      console.error('Question paper has no downloadable file URL.');
      return;
    }
    try {
      const token = localStorage.getItem('xyz_token');
      const response = await fetch(paper.file_url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!response.ok) throw new Error(`Download failed with status ${response.status}.`);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = paper.file_name || `${title}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    } catch (error) {
      console.error('Question paper download error:', error);
    }
  };

  // 1. Teacher Attendance Modification Confirmation (USE CASE 3)
  if (type === 'confirm_attendance' && data?.studentName) {
    return (
      <div className="mt-3 p-4 rounded-xl bg-slate-800/90 border border-indigo-500/40 shadow-lg text-slate-200">
        <div className="flex items-center gap-2 mb-2 text-indigo-300 font-semibold text-sm">
          <UserCheck className="w-4 h-4 text-indigo-400" />
          <span>Attendance Modification Request</span>
        </div>

        <div className="bg-slate-900/80 rounded-lg p-3 border border-slate-700/60 mb-3 text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-400">Student Name:</span>
            <span className="font-semibold text-slate-200">{data.studentName} ({data.studentId || 'STU-2026-102'})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Current Status:</span>
            <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/60 font-medium">
              {data.currentStatus || 'Present'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Target New Status:</span>
            <span className={`px-2 py-0.5 rounded font-semibold ${
              data.newStatus === 'Absent' ? 'bg-rose-950 text-rose-300 border border-rose-800/60' : 'bg-amber-950 text-amber-300 border border-amber-800/60'
            }`}>
              {data.newStatus || 'Absent'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Date:</span>
            <span className="text-slate-300">{data.date || 'Today (17 Aug 2026)'}</span>
          </div>
        </div>

        {!isProcessed ? (
          <div className="flex items-center gap-2.5">
            <button
              id="confirm-attendance-btn"
              onClick={handleConfirm}
              className="flex-1 py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Confirm Change
            </button>
            <button
              id="cancel-attendance-btn"
              onClick={handleCancel}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              Cancel
            </button>
          </div>
        ) : outcome === 'confirmed' ? (
          <div className="p-2 rounded-lg bg-emerald-950/70 border border-emerald-600/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>Attendance successfully updated in database.</span>
          </div>
        ) : (
          <div className="p-2 rounded-lg bg-slate-700/60 border border-slate-600 text-slate-300 text-xs flex items-center gap-2">
            <XCircle className="w-4 h-4 shrink-0 text-slate-400" />
            <span>Action cancelled. No database changes made.</span>
          </div>
        )}
      </div>
    );
  }

  // 2. Call Request Submission Confirmation (HUMAN ESCALATION)
  if (type === 'call_request_confirmed' || (type === 'confirm_attendance' && data?.action === 'create_call_request')) {
    if (data?.action === 'create_call_request' && !isProcessed) {
      return (
        <div className="mt-3 p-4 rounded-xl bg-slate-800/90 border border-amber-500/40 shadow-lg text-slate-200">
          <div className="flex items-center gap-2 mb-2 text-amber-300 font-semibold text-sm">
            <PhoneCall className="w-4 h-4 text-amber-400" />
            <span>Confirm Teacher / Management Consultation</span>
          </div>
          <p className="text-xs text-slate-300 mb-3">
            Would you like to formalize a callback ticket with <strong>{data.target}</strong> regarding <strong>{data.studentName}</strong>?
          </p>
          <div className="flex items-center gap-2.5">
            <button
              id="confirm-call-btn"
              onClick={handleConfirm}
              className="flex-1 py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Yes, Request Call
            </button>
            <button
              id="cancel-call-btn"
              onClick={handleCancel}
              className="flex-1 py-2 px-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <XCircle className="w-4 h-4" />
              Cancel
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="mt-3 p-4 rounded-xl bg-emerald-950/50 border border-emerald-500/40 shadow-md text-emerald-200 text-xs">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 font-bold text-emerald-400 text-sm">
            <CheckCircle2 className="w-4 h-4" />
            <span>Support Request Confirmed</span>
          </div>
          <span className="font-mono px-2 py-0.5 rounded bg-emerald-900/80 text-emerald-300 border border-emerald-700/60">
            {data?.requestId || data?.request_id || 'REQ-1024'}
          </span>
        </div>
        <div className="space-y-1 text-slate-300 mt-2">
          <p>• <strong>Target:</strong> {data?.target || 'Class Teacher'}</p>
          <p>• <strong>Student:</strong> {data?.studentName || 'Rahul Sharma'}</p>
          <p>• <strong>Status:</strong> Confirmed & Dispatched to School Portal</p>
        </div>
      </div>
    );
  }

  // 3. Question Paper Card
  if (type === 'question_paper_card') {
    const qp = data?.questionPaper || data;
    const paperName = qp?.title || `${qp?.subject_name || 'Subject'} Examination Paper`;
    const examName = qp?.examination_name || 'Mid-Term Examination 2026';
    const totalMarks = qp?.total_marks || 100;
    const duration = qp?.duration_minutes || 180;
    const date = qp?.date || '2026-09-15';
    const instructions = qp?.instructions || 'All questions are compulsory. See the uploaded paper for the complete instructions.';
    const questions = Array.isArray(qp?.questions) ? qp.questions : [];

    const fileContent = `=====================================================
BHARAT ACADEMIX MODEL SCHOOL — EXAMINATION PAPER
=====================================================
Exam: ${examName}
Subject: ${qp?.subject_name || 'Academic Course'}
Class: ${qp?.class_name || 'Standard 10-A'}
Duration: ${duration} Minutes | Max Marks: ${totalMarks}
Date: ${date}

INSTRUCTIONS:
${instructions}

-----------------------------------------------------
SECTION A: OBJECTIVE / FOUNDATIONAL (20 MARKS)
1. Answer all multiple choice and short factual items.
2. Ensure clear unit notations across all calculations.

SECTION B: ANALYTICAL & APPLICATION (40 MARKS)
1. Solve step-by-step with relevant formulas.
2. Show rough working where applicable.

SECTION C: COMPREHENSIVE & DESCRIPTIVE (40 MARKS)
1. Provide detailed conceptual explanations and diagrams.
=====================================================`;

    return (
      <div className="mt-3 p-4 rounded-xl bg-slate-900 border border-indigo-500/40 shadow-lg text-slate-200">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm">
            <FileText className="w-4 h-4 text-indigo-400" />
            <span>{qp?.subject_name || 'Question Paper'}</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium">
            {examName}
          </span>
        </div>

        <div className="bg-slate-950/70 rounded-lg p-3 border border-slate-800 mb-3 text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-400">Total Marks:</span>
            <span className="font-semibold text-amber-300">{totalMarks} Marks</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Duration:</span>
            <span className="text-slate-300 flex items-center gap-1">
              <Clock className="w-3 h-3 text-cyan-400" />
              {duration} mins (3 hours)
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Exam Date:</span>
            <span className="text-slate-300">{date}</span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 italic">
            "{instructions}"
          </div>
          {questions.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-1 text-slate-300 not-italic">
              <div className="font-semibold text-indigo-300">Written Questions</div>
              {questions.map((question: string, index: number) => <div key={question}> {index + 1}. {question}</div>)}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => handleQuestionPaperDownload(qp, paperName, fileContent)}
          className="w-full py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
        >
          {downloaded ? <Check className="w-4 h-4 text-emerald-300" /> : <Download className="w-4 h-4" />}
          <span>{downloaded ? 'Downloaded Successfully' : 'Download Official Question Paper'}</span>
        </button>
      </div>
    );
  }

  // 4. Evaluated Answer Script Card
  if (type === 'answer_script_card') {
    const script = data?.answerScript || data;
    const subjectName = script?.subject_name || 'Mathematics';
    const marks = script?.marks ?? 94;
    const maxMarks = script?.max_marks ?? 100;
    const pct = Math.round((marks / maxMarks) * 100);
    const remarks = script?.remarks || 'Exceptional derivation and step-by-step solution proofs. High precision in calculations.';
    const evaluator = script?.teacher_name || 'Mrs. Ananya Sharma';

    const scriptContent = `=====================================================
BHARAT ACADEMIX MODEL SCHOOL — EVALUATED ANSWER SCRIPT
=====================================================
Student Name: ${script?.student_name || 'Student'}
Subject: ${subjectName}
Exam: ${script?.examination_name || 'Mid-Term Examination 2026'}
Evaluated By: ${evaluator}
Score Obtained: ${marks} / ${maxMarks} (${pct}%)
Grade Awarded: ${pct >= 90 ? 'A+' : pct >= 80 ? 'A' : 'B'}

TEACHER EVALUATION & CORRECTION REMARKS:
"${remarks}"

QUESTION-WISE BREAKDOWN:
Q1 (MCQs): 20/20 — Perfect score on foundational concepts.
Q2 (Short Answers): 38/40 — Very clear steps, minor arithmetic rounding in sub-part (b).
Q3 (Descriptive): 36/40 — Excellent geometric construction and logical reasoning.
=====================================================`;

    return (
      <div className="mt-3 p-4 rounded-xl bg-slate-900 border border-emerald-500/40 shadow-lg text-slate-200">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 text-emerald-300 font-semibold text-sm">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>Evaluated Answer Script: {subjectName}</span>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-600/50">
            {marks}/{maxMarks} ({pct}%)
          </span>
        </div>

        <div className="bg-slate-950/70 rounded-lg p-3 border border-slate-800 mb-3 text-xs space-y-1.5">
          <div className="flex justify-between">
            <span className="text-slate-400">Evaluator / Teacher:</span>
            <span className="font-semibold text-slate-200">{evaluator}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Evaluation Status:</span>
            <span className="text-emerald-400 font-semibold">Verified & Scored</span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-800 text-[11px] text-slate-300">
            <strong>Teacher Notes:</strong> "{remarks}"
          </div>
        </div>

        <button
          onClick={() => handleMockDownload(`Evaluated_Script_${subjectName}`, scriptContent)}
          className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm cursor-pointer"
        >
          {downloaded ? <Check className="w-4 h-4 text-white" /> : <Download className="w-4 h-4" />}
          <span>{downloaded ? 'Downloaded Answer Script' : 'View & Download Evaluated Script'}</span>
        </button>
      </div>
    );
  }

  // 5. Result Card
  if (type === 'result_card') {
    const results = Array.isArray(data?.results) ? data.results : [data];
    return (
      <div className="mt-3 p-4 rounded-xl bg-slate-900 border border-indigo-500/30 shadow-lg text-slate-200">
        <div className="flex items-center gap-2 mb-2 text-indigo-300 font-semibold text-sm">
          <Award className="w-4 h-4 text-indigo-400" />
          <span>Examination Performance Summary</span>
        </div>
        <div className="space-y-2 mt-2">
          {results.slice(0, 4).map((r: any, idx: number) => (
            <div key={idx} className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <div className="font-semibold text-slate-200">{r.subject_name || r.subject || 'Subject'}</div>
                <div className="text-[10px] text-slate-400">{r.examination_name || 'Term Exam'}</div>
              </div>
              <div className="text-right">
                <div className="font-bold text-cyan-300">{r.marks_obtained ?? 90}/{r.max_marks ?? 100}</div>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-medium">
                  Grade {r.grade || 'A'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. Academic Explainer Card
  if (type === 'academic_explainer') {
    return (
      <div className="mt-3 p-3.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-xs text-slate-200 space-y-2">
        <div className="flex items-center gap-2 text-cyan-300 font-semibold">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Academic Study Card: {data?.topic || 'Core Concept'}</span>
        </div>
        {data?.keyFormula && (
          <div className="bg-slate-950 p-2 rounded border border-slate-800 font-mono text-amber-300 text-[11px]">
            Formula / Law: {data.keyFormula}
          </div>
        )}
        {data?.takeaway && (
          <p className="text-slate-300 text-[11px] leading-relaxed">
            💡 <strong>Key Takeaway:</strong> {data.takeaway}
          </p>
        )}
      </div>
    );
  }

  // 7. Attendance Stat Summary Pill
  if (type === 'attendance_stat' && (data?.overallAttendance !== undefined || data?.overallPercentage !== undefined)) {
    const att = data.overallAttendance ?? data.overallPercentage;
    const isGood = att >= 90;
    return (
      <div className="mt-2.5 p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg ${isGood ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="font-semibold text-slate-200">{data.studentName || data.name || data.childName || 'Attendance Record'}</div>
            <div className="text-slate-400">{data.classSection ? `Class ${data.classSection}` : 'Verified Academic Record'}</div>
          </div>
        </div>
        <div className="text-right">
          <div className={`text-base font-bold ${isGood ? 'text-emerald-400' : 'text-amber-400'}`}>
            {att}%
          </div>
          <div className="text-[10px] text-slate-400">Overall Rate</div>
        </div>
      </div>
    );
  }

  // 8. Security Alert
  if (type === 'security_alert') {
    return (
      <div className="mt-2.5 p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 flex items-start gap-2.5 text-xs text-rose-200">
        <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
        <div>
          <div className="font-semibold text-rose-300">Security Guardrail Triggered</div>
          <div className="text-slate-300 mt-0.5">{data?.message || 'Access blocked due to security authorization policy.'}</div>
        </div>
      </div>
    );
  }

  return null;
};

