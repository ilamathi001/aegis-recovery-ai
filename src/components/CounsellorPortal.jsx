import React, { useState } from 'react';
import { UserCheck, BookOpen, Calendar, MessageSquare, CheckCircle2, FileText, Clock, Sparkles } from 'lucide-react';

export default function CounsellorPortal() {
  const [sessions, setSessions] = useState([
    { id: 'SESS-101', patient: 'Alex Jenkins', topic: 'CBT Trigger Management & Urge Surfing', time: 'Today, 2:00 PM', status: 'Scheduled' },
    { id: 'SESS-102', patient: 'Marcus Brody', topic: 'Relapse Prevention & Environmental Cues', time: 'Today, 4:30 PM', status: 'In Review' },
    { id: 'SESS-103', patient: 'Elena Rostova', topic: 'Post-Milestone Sobriety Maintenance', time: 'Tomorrow, 10:00 AM', status: 'Scheduled' }
  ]);

  const [homeworkReviews, setHomeworkReviews] = useState([
    { id: 'HW-501', patient: 'Alex Jenkins', assignment: '4-7-8 Somatic Grounding Log', sentiment: 'Positive (+0.88)', status: 'Approved' },
    { id: 'HW-502', patient: 'Marcus Brody', assignment: 'Cognitive Restructuring Worksheet', sentiment: 'Needs Follow-up (+0.42)', status: 'Pending Review' }
  ]);

  return (
    <div className="space-y-6">
      {/* Counsellor Portal Header */}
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

      {/* Grid: Upcoming Sessions & Homework Reviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Telehealth & Therapy Sessions */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Calendar size={16} className="text-teal-400" /> Active Therapy & Telehealth Schedule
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
                <button className="px-3 py-1.5 bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-500/40 rounded-lg text-xs font-semibold transition">
                  Launch Session
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* CBT Homework & Journal Reviews */}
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
                  <button className="text-teal-400 hover:underline font-bold">Review & Feedback →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
