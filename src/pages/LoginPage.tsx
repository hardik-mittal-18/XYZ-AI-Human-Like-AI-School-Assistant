// Production Login Page for XYZ AI School ERP
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bot, Mail, Lock, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pendingNotice, setPendingNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const demoLogins = [
    { role: 'Principal', email: 'principal@bharatacademix.edu' },
    { role: 'Teacher', email: 'teacher0001@bharatacademix.edu' },
    { role: 'Student', email: 'student000001@school.local' },
    { role: 'Parent', email: 'parent000001@school.local' },
  ];

  const useDemoLogin = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('School@2026');
    setError(null);
    setPendingNotice(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both email and password.');
      return;
    }

    setError(null);
    setPendingNotice(null);
    setIsSubmitting(true);

    const res = await login(email.trim(), password);
    if (res.success) {
      navigate('/dashboard');
    } else {
      if (res.status === 'PENDING') {
        setPendingNotice(res.error || 'Your registration is currently pending Principal approval.');
      } else {
        setError(res.error || 'Invalid credentials or no registered user found with this email.');
      }
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 py-12 relative">
      <div className="w-full max-w-md">
        {/* Top Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[2px] shadow-xl shadow-indigo-500/20 mb-4">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Bot className="w-7 h-7 text-cyan-400" />
            </div>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
            XYZ AI Authentication
          </h1>
          <p className="text-xs text-slate-400 mt-1.5">
            Role-Based Access Control • Verified JWT Session
          </p>
        </div>

        {/* Login Card */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl backdrop-blur-xl">
          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {pendingNotice && (
            <div className="mb-5 p-3.5 rounded-xl bg-amber-950/70 border border-amber-500/40 text-amber-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
              <div>
                <p className="font-semibold text-amber-200">Registration Pending Approval</p>
                <p className="mt-0.5 text-amber-300/90">{pendingNotice}</p>
                <p className="mt-1 text-[11px] text-slate-400">Please contact your School Principal to approve your access.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@school.edu"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">Password</label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password-input"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              id="login-submit-button"
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-50 mt-2 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Authenticating...
                </span>
              ) : (
                <>
                  <span>Sign In to School Portal</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <p className="text-xs font-semibold text-slate-200">Judge Demo Logins</p>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">Password for all accounts: <span className="text-slate-300">School@2026</span></p>
            <div className="grid grid-cols-2 gap-2">
              {demoLogins.map((demo) => (
                <button
                  key={demo.role}
                  type="button"
                  onClick={() => useDemoLogin(demo.email)}
                  className="text-left rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 hover:border-cyan-500/60 hover:bg-slate-800 transition-colors"
                >
                  <span className="block text-[11px] font-semibold text-cyan-300">{demo.role}</span>
                  <span className="block text-[10px] text-slate-400 truncate mt-0.5">{demo.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Switch to Register */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-xs text-slate-400">
            Don't have an account yet?{' '}
            <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors">
              Register New School or Join Institution
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
