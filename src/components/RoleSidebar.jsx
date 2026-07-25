import React, { useState, useEffect } from 'react';
import { 
  Activity, Bot, Mic, BookOpen, History, MapPin, BarChart2, CheckSquare, AlertTriangle,
  Heart, TrendingUp, Bell, FileText, Users, Shield, Cpu, Calendar, Clock,
  Lock, Settings, Server, Database, Key, Sparkles, UserCheck, Layers, FileSpreadsheet, Mail
} from 'lucide-react';
import { AegisStorage } from '../lib/storage';

export default function RoleSidebar({ activeRole, activeTab, onSelectTab, onTriggerEmergency }) {
  const [unreadEncouragements, setUnreadEncouragements] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      setUnreadEncouragements(AegisStorage.getUnreadEncouragementCount());
    };
    updateCount();
    const unsubscribe = AegisStorage.subscribeEncouragementMessages(() => updateCount());
    return () => unsubscribe();
  }, []);

  // Navigation Config per role
  const roleMenus = {
    Patient: [
      { id: 'dashboard', label: 'Recovery Dashboard', icon: Activity, color: 'text-teal-400' },
      { id: 'support_messages', label: '💜 Support Messages', icon: Heart, color: 'text-purple-400', badgeCount: unreadEncouragements },
      { id: 'chat', label: 'AI Coach', icon: Bot, color: 'text-cyan-400' },
      { id: 'voice', label: 'Voice Companion', icon: Mic, color: 'text-rose-400' },
      { id: 'journal', label: 'Recovery Journal', icon: BookOpen, color: 'text-emerald-400' },
      { id: 'timeline', label: 'Behaviour Timeline', icon: History, color: 'text-blue-400' },
      { id: 'safety', label: 'Smart Safety Zones', icon: MapPin, color: 'text-amber-400' },
      { id: 'analytics', label: 'Recovery Analytics', icon: BarChart2, color: 'text-indigo-400' },
      { id: 'goals', label: 'Daily Goals', icon: CheckSquare, color: 'text-purple-400' },
      { id: 'emergency', label: 'Emergency SOS', icon: AlertTriangle, color: 'text-rose-500', isEmergency: true },
    ],

    Caregiver: [
      { id: 'monitoring', label: 'Patient Monitoring', icon: Activity, color: 'text-teal-400' },
      { id: 'sent_encouragements', label: 'Sent Encouragements', icon: Mail, color: 'text-purple-400' },
      { id: 'trends', label: 'Mood Trends', icon: TrendingUp, color: 'text-purple-400' },
      { id: 'progress', label: 'Recovery Progress', icon: Heart, color: 'text-rose-400' },
      { id: 'alerts', label: 'Emergency Alerts', icon: Bell, color: 'text-amber-400' },
      { id: 'assistant', label: 'AI Caregiver Assistant', icon: Bot, color: 'text-cyan-400' },
      { id: 'notifications', label: 'Notifications Feed', icon: Bell, color: 'text-blue-400' },
      { id: 'reports', label: 'Care Digest Reports', icon: FileText, color: 'text-emerald-400' },
    ],

    Doctor: [
      { id: 'dashboard', label: 'Clinical Dashboard', icon: Shield, color: 'text-indigo-400' },
      { id: 'queue', label: 'Patient Queue', icon: Users, color: 'text-teal-400' },
      { id: 'high_risk', label: 'High Risk Patients', icon: AlertTriangle, color: 'text-rose-400' },
      { id: 'diagnosis', label: 'AI Diagnosis Support', icon: Cpu, color: 'text-cyan-400' },
      { id: 'reports', label: 'Recovery Reports', icon: FileSpreadsheet, color: 'text-emerald-400' },
      { id: 'appointments', label: 'Appointment Management', icon: Calendar, color: 'text-amber-400' },
      { id: 'analytics', label: 'Clinical Analytics', icon: BarChart2, color: 'text-purple-400' },
    ],

    Counsellor: [
      { id: 'dashboard', label: 'Therapy Dashboard', icon: UserCheck, color: 'text-teal-400' },
      { id: 'patients', label: 'Assigned Patients', icon: Users, color: 'text-cyan-400' },
      { id: 'notes', label: 'Session Notes', icon: FileText, color: 'text-purple-400' },
      { id: 'summary', label: 'AI Session Summary', icon: Sparkles, color: 'text-amber-400' },
      { id: 'tasks', label: 'Follow-up Tasks', icon: CheckSquare, color: 'text-emerald-400' },
      { id: 'timeline', label: 'Therapy Timeline', icon: Clock, color: 'text-blue-400' },
    ],

    Admin: [
      { id: 'analytics', label: 'System Analytics', icon: BarChart2, color: 'text-purple-400' },
      { id: 'users', label: 'User Management', icon: Users, color: 'text-teal-400' },
      { id: 'roles', label: 'Role Management', icon: Lock, color: 'text-amber-400' },
      { id: 'security', label: 'Security Dashboard', icon: Shield, color: 'text-rose-400' },
      { id: 'audit', label: 'Audit Logs (HIPAA)', icon: Key, color: 'text-emerald-400' },
      { id: 'ai_stats', label: 'AI Usage Statistics', icon: Cpu, color: 'text-cyan-400' },
      { id: 'health', label: 'Platform Health', icon: Server, color: 'text-indigo-400' },
      { id: 'settings', label: 'System Settings', icon: Settings, color: 'text-slate-400' },
    ]
  };

  const currentItems = roleMenus[activeRole] || roleMenus.Patient;

  // Active Role badge color styling
  const roleBadgeStyle = {
    Patient: 'badge-teal',
    Caregiver: 'badge-purple',
    Doctor: 'badge-amber',
    Counsellor: 'badge-teal',
    Admin: 'badge-rose'
  };

  const roleUserNames = {
    Patient: 'Alex Jenkins (Patient)',
    Caregiver: 'Sarah Jenkins (Caregiver)',
    Doctor: 'Dr. Marcus Vance (Attending)',
    Counsellor: 'Elena Rostova, LMFT',
    Admin: 'Superadmin System Control'
  };

  return (
    <aside className="w-full lg:w-64 shrink-0 space-y-4">
      {/* Role Context Header */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Active Workspace</span>
          <span className={`${roleBadgeStyle[activeRole]} text-[10px] uppercase font-bold`}>{activeRole}</span>
        </div>
        <p className="font-bold text-white text-sm truncate">{roleUserNames[activeRole]}</p>
        <p className="text-[11px] text-teal-400 font-mono flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Role Scoped Session Active
        </p>
      </div>

      {/* Dynamic Role Navigation Menu */}
      <div className="glass-panel p-3 rounded-2xl border border-slate-800 space-y-1">
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-800/80 mb-1">
          <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500">{activeRole} Menu</p>
          <span className="text-[10px] text-slate-500 font-mono">{currentItems.length} Features</span>
        </div>

        {currentItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          if (item.isEmergency) {
            return (
              <button
                key={item.id}
                onClick={onTriggerEmergency}
                className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs font-bold bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 shadow-lg shadow-rose-950/40 transition mt-2 animate-pulse-emergency"
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} className="text-rose-400" />
                  <span>{item.label}</span>
                </div>
                <span className="text-[10px] bg-rose-600 text-white px-1.5 py-0.5 rounded font-mono">SOS</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition group ${
                isActive
                  ? 'bg-teal-600/20 text-teal-300 border border-teal-500/40 shadow-sm'
                  : 'text-slate-300 hover:bg-slate-900/80 hover:text-white border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5 truncate">
                <Icon size={16} className={`${item.color} group-hover:scale-110 transition-transform`} />
                <span className="truncate">{item.label}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {item.badgeCount > 0 && (
                  <span className="bg-purple-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-mono font-bold animate-pulse">
                    {item.badgeCount}
                  </span>
                )}
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-teal-400"></div>}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
