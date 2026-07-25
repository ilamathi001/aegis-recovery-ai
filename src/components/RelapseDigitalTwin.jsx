import React, { useState, useEffect } from 'react';
import { Cpu, Activity, AlertTriangle, ShieldCheck, Heart, Zap, RefreshCw, Layers, TrendingUp, Info } from 'lucide-react';

export default function RelapseDigitalTwin() {
  // Biometric Digital Twin Vectors
  const [craving, setCraving] = useState(35); // 0-100
  const [sleep, setSleep] = useState(7.5); // Hours
  const [hrv, setHrv] = useState(62); // ms
  const [stress, setStress] = useState(40); // 0-100
  const [triggerProximity, setTriggerProximity] = useState(15); // %

  // Calculated Digital Twin State
  const [relapseRisk, setRelapseRisk] = useState(18); // %
  const [recoveryScore, setRecoveryScore] = useState(88); // 0-100
  const [simulatedOutlook, setSimulatedOutlook] = useState('Stable / High Resilience');

  // Recalculate Risk & Score on Slider Changes
  useEffect(() => {
    // Risk formula: Craving(0.35) + Stress(0.30) + Trigger(0.20) + (100 - HRV/1.2)*0.10 + (8 - Sleep)*5
    const computedRisk = Math.min(100, Math.max(0, Math.round(
      (craving * 0.35) +
      (stress * 0.30) +
      (triggerProximity * 0.20) +
      (Math.max(0, 80 - hrv) * 0.25) +
      (Math.max(0, 8 - sleep) * 4)
    )));

    const computedScore = Math.max(0, 100 - computedRisk);

    setRelapseRisk(computedRisk);
    setRecoveryScore(computedScore);

    if (computedRisk < 25) {
      setSimulatedOutlook('Optimal Resilience — Low Relapse Probability (<5%)');
    } else if (computedRisk < 55) {
      setSimulatedOutlook('Moderate Vulnerability — Early Micro-Intervention Recommended');
    } else {
      setSimulatedOutlook('High Relapse Risk — Crisis Prevention Agent & Caregiver Triggered');
    }
  }, [craving, sleep, hrv, stress, triggerProximity]);

  const resetToBaseline = () => {
    setCraving(20);
    setSleep(8.0);
    setHrv(75);
    setStress(25);
    setTriggerProximity(5);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Digital Twin Agent Status */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-teal flex items-center gap-1">
              <Cpu size={12} /> ML DIGITAL TWIN V4.2
            </span>
            <span className="text-xs font-mono text-slate-400">Sync: Apple Watch Series 9 & Oura Ring</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Relapse Risk Digital Twin</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Real-time biometric simulation & predictive neural behavior modeling for proactive intervention.
          </p>
        </div>

        <button 
          onClick={resetToBaseline}
          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
        >
          <RefreshCw size={14} /> Reset Biometric Baseline
        </button>
      </div>

      {/* Main Grid: Twin Score & Risk Visualizers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Recovery Gauge */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <h3 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-4">Daily Recovery Resilience Score</h3>
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* SVG Circular Gauge */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="rgba(30, 41, 59, 0.8)" strokeWidth="10" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                stroke={recoveryScore > 70 ? '#10b981' : recoveryScore > 45 ? '#f59e0b' : '#f43f5e'} 
                strokeWidth="10" 
                fill="transparent" 
                strokeDasharray="263.89" 
                strokeDashoffset={263.89 - (263.89 * recoveryScore) / 100}
                strokeLinecap="round"
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-white font-mono">{recoveryScore}</span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest mt-1">out of 100</span>
            </div>
          </div>

          <div className="mt-4 w-full pt-4 border-t border-slate-800 text-left">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-400">Predicted Relapse Risk:</span>
              <span className={`font-bold font-mono ${relapseRisk > 50 ? 'text-rose-400' : relapseRisk > 25 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {relapseRisk}% Risk
              </span>
            </div>
            <p className="text-[11px] text-slate-300 mt-1 font-medium bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
              {simulatedOutlook}
            </p>
          </div>
        </div>

        {/* Neural Vector Nodes / Digital Twin Canvas Visualizer */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} className="text-teal-400" /> Biometric Neural State Vectors
            </h3>
            <span className="badge-purple">LSTM Predictive Model v2</span>
          </div>

          {/* Interactive Simulation Sliders */}
          <div className="space-y-4">
            {/* Craving Index */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <Zap size={14} className="text-amber-400" /> Subjective Craving Intensity
                </span>
                <span className="text-amber-400 font-mono">{craving}/100</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={craving} 
                onChange={(e) => setCraving(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* HRV */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <Heart size={14} className="text-rose-400" /> Heart Rate Variability (HRV)
                </span>
                <span className="text-teal-400 font-mono">{hrv} ms</span>
              </div>
              <input 
                type="range" 
                min="20" 
                max="110" 
                value={hrv} 
                onChange={(e) => setHrv(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
            </div>

            {/* Stress */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <Activity size={14} className="text-purple-400" /> Cortisol / Stress Burden
                </span>
                <span className="text-purple-400 font-mono">{stress}/100</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={stress} 
                onChange={(e) => setStress(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Sleep */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <Layers size={14} className="text-blue-400" /> REM & Deep Sleep Duration
                </span>
                <span className="text-blue-400 font-mono">{sleep} hrs</span>
              </div>
              <input 
                type="range" 
                min="3" 
                max="10" 
                step="0.5"
                value={sleep} 
                onChange={(e) => setSleep(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>

            {/* Trigger Proximity */}
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span className="text-slate-300 flex items-center gap-1">
                  <AlertTriangle size={14} className="text-rose-400" /> High-Risk Geofence Proximity
                </span>
                <span className="text-rose-400 font-mono">{triggerProximity}%</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={triggerProximity} 
                onChange={(e) => setTriggerProximity(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-rose-500"
              />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Info size={12} className="text-teal-400" /> Dynamic weights updated every 15 min via continuous biometrics.
            </span>
            <span className="font-mono text-emerald-400">Auto-Mitigation Active</span>
          </div>
        </div>
      </div>

      {/* Recommended Predictive Interventions */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp size={16} className="text-teal-400" /> AI-Generated Micro-Interventions (Preventative Action Plan)
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900/60 border border-teal-500/30 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="badge-teal">COGNITIVE TASK</span>
              <span className="text-[10px] text-slate-400">Target: Craving Reduction</span>
            </div>
            <h4 className="text-sm font-bold text-white mb-1">Guided Urge Surfing Meditation</h4>
            <p className="text-xs text-slate-300 mb-3">5-minute voice-guided mindfulness session to ride out peak dopamine spikes.</p>
            <button className="w-full py-2 bg-teal-600/30 hover:bg-teal-600/50 text-teal-200 border border-teal-500/40 rounded-lg text-xs font-semibold transition">
              Launch Voice Guide
            </button>
          </div>

          <div className="bg-slate-900/60 border border-purple-500/30 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="badge-purple">SOCIAL SUPPORT</span>
              <span className="text-[10px] text-slate-400">Target: Stress Isolation</span>
            </div>
            <h4 className="text-sm font-bold text-white mb-1">Caregiver Peer Check-In</h4>
            <p className="text-xs text-slate-300 mb-3">Automated gentle prompt sent to Sarah (Sponsor/Caregiver) to initiate call.</p>
            <button className="w-full py-2 bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40 rounded-lg text-xs font-semibold transition">
              Ping Caregiver
            </button>
          </div>

          <div className="bg-slate-900/60 border border-amber-500/30 p-4 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="badge-amber">ENVIRONMENTAL</span>
              <span className="text-[10px] text-slate-400">Target: Geofence Risk</span>
            </div>
            <h4 className="text-sm font-bold text-white mb-1">Smart Safety Zone Reroute</h4>
            <p className="text-xs text-slate-300 mb-3">GPS navigation alternative avoiding 2 high-risk trigger zones during commute.</p>
            <button className="w-full py-2 bg-amber-600/30 hover:bg-amber-600/50 text-amber-200 border border-amber-500/40 rounded-lg text-xs font-semibold transition">
              Activate Safe Route
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
