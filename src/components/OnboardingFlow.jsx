import React, { useState } from 'react';
import { ShieldCheck, Heart, Target, Phone, User, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

export default function OnboardingFlow({ onComplete }) {
  const [step, setStep] = useState(1);
  const [substance, setSubstance] = useState('Alcohol Disorder');
  const [caregiverName, setCaregiverName] = useState('Sarah Jenkins');
  const [caregiverPhone, setCaregiverPhone] = useState('+1 (555) 234-5678');
  const [targetGoal, setTargetGoal] = useState('90 Days Clean & Resilient');

  return (
    <div className="max-w-2xl mx-auto glass-panel p-8 rounded-2xl border-2 border-teal-500/40 shadow-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div>
          <span className="badge-teal flex items-center gap-1 w-fit mb-1">
            <Sparkles size={12} /> PERSONALIZED RECOVERY PLANNER
          </span>
          <h2 className="text-xl font-bold text-white">Welcome to AegisRecovery AI</h2>
        </div>
        <span className="text-xs font-mono text-slate-400">Step {step} of 3</span>
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">1. Substance & Recovery Context</h3>
          <p className="text-xs text-slate-400">Select your primary substance focus so your GenAI coach customizes CBT protocols.</p>

          <div className="grid grid-cols-2 gap-3">
            {['Alcohol Disorder', 'Opioid Recovery', 'Stimulant / Cocaine', 'Cannabis / Nicotine', 'Polysubstance', 'Other / Gambling'].map((item) => (
              <button
                key={item}
                onClick={() => setSubstance(item)}
                className={`p-3 rounded-xl border text-xs font-semibold text-left transition ${
                  substance === item ? 'bg-teal-950/80 text-teal-300 border-teal-500' : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button 
            onClick={() => setStep(2)}
            className="w-full py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
          >
            Continue to Safety Network <ChevronRight size={16} />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">2. Primary Caregiver & SOS Contact</h3>
          <p className="text-xs text-slate-400">Who should receive automated SMS alerts during high-risk geofence or zero-typing crisis events?</p>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Caregiver / Sponsor Name</label>
              <input 
                type="text" 
                value={caregiverName}
                onChange={(e) => setCaregiverName(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl p-3 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Emergency Mobile Phone</label>
              <input 
                type="text" 
                value={caregiverPhone}
                onChange={(e) => setCaregiverPhone(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl p-3 text-xs text-white font-mono"
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(1)} className="px-4 py-3 bg-slate-800 text-slate-300 rounded-xl text-xs font-semibold">Back</button>
            <button onClick={() => setStep(3)} className="flex-1 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2">
              Set Recovery Target <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">3. Recovery Target & Baseline</h3>
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs space-y-2">
            <p className="text-slate-300"><strong className="text-white">Substance Track:</strong> {substance}</p>
            <p className="text-slate-300"><strong className="text-white">Primary Caregiver:</strong> {caregiverName} ({caregiverPhone})</p>
            <p className="text-slate-300"><strong className="text-white">Milestone Goal:</strong> {targetGoal}</p>
          </div>

          <button 
            onClick={onComplete}
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition"
          >
            <CheckCircle2 size={18} /> Launch Personal Aegis Platform
          </button>
        </div>
      )}
    </div>
  );
}
