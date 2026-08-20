// Top Navigation Bar for XYZ AI School Assistant — Production Auth & Multi-Language Engine
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bot, Globe, ShieldCheck, User, LogOut, ChevronDown, Building, Settings, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INDIAN_LANGUAGES, UserRole } from '../types';

export const Navbar: React.FC = () => {
  const { user, logout, language, setLanguage, currentLangMeta } = useAuth();
  const navigate = useNavigate();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  const roleColors: Record<UserRole, { bg: string; text: string; border: string }> = {
    student: { bg: 'bg-cyan-500/15', text: 'text-cyan-300', border: 'border-cyan-500/30' },
    parent: { bg: 'bg-amber-500/15', text: 'text-amber-300', border: 'border-amber-500/30' },
    teacher: { bg: 'bg-emerald-500/15', text: 'text-emerald-300', border: 'border-emerald-500/30' },
    principal: { bg: 'bg-indigo-500/15', text: 'text-indigo-300', border: 'border-indigo-500/30' }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/90 backdrop-blur-md sticky top-0 z-40 px-4 lg:px-6 flex items-center justify-between">
      {/* Brand & Subtitle */}
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[2px] shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent font-['Outfit']">
                XYZ AI
              </span>
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                PRO 2026
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Human-Like AI School Assistant</p>
          </div>
        </Link>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2.5">
        {/* User Role Badge (if logged in) */}
        {user && (
          <Link
            to="/dashboard"
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-bold uppercase transition-all ${
              roleColors[user.role]?.bg || 'bg-slate-800'
            } ${roleColors[user.role]?.text || 'text-slate-200'} ${roleColors[user.role]?.border || 'border-slate-700'}`}
          >
            <span>{user.role}</span>
          </Link>
        )}

        {/* 11 Indian Languages Selector */}
        <div className="relative">
          <button
            id="lang-selector-btn"
            onClick={() => setShowLangDropdown(!showLangDropdown)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Select Language (11 Indian Languages)"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-medium hidden md:inline">{currentLangMeta.name}</span>
            <span className="font-semibold text-slate-400 text-[11px]">({currentLangMeta.native})</span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {showLangDropdown && (
            <div className="absolute right-0 mt-2 w-48 max-h-72 overflow-y-auto rounded-xl bg-slate-800 border border-slate-700 shadow-2xl py-1 z-50 animate-fadeIn divide-y divide-slate-700/50">
              <div className="px-3 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Select AI Language
              </div>
              <div className="py-1">
                {INDIAN_LANGUAGES.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLangDropdown(false);
                    }}
                    className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-slate-700/60 transition-colors ${
                      language === lang.code ? 'text-cyan-400 font-bold bg-cyan-500/10' : 'text-slate-300'
                    }`}
                  >
                    <span>{lang.name}</span>
                    <span className="text-[11px] text-slate-400">{lang.native}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Security Shield Link */}
        <Link
          to="/security"
          id="nav-security-center-btn"
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/20 transition-colors"
          title="Security Center & Live RBAC Verification"
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden lg:inline">Security Shield</span>
        </Link>

        {/* User Dropdown or Login */}
        {user ? (
          <div className="relative">
            <button
              id="user-profile-menu-btn"
              onClick={() => setShowUserDropdown(!showUserDropdown)}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer"
            >
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white text-xs font-bold uppercase">
                {user.name ? user.name.charAt(0) : 'U'}
              </div>
              <div className="text-left hidden md:block">
                <div className="text-xs font-bold text-slate-200 leading-none">{user.name}</div>
                <div className="text-[10px] text-slate-400 capitalize mt-0.5">{user.role}</div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showUserDropdown && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl bg-slate-800 border border-slate-700 shadow-2xl py-1 z-50 animate-fadeIn">
                <div className="px-3.5 py-2 border-b border-slate-700">
                  <div className="font-semibold text-xs text-white">{user.name}</div>
                  <div className="text-[11px] text-slate-400 truncate">{user.email}</div>
                  {user.schoolName && (
                    <div className="text-[10px] text-indigo-300 truncate mt-0.5">{user.schoolName}</div>
                  )}
                </div>

                <div className="py-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setShowUserDropdown(false)}
                    className="w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-700/60 text-slate-300 hover:text-white transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4 text-indigo-400" />
                    <span>Portal Dashboard</span>
                  </Link>

                  <Link
                    to="/profile"
                    onClick={() => setShowUserDropdown(false)}
                    className="w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-700/60 text-slate-300 hover:text-white transition-colors"
                  >
                    <User className="w-4 h-4 text-cyan-400" />
                    <span>My Profile</span>
                  </Link>

                  <Link
                    to="/settings"
                    onClick={() => setShowUserDropdown(false)}
                    className="w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-700/60 text-slate-300 hover:text-white transition-colors"
                  >
                    <Settings className="w-4 h-4 text-slate-400" />
                    <span>Settings & State</span>
                  </Link>

                  <Link
                    to="/security"
                    onClick={() => setShowUserDropdown(false)}
                    className="w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 hover:bg-slate-700/60 text-slate-300 hover:text-white transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Security Center</span>
                  </Link>
                </div>

                <div className="border-t border-slate-700 pt-1">
                  <button
                    onClick={handleLogout}
                    className="w-full px-3.5 py-2 text-left text-xs flex items-center gap-2 text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/20 transition-all"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="hidden sm:inline-block px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
