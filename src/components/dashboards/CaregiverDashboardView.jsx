import React, { useState, useEffect } from 'react';
import { 
  Heart, AlertTriangle, Bell, UserCheck, MessageSquare, BookOpen, Clock, Activity, 
  CheckCircle2, TrendingUp, Download, Users, FileText, Send, ShieldCheck, Sparkles, MapPin, Check,
  RotateCcw, Trash2, Mail
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import EmptyState from '../common/EmptyState';
import EncouragementModal from '../common/EncouragementModal';
import { AegisStorage } from '../../lib/storage';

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

  const [alerts] = useState([
    { id: 1, type: 'info', title: 'Morning Check-In Completed', desc: 'Alex completed morning mood journal with positive sentiment (+0.88).', time: '8:30 AM' },
    { id: 2, type: 'warning', title: 'Geofence Trigger Alert (Resolved)', desc: 'Alex passed near High-Risk Zone 3 (Bar District). Smart Safety Zone suggested immediate reroute.', time: 'Yesterday 5:15 PM' },
    { id: 3, type: 'success', title: '40-Day Sobriety Milestone Achieved', desc: 'Alex celebrated 40 days of continuous recovery!', time: '2 days ago' }
  ]);

  const [burnoutScore] = useState(28);
  const [showModal, setShowModal] = useState(false);
  const [modalInitialMessage, setModalInitialMessage] = useState('');
  const [encouragementHistory, setEncouragementHistory] = useState([]);

  useEffect(() => {
    setEncouragementHistory(AegisStorage.getEncouragementMessages());
    const unsubscribe = AegisStorage.subscribeEncouragementMessages((updated) => {
      setEncouragementHistory(updated);
    });
    return () => unsubscribe();
  }, []);

  const handleOpenModal = (prefillMessage = '') => {
    setModalInitialMessage(prefillMessage);
    setShowModal(true);
  };

  const handleSendEncouragement = (msgText) => {
    const updated = AegisStorage.saveEncouragementMessage({
      patient_id: 'P-104',
      caregiver_id: 'USR-02',
      caregiver_name: 'Sarah Jenkins (Loved One)',
      message: msgText
    });
    setEncouragementHistory(updated);
    showToast({ title: 'Encouragement Ping Delivered!', message: `Sent: "${msgText}" to Alex Jenkins. Delivered to patient dashboard.`, type: 'success' });
  };

  const handleDeleteMessage = (id) => {
    const updated = AegisStorage.deleteEncouragementMessage(id);
    setEncouragementHistory(updated);
    showToast({ title: 'Message Deleted', message: 'Encouragement message removed from sent history.', type: 'info' });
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
  if (activeTab === 'sent_encouragements') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge-purple flex items-center gap-1">
                <Heart size={12} /> SENT ENCOURAGEMENTS
              </span>
              <span className="text-xs font-mono text-slate-400">Caregiver Delivery History</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Sent Encouragement Pings History</h2>
            <p className="text-xs md:text-sm text-slate-300">
              Track delivery status and read receipts for all encouraging messages sent to Alex.
            </p>
          </div>

          <button 
            onClick={() => handleOpenModal()}
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-purple-600/30 shrink-0"
          >
            <Send size={14} /> Send New Encouragement
          </button>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          {encouragementHistory.length === 0 ? (
            <EmptyState icon={Mail} title="No Sent Messages" description="You haven't sent any encouragement messages yet." actionLabel="Send Encouragement Ping" onAction={() => handleOpenModal()} />
          ) : (
            encouragementHistory.map((item) => (
              <div key={item.id} className="p-4 bg-slate-900/80 border border-slate-800 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
                <div className="space-y-1 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">To: {patientStatus.name}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${item.is_read ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-amber-950 text-amber-300 border border-amber-800'}`}>
                      {item.is_read ? '✓ Read' : '• Unread'}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{item.display_time || 'Recent'}</span>
                  </div>
                  <p className="text-slate-200 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 leading-relaxed">
                    "{item.message}"
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button 
                    onClick={() => handleOpenModal(item.message)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-purple-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <RotateCcw size={12} /> Resend
                  </button>
                  <button 
                    onClick={() => handleDeleteMessage(item.id)}
                    className="px-3 py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-lg text-xs font-semibold flex items-center gap-1 transition border border-rose-800/60"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <EncouragementModal 
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSend={handleSendEncouragement}
          initialMessage={modalInitialMessage}
          recipientName={`${patientStatus.name} (${patientStatus.relationship})`}
        />
      </div>
    );
  }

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

        <button 
          onClick={() => handleOpenModal()}
          className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-purple-600/30 flex items-center gap-2 transition shrink-0"
        >
          <Send size={14} /> Send Encouragement Ping
        </button>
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

          {/* Send Encouragement Action Card */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div>
              <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Heart size={14} className="text-purple-400" /> Send Encouragement Ping to Alex
              </h4>
              <p className="text-[11px] text-slate-400 mt-0.5">Send template or custom encouraging words directly to Alex's device.</p>
            </div>
            <button 
              onClick={() => handleOpenModal()}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition shrink-0 shadow-lg shadow-purple-600/30"
            >
              <Send size={14} /> Compose Ping
            </button>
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

      <EncouragementModal 
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSend={handleSendEncouragement}
        initialMessage={modalInitialMessage}
        recipientName={`${patientStatus.name} (${patientStatus.relationship})`}
      />
    </div>
  );
}
