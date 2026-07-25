import React, { useState, useEffect } from 'react';
import { Users, Shield, FileText, Activity, AlertTriangle, TrendingUp, CheckCircle2, Lock, Eye, X, Heart, Zap, Layers, Download, Check, Plus, UserPlus } from 'lucide-react';
import { AegisStorage } from '../lib/storage';

export default function AdminAnalytics() {
  const demoPatients = [
    { 
      id: 'P-104', 
      name: 'Alex Jenkins', 
      risk: 'Low (18%)', 
      score: 88, 
      status: 'Stable', 
      counsellor: 'Dr. Vance', 
      lastActive: '10m ago',
      hrv: '62 ms',
      sleep: '7.5 hrs',
      stress: '40/100',
      craving: '35/100',
      milestone: '42 Days Continuous Sobriety',
      isDemo: true,
      notes: [
        { date: '2026-07-24', author: 'Dr. Vance', note: 'Patient reports mild craving spike during evening commute. Recommended CBT 4-7-8 somatic grounding exercise.' },
        { date: '2026-07-20', author: 'Sarah Miller, LMFT', note: 'Caregiver alignment session completed. Sarah Jenkins confirmed strong home support network.' }
      ]
    },
    { 
      id: 'P-109', 
      name: 'Marcus Brody', 
      risk: 'Elevated (58%)', 
      score: 42, 
      status: 'Early Intervention', 
      counsellor: 'Dr. Vance', 
      lastActive: '1h ago',
      hrv: '41 ms',
      sleep: '5.0 hrs',
      stress: '72/100',
      craving: '68/100',
      milestone: '14 Days Sobriety',
      isDemo: true,
      notes: [
        { date: '2026-07-23', author: 'Dr. Vance', note: 'Cortisol stress elevated due to workplace trigger. Initiated weekly check-in.' }
      ]
    },
    { 
      id: 'P-112', 
      name: 'Elena Rostova', 
      risk: 'Low (12%)', 
      score: 94, 
      status: 'Stable', 
      counsellor: 'Sarah Miller, LMFT', 
      lastActive: '3h ago',
      hrv: '78 ms',
      sleep: '8.2 hrs',
      stress: '20/100',
      craving: '15/100',
      milestone: '90 Days Sobriety',
      isDemo: true,
      notes: [
        { date: '2026-07-21', author: 'Sarah Miller, LMFT', note: '90-Day sobriety milestone achieved! Patient in optimal maintenance stage.' }
      ]
    },
    { 
      id: 'P-115', 
      name: 'David Kim', 
      risk: 'High (76%)', 
      score: 24, 
      status: 'Crisis Agent Triggered', 
      counsellor: 'Dr. Vance', 
      lastActive: '2m ago',
      hrv: '28 ms',
      sleep: '3.5 hrs',
      stress: '90/100',
      craving: '85/100',
      milestone: '5 Days Sobriety',
      isDemo: true,
      notes: [
        { date: '2026-07-25', author: 'AI Crisis Engine', note: '🚨 Zero-Typing Emergency SOS triggered. Dispatched SAMHSA 988 lifeline payload.' }
      ]
    }
  ];

  const [savedUserPatients, setSavedUserPatients] = useState([]);
  const [selectedPatientChart, setSelectedPatientChart] = useState(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  
  // New Patient Form State
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientRisk, setNewPatientRisk] = useState('Low (15%)');
  const [newPatientCounsellor, setNewPatientCounsellor] = useState('Dr. Vance');
  const [notice, setNotice] = useState('');

  // Load persistent user patients on mount
  useEffect(() => {
    const loaded = AegisStorage.getSavedPatients();
    setSavedUserPatients(loaded);
  }, []);

  const patientCohort = [...savedUserPatients, ...demoPatients];

  const auditLogs = [
    { id: 'AUD-9021', actor: 'Dr. Vance (Physician)', action: 'PHI Record Access (Alex Jenkins)', timestamp: '2026-07-25 10:14:02', result: 'AUTHORIZED (HIPAA Token RLS)' },
    { id: 'AUD-9022', actor: 'AI Crisis Agent Engine', action: 'SAMHSA 988 Dispatch Event (David Kim)', timestamp: '2026-07-25 10:32:15', result: 'SUCCESSFUL DISPATCH' },
    { id: 'AUD-9023', actor: 'Sarah Jenkins (Caregiver)', action: 'Patient Safety Status Query', timestamp: '2026-07-25 10:35:00', result: 'AUTHORIZED (RBAC Role: Caregiver)' }
  ];

  // Add New Patient to Cohort
  const handleAddNewPatient = () => {
    if (!newPatientName.trim()) return;

    const newP = {
      id: `P-${116 + savedUserPatients.length}`,
      name: newPatientName,
      risk: newPatientRisk,
      score: newPatientRisk.includes('High') ? 35 : newPatientRisk.includes('Elevated') ? 55 : 85,
      status: newPatientRisk.includes('High') ? 'Crisis Agent Triggered' : newPatientRisk.includes('Elevated') ? 'Early Intervention' : 'Stable',
      counsellor: newPatientCounsellor,
      lastActive: 'Just now',
      hrv: '65 ms',
      sleep: '7.0 hrs',
      stress: '35/100',
      craving: '25/100',
      milestone: '1 Day Sobriety',
      notes: [
        { date: new Date().toISOString().split('T')[0], author: 'Dr. Vance', note: 'Initial clinical intake completed. Patient onboarded to Aegis platform.' }
      ]
    };

    const updated = AegisStorage.savePatient(newP);
    setSavedUserPatients(updated);
    setNewPatientName('');
    setShowAddPatientModal(false);
    setNotice(`✓ Added new patient ${newP.name} (${newP.id}) to clinical queue! Saved to database.`);
    setTimeout(() => setNotice(''), 3500);
  };

  // Add Clinical Note to Selected Patient Record
  const handleAddNoteToPatient = () => {
    if (!newNoteText.trim() || !selectedPatientChart) return;

    const createdNote = {
      date: new Date().toISOString().split('T')[0],
      author: 'Dr. Vance (Attending)',
      note: newNoteText
    };

    const updatedNotes = [createdNote, ...(selectedPatientChart.notes || [])];
    const updatedPatient = { ...selectedPatientChart, notes: updatedNotes };

    setSelectedPatientChart(updatedPatient);
    const updatedSaved = AegisStorage.updatePatientNotes(selectedPatientChart.id, createdNote);
    setSavedUserPatients(updatedSaved);
    setNewNoteText('');
    setNotice('✓ Added clinical progress note to patient chart! Saved to database.');
    setTimeout(() => setNotice(''), 3000);
  };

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
            Real-time population risk stratification, add new patients, chart viewer, and HIPAA access logs.
          </p>
        </div>

        <button 
          onClick={() => setShowAddPatientModal(!showAddPatientModal)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-teal-600/30"
        >
          <UserPlus size={16} /> Add Patient to Cohort
        </button>
      </div>

      {/* Global Action Toast Notice */}
      {notice && (
        <div className="p-3 bg-teal-950/90 border border-teal-500/50 rounded-xl text-xs text-teal-200 flex items-center gap-2 font-mono shadow-md">
          <Check size={16} className="text-teal-400 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Add New Patient Modal Drawer */}
      {showAddPatientModal && (
        <div className="p-5 bg-slate-900/95 border border-teal-500/50 rounded-2xl space-y-4 shadow-2xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-2">
              <UserPlus size={14} /> Onboard New Clinical Patient
            </h3>
            <button onClick={() => setShowAddPatientModal(false)} className="text-slate-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Patient Full Name</label>
              <input 
                type="text" 
                placeholder="e.g. Rachel Green" 
                value={newPatientName}
                onChange={(e) => setNewPatientName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Initial Risk Stratification</label>
              <select 
                value={newPatientRisk}
                onChange={(e) => setNewPatientRisk(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white font-bold"
              >
                <option value="Low (15%)">Low Risk (15%)</option>
                <option value="Elevated (55%)">Elevated Risk (55%)</option>
                <option value="High (78%)">High Crisis Risk (78%)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Attending Physician / Counsellor</label>
              <select 
                value={newPatientCounsellor}
                onChange={(e) => setNewPatientCounsellor(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Dr. Vance">Dr. Vance (Physician)</option>
                <option value="Sarah Miller, LMFT">Sarah Miller, LMFT</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <button onClick={() => setShowAddPatientModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs">Cancel</button>
            <button onClick={handleAddNewPatient} className="px-5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs">Save Patient to Queue</button>
          </div>
        </div>
      )}

      {/* Top Clinical Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Active Monitored Cohort</p>
          <h3 className="text-3xl font-black text-white font-mono mt-1">{144 + patientCohort.length}</h3>
          <p className="text-[11px] text-teal-400 mt-1">94% Active Engagement</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">High Risk Escalations</p>
          <h3 className="text-3xl font-black text-rose-400 font-mono mt-1">
            {patientCohort.filter(p => p.risk.includes('High')).length}
          </h3>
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
            <Users size={16} className="text-indigo-400" /> Patient Risk Stratification Queue ({patientCohort.length} Patients)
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
                    <button 
                      onClick={() => setSelectedPatientChart(p)}
                      className="px-3 py-1 bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-500/40 rounded text-[11px] font-semibold transition flex items-center gap-1 shadow-sm"
                    >
                      <Eye size={12} /> View Chart ({p.notes ? p.notes.length : 0} Notes)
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

      {/* Patient Clinical Chart Modal Overlay */}
      {selectedPatientChart && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-2xl w-full p-6 rounded-2xl border border-teal-500/40 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="badge-teal text-[10px]">CLINICAL CHART #{selectedPatientChart.id}</span>
                  <span className="text-xs font-mono text-emerald-400">{selectedPatientChart.milestone}</span>
                </div>
                <h3 className="text-xl font-black text-white">{selectedPatientChart.name}</h3>
                <p className="text-xs text-slate-400">Attending: {selectedPatientChart.counsellor} • Status: {selectedPatientChart.status}</p>
              </div>

              <button 
                onClick={() => setSelectedPatientChart(null)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Biometric Vectors Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Heart size={12} className="text-rose-400" /> HRV Vector
                </span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedPatientChart.hrv}</p>
              </div>

              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Layers size={12} className="text-blue-400" /> REM Sleep
                </span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedPatientChart.sleep}</p>
              </div>

              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Activity size={12} className="text-purple-400" /> Cortisol Stress
                </span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedPatientChart.stress}</p>
              </div>

              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center gap-1">
                  <Zap size={12} className="text-amber-400" /> Craving Index
                </span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedPatientChart.craving}</p>
              </div>
            </div>

            {/* Add Clinical Note Section */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Add Clinical Progress Note</h4>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter physician note or intervention plan..." 
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white"
                />
                <button 
                  onClick={handleAddNoteToPatient}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-1 transition shrink-0"
                >
                  <Plus size={14} /> Add Note
                </button>
              </div>

              {/* Progress Notes Timeline */}
              <div className="space-y-2 mt-3">
                {selectedPatientChart.notes && selectedPatientChart.notes.map((n, idx) => (
                  <div key={idx} className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-xs space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-bold text-teal-300">{n.author}</span>
                      <span className="font-mono text-slate-500">{n.date}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{n.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Chart Modal Footer Actions */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                <Lock size={12} className="text-emerald-400" /> AES-256 RLS Chart Encrypted
              </span>
              <button 
                onClick={() => setSelectedPatientChart(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl transition"
              >
                Close Chart
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
