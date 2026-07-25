import React, { useState } from 'react';
import { 
  Heart, AlertTriangle, Bell, UserCheck, MessageSquare, BookOpen, Clock, Activity, 
  CheckCircle2, TrendingUp, Download, Users, FileText, Send, ShieldCheck, Sparkles, MapPin, Check
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import EmptyState from '../common/EmptyState';

export default function CaregiverDashboardView({ activeTab, onSelectTab, showToast }) {
  const [patientStatus] = useState({
    name: 'Alex Jenkins',
    relationship: 'Loved One (Husband)',
    recoveryDays: 42,
    todayScore: 88,
    status: 'Stable / High Resilience',
    lastCheckIn: '10 mins ago via Mobile Voice App',
    currentLocation: 'Home (Safe Zone 1)'
  });

  const [alerts, setAlerts] = useState([
    { id: 1, type: 'info', title: 'Morning Check-In Completed', desc: 'Alex completed morning mood journal with positive sentiment (+0.88).', time: '8:30 AM' },
    { id: 2, type: 'warning', title: 'Geofence Trigger Alert (Resolved)', desc: 'Alex passed near High-Risk Zone 3 (Bar District). Smart Safety Zone suggested immediate reroute.', time: 'Yesterday 5:15 PM' },
    { id: 3, type: 'success', title: '40-Day Sobriety Milestone Achieved', desc: 'Alex celebrated 40 days of continuous recovery!', time: '2 days ago' }
  ]);

  const [burnoutScore] = useState(28); // Low caregiver burnout
  const [encouragementText, setEncouragementText] = useState('');

  const sendEncouragement = () => {
    if (!encouragementText.trim()) return;
    showToast({ title: 'Encouragement Sent!', message: `Your message "${encouragementText}" was sent directly to Alex's device.`, type: 'success' });
    setEncouragementText('');
  };

  // Recharts Mood Trend Data
  const moodData = [
    { day: 'Mon', mood: 78, positivity: 0.72, stress: 30 },
    { day: 'Tue', mood: 82, positivity: 0.80, stress: 25 },
    { day: 'Wed', mood: 90, positivity: 0.92, stress: 15 },
    { day: 'Thu', mood: 84, positivity: 0.82, stress: 28 },
    { day: 'Fri', mood: 88, positivity: 0.88, stress: 20 },
    { day: 'Sat', mood: 94, positivity: 0.95, stress: 12 },
    { day: 'Sun', mood: 88, positivity: 0.88, stress: 18 },
  ];

  // Render Sub-Views based on activeTab
  if (activeTab === 'trends') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="text-purple-400" /> Longitudinal Mood & Sentiment Trends
          </h2>
          <p className="text-xs text-slate-300 mt-1">NLP sentiment analysis from Alex's daily voice and journal reflections.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Weekly Sentiment Positivity Index</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={moodData}>
                <defs>
                  <linearGradient id="moodColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c084fc" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                <Area type="monotone" dataKey="mood" stroke="#c084fc" fillOpacity={1} fill="url(#moodColor)" name="Positivity Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'alerts' || activeTab === 'notifications') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-amber-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Bell className="text-amber-400" /> Caregiver Emergency Alerts & Notifications
            </h2>
            <p className="text-xs text-slate-300 mt-1">Real-time alert dispatch log for your loved one.</p>
          </div>
          <span className="badge-amber font-mono text-xs">REAL-TIME SMS PUSH</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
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
    );
  }

  if (activeTab === 'reports') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileText className="text-emerald-400" /> Weekly Caregiver Digest & Clinical Reports
            </h2>
            <p className="text-xs text-slate-300 mt-1">Exportable PDF summary digests for family and clinical team alignment.</p>
          </div>
          <button 
            onClick={() => showToast({ title: 'Downloading Report', message: 'Week 6 Digest PDF downloaded successfully.', type: 'success' })}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg"
          >
            <Download size={14} /> Download Week 6 Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <h4 className="font-bold text-white text-sm">Week 6 Recovery Digest (Current)</h4>
            <p className="text-xs text-slate-400">42 Days Sobriety • 88/100 Avg Recovery Score • 0 Relapse Events</p>
            <p className="text-[11px] text-emerald-400 font-mono pt-2">✓ Verified by Dr. Marcus Vance</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2 opacity-80">
            <h4 className="font-bold text-white text-sm">Week 5 Recovery Digest</h4>
            <p className="text-xs text-slate-400">35 Days Sobriety • 84/100 Avg Recovery Score • 1 Geofence Trigger</p>
            <p className="text-[11px] text-teal-400 font-mono pt-2">Archived Digest</p>
          </div>
        </div>
      </div>
    );
  }

  // Default: Patient Monitoring & Caregiver Dashboard View
  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-purple flex items-center gap-1">
              <Heart size={12} /> CAREGIVER ASSISTANT ENGINE
            </span>
            <span className="text-xs font-mono text-slate-400">HIPAA Consent Verified • Role: Primary Supporter</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Caregiver & Family Support Hub</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Real-time patient progress monitoring, emergency alerts, weekly reports, and caregiver wellness.
          </p>
        </div>
      </div>

      {/* Quick Status Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 bg-teal-500/20 text-teal-400 rounded-xl">
            <UserCheck size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Patient Monitored</p>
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
            <p className="text-xs text-slate-400 font-semibold uppercase">Mood Trend</p>
            <h4 className="text-2xl font-black text-white font-mono">+0.88 Positive</h4>
            <p className="text-[11px] text-slate-300">Status: {patientStatus.status}</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center gap-4">
          <div className="p-3.5 bg-blue-500/20 text-blue-400 rounded-xl">
            <MapPin size={24} />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase">Current Safety Zone</p>
            <h4 className="text-xs font-bold text-white mt-1">{patientStatus.currentLocation}</h4>
            <p className="text-[11px] text-teal-400">{patientStatus.lastCheckIn}</p>
          </div>
        </div>
      </div>

      {/* Main Split: Send Support Ping & Emergency Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Bell size={16} className="text-amber-400" /> Recent Activity & Alert Log
            </h3>
            <span className="badge-teal">REAL-TIME SYNC</span>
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

          {/* Send Encouragement Input Bar */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Send Encouragement Ping to Alex</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="e.g., So proud of your 42 days! Keep going, love you." 
                value={encouragementText}
                onChange={(e) => setEncouragementText(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-3 py-2 text-xs text-white"
              />
              <button 
                onClick={sendEncouragement}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition shrink-0"
              >
                <Send size={14} /> Send Ping
              </button>
            </div>
          </div>
        </div>

        {/* Caregiver Wellness & Burnout Index */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Heart size={16} className="text-rose-400" /> Caregiver Wellness Index
            </h3>
            <p className="text-xs text-slate-400 mb-3">Monitoring your personal stress level to prevent burn-out.</p>
            
            <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl">
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-slate-300">Burnout Stress Score:</span>
                <span className="text-emerald-400 font-mono">{burnoutScore}% (Low Risk)</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${burnoutScore}%` }}></div>
              </div>
              <p className="text-[11px] text-slate-400">
                You're maintaining healthy personal boundaries. Keep utilizing caregiver peer support!
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-2">
              <BookOpen size={14} className="text-purple-400" /> Caregiver Resource Guides
            </h4>
            
            <div className="space-y-2 text-xs">
              <button 
                onClick={() => showToast({ title: 'Resource Opened', message: 'Guide: "Setting healthy limits without enabling"', type: 'info' })}
                className="w-full p-2.5 bg-slate-900/60 hover:bg-slate-800 text-slate-300 rounded-lg text-left border border-slate-800 transition flex items-center justify-between"
              >
                <span>"Setting healthy limits without enabling"</span>
                <span className="text-[10px] text-purple-400">Read</span>
              </button>
              <button 
                onClick={() => showToast({ title: 'Resource Opened', message: 'Guide: "De-escalating heated confrontations"', type: 'info' })}
                className="w-full p-2.5 bg-slate-900/60 hover:bg-slate-800 text-slate-300 rounded-lg text-left border border-slate-800 transition flex items-center justify-between"
              >
                <span>"De-escalating heated confrontations"</span>
                <span className="text-[10px] text-purple-400">Read</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
