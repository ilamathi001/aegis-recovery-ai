import React, { useState } from 'react';
import { 
  UserCheck, BookOpen, Calendar, MessageSquare, CheckCircle2, FileText, Clock, Sparkles, 
  Users, CheckSquare, Plus, ArrowRight, ShieldCheck, Heart
} from 'lucide-react';
import EmptyState from '../common/EmptyState';

export default function CounsellorDashboardView({ activeTab, onSelectTab, showToast }) {
  const [sessions, setSessions] = useState([
    { id: 'SESS-101', patient: 'Alex Jenkins', topic: 'CBT Trigger Management & Urge Surfing', time: 'Today, 2:00 PM', status: 'Scheduled', notes: 'Discussed evening commute triggers. Recommended 4-7-8 breathing.' },
    { id: 'SESS-102', patient: 'Marcus Brody', topic: 'Relapse Prevention & Environmental Cues', time: 'Today, 4:30 PM', status: 'In Review', notes: 'Evaluated workplace stress dynamics. Assigned cognitive restructuring.' },
    { id: 'SESS-103', patient: 'Elena Rostova', topic: 'Post-Milestone Sobriety Maintenance', time: 'Tomorrow, 10:00 AM', status: 'Scheduled', notes: 'Celebrated 90-day milestone! Setting long-term maintenance goals.' }
  ]);

  const [homeworkReviews] = useState([
    { id: 'HW-501', patient: 'Alex Jenkins', assignment: '4-7-8 Somatic Grounding Log', sentiment: 'Positive (+0.88)', status: 'Approved' },
    { id: 'HW-502', patient: 'Marcus Brody', assignment: 'Cognitive Restructuring Worksheet', sentiment: 'Needs Follow-up (+0.42)', status: 'Pending Review' }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, patient: 'Alex Jenkins', task: 'Send 45-day encouragement milestone note', done: true },
    { id: 2, patient: 'Marcus Brody', task: 'Follow-up on evening craving trigger log', done: false },
    { id: 3, patient: 'Elena Rostova', task: 'Review 90-day relapse prevention maintenance plan', done: true }
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
    showToast({ title: 'Task Updated', message: 'Follow-up task state saved.', type: 'success' });
  };

  const launchSession = (id) => {
    showToast({ title: 'Launching Telehealth', message: `Initializing encrypted session ${id}...`, type: 'info' });
  };

  // Render Sub-Views based on activeTab
  if (activeTab === 'patients') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Users className="text-cyan-400" /> Assigned Therapy Patient Caseload
            </h2>
            <p className="text-xs text-slate-300 mt-1">Direct therapy caseload monitoring and individual progress tracking.</p>
          </div>
          <span className="badge-teal font-mono text-xs">3 ACTIVE CASELOAD PATIENTS</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Alex Jenkins', track: 'Alcohol Disorder Track', days: '42 Days', status: 'High Engagement' },
            { name: 'Marcus Brody', track: 'Opioid Recovery Track', days: '14 Days', status: 'Moderate Engagement' },
            { name: 'Elena Rostova', track: 'Polysubstance Track', days: '90 Days', status: 'Optimal Maintenance' },
          ].map((p, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="font-bold text-white text-base">{p.name}</h4>
                <span className="badge-purple text-[10px]">{p.days}</span>
              </div>
              <p className="text-xs text-slate-400">{p.track}</p>
              <p className="text-[11px] text-teal-400 font-mono">✓ {p.status}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'notes' || activeTab === 'summary') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="text-purple-400" /> AI Session Summaries & Therapy Notes
          </h2>
          <p className="text-xs text-slate-300 mt-1">Gemini NLP summaries generated from patient therapy transcripts.</p>
        </div>

        <div className="space-y-3">
          {sessions.map((s) => (
            <div key={s.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white text-sm">{s.patient} ({s.id})</span>
                <span className="badge-teal text-[10px]">{s.time}</span>
              </div>
              <p className="text-xs font-semibold text-teal-300">Topic: {s.topic}</p>
              <p className="text-xs text-slate-300 bg-slate-900/80 p-3 rounded-xl border border-slate-800 leading-relaxed">
                {s.notes}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === 'tasks') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <CheckSquare className="text-emerald-400" /> Counsellor Follow-up Tasks
          </h2>
          <p className="text-xs text-slate-300 mt-1">Clinical action items and follow-up reminders between therapy sessions.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          {tasks.map((t) => (
            <div 
              key={t.id} 
              onClick={() => toggleTask(t.id)}
              className={`p-4 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                t.done ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-slate-900/60 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded border flex items-center justify-center ${t.done ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-700'}`}>
                  {t.done && <CheckCircle2 size={14} />}
                </div>
                <div>
                  <h5 className={`text-xs font-bold ${t.done ? 'line-through text-slate-400' : 'text-white'}`}>{t.task}</h5>
                  <span className="text-[10px] text-slate-400 font-mono">Patient: {t.patient}</span>
                </div>
              </div>
              <span className="badge-purple text-[10px]">{t.done ? 'COMPLETED' : 'PENDING'}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: Therapy Dashboard View
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-teal flex items-center gap-1">
              <UserCheck size={12} /> COUNSELLOR & THERAPY PORTAL
            </span>
            <span className="text-xs font-mono text-slate-400">Licensed Addiction Counsellor • Role: Counsellor</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Counsellor Therapy & Session Workspace</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Review CBT homework logs, schedule telehealth sessions, and manage patient recovery plans.
          </p>
        </div>
      </div>

      {/* Grid: Sessions & Homework */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Calendar size={16} className="text-teal-400" /> Active Therapy Schedule
            </h3>
            <span className="badge-teal">3 UPCOMING</span>
          </div>

          <div className="space-y-3">
            {sessions.map((s) => (
              <div key={s.id} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white text-sm">{s.patient}</span>
                    <span className="badge-purple text-[10px]">{s.id}</span>
                  </div>
                  <p className="text-slate-300 font-medium">{s.topic}</p>
                  <p className="text-[11px] text-slate-400 font-mono mt-1 flex items-center gap-1">
                    <Clock size={12} className="text-teal-400" /> {s.time}
                  </p>
                </div>
                <button 
                  onClick={() => launchSession(s.id)}
                  className="px-3 py-1.5 bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-500/40 rounded-lg text-xs font-semibold transition"
                >
                  Launch Session
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <BookOpen size={16} className="text-purple-400" /> CBT Homework & AI Journal Reviews
            </h3>
            <span className="badge-purple">NLP ANALYSIS READY</span>
          </div>

          <div className="space-y-3">
            {homeworkReviews.map((hw) => (
              <div key={hw.id} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{hw.patient}</span>
                  <span className="text-[10px] font-mono text-emerald-400">{hw.sentiment}</span>
                </div>
                <p className="text-slate-300">{hw.assignment}</p>
                <div className="pt-2 flex items-center justify-between border-t border-slate-800 text-[11px]">
                  <span className="text-slate-400">Status: {hw.status}</span>
                  <button 
                    onClick={() => showToast({ title: 'Feedback Saved', message: `Review completed for ${hw.patient}`, type: 'success' })}
                    className="text-teal-400 hover:underline font-bold"
                  >
                    Review & Feedback →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
