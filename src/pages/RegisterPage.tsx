// Real Multi-Role Registration Portal for XYZ AI
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bot, Building, GraduationCap, Briefcase, Users, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { apiService } from '../services/api';
import { useAuth } from '../context/AuthContext';

type RegTab = 'school' | 'student' | 'teacher' | 'parent';

export const RegisterPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<RegTab>('school');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [successStatus, setSuccessStatus] = useState<string | null>(null);

  // 1. School Form State
  const [schoolForm, setSchoolForm] = useState({
    schoolName: '',
    schoolCode: '',
    schoolEmail: '',
    schoolPhone: '',
    schoolAddress: '',
    city: '',
    state: '',
    principalName: '',
    principalEmail: '',
    principalPhone: '',
    principalEmployeeId: '',
    password: '',
    confirmPassword: '',
  });

  // 2. Student Form State
  const [studentForm, setStudentForm] = useState({
    schoolCode: '',
    fullName: '',
    email: '',
    phone: '',
    admissionNo: '',
    className: 'Class 10',
    sectionName: 'A',
    dob: '',
    gender: 'Other',
    parentName: '',
    parentPhone: '',
    parentEmail: '',
    password: '',
    confirmPassword: '',
  });

  // 3. Teacher Form State
  const [teacherForm, setTeacherForm] = useState({
    schoolCode: '',
    fullName: '',
    email: '',
    phone: '',
    employeeId: '',
    department: 'Academics',
    qualification: '',
    password: '',
    confirmPassword: '',
  });

  // 4. Parent Form State
  const [parentForm, setParentForm] = useState({
    schoolCode: '',
    fullName: '',
    email: '',
    phone: '',
    studentAdmissionNo: '',
    password: '',
    confirmPassword: '',
  });

  const handleSchoolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (schoolForm.password !== schoolForm.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await apiService.registerSchool(schoolForm);
      if (res.token && res.user) {
        setSuccessMessage(`School '${schoolForm.schoolName}' and Principal account registered successfully! Redirecting...`);
        setSuccessStatus('APPROVED');
        setTimeout(async () => {
          await login(schoolForm.principalEmail, schoolForm.password);
          navigate('/dashboard');
        }, 1500);
      } else {
        setError(res.error || 'Failed to register school.');
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStudentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (studentForm.password !== studentForm.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await apiService.registerStudent(studentForm);
      if (res.status === 'PENDING') {
        setSuccessMessage(`Student registration request submitted! Your account is PENDING approval by the Principal of ${res.schoolName || 'the school'}.`);
        setSuccessStatus('PENDING');
      } else {
        setError(res.error || 'Registration failed.');
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTeacherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (teacherForm.password !== teacherForm.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await apiService.registerTeacher(teacherForm);
      if (res.status === 'PENDING') {
        setSuccessMessage(`Teacher registration request submitted! Your account is PENDING verification by the Principal.`);
        setSuccessStatus('PENDING');
      } else {
        setError(res.error || 'Registration failed.');
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleParentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (parentForm.password !== parentForm.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      const res = await apiService.registerParent(parentForm);
      if (res.token && res.user) {
        setSuccessMessage(`Parent account created and successfully linked to student! Redirecting...`);
        setSuccessStatus('APPROVED');
        setTimeout(async () => {
          await login(parentForm.email, parentForm.password);
          navigate('/dashboard');
        }, 1500);
      } else {
        setError(res.error || 'Parent registration failed.');
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 py-10 relative">
      <div className="w-full max-w-2xl">
        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[2px] shadow-xl shadow-indigo-500/20 mb-3">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Bot className="w-6 h-6 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
            School Ecosystem Onboarding
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Register a new school or create role-authenticated accounts with relational database integrity
          </p>
        </div>

        {/* Tab Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6 p-1.5 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl">
          <button
            type="button"
            onClick={() => { setActiveTab('school'); setError(null); setSuccessMessage(null); }}
            className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'school'
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Building className="w-4 h-4 shrink-0" />
            <span>School / Principal</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('student'); setError(null); setSuccessMessage(null); }}
            className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'student'
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>Student</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('teacher'); setError(null); setSuccessMessage(null); }}
            className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'teacher'
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>Teacher</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('parent'); setError(null); setSuccessMessage(null); }}
            className={`py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeTab === 'parent'
                ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            <span>Parent</span>
          </button>
        </div>

        {/* Card Form */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className={`mb-5 p-4 rounded-xl border text-xs flex items-start gap-3 ${
              successStatus === 'PENDING'
                ? 'bg-amber-950/70 border-amber-500/40 text-amber-300'
                : 'bg-emerald-950/70 border-emerald-500/40 text-emerald-300'
            }`}>
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">{successStatus === 'PENDING' ? 'Submission Received' : 'Registration Approved'}</p>
                <p className="mt-1">{successMessage}</p>
                {successStatus === 'PENDING' && (
                  <p className="mt-2 text-slate-400 text-[11px]">
                    You can switch to Principal account (<code className="text-cyan-300">principal@dpms.edu</code>) to approve your pending registration.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* 1. School Registration Form */}
          {activeTab === 'school' && (
            <form onSubmit={handleSchoolSubmit} className="space-y-4">
              <div className="border-b border-slate-800 pb-3 mb-4">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Building className="w-4 h-4 text-indigo-400" />
                  School Organization Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">School Full Name *</label>
                  <input
                    type="text"
                    required
                    value={schoolForm.schoolName}
                    onChange={e => setSchoolForm({ ...schoolForm, schoolName: e.target.value })}
                    placeholder="e.g. St. Xavier Senior Secondary"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Unique School Code *</label>
                  <input
                    type="text"
                    required
                    value={schoolForm.schoolCode}
                    onChange={e => setSchoolForm({ ...schoolForm, schoolCode: e.target.value.toUpperCase() })}
                    placeholder="e.g. SXSS2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">City</label>
                  <input
                    type="text"
                    value={schoolForm.city}
                    onChange={e => setSchoolForm({ ...schoolForm, city: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">State</label>
                  <input
                    type="text"
                    value={schoolForm.state}
                    onChange={e => setSchoolForm({ ...schoolForm, state: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">School Phone</label>
                  <input
                    type="text"
                    value={schoolForm.schoolPhone}
                    onChange={e => setSchoolForm({ ...schoolForm, schoolPhone: e.target.value })}
                    placeholder="+91 11 2345 6789"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500"
                  />
                </div>
              </div>

              <div className="border-b border-slate-800 pt-3 pb-2 mt-4">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  Principal Administrator Account
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Principal Full Name *</label>
                  <input
                    type="text"
                    required
                    value={schoolForm.principalName}
                    onChange={e => setSchoolForm({ ...schoolForm, principalName: e.target.value })}
                    placeholder="e.g. Dr. Rajeshwari Nair"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Principal Official Email *</label>
                  <input
                    type="email"
                    required
                    value={schoolForm.principalEmail}
                    onChange={e => setSchoolForm({ ...schoolForm, principalEmail: e.target.value })}
                    placeholder="principal@sxss.edu"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    value={schoolForm.password}
                    onChange={e => setSchoolForm({ ...schoolForm, password: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    value={schoolForm.confirmPassword}
                    onChange={e => setSchoolForm({ ...schoolForm, confirmPassword: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {isSubmitting ? 'Registering School...' : 'Register School & Principal Account'}
              </button>
            </form>
          )}

          {/* 2. Student Registration Form */}
          {activeTab === 'student' && (
            <form onSubmit={handleStudentSubmit} className="space-y-4">
              <div className="border-b border-slate-800 pb-3 mb-4">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-cyan-400" />
                  Student Registration (Subject to Principal Approval)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">School Code *</label>
                  <input
                    type="text"
                    required
                    value={studentForm.schoolCode}
                    onChange={e => setStudentForm({ ...studentForm, schoolCode: e.target.value.toUpperCase() })}
                    placeholder="e.g. DPMS2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Admission Number *</label>
                  <input
                    type="text"
                    required
                    value={studentForm.admissionNo}
                    onChange={e => setStudentForm({ ...studentForm, admissionNo: e.target.value })}
                    placeholder="e.g. STU-2026-104"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Student Full Name *</label>
                  <input
                    type="text"
                    required
                    value={studentForm.fullName}
                    onChange={e => setStudentForm({ ...studentForm, fullName: e.target.value })}
                    placeholder="e.g. Arjun Nair"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Student Email *</label>
                  <input
                    type="email"
                    required
                    value={studentForm.email}
                    onChange={e => setStudentForm({ ...studentForm, email: e.target.value })}
                    placeholder="arjun.nair@gmail.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={studentForm.dob}
                    onChange={e => setStudentForm({ ...studentForm, dob: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Gender</label>
                  <select
                    value={studentForm.gender || 'Other'}
                    onChange={e => setStudentForm({ ...studentForm, gender: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Institutional Notice: Class Allocation */}
              <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-start gap-2.5 text-xs text-indigo-300">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white">Class & Section Allocation: </span>
                  Per institutional academic governance, your Class and Section will be directly allocated by the faculty upon verification.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    value={studentForm.password}
                    onChange={e => setStudentForm({ ...studentForm, password: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    value={studentForm.confirmPassword}
                    onChange={e => setStudentForm({ ...studentForm, confirmPassword: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-sm shadow-lg shadow-cyan-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {isSubmitting ? 'Submitting Request...' : 'Submit Student Registration'}
              </button>
            </form>
          )}

          {/* 3. Teacher Registration Form */}
          {activeTab === 'teacher' && (
            <form onSubmit={handleTeacherSubmit} className="space-y-4">
              <div className="border-b border-slate-800 pb-3 mb-4">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  Teacher Registration (Subject to Principal Approval)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">School Code *</label>
                  <input
                    type="text"
                    required
                    value={teacherForm.schoolCode}
                    onChange={e => setTeacherForm({ ...teacherForm, schoolCode: e.target.value.toUpperCase() })}
                    placeholder="e.g. DPMS2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Employee ID *</label>
                  <input
                    type="text"
                    required
                    value={teacherForm.employeeId}
                    onChange={e => setTeacherForm({ ...teacherForm, employeeId: e.target.value })}
                    placeholder="e.g. EMP-TCH-410"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Teacher Full Name *</label>
                  <input
                    type="text"
                    required
                    value={teacherForm.fullName}
                    onChange={e => setTeacherForm({ ...teacherForm, fullName: e.target.value })}
                    placeholder="e.g. Mr. Vikram Rao"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Official Email *</label>
                  <input
                    type="email"
                    required
                    value={teacherForm.email}
                    onChange={e => setTeacherForm({ ...teacherForm, email: e.target.value })}
                    placeholder="vikram.rao@gmail.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Department</label>
                  <input
                    type="text"
                    value={teacherForm.department}
                    onChange={e => setTeacherForm({ ...teacherForm, department: e.target.value })}
                    placeholder="Physics & Science"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Qualification</label>
                  <input
                    type="text"
                    value={teacherForm.qualification}
                    onChange={e => setTeacherForm({ ...teacherForm, qualification: e.target.value })}
                    placeholder="M.Sc., B.Ed."
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    value={teacherForm.password}
                    onChange={e => setTeacherForm({ ...teacherForm, password: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    value={teacherForm.confirmPassword}
                    onChange={e => setTeacherForm({ ...teacherForm, confirmPassword: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {isSubmitting ? 'Submitting Request...' : 'Submit Teacher Registration'}
              </button>
            </form>
          )}

          {/* 4. Parent Registration Form */}
          {activeTab === 'parent' && (
            <form onSubmit={handleParentSubmit} className="space-y-4">
              <div className="border-b border-slate-800 pb-3 mb-4">
                <h2 className="text-sm font-bold text-white flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  Parent Registration (Linked via Student Admission Number)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">School Code *</label>
                  <input
                    type="text"
                    required
                    value={parentForm.schoolCode}
                    onChange={e => setParentForm({ ...parentForm, schoolCode: e.target.value.toUpperCase() })}
                    placeholder="e.g. DPMS2026"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Child's Admission Number *</label>
                  <input
                    type="text"
                    required
                    value={parentForm.studentAdmissionNo}
                    onChange={e => setParentForm({ ...parentForm, studentAdmissionNo: e.target.value })}
                    placeholder="e.g. STU-2026-102"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Parent Full Name *</label>
                  <input
                    type="text"
                    required
                    value={parentForm.fullName}
                    onChange={e => setParentForm({ ...parentForm, fullName: e.target.value })}
                    placeholder="e.g. Mr. Rajesh Sharma"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={parentForm.email}
                    onChange={e => setParentForm({ ...parentForm, email: e.target.value })}
                    placeholder="rajesh.sharma@gmail.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Password *</label>
                  <input
                    type="password"
                    required
                    value={parentForm.password}
                    onChange={e => setParentForm({ ...parentForm, password: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    required
                    value={parentForm.confirmPassword}
                    onChange={e => setParentForm({ ...parentForm, confirmPassword: e.target.value })}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-semibold text-sm shadow-lg shadow-amber-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {isSubmitting ? 'Linking Account...' : 'Register Parent Account'}
              </button>
            </form>
          )}
        </div>

        {/* Bottom Login Link */}
        <div className="mt-6 text-center">
          <p className="text-xs text-slate-400">
            Already have an approved account?{' '}
            <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">
              Sign in to Portal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
