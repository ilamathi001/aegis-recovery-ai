import React, { useState } from 'react';
import { 
  Activity, Bot, Mic, Cpu, BookOpen, History, MapPin, BarChart2, CheckSquare, 
  AlertTriangle, Sparkles, TrendingUp, Heart, CheckCircle2, Zap, ArrowUpRight, Shield, Award, Clock
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

import RelapseDigitalTwin from '../RelapseDigitalTwin';
import RecoveryChat from '../RecoveryChat';
import VoiceCompanion from '../VoiceCompanion';
import AIJournal from '../AIJournal';
import BehaviourTimeline from '../BehaviourTimeline';
import SmartSafetyZones from '../SmartSafetyZones';
import EmptyState from '../common/EmptyState';

export default function PatientDashboardView({ activeTab, onSelectTab, onTriggerEmergency, showToast }) {
  const recoveryDays = 42;
  const recoveryScore = 88;
  const relapseRisk = 18;

  // Patient Daily Goals State
  const [goals, setGoals] = useState([
    { id: 1, text: 'Morning 3-Min CBT Grounding Reset', completed: true, category: 'Mindfulness' },
    { id: 2, text: 'Voice Companion Daily Check-In', completed: true, category: 'AI Support' },
    { id: 3, text: 'Submit Evening AI Reflection Journal', completed: false, category: 'Reflection' },
    { id: 4, text: 'Stay Outside Geofence High-Risk Zone 3', completed: true, category: 'Safety' },
  ]);

  const toggleGoal = (id) => {
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
    showToast({ title: 'Goal Updated', message: 'Your daily recovery task progress has been saved to your dashboard.', type: 'success' });
  };

  // Recharts Biometric Data
  const biometricTrendData = [
    { day: 'Mon', hrv: 55, sleep: 7.2, risk: 22, score: 82 },
    { day: 'Tue', hrv: 58, sleep: 7.5, risk: 20, score: 84 },
    { day: 'Wed', hrv: 62, sleep: 8.0, risk: 15, score: 90 },
    { day: 'Thu', hrv: 60, sleep: 6.8, risk: 24, score: 80 },
    { day: 'Fri', hrv: 64, sleep: 7.8, risk: 17, score: 88 },
    { day: 'Sat', hrv: 66, sleep: 8.2, risk: 14, score: 92 },
    { day: 'Sun', hrv: 62, sleep: 7.5, risk: 18, score: 88 },
  ];

  // Render Sub-Views based on activeTab
  if (activeTab === 'chat') return <RecoveryChat onTriggerEmergency={onTriggerEmergency} />;
  if (activeTab === 'voice') return <VoiceCompanion onTriggerEmergency={onTriggerEmergency} />;
  if (activeTab === 'journal') return <AIJournal />;
  if (activeTab === 'timeline') return <BehaviourTimeline />;
  if (activeTab === 'safety') return <SmartSafetyZones />;

  // Render Recovery Analytics tab view
  if (activeTab === 'analytics') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-indigo-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart2 className="text-indigo-400" /> Longitudinal Recovery Analytics
          </h2>
          <p className="text-xs text-slate-300 mt-1">Biometric digital twin vector trends over the past 30 days.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">HRV & Sleep Resilience Correlation</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={biometricTrendData}>
                  <defs>
                    <linearGradient id="hrvColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="hrv" stroke="#2dd4bf" fillOpacity={1} fill="url(#hrvColor)" name="HRV (ms)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Relapse Risk Prediction Curve (%)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={biometricTrendData}>
                  <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                  <Bar dataKey="risk" fill="#818cf8" radius={[4, 4, 0, 0]} name="Predicted Risk %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Daily Goals tab view
  if (activeTab === 'goals') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckSquare className="text-purple-400" /> Daily Recovery Goal Milestones
            </h2>
            <p className="text-xs text-slate-300 mt-1">Daily CBT & mindfulness practices for relapse prevention.</p>
          </div>
          <span className="badge-purple text-xs font-bold font-mono">
            {goals.filter(g => g.completed).length} / {goals.length} COMPLETED
          </span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          {goals.map((goal) => (
            <div 
              key={goal.id} 
              onClick={() => toggleGoal(goal.id)}
              className={`p-4 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                goal.completed 
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-200' 
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${
                  goal.completed ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-700'
                }`}>
                  {goal.completed && <CheckCircle2 size={14} />}
                </div>
                <span className={`text-xs font-semibold ${goal.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                  {goal.text}
                </span>
              </div>
              <span className="badge-teal text-[10px]">{goal.category}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: Patient Executive Recovery Dashboard View
  return (
    <div className="space-y-6">
      {/* Hero Welcome Banner */}
      <div className="glass-panel p-6 md:p-8 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="badge-teal flex items-center gap-1">
              <Sparkles size={12} /> AI RECOVERY ENGINE ACTIVE
            </span>
            <span className="text-xs text-slate-400 font-mono">Continuous Biometric Monitoring</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white">
            Welcome back, Alex.
          </h2>
          <p className="text-xs md:text-sm text-slate-300 max-w-xl mt-1 leading-relaxed">
            You have achieved <strong className="text-teal-400">{recoveryDays} days</strong> of continuous sobriety. Your biometric digital twin vector indicates high emotional resilience today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => onSelectTab('chat')}
            className="px-5 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition"
          >
            <Bot size={16} /> Open GenAI Coach
          </button>
          <button 
            onClick={onTriggerEmergency}
            className="px-4 py-3 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5 animate-pulse-emergency"
          >
            <AlertTriangle size={16} /> Zero-Typing SOS
          </button>
        </div>
      </div>

      {/* Top 4 Statistic Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Sobriety Days</span>
            <span className="badge-teal">MILESTONE</span>
          </div>
          <div className="text-3xl font-black text-white font-mono">{recoveryDays} Days</div>
          <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
            <Award size={12} /> 40-Day Badge Unlocked!
          </p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Recovery Score</span>
            <span className="badge-teal">TOP 10%</span>
          </div>
          <div className="text-3xl font-black text-emerald-400 font-mono">{recoveryScore}/100</div>
          <p className="text-xs text-slate-400 mt-1">Calculated via HRV & REM Sleep</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Relapse Risk</span>
            <span className="badge-teal text-[10px]">LOW RISK</span>
          </div>
          <div className="text-3xl font-black text-teal-300 font-mono">{relapseRisk}%</div>
          <p className="text-xs text-slate-400 mt-1">ML Digital Twin Vector</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 transition">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Daily Goals</span>
            <span className="badge-purple">3/4 DONE</span>
          </div>
          <div className="text-sm font-bold text-white mt-1">Morning Reset Done</div>
          <p className="text-xs text-slate-400 mt-1">1 goal remaining today</p>
        </div>
      </div>

      {/* Interactive Biometric Trend Chart & AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp size={16} className="text-teal-400" /> Biometric HRV & Stress Trend (7 Days)
            </h3>
            <span className="badge-teal font-mono">LIVE SYNC</span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={biometricTrendData}>
                <defs>
                  <linearGradient id="patientScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                <Area type="monotone" dataKey="score" stroke="#14b8a6" fillOpacity={1} fill="url(#patientScore)" name="Recovery Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recovery Coach Recommendation Card */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="p-2 bg-teal-500/20 text-teal-400 rounded-xl">
                <Bot size={20} />
              </span>
              <div>
                <h4 className="text-sm font-bold text-white">AI Coach Insights</h4>
                <p className="text-[11px] text-teal-400">Gemini 1.5 Pro Active</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-4 rounded-xl border border-slate-800">
              "Your heart rate variability improved by 14% this week following evening meditation. Evening commute remains your primary trigger window. Keep your 4-7-8 breathing ready!"
            </p>
          </div>

          <button 
            onClick={() => onSelectTab('chat')}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-teal-300 border border-slate-700 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <span>Start Urge Surfing Session</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* Digital Twin Widget Component */}
      <RelapseDigitalTwin />
    </div>
  );
}
