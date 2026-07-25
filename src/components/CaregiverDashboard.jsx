import React, { useState } from 'react';
import { ShieldCheck, Heart, AlertTriangle, Bell, UserCheck, MessageSquare, BookOpen, Clock, Activity, CheckCircle2, TrendingUp, Download, Users, FileText } from 'lucide-react';

export default function CaregiverDashboard() {
  const [patientStatus, setPatientStatus] = useState({
    name: 'Alex Jenkins',
    relationship: 'Loved One (Husband)',
    recoveryDays: 42,
    todayScore: 88,
    status: 'Stable / High Resilience',
    lastCheckIn: '10 mins ago via Mobile Voice App',
    currentLocation: 'Home (Safe Zone 1)'
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'info', title: 'Morning Check-In Completed', desc: 'Alex completed morning mood journal with positive sentiment score (+0.88).', time: '8:30 AM' },
    { id: 2, type: 'warning', title: 'Geofence Trigger Alert (Resolved)', desc: 'Alex passed near High-Risk Zone 3 (Old Bar District). Smart Safety Zone suggested immediate reroute.', time: 'Yesterday 5:15 PM' },
    { id: 3, type: 'success', title: '40-Day Sobriety Milestone Achieved', desc: 'Alex celebrated 40 days of continuous recovery!', time: '2 days ago' }
  ]);

  const [burnoutScore, setBurnoutScore] = useState(28); // Low caregiver burnout

  return (
    <div className="space-y-6">
      {/* Top Caregiver Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-purple flex items-center gap-1">
              <Heart size={12} /> CAREGIVER ASSISTANT AGENT
            </span>
            <span className="text-xs font-mono text-slate-400">HIPAA Consent Verified • Role: Primary Supporter</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Caregiver & Family Support Hub</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Real-time patient progress monitoring, emergency alerts, weekly reports, and caregiver burnout prevention.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-purple-600/30 flex items-center gap-2 transition">
            <MessageSquare size={14} /> Send Encouragement Ping
          </button>
        </div>
      </div>

      {/* Patient Progress & Mood Trends Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 bg-teal-500/20 text-teal-400 rounded-xl">
            <UserCheck size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Patient Progress</p>
            <h4 className="text-base font-bold text-white">{patientStatus.name}</h4>
            <p className="text-[11px] text-teal-400">{patientStatus.relationship}</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Continuous Sobriety</p>
            <h4 className="text-2xl font-black text-white font-mono">{patientStatus.recoveryDays} Days</h4>
            <p className="text-[11px] text-emerald-400">Milestone Unlocked!</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 bg-purple-500/20 text-purple-400 rounded-xl">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Mood Trends</p>
            <h4 className="text-2xl font-black text-white font-mono">+0.88 Positive</h4>
            <p className="text-[11px] text-slate-300">Status: {patientStatus.status}</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 bg-blue-500/20 text-blue-400 rounded-xl">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Weekly Report</p>
            <h4 className="text-xs font-bold text-white mt-1">Week 6 Digest Ready</h4>
            <p className="text-[11px] text-teal-400 cursor-pointer hover:underline">Download Report ↓</p>
          </div>
        </div>
      </div>

      {/* Main Content Split: Emergency Alerts & Family Support Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Emergency Alert & Patient Feed */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Bell size={16} className="text-rose-400" /> Emergency Alerts & Activity Feed
            </h3>
            <span className="badge-teal">REAL-TIME SMS PUSH</span>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <div key={alert.id} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl text-xs flex items-start gap-3">
                <div className={`p-2 rounded-lg shrink-0 ${
                  alert.type === 'warning' ? 'bg-amber-500/20 text-amber-400' :
                  alert.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-teal-500/20 text-teal-400'
                }`}>
                  {alert.type === 'warning' ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-white">{alert.title}</h4>
                    <span className="text-[10px] text-slate-500 font-mono">{alert.time}</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{alert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Caregiver Burnout Index & Family Support Tools */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Heart size={16} className="text-rose-400" /> Caregiver Wellness Index
            </h3>
            <p className="text-xs text-slate-400 mb-3">Monitoring your emotional fatigue to prevent burn-out.</p>
            
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">Burnout Stress Score:</span>
                <span className="text-emerald-400 font-mono">{burnoutScore}% (Low Risk)</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${burnoutScore}%` }}></div>
              </div>
              <p className="text-[11px] text-slate-400">
                You're maintaining healthy personal boundaries. Keep utilizing family support tools!
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
              <BookOpen size={14} className="text-purple-400" /> Family Support Tools & Boundary Guides
            </h4>
            
            <div className="space-y-2 text-xs">
              <button className="w-full p-2.5 bg-slate-900/60 hover:bg-slate-800 text-slate-300 rounded-lg text-left border border-slate-800 transition flex items-center justify-between">
                <span>"Setting healthy limits without enabling"</span>
                <span className="text-[10px] text-purple-400">Read Guide</span>
              </button>
              <button className="w-full p-2.5 bg-slate-900/60 hover:bg-slate-800 text-slate-300 rounded-lg text-left border border-slate-800 transition flex items-center justify-between">
                <span>"De-escalating heated confrontations"</span>
                <span className="text-[10px] text-purple-400">Read Guide</span>
              </button>
              <button className="w-full p-2.5 bg-slate-900/60 hover:bg-slate-800 text-slate-300 rounded-lg text-left border border-slate-800 transition flex items-center justify-between">
                <span>"Weekly Caregiver Peer Support Circle"</span>
                <span className="text-[10px] text-purple-400">Join Call</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
