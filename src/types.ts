// Global Type Definitions for XYZ AI — Human-Like AI School Assistant

export type UserRole = 'student' | 'parent' | 'teacher' | 'principal';
export type UserStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface SchoolInfo {
  id: string;
  name: string;
  code: string;
  email?: string;
  phone?: string;
  city?: string;
  state?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  identifierId: string;
  phone?: string;
  status: UserStatus;
  preferredLanguage?: string;
  schoolId?: string;
  schoolName?: string;
  schoolCode?: string;
  school?: SchoolInfo;
  studentDetails?: any;
  teacherDetails?: any;
  parentDetails?: any;
  classSection?: string;
  department?: string;
  linkedStudentId?: string;
  avatarUrl?: string;
}

export interface AttendanceRecordItem {
  id: string;
  date: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  remarks?: string;
  student_name?: string;
  class_name?: string;
  section_name?: string;
}

export type AttendanceHistoryItem = AttendanceRecordItem;

export interface StudentAttendanceStats {
  overallPercentage: number;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  history: AttendanceRecordItem[];
}

export interface ExaminationResult {
  id: string;
  examination_name: string;
  subject_name: string;
  marks_obtained: number;
  max_marks: number;
  grade: string;
  teacher_name?: string;
  remarks?: string;
  date?: string;
}

export interface AnswerScript {
  id: string;
  examination_name: string;
  subject_name: string;
  student_name: string;
  teacher_name: string;
  file_name: string;
  file_url: string;
  file_size_kb: number;
  marks: number;
  max_marks: number;
  remarks: string;
  uploaded_at: string;
}

export interface TeacherRemark {
  id: string;
  student_name: string;
  teacher_name: string;
  subject_name?: string;
  category: 'ACADEMIC' | 'BEHAVIORAL' | 'ACHIEVEMENT';
  remark_text: string;
  date: string;
}

export interface RegistrationRequest {
  id: string;
  school_id: string;
  user_id: string;
  role: UserRole;
  full_name: string;
  email: string;
  identifier_id: string;
  details: any;
  status: UserStatus;
  created_at: string;
  reviewed_at?: string;
}

export interface TeacherClassAllocation {
  id: string;
  teacher_id: string;
  teacher_name?: string;
  employee_id?: string;
  class_id?: string;
  class_name: string;
  section_id?: string;
  section_name: string;
  subject_id?: string;
  subject_name?: string;
  academic_year?: string;
  created_at?: string;
}

export interface SupportTicket {
  id: string;
  user_name: string;
  user_role: string;
  target: 'Teacher' | 'Principal' | 'School Management';
  student_name: string;
  student_id: string;
  reason: string;
  preferred_time?: string;
  phone?: string;
  status: 'PENDING' | 'CONFIRMED' | 'RESOLVED';
  created_at: string;
}

export type SupportRequest = SupportTicket;

export interface ToolCallTelemetry {
  toolName: string;
  args: any;
  result: any;
  authorized: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  language?: string;
  toolCalls?: ToolCallTelemetry[];
  actionCard?: {
    type: 'confirm_attendance' | 'call_request_confirmed' | 'attendance_stat' | 'security_alert' | 'result_card' | 'question_paper_card' | 'answer_script_card' | 'academic_explainer' | 'fee_summary_card';
    data: any;
  };
}

export interface SchoolAnalyticsData {
  overallAttendance: number;
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
  presentToday: number;
  absentToday: number;
  lateToday: number;
  pendingRegistrationsCount: number;
  supportRequestsCount: number;
  classBreakdown?: { className: string; percentage: number; totalStudents: number }[];
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actor_email: string;
  actor_role: string;
  action: string;
  details: string;
  status: 'ALLOWED' | 'DENIED' | 'FLAGGED';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT';
  is_read: boolean;
  created_at: string;
}

export interface ExaminationRecord {
  id: string;
  name: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  subject_id: string;
  subject_name: string;
  class_id: string;
  section_id: string;
  class_name: string;
  section_name: string;
  exam_date: string;
  exam_time: string;
  room_no: string;
  max_marks: number;
  duration_minutes: number;
  status: 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED';
  created_at: string;
}

export interface QuestionPaperRecord {
  id: string;
  examination_id: string;
  examination_name: string;
  subject_name: string;
  class_name: string;
  section_name: string;
  file_name: string;
  file_url: string;
  file_size_kb: number;
  uploaded_by_name: string;
  upload_date: string;
  status: 'DRAFT' | 'PUBLISHED';
}

export interface SemesterFeeRecord {
  id: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  total_amount_without_concession: number;
  total_concession_amount: number;
  to_pay: number;
  paid: number;
  due_payment: number;
  receipt_details?: string;
  status: 'PAID' | 'PARTIAL' | 'UNPAID';
}

export interface HostelFeeRecord {
  id: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  campus_name: string;
  room_type: string;
  room_rent: number;
  room_registration_fee: number;
  electricity_deposit: number;
  mess_fee: number;
  to_pay: number;
  paid: number;
  fee_waiver: number;
  due_payment: number;
  receipt_details?: string;
  status: 'PAID' | 'PARTIAL' | 'UNPAID';
}

export interface TransportFeeRecord {
  id: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  route_name?: string;
  pickup_point?: string;
  to_pay: number;
  paid: number;
  fee_waiver: number;
  due_payment: number;
  receipt_details?: string;
  status: 'PAID' | 'PARTIAL' | 'UNPAID';
}

export interface FineFeeRecord {
  id: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  fine_reason: string;
  to_pay: number;
  paid: number;
  due_payment: number;
  receipt_details?: string;
  status: 'PAID' | 'PARTIAL' | 'UNPAID';
}

export interface ConsolidatedDuesSummary {
  sem_fee_due: number;
  hostel_fee_due: number;
  transport_fee_due: number;
  reregistration_fee_due: number;
  betterment_fee_due: number;
  certification_fee_due: number;
  detained_fee_due: number;
  fine_due: number;
  total_consolidated_due: number;
}

export interface PaymentReceipt {
  id: string;
  receipt_no: string;
  student_name: string;
  admission_no: string;
  academic_year: string;
  semester: number;
  fee_type: string;
  amount: number;
  payment_id: string;
  order_id: string;
  payment_date: string;
  status: 'PAID';
  generated_by: string;
}

export interface LanguageOption {
  code: string;
  name: string;
  native: string;
  dir: 'ltr' | 'rtl';
}

export const INDIAN_LANGUAGES: LanguageOption[] = [
  { code: 'en', name: 'English', native: 'English', dir: 'ltr' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी', dir: 'ltr' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', dir: 'ltr' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', dir: 'ltr' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', dir: 'ltr' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', dir: 'ltr' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', dir: 'ltr' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', dir: 'ltr' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', dir: 'ltr' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', native: 'اردو', dir: 'rtl' },
];
