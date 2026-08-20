// Sidebar Navigation for XYZ AI School Assistant
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Bot,
  CalendarCheck2,
  GraduationCap,
  PhoneCall,
  BarChart3,
  ShieldCheck,
  User,
  Settings,
  LogOut,
  Sparkles
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Sidebar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const getDashboardPath = () => {
    switch (user.role) {
      case 'student':
        return '/student';
      case 'parent':
        return '/parent';
      case 'teacher':
        return '/teacher';
      case 'principal':
        return '/principal';
      default:
        return '/dashboard';
    }
  };

  const navItems = [
    {
      to: getDashboardPath(),
      label: 'Dashboard',
      icon: LayoutDashboard,
      roles: ['student', 'parent', 'teacher', 'principal']
    },
    {
      to: '/chat',
      label: 'AI Assistant',
      icon: Bot,
      roles: ['student', 'parent', 'teacher', 'principal'],
      badge: 'Live AI'
    },
    {
      to: '/attendance',
      label: 'Attendance',
      icon: CalendarCheck2,
      roles: ['student', 'parent', 'teacher', 'principal']
    },
    {
      to: '/requests',
      label: 'Support Tickets',
      icon: PhoneCall,
      roles: ['student', 'parent', 'teacher', 'principal']
    },
    {
      to: '/analytics',
      label: 'School Analytics',
      icon: BarChart3,
      roles: ['principal', 'teacher'],
      badge: 'Admin'
    },
    {
      to: '/security',
      label: 'Security Center',
      icon: ShieldCheck,
      roles: ['student', 'parent', 'teacher', 'principal'],
      badge: 'Demo'
    }
  ];

  const bottomItems = [
    {
      to: '/profile',
      label: 'Profile',
      icon: User
    },
    {
      to: '/settings',
      label: 'Settings',
      icon: Settings
    }
  ];

  return (
    <aside className="w-64 border-r border-slate-800 bg-slate-900/95 flex flex-col justify-between shrink-0 hidden md:flex h-[calc(100vh-4rem)] sticky top-16 select-none">
      {/* Navigation Links */}
      <div className="p-3.5 space-y-1">
        {/* User Role Card */}
        <div className="mb-3 px-3 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center gap-3">
          <img
            src={'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
            alt={user.name}
            className="w-9 h-9 rounded-full object-cover border border-slate-600"
            referrerPolicy="no-referrer"
          />
          <div className="overflow-hidden">
            <div className="text-xs font-bold text-slate-100 truncate">{user.name}</div>
            <div className="text-[10px] capitalize font-medium text-slate-400">
              Role: <span className="text-indigo-400 font-semibold">{user.role}</span>
            </div>
          </div>
        </div>

        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
          Menu
        </div>

        {navItems
          .filter(item => item.roles.includes(user.role))
          .map(item => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`
                }
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-slate-400 group-hover:text-indigo-400" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
      </div>

      {/* Bottom Footer Section */}
      <div className="p-3.5 border-t border-slate-800 space-y-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
          Account
        </div>

        {bottomItems.map(item => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`
              }
            >
              <Icon className="w-4 h-4 text-slate-400" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}

        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-950/40 transition-colors mt-2"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};
