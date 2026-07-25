import React from 'react';
import { History, ShieldCheck, Zap, Heart, Award, ChevronRight, Activity, Bell } from 'lucide-react';

export default function BehaviourTimeline() {
  const events = [
    {
      id: 1,
      date: 'Today, 10:15 AM',
      type: 'intervention',
      title: 'Automated Somatic Grounding Session',
      desc: 'Voice Companion completed a 4-7-8 breathing protocol following elevated stress detection.',
      impact: 'Craving index dropped from 65 -> 28',
      iconColor: 'bg-teal-500/20 text-teal-400'
    },
    {
      id: 2,
      date: 'Yesterday, 6:00 PM',
      type: 'milestone',
      title: 'Sobriety Milestone: 40 Days Continuous',
      desc: 'Achieved 40 days without substance relapse. Verified by care network.',
      impact: 'Earned "Resilience Pathfinder" Badge',
      iconColor: 'bg-emerald-500/20 text-emerald-400'
    },
    {
      id: 3,
      date: 'July 22, 2026',
      type: 'geofence',
      title: 'Smart Safety Zone Reroute Triggered',
      desc: 'Geofence detector identified high-risk proximity. GPS auto-rerouted vehicle path.',
      impact: 'Prevented cue exposure to former trigger zone',
      iconColor: 'bg-amber-500/20 text-amber-400'
    },
    {
      id: 4,
      date: 'July 20, 2026',
      type: 'checkin',
      title: 'Counsellor Clinical Telehealth Sync',
      desc: 'Dr. Marcus Vance reviewed digital twin metrics and adjusted CBT practice schedule.',
      impact: 'Clinical treatment plan updated',
      iconColor: 'bg-purple-500/20 text-purple-400'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-teal flex items-center gap-1">
              <Activity size={12} /> PREDICTIVE INTERVENTION TIMELINE
            </span>
            <span className="text-xs font-mono text-slate-400">Behavioral Anomaly & Milestone Tracking</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Continuous Recovery Behaviour Timeline</h2>
          <p className="text-xs md:text-sm text-slate-300">
            A chronologically indexed record of digital twin interventions, craving spikes, biometrics, and milestones.
          </p>
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="glass-panel p-6 md:p-8 rounded-2xl border border-slate-800">
        <div className="relative border-l-2 border-slate-800 ml-4 space-y-8">
          {events.map((evt) => (
            <div key={evt.id} className="relative pl-8 group">
              {/* Dot Icon */}
              <div className={`absolute -left-[17px] top-0 p-2 rounded-xl ${evt.iconColor} border border-slate-800 shadow-md group-hover:scale-110 transition`}>
                <Zap size={16} />
              </div>

              <div className="bg-slate-900/60 border border-slate-800 group-hover:border-teal-500/40 p-5 rounded-2xl transition space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2">
                  <span className="text-xs font-bold text-white text-base">{evt.title}</span>
                  <span className="text-[11px] font-mono text-slate-400">{evt.date}</span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans">{evt.desc}</p>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="badge-teal text-[10px] font-mono">{evt.impact}</span>
                  <span className="text-[11px] text-slate-500 flex items-center gap-1">
                    Logged to Encrypted Ledger <ChevronRight size={12} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
