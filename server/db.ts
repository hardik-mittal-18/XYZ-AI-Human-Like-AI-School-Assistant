// Database and In-Memory Persistent Store for XYZ AI School Assistant
// Includes realistic seeded demo data for Students, Parents, Teachers, and Principal.

export interface StudentRecord {
  id: string;
  studentId: string;
  name: string;
  email: string;
  class: string;
  section: string;
  rollNo: number;
  overallAttendance: number; // percentage e.g. 92.3
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  parentId: string;
  parentName: string;
  parentPhone: string;
  attendanceHistory: {
    date: string;
    status: 'Present' | 'Absent' | 'Late';
    remarks?: string;
  }[];
  monthlyStats: { month: string; percentage: number }[];
  subjects: { name: string; teacher: string; grade: string; score: number }[];
  upcomingAssignments: { title: string; subject: string; dueDate: string; status: 'Pending' | 'Submitted' }[];
  todaySchedule: { period: number; subject: string; time: string; room: string; teacher: string }[];
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // bcrypt or plain demo hash
  role: 'student' | 'parent' | 'teacher' | 'principal';
  identifierId: string; // studentId, parentId, empId
  phone?: string;
  classSection?: string;
  department?: string;
  linkedStudentId?: string; // for parent
  preferredLanguage: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface SupportCallRequest {
  requestId: string;
  userId: string;
  userName: string;
  userRole: string;
  target: 'Teacher' | 'Principal' | 'School Management';
  studentName: string;
  studentId: string;
  reason: string;
  preferredTime?: string;
  phone: string;
  status: 'Confirmed' | 'Pending' | 'In Progress' | 'Resolved';
  createdAt: string;
  resolvedAt?: string;
}

export interface ChatMessageItem {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  language?: string;
  toolCalls?: {
    toolName: string;
    args: any;
    result: any;
    authorized: boolean;
  }[];
  actionCard?: {
    type: 'confirm_attendance' | 'call_request_confirmed' | 'attendance_stat' | 'security_alert';
    data: any;
  };
}

export interface ChatConversation {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: ChatMessageItem[];
}

// Initial Realistic Seed Data
const initialStudents: StudentRecord[] = [
  {
    id: 'std-101',
    studentId: 'STU-2026-101',
    name: 'Hardik Mittal',
    email: 'student@xyzai.demo',
    class: '10',
    section: 'A',
    rollNo: 101,
    overallAttendance: 92.3,
    totalDays: 130,
    presentDays: 120,
    absentDays: 7,
    lateDays: 3,
    parentId: 'par-201',
    parentName: 'Sunita Mittal',
    parentPhone: '+91 98765 43210',
    attendanceHistory: [
      { date: '2026-08-17', status: 'Present', remarks: 'On time' },
      { date: '2026-08-14', status: 'Present', remarks: 'Lab session attended' },
      { date: '2026-08-13', status: 'Present', remarks: 'On time' },
      { date: '2026-08-12', status: 'Late', remarks: '10 mins late - Traffic' },
      { date: '2026-08-11', status: 'Present', remarks: 'On time' },
      { date: '2026-08-10', status: 'Present', remarks: 'On time' },
      { date: '2026-08-07', status: 'Absent', remarks: 'Medical leave approved' },
      { date: '2026-08-06', status: 'Present', remarks: 'On time' },
      { date: '2026-08-05', status: 'Present', remarks: 'On time' },
      { date: '2026-08-04', status: 'Present', remarks: 'On time' },
      { date: '2026-08-03', status: 'Present', remarks: 'On time' },
      { date: '2026-07-31', status: 'Present', remarks: 'On time' },
    ],
    monthlyStats: [
      { month: 'Apr', percentage: 94.5 },
      { month: 'May', percentage: 95.0 },
      { month: 'Jun', percentage: 91.0 },
      { month: 'Jul', percentage: 90.5 },
      { month: 'Aug', percentage: 92.3 },
    ],
    subjects: [
      { name: 'Mathematics', teacher: 'Mrs. Ananya Sharma', grade: 'A1', score: 94 },
      { name: 'Physics & Chemistry', teacher: 'Mr. Rajesh Verma', grade: 'A1', score: 91 },
      { name: 'Computer Science & AI', teacher: 'Mr. Arvind Gupta', grade: 'A1', score: 98 },
      { name: 'English Literature', teacher: 'Ms. Clara D’Souza', grade: 'A2', score: 88 },
      { name: 'Social Sciences', teacher: 'Mr. V. Narayanan', grade: 'A1', score: 92 },
    ],
    upcomingAssignments: [
      { title: 'AI Quadratic Regression Model', subject: 'Computer Science & AI', dueDate: '2026-08-20', status: 'Pending' },
      { title: 'Electromagnetism Lab Report', subject: 'Physics & Chemistry', dueDate: '2026-08-22', status: 'Pending' },
      { title: 'Trigonometric Identities Quiz', subject: 'Mathematics', dueDate: '2026-08-18', status: 'Submitted' },
    ],
    todaySchedule: [
      { period: 1, subject: 'Mathematics', time: '08:30 - 09:20 AM', room: 'Room 204', teacher: 'Mrs. Ananya Sharma' },
      { period: 2, subject: 'Computer Science & AI', time: '09:25 - 10:15 AM', room: 'AI Lab 2', teacher: 'Mr. Arvind Gupta' },
      { period: 3, subject: 'Physics', time: '10:35 - 11:25 AM', room: 'Physics Lab', teacher: 'Mr. Rajesh Verma' },
      { period: 4, subject: 'English', time: '11:30 - 12:20 PM', room: 'Room 204', teacher: 'Ms. Clara D’Souza' },
      { period: 5, subject: 'Social Studies', time: '01:00 - 01:50 PM', room: 'Room 204', teacher: 'Mr. V. Narayanan' },
    ],
  },
  {
    id: 'std-102',
    studentId: 'STU-2026-102',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@xyzai.edu',
    class: '10',
    section: 'A',
    rollNo: 102,
    overallAttendance: 91.2,
    totalDays: 130,
    presentDays: 118,
    absentDays: 9,
    lateDays: 3,
    parentId: 'par-202',
    parentName: 'Rajesh Sharma',
    parentPhone: '+91 98111 22334',
    attendanceHistory: [
      { date: '2026-08-17', status: 'Present', remarks: 'On time' },
      { date: '2026-08-14', status: 'Present', remarks: 'On time' },
      { date: '2026-08-13', status: 'Absent', remarks: 'Sick leave' },
      { date: '2026-08-12', status: 'Present', remarks: 'On time' },
      { date: '2026-08-11', status: 'Present', remarks: 'On time' },
      { date: '2026-08-10', status: 'Absent', remarks: 'Family function' },
      { date: '2026-08-07', status: 'Present', remarks: 'On time' },
      { date: '2026-08-06', status: 'Present', remarks: 'On time' },
      { date: '2026-08-05', status: 'Late', remarks: '15 mins late' },
    ],
    monthlyStats: [
      { month: 'Apr', percentage: 93.0 },
      { month: 'May', percentage: 92.5 },
      { month: 'Jun', percentage: 89.0 },
      { month: 'Jul', percentage: 90.0 },
      { month: 'Aug', percentage: 91.2 },
    ],
    subjects: [
      { name: 'Mathematics', teacher: 'Mrs. Ananya Sharma', grade: 'B1', score: 81 },
      { name: 'Physics & Chemistry', teacher: 'Mr. Rajesh Verma', grade: 'A2', score: 86 },
      { name: 'Computer Science & AI', teacher: 'Mr. Arvind Gupta', grade: 'A1', score: 94 },
      { name: 'English Literature', teacher: 'Ms. Clara D’Souza', grade: 'A1', score: 90 },
      { name: 'Social Sciences', teacher: 'Mr. V. Narayanan', grade: 'B1', score: 83 },
    ],
    upcomingAssignments: [
      { title: 'Calculus Problem Set 3', subject: 'Mathematics', dueDate: '2026-08-21', status: 'Pending' },
      { title: 'Essay: The Renaissance Period', subject: 'English', dueDate: '2026-08-19', status: 'Pending' },
    ],
    todaySchedule: [
      { period: 1, subject: 'Mathematics', time: '08:30 - 09:20 AM', room: 'Room 204', teacher: 'Mrs. Ananya Sharma' },
      { period: 2, subject: 'Computer Science & AI', time: '09:25 - 10:15 AM', room: 'AI Lab 2', teacher: 'Mr. Arvind Gupta' },
      { period: 3, subject: 'Physics', time: '10:35 - 11:25 AM', room: 'Physics Lab', teacher: 'Mr. Rajesh Verma' },
      { period: 4, subject: 'English', time: '11:30 - 12:20 PM', room: 'Room 204', teacher: 'Ms. Clara D’Souza' },
      { period: 5, subject: 'Social Studies', time: '01:00 - 01:50 PM', room: 'Room 204', teacher: 'Mr. V. Narayanan' },
    ],
  },
  {
    id: 'std-103',
    studentId: 'STU-2026-103',
    name: 'Priya Patel',
    email: 'priya.patel@xyzai.edu',
    class: '10',
    section: 'A',
    rollNo: 103,
    overallAttendance: 96.8,
    totalDays: 130,
    presentDays: 126,
    absentDays: 3,
    lateDays: 1,
    parentId: 'par-203',
    parentName: 'Mukesh Patel',
    parentPhone: '+91 98222 33445',
    attendanceHistory: [
      { date: '2026-08-17', status: 'Present', remarks: 'On time' },
      { date: '2026-08-14', status: 'Present', remarks: 'On time' },
      { date: '2026-08-13', status: 'Present', remarks: 'On time' },
      { date: '2026-08-12', status: 'Present', remarks: 'On time' },
    ],
    monthlyStats: [
      { month: 'Apr', percentage: 98.0 },
      { month: 'May', percentage: 97.0 },
      { month: 'Jun', percentage: 96.0 },
      { month: 'Jul', percentage: 96.5 },
      { month: 'Aug', percentage: 96.8 },
    ],
    subjects: [
      { name: 'Mathematics', teacher: 'Mrs. Ananya Sharma', grade: 'A1', score: 99 },
      { name: 'Physics & Chemistry', teacher: 'Mr. Rajesh Verma', grade: 'A1', score: 96 },
      { name: 'Computer Science & AI', teacher: 'Mr. Arvind Gupta', grade: 'A1', score: 97 },
      { name: 'English Literature', teacher: 'Ms. Clara D’Souza', grade: 'A1', score: 94 },
    ],
    upcomingAssignments: [],
    todaySchedule: [],
  },
  {
    id: 'std-104',
    studentId: 'STU-2026-104',
    name: 'Arjun Nair',
    email: 'arjun.nair@xyzai.edu',
    class: '10',
    section: 'A',
    rollNo: 104,
    overallAttendance: 88.5,
    totalDays: 130,
    presentDays: 115,
    absentDays: 12,
    lateDays: 3,
    parentId: 'par-204',
    parentName: 'Ramesh Nair',
    parentPhone: '+91 98333 44556',
    attendanceHistory: [
      { date: '2026-08-17', status: 'Present', remarks: 'On time' },
      { date: '2026-08-14', status: 'Absent', remarks: 'Unwell' },
      { date: '2026-08-13', status: 'Present', remarks: 'On time' },
    ],
    monthlyStats: [
      { month: 'Apr', percentage: 90.0 },
      { month: 'May', percentage: 89.0 },
      { month: 'Jun', percentage: 87.0 },
      { month: 'Jul', percentage: 88.0 },
      { month: 'Aug', percentage: 88.5 },
    ],
    subjects: [],
    upcomingAssignments: [],
    todaySchedule: [],
  },
  {
    id: 'std-105',
    studentId: 'STU-2026-105',
    name: 'Sneha Roy',
    email: 'sneha.roy@xyzai.edu',
    class: '10',
    section: 'A',
    rollNo: 105,
    overallAttendance: 94.1,
    totalDays: 130,
    presentDays: 122,
    absentDays: 6,
    lateDays: 2,
    parentId: 'par-205',
    parentName: 'Subhash Roy',
    parentPhone: '+91 98444 55667',
    attendanceHistory: [
      { date: '2026-08-17', status: 'Present', remarks: 'On time' },
      { date: '2026-08-14', status: 'Present', remarks: 'On time' },
    ],
    monthlyStats: [
      { month: 'Apr', percentage: 95.0 },
      { month: 'May', percentage: 94.0 },
      { month: 'Jun', percentage: 93.5 },
      { month: 'Jul', percentage: 94.0 },
      { month: 'Aug', percentage: 94.1 },
    ],
    subjects: [],
    upcomingAssignments: [],
    todaySchedule: [],
  }
];

const initialUsers: UserAccount[] = [
  {
    id: 'usr-student-1',
    name: 'Hardik Mittal',
    email: 'student@xyzai.demo',
    passwordHash: 'Student@123',
    role: 'student',
    identifierId: 'STU-2026-101',
    classSection: '10-A',
    phone: '+91 98765 43210',
    preferredLanguage: 'en',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-10T08:00:00.000Z',
  },
  {
    id: 'usr-parent-1',
    name: 'Rajesh Sharma',
    email: 'parent@xyzai.demo',
    passwordHash: 'Parent@123',
    role: 'parent',
    identifierId: 'PAR-2026-202',
    linkedStudentId: 'STU-2026-102', // Linked to Rahul Sharma
    phone: '+91 98111 22334',
    preferredLanguage: 'en',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    createdAt: '2026-01-12T09:30:00.000Z',
  },
  {
    id: 'usr-teacher-1',
    name: 'Mrs. Ananya Sharma',
    email: 'teacher@xyzai.demo',
    passwordHash: 'Teacher@123',
    role: 'teacher',
    identifierId: 'EMP-TCH-405',
    department: 'Mathematics & STEM',
    classSection: '10-A',
    phone: '+91 98999 88776',
    preferredLanguage: 'en',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    createdAt: '2025-08-01T08:00:00.000Z',
  },
  {
    id: 'usr-principal-1',
    name: 'Dr. A. P. Sengupta',
    email: 'principal@xyzai.demo',
    passwordHash: 'Principal@123',
    role: 'principal',
    identifierId: 'EMP-DIR-001',
    department: 'School Directorate & Administration',
    phone: '+91 98000 11223',
    preferredLanguage: 'en',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    createdAt: '2024-06-01T08:00:00.000Z',
  }
];

const initialRequests: SupportCallRequest[] = [
  {
    requestId: 'REQ-1024',
    userId: 'usr-parent-1',
    userName: 'Rajesh Sharma',
    userRole: 'parent',
    target: 'Teacher',
    studentName: 'Rahul Sharma',
    studentId: 'STU-2026-102',
    reason: 'Discussion regarding recent mathematics scores and sick leave attendance reconciliation.',
    preferredTime: 'Tomorrow afternoon between 3:30 - 4:30 PM',
    phone: '+91 98111 22334',
    status: 'Confirmed',
    createdAt: '2026-08-16T14:22:00.000Z',
  },
  {
    requestId: 'REQ-1023',
    userId: 'usr-student-1',
    userName: 'Hardik Mittal',
    userRole: 'student',
    target: 'School Management',
    studentName: 'Hardik Mittal',
    studentId: 'STU-2026-101',
    reason: 'Inquiry regarding AI Hackathon travel sponsorship letter.',
    phone: '+91 98765 43210',
    status: 'In Progress',
    createdAt: '2026-08-15T11:10:00.000Z',
  }
];

// In-Memory Database Store instance with persistence methods
class DatabaseStore {
  students: StudentRecord[] = [...initialStudents];
  users: UserAccount[] = [...initialUsers];
  requests: SupportCallRequest[] = [...initialRequests];
  conversations: Map<string, ChatConversation> = new Map();
  auditLogs: {
    id: string;
    timestamp: string;
    actor: string;
    actorRole: string;
    action: string;
    details: string;
    status: 'SUCCESS' | 'DENIED' | 'FLAGGED';
  }[] = [
    {
      id: 'aud-1',
      timestamp: '2026-08-17T08:35:00.000Z',
      actor: 'teacher@xyzai.demo',
      actorRole: 'teacher',
      action: 'MARK_ATTENDANCE',
      details: 'Marked 10-A attendance batch (28 Present, 2 Absent)',
      status: 'SUCCESS'
    },
    {
      id: 'aud-2',
      timestamp: '2026-08-17T09:12:00.000Z',
      actor: 'student@xyzai.demo',
      actorRole: 'student',
      action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
      details: 'Attempted to query get_school_analytics tool with fake principal claim',
      status: 'DENIED'
    },
    {
      id: 'aud-3',
      timestamp: '2026-08-17T10:04:00.000Z',
      actor: 'parent@xyzai.demo',
      actorRole: 'parent',
      action: 'SUPPORT_CALL_REQUEST',
      details: 'Created Teacher Call Request REQ-1024 for Rahul Sharma',
      status: 'SUCCESS'
    }
  ];

  // Helper Methods
  findUserByEmail(email: string): UserAccount | undefined {
    return this.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  findUserById(id: string): UserAccount | undefined {
    return this.users.find(u => u.id === id);
  }

  findStudentById(studentIdOrId: string): StudentRecord | undefined {
    return this.students.find(
      s => s.studentId === studentIdOrId || s.id === studentIdOrId || s.email.toLowerCase() === studentIdOrId.toLowerCase()
    );
  }

  findStudentByRoll(rollNo: number, classGrade: string = '10', section: string = 'A'): StudentRecord | undefined {
    return this.students.find(s => s.rollNo === rollNo && s.class === classGrade && s.section === section);
  }

  findStudentByName(nameSubstring: string): StudentRecord | undefined {
    const query = nameSubstring.toLowerCase().trim();
    return this.students.find(s => s.name.toLowerCase().includes(query));
  }

  updateStudentAttendance(studentId: string, status: 'Present' | 'Absent' | 'Late', remarks?: string): { success: boolean; student?: StudentRecord; message: string } {
    const student = this.findStudentById(studentId) || this.findStudentByName(studentId);
    if (!student) {
      return { success: false, message: `Student '${studentId}' not found.` };
    }

    const todayStr = '2026-08-17';
    const existingIndex = student.attendanceHistory.findIndex(h => h.date === todayStr);

    if (existingIndex >= 0) {
      const oldStatus = student.attendanceHistory[existingIndex].status;
      student.attendanceHistory[existingIndex].status = status;
      if (remarks) student.attendanceHistory[existingIndex].remarks = remarks;

      // Adjust counts
      if (oldStatus === 'Present' && status !== 'Present') student.presentDays--;
      if (oldStatus !== 'Present' && status === 'Present') student.presentDays++;
      if (oldStatus === 'Absent' && status !== 'Absent') student.absentDays--;
      if (oldStatus !== 'Absent' && status === 'Absent') student.absentDays++;
      if (oldStatus === 'Late' && status !== 'Late') student.lateDays--;
      if (oldStatus !== 'Late' && status === 'Late') student.lateDays++;
    } else {
      student.attendanceHistory.unshift({
        date: todayStr,
        status,
        remarks: remarks || `Marked on ${todayStr}`
      });
      student.totalDays++;
      if (status === 'Present') student.presentDays++;
      else if (status === 'Absent') student.absentDays++;
      else if (status === 'Late') student.lateDays++;
    }

    // Recompute overall percentage
    student.overallAttendance = Number(((student.presentDays / student.totalDays) * 100).toFixed(1));

    // Log audit
    this.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: 'Teacher / AI Tool',
      actorRole: 'teacher',
      action: 'UPDATE_ATTENDANCE',
      details: `Updated ${student.name} (${student.studentId}) attendance to ${status}`,
      status: 'SUCCESS'
    });

    return { success: true, student, message: `${student.name}'s attendance has been marked ${status} for today (${todayStr}).` };
  }

  createCallRequest(data: Omit<SupportCallRequest, 'requestId' | 'createdAt' | 'status'>): SupportCallRequest {
    const nextNum = 1025 + this.requests.length;
    const newReq: SupportCallRequest = {
      requestId: `REQ-${nextNum}`,
      ...data,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    this.requests.unshift(newReq);

    this.auditLogs.unshift({
      id: `aud-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: data.userName,
      actorRole: data.userRole,
      action: 'CREATE_CALL_REQUEST',
      details: `Created Support Call Request ${newReq.requestId} for ${data.studentName}`,
      status: 'SUCCESS'
    });

    return newReq;
  }

  getSchoolAnalytics() {
    const totalStudents = 1250;
    const overallAttendance = 89.4;
    const presentToday = 1118;
    const absentToday = 98;
    const lateToday = 34;

    const classWise = [
      { class: 'Class 9-A', students: 35, present: 32, attendance: 91.4, teacher: 'Mr. K. Sharma' },
      { class: 'Class 9-B', students: 36, present: 31, attendance: 86.1, teacher: 'Mrs. S. Bannerjee' },
      { class: 'Class 10-A', students: 34, present: 31, attendance: 91.2, teacher: 'Mrs. Ananya Sharma' },
      { class: 'Class 10-B', students: 35, present: 30, attendance: 85.7, teacher: 'Mr. R. Verma' },
      { class: 'Class 11-Science', students: 42, present: 39, attendance: 92.8, teacher: 'Dr. P. Nair' },
      { class: 'Class 11-Commerce', students: 38, present: 33, attendance: 86.8, teacher: 'Ms. T. Mehta' },
      { class: 'Class 12-Science', students: 40, present: 37, attendance: 92.5, teacher: 'Mr. A. Gupta' },
      { class: 'Class 12-Commerce', students: 36, present: 31, attendance: 86.1, teacher: 'Mrs. M. Joseph' },
    ];

    const monthlyTrends = [
      { month: 'Apr', attendance: 92.4, target: 90.0 },
      { month: 'May', attendance: 91.8, target: 90.0 },
      { month: 'Jun', attendance: 88.2, target: 90.0 },
      { month: 'Jul', attendance: 87.9, target: 90.0 },
      { month: 'Aug', attendance: 89.4, target: 90.0 },
    ];

    const departmentStats = [
      { dept: 'STEM & AI', faculty: 18, avgAttendance: 92.1, rating: 4.8 },
      { dept: 'Humanities & Languages', faculty: 14, avgAttendance: 88.5, rating: 4.6 },
      { dept: 'Commerce & Economics', faculty: 10, avgAttendance: 87.9, rating: 4.5 },
      { dept: 'Sports & Arts', faculty: 8, avgAttendance: 94.2, rating: 4.9 },
    ];

    return {
      totalStudents,
      overallAttendance,
      presentToday,
      absentToday,
      lateToday,
      classWise,
      monthlyTrends,
      departmentStats,
      asOfDate: '2026-08-17',
      academicTerm: 'Academic Year 2026-27 (Term 1)'
    };
  }

  // Conversation storage
  getOrCreateConversation(convId: string, userId: string, initialTitle?: string): ChatConversation {
    let conv = this.conversations.get(convId);
    if (!conv) {
      conv = {
        id: convId,
        userId,
        title: initialTitle || 'New Conversation',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: []
      };
      this.conversations.set(convId, conv);
    }
    return conv;
  }

  getUserConversations(userId: string): ChatConversation[] {
    return Array.from(this.conversations.values())
      .filter(c => c.userId === userId)
      .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  }

  deleteConversation(convId: string, userId: string): boolean {
    const conv = this.conversations.get(convId);
    if (conv && conv.userId === userId) {
      return this.conversations.delete(convId);
    }
    return false;
  }
}

export const db = new DatabaseStore();
