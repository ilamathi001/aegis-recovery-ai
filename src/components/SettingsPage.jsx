import React, { useState } from 'react';
import { Shield, Lock, Watch, Eye, Key, Database, Cpu, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const [piiScrubbing, setPiiScrubbing] = useState(true);
  const [samhsaAutoEscalation, setSamhsaAutoEscalation] = useState(true);
  const [appleWatchConnected, setAppleWatchConnected] = useState(true);
  const [ouraRingConnected, setOuraRingConnected] = useState(true);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-teal flex items-center gap-1">
              <Shield size={12} /> HIPAA & ZERO-TRUST SECURITY
            </span>
            <span className="text-xs font-mono text-slate-400">AES-256 GCM Key Engine</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Platform Settings & Wearable Integration</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Manage your HIPAA privacy controls, PII masking rules, biometric wearable streaming, and data export.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Security & Privacy Settings */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Lock size={16} className="text-teal-400" /> Privacy & Guardrail Configuration
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between">
              <div>
                <p className="font-bold text-white">Automatic PII / PHI Masking</p>
                <p className="text-[10px] text-slate-400">Scrub names, SSN, and locations before LLM processing.</p>
              </div>
              <button 
                onClick={() => setPiiScrubbing(!piiScrubbing)}
                className={`px-3 py-1 rounded font-bold transition ${piiScrubbing ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-500'}`}
              >
                {piiScrubbing ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>

            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between">
              <div>
                <p className="font-bold text-white">SAMHSA 988 Crisis Auto-Escalation</p>
                <p className="text-[10px] text-slate-400">Allow zero-typing SOS to ping crisis hotlines automatically.</p>
              </div>
              <button 
                onClick={() => setSamhsaAutoEscalation(!samhsaAutoEscalation)}
                className={`px-3 py-1 rounded font-bold transition ${samhsaAutoEscalation ? 'bg-teal-600 text-white' : 'bg-slate-800 text-slate-500'}`}
              >
                {samhsaAutoEscalation ? 'ENABLED' : 'DISABLED'}
              </button>
            </div>
          </div>
        </div>

        {/* Wearable Integrations */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Watch size={16} className="text-purple-400" /> Biometric Wearable Sync
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 text-white rounded-lg"><Watch size={18} /></div>
                <div>
                  <p className="font-bold text-white">Apple Watch HealthKit</p>
                  <p className="text-[10px] text-slate-400">Streaming HRV, Heart Rate, & Sleep Metrics</p>
                </div>
              </div>
              <span className="badge-teal">CONNECTED</span>
            </div>

            <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 text-purple-400 rounded-lg"><Cpu size={18} /></div>
                <div>
                  <p className="font-bold text-white">Oura Ring Horizon</p>
                  <p className="text-[10px] text-slate-400">Streaming Circadian Rhythm & Sleep Stages</p>
                </div>
              </div>
              <span className="badge-teal">CONNECTED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
