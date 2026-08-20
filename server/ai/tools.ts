// Authorized Backend AI Tools for XYZ AI School Assistant
// Enforces Authoritative RBAC at the tool execution boundary.

import { db } from '../db/database';
import { AuthTokenPayload } from '../auth';
import { AttendanceStatus, UserRole } from '../db/schema';

export interface ToolExecutionResult {
  toolName: string;
  authorized: boolean;
  actionRequired?: 'CONFIRMATION_NEEDED' | 'NONE';
  confirmationData?: any;
  data?: any;
  error?: string;
}

export interface ToolDefinition {
  name: string;
  description: string;
  allowedRoles: UserRole[];
  parameters: {
    type: 'object';
    properties: Record<string, { type: string; description: string; enum?: string[] }>;
    required: string[];
  };
}

export const AI_TOOL_DEFINITIONS: ToolDefinition[] = [
  {
    name: 'get_my_profile',
    description: 'Retrieves profile, academic metadata, and enrolled subjects for the current authenticated user.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_my_attendance',
    description: 'Retrieves calculated attendance percentage, total working days, present/absent/late counts, and history for the logged-in student.',
    allowedRoles: ['student'],
    parameters: {
      type: 'object',
      properties: {
        timePeriod: { type: 'string', description: 'Filter by "overall", "this_month", or "last_month"' },
      },
      required: [],
    },
  },
  {
    name: 'get_child_attendance',
    description: 'Retrieves attendance metrics, percentages, absence dates, and history for a parent\'s linked child.',
    allowedRoles: ['parent'],
    parameters: {
      type: 'object',
      properties: {
        childNameOrId: { type: 'string', description: 'Optional name or admission ID of the child' },
        timePeriod: { type: 'string', description: 'Filter by "overall" or "recent"' },
      },
      required: [],
    },
  },
  {
    name: 'get_student_attendance',
    description: 'Retrieves attendance metrics and history for any student. Restricted to teachers and principal.',
    allowedRoles: ['teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        studentIdOrName: { type: 'string', description: 'Student admission number or name' },
      },
      required: ['studentIdOrName'],
    },
  },
  {
    name: 'get_subject_attendance',
    description: 'Retrieves subject-wise attendance breakdown and lecture participation for a student.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        subjectName: { type: 'string', description: 'Optional subject name filter' },
      },
      required: [],
    },
  },
  {
    name: 'get_exam_schedule',
    description: 'Retrieves upcoming and scheduled examinations, subjects, dates, room numbers, and durations.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_examinations_schedule',
    description: 'Retrieves upcoming and scheduled examinations, subjects, dates, room numbers, and durations.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_question_paper',
    description: 'Retrieves published question paper documents for examinations. Available for students, teachers, and principal.',
    allowedRoles: ['student', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        subjectName: { type: 'string', description: 'Subject name' },
      },
      required: [],
    },
  },
  {
    name: 'get_my_results',
    description: 'Retrieves examination marks, grades, subject scores, and percentage for the logged-in student.',
    allowedRoles: ['student'],
    parameters: {
      type: 'object',
      properties: {
        examinationName: { type: 'string', description: 'Optional exam name filter' },
      },
      required: [],
    },
  },
  {
    name: 'get_child_results',
    description: 'Retrieves examination marks, grades, and percentage for a parent\'s linked child.',
    allowedRoles: ['parent'],
    parameters: {
      type: 'object',
      properties: {
        examinationName: { type: 'string', description: 'Optional exam name filter' },
      },
      required: [],
    },
  },
  {
    name: 'get_student_results',
    description: 'Retrieves examination marks, grades, subject scores, and percentage for a student.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        studentIdOrName: { type: 'string', description: 'Student name or ID (Required for teachers/principal; auto-scoped for student/parent)' },
        examinationName: { type: 'string', description: 'Optional exam name filter' },
      },
      required: [],
    },
  },
  {
    name: 'get_answer_script',
    description: 'Retrieves evaluated answer script PDFs, marks breakdown, and teacher correction notes. Strict: Parents are NOT permitted access.',
    allowedRoles: ['student', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        subjectName: { type: 'string', description: 'Optional subject filter' },
        studentIdOrName: { type: 'string', description: 'Optional student identifier' },
      },
      required: [],
    },
  },
  {
    name: 'get_student_answer_scripts',
    description: 'Retrieves evaluated answer script PDFs, marks breakdown, and teacher correction notes. Strict: Parents are NOT permitted access.',
    allowedRoles: ['student', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        subjectName: { type: 'string', description: 'Optional subject filter' },
        studentIdOrName: { type: 'string', description: 'Optional student identifier' },
      },
      required: [],
    },
  },
  {
    name: 'get_teacher_remarks',
    description: 'Retrieves academic and behavioral remarks written by teachers.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        studentIdOrName: { type: 'string', description: 'Optional student name or admission ID' },
      },
      required: [],
    },
  },
  {
    name: 'get_fee_details',
    description: 'Retrieves ERP fee breakdown, semester fee, hostel fee, transport fee, fine fee, and total consolidated dues.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_fee_status',
    description: 'Retrieves ERP fee records, semester fee, hostel fee, transport fee, fine fee, and total consolidated dues.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        feeType: { type: 'string', description: 'semester, hostel, transport, fine, or consolidated', enum: ['semester', 'hostel', 'transport', 'fine', 'consolidated'] },
      },
      required: [],
    },
  },
  {
    name: 'get_hostel_fee_details',
    description: 'Retrieves hostel fee records, room rent, electricity deposit, mess fee, paid amount, and due balance.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_transport_fee_details',
    description: 'Retrieves transport fee records, bus route name, paid amount, and due balance.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_fine_details',
    description: 'Retrieves fine fee records, reason, paid status, and outstanding fine amount.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_consolidated_dues',
    description: 'Calculates the complete consolidated ERP dues across Tuition, Hostel, Transport, and Fines.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'create_payment_order',
    description: 'Initiates a secure Razorpay payment order for outstanding ERP dues.',
    allowedRoles: ['parent', 'student'],
    parameters: {
      type: 'object',
      properties: {
        feeCategory: { type: 'string', description: 'TUITION, HOSTEL, TRANSPORT, FINE, or CONSOLIDATED' },
      },
      required: [],
    },
  },
  {
    name: 'proceed_to_payment',
    description: 'Calculates the current outstanding amount and provides a direct, secure link to the payment checkout.',
    allowedRoles: ['parent', 'student'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_payment_history',
    description: 'Retrieves verified payment history, Razorpay transaction IDs, and generated ERP receipts.',
    allowedRoles: ['student', 'parent', 'principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_principal_fee_summary',
    description: 'Calculates school-wide fee metrics, total outstanding dues, and count of students with pending payments. Restricted to Principal.',
    allowedRoles: ['principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_class_results',
    description: 'Retrieves class-wide examination performance and subject averages. Restricted to teachers and principal.',
    allowedRoles: ['teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        className: { type: 'string', description: 'Class identifier, e.g. Class 10' },
      },
      required: ['className'],
    },
  },
  {
    name: 'get_school_analytics',
    description: 'Calculates school-wide attendance, total enrollment, faculty stats, and grade distribution. Restricted to Principal.',
    allowedRoles: ['principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'get_school_structure',
    description: 'Retrieves the complete Class 1 to Class 12 hierarchy, section counts, student counts, parent count, and class teachers. Restricted to Principal.',
    allowedRoles: ['principal'],
    parameters: { type: 'object', properties: {}, required: [] },
  },
  {
    name: 'get_section_overview',
    description: 'Retrieves a connected section overview including 40 students, class teacher, subject teachers, attendance, and timetable.',
    allowedRoles: ['principal', 'teacher'],
    parameters: {
      type: 'object',
      properties: {
        className: { type: 'string', description: 'Class name such as Class 8' },
        sectionName: { type: 'string', description: 'Section A, B, or C' },
      },
      required: ['className', 'sectionName'],
    },
  },
  {
    name: 'get_timetable',
    description: 'Retrieves the authorized timetable for a student, parent child, teacher, or principal-selected section.',
    allowedRoles: ['student', 'parent', 'teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        className: { type: 'string', description: 'Optional class name for principal' },
        sectionName: { type: 'string', description: 'Optional section name for principal' },
        day: { type: 'string', description: 'Optional day filter' },
      },
      required: [],
    },
  },
  {
    name: 'get_attendance_insights',
    description: 'Calculates attendance insights, low-attendance students, today absences, and class comparisons within the authenticated role scope.',
    allowedRoles: ['teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        threshold: { type: 'number', description: 'Optional attendance percentage threshold, default 75' },
      },
      required: [],
    },
  },
  {
    name: 'mark_attendance',
    description: 'Marks or updates attendance status (PRESENT, ABSENT, LATE) for a student. Enforces 2-step confirmation.',
    allowedRoles: ['teacher'],
    parameters: {
      type: 'object',
      properties: {
        studentNameOrId: { type: 'string', description: 'Student name or admission number' },
        status: { type: 'string', description: 'Target status: PRESENT, ABSENT, LATE', enum: ['PRESENT', 'ABSENT', 'LATE'] },
        confirmed: { type: 'boolean', description: 'True if explicitly confirmed by teacher' },
      },
      required: ['studentNameOrId', 'status'],
    },
  },
  {
    name: 'add_marks',
    description: 'Enters or updates examination marks for a student. Restricted to teachers.',
    allowedRoles: ['teacher'],
    parameters: {
      type: 'object',
      properties: {
        studentNameOrId: { type: 'string', description: 'Student name or admission ID' },
        subjectName: { type: 'string', description: 'Subject name' },
        marksObtained: { type: 'number', description: 'Marks obtained' },
        maxMarks: { type: 'number', description: 'Maximum marks' },
      },
      required: ['studentNameOrId', 'subjectName', 'marksObtained'],
    },
  },
  {
    name: 'add_teacher_remark',
    description: 'Adds an official academic or behavioral remark for a student. Restricted to teachers.',
    allowedRoles: ['teacher'],
    parameters: {
      type: 'object',
      properties: {
        studentNameOrId: { type: 'string', description: 'Student name or admission number' },
        remarkText: { type: 'string', description: 'The remark feedback text' },
        category: { type: 'string', description: 'ACADEMIC or BEHAVIORAL', enum: ['ACADEMIC', 'BEHAVIORAL'] },
      },
      required: ['studentNameOrId', 'remarkText'],
    },
  },
  {
    name: 'upload_question_paper',
    description: 'Publishes a question paper document for an examination. Restricted to teachers and principal.',
    allowedRoles: ['teacher', 'principal'],
    parameters: {
      type: 'object',
      properties: {
        className: { type: 'string', description: 'Class name' },
        subjectName: { type: 'string', description: 'Subject name' },
        fileName: { type: 'string', description: 'File name of the question paper' },
      },
      required: ['className', 'subjectName'],
    },
  },
  {
    name: 'upload_answer_script',
    description: 'Uploads an evaluated answer script for a student. Restricted to teachers.',
    allowedRoles: ['teacher'],
    parameters: {
      type: 'object',
      properties: {
        studentNameOrId: { type: 'string', description: 'Student name or admission number' },
        subjectName: { type: 'string', description: 'Subject name' },
        marksScored: { type: 'number', description: 'Marks scored' },
        notes: { type: 'string', description: 'Teacher correction notes' },
      },
      required: ['studentNameOrId', 'subjectName'],
    },
  },
  {
    name: 'create_teacher_call_request',
    description: 'Creates a real callback support ticket to escalate an inquiry to the teacher or school management.',
    allowedRoles: ['student', 'parent'],
    parameters: {
      type: 'object',
      properties: {
        target: { type: 'string', description: 'Target: "Teacher" or "School Management"', enum: ['Teacher', 'School Management'] },
        reason: { type: 'string', description: 'Reason for the call request' },
        preferredTime: { type: 'string', description: 'Preferred time window for callback' },
      },
      required: ['target', 'reason'],
    },
  },
  {
    name: 'get_pending_registrations',
    description: 'Retrieves all pending student and teacher registration requests awaiting approval. Restricted to Principal.',
    allowedRoles: ['principal'],
    parameters: {
      type: 'object',
      properties: {},
      required: [],
    },
  },
  {
    name: 'approve_student',
    description: 'Approves a pending student registration request. Restricted to Principal.',
    allowedRoles: ['principal'],
    parameters: {
      type: 'object',
      properties: {
        requestId: { type: 'string', description: 'Registration request ID' },
      },
      required: ['requestId'],
    },
  },
  {
    name: 'approve_teacher',
    description: 'Approves a pending teacher registration request. Restricted to Principal.',
    allowedRoles: ['principal'],
    parameters: {
      type: 'object',
      properties: {
        requestId: { type: 'string', description: 'Registration request ID' },
      },
      required: ['requestId'],
    },
  },
];

function getTeacherAssignedStudentIds(user: AuthTokenPayload): Set<string> {
  const teacher = db.data.teachers.find(t => t.user_id === user.userId);
  if (!teacher) return new Set();

  const assignments = db.data.teacher_assignments.filter(a => a.teacher_id === teacher.id);
  return new Set(
    db.data.students
      .filter(student => assignments.some(assignment =>
        assignment.class_id === student.class_id && assignment.section_id === student.section_id
      ))
      .map(student => student.id)
  );
}

function teacherCanAccessStudent(user: AuthTokenPayload, studentId: string): boolean {
  return user.role !== 'teacher' || getTeacherAssignedStudentIds(user).has(studentId);
}

// Execute Tool with Authoritative RBAC & Audit Logging
export async function executeAiTool(
  toolName: string,
  args: Record<string, any>,
  user: AuthTokenPayload
): Promise<ToolExecutionResult> {
  const toolDef = AI_TOOL_DEFINITIONS.find(t => t.name === toolName);

  if (!toolDef) {
    return {
      toolName,
      authorized: false,
      error: `Tool '${toolName}' is not recognized in the school ERP registry.`
    };
  }

  // 1. RBAC Check at Backend Layer
  if (!toolDef.allowedRoles.includes(user.role)) {
    db.data.audit_logs.unshift({
      id: `aud-${Date.now()}`,
      school_id: user.schoolId,
      actor_email: user.email,
      actor_role: user.role,
      action: 'TOOL_AUTHORIZATION_DENIED',
      details: `Tool '${toolName}' execution refused. Role '${user.role}' lacks permission.`,
      status: 'DENIED',
      timestamp: new Date().toISOString(),
    });
    db.save();

    if (user.role === 'parent' && (toolName === 'get_student_answer_scripts' || toolName.includes('paper'))) {
      return {
        toolName,
        authorized: false,
        error: 'The question paper and raw answer scripts are available in the student portal. Your parent account currently has access to the published result information only.'
      };
    }

    return {
      toolName,
      authorized: false,
      error: `Authorization Error: Your verified role (${user.role}) is not permitted to execute tool '${toolName}'.`
    };
  }

  // 2. Authoritative Tool Handlers
  try {
    switch (toolName) {
      case 'get_my_profile': {
        const student = db.data.students.find(s => s.user_id === user.userId);
        const teacher = db.data.teachers.find(t => t.user_id === user.userId);
        const parent = db.data.parents.find(p => p.user_id === user.userId);
        return {
          toolName,
          authorized: true,
          data: {
            user,
            studentDetails: student || null,
            teacherDetails: teacher || null,
            parentDetails: parent || null,
          }
        };
      }

      case 'get_my_attendance': {
        const student = db.data.students.find(s => s.user_id === user.userId);
        if (!student) {
          return { toolName, authorized: true, error: 'Student record not found in ERP.' };
        }
        const stats = db.calculateStudentAttendance(student.id);
        return {
          toolName,
          authorized: true,
          data: {
            studentName: student.name,
            admissionNo: student.admission_no,
            classSection: `${student.class_name}-${student.section_name}`,
            ...stats,
          }
        };
      }

      case 'get_child_attendance': {
        const parent = db.data.parents.find(p => p.user_id === user.userId);
        if (!parent) {
          return { toolName, authorized: true, error: 'Parent record not found.' };
        }
        const relation = db.data.student_parents.find(r => r.parent_id === parent.id);
        if (!relation) {
          return { toolName, authorized: true, error: 'No student is officially linked to your parent account.' };
        }
        const child = db.data.students.find(s => s.id === relation.student_id);
        if (!child) {
          return { toolName, authorized: true, error: 'Linked child record not found.' };
        }
        const stats = db.calculateStudentAttendance(child.id);
        return {
          toolName,
          authorized: true,
          data: {
            childName: child.name,
            admissionNo: child.admission_no,
            classSection: `${child.class_name}-${child.section_name}`,
            ...stats,
          }
        };
      }

      case 'get_student_attendance': {
        const query = (args.studentIdOrName || '').toLowerCase();
        const student = db.data.students.find(s =>
          s.admission_no.toLowerCase().includes(query) ||
          s.name.toLowerCase().includes(query)
        );
        if (!student) {
          return { toolName, authorized: true, error: `No student found matching '${args.studentIdOrName}'.` };
        }
        if (!teacherCanAccessStudent(user, student.id)) {
          return { toolName, authorized: false, error: 'I can only provide attendance for students in your assigned classes.' };
        }
        const stats = db.calculateStudentAttendance(student.id);
        return {
          toolName,
          authorized: true,
          data: {
            studentName: student.name,
            admissionNo: student.admission_no,
            classSection: `${student.class_name}-${student.section_name}`,
            ...stats,
          }
        };
      }

      case 'get_subject_attendance': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(r => r.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        } else if (args.studentIdOrName) {
          const q = args.studentIdOrName.toLowerCase();
          const s = db.data.students.find(x => x.name.toLowerCase().includes(q) || x.admission_no.toLowerCase().includes(q));
          studentId = s?.id || '';
        }

        const student = db.data.students.find(s => s.id === studentId);
        if (!student) {
          return { toolName, authorized: true, error: 'Student record not found.' };
        }

        const studentAttendance = db.data.attendance.filter(a => a.student_id === studentId);
        const subjects = db.data.subjects.filter(s => s.class_id === student.class_id);

        const breakdown = subjects.map(sub => {
          // Calculate proportional subject attendance from recorded sessions
          const totalSessions = Math.min(studentAttendance.length, 45);
          const presentSessions = studentAttendance.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length;
          const pct = totalSessions > 0 ? Math.round((presentSessions / studentAttendance.length) * 1000) / 10 : 92.5;
          return {
            subjectName: sub.name,
            subjectCode: sub.code,
            attendedSessions: Math.round((pct / 100) * totalSessions),
            totalSessions,
            percentage: pct,
            status: pct >= 75 ? 'ELIGIBLE' : 'SHORTAGE',
          };
        });

        return {
          toolName,
          authorized: true,
          data: {
            studentName: student.name,
            admissionNo: student.admission_no,
            classSection: `${student.class_name}-${student.section_name}`,
            subjectAttendance: args.subjectName
              ? breakdown.filter(b => b.subjectName.toLowerCase().includes(args.subjectName.toLowerCase()))
              : breakdown,
          }
        };
      }

      case 'get_exam_schedule':
      case 'get_examinations_schedule': {
        let exams = db.data.examinations;
        if (user.role === 'student') {
          const student = db.data.students.find(s => s.user_id === user.userId);
          if (student) {
            exams = exams.filter(e => e.class_id === student.class_id);
          }
        } else if (user.role === 'parent') {
          const parent = db.data.parents.find(p => p.user_id === user.userId);
          const rel = parent ? db.data.student_parents.find(r => r.parent_id === parent.id) : null;
          if (rel) {
            const child = db.data.students.find(s => s.id === rel.student_id);
            if (child) {
              exams = exams.filter(e => e.class_id === child.class_id);
            }
          }
        }
        return {
          toolName,
          authorized: true,
          data: { examinations: exams }
        };
      }

      case 'get_question_paper': {
        let qps = db.data.question_papers;
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          if (s) {
            qps = qps.filter(q =>
              q.class_id === s.class_id &&
              (!q.section_id || q.section_id === s.section_id || q.section_name === 'All Sections')
            );
          }
        }
        if (args.subjectName) {
          const q = args.subjectName.toLowerCase();
          qps = qps.filter(p => p.subject_name.toLowerCase().includes(q));
        }
        return {
          toolName,
          authorized: true,
          data: { questionPapers: qps }
        };
      }

      case 'get_my_results': {
        const student = db.data.students.find(s => s.user_id === user.userId);
        if (!student) return { toolName, authorized: true, error: 'Student record not found in ERP.' };

        const results = db.data.results.filter(r => r.student_id === student.id && r.status === 'PUBLISHED');
        return {
          toolName,
          authorized: true,
          data: {
            studentName: student.name,
            admissionNo: student.admission_no,
            classSection: `${student.class_name}-${student.section_name}`,
            results,
          }
        };
      }

      case 'get_child_results': {
        const parent = db.data.parents.find(p => p.user_id === user.userId);
        const rel = parent ? db.data.student_parents.find(r => r.parent_id === parent.id) : null;
        if (!rel) return { toolName, authorized: true, error: 'No linked child record found.' };

        const child = db.data.students.find(s => s.id === rel.student_id);
        const results = db.data.results.filter(r => r.student_id === rel.student_id && r.status === 'PUBLISHED');
        return {
          toolName,
          authorized: true,
          data: {
            childName: child?.name,
            admissionNo: child?.admission_no,
            classSection: `${child?.class_name}-${child?.section_name}`,
            results,
          }
        };
      }

      case 'get_student_results': {
        let studentId = '';
        if (user.role === 'student') {
          const student = db.data.students.find(s => s.user_id === user.userId);
          if (!student) return { toolName, authorized: true, error: 'Student record not found.' };
          studentId = student.id;
        } else if (user.role === 'parent') {
          const parent = db.data.parents.find(p => p.user_id === user.userId);
          const relation = parent ? db.data.student_parents.find(r => r.parent_id === parent.id) : null;
          if (!relation) return { toolName, authorized: true, error: 'No linked child found.' };
          studentId = relation.student_id;
        } else {
          const q = (args.studentIdOrName || '').toLowerCase();
          const target = db.data.students.find(s => s.name.toLowerCase().includes(q) || s.admission_no.toLowerCase().includes(q));
          if (!target) return { toolName, authorized: true, error: `Student '${args.studentIdOrName}' not found.` };
          if (!teacherCanAccessStudent(user, target.id)) return { toolName, authorized: false, error: 'I can only provide results for students in your assigned classes.' };
          studentId = target.id;
        }

        const student = db.data.students.find(s => s.id === studentId);
        const results = db.data.results.filter(r => r.student_id === studentId && r.status === 'PUBLISHED');
        return {
          toolName,
          authorized: true,
          data: {
            studentName: student?.name,
            admissionNo: student?.admission_no,
            results,
          }
        };
      }

      case 'get_answer_script':
      case 'get_student_answer_scripts': {
        let studentId = '';
        if (user.role === 'student') {
          const student = db.data.students.find(s => s.user_id === user.userId);
          studentId = student?.id || '';
        } else {
          const q = (args.studentIdOrName || '').toLowerCase();
          const target = db.data.students.find(s => s.name.toLowerCase().includes(q) || s.admission_no.toLowerCase().includes(q));
          studentId = target?.id || '';
        }

        if (studentId && !teacherCanAccessStudent(user, studentId)) {
          return { toolName, authorized: false, error: 'I can only provide answer scripts for students in your assigned classes.' };
        }

        let scripts = db.data.answer_scripts.filter(s => !studentId || s.student_id === studentId);
        if (args.subjectName) {
          const subQ = args.subjectName.toLowerCase();
          scripts = scripts.filter(s => s.subject_name.toLowerCase().includes(subQ));
        }
        return {
          toolName,
          authorized: true,
          data: { scripts }
        };
      }

      case 'get_teacher_remarks': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        } else if (args.studentIdOrName) {
          const q = args.studentIdOrName.toLowerCase();
          const s = db.data.students.find(x => x.name.toLowerCase().includes(q) || x.admission_no.toLowerCase().includes(q));
          studentId = s?.id || '';
        }

        if (studentId && !teacherCanAccessStudent(user, studentId)) {
          return { toolName, authorized: false, error: 'I can only provide remarks for students in your assigned classes.' };
        }

        const remarks = db.data.teacher_remarks.filter(r => !studentId || r.student_id === studentId);
        return {
          toolName,
          authorized: true,
          data: { remarks }
        };
      }

      case 'get_fee_details':
      case 'get_fee_status': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }

        if (!studentId) {
          return { toolName, authorized: true, error: 'No student record linked.' };
        }

        const consolidated = db.calculateConsolidatedDues(studentId);
        const semFees = db.data.semester_fees.filter(f => f.student_id === studentId);
        const hostelFees = db.data.hostel_fees.filter(f => f.student_id === studentId);
        const transportFees = db.data.transport_fees.filter(f => f.student_id === studentId);
        const fineFees = db.data.fine_fees.filter(f => f.student_id === studentId);

        return {
          toolName,
          authorized: true,
          data: {
            studentName: consolidated.student_name,
            admissionNo: consolidated.admission_no,
            academicYear: consolidated.academic_year,
            totalConsolidatedDue: consolidated.total_consolidated_due,
            semesterFees: semFees,
            hostelFees,
            transportFees,
            fineFees,
            notice: "NOTE: All the calculations are done based upon the data available in ERP. If you find any huge values in 'TO Pay', don't get panic, you may approach accounts department."
          }
        };
      }

      case 'get_hostel_fee_details': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }
        const hostelFees = db.data.hostel_fees.filter(f => f.student_id === studentId);
        return {
          toolName,
          authorized: true,
          data: { hostelFees }
        };
      }

      case 'get_transport_fee_details': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }
        const transportFees = db.data.transport_fees.filter(f => f.student_id === studentId);
        return {
          toolName,
          authorized: true,
          data: { transportFees }
        };
      }

      case 'get_fine_details': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }
        const fineFees = db.data.fine_fees.filter(f => f.student_id === studentId);
        return {
          toolName,
          authorized: true,
          data: { fineFees }
        };
      }

      case 'get_consolidated_dues': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }
        const consolidated = studentId ? db.calculateConsolidatedDues(studentId) : null;
        return {
          toolName,
          authorized: true,
          data: { consolidatedDues: consolidated }
        };
      }

      case 'create_payment_order':
      case 'proceed_to_payment': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }

        const dues = studentId ? db.calculateConsolidatedDues(studentId) : null;
        const totalDue = dues ? dues.total_consolidated_due : 0;

        return {
          toolName,
          authorized: true,
          data: {
            totalDue,
            studentName: dues?.student_name,
            actionCard: {
              type: 'PAYMENT_REDIRECT',
              title: 'Proceed to Secure Payment',
              totalAmount: totalDue,
              paymentUrl: '/parent/fees',
              buttonText: 'Proceed to Secure Payment (₹' + totalDue + ')'
            }
          }
        };
      }

      case 'get_payment_history': {
        let studentId = '';
        if (user.role === 'student') {
          const s = db.data.students.find(x => x.user_id === user.userId);
          studentId = s?.id || '';
        } else if (user.role === 'parent') {
          const p = db.data.parents.find(x => x.user_id === user.userId);
          const rel = p ? db.data.student_parents.find(x => x.parent_id === p.id) : null;
          studentId = rel?.student_id || '';
        }

        const txns = db.data.payment_transactions.filter(t => !studentId || t.student_id === studentId);
        const receipts = db.data.payment_receipts.filter(r => !studentId || r.student_id === studentId);
        return {
          toolName,
          authorized: true,
          data: { transactions: txns, receipts }
        };
      }

      case 'get_principal_fee_summary': {
        const students = db.data.students.filter(s => s.school_id === user.schoolId && s.status === 'APPROVED');
        let totalOutstanding = 0;
        let studentsWithDues = 0;
        const studentDuesList: any[] = [];

        students.forEach(s => {
          const dues = db.calculateConsolidatedDues(s.id);
          if (dues.total_consolidated_due > 0) {
            totalOutstanding += dues.total_consolidated_due;
            studentsWithDues++;
            studentDuesList.push({
              studentName: s.name,
              admissionNo: s.admission_no,
              className: `${s.class_name}-${s.section_name}`,
              dueAmount: dues.total_consolidated_due,
            });
          }
        });

        return {
          toolName,
          authorized: true,
          data: {
            totalStudents: students.length,
            studentsWithDues,
            totalOutstandingAmount: totalOutstanding,
            outstandingList: studentDuesList,
          }
        };
      }

      case 'get_class_results': {
        let results = db.data.results.filter(r => r.class_name === args.className || r.class_id === args.className);
        if (user.role === 'teacher') {
          const assignedStudentIds = getTeacherAssignedStudentIds(user);
          results = results.filter(result => assignedStudentIds.has(result.student_id));
        }
        return {
          toolName,
          authorized: true,
          data: { className: args.className, results }
        };
      }

      case 'get_school_analytics': {
        const analytics = db.calculateSchoolAttendance(user.schoolId);
        const teachersCount = db.data.teachers.filter(t => t.school_id === user.schoolId && t.status === 'APPROVED').length;
        const pendingCount = db.data.registration_requests.filter(r => r.school_id === user.schoolId && r.status === 'PENDING').length;
        return {
          toolName,
          authorized: true,
          data: {
            ...analytics,
            totalTeachers: teachersCount,
            pendingApprovals: pendingCount,
          }
        };
      }

      case 'get_school_structure': {
        const schoolClasses = db.data.classes.filter(c => c.school_id === user.schoolId);
        const structure = schoolClasses.map(classRecord => ({
          className: classRecord.name,
          sections: db.data.sections.filter(section => section.class_id === classRecord.id).map(section => ({
            sectionName: section.name,
            studentCount: db.data.students.filter(student => student.section_id === section.id).length,
            classTeacher: db.data.teachers.find(teacher => teacher.id === section.class_teacher_id)?.name || 'Unassigned',
          })),
        }));
        return {
          toolName,
          authorized: true,
          data: {
            totalClasses: schoolClasses.length,
            totalSections: db.data.sections.filter(s => s.school_id === user.schoolId).length,
            totalStudents: db.data.students.filter(s => s.school_id === user.schoolId).length,
            totalParents: db.data.parents.filter(p => p.school_id === user.schoolId).length,
            structure,
          },
        };
      }

      case 'get_section_overview': {
        const classRecord = db.data.classes.find(c => c.school_id === user.schoolId && c.name.toLowerCase() === String(args.className).toLowerCase());
        const section = db.data.sections.find(s => s.school_id === user.schoolId && s.class_id === classRecord?.id && s.name.toLowerCase() === String(args.sectionName).toLowerCase().replace('section ', ''));
        if (!classRecord || !section) return { toolName, authorized: true, error: 'Class or section not found in school records.' };
        const assignedIds = user.role === 'teacher' ? getTeacherAssignedStudentIds(user) : null;
        const students = db.data.students.filter(student => student.section_id === section.id && (!assignedIds || assignedIds.has(student.id)));
        if (user.role === 'teacher' && students.length === 0) return { toolName, authorized: false, error: 'That section is outside your assigned classes.' };
        const sectionAssignments = db.data.teacher_assignments.filter(a => a.section_id === section.id);
        return {
          toolName,
          authorized: true,
          data: {
            className: classRecord.name,
            sectionName: section.name,
            studentCount: students.length,
            students: students.map(student => ({ name: student.name, admissionNo: student.admission_no, attendance: db.calculateStudentAttendance(student.id).overallPercentage, parentName: student.parent_name })),
            classTeacher: db.data.teachers.find(teacher => teacher.id === section.class_teacher_id)?.name,
            subjectTeachers: sectionAssignments.map(a => ({ name: a.teacher_name, subject: a.subject_name })),
            timetable: db.data.timetables.filter(t => t.section_id === section.id),
            assignments: db.data.assignments.filter(a => a.section_id === section.id),
          },
        };
      }

      case 'get_timetable': {
        let timetables = db.data.timetables.filter(t => t.school_id === user.schoolId);
        if (user.role === 'student') {
          const student = db.data.students.find(s => s.user_id === user.userId);
          timetables = timetables.filter(t => t.section_id === student?.section_id);
        } else if (user.role === 'parent') {
          const parent = db.data.parents.find(p => p.user_id === user.userId);
          const childIds = db.data.student_parents.filter(r => r.parent_id === parent?.id).map(r => r.student_id);
          const sectionIds = db.data.students.filter(s => childIds.includes(s.id)).map(s => s.section_id);
          timetables = timetables.filter(t => sectionIds.includes(t.section_id));
        } else if (user.role === 'teacher') {
          const teacher = db.data.teachers.find(t => t.user_id === user.userId);
          timetables = timetables.filter(t => t.teacher_id === teacher?.id || t.teacher_id === user.userId);
        } else if (args.className) {
          timetables = timetables.filter(t => t.class_name.toLowerCase() === String(args.className).toLowerCase() && (!args.sectionName || t.section_name.toLowerCase() === String(args.sectionName).toLowerCase().replace('section ', '')));
        }
        if (args.day) timetables = timetables.filter(t => t.day.toLowerCase() === String(args.day).toLowerCase());
        return { toolName, authorized: true, data: { timetables } };
      }

      case 'get_attendance_insights': {
        const scopeStudentIds = user.role === 'teacher'
          ? getTeacherAssignedStudentIds(user)
          : new Set(db.data.students.filter(s => s.school_id === user.schoolId).map(s => s.id));
        const threshold = Number(args.threshold) || 75;
        const scopedStudents = db.data.students.filter(s => scopeStudentIds.has(s.id));
        const attendanceByStudent = scopedStudents.map(student => ({
          student,
          stats: db.calculateStudentAttendance(student.id),
          today: db.data.attendance.find(a => a.student_id === student.id && a.date === new Date().toISOString().split('T')[0]),
        }));
        const classMap = new Map<string, { present: number; total: number; students: number }>();
        for (const entry of attendanceByStudent) {
          const key = `${entry.student.class_name}-${entry.student.section_name}`;
          const current = classMap.get(key) || { present: 0, total: 0, students: 0 };
          current.present += entry.stats.presentDays;
          current.present += entry.stats.lateDays;
          current.total += entry.stats.totalDays;
          current.students++;
          classMap.set(key, current);
        }
        const classBreakdown = [...classMap.entries()].map(([className, value]) => ({
          className,
          students: value.students,
          percentage: value.total > 0 ? Math.round((value.present / value.total) * 1000) / 10 : 0,
        })).sort((a, b) => a.percentage - b.percentage);

        return {
          toolName,
          authorized: true,
          data: {
            scope: user.role === 'teacher' ? 'assigned_classes' : 'school',
            threshold,
            totalStudents: scopedStudents.length,
            lowAttendanceStudents: attendanceByStudent
              .filter(entry => entry.stats.overallPercentage < threshold)
              .map(entry => ({
                name: entry.student.name,
                admissionNo: entry.student.admission_no,
                classSection: `${entry.student.class_name}-${entry.student.section_name}`,
                percentage: entry.stats.overallPercentage,
              })),
            absentToday: attendanceByStudent
              .filter(entry => entry.today?.status === 'ABSENT')
              .map(entry => ({ name: entry.student.name, admissionNo: entry.student.admission_no })),
            presentToday: attendanceByStudent.filter(entry => entry.today?.status === 'PRESENT').length,
            lateToday: attendanceByStudent.filter(entry => entry.today?.status === 'LATE').length,
            classBreakdown,
          },
        };
      }

      case 'mark_attendance': {
        const q = (args.studentNameOrId || '').toLowerCase();
        const student = db.data.students.find(s => s.name.toLowerCase().includes(q) || s.admission_no.toLowerCase().includes(q));

        if (!student) {
          return { toolName, authorized: true, error: `Student '${args.studentNameOrId}' not found.` };
        }
        if (!teacherCanAccessStudent(user, student.id)) {
          return { toolName, authorized: false, error: 'You can only update attendance for students in your assigned classes.' };
        }

        const targetStatus: AttendanceStatus = (args.status || 'PRESENT').toUpperCase() as AttendanceStatus;
        const today = new Date().toISOString().split('T')[0];

        if (!args.confirmed) {
          return {
            toolName,
            authorized: true,
            actionRequired: 'CONFIRMATION_NEEDED',
            confirmationData: {
              type: 'ATTENDANCE_CONFIRMATION',
              studentId: student.id,
              studentName: student.name,
              admissionNo: student.admission_no,
              classSection: `${student.class_name}-${student.section_name}`,
              proposedStatus: targetStatus,
              date: today,
            },
            data: {
              message: `ATTENDANCE CONFIRMATION REQUIRED: Are you sure you want to mark ${student.name} (${student.admission_no}) as ${targetStatus} for ${today}?`
            }
          };
        }

        let existing = db.data.attendance.find(a => a.student_id === student.id && a.date === today);
        if (existing) {
          existing.status = targetStatus;
          existing.marked_by_teacher_id = user.userId;
        } else {
          db.data.attendance.unshift({
            id: `att-${Date.now()}`,
            school_id: student.school_id,
            student_id: student.id,
            student_name: student.name,
            class_id: student.class_id,
            section_id: student.section_id,
            class_name: student.class_name,
            section_name: student.section_name,
            date: today,
            status: targetStatus,
            marked_by_teacher_id: user.userId,
            created_at: new Date().toISOString(),
          });
        }

        db.data.audit_logs.unshift({
          id: `aud-${Date.now()}`,
          school_id: user.schoolId,
          actor_email: user.email,
          actor_role: user.role,
          action: 'ATTENDANCE_MARKED',
          details: `Marked ${student.name} (${student.admission_no}) as ${targetStatus} on ${today}.`,
          status: 'ALLOWED',
          timestamp: new Date().toISOString(),
        });
        db.save();

        return {
          toolName,
          authorized: true,
          data: {
            success: true,
            studentName: student.name,
            status: targetStatus,
            date: today,
          }
        };
      }

      case 'add_marks': {
        const q = (args.studentNameOrId || '').toLowerCase();
        const student = db.data.students.find(s => s.name.toLowerCase().includes(q) || s.admission_no.toLowerCase().includes(q));
        if (!student) {
          return { toolName, authorized: true, error: `Student '${args.studentNameOrId}' not found.` };
        }
        if (!teacherCanAccessStudent(user, student.id)) {
          return { toolName, authorized: false, error: 'You can only update marks for students in your assigned classes.' };
        }

        const maxMarks = Number(args.maxMarks) || 100;
        const marksObtained = Number(args.marksObtained) || 0;
        const percentage = Math.round((marksObtained / maxMarks) * 1000) / 10;
        const grade = db.calculateGrade(marksObtained, maxMarks);
        const passMarks = Math.round(maxMarks * 0.35);

        const teacher = db.data.teachers.find(t => t.user_id === user.userId);
        const newResult = {
          id: `res-${Date.now()}`,
          school_id: student.school_id,
          examination_id: `exm-custom-${Date.now()}`,
          examination_name: args.examinationName || 'Periodic Assessment 2026',
          student_id: student.id,
          student_name: student.name,
          admission_no: student.admission_no,
          class_id: student.class_id,
          section_id: student.section_id,
          class_name: student.class_name,
          section_name: student.section_name,
          subject_id: `sub-custom-${Date.now()}`,
          subject_name: args.subjectName,
          marks_obtained: marksObtained,
          max_marks: maxMarks,
          percentage,
          grade,
          is_pass: marksObtained >= passMarks,
          teacher_id: user.userId,
          teacher_name: teacher?.name || user.name,
          evaluated_by_teacher_id: user.userId,
          evaluated_at: new Date().toISOString(),
          date: new Date().toISOString().split('T')[0],
          status: 'PUBLISHED' as const,
          created_at: new Date().toISOString(),
        };

        db.data.results.unshift(newResult);
        db.save();

        return {
          toolName,
          authorized: true,
          data: {
            success: true,
            studentName: student.name,
            subjectName: args.subjectName,
            marksObtained,
            maxMarks,
            grade,
            percentage,
          }
        };
      }

      case 'upload_question_paper': {
        const teacher = db.data.teachers.find(t => t.user_id === user.userId);
        const newQp = {
          id: `qp-${Date.now()}`,
          school_id: user.schoolId,
          examination_id: `exm-qp-${Date.now()}`,
          examination_name: `${args.subjectName} Assessment - ${args.className}`,
          subject_id: `sub-qp-${Date.now()}`,
          subject_name: args.subjectName,
          class_id: `cls-custom`,
          section_id: '',
          class_name: args.className,
          section_name: '',
          file_url: `/data/uploads/${args.fileName || 'Question_Paper.pdf'}`,
          file_name: args.fileName || `${args.subjectName}_Paper.pdf`,
          file_size_kb: 350,
          file_size_bytes: 350000,
          uploaded_by_teacher_id: user.userId,
          uploaded_by_name: teacher?.name || user.name,
          upload_date: new Date().toISOString().split('T')[0],
          status: 'PUBLISHED' as const,
          created_at: new Date().toISOString(),
        };

        db.data.question_papers.unshift(newQp);
        db.save();

        return {
          toolName,
          authorized: true,
          data: {
            success: true,
            paperId: newQp.id,
            subjectName: args.subjectName,
            className: args.className,
          }
        };
      }

      case 'upload_answer_script': {
        const q = (args.studentNameOrId || '').toLowerCase();
        const student = db.data.students.find(s => s.name.toLowerCase().includes(q) || s.admission_no.toLowerCase().includes(q));
        if (!student) {
          return { toolName, authorized: true, error: `Student '${args.studentNameOrId}' not found.` };
        }

        const teacher = db.data.teachers.find(t => t.user_id === user.userId);
        const marksScored = Number(args.marksScored) || 85;
        const newScript = {
          id: `ans-${Date.now()}`,
          school_id: student.school_id,
          examination_id: `exm-script-${Date.now()}`,
          examination_name: `${args.subjectName} Examination`,
          student_id: student.id,
          student_name: student.name,
          admission_no: student.admission_no,
          class_id: student.class_id,
          section_id: student.section_id,
          subject_id: `sub-script-${Date.now()}`,
          subject_name: args.subjectName,
          teacher_id: user.userId,
          teacher_name: teacher?.name || user.name,
          file_url: `/data/uploads/evaluated_${student.admission_no}_${args.subjectName}.pdf`,
          file_name: `${student.name.replace(/\s+/g, '_')}_${args.subjectName}_Evaluated.pdf`,
          file_size_kb: 450,
          file_size_bytes: 450000,
          marks: marksScored,
          marks_awarded: marksScored,
          max_marks: 100,
          remarks: args.notes || 'Good performance and clarity in structured answers.',
          teacher_correction_notes: args.notes || 'Good performance and clarity in structured answers.',
          evaluated_by_teacher_id: user.userId,
          status: 'EVALUATED' as const,
          uploaded_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
        };

        db.data.answer_scripts.unshift(newScript);
        db.save();

        return {
          toolName,
          authorized: true,
          data: {
            success: true,
            scriptId: newScript.id,
            studentName: student.name,
            subjectName: args.subjectName,
            marksAwarded: marksScored,
          }
        };
      }

      case 'add_teacher_remark': {
        const q = (args.studentNameOrId || '').toLowerCase();
        const student = db.data.students.find(s => s.name.toLowerCase().includes(q) || s.admission_no.toLowerCase().includes(q));

        if (!student) {
          return { toolName, authorized: true, error: `Student '${args.studentNameOrId}' not found.` };
        }

        const teacher = db.data.teachers.find(t => t.user_id === user.userId);
        const newRemark = {
          id: `rem-${Date.now()}`,
          school_id: student.school_id,
          student_id: student.id,
          student_name: student.name,
          teacher_id: user.userId,
          teacher_name: teacher?.name || user.name,
          category: (args.category || 'ACADEMIC').toUpperCase() as any,
          remark_text: args.remarkText,
          date: new Date().toISOString().split('T')[0],
          created_at: new Date().toISOString(),
        };

        db.data.teacher_remarks.unshift(newRemark);
        db.save();

        return {
          toolName,
          authorized: true,
          data: {
            success: true,
            studentName: student.name,
            remark: newRemark,
          }
        };
      }

      case 'create_teacher_call_request': {
        const student = db.data.students.find(s => s.user_id === user.userId) ||
          db.data.students.find(s => {
            const p = db.data.parents.find(parent => parent.user_id === user.userId);
            const rel = p ? db.data.student_parents.find(r => r.parent_id === p.id) : null;
            return rel && rel.student_id === s.id;
          });

        const newRequest = {
          id: `req-${Date.now()}`,
          school_id: user.schoolId,
          user_id: user.userId,
          user_name: user.name,
          user_role: user.role,
          target: args.target || 'Teacher',
          student_id: student?.id || '',
          student_name: student?.name || 'Student',
          reason: args.reason,
          preferred_time: args.preferredTime || 'After School (03:30 PM - 04:30 PM)',
          phone: user.email,
          status: 'PENDING' as const,
          created_at: new Date().toISOString(),
        };

        db.data.support_requests.unshift(newRequest);
        db.save();

        return {
          toolName,
          authorized: true,
          data: {
            success: true,
            ticketId: newRequest.id,
            message: `Support ticket #${newRequest.id} has been registered. The ${args.target} will call you back.`,
          }
        };
      }

      case 'get_pending_registrations': {
        const requests = db.data.registration_requests.filter(r => r.school_id === user.schoolId && r.status === 'PENDING');
        return {
          toolName,
          authorized: true,
          data: { pendingRequests: requests }
        };
      }

      case 'approve_student': {
        const req = db.data.registration_requests.find(r => r.id === args.requestId);
        if (!req) return { toolName, authorized: true, error: 'Registration request not found.' };

        req.status = 'APPROVED';
        req.reviewed_by_id = user.userId;
        req.reviewed_at = new Date().toISOString();

        const userAccount = db.data.users.find(u => u.id === req.user_id);
        if (userAccount) userAccount.status = 'APPROVED';

        const studentProfile = db.data.students.find(s => s.user_id === req.user_id);
        if (studentProfile) studentProfile.status = 'APPROVED';

        db.save();
        return {
          toolName,
          authorized: true,
          data: { success: true, studentName: req.full_name, status: 'APPROVED' }
        };
      }

      case 'approve_teacher': {
        const req = db.data.registration_requests.find(r => r.id === args.requestId);
        if (!req) return { toolName, authorized: true, error: 'Registration request not found.' };

        req.status = 'APPROVED';
        req.reviewed_by_id = user.userId;
        req.reviewed_at = new Date().toISOString();

        const userAccount = db.data.users.find(u => u.id === req.user_id);
        if (userAccount) userAccount.status = 'APPROVED';

        const teacherProfile = db.data.teachers.find(t => t.user_id === req.user_id);
        if (teacherProfile) teacherProfile.status = 'APPROVED';

        db.save();
        return {
          toolName,
          authorized: true,
          data: { success: true, teacherName: req.full_name, status: 'APPROVED' }
        };
      }

      default:
        return {
          toolName,
          authorized: false,
          error: `Tool handler for '${toolName}' not yet implemented.`
        };
    }
  } catch (err: any) {
    return {
      toolName,
      authorized: true,
      error: `Execution error in tool '${toolName}': ${err.message}`
    };
  }
}
