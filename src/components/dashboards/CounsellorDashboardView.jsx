import React, { useState } from 'react';
import { 
  UserCheck, BookOpen, Calendar, MessageSquare, CheckCircle2, FileText, Clock, Sparkles, 
  Users, CheckSquare, Plus, ArrowRight, ShieldCheck, Heart, Download, Copy, RefreshCw, History, Search
} from 'lucide-react';
import EmptyState from '../common/EmptyState';

export default function CounsellorDashboardView({ activeTab, onSelectTab, showToast }) {
  const [selectedPatientSummary, setSelectedPatientSummary] = useState('Alex Jenkins');
  const [isGenerating, setIsGenerating] = useState(false);

  const [sessions, setSessions] = useState([
    { id: 'SESS-101', patient: 'Alex Jenkins', topic: 'CBT Trigger Management & Urge Surfing', time: 'Today, 2:00 PM', status: 'Completed', notes: 'Discussed evening commute triggers. Recommended 4-7-8 breathing.' },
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

  const handleGenerateAISummary = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      showToast({ title: 'AI Summary Generated', message: `Gemini 1.5 Pro extracted clinical session insights for ${selectedPatientSummary}.`, type: 'success' });
    }, 1200);
  };

  // 1. ASSIGNED PATIENTS SUB-VIEW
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

  // 2. AI SESSION SUMMARY SUB-VIEW (Dedicated for activeTab === 'summary')
  if (activeTab === 'summary') {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-amber-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge-amber flex items-center gap-1">
                <Sparkles size={12} /> GEMINI 1.5 PRO NLP ENGINE
              </span>
              <span className="text-xs font-mono text-slate-400">Automatic Clinical Transcript Analytics</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">AI Session Summaries & Key Clinical Insights</h2>
            <p className="text-xs md:text-sm text-slate-300">
              Natural Language Processing extracts triggers, CBT homework completion, and emotional sentiment progress.
            </p>
          </div>

          <button 
            onClick={handleGenerateAISummary}
            disabled={isGenerating}
            className="px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-amber-600/30 shrink-0"
          >
            <RefreshCw size={14} className={isGenerating ? "animate-spin" : ""} />
            {isGenerating ? 'Analyzing Transcript...' : 'Generate New AI Summary'}
          </button>
        </div>

        {/* Patient Selector Pills */}
        <div className="flex gap-2 border-b border-slate-800 pb-3">
          {['Alex Jenkins', 'Marcus Brody', 'Elena Rostova'].map((pName) => (
            <button
              key={pName}
              onClick={() => setSelectedPatientSummary(pName)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                selectedPatientSummary === pName 
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' 
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              👤 {pName}
            </button>
          ))}
        </div>

        {/* AI Extracted Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Identified Cue Trigger</span>
            <h4 className="text-sm font-bold text-rose-300">Evening Commute Cue</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Autonomic craving spike triggered by proximity to former social cue environment.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">CBT Interventions Applied</span>
            <h4 className="text-sm font-bold text-teal-300">4-7-8 Grounding & Urge Surfing</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Successfully completed 3-minute somatic reset. Autonomic HRV stabilized to 62ms.
            </p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Sentiment Score Delta</span>
            <h4 className="text-sm font-bold text-emerald-400">+0.88 Positive Shift</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              NLP sentiment moved from anxiety (-0.32) pre-session to high self-efficacy (+0.88).
            </p>
          </div>
        </div>

        {/* Full AI Transcript Summary */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <FileText size={16} className="text-amber-400" /> Executive Clinical Summary ({selectedPatientSummary})
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={() => showToast({ title: 'Summary Copied', message: 'Copied session note to clipboard.', type: 'info' })}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
              >
                <Copy size={12} /> Copy Note
              </button>
              <button 
                onClick={() => showToast({ title: 'Exporting Summary', message: 'Exported session summary PDF.', type: 'success' })}
                className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-teal-300 border border-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
              >
                <Download size={12} /> Export PDF
              </button>
            </div>
          </div>

          <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 space-y-3 text-xs text-slate-200 leading-relaxed font-sans">
            <p>
              <strong className="text-amber-300">Subjective:</strong> Patient {selectedPatientSummary} reports high emotional resilience over the past 7 days, maintaining {selectedPatientSummary === 'Alex Jenkins' ? '42' : selectedPatientSummary === 'Marcus Brody' ? '14' : '90'} days of continuous recovery. Identified mild craving escalation during evening commute.
            </p>
            <p>
              <strong className="text-teal-300">Objective:</strong> Biometric digital twin vector indicates HRV 62ms, sleep 7.5h, stress 40/100. Relapse risk prediction model: 18% (Low Risk).
            </p>
            <p>
              <strong className="text-purple-300">Assessment:</strong> High engagement with CBT urge surfing tools. Strong family caregiver support network (Sarah Jenkins).
            </p>
            <p>
              <strong className="text-emerald-300">Plan:</strong> Continue daily voice companion check-ins, complete weekly CBT reflection journal, maintain current Geofence Smart Safety Zones.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // 3. SESSION NOTES SUB-VIEW (Dedicated for activeTab === 'notes')
  if (activeTab === 'notes') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BookOpen className="text-purple-400" /> Therapy Session Progress Notes
          </h2>
          <p className="text-xs text-slate-300 mt-1">Immutable progress notes and therapeutic evaluations for your caseload.</p>
        </div>

        <div className="space-y-3">
          {sessions.map((s) => (
            <div key={s.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white text-sm">{s.patient} ({s.id})</span>
                <span className="badge-purple text-[10px]">{s.time}</span>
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

  // 4. FOLLOW-UP TASKS SUB-VIEW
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

  // 5. THERAPY TIMELINE SUB-VIEW
  if (activeTab === 'timeline') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-blue-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <History className="text-blue-400" /> Therapy Longitudinal Timeline
          </h2>
          <p className="text-xs text-slate-300 mt-1">Chronological history of therapy milestones and clinical interventions.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          {[
            { date: '2026-07-25 14:00', title: 'CBT Trigger Management Session', patient: 'Alex Jenkins', note: 'Reviewed 4-7-8 breathing and urge surfing' },
            { date: '2026-07-23 11:30', title: 'Workplace Stress Intervention', patient: 'Marcus Brody', note: 'Assigned cognitive restructuring worksheet' },
            { date: '2026-07-21 10:00', title: '90-Day Sobriety Milestone Review', patient: 'Elena Rostova', note: 'Optimal maintenance plan verified' }
          ].map((item, idx) => (
            <div key={idx} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl text-xs space-y-1">
              <div className="flex justify-between items-center">
                <span className="font-bold text-white">{item.title}</span>
                <span className="text-[10px] font-mono text-teal-400">{item.date}</span>
              </div>
              <p className="text-slate-300">Patient: {item.patient}</p>
              <p className="text-[11px] text-slate-400 font-mono">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // DEFAULT: Therapy Dashboard View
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
