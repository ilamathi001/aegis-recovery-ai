import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, FileText, Activity, AlertTriangle, TrendingUp, CheckCircle2, Lock, 
  Eye, X, Heart, Zap, Layers, Download, Check, Plus, UserPlus, Cpu, Calendar, BarChart2, FileSpreadsheet, Search, Filter
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

import { AegisStorage } from '../../lib/storage';
import EmptyState from '../common/EmptyState';

export default function DoctorDashboardView({ activeTab, onSelectTab, showToast }) {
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
      notes: [
        { date: '2026-07-25', author: 'AI Crisis Engine', note: '🚨 Zero-Typing Emergency SOS triggered. Dispatched SAMHSA 988 lifeline payload.' }
      ]
    }
  ];

  const [savedPatients, setSavedPatients] = useState([]);
  const [selectedChart, setSelectedChart] = useState(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // New Patient Form
  const [newPatientName, setNewPatientName] = useState('');
  const [newPatientRisk, setNewPatientRisk] = useState('Low (15%)');
  const [newPatientCounsellor, setNewPatientCounsellor] = useState('Dr. Vance');

  useEffect(() => {
    const loaded = AegisStorage.getSavedPatients();
    setSavedPatients(loaded);
  }, []);

  const cohort = [...savedPatients, ...demoPatients];
  const highRiskCohort = cohort.filter(p => p.risk.includes('High') || p.risk.includes('Elevated'));

  const filteredCohort = cohort.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.status.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.counsellor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddPatient = () => {
    if (!newPatientName.trim()) return;
    const newP = {
      id: `P-${116 + savedPatients.length}`,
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
      notes: [{ date: new Date().toISOString().split('T')[0], author: 'Dr. Vance', note: 'Initial clinical intake completed.' }]
    };

    const updated = AegisStorage.savePatient(newP);
    setSavedPatients(updated);
    setNewPatientName('');
    setShowAddModal(false);
    showToast({ title: 'Patient Onboarded', message: `Added ${newP.name} (${newP.id}) to clinical queue.`, type: 'success' });
  };

  const handleAddNote = () => {
    if (!newNoteText.trim() || !selectedChart) return;
    const note = { date: new Date().toISOString().split('T')[0], author: 'Dr. Vance (Attending)', note: newNoteText };
    const updatedNotes = [note, ...(selectedChart.notes || [])];
    const updatedPatient = { ...selectedChart, notes: updatedNotes };
    setSelectedChart(updatedPatient);
    const updatedSaved = AegisStorage.updatePatientNotes(selectedChart.id, note);
    setSavedPatients(updatedSaved);
    setNewNoteText('');
    showToast({ title: 'Clinical Note Added', message: 'Progress note added to patient chart.', type: 'success' });
  };

  // Distribution Chart Data
  const riskDistribution = [
    { name: 'Low Risk', value: cohort.filter(p => p.risk.includes('Low')).length, color: '#10b981' },
    { name: 'Elevated Risk', value: cohort.filter(p => p.risk.includes('Elevated')).length, color: '#f59e0b' },
    { name: 'High Risk', value: cohort.filter(p => p.risk.includes('High')).length, color: '#f43f5e' },
  ];

  // 1. PATIENT QUEUE SUB-VIEW (Dedicated for activeTab === 'queue')
  if (activeTab === 'queue') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge-teal flex items-center gap-1">
                <Users size={12} /> CLINICAL COHORT DIRECTORY
              </span>
              <span className="text-xs font-mono text-slate-400">{cohort.length} Total Patients Monitored</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Patient Queue & Cohort Directory</h2>
            <p className="text-xs md:text-sm text-slate-300">
              Filter patient roster, review risk stratification scores, and open electronic health charts.
            </p>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-teal-600/30 shrink-0"
          >
            <UserPlus size={16} /> Onboard New Patient
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center gap-3">
          <Search size={16} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search patient queue by name, ID, risk status, or counsellor..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:outline-none text-xs text-white w-full placeholder:text-slate-500"
          />
        </div>

        {/* Queue Table */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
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
                {filteredCohort.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-6 text-center text-slate-500 text-xs">
                      No patients match your search filter.
                    </td>
                  </tr>
                ) : (
                  filteredCohort.map((p) => (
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
                          onClick={() => setSelectedChart(p)}
                          className="px-3 py-1 bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-500/40 rounded text-[11px] font-semibold transition flex items-center gap-1"
                        >
                          <Eye size={12} /> Inspect Chart
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for Chart */}
        {selectedChart && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-panel max-w-2xl w-full p-6 rounded-2xl border border-teal-500/40 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="badge-teal text-[10px]">CLINICAL CHART #{selectedChart.id}</span>
                  <h3 className="text-xl font-black text-white mt-1">{selectedChart.name}</h3>
                  <p className="text-xs text-slate-400">Attending: {selectedChart.counsellor} • Status: {selectedChart.status}</p>
                </div>
                <button onClick={() => setSelectedChart(null)} className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg">
                  <X size={18} />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">HRV Vector</span>
                  <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.hrv}</p>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">REM Sleep</span>
                  <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.sleep}</p>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Cortisol Stress</span>
                  <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.stress}</p>
                </div>
                <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Craving Index</span>
                  <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.craving}</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-800">
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Add Physician Note</h4>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Enter physician note..." 
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <button 
                    onClick={handleAddNote}
                    className="px-4 py-2 bg-teal-600 text-white font-bold rounded-xl text-xs"
                  >
                    Add Note
                  </button>
                </div>

                <div className="space-y-2 mt-3">
                  {selectedChart.notes && selectedChart.notes.map((n, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-xs space-y-1">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-bold text-teal-300">{n.author}</span>
                        <span className="font-mono text-slate-500">{n.date}</span>
                      </div>
                      <p className="text-slate-300">{n.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 2. HIGH RISK PATIENTS SUB-VIEW
  if (activeTab === 'high_risk') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-rose-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <AlertTriangle className="text-rose-400" /> High-Risk Escalation Patient Queue
            </h2>
            <p className="text-xs text-slate-300 mt-1">Patients requiring immediate clinical intervention or SOS dispatch.</p>
          </div>
          <span className="badge-rose font-mono text-xs">{highRiskCohort.length} ESCALATED PATIENTS</span>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          {highRiskCohort.length === 0 ? (
            <EmptyState icon={CheckCircle2} title="No High Risk Patients" description="All monitored patients are in stable recovery stages." />
          ) : (
            highRiskCohort.map((p) => (
              <div key={p.id} className="p-4 bg-slate-900/80 border border-rose-500/30 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-white text-sm">{p.name}</span>
                    <span className="badge-rose text-[10px] font-mono">{p.id}</span>
                  </div>
                  <p className="text-rose-300 font-semibold">Risk: {p.risk} • Status: {p.status}</p>
                  <p className="text-slate-400 text-[11px] mt-1">Attending: {p.counsellor} • Last Active: {p.lastActive}</p>
                </div>
                <button 
                  onClick={() => setSelectedChart(p)}
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs shadow-lg transition"
                >
                  Inspect Chart
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // 3. AI DIAGNOSIS SUPPORT SUB-VIEW
  if (activeTab === 'diagnosis') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Cpu className="text-cyan-400" /> AI Diagnosis & Clinical Decision Support
          </h2>
          <p className="text-xs text-slate-300 mt-1">Gemini-powered clinical risk stratification engine based on biometric vectors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">AI Diagnostic Predictor</h3>
            <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-800 space-y-2 text-xs">
              <span className="badge-teal">GEMINI 1.5 PRO CLINICAL MODEL</span>
              <p className="text-slate-300 leading-relaxed pt-2">
                "Patient David Kim (P-115) exhibits a 48% reduction in HRV (28ms) coupled with severe REM sleep deprivation (3.5h). The machine learning model flags an 85% probability of acute craving within 12 hours. Immediate CBT phone consult recommended."
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Risk Stratification Breakdown</h3>
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={riskDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
                    {riskDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. RECOVERY REPORTS SUB-VIEW
  if (activeTab === 'reports') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FileSpreadsheet className="text-emerald-400" /> Clinical Recovery & Outcomes Reports
            </h2>
            <p className="text-xs text-slate-300 mt-1">Exportable HIPAA compliance summaries and cohort progress digests.</p>
          </div>
          <button 
            onClick={() => showToast({ title: 'Report Downloaded', message: 'Cohort_Outcomes_July_2026.pdf exported successfully.', type: 'success' })}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg"
          >
            <Download size={14} /> Download Clinical Digest
          </button>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3 text-xs">
          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex justify-between items-center">
            <div>
              <h4 className="font-bold text-white text-sm">Monthly Relapse Efficacy Digest (July 2026)</h4>
              <p className="text-slate-400">148 Monitored Patients • 89.2% Prevention Efficacy • 12 Zero-Typing SOS Events</p>
            </div>
            <span className="badge-teal text-[10px]">VERIFIED</span>
          </div>

          <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl flex justify-between items-center">
            <div>
              <h4 className="font-bold text-white text-sm">Quarterly SUD Recovery Outcome Summary (Q2 2026)</h4>
              <p className="text-slate-400">412 Total Cohort Patients • Avg Sobriety 64 Days • 0 Fatal Relapse Incidents</p>
            </div>
            <span className="badge-purple text-[10px]">ARCHIVED</span>
          </div>
        </div>
      </div>
    );
  }

  // 5. APPOINTMENT MANAGEMENT SUB-VIEW
  if (activeTab === 'appointments') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-amber-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="text-amber-400" /> Clinical Appointment Schedule
            </h2>
            <p className="text-xs text-slate-300 mt-1">Scheduled telehealth evaluations and clinical progress checks.</p>
          </div>
          <button className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold shadow-lg">
            + Schedule Appointment
          </button>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          {[
            { id: 1, name: 'David Kim', time: 'Today 3:00 PM', type: 'Crisis Follow-up Telehealth', status: 'Upcoming' },
            { id: 2, name: 'Marcus Brody', time: 'Tomorrow 11:30 AM', type: 'CBT Biometric Evaluation', status: 'Scheduled' },
            { id: 3, name: 'Alex Jenkins', time: 'Fri Jul 27, 2:00 PM', type: '45-Day Sobriety Milestone Check', status: 'Confirmed' },
          ].map((app) => (
            <div key={app.id} className="p-4 bg-slate-900/60 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-sm">{app.name}</h4>
                <p className="text-slate-300">{app.type}</p>
                <p className="text-[11px] text-amber-400 font-mono mt-0.5">{app.time}</p>
              </div>
              <span className="badge-teal text-[10px] uppercase font-bold">{app.status}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. CLINICAL ANALYTICS SUB-VIEW
  if (activeTab === 'analytics') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-purple-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart2 className="text-purple-400" /> Clinical Population Telemetry & Analytics
          </h2>
          <p className="text-xs text-slate-300 mt-1">Biometric risk trends and clinical outcome correlations across your cohort.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Cohort Recovery Score Distribution</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[
                { week: 'Week 1', score: 72 },
                { week: 'Week 2', score: 75 },
                { week: 'Week 3', score: 78 },
                { week: 'Week 4', score: 81.4 }
              ]}>
                <defs>
                  <linearGradient id="doctorScoreColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="week" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                <Area type="monotone" dataKey="score" stroke="#a855f7" fillOpacity={1} fill="url(#doctorScoreColor)" name="Cohort Avg Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  // DEFAULT: Doctor Clinical Dashboard Overview View
  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-indigo-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-purple flex items-center gap-1">
              <Shield size={12} /> CLINICAL & MEDICAL PORTAL
            </span>
            <span className="text-xs font-mono text-slate-400">HIPAA Audit Compliance Ledger • Role: Attending Physician</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Population Health & Clinical Risk Dashboard</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Real-time population risk stratification, patient queue management, and HIPAA-compliant patient charts.
          </p>
        </div>

        <button 
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-teal-600/30"
        >
          <UserPlus size={16} /> Add Patient to Cohort
        </button>
      </div>

      {/* Add Patient Modal */}
      {showAddModal && (
        <div className="p-5 bg-slate-900/95 border border-teal-500/50 rounded-2xl space-y-4 shadow-2xl">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-2">
              <UserPlus size={14} /> Onboard New Clinical Patient
            </h3>
            <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Patient Name</label>
              <input 
                type="text" 
                placeholder="e.g. Rachel Green" 
                value={newPatientName}
                onChange={(e) => setNewPatientName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Initial Risk</label>
              <select 
                value={newPatientRisk}
                onChange={(e) => setNewPatientRisk(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
              >
                <option value="Low (15%)">Low Risk (15%)</option>
                <option value="Elevated (55%)">Elevated Risk (55%)</option>
                <option value="High (78%)">High Risk (78%)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Attending Doctor</label>
              <input 
                type="text"
                value={newPatientCounsellor}
                onChange={(e) => setNewPatientCounsellor(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs">Cancel</button>
            <button onClick={handleAddPatient} className="px-5 py-2 bg-teal-600 text-white font-bold rounded-xl text-xs">Save Patient</button>
          </div>
        </div>
      )}

      {/* Top Clinical Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Monitored Cohort</p>
          <h3 className="text-3xl font-black text-white font-mono mt-1">{144 + cohort.length}</h3>
          <p className="text-[11px] text-teal-400 mt-1">94% Active Engagement</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">High Risk Escalations</p>
          <h3 className="text-3xl font-black text-rose-400 font-mono mt-1">{highRiskCohort.length}</h3>
          <p className="text-[11px] text-rose-400 mt-1">Action Needed</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Cohort Avg Recovery</p>
          <h3 className="text-3xl font-black text-emerald-400 font-mono mt-1">81.4</h3>
          <p className="text-[11px] text-emerald-400 mt-1">+4.2% vs Last Month</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <p className="text-xs font-semibold text-slate-400 uppercase">Prevention Efficacy</p>
          <h3 className="text-3xl font-black text-indigo-400 font-mono mt-1">89.2%</h3>
          <p className="text-[11px] text-indigo-400 mt-1">Zero-Typing SOS Efficacy</p>
        </div>
      </div>

      {/* Patient Queue Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Users size={16} className="text-indigo-400" /> Patient Risk Queue ({cohort.length} Patients)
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
              {cohort.map((p) => (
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
                      onClick={() => setSelectedChart(p)}
                      className="px-3 py-1 bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-500/40 rounded text-[11px] font-semibold transition flex items-center gap-1"
                    >
                      <Eye size={12} /> View Chart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Chart Modal */}
      {selectedChart && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-2xl w-full p-6 rounded-2xl border border-teal-500/40 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="badge-teal text-[10px]">CLINICAL CHART #{selectedChart.id}</span>
                <h3 className="text-xl font-black text-white mt-1">{selectedChart.name}</h3>
                <p className="text-xs text-slate-400">Attending: {selectedChart.counsellor} • Status: {selectedChart.status}</p>
              </div>
              <button onClick={() => setSelectedChart(null)} className="p-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-lg">
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold">HRV Vector</span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.hrv}</p>
              </div>
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold">REM Sleep</span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.sleep}</p>
              </div>
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Cortisol Stress</span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.stress}</p>
              </div>
              <div className="p-3 bg-slate-900/80 border border-slate-800 rounded-xl">
                <span className="text-slate-400 text-[10px] uppercase font-bold">Craving Index</span>
                <p className="text-lg font-bold text-white font-mono mt-1">{selectedChart.craving}</p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-800">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Add Physician Note</h4>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter physician note..." 
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
                <button 
                  onClick={handleAddNote}
                  className="px-4 py-2 bg-teal-600 text-white font-bold rounded-xl text-xs"
                >
                  Add Note
                </button>
              </div>

              <div className="space-y-2 mt-3">
                {selectedChart.notes && selectedChart.notes.map((n, idx) => (
                  <div key={idx} className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-xs space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="font-bold text-teal-300">{n.author}</span>
                      <span className="font-mono text-slate-500">{n.date}</span>
                    </div>
                    <p className="text-slate-300">{n.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
