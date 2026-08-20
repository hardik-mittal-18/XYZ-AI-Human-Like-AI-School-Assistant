// User Profile & Preferences Page
import React, { useState } from 'react';
import { User, Mail, Globe, ShieldCheck, Check, Phone, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INDIAN_LANGUAGES } from '../types';

export const ProfilePage: React.FC = () => {
  const { user, language, updateLanguagePreference } = useAuth();
  const [savedFeedback, setSavedFeedback] = useState(false);

  if (!user) return null;

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-['Outfit'] flex items-center gap-2.5">
          <User className="w-6 h-6 text-indigo-400" />
          <span>User Profile & Identification</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Role metadata, linked academic identifiers, and AI conversational settings
        </p>
      </div>

      {/* Profile Card */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-slate-800 pb-6">
          <img
            src={user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
            alt={user.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-indigo-500/40"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-bold text-white">{user.name}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-bold text-xs capitalize border border-indigo-500/30">
                {user.role}
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-1">{user.email}</div>
            <div className="mt-2 text-xs font-mono font-bold text-slate-300">
              Identity Identifier: <span className="text-cyan-400">{user.identifierId}</span>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
            <span className="text-slate-400 font-semibold">Authorized Role</span>
            <div className="text-slate-200 font-bold capitalize text-sm">{user.role}</div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
            <span className="text-slate-400 font-semibold">Assigned Class / Department</span>
            <div className="text-slate-200 font-bold text-sm">
              {user.classSection ? `Class ${user.classSection}` : user.department || 'General Administration'}
            </div>
          </div>

          {user.linkedStudentId && (
            <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
              <span className="text-slate-400 font-semibold">Linked Child / Student ID</span>
              <div className="text-emerald-400 font-mono font-bold text-sm">{user.linkedStudentId} (Rahul Sharma)</div>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 space-y-1">
            <span className="text-slate-400 font-semibold">Security Clearance</span>
            <div className="text-emerald-300 font-bold text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>RBAC Token Active</span>
            </div>
          </div>
        </div>

        {/* AI Language Selection */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white flex items-center gap-2">
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>Preferred AI Assistant Language</span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                The AI model will automatically converse and generate responses in this language.
              </p>
            </div>
            {savedFeedback && (
              <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                Language Saved
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {INDIAN_LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  updateLanguagePreference(lang.code);
                  setSavedFeedback(true);
                  setTimeout(() => setSavedFeedback(false), 2500);
                }}
                className={`p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                  language === lang.code
                    ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-sm'
                    : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:text-white'
                }`}
              >
                <span>{lang.name}</span>
                <span className="text-[11px] text-slate-400">{lang.native}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
