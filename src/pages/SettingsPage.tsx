// App Settings & Audio Voice Preferences
import React, { useState } from 'react';
import { Settings, Volume2, Mic, Bell, Moon, ShieldCheck, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const SettingsPage: React.FC = () => {
  const { user } = useAuth();
  const [speechRate, setSpeechRate] = useState(1.0);
  const [speechPitch, setSpeechPitch] = useState(1.0);
  const [autoPlayAudio, setAutoPlayAudio] = useState(true);
  const [enableSoundEffects, setEnableSoundEffects] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white font-['Outfit'] flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-indigo-400" />
          <span>System & Assistant Settings</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Voice synthesis speed, speech recognition toggles, and notification preferences
        </p>
      </div>

      {/* Voice Assistant Engine Settings */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <Volume2 className="w-4 h-4 text-cyan-400" />
          <span>Voice Synthesis & TTS Controls</span>
        </h2>

        {/* Speech Rate Slider */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="font-semibold text-slate-300">Speech Rate (Speed)</span>
            <span className="font-mono text-cyan-400">{speechRate}x</span>
          </div>
          <input
            type="range"
            min="0.75"
            max="1.5"
            step="0.05"
            value={speechRate}
            onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
          <div className="flex justify-between text-[10px] text-slate-500">
            <span>Slower (0.75x)</span>
            <span>Normal (1.0x)</span>
            <span>Faster (1.5x)</span>
          </div>
        </div>

        {/* Auto Play Audio Toggle */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <div className="text-xs font-semibold text-slate-200">Auto-Speak AI Responses</div>
            <div className="text-[11px] text-slate-400">Automatically read aloud assistant replies via Web Speech TTS</div>
          </div>
          <input
            type="checkbox"
            checked={autoPlayAudio}
            onChange={(e) => setAutoPlayAudio(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
          />
        </div>

        {/* Sound Effects */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <div className="text-xs font-semibold text-slate-200">Action Confetti & Confirmation Feedback</div>
            <div className="text-[11px] text-slate-400">Visual celebrations upon tool confirmation</div>
          </div>
          <input
            type="checkbox"
            checked={enableSoundEffects}
            onChange={(e) => setEnableSoundEffects(e.target.checked)}
            className="w-4 h-4 rounded bg-slate-800 border-slate-700 text-indigo-600 focus:ring-indigo-500"
          />
        </div>

        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" />
                <span>Settings Saved</span>
              </>
            ) : (
              <span>Save Preferences</span>
            )}
          </button>
        </div>
      </div>

      {/* Database State & Zero Reset */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <ShieldCheck className="w-4 h-4 text-rose-400" />
          <span>Database State & Zero Reset Management</span>
        </h2>
        <p className="text-xs text-slate-400">
          Reset all transaction values, student attendance logs, examination grades, answer scripts, teacher remarks, and support queues to zero.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={async () => {
              if (confirm('Are you sure you want to reset all metrics, attendance, scores, and requests to ZERO?')) {
                await import('../services/api').then(m => m.apiService.resetAllValuesToZero());
                alert('All values have been successfully reset to ZERO.');
                window.location.reload();
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-md cursor-pointer"
          >
            <span>Reset All Values to Zero</span>
          </button>

          <button
            onClick={async () => {
              if (confirm('Are you sure you want to remove ALL registered emails, accounts, and schools?')) {
                await import('../services/api').then(m => m.apiService.clearAllRegisteredEmails());
                alert('All registered emails and user profiles have been wiped.');
                window.location.href = '/login';
              }
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/30 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer"
          >
            <span>Clear All Registered Emails & Users</span>
          </button>
        </div>
      </div>
    </div>
  );
};
