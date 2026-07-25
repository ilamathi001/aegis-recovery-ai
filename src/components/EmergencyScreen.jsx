import React, { useState, useEffect } from 'react';
import { AlertTriangle, PhoneCall, Navigation, ShieldCheck, Heart, Volume2, X, CheckCircle2, UserCheck, Activity } from 'lucide-react';

export default function EmergencyScreen({ onClose }) {
  const [countdown, setCountdown] = useState(5);
  const [isTriggered, setIsTriggered] = useState(false);
  const [silentMode, setSilentMode] = useState(false);
  const [breathPhase, setBreathPhase] = useState('Inhale');
  const [gpsLocation, setGpsLocation] = useState({ lat: '37.7749 N', lng: '-122.4194 W', address: 'Market St & 5th St, San Francisco, CA' });
  const [escalationSteps, setEscalationSteps] = useState([
    { step: 'SAMHSA 988 Crisis Lifeline Notified', status: 'pending', detail: 'Connecting to specialized SUD crisis counselor...' },
    { step: 'Primary Caregiver Alerted', status: 'pending', detail: 'SMS & Push dispatched to Sarah Jenkins (Wife)' },
    { step: 'GPS Live Location Shared', status: 'pending', detail: 'Encrypted geo-payload broadcasted to trusted contact network' },
    { step: 'Zero-Typing Voice Grounding Activated', status: 'pending', detail: 'Calming audio agent initializing...' }
  ]);

  // Auto Countdown for Zero-Typing Emergency
  useEffect(() => {
    let timer;
    if (countdown > 0 && !isTriggered) {
      timer = setTimeout(() => setCountdown(prev => prev - 1), 1000);
    } else if (countdown === 0 && !isTriggered) {
      triggerEmergency();
    }
    return () => clearTimeout(timer);
  }, [countdown, isTriggered]);

  // Breathing Guide Pulse Timer
  useEffect(() => {
    const breathTimer = setInterval(() => {
      setBreathPhase(prev => (prev === 'Inhale' ? 'Hold' : prev === 'Hold' ? 'Exhale' : 'Inhale'));
    }, 4000);
    return () => clearInterval(breathTimer);
  }, []);

  const triggerEmergency = () => {
    setIsTriggered(true);
    // Simulate step-by-step dispatch escalation
    setEscalationSteps(prev => prev.map((s, idx) => ({ ...s, status: idx === 0 ? 'active' : 'pending' })));

    setTimeout(() => {
      setEscalationSteps(prev => prev.map((s, idx) => idx <= 1 ? { ...s, status: 'complete' } : idx === 2 ? { ...s, status: 'active' } : s));
    }, 1500);

    setTimeout(() => {
      setEscalationSteps(prev => prev.map(s => ({ ...s, status: 'complete' })));
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className="max-w-2xl w-full glass-panel-emergency p-6 md:p-8 rounded-2xl relative border-2 border-rose-500/40 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rose-500/20 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl animate-pulse-emergency">
              <AlertTriangle size={28} />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                Zero-Typing Emergency SOS
                <span className="badge-rose text-xs">CRITICAL AGENT</span>
              </h2>
              <p className="text-xs md:text-sm text-slate-300">Automated Crisis Response & De-escalation Protocol</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-slate-400 hover:text-white bg-slate-900/60 rounded-lg hover:bg-slate-800 border border-slate-700 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/* Countdown Trigger Banner */}
        {!isTriggered ? (
          <div className="text-center py-6 bg-rose-950/40 border border-rose-500/30 rounded-xl mb-6">
            <p className="text-xs uppercase tracking-wider font-semibold text-rose-300 mb-2">Automated Crisis Dispatch In</p>
            <div className="text-6xl font-black text-rose-400 font-mono mb-4 tracking-tighter">
              00:0{countdown}
            </div>
            <p className="text-xs text-slate-300 max-w-md mx-auto mb-5">
              No typing needed. Emergency responders, your primary caregiver, and SAMHSA 988 lifeline will be automatically dispatched.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button 
                onClick={triggerEmergency}
                className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-sm shadow-lg shadow-rose-600/40 flex items-center gap-2 transition"
              >
                <PhoneCall size={18} />
                Dispatch Now (Immediate)
              </button>
              <button 
                onClick={onClose}
                className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-sm border border-slate-600 transition"
              >
                I am Safe (Cancel SOS)
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-950/30 border border-emerald-500/40 rounded-xl p-5 mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-lg">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-300">Emergency Protocol Active</h4>
                <p className="text-xs text-slate-300">Encrypted crisis dispatch payload transmitted successfully.</p>
              </div>
            </div>
            <span className="badge-teal">LIVE AGENT ACTIVE</span>
          </div>
        )}

        {/* Live Grounding & Breathing Assistant */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="glass-panel p-5 rounded-xl border border-slate-800 text-center flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-2 right-2 flex items-center gap-1 text-[11px] text-teal-400 bg-teal-950/60 px-2 py-0.5 rounded-full border border-teal-800/50">
              <Volume2 size={12} /> Live Voice Audio
            </div>
            <p className="text-xs text-slate-400 mb-2 font-medium">De-escalation Grounding Guide</p>
            <div className={`w-24 h-24 rounded-full flex items-center justify-center border-4 transition-all duration-1000 ${
              breathPhase === 'Inhale' ? 'border-teal-400 scale-110 bg-teal-500/20 shadow-lg shadow-teal-500/30' :
              breathPhase === 'Hold' ? 'border-amber-400 scale-105 bg-amber-500/20' :
              'border-rose-400 scale-95 bg-rose-500/10'
            }`}>
              <span className="text-base font-bold text-white tracking-wide">{breathPhase}</span>
            </div>
            <p className="text-xs text-slate-300 mt-3 font-mono">
              "Focus on your breath. You are safe. Help is on the way."
            </p>
          </div>

          <div className="glass-panel p-5 rounded-xl border border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Navigation size={14} className="text-rose-400" /> Live GPS Geo-Beacon
                </h4>
                <span className="text-[11px] text-emerald-400 font-mono">Precision: 4m</span>
              </div>
              <p className="text-sm font-semibold text-white mb-1">{gpsLocation.address}</p>
              <p className="text-xs font-mono text-slate-400 mb-3">{gpsLocation.lat}, {gpsLocation.lng}</p>
            </div>
            
            <div className="flex items-center justify-between border-t border-slate-800 pt-3">
              <span className="text-xs text-slate-400">Silent SOS Mode</span>
              <button 
                onClick={() => setSilentMode(!silentMode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
                  silentMode ? 'bg-purple-600/30 text-purple-300 border-purple-500/50' : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {silentMode ? 'Silent Beacon ON' : 'Enable Silent SOS'}
              </button>
            </div>
          </div>
        </div>

        {/* Escalation Status Pipeline */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Automated Multi-Agent Escalation Queue</h4>
          {escalationSteps.map((step, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-xs">
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${
                  step.status === 'complete' ? 'bg-emerald-400 shadow-sm shadow-emerald-400' :
                  step.status === 'active' ? 'bg-amber-400 animate-ping' : 'bg-slate-700'
                }`} />
                <div>
                  <p className="font-semibold text-slate-200">{step.step}</p>
                  <p className="text-[11px] text-slate-400">{step.detail}</p>
                </div>
              </div>
              <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                step.status === 'complete' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' :
                step.status === 'active' ? 'bg-amber-950 text-amber-300 border border-amber-800' : 'bg-slate-800 text-slate-500'
              }`}>
                {step.status}
              </span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <a 
            href="tel:988" 
            className="flex-1 min-w-[180px] py-3 bg-rose-600/30 hover:bg-rose-600/40 text-rose-200 border border-rose-500/40 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <PhoneCall size={16} /> Direct Call SAMHSA (988)
          </a>
          <button 
            onClick={onClose}
            className="px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold border border-slate-700 transition"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
