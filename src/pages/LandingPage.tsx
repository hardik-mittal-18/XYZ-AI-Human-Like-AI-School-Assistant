// 3D Enterprise Landing Page for XYZ AI — Human-Like AI School Assistant
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bot,
  Sparkles,
  ShieldCheck,
  Globe,
  ArrowRight,
  Play,
  Volume2,
  Mic,
  CalendarCheck2,
  PhoneCall,
  Lock,
  Layers,
  GraduationCap,
  Users,
  Briefcase,
  BarChart4,
  CheckCircle2,
  Zap,
  Terminal
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INDIAN_LANGUAGES, UserRole } from '../types';
import { ThreeBackground } from '../components/ThreeBackground';
import { TiltCard3D } from '../components/TiltCard3D';

export const LandingPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'student' | 'parent' | 'teacher' | 'principal'>('student');
  const [isSimulatingVoice, setIsSimulatingVoice] = useState(false);

  const handlePortalLaunch = (role: UserRole) => {
    if (user && user.role === role) {
      navigate(`/${role}`);
    } else if (user) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const useCaseDetails = {
    student: {
      title: 'Student Academic Companion',
      persona: 'Encouraging, supportive & focused on student success',
      prompt: '"What is my attendance percentage and next class?"',
      aiReply: '"Hardik, your attendance is currently 92.3% (120/130 days). Your next class is Mathematics in Room 204 with Mrs. Sharma."',
      stats: '92.3% Avg Attendance • Class 10-A',
      icon: GraduationCap,
      color: 'emerald',
      action: 'Check Homework & Schedule'
    },
    parent: {
      title: 'Parent Support Assistant',
      persona: 'Caring, patient, transparent & proactive',
      prompt: '"How much attendance does my child Rahul have?"',
      aiReply: '"Rahul currently has 91.2% attendance. He was absent on Aug 14 due to medical leave. Would you like me to request a call with Mrs. Sharma?"',
      stats: 'Linked Child: Rahul Sharma (10-A)',
      icon: Users,
      color: 'amber',
      action: '1-Click Teacher Consultation'
    },
    teacher: {
      title: 'Teacher Productivity Copilot',
      persona: 'Efficient, precise, action-driven with 2-step safeguards',
      prompt: '"Mark Rahul Sharma absent for today."',
      aiReply: '"Rahul is currently marked Present. I have generated a confirmation card. Would you like to confirm marking him Absent for today?"',
      stats: 'Class 10-A Mentor • 35 Students',
      icon: Briefcase,
      color: 'blue',
      action: 'Live Class Attendance Register'
    },
    principal: {
      title: 'Executive School Intelligence',
      persona: 'Data-oriented, strategic, school-wide governance',
      prompt: '"What is the overall school attendance today?"',
      aiReply: '"The school-wide attendance today across all 1,250 students is 89.4% (1,118 present, 95 absent, 37 late). Class 11-Science leads at 94.2%."',
      stats: '1,250 Enrolled • 55 Faculty',
      icon: BarChart4,
      color: 'purple',
      action: 'Institutional Audit Reports'
    }
  };

  const currentCase = useCaseDetails[activeTab];

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden selection:bg-indigo-500/30">
      {/* 1. Interactive 3D WebGL Canvas Layer */}
      <ThreeBackground />

      {/* Subtle 3D Depth Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1b4b15_1px,transparent_1px),linear-gradient(to_bottom,#1e1b4b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-24 space-y-24">
        {/* HERO SECTION */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          {/* Institutional Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 shadow-lg shadow-indigo-500/10 backdrop-blur-xl text-xs font-semibold text-indigo-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Bharat Academix AI Competition 2026 — Official Applied AI Solution</span>
          </div>

          {/* Main 3D Display Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-['Outfit'] text-white">
            Human-Like AI School Assistant{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              in 3D & Real Voice
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            A standalone Applied AI ecosystem seamlessly bridging <strong>Students</strong>, <strong>Parents</strong>, <strong>Teachers</strong>, and <strong>School Management</strong> through Chat, Voice, and 3D Avatar intelligence.
          </p>

          {/* Hero Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/chat"
              id="hero-start-chat-btn"
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 text-white font-bold text-sm flex items-center gap-2.5 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Bot className="w-5 h-5 text-cyan-200" />
              <span>Launch 3D AI Assistant</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/security"
              id="hero-security-btn"
              className="px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700/80 text-slate-200 font-semibold text-sm flex items-center gap-2 backdrop-blur-xl hover:border-slate-600 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Security & RBAC Suite</span>
            </Link>
          </div>
        </div>

        {/* 3D INTERACTIVE HOLOGRAM PREVIEW CARD */}
        <TiltCard3D
          className="max-w-5xl mx-auto bg-slate-900/85 border border-indigo-500/30 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl shadow-indigo-950/50"
          maxTilt={8}
          glowColor="rgba(56, 189, 248, 0.2)"
        >
          {/* Card Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600 to-cyan-400 p-[2px] shadow-md">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <Bot className="w-6 h-6 text-cyan-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-white font-['Outfit']">XYZ AI Real-Time Agent</h2>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold border border-emerald-500/30">
                    Live WebGL & Web Speech
                  </span>
                </div>
                <p className="text-xs text-slate-400">Delhi Public Model School • Session 2026-2027</p>
              </div>
            </div>

            {/* Persona Switcher Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-slate-800 overflow-x-auto">
              {(['student', 'parent', 'teacher', 'principal'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                    activeTab === tab
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Simulation View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: 3D Hologram Assistant Box */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-gradient-to-b from-indigo-950/40 via-slate-900 to-slate-950 border border-indigo-500/20 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500 via-cyan-400 to-purple-500 p-[3px] shadow-xl shadow-cyan-500/20 animate-pulse">
                  <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center overflow-hidden">
                    <Bot className="w-12 h-12 text-cyan-300" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full bg-indigo-600 text-[10px] font-bold text-white border border-indigo-400">
                  3D AI
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm text-white">{currentCase.title}</h3>
                <p className="text-[11px] text-slate-400 mt-0.5">{currentCase.stats}</p>
              </div>

              {/* Live Audio Visualizer Simulator */}
              <div className="w-full pt-2">
                <div className="flex items-center justify-center gap-1 h-8">
                  {[40, 75, 100, 60, 90, 45, 80, 100, 50, 70].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className="w-1 bg-gradient-to-t from-indigo-500 to-cyan-400 rounded-full animate-bounce [animation-duration:0.8s]"
                    />
                  ))}
                </div>
                <div className="text-[10px] text-cyan-300 font-mono mt-2 flex items-center justify-center gap-1.5">
                  <Mic className="w-3 h-3 text-cyan-400" />
                  <span>Speech-to-Text & TTS Synchronized</span>
                </div>
              </div>
            </div>

            {/* Right: Live Conversational Simulation */}
            <div className="lg:col-span-8 space-y-3.5">
              {/* User Prompt */}
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-indigo-600/15 border border-indigo-500/30 text-xs">
                <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 font-bold">
                  U
                </div>
                <div>
                  <div className="text-[11px] font-bold text-indigo-300 capitalize">{activeTab} Query</div>
                  <div className="text-white font-medium mt-0.5 text-sm">{currentCase.prompt}</div>
                </div>
              </div>

              {/* AI Natural Response */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs shadow-inner">
                <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-cyan-300">XYZ AI Response</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      Mock API Verified
                    </span>
                  </div>
                  <p className="text-slate-200 leading-relaxed text-sm">{currentCase.aiReply}</p>
                </div>
              </div>

              {/* Direct 1-Click Launch Button for this Persona */}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => handlePortalLaunch(activeTab)}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
                >
                  <span>Launch {activeTab.toUpperCase()} Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </TiltCard3D>

        {/* 5-PORTAL ECOSYSTEM ARCHITECTURE GRID (Repository Structure Mapping) */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-['Outfit']">
              Complete School ERP Ecosystem
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Architected as a multi-repository ecosystem with dedicated portals for each school stakeholder.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 01. Student Repository */}
            <TiltCard3D className="p-6 bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 backdrop-blur-xl flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-emerald-400">01. STUDENT PORTAL</div>
                <h3 className="text-lg font-bold text-white mt-1">student-portal</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Personal attendance tracking (92.3%), class timetables, homework assistance, and academic motivation.
                </p>
              </div>
              <button
                onClick={() => handlePortalLaunch('student')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Enter Student Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </TiltCard3D>

            {/* 02. Parent Repository */}
            <TiltCard3D className="p-6 bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 backdrop-blur-xl flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-amber-400">02. PARENT PORTAL</div>
                <h3 className="text-lg font-bold text-white mt-1">parent-portal</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Transparent child attendance monitoring (91.2%), absence reasons, and 1-click teacher meeting escalations.
                </p>
              </div>
              <button
                onClick={() => handlePortalLaunch('parent')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-600 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Enter Parent Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </TiltCard3D>

            {/* 03. Management Repository */}
            <TiltCard3D className="p-6 bg-slate-900/80 border border-slate-800 hover:border-purple-500/40 backdrop-blur-xl flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <BarChart4 className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-purple-400">03. MANAGEMENT PORTAL</div>
                <h3 className="text-lg font-bold text-white mt-1">management-portal</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Strategic school-wide KPI analytics across 1,250 students, class distributions, and compliance audit logs.
                </p>
              </div>
              <button
                onClick={() => handlePortalLaunch('principal')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-purple-600 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Enter Principal Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </TiltCard3D>

            {/* 04. Staff Repository */}
            <TiltCard3D className="p-6 bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 backdrop-blur-xl flex flex-col justify-between group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-blue-400">04. STAFF / TEACHER PORTAL</div>
                <h3 className="text-lg font-bold text-white mt-1">staff-portal/Teacher</h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Live Class 10-A attendance register, voice-driven attendance marking, and parent communication tracking.
                </p>
              </div>
              <button
                onClick={() => handlePortalLaunch('teacher')}
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>Enter Teacher Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </TiltCard3D>

            {/* 05. XYZ AI Repository */}
            <TiltCard3D className="p-6 bg-slate-900/80 border border-indigo-500/40 backdrop-blur-xl flex flex-col justify-between group md:col-span-2 lg:col-span-2 shadow-lg shadow-indigo-500/10">
              <div>
                <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-cyan-300 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="text-xs font-mono font-bold text-cyan-400">05. XYZ AI CORE REPOSITORY</div>
                <h3 className="text-lg font-bold text-white mt-1">xyz-ai</h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Unified conversational agent combining 3D WebGL Avatar, Web Speech API (STT & TTS), 11 Indian Languages, Action Confirmation cards, and Human Escalation dispatching.
                </p>
              </div>
              <Link
                to="/chat"
                className="mt-6 w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <Bot className="w-4 h-4 text-cyan-300" />
                <span>Launch Interactive AI Chat & Voice Assistant</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </TiltCard3D>
          </div>
        </div>

        {/* 11 INDIAN LANGUAGES SHOWCASE */}
        <div className="p-8 rounded-3xl bg-slate-900/70 border border-slate-800 backdrop-blur-xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold">
            <Globe className="w-3.5 h-3.5" />
            <span>Multilingual Pan-India Intelligence</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
            Fluently Speaks 11 Indian Languages
          </h2>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Interact naturally with students and parents in their native mother tongue with automatic speech recognition and audio synthesis.
          </p>

          <div className="flex flex-wrap justify-center gap-2.5 max-w-4xl mx-auto pt-2">
            {INDIAN_LANGUAGES.map((lang) => (
              <div
                key={lang.code}
                className="px-3.5 py-2 rounded-xl bg-slate-800/80 border border-slate-700 hover:border-cyan-500/50 text-xs font-semibold flex items-center gap-2 transition-colors"
              >
                <span className="text-white">{lang.name}</span>
                <span className="text-[11px] text-cyan-400 font-normal">({lang.native})</span>
              </div>
            ))}
          </div>
        </div>

        {/* SECURITY & RBAC 3D SHIELD SECTION */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900 border border-emerald-500/30 backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Multi-Tier Security & Safety</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-['Outfit']">
              Authoritative Backend RBAC & Privacy Isolation
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              XYZ AI implements application-layer authorization checks on all tools. Protects against prompt injection, fake role claims, cross-student privacy leakage, and unauthorized database mutations.
            </p>
          </div>

          <Link
            to="/security"
            className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shrink-0 shadow-lg shadow-emerald-600/30 transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>Run Automated Security Tests</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
