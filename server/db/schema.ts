// Real Relational Database Schema & Typed Interface Definitions
// Supports Complete School/University ERP Ecosystem with Foreign Keys, Roles, Attendance,
// Examination Lifecycle, Question Papers, Answer Scripts, Results, Teacher Remarks,
// Comprehensive ERP Fee Management (Tuition, Hostel, Transport, Fines), Razorpay Transactions, Receipts, and Audit Logs.

export type UserRole = 'student' | 'parent' | 'teacher' | 'principal';
export type UserStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE';
export type RequestStatus = 'PENDING' | 'CONFIRMED' | 'RESOLVED' | 'REJECTED';
export type ExamStatus = 'UPCOMING' | 'COMPLETED' | 'EVALUATED' | 'PUBLISHED';
export type ResultStatus = 'DRAFT' | 'PUBLISHED';
export type FeePaymentStatus = 'UNPAID' | 'PARTIAL' | 'PAID';
export type TransactionStatus = 'CREATED' | 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
export type FeeCategory = 'TUITION' | 'HOSTEL' | 'TRANSPORT' | 'FINE' | 'REREGISTRATION' | 'BETTERMENT' | 'CERTIFICATION' | 'DETAINED' | 'CONSOLIDATED';

export interface SchoolRecord {
  id: string;
  name: string;
  code: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  principal_id?: string;
  created_at: string;
}

export interface UserRecord {
  id: string;
  school_id: string;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  phone: string;
  identifier_id: string; // Admission No or Employee ID
  status: UserStatus;
  preferred_language: string;
  created_at: string;
  last_login?: string;
}

export interface StudentRecord {
  id: string;
  user_id: string;
  school_id: string;
  admission_no: string;
  name: string;
  email: string;
  phone?: string;
  dob?: string;
  gender?: string;
  class_id: string;
  section_id: string;
  class_name: string;
  section_name: string;
  academic_year: string;
  year_of_study: number; // 1, 2, 3, 4
  current_semester: number; // 1, 2
  roll_no: number;
  parent_name?: string;
  parent_phone?: string;
  parent_email?: string;
  address?: string;
  class_teacher_id?: string;
  class_teacher_name?: string;
  status: UserStatus;
  created_at: string;
}

export interface ParentRecord {
  id: string;
  user_id: string;
  school_id: string;
  parent_id_code: string;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

export interface StudentParentRelation {
  id: string;
  school_id: string;
  student_id: string;
  parent_id: string;
  student_admission_no: string;
  relationship: string; // Father, Mother, Guardian
  verification_code?: string;
  verified: boolean;
  approved_by_principal_id?: string;
  created_at: string;
}

export interface TeacherRecord {
  id: string;
  user_id: string;
  school_id: string;
  employee_id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  qualification?: string;
  address?: string;
  designation?: string;
  status: UserStatus;
  created_at: string;
}

export interface ClassRecord {
  id: string;
  school_id: string;
  name: string; // e.g. "Class 10" or "Year 2 B.Tech"
  academic_year: string;
  numeric_grade?: number;
  created_at: string;
}

export interface SectionRecord {
  id: string;
  school_id?: string;
  class_id: string;
  name: string; // e.g. "A"
  class_teacher_id?: string;
  room_number?: string;
  room_no?: string;
  capacity?: number;
  created_at: string;
}

export interface SubjectRecord {
  id: string;
  school_id: string;
  class_id?: string;
  name: string; // e.g. "Machine Learning"
  code: string; // e.g. "CS-401"
  department?: string;
  max_marks?: number;
  pass_marks?: number;
  created_at: string;
}

export interface TeacherClassAssignment {
  id: string;
  school_id: string;
  teacher_id: string;
  teacher_name?: string;
  class_id: string;
  section_id: string;
  subject_id: string;
  class_name?: string;
  section_name?: string;
  subject_name?: string;
  is_class_teacher?: boolean;
  created_at: string;
}

export interface TimetableRecord {
  id: string;
  school_id: string;
  class_id: string;
  section_id: string;
  class_name: string;
  section_name: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  period: number;
  start_time: string;
  end_time: string;
  subject_id?: string;
  subject_name: string;
  teacher_id?: string;
  teacher_name?: string;
  room_number: string;
  created_at: string;
}

export interface AssignmentRecord {
  id: string;
  school_id: string;
  class_id: string;
  section_id: string;
  class_name: string;
  section_name: string;
  subject_id: string;
  subject_name: string;
  teacher_id: string;
  teacher_name: string;
  title: string;
  description: string;
  due_date: string;
  status: 'PUBLISHED' | 'DRAFT';
  created_at: string;
}

export interface AttendanceRecord {
  id: string;
  school_id: string;
  student_id: string;
  student_name: string;
  class_id: string;
  section_id: string;
  class_name: string;
  section_name: string;
  subject_id?: string;
  subject_name?: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  marked_by_teacher_id: string;
  remarks?: string;
  created_at: string;
}

// ----------------------------------------------------
// COMPLETE EXAMINATION & EVALUATION LIFECYCLE
// ----------------------------------------------------

export interface ExaminationRecord {
  id: string;
  school_id: string;
  name: string; // e.g. "Mid Term Assessment 2026"
  academic_year: string;
  year_of_study: number;
  semester: number;
  subject_id: string;
  subject_name: string;
  class_id: string;
  section_id: string;
  class_name: string;
  section_name: string;
  exam_date: string; // YYYY-MM-DD
  exam_time: string; // e.g. "10:00 AM - 01:00 PM"
  date?: string;
  room_no: string;
  max_marks: number;
  pass_marks?: number;
  duration_minutes: number;
  status: ExamStatus;
  created_by_id: string;
  created_at: string;
}

export interface QuestionPaperRecord {
  id: string;
  school_id: string;
  examination_id: string;
  examination_name: string;
  subject_id: string;
  subject_name: string;
  class_id: string;
  section_id?: string;
  class_name: string;
  section_name?: string;
  file_name: string;
  file_url: string;
  storage_path?: string;
  file_size_kb?: number;
  file_size_bytes?: number;
  uploaded_by_teacher_id: string;
  uploaded_by_name?: string;
  upload_date?: string;
  status: 'DRAFT' | 'PUBLISHED';
  created_at?: string;
  instructions?: string;
  questions?: string[];
}

export interface AnswerScriptRecord {
  id: string;
  school_id: string;
  examination_id: string;
  examination_name: string;
  student_id: string;
  student_name: string;
  admission_no?: string;
  class_id?: string;
  section_id?: string;
  subject_id: string;
  subject_name: string;
  teacher_id?: string;
  teacher_name?: string;
  file_name: string;
  file_url: string;
  file_size_kb?: number;
  file_size_bytes?: number;
  marks?: number;
  marks_awarded?: number;
  max_marks: number;
  remarks?: string;
  teacher_correction_notes?: string;
  status?: string;
  evaluated_by_teacher_id?: string;
  uploaded_at?: string;
  created_at?: string;
}

export interface ResultRecord {
  id: string;
  school_id: string;
  examination_id: string;
  examination_name: string;
  student_id: string;
  student_name: string;
  admission_no?: string;
  class_id: string;
  section_id: string;
  class_name?: string;
  section_name?: string;
  subject_id: string;
  subject_name: string;
  marks_obtained: number;
  max_marks: number;
  percentage: number;
  grade: string;
  is_pass?: boolean;
  status: ResultStatus;
  teacher_id?: string;
  teacher_name?: string;
  evaluated_by_teacher_id?: string;
  evaluated_at?: string;
  remarks?: string;
  date?: string;
  created_at: string;
}

export interface TeacherRemarkRecord {
  id: string;
  school_id: string;
  student_id: string;
  student_name: string;
  teacher_id: string;
  teacher_name: string;
  subject_id?: string;
  subject_name?: string;
  category: 'ACADEMIC' | 'BEHAVIORAL' | 'ACHIEVEMENT';
  remark_text: string;
  date: string;
  created_at: string;
}

// ----------------------------------------------------
// COMPLETE ERP FEE MANAGEMENT MODELS
// ----------------------------------------------------

export interface StudentSemesterFeeRecord {
  id: string;
  school_id: string;
  student_id: string;
  student_name: string;
  admission_no: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  total_amount_without_concession: number;
  total_concession_amount: number;
  to_pay: number;
  paid: number;
  due_payment: number;
  status: FeePaymentStatus;
  receipt_details?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentHostelFeeRecord {
  id: string;
  school_id: string;
  student_id: string;
  student_name: string;
  admission_no: string;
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
  status: FeePaymentStatus;
  receipt_details?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentTransportFeeRecord {
  id: string;
  school_id: string;
  student_id: string;
  student_name: string;
  admission_no: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  route_name?: string;
  pickup_point?: string;
  to_pay: number;
  paid: number;
  fee_waiver: number;
  due_payment: number;
  status: FeePaymentStatus;
  receipt_details?: string;
  created_at: string;
  updated_at: string;
}

export interface StudentFineFeeRecord {
  id: string;
  school_id: string;
  student_id: string;
  student_name: string;
  admission_no: string;
  academic_year: string;
  year_of_study: number;
  semester: number;
  fine_reason: string;
  reason?: string;
  to_pay: number;
  paid: number;
  due_payment: number;
  status: FeePaymentStatus;
  receipt_details?: string;
  created_at: string;
  updated_at: string;
}

export interface ConsolidatedDueRecord {
  student_id: string;
  student_name: string;
  admission_no: string;
  academic_year: string;
  semester_fee_due: number;
  hostel_fee_due: number;
  transport_fee_due: number;
  reregistration_fee_due: number;
  betterment_fee_due: number;
  certification_fee_due: number;
  detained_fee_due: number;
  fine_due: number;
  total_consolidated_due: number;
}

export interface PaymentTransactionRecord {
  id: string;
  school_id: string;
  user_id: string;
  user_name: string;
  user_role: UserRole;
  student_id: string;
  student_name: string;
  admission_no?: string;
  fee_category: FeeCategory;
  fee_record_id?: string;
  order_id: string;
  payment_id?: string;
  signature?: string;
  amount: number;
  currency: string;
  status: TransactionStatus;
  payment_method?: string;
  receipt_no?: string;
  created_at: string;
  verified_at?: string;
}

export interface PaymentReceiptRecord {
  id: string;
  receipt_no: string;
  school_id: string;
  student_id: string;
  student_name: string;
  admission_no: string;
  class_name?: string;
  academic_year: string;
  semester: number;
  fee_type: string;
  amount: number;
  payment_id: string;
  order_id: string;
  payment_date: string;
  status: 'PAID';
  generated_by: string;
  created_at: string;
}

// ----------------------------------------------------
// REGISTRATION, SUPPORT, AI & AUDIT LOGS
// ----------------------------------------------------

export interface RegistrationRequestRecord {
  id: string;
  school_id: string;
  user_id: string;
  role: UserRole;
  full_name: string;
  email: string;
  identifier_id: string;
  details: Record<string, any>;
  status: UserStatus;
  reviewed_by_id?: string;
  review_notes?: string;
  created_at: string;
  reviewed_at?: string;
}

export interface SupportRequestRecord {
  id: string;
  school_id: string;
  user_id: string;
  user_name: string;
  user_role: UserRole;
  requested_by_user_id?: string;
  requested_by_name?: string;
  requested_by_role?: UserRole;
  target?: 'Teacher' | 'Principal' | 'School Management';
  target_person?: string;
  student_id: string;
  student_name: string;
  reason: string;
  preferred_time: string;
  phone?: string;
  contact_phone?: string;
  status: RequestStatus;
  created_at: string;
}

export interface ConversationRecord {
  id: string;
  school_id: string;
  user_id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

export interface MessageRecord {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  tool_calls_json?: string;
  action_card_json?: string;
  created_at: string;
}

export interface NotificationRecord {
  id: string;
  school_id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT';
  is_read: boolean;
  created_at: string;
}

export interface AuditLogRecord {
  id: string;
  school_id: string;
  actor_email: string;
  actor_role: string;
  action: string;
  details: string;
  ip_address?: string;
  status: 'ALLOWED' | 'DENIED' | 'FLAGGED';
  timestamp: string;
}
