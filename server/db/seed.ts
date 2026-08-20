// Programmatic Database Seeder for XYZ AI — Human-Like AI School Assistant
// Generates:
// 1. School: Bharat Academix Model School (BAMS2026)
// 2. Principal Account (Dr. A. P. Sengupta)
// 3. 12 Classes (1 to 12) x 3 Sections (A, B, C) = 36 Sections
// 4. 54 Teachers (36 Class Teachers + 18 Subject Specialists)
// 5. Appropriate Subjects for Classes 1-5, 6-10, and 11-12 (Science, Commerce, Humanities)
// 6. 1,440+ Students (Exactly 40-42 students in EVERY section)
// 7. Deterministic Attendance records for 60 school days per student (~86,400+ records) with realistic distribution
// 8. Examinations (Unit Test 1, Mid Term, Unit Test 2, Final Term, Practical Exams)
// 9. Question Papers & Answer Scripts
// 10. Realistic Exam Results & Subject Marks (Calculated Percentage & Grades)
// 11. Realistic Teacher Remarks (Academic & Behavioral)
// 12. Full ERP Fee Records (Semester Fee, Hostel Fee, Transport Fee, Fine Fee, Consolidated Dues)
// 13. Payment History & Official ERP Receipts
// 14. Parent Accounts linked to students
// 15. Audit Logs & Support Requests

import fs from 'fs';
import path from 'path';
import { hashPassword } from '../auth';
import {
  SchoolRecord,
  UserRecord,
  StudentRecord,
  ParentRecord,
  StudentParentRelation,
  TeacherRecord,
  ClassRecord,
  SectionRecord,
  SubjectRecord,
  TeacherClassAssignment,
  TimetableRecord,
  AssignmentRecord,
  AttendanceRecord,
  ExaminationRecord,
  QuestionPaperRecord,
  AnswerScriptRecord,
  ResultRecord,
  TeacherRemarkRecord,
  StudentSemesterFeeRecord,
  StudentHostelFeeRecord,
  StudentTransportFeeRecord,
  StudentFineFeeRecord,
  PaymentTransactionRecord,
  PaymentReceiptRecord,
  RegistrationRequestRecord,
  SupportRequestRecord,
  AuditLogRecord,
} from './schema';
import { DatabaseState } from './database';

// Seeded PRNG for Deterministic Reproducibility (Seed 2026)
class SeededRandom {
  private seed: number;
  constructor(seed: number = 2026) {
    this.seed = seed;
  }
  public next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }
  public range(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
  public choice<T>(array: T[]): T {
    return array[Math.floor(this.next() * array.length)];
  }
}

const prng = new SeededRandom(2026);

// Realistic Indian Names Dataset
const FIRST_NAMES_MALE = [
  'Aarav', 'Aditya', 'Arjun', 'Aryan', 'Ayush', 'Dhruv', 'Harsh', 'Ishaan', 'Kabir', 'Karan',
  'Manish', 'Mohit', 'Nikhil', 'Pranav', 'Rahul', 'Rohan', 'Rohit', 'Sahil', 'Sameer', 'Shivam',
  'Siddharth', 'Tanmay', 'Utkarsh', 'Varun', 'Vikas', 'Yash', 'Ananya', 'Dev', 'Kunal', 'Mayank',
  'Neeraj', 'Piyush', 'Rajat', 'Sagar', 'Tarun', 'Vishal', 'Abhishek', 'Gaurav', 'Hardik', 'Shreyas'
];

const FIRST_NAMES_FEMALE = [
  'Aadhya', 'Ananya', 'Anushka', 'Avani', 'Deepa', 'Diya', 'Ishita', 'Kavya', 'Khushi', 'Meera',
  'Nandini', 'Neha', 'Pooja', 'Prisha', 'Priya', 'Rhea', 'Riya', 'Sakshi', 'Saanvi', 'Sara',
  'Shreya', 'Sneha', 'Tanvi', 'Vanshika', 'Vidhi', 'Zara', 'Bhavna', 'Charu', 'Divya', 'Garima',
  'Juhi', 'Komal', 'Lavanya', 'Muskan', 'Nisha', 'Palak', 'Rashmi', 'Simran', 'Tanya', 'Vaishnavi'
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Gupta', 'Patel', 'Reddy', 'Rao', 'Nair', 'Mehta', 'Joshi', 'Chopra',
  'Malhotra', 'Bhatia', 'Saxena', 'Mittal', 'Agrawal', 'Singh', 'Kumar', 'Das', 'Sen', 'Banerjee',
  'Chatterjee', 'Mukherjee', 'Menon', 'Pillai', 'Iyer', 'Iyengar', 'Kulkarni', 'Deshmukh', 'Patil', 'Shinde',
  'Kapoor', 'Khanna', 'Seth', 'Arora', 'Dubey', 'Tiwari', 'Pandey', 'Mishra', 'Yadav', 'Chauhan'
];

export function generateSeedData(): DatabaseState {
  console.log('[Seed] Starting deterministic generation of Full School ERP dataset (Seed 2026)...');

  const nowIso = new Date('2026-08-18T08:00:00.000Z').toISOString();
  const schoolId = 'SCH-BAMS-2026';
  const schoolCode = 'BAMS2026';
  const principalUserId = 'usr-prin-001';
  const defaultPasswordHash = hashPassword('School@2026');

  // 1. School
  const school: SchoolRecord = {
    id: schoolId,
    name: 'Bharat Academix Model School',
    code: schoolCode,
    email: 'principal@bharatacademix.edu',
    phone: '+91 11 2659 4000',
    address: 'Academic Enclave, Sector 12, Institutional Area',
    city: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    principal_id: principalUserId,
    created_at: nowIso,
  };

  // 2. Principal Account
  const principalUser: UserRecord = {
    id: principalUserId,
    school_id: schoolId,
    name: 'Dr. A. P. Sengupta',
    email: 'principal@bharatacademix.edu',
    password_hash: defaultPasswordHash,
    role: 'principal',
    phone: '+91 98000 11223',
    identifier_id: 'PRIN-BAMS-001',
    status: 'APPROVED',
    preferred_language: 'en',
    created_at: nowIso,
  };

  // 3. 12 Classes & 36 Sections
  const classes: ClassRecord[] = [];
  const sections: SectionRecord[] = [];
  const sectionTeacherIds = new Map<string, string>();

  for (let c = 1; c <= 12; c++) {
    const classId = `cls-${c}`;
    const className = `Class ${c}`;
    classes.push({
      id: classId,
      school_id: schoolId,
      name: className,
      academic_year: '2026-2027',
      numeric_grade: c,
      created_at: nowIso,
    });

    ['A', 'B', 'C'].forEach(secName => {
      sections.push({
        id: `sec-${c}-${secName.toLowerCase()}`,
        school_id: schoolId,
        class_id: classId,
        name: secName,
        room_number: `Room ${c}0${secName === 'A' ? 1 : secName === 'B' ? 2 : 3}`,
        capacity: 50,
        created_at: nowIso,
      });
    });
  }

  // 4. Subjects by Class Level
  const subjects: SubjectRecord[] = [];

  // Primary (Classes 1-5)
  const primarySubjectNames = [
    { name: 'English', code: 'ENG-PRI' },
    { name: 'Mathematics', code: 'MATH-PRI' },
    { name: 'Environmental Studies (EVS)', code: 'EVS-PRI' },
    { name: 'Hindi', code: 'HIN-PRI' },
    { name: 'Computer Fundamentals', code: 'CS-PRI' },
    { name: 'Art & Craft', code: 'ART-PRI' }
  ];

  // Middle & Secondary (Classes 6-10)
  const secondarySubjectNames = [
    { name: 'English Language & Literature', code: 'ENG-SEC' },
    { name: 'Mathematics', code: 'MATH-SEC' },
    { name: 'Science & Technology', code: 'SCI-SEC' },
    { name: 'Social Science', code: 'SST-SEC' },
    { name: 'Hindi Course A', code: 'HIN-SEC' },
    { name: 'Computer Science & AI', code: 'CS-SEC' }
  ];

  // Senior Secondary (Classes 11-12)
  const seniorSubjectNames = [
    { name: 'Physics', code: 'PHY-SR' },
    { name: 'Chemistry', code: 'CHEM-SR' },
    { name: 'Mathematics', code: 'MATH-SR' },
    { name: 'Biology', code: 'BIO-SR' },
    { name: 'Computer Science', code: 'CS-SR' },
    { name: 'Accountancy', code: 'ACC-SR' },
    { name: 'Business Studies', code: 'BST-SR' },
    { name: 'Economics', code: 'ECO-SR' },
    { name: 'English Core', code: 'ENG-SR' },
    { name: 'History & Political Science', code: 'HIS-SR' }
  ];

  for (let c = 1; c <= 12; c++) {
    const classId = `cls-${c}`;
    const subList = c <= 5 ? primarySubjectNames : c <= 10 ? secondarySubjectNames : seniorSubjectNames;

    subList.forEach((sub, sIdx) => {
      subjects.push({
        id: `sub-${c}-${sIdx + 1}`,
        school_id: schoolId,
        class_id: classId,
        name: sub.name,
        code: `${sub.code}-${c}`,
        max_marks: 100,
        pass_marks: 35,
        created_at: nowIso,
      });
    });
  }

  // 5. Generate 54 Teachers (36 Class Teachers + 18 Subject Specialists)
  const teachers: TeacherRecord[] = [];
  const teacherUsers: UserRecord[] = [];
  const teacherAssignments: TeacherClassAssignment[] = [];
  const timetables: TimetableRecord[] = [];
  const assignments: AssignmentRecord[] = [];

  const DEPARTMENTS = [
    'Mathematics & Statistics',
    'Physical & Chemical Sciences',
    'Biological & Earth Sciences',
    'Computer Science & Artificial Intelligence',
    'Languages & Literature',
    'Social Sciences & Humanities',
    'Commerce & Business Economics',
    'Arts & Physical Education'
  ];

  let teacherCount = 0;
  for (let i = 1; i <= 54; i++) {
    teacherCount++;
    const empId = `TCH-${String(i).padStart(4, '0')}`;
    const isMale = prng.next() > 0.5;
    const fName = isMale ? prng.choice(FIRST_NAMES_MALE) : prng.choice(FIRST_NAMES_FEMALE);
    const lName = prng.choice(LAST_NAMES);
    const fullName = `${isMale ? 'Mr.' : 'Mrs.'} ${fName} ${lName}`;
    const email = `teacher${String(i).padStart(4, '0')}@bharatacademix.edu`;
    const userId = `usr-tch-${String(i).padStart(4, '0')}`;
    const dept = prng.choice(DEPARTMENTS);

    teacherUsers.push({
      id: userId,
      school_id: schoolId,
      name: fullName,
      email,
      password_hash: defaultPasswordHash,
      role: 'teacher',
      phone: `+91 98${prng.range(10000000, 99999999)}`,
      identifier_id: empId,
      status: 'APPROVED',
      preferred_language: 'en',
      created_at: nowIso,
    });

    teachers.push({
      id: `tch-${String(i).padStart(4, '0')}`,
      user_id: userId,
      school_id: schoolId,
      employee_id: empId,
      name: fullName,
      email,
      phone: `+91 98${prng.range(10000000, 99999999)}`,
      department: dept,
      designation: i <= 36 ? 'Senior Class Teacher & PGT' : 'Subject Specialist Teacher',
      status: 'APPROVED',
      qualification: i % 3 === 0 ? 'M.Ed., B.Ed.' : 'M.Sc., B.Ed.',
      created_at: nowIso,
    });
  }

  // Assign every section an assigned Class Teacher (first 36 teachers map 1:1 to the 36 sections)
  let sectionIndex = 0;
  for (let c = 1; c <= 12; c++) {
    const classId = `cls-${c}`;
    ['A', 'B', 'C'].forEach(secName => {
      const secId = `sec-${c}-${secName.toLowerCase()}`;
      const classTeacher = teachers[sectionIndex % 36];
      sectionTeacherIds.set(secId, classTeacher.id);
      const classSubjects = subjects.filter(s => s.class_id === classId);

      // Primary assignment: Class Teacher
      teacherAssignments.push({
        id: `asg-${sectionIndex + 1}`,
        school_id: schoolId,
        teacher_id: classTeacher.id,
        teacher_name: classTeacher.name,
        class_id: classId,
        section_id: secId,
        class_name: `Class ${c}`,
        section_name: secName,
        subject_id: classSubjects[0]?.id || 'sub-gen',
        subject_name: classSubjects[0]?.name || 'General Studies',
        is_class_teacher: true,
        created_at: nowIso,
      });

      // Additional subject teacher assignments for this section
      for (let s = 1; s < classSubjects.length; s++) {
        const subTeacher = teachers[(sectionIndex + s * 7) % teachers.length];
        teacherAssignments.push({
          id: `asg-${sectionIndex + 1}-${s}`,
          school_id: schoolId,
          teacher_id: subTeacher.id,
          teacher_name: subTeacher.name,
          class_id: classId,
          section_id: secId,
          class_name: `Class ${c}`,
          section_name: secName,
          subject_id: classSubjects[s].id,
          subject_name: classSubjects[s].name,
          is_class_teacher: false,
          created_at: nowIso,
        });
      }

      sectionIndex++;
    });
  }

  sections.forEach(section => {
    section.class_teacher_id = sectionTeacherIds.get(section.id);
  });

  const DAYS: TimetableRecord['day'][] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const PERIODS = [
    ['08:30', '09:15'], ['09:15', '10:00'], ['10:00', '10:45'], ['10:45', '11:00'],
    ['11:00', '11:45'], ['11:45', '12:30'], ['12:30', '13:15'], ['13:15', '14:00'],
  ]; 
  const teacherSlots = new Set<string>();
  let timetableCounter = 0;
  let assignmentCounter = 0;
  for (const section of sections) {
    const classRecord = classes.find(c => c.id === section.class_id)!;
    const sectionAssignments = teacherAssignments.filter(a => a.section_id === section.id && !a.is_class_teacher);
    const classTeacherAssignment = teacherAssignments.find(a => a.section_id === section.id && a.is_class_teacher)!;
    const subjectAssignments = sectionAssignments.length ? sectionAssignments : [classTeacherAssignment];

    subjectAssignments.slice(0, 4).forEach((assignment, index) => {
      assignments.push({
        id: `asg-homework-${++assignmentCounter}`,
        school_id: schoolId,
        class_id: section.class_id,
        section_id: section.id,
        class_name: classRecord.name,
        section_name: section.name,
        subject_id: assignment.subject_id,
        subject_name: assignment.subject_name || 'General Studies',
        teacher_id: assignment.teacher_id,
        teacher_name: assignment.teacher_name || 'Class Teacher',
        title: `${assignment.subject_name || 'Subject'} Practice ${index + 1}`,
        description: `Complete the ${assignment.subject_name || 'subject'} revision worksheet and prepare two questions for the next class.`,
        due_date: `2026-08-${String(22 + index).padStart(2, '0')}`,
        status: 'PUBLISHED',
        created_at: nowIso,
      });
    });

    DAYS.forEach(day => PERIODS.forEach(([start, end], periodIndex) => {
      const isBreak = periodIndex === 3 || periodIndex === 7;
      const selected = subjectAssignments[(periodIndex + DAYS.indexOf(day)) % subjectAssignments.length] || classTeacherAssignment;
      let teacherId = isBreak ? undefined : selected.teacher_id;
      let teacherName = isBreak ? undefined : selected.teacher_name;
      if (teacherId && teacherSlots.has(`${teacherId}-${day}-${periodIndex + 1}`)) {
        const alternate = subjectAssignments.find(candidate => !teacherSlots.has(`${candidate.teacher_id}-${day}-${periodIndex + 1}`));
        teacherId = alternate?.teacher_id || classTeacherAssignment.teacher_id;
        teacherName = alternate?.teacher_name || classTeacherAssignment.teacher_name;
      }
      if (teacherId) teacherSlots.add(`${teacherId}-${day}-${periodIndex + 1}`);
      timetables.push({
        id: `tt-${++timetableCounter}`,
        school_id: schoolId,
        class_id: section.class_id,
        section_id: section.id,
        class_name: classRecord.name,
        section_name: section.name,
        day,
        period: periodIndex + 1,
        start_time: start,
        end_time: end,
        subject_id: isBreak ? undefined : selected.subject_id,
        subject_name: isBreak ? (periodIndex === 3 ? 'Break' : 'Lunch') : (selected.subject_name || 'General Studies'),
        teacher_id: teacherId,
        teacher_name: teacherName,
        room_number: section.room_number || `Room ${classRecord.numeric_grade}${section.name}`,
        created_at: nowIso,
      });
    }));
  }

  // 6. Generate 1,440+ Students (40-42 per section x 36 sections)
  const students: StudentRecord[] = [];
  const studentUsers: UserRecord[] = [];
  const parents: ParentRecord[] = [];
  const parentUsers: UserRecord[] = [];
  const studentParents: StudentParentRelation[] = [];

  let globalStudentCounter = 0;
  let globalParentCounter = 0;

  for (let c = 1; c <= 12; c++) {
    const classId = `cls-${c}`;
    const yearOfStudy = c <= 5 ? 1 : c <= 8 ? 2 : c <= 10 ? 3 : 4;
    const academicYear = '2026-2027';

    for (const secName of ['A', 'B', 'C']) {
      const secId = `sec-${c}-${secName.toLowerCase()}`;
      const studentsInThisSection = 40; // Exactly 40 students per section = 1,440 total

      for (let roll = 1; roll <= studentsInThisSection; roll++) {
        globalStudentCounter++;
        const studentAdmNo = `STU-${String(globalStudentCounter).padStart(6, '0')}`;
        const isMale = prng.next() > 0.5;
        const sFName = isMale ? prng.choice(FIRST_NAMES_MALE) : prng.choice(FIRST_NAMES_FEMALE);
        const sLName = prng.choice(LAST_NAMES);
        const studentFullName = `${sFName} ${sLName}`;
        const studentEmail = `student${String(globalStudentCounter).padStart(6, '0')}@school.local`;
        const studentUserId = `usr-std-${String(globalStudentCounter).padStart(6, '0')}`;
        const studentId = `std-${String(globalStudentCounter).padStart(6, '0')}`;

        // Parent info
        const parentFName = prng.choice(FIRST_NAMES_MALE);
        const parentFullName = `${parentFName} ${sLName}`;
        const parentEmail = `parent${String(globalStudentCounter).padStart(6, '0')}@school.local`;
        const parentPhone = `+91 98${prng.range(10000000, 99999999)}`;

        // Create Student User
        studentUsers.push({
          id: studentUserId,
          school_id: schoolId,
          name: studentFullName,
          email: studentEmail,
          password_hash: defaultPasswordHash,
          role: 'student',
          phone: `+91 97${prng.range(10000000, 99999999)}`,
          identifier_id: studentAdmNo,
          status: 'APPROVED',
          preferred_language: 'en',
          created_at: nowIso,
        });

        // Create Student Record
        students.push({
          id: studentId,
          user_id: studentUserId,
          school_id: schoolId,
          admission_no: studentAdmNo,
          name: studentFullName,
          email: studentEmail,
          phone: `+91 97${prng.range(10000000, 99999999)}`,
          dob: `20${14 - Math.floor(c * 0.75)}-0${prng.range(1, 9)}-${prng.range(10, 28)}`,
          gender: isMale ? 'Male' : 'Female',
          class_id: classId,
          section_id: secId,
          class_name: `Class ${c}`,
          section_name: secName,
          academic_year: academicYear,
          year_of_study: yearOfStudy,
          current_semester: c % 2 === 1 ? 1 : 2,
          roll_no: roll,
          parent_name: parentFullName,
          parent_phone: parentPhone,
          parent_email: parentEmail,
          address: `${100 + globalStudentCounter}, Academic Enclave, New Delhi`,
          class_teacher_id: sectionTeacherIds.get(secId),
          class_teacher_name: teachers.find(t => t.id === sectionTeacherIds.get(secId))?.name,
          status: 'APPROVED',
          created_at: nowIso,
        });

        // Every student receives a dedicated, linked demo parent account.
        if (true) {
          globalParentCounter++;
          const parentIdCode = `PAR-${String(globalParentCounter).padStart(6, '0')}`;
          const parentUserId = `usr-par-${String(globalParentCounter).padStart(6, '0')}`;
          const parentRecordId = `par-${String(globalParentCounter).padStart(6, '0')}`;

          parentUsers.push({
            id: parentUserId,
            school_id: schoolId,
            name: parentFullName,
            email: parentEmail,
            password_hash: defaultPasswordHash,
            role: 'parent',
            phone: parentPhone,
            identifier_id: parentIdCode,
            status: 'APPROVED',
            preferred_language: 'en',
            created_at: nowIso,
          });

          parents.push({
            id: parentRecordId,
            user_id: parentUserId,
            school_id: schoolId,
            parent_id_code: parentIdCode,
            name: parentFullName,
            email: parentEmail,
            phone: parentPhone,
            created_at: nowIso,
          });

          studentParents.push({
            id: `rel-${globalParentCounter}`,
            school_id: schoolId,
            student_id: studentId,
            parent_id: parentRecordId,
            student_admission_no: studentAdmNo,
            relationship: 'Father',
            verified: true,
            approved_by_principal_id: principalUserId,
            created_at: nowIso,
          });
        }
      }
    }
  }

  console.log(`[Seed] Created ${students.length} students across 36 sections with 0 unallocated.`);

  // 7. Attendance Records Generation (60 School Days per Student)
  console.log('[Seed] Generating realistic 60-day attendance records for all students...');
  const attendance: AttendanceRecord[] = [];

  // Generate 60 previous weekday dates
  const schoolDates: string[] = [];
  const baseDate = new Date('2026-08-17T08:30:00.000Z');
  let dOffset = 0;
  while (schoolDates.length < 60) {
    const curD = new Date(baseDate.getTime() - dOffset * 86400000);
    const day = curD.getUTCDay();
    if (day !== 0 && day !== 6) {
      // Mon - Fri
      schoolDates.push(curD.toISOString().split('T')[0]);
    }
    dOffset++;
  }

  // Realistic attendance distribution per student:
  // 70% of students: 88-98% (Mostly Present)
  // 18% of students: 75-87%
  // 8% of students: 65-74%
  // 4% of students: Below 65% (Attention required)
  students.forEach((student, sIdx) => {
    let studentTargetPct = 92;
    const distRoll = prng.next();
    if (distRoll < 0.70) {
      studentTargetPct = prng.range(88, 98);
    } else if (distRoll < 0.88) {
      studentTargetPct = prng.range(76, 87);
    } else if (distRoll < 0.96) {
      studentTargetPct = prng.range(65, 74);
    } else {
      studentTargetPct = prng.range(48, 64);
    }

    schoolDates.forEach((dateStr, dIdx) => {
      const rollStatus = prng.next() * 100;
      let status: 'PRESENT' | 'ABSENT' | 'LATE' = 'PRESENT';
      if (rollStatus > studentTargetPct) {
        // Not present
        status = prng.next() > 0.35 ? 'ABSENT' : 'LATE';
      }

      attendance.push({
        id: `att-${sIdx + 1}-${dIdx + 1}`,
        school_id: schoolId,
        student_id: student.id,
        student_name: student.name,
        class_id: student.class_id,
        section_id: student.section_id,
        class_name: student.class_name,
        section_name: student.section_name,
        subject_id: 'sub-gen',
        date: dateStr,
        status,
        marked_by_teacher_id: 'tch-0001',
        remarks: status === 'LATE' ? 'Late arrival (10 mins)' : status === 'ABSENT' ? 'Leave recorded' : 'On time',
        created_at: nowIso,
      });
    });
  });

  console.log(`[Seed] Generated ${attendance.length} attendance records.`);

  // 8. Examinations
  console.log('[Seed] Generating examinations, question papers, results, answer scripts, and remarks...');
  const examinations: ExaminationRecord[] = [];
  const questionPapers: QuestionPaperRecord[] = [];
  const answerScripts: AnswerScriptRecord[] = [];
  const results: ResultRecord[] = [];
  const teacherRemarks: TeacherRemarkRecord[] = [];

  const examTemplates = [
    { name: 'Unit Test 1 (Periodic Assessment)', term: 'Term 1', maxMarks: 50, date: '2026-05-15', status: 'PUBLISHED' as const },
    { name: 'Mid-Term Examination 2026', term: 'Term 1', maxMarks: 100, date: '2026-07-20', status: 'PUBLISHED' as const },
    { name: 'Unit Test 2 (Assessment)', term: 'Term 2', maxMarks: 50, date: '2026-09-10', status: 'UPCOMING' as const },
    { name: 'Annual Final Examination 2027', term: 'Term 2', maxMarks: 100, date: '2027-02-15', status: 'UPCOMING' as const },
  ];

  let examIdCounter = 0;
  classes.forEach(c => {
    const classSubs = subjects.filter(s => s.class_id === c.id);
    examTemplates.forEach(tpl => {
      classSubs.forEach(sub => {
        examIdCounter++;
        const examId = `exm-${c.numeric_grade}-${examIdCounter}`;
        examinations.push({
          id: examId,
          school_id: schoolId,
          name: `${tpl.name} - ${c.name}`,
          academic_year: '2026-2027',
          year_of_study: c.numeric_grade <= 5 ? 1 : 2,
          semester: 1,
          class_id: c.id,
          section_id: '',
          class_name: c.name,
          section_name: 'All Sections',
          subject_id: sub.id,
          subject_name: sub.name,
          exam_date: tpl.date,
          exam_time: '09:30 AM - 12:30 PM',
          duration_minutes: tpl.maxMarks === 100 ? 180 : 90,
          room_no: 'Main Examination Hall',
          max_marks: tpl.maxMarks,
          pass_marks: Math.round(tpl.maxMarks * 0.35),
          status: tpl.status,
          created_by_id: 'usr-admin-1',
          created_at: nowIso,
        });

        // Question paper for published exam
        if (tpl.status === 'PUBLISHED') {
          questionPapers.push({
            id: `qp-${examId}`,
            school_id: schoolId,
            examination_id: examId,
            examination_name: `${tpl.name} - ${c.name}`,
            subject_id: sub.id,
            subject_name: sub.name,
            class_id: c.id,
            section_id: '',
            class_name: c.name,
            section_name: 'All Sections',
            file_url: `/data/uploads/sample_question_paper_${sub.code}.pdf`,
            file_name: `${sub.name.replace(/\s+/g, '_')}_Question_Paper_2026.pdf`,
            file_size_kb: 420,
            file_size_bytes: 420000,
            uploaded_by_teacher_id: 'tch-0001',
            uploaded_by_name: 'Dr. Ramesh Sharma',
            upload_date: tpl.date,
            status: 'PUBLISHED',
            created_at: nowIso,
          });
        }
      });
    });
  });

  // 9. Results & Marks for Mid-Term & Unit Test 1 for Students
  const publishedExams = examinations.filter(e => e.status === 'PUBLISHED');
  let resCounter = 0;

  // Generate results for students across all classes
  students.forEach((student, sIdx) => {
    const studentExams = publishedExams.filter(e => e.class_id === student.class_id);

    studentExams.forEach(exam => {
      resCounter++;
      // Realistic marks distribution
      const roll = prng.next();
      let marksScored = 75;
      const passMarks = exam.pass_marks || Math.round(exam.max_marks * 0.35);
      if (roll < 0.20) {
        // High achievers
        marksScored = prng.range(Math.round(exam.max_marks * 0.90), exam.max_marks);
      } else if (roll < 0.70) {
        // Average to good
        marksScored = prng.range(Math.round(exam.max_marks * 0.60), Math.round(exam.max_marks * 0.89));
      } else if (roll < 0.92) {
        // Passing
        marksScored = prng.range(passMarks, Math.round(exam.max_marks * 0.59));
      } else {
        // Below passing
        marksScored = prng.range(15, passMarks - 1);
      }

      const pct = Math.round((marksScored / exam.max_marks) * 1000) / 10;
      let grade = 'F';
      if (pct >= 90) grade = 'A+';
      else if (pct >= 80) grade = 'A';
      else if (pct >= 70) grade = 'B';
      else if (pct >= 60) grade = 'C';
      else if (pct >= 50) grade = 'D';

      results.push({
        id: `res-${resCounter}`,
        school_id: schoolId,
        examination_id: exam.id,
        examination_name: exam.name,
        student_id: student.id,
        student_name: student.name,
        admission_no: student.admission_no,
        class_id: student.class_id,
        section_id: student.section_id,
        class_name: student.class_name,
        section_name: student.section_name,
        subject_id: exam.subject_id,
        subject_name: exam.subject_name,
        marks_obtained: marksScored,
        max_marks: exam.max_marks,
        percentage: pct,
        grade,
        is_pass: marksScored >= passMarks,
        teacher_id: 'tch-0001',
        teacher_name: 'Dr. Ramesh Sharma',
        evaluated_by_teacher_id: 'tch-0001',
        evaluated_at: nowIso,
        date: exam.exam_date,
        status: 'PUBLISHED',
        created_at: nowIso,
      });

      // Sample evaluated answer script
      if (sIdx < 150) {
        answerScripts.push({
          id: `ans-${resCounter}`,
          school_id: schoolId,
          examination_id: exam.id,
          examination_name: exam.name,
          student_id: student.id,
          student_name: student.name,
          admission_no: student.admission_no,
          class_id: student.class_id,
          section_id: student.section_id,
          subject_id: exam.subject_id,
          subject_name: exam.subject_name,
          teacher_id: 'tch-0001',
          teacher_name: 'Dr. Ramesh Sharma',
          file_url: `/data/uploads/evaluated_script_${student.admission_no}_${exam.subject_name.substring(0, 3)}.pdf`,
          file_name: `${student.name.replace(/\s+/g, '_')}_${exam.subject_name}_Evaluated.pdf`,
          file_size_kb: 580,
          file_size_bytes: 580000,
          marks: marksScored,
          marks_awarded: marksScored,
          max_marks: exam.max_marks,
          remarks: marksScored >= 80 ? 'Excellent step-by-step presentation.' : 'Good attempt. Pay attention to theorem proof derivations.',
          teacher_correction_notes: marksScored >= 80 ? 'Excellent step-by-step presentation.' : 'Good attempt. Pay attention to theorem proof derivations.',
          evaluated_by_teacher_id: 'tch-0001',
          status: 'EVALUATED',
          uploaded_at: nowIso,
          created_at: nowIso,
        });
      }
    });

    // Realistic Teacher Remarks
    const remarksList = [
      'Shows remarkable dedication and inquisitive thinking in classroom discussions.',
      'Consistent academic progress. Strong foundation in numerical problem solving.',
      'Needs regular practice in analytical writing and formula derivation.',
      'Active participation in laboratory practicals and STEM exhibits.',
      'Attendance is well-maintained; demonstrates strong leadership among peers.'
    ];

    teacherRemarks.push({
      id: `rem-${sIdx + 1}`,
      school_id: schoolId,
      student_id: student.id,
      student_name: student.name,
      teacher_id: 'tch-0001',
      teacher_name: 'Mrs. Ananya Sharma',
      category: prng.next() > 0.3 ? 'ACADEMIC' : 'BEHAVIORAL',
      remark_text: prng.choice(remarksList),
      date: '2026-08-14',
      created_at: nowIso,
    });
  });

  console.log(`[Seed] Generated ${results.length} exam result records and ${teacherRemarks.length} teacher remarks.`);

  // 10. ERP Fee Structures & Realistic Dues
  console.log('[Seed] Generating comprehensive ERP fee records (Semester, Hostel, Transport, Fines)...');
  const semesterFees: StudentSemesterFeeRecord[] = [];
  const hostelFees: StudentHostelFeeRecord[] = [];
  const transportFees: StudentTransportFeeRecord[] = [];
  const fineFees: StudentFineFeeRecord[] = [];
  const paymentTransactions: PaymentTransactionRecord[] = [];
  const paymentReceipts: PaymentReceiptRecord[] = [];

  students.forEach((student, sIdx) => {
    const baseTuition = student.year_of_study >= 3 ? 55000 : 42000;
    const concession = sIdx % 10 === 0 ? 10000 : sIdx % 5 === 0 ? 5000 : 0;
    const toPay = baseTuition - concession;

    // Some paid in full, some partial, some pending
    let paidAmount = 0;
    const paymentRoll = prng.next();
    if (paymentRoll < 0.60) {
      paidAmount = toPay; // Paid full
    } else if (paymentRoll < 0.85) {
      paidAmount = Math.round(toPay * 0.5); // 50% partial
    } else {
      paidAmount = 0; // Unpaid
    }

    const duePayment = toPay - paidAmount;
    const semFeeStatus = duePayment === 0 ? 'PAID' : paidAmount > 0 ? 'PARTIAL' : 'UNPAID';

    const semFeeRec: StudentSemesterFeeRecord = {
      id: `fee-sem-${sIdx + 1}`,
      school_id: schoolId,
      student_id: student.id,
      student_name: student.name,
      admission_no: student.admission_no,
      academic_year: '2026-2027',
      year_of_study: student.year_of_study,
      semester: student.current_semester,
      total_amount_without_concession: baseTuition,
      total_concession_amount: concession,
      to_pay: toPay,
      paid: paidAmount,
      due_payment: duePayment,
      status: semFeeStatus,
      receipt_details: paidAmount > 0 ? `RCP-2026-${String(sIdx + 1).padStart(6, '0')}` : 'Pending Payment',
      created_at: nowIso,
      updated_at: nowIso,
    };
    semesterFees.push(semFeeRec);

    // Optional Hostel (for 25% of students)
    if (sIdx % 4 === 0) {
      const roomRent = 28000;
      const regFee = 2000;
      const electDep = 4000;
      const messFee = 22000;
      const hostelToPay = roomRent + regFee + electDep + messFee;
      const hostelPaid = prng.next() > 0.4 ? hostelToPay : 25000;
      const hostelDue = hostelToPay - hostelPaid;

      hostelFees.push({
        id: `fee-hst-${sIdx + 1}`,
        school_id: schoolId,
        student_id: student.id,
        student_name: student.name,
        admission_no: student.admission_no,
        academic_year: '2026-2027',
        year_of_study: student.year_of_study,
        semester: student.current_semester,
        campus_name: 'Main Institutional Campus',
        room_type: '2-Sharing AC Deluxe',
        room_rent: roomRent,
        room_registration_fee: regFee,
        electricity_deposit: electDep,
        mess_fee: messFee,
        to_pay: hostelToPay,
        paid: hostelPaid,
        fee_waiver: 0,
        due_payment: hostelDue,
        status: hostelDue === 0 ? 'PAID' : 'PARTIAL',
        receipt_details: hostelPaid > 0 ? `HST-RCP-${String(sIdx + 1).padStart(5, '0')}` : 'Pending',
        created_at: nowIso,
        updated_at: nowIso,
      });
    }

    // Optional Transport (for 35% of students)
    if (sIdx % 3 === 0) {
      const transToPay = 14500;
      const transPaid = prng.next() > 0.3 ? transToPay : 0;
      const transDue = transToPay - transPaid;

      transportFees.push({
        id: `fee-trn-${sIdx + 1}`,
        school_id: schoolId,
        student_id: student.id,
        student_name: student.name,
        admission_no: student.admission_no,
        academic_year: '2026-2027',
        year_of_study: student.year_of_study,
        semester: student.current_semester,
        route_name: 'Route 14 - North Campus Express',
        to_pay: transToPay,
        paid: transPaid,
        fee_waiver: 0,
        due_payment: transDue,
        status: transDue === 0 ? 'PAID' : 'UNPAID',
        receipt_details: transPaid > 0 ? `TRN-RCP-${String(sIdx + 1).padStart(5, '0')}` : 'Pending',
        created_at: nowIso,
        updated_at: nowIso,
      });
    }

    // Optional Fine (for 8% of students, e.g. Library/Late Return)
    if (sIdx % 12 === 0) {
      const fineAmount = 500;
      const finePaid = prng.next() > 0.5 ? fineAmount : 0;
      fineFees.push({
        id: `fee-fin-${sIdx + 1}`,
        school_id: schoolId,
        student_id: student.id,
        student_name: student.name,
        admission_no: student.admission_no,
        academic_year: '2026-2027',
        year_of_study: student.year_of_study,
        semester: student.current_semester,
        fine_reason: 'Late return of STEM reference library textbook',
        reason: 'Late return of STEM reference library textbook',
        to_pay: fineAmount,
        paid: finePaid,
        due_payment: fineAmount - finePaid,
        status: finePaid === fineAmount ? 'PAID' : 'UNPAID',
        receipt_details: finePaid > 0 ? `FIN-RCP-${String(sIdx + 1).padStart(4, '0')}` : 'Unpaid Fine',
        created_at: nowIso,
        updated_at: nowIso,
      });
    }

    // Create payment receipts & transaction records for students who paid
    if (paidAmount > 0) {
      const receiptNo = `XYZ-2026-${String(sIdx + 1).padStart(6, '0')}`;
      const orderId = `order_test_${String(sIdx + 1).padStart(6, '0')}`;
      const paymentId = `pay_test_${String(sIdx + 1).padStart(6, '0')}`;

      paymentTransactions.push({
        id: `txn-${sIdx + 1}`,
        school_id: schoolId,
        user_id: student.user_id,
        user_name: student.name,
        user_role: 'student',
        student_id: student.id,
        student_name: student.name,
        admission_no: student.admission_no,
        fee_category: 'TUITION',
        order_id: orderId,
        payment_id: paymentId,
        signature: 'sig_verified_seed',
        amount: paidAmount,
        currency: 'INR',
        status: 'SUCCESS',
        receipt_no: receiptNo,
        payment_method: 'Razorpay Online Gateway',
        created_at: nowIso,
        verified_at: '2026-08-10T11:45:00.000Z',
      });

      paymentReceipts.push({
        id: `rcp-${sIdx + 1}`,
        receipt_no: receiptNo,
        school_id: schoolId,
        student_id: student.id,
        student_name: student.name,
        admission_no: student.admission_no,
        class_name: student.class_name,
        academic_year: '2026-2027',
        semester: student.current_semester,
        fee_type: 'TUITION',
        amount: paidAmount,
        payment_id: paymentId,
        order_id: orderId,
        payment_date: '2026-08-10',
        status: 'PAID',
        generated_by: 'Automated Razorpay Webhook Verifier',
        created_at: nowIso,
      });
    }
  });

  console.log(`[Seed] Generated ${semesterFees.length} semester fee records, ${paymentTransactions.length} payment transactions.`);

  // 11. Initial Audit Logs
  const auditLogs: AuditLogRecord[] = [
    {
      id: `aud-seed-1`,
      school_id: schoolId,
      actor_email: 'principal@bharatacademix.edu',
      actor_role: 'principal',
      action: 'SYSTEM_DATABASE_SEEDED',
      details: 'Full school ERP dataset initialized with 12 Classes, 36 Sections, 1,440 Students, 54 Faculty members, and 60-day attendance history.',
      status: 'ALLOWED',
      timestamp: nowIso,
    },
    {
      id: `aud-seed-2`,
      school_id: schoolId,
      actor_email: 'teacher0001@bharatacademix.edu',
      actor_role: 'teacher',
      action: 'ATTENDANCE_BATCH_RECORDED',
      details: 'Recorded attendance batch for Class 10-A (38 Present, 2 Absent).',
      status: 'ALLOWED',
      timestamp: '2026-08-17T09:15:00.000Z',
    },
    {
      id: `aud-seed-3`,
      school_id: schoolId,
      actor_email: 'student000001@school.local',
      actor_role: 'student',
      action: 'AI_STUDENT_ASSISTANT_QUERY',
      details: 'Student queried XYZ AI for attendance and Mid-Term examination results.',
      status: 'ALLOWED',
      timestamp: '2026-08-17T14:20:00.000Z',
    }
  ];

  // Combine all users
  const allUsers: UserRecord[] = [
    principalUser,
    ...teacherUsers,
    ...studentUsers,
    ...parentUsers,
  ];

  console.log(`[Seed] Generated TOTAL ${allUsers.length} user accounts.`);

  const sectionStudentCounts = sections.map(section => students.filter(student => student.section_id === section.id).length);
  const parentLinkedStudentIds = new Set(studentParents.map(relation => relation.student_id));
  const teacherAssignedSectionIds = new Set(teacherAssignments.filter(assignment => assignment.is_class_teacher).map(assignment => assignment.section_id));
  const timetableSectionIds = new Set(timetables.map(timetable => timetable.section_id));
  const timetableTeacherSlots = new Set<string>();
  let timetableConflict = false;
  timetables.forEach(timetable => {
    if (!timetable.teacher_id) return;
    const slot = `${timetable.teacher_id}-${timetable.day}-${timetable.period}`;
    if (timetableTeacherSlots.has(slot)) timetableConflict = true;
    timetableTeacherSlots.add(slot);
  });
  const validation = {
    classes: classes.length === 12,
    sections: sections.length === 36,
    students: students.length === 1440 && sectionStudentCounts.every(count => count === 40),
    parents: students.every(student => parentLinkedStudentIds.has(student.id)),
    classTeachers: sections.every(section => Boolean(section.class_teacher_id)) && teacherAssignedSectionIds.size === 36,
    attendance: students.every(student => attendance.some(record => record.student_id === student.id)),
    results: students.every(student => results.some(result => result.student_id === student.id)),
    timetables: sections.every(section => timetableSectionIds.has(section.id)),
    timetableConflicts: !timetableConflict,
    uniqueStudentIds: new Set(students.map(student => student.id)).size === students.length,
  };
  if (Object.values(validation).some(valid => !valid)) {
    throw new Error(`Seed validation failed: ${JSON.stringify(validation)}`);
  }
  console.log(`[Seed] Validation passed: ${JSON.stringify(validation)}`);

  const databaseState: DatabaseState = {
    schools: [school],
    users: allUsers,
    students,
    parents,
    student_parents: studentParents,
    teachers,
    classes,
    sections,
    subjects,
    teacher_assignments: teacherAssignments,
    timetables,
    assignments,
    attendance,
    examinations,
    question_papers: questionPapers,
    answer_scripts: answerScripts,
    results,
    teacher_remarks: teacherRemarks,
    semester_fees: semesterFees,
    hostel_fees: hostelFees,
    transport_fees: transportFees,
    fine_fees: fineFees,
    payment_transactions: paymentTransactions,
    payment_receipts: paymentReceipts,
    registration_requests: [],
    support_requests: [],
    conversations: [],
    messages: [],
    notifications: [],
    audit_logs: auditLogs,
  };

  return databaseState;
}

// Standalone execution function to write directly to JSON file
export function writeSeedToFile(targetFilePath?: string) {
  const isVercel = process.env.VERCEL === '1' || process.env.AWS_LAMBDA_FUNCTION_NAME !== undefined;
  const dataDir = isVercel ? path.join('/tmp', 'data') : path.join(process.cwd(), 'data');
  const filePath = targetFilePath || path.join(dataDir, 'school_erp.json');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const seedData = generateSeedData();
  fs.writeFileSync(filePath, JSON.stringify(seedData, null, 2), 'utf-8');
  console.log(`[Seed] Database seed successfully written to: ${filePath}`);
  console.log(`[Seed] Verification Summary:`);
  console.log(`  - Schools: ${seedData.schools.length}`);
  console.log(`  - Classes: ${seedData.classes.length} (Classes 1 to 12)`);
  console.log(`  - Sections: ${seedData.sections.length} (36 sections)`);
  console.log(`  - Students: ${seedData.students.length} (40 in every section)`);
  console.log(`  - Teachers: ${seedData.teachers.length} (36 class teachers + specialists)`);
  console.log(`  - Attendance Records: ${seedData.attendance.length} (60 school days per student)`);
  console.log(`  - Examinations: ${seedData.examinations.length}`);
  console.log(`  - Result Records: ${seedData.results.length}`);
  console.log(`  - Semester Fee Records: ${seedData.semester_fees.length}`);
  console.log(`  - Payment Transactions: ${seedData.payment_transactions.length}`);
  return seedData;
}

// Allow direct run via tsx
if (process.argv[1]?.includes('seed.ts')) {
  writeSeedToFile();
}
