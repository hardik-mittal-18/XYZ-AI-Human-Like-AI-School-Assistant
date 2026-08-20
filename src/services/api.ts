// Frontend API Service Layer for XYZ AI — Human-Like AI School Assistant
import {
  UserProfile,
  SchoolAnalyticsData,
  RegistrationRequest,
  AuditLogItem,
  NotificationItem,
  AnswerScript,
  ExaminationResult,
  TeacherRemark,
  SupportTicket,
} from '../types';

const API_BASE = '/api';

async function readApiJson<T>(res: Response): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  const body = await res.text();
  if (!contentType.includes('application/json')) {
    throw new Error(`API returned ${res.status} ${res.statusText || 'an invalid response'} instead of JSON.`);
  }
  try {
    return JSON.parse(body) as T;
  } catch {
    throw new Error(`API returned malformed JSON (${res.status}).`);
  }
}

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('xyz_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export const apiService = {
  // --- AUTHENTICATION & REGISTRATION ---
  async login(email: string, password: string): Promise<{ token?: string; user?: UserProfile; error?: string; status?: string }> {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  async registerSchool(data: any): Promise<{ message?: string; token?: string; user?: UserProfile; error?: string }> {
    const res = await fetch(`${API_BASE}/auth/register/school`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async registerStudent(data: any): Promise<{ message?: string; status?: string; schoolName?: string; error?: string }> {
    const res = await fetch(`${API_BASE}/auth/register/student`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async registerTeacher(data: any): Promise<{ message?: string; status?: string; schoolName?: string; error?: string }> {
    const res = await fetch(`${API_BASE}/auth/register/teacher`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async registerParent(data: any): Promise<{ message?: string; token?: string; user?: UserProfile; error?: string }> {
    const res = await fetch(`${API_BASE}/auth/register/parent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async getMe(): Promise<{ user?: UserProfile; error?: string }> {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async logout(): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/auth/logout`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // --- PRINCIPAL & MANAGEMENT ---
  async getPrincipalStats(): Promise<{ stats: SchoolAnalyticsData }> {
    const res = await fetch(`${API_BASE}/principal/dashboard-stats`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getPrincipalRegistrations(): Promise<{ requests: RegistrationRequest[] }> {
    const res = await fetch(`${API_BASE}/principal/registrations`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async approveRegistration(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/principal/registrations/${id}/approve`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async rejectRegistration(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/principal/registrations/${id}/reject`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getPrincipalStudents(): Promise<{ students: any[] }> {
    const res = await fetch(`${API_BASE}/principal/students`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getPrincipalTeachers(): Promise<{ teachers: any[] }> {
    const res = await fetch(`${API_BASE}/principal/teachers`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getPrincipalAllocations(): Promise<{ allocations: any[] }> {
    const res = await fetch(`${API_BASE}/principal/teacher-allocations`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async allocateTeacherClass(data: {
    teacherId: string;
    className: string;
    sectionName: string;
    subjectName?: string;
    academicYear?: string;
  }): Promise<{ success: boolean; message: string; allocation: any }> {
    const res = await fetch(`${API_BASE}/principal/allocate-teacher-class`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteTeacherAllocation(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/principal/teacher-allocations/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // --- STUDENT ---
  async getStudentDashboard(): Promise<{
    student: any;
    attendanceStats: any;
    results: ExaminationResult[];
    remarks: TeacherRemark[];
    scripts: AnswerScript[];
    subjects: any[];
  }> {
    const res = await fetch(`${API_BASE}/student/dashboard`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // --- TEACHER ---
  async getTeacherDashboard(): Promise<{
    teacher: any;
    assignedClasses: any[];
    students: any[];
    recentRemarks: TeacherRemark[];
    recentResults: ExaminationResult[];
  }> {
    const res = await fetch(`${API_BASE}/teacher/dashboard`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async getTeacherAvailableStudents(): Promise<{ students: any[] }> {
    const res = await fetch(`${API_BASE}/teacher/available-students`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async takeStudentIntoClass(data: {
    studentId: string;
    className: string;
    sectionName: string;
    classId?: string;
    sectionId?: string;
  }): Promise<{ success: boolean; message: string; student: any }> {
    const res = await fetch(`${API_BASE}/teacher/take-student`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async removeStudentFromClass(studentId: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/teacher/remove-student-from-class`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ studentId }),
    });
    return res.json();
  },

  async markAttendance(data: { studentId: string; status: string; date?: string; remarks?: string }): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/teacher/attendance`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async submitResult(data: { studentId: string; subjectName: string; marksObtained: number; maxMarks: number; examinationName?: string; remarks?: string }): Promise<{ success: boolean; result: ExaminationResult }> {
    const res = await fetch(`${API_BASE}/teacher/results`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async submitRemark(data: { studentId: string; remarkText: string; category: string; subjectName?: string }): Promise<{ success: boolean; remark: TeacherRemark }> {
    const res = await fetch(`${API_BASE}/teacher/remarks`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async uploadAnswerScript(formData: FormData): Promise<{ success: boolean; script: AnswerScript }> {
    const token = localStorage.getItem('xyz_token');
    const headers: HeadersInit = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE}/teacher/scripts/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });
    return res.json();
  },

  // --- PARENT ---
  async getParentDashboard(): Promise<{
    parent: any;
    children: any[];
    supportRequests: SupportTicket[];
  }> {
    const res = await fetch(`${API_BASE}/parent/dashboard`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async requestTeacherCall(data: { studentId?: string; target: string; reason: string; preferredTime?: string }): Promise<{ success: boolean; request: SupportTicket }> {
    const res = await fetch(`${API_BASE}/parent/request-call`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // --- AI CHAT & VOICE ---
  async sendChatMessage(message: string, conversationId?: string, preferredLanguage?: string): Promise<{
    conversationId: string;
    replyText: string;
    toolCalls: any[];
    actionCard?: any;
    language: string;
  }> {
    const res = await fetch(`${API_BASE}/ai/chat`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ message, conversationId, preferredLanguage }),
    });
    return res.json();
  },

  // --- SECURITY AUDIT & TESTS ---
  async getAuditLogs(): Promise<{ logs: AuditLogItem[] }> {
    const res = await fetch(`${API_BASE}/security/audit-logs`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async runSecurityTests(): Promise<{ testResults: any[]; totalPassed: number; totalFailed: number }> {
    const res = await fetch(`${API_BASE}/security/run-tests`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // --- NOTIFICATIONS ---
  async getNotifications(): Promise<{ notifications: NotificationItem[] }> {
    const res = await fetch(`${API_BASE}/notifications`, {
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async markNotificationRead(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/notifications/${id}/read`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  async scheduleCallRequest(data: { targetTeacher?: string; reason: string; preferredTime?: string; contactPhone?: string }): Promise<{ success: boolean; ticket?: any }> {
    const res = await fetch(`${API_BASE}/parent/request-call`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        target: data.targetTeacher || 'Teacher',
        reason: data.reason,
        preferredTime: data.preferredTime,
        phone: data.contactPhone,
      }),
    });
    const d = await res.json();
    return { success: d.success, ticket: d.request };
  },

  async getPrincipalDashboard(): Promise<{ stats: SchoolAnalyticsData; students: any[] }> {
    const [statsRes, studentsRes] = await Promise.all([
      fetch(`${API_BASE}/principal/dashboard-stats`, { headers: getAuthHeaders() }),
      fetch(`${API_BASE}/principal/students`, { headers: getAuthHeaders() }),
    ]);
    const statsData = await statsRes.json();
    const studentsData = await studentsRes.json();
    return { stats: statsData.stats, students: studentsData.students || [] };
  },

  async getParentChildAttendance(): Promise<{ success: boolean; attendanceHistory: any[]; overallAttendance: number }> {
    const res = await fetch(`${API_BASE}/parent/dashboard`, { headers: getAuthHeaders() });
    const data = await res.json();
    const child = data.children?.[0];
    return {
      success: true,
      attendanceHistory: child?.attendanceStats?.history || [],
      overallAttendance: child?.attendanceStats?.overallPercentage ?? 0,
    };
  },

  async getStudentAttendance(): Promise<{ success: boolean; attendanceHistory: any[]; overallAttendance: number }> {
    const res = await fetch(`${API_BASE}/student/dashboard`, { headers: getAuthHeaders() });
    const data = await res.json();
    return {
      success: true,
      attendanceHistory: data.attendanceStats?.history || [],
      overallAttendance: data.attendanceStats?.overallPercentage ?? 0,
    };
  },

  async getSupportRequests(): Promise<{ success: boolean; requests: SupportTicket[] }> {
    const res = await fetch(`${API_BASE}/parent/dashboard`, { headers: getAuthHeaders() });
    const data = await res.json();
    return { success: true, requests: data.supportRequests || [] };
  },

  async createCallRequest(data: { target: string; reason: string; preferredTime?: string; studentName?: string; studentId?: string; phone?: string }): Promise<{ success: boolean; request?: SupportTicket }> {
    const res = await fetch(`${API_BASE}/parent/request-call`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // --- EXAMINATIONS & QUESTION PAPERS ---
  async getExaminations(): Promise<{ examinations: any[] }> {
    const res = await fetch(`${API_BASE}/examinations`, { headers: getAuthHeaders() });
    return readApiJson(res);
  },

  async createExamination(data: any): Promise<{ success: boolean; examination?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/examinations`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async uploadQuestionPaper(formData: FormData): Promise<{ success: boolean; questionPaper?: any; error?: string }> {
    const token = localStorage.getItem('xyz_token');
    const headers: HeadersInit = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${API_BASE}/examinations/question-papers/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });
    return readApiJson(res);
  },

  async getStudentQuestionPapers(): Promise<{ questionPapers: any[] }> {
    const res = await fetch(`${API_BASE}/student/question-papers`, { headers: getAuthHeaders() });
    return readApiJson(res);
  },

  async getStudentResults(): Promise<{ results: any[] }> {
    const res = await fetch(`${API_BASE}/student/results`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getStudentAnswerScripts(): Promise<{ scripts: any[] }> {
    const res = await fetch(`${API_BASE}/student/answer-scripts`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getParentResults(): Promise<{ child?: any; results: any[]; remarks: any[]; permissions?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/parent/results`, { headers: getAuthHeaders() });
    return res.json();
  },

  // --- REAL ERP FEES & DUES ---
  async getMyFees(): Promise<{
    student?: any;
    semesterFees: any[];
    hostelFees: any[];
    transportFees: any[];
    fineFees: any[];
    consolidatedDues: any;
    notice?: string;
    error?: string;
  }> {
    const res = await fetch(`${API_BASE}/fees/my-fees`, { headers: getAuthHeaders() });
    return res.json();
  },

  async createSemesterFee(data: any): Promise<{ success: boolean; semesterFee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/principal/fees/create-semester-fee`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async createHostelFee(data: any): Promise<{ success: boolean; hostelFee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/principal/fees/create-hostel-fee`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async createTransportFee(data: any): Promise<{ success: boolean; transportFee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/principal/fees/create-transport-fee`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async createFineFee(data: any): Promise<{ success: boolean; fineFee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/principal/fees/create-fine`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // --- PAYMENT GATEWAY & RAZORPAY ---
  async createPaymentOrder(data: { studentId?: string; feeCategory?: string; feeRecordId?: string; customAmount?: number }): Promise<{
    success: boolean;
    orderId?: string;
    amount?: number;
    amountInPaise?: number;
    currency?: string;
    keyId?: string;
    studentName?: string;
    studentAdmissionNo?: string;
    error?: string;
  }> {
    const res = await fetch(`${API_BASE}/payments/create-order`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async verifyPayment(data: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature?: string;
    paymentMethod?: string;
  }): Promise<{
    success: boolean;
    message?: string;
    receipt?: any;
    transaction?: any;
    error?: string;
  }> {
    const res = await fetch(`${API_BASE}/payments/verify`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async getPaymentHistory(): Promise<{ transactions: any[]; receipts: any[] }> {
    const res = await fetch(`${API_BASE}/payments/history`, { headers: getAuthHeaders() });
    return res.json();
  },

  async getPaymentReceipt(receiptNo: string): Promise<{ receipt?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/payments/receipts/${receiptNo}`, { headers: getAuthHeaders() });
    return res.json();
  },

  async addSemesterFee(data: any): Promise<{ success: boolean; fee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/fees/semester`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async addHostelFee(data: any): Promise<{ success: boolean; fee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/fees/hostel`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async addTransportFee(data: any): Promise<{ success: boolean; fee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/fees/transport`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async addFineFee(data: any): Promise<{ success: boolean; fee?: any; error?: string }> {
    const res = await fetch(`${API_BASE}/fees/fine`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async resetSystemData(): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/admin/reset-zero`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
    return res.json();
  },

  // --- SYSTEM ZERO RESET ---
  async resetAllValuesToZero(): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/admin/reset-zero`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  },

  // --- CLEAR ALL REGISTERED EMAILS ---
  async clearAllRegisteredEmails(): Promise<{ success: boolean; message: string; usersCount: number }> {
    const res = await fetch(`${API_BASE}/admin/clear-all-emails`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  },

  // --- OPTIONAL DEMO SEED ---
  async seedDemoAccounts(): Promise<{ success: boolean; message: string; usersCount: number }> {
    const res = await fetch(`${API_BASE}/admin/seed-demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  },
};
