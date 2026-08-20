// XYZ AI Professional 2D Animated Avatar Component
import React from 'react';
import { motion } from 'motion/react';
import { Bot, Mic, Sparkles, Volume2, ShieldCheck } from 'lucide-react';

export type AvatarState = 'idle' | 'listening' | 'thinking' | 'speaking';

interface AiAvatarProps {
  state?: AvatarState;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showBadge?: boolean;
  className?: string;
}

export const AiAvatar: React.FC<AiAvatarProps> = ({
  state = 'idle',
  size = 'md',
  showBadge = true,
  className = ''
}) => {
  const sizeMap = {
    sm: { container: 'w-10 h-10', icon: 'w-5 h-5', ring: 'p-1', badge: 'text-[9px] px-1.5' },
    md: { container: 'w-16 h-16', icon: 'w-8 h-8', ring: 'p-1.5', badge: 'text-xs px-2 py-0.5' },
    lg: { container: 'w-24 h-24', icon: 'w-12 h-12', ring: 'p-2', badge: 'text-xs px-2.5 py-0.5' },
    xl: { container: 'w-32 h-32', icon: 'w-16 h-16', ring: 'p-3', badge: 'text-sm px-3 py-1' }
  };

  const currentSize = sizeMap[size];

  // State styling configs
  const stateConfig = {
    idle: {
      gradient: 'from-cyan-500 via-indigo-500 to-purple-600',
      glow: 'shadow-[0_0_20px_rgba(99,102,241,0.35)]',
      border: 'border-indigo-500/30',
      label: 'XYZ AI Active',
      icon: Bot,
      color: 'text-indigo-300'
    },
    listening: {
      gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
      glow: 'shadow-[0_0_30px_rgba(16,185,129,0.55)]',
      border: 'border-emerald-400/50',
      label: 'Listening...',
      icon: Mic,
      color: 'text-emerald-300'
    },
    thinking: {
      gradient: 'from-amber-400 via-violet-500 to-indigo-600',
      glow: 'shadow-[0_0_30px_rgba(168,85,247,0.55)]',
      border: 'border-purple-400/50',
      label: 'Processing intent...',
      icon: Sparkles,
      color: 'text-purple-300'
    },
    speaking: {
      gradient: 'from-blue-500 via-cyan-400 to-teal-400',
      glow: 'shadow-[0_0_35px_rgba(6,182,212,0.6)]',
      border: 'border-cyan-400/60',
      label: 'Speaking...',
      icon: Volume2,
      color: 'text-cyan-300'
    }
  };

  const cfg = stateConfig[state];
  const IconComponent = cfg.icon;

  return (
    <div className={`flex flex-col items-center justify-center relative ${className}`}>
      {/* Outer Glow Halo */}
      <div className="relative flex items-center justify-center">
        {/* Animated Wave Rings for Listening / Speaking */}
        {(state === 'listening' || state === 'speaking') && (
          <>
            <motion.div
              animate={{ scale: [1, 1.4, 1.8], opacity: [0.6, 0.3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
              className={`absolute inset-0 rounded-full bg-gradient-to-r ${cfg.gradient} blur-sm pointer-events-none`}
            />
            <motion.div
              animate={{ scale: [1, 1.25, 1.5], opacity: [0.8, 0.4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: 0.5, ease: 'easeOut' }}
              className={`absolute inset-0 rounded-full bg-gradient-to-r ${cfg.gradient} blur-sm pointer-events-none`}
            />
          </>
        )}

        {/* Orbiting particles when thinking */}
        {state === 'thinking' && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-2 rounded-full border border-dashed border-purple-400/60 pointer-events-none"
          />
        )}

        {/* Core Avatar Container */}
        <motion.div
          animate={
            state === 'idle'
              ? { y: [0, -3, 0] }
              : state === 'speaking'
              ? { scale: [1, 1.05, 0.98, 1.03, 1] }
              : { scale: [1, 1.03, 1] }
          }
          transition={{
            duration: state === 'idle' ? 3 : 1.2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className={`${currentSize.container} ${currentSize.ring} rounded-full bg-gradient-to-tr ${cfg.gradient} ${cfg.glow} p-[2px] transition-all duration-300 relative`}
        >
          <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden relative backdrop-blur-md">
            {/* Ambient Background Shimmer */}
            <div className="absolute inset-0 bg-radial from-indigo-500/20 via-transparent to-transparent" />

            {/* Dynamic Sound Wave Bars inside Avatar (for Speaking) */}
            {state === 'speaking' ? (
              <div className="flex items-center gap-1">
                {[0.4, 0.8, 1.2, 0.6, 0.9].map((delay, idx) => (
                  <motion.div
                    key={idx}
                    animate={{ height: ['4px', '22px', '6px'] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      delay: delay * 0.2
                    }}
                    className="w-1 bg-cyan-400 rounded-full"
                  />
                ))}
              </div>
            ) : state === 'listening' ? (
              <motion.div
                animate={{ scale: [0.9, 1.2, 0.9] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="flex items-center justify-center"
              >
                <Mic className={`${currentSize.icon} text-emerald-400 animate-pulse`} />
              </motion.div>
            ) : (
              <IconComponent className={`${currentSize.icon} ${cfg.color} transition-all duration-200`} />
            )}
          </div>
        </motion.div>
      </div>

      {/* State Label Pill */}
      {showBadge && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-2 inline-flex items-center gap-1.5 rounded-full border ${cfg.border} bg-slate-900/90 text-slate-300 font-medium ${currentSize.badge} shadow-sm backdrop-blur-sm`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${state === 'listening' ? 'bg-emerald-400 animate-ping' : state === 'speaking' ? 'bg-cyan-400 animate-pulse' : 'bg-indigo-400'}`} />
          {cfg.label}
        </motion.div>
      )}
    </div>
  );
};
