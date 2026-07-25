import React from 'react';
import { Users, Shield, FileText, Activity, AlertTriangle, TrendingUp, CheckCircle2, Lock, Eye } from 'lucide-react';

export default function AdminAnalytics() {
  const patientCohort = [
    { id: 'P-104', name: 'Alex Jenkins', risk: 'Low (18%)', score: 88, status: 'Stable', counsellor: 'Dr. Vance', lastActive: '10m ago' },
    { id: 'P-109', name: 'Marcus Brody', risk: 'Elevated (58%)', score: 42, status: 'Early Intervention', counsellor: 'Dr. Vance', lastActive: '1h ago' },
    { id: 'P-112', name: 'Elena Rostova', risk: 'Low (12%)', score: 94, status: 'Stable', counsellor: 'Sarah Miller, LMFT', lastActive: '3h ago' },
    { id: 'P-115', name: 'David Kim', risk: 'High (76%)', score: 24, status: 'Crisis Agent Triggered', counsellor: 'Dr. Vance', lastActive: '2m ago' }
  ];

  const auditLogs = [
    { id: 'AUD-9021', actor: 'Dr. Vance (Physician)', action: 'PHI Record Access (Alex Jenkins)', timestamp: '2026-07-25 10:14:02', result: 'AUTHORIZED (HIPAA Token RLS)' },
    { id: 'AUD-9022', actor: 'AI Crisis Agent Engine', action: 'SAMHSA 988 Dispatch Event (David Kim)', timestamp: '2026-07-25 10:32:15', result: 'SUCCESSFUL DISPATCH' },
    { id: 'AUD-9023', actor: 'Sarah Jenkins (Caregiver)', action: 'Patient Safety Status Query', timestamp: '2026-07-25 10:35:00', result: 'AUTHORIZED (RBAC Role: Caregiver)' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-indigo-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-purple flex items-center gap-1">
              <Shield size={12} /> CLINICAL & ADMINISTRATIVE PORTAL
            </span>
            <span className="text-xs font-mono text-slate-400">HIPAA Audit Compliance Ledger • Role: Attending Physician</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Population Health & Clinical Risk Dashboard</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Real-time population risk stratification, patient escalation queue, and immutable HIPAA access logs.
          </p>
        </div>
      </div>

      {/* Top Clinical Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Active Monitored Cohort</p>
          <h3 className="text-3xl font-black text-white font-mono mt-1">148</h3>
          <p className="text-[11px] text-teal-400 mt-1">94% Active Engagement</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">High Risk Escalations</p>
          <h3 className="text-3xl font-black text-rose-400 font-mono mt-1">3</h3>
          <p className="text-[11px] text-rose-400 mt-1">Immediate Intervention Required</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Cohort Avg Recovery Score</p>
          <h3 className="text-3xl font-black text-emerald-400 font-mono mt-1">81.4</h3>
          <p className="text-[11px] text-emerald-400 mt-1">+4.2% vs Last Month</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Relapse Prevention Rate</p>
          <h3 className="text-3xl font-black text-indigo-400 font-mono mt-1">89.2%</h3>
          <p className="text-[11px] text-indigo-400 mt-1">Zero-Typing SOS Efficacy</p>
        </div>
      </div>

      {/* Patient Escalation Queue Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Users size={16} className="text-indigo-400" /> Patient Risk Stratification Queue
          </h3>
          <span className="badge-teal">REAL-TIME CLINICAL SYNC</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">Patient ID & Name</th>
                <th className="py-3 px-3">Relapse Risk Vector</th>
                <th className="py-3 px-3">Recovery Score</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">Attending Counsellor</th>
                <th className="py-3 px-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {patientCohort.map((p) => (
                <tr key={p.id} className="hover:bg-slate-900/60 transition">
                  <td className="py-3 px-3">
                    <p className="font-bold text-white">{p.name}</p>
                    <span className="text-[10px] font-mono text-slate-500">{p.id}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`font-mono font-bold ${
                      p.risk.includes('High') ? 'text-rose-400' : p.risk.includes('Elevated') ? 'text-amber-400' : 'text-emerald-400'
                    }`}>
                      {p.risk}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-slate-200">{p.score}/100</td>
                  <td className="py-3 px-3">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      p.status.includes('Crisis') ? 'bg-rose-950 text-rose-300 border border-rose-800' :
                      p.status.includes('Intervention') ? 'bg-amber-950 text-amber-300 border border-amber-800' :
                      'bg-emerald-950 text-emerald-300 border border-emerald-800'
                    }`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{p.counsellor}</td>
                  <td className="py-3 px-3">
                    <button className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 rounded text-[11px] font-semibold transition flex items-center gap-1">
                      <Eye size={12} /> Chart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* HIPAA Immutable Audit Log Trail */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Lock size={16} className="text-emerald-400" /> Immutable HIPAA Access & Audit Ledger
          </h3>
          <span className="badge-purple">AES-256 RLS VERIFIED</span>
        </div>

        <div className="space-y-2">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl text-xs font-mono flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">{log.id}</span>
                <span className="text-slate-300">{log.actor}</span>
                <span className="text-slate-500">→</span>
                <span className="text-slate-200">{log.action}</span>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="text-slate-400">{log.timestamp}</span>
                <span className="badge-teal text-[10px]">{log.result}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
