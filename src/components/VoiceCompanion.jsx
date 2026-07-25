import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2, VolumeX, ShieldAlert, HeartHandshake, Sparkles, AlertCircle, Play, Pause } from 'lucide-react';

export default function VoiceCompanion({ onTriggerEmergency }) {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [aiSpeechText, setAiSpeechText] = useState('Hello Alex. I am your Aegis Voice Companion. How are you feeling right now? You can talk to me hands-free anytime.');
  const [detectedEmotion, setDetectedEmotion] = useState('Calm / Neutral');
  const [crisisKeywordsDetected, setCrisisKeywordsDetected] = useState(false);

  // Simulated Voice Prompts
  const quickVoicePrompts = [
    "I am feeling a strong urge right now...",
    "Can you talk me through a grounding breathing exercise?",
    "I had a hard day at work and need to vent.",
    "Emergency! I need help immediately!"
  ];

  // Handle Voice Trigger Simulation
  const handleVoiceInput = (text) => {
    setTranscript(text);
    setIsListening(false);
    
    // Crisis keyword detection logic
    const lower = text.toLowerCase();
    if (lower.includes('emergency') || lower.includes('urge') || lower.includes('relapse') || lower.includes('using') || lower.includes('help immediately')) {
      setCrisisKeywordsDetected(true);
      setDetectedEmotion('Elevated Anxiety / Risk Detected');
      setAiSpeechText("I hear that you are going through a intense moment right now. Remember that urges pass like waves. I am triggering our crisis protocol so you have instant support.");
      speakText("I hear that you are going through an intense moment right now. Remember that urges pass like waves. I am triggering our crisis protocol so you have instant support.");
    } else {
      setCrisisKeywordsDetected(false);
      setDetectedEmotion('Reflective / Open');
      setAiSpeechText(`Thank you for sharing that with me. It takes courage to speak openly. Let's take a deep breath together and focus on how far you've come today.`);
      speakText("Thank you for sharing that with me. It takes courage to speak openly. Let's take a deep breath together and focus on how far you've come today.");
    }
  };

  // Browser Speech Synthesis
  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setIsSpeaking(true);
      setTimeout(() => setIsSpeaking(false), 3000);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <div className="space-y-6">
      {/* Voice Companion Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-teal flex items-center gap-1">
              <Sparkles size={12} /> ZERO-TYPING VOICE ENGINE
            </span>
            <span className="text-xs font-mono text-slate-400">Whisper v3 + ElevenLabs Neural Audio</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Hands-Free AI Voice Companion</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Real-time vocal emotion analysis, crisis keyword detection, and compassionate de-escalation audio.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-slate-400 font-mono">Emotion Detection:</span>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            crisisKeywordsDetected ? 'bg-rose-950 text-rose-300 border border-rose-800 animate-pulse' : 'bg-teal-950 text-teal-300 border border-teal-800'
          }`}>
            {detectedEmotion}
          </span>
        </div>
      </div>

      {/* Main Microphone & Audio Wave Visualizer */}
      <div className="glass-panel p-8 rounded-2xl border border-slate-800 text-center flex flex-col items-center justify-center relative overflow-hidden">
        {/* Visual Waveform Ring */}
        <div className="relative mb-6">
          <div className={`w-36 h-36 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
            isListening ? 'border-rose-500 bg-rose-500/20 scale-110 shadow-2xl shadow-rose-500/50' :
            isSpeaking ? 'border-teal-400 bg-teal-500/20 scale-105 shadow-xl shadow-teal-500/40' :
            'border-slate-700 bg-slate-900/60'
          }`}>
            <button
              onClick={() => {
                if (isListening) {
                  setIsListening(false);
                } else {
                  setIsListening(true);
                  setTranscript('Listening...');
                  setTimeout(() => handleVoiceInput("I feel a strong craving coming on, I am getting overwhelmed."), 3500);
                }
              }}
              className={`w-24 h-24 rounded-full flex items-center justify-center transition ${
                isListening ? 'bg-rose-600 text-white animate-pulse' : 'bg-teal-600 hover:bg-teal-500 text-white shadow-lg'
              }`}
            >
              {isListening ? <MicOff size={36} /> : <Mic size={36} />}
            </button>
          </div>

          {/* Sound Wave Indicator Bars */}
          {(isListening || isSpeaking) && (
            <div className="flex items-center justify-center gap-1 mt-4">
              <span className="wave-bar" style={{ animationDelay: '0s' }}></span>
              <span className="wave-bar" style={{ animationDelay: '0.2s' }}></span>
              <span className="wave-bar" style={{ animationDelay: '0.4s' }}></span>
              <span className="wave-bar" style={{ animationDelay: '0.1s' }}></span>
              <span className="wave-bar" style={{ animationDelay: '0.3s' }}></span>
            </div>
          )}
        </div>

        <h3 className="text-lg font-bold text-white mb-1">
          {isListening ? 'Listening to your voice...' : isSpeaking ? 'Aegis Companion Speaking...' : 'Tap Mic to Start Hands-Free Session'}
        </h3>
        <p className="text-xs text-slate-400 max-w-md mb-6">
          Speak naturally. Aegis automatically senses stress patterns, pauses, and urgent requests for help.
        </p>

        {/* Live Audio Transcript Box */}
        <div className="w-full max-w-xl bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-left space-y-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">You Said (STT Transcription):</span>
            <p className="text-xs font-mono text-slate-200 min-h-[20px]">
              {transcript || <span className="text-slate-600 italic">No input recorded yet. Tap microphone or select a prompt below...</span>}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] uppercase font-bold text-teal-400">Aegis Response (TTS Output):</span>
              {isSpeaking ? (
                <button onClick={stopSpeaking} className="text-[11px] text-rose-400 hover:underline flex items-center gap-1">
                  <VolumeX size={12} /> Stop Audio
                </button>
              ) : (
                <button onClick={() => speakText(aiSpeechText)} className="text-[11px] text-teal-400 hover:underline flex items-center gap-1">
                  <Volume2 size={12} /> Replay Audio
                </button>
              )}
            </div>
            <p className="text-xs text-slate-300 italic font-sans leading-relaxed">
              "{aiSpeechText}"
            </p>
          </div>
        </div>

        {/* Crisis Escalation Prompt Banner if keywords detected */}
        {crisisKeywordsDetected && (
          <div className="w-full max-w-xl mt-4 bg-rose-950/40 border border-rose-500/40 rounded-xl p-4 text-left flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShieldAlert size={24} className="text-rose-400 animate-pulse" />
              <div>
                <h4 className="text-xs font-bold text-rose-300">Vocal Stress Crisis Detected</h4>
                <p className="text-[11px] text-slate-300">Zero-typing emergency intervention ready for launch.</p>
              </div>
            </div>
            <button 
              onClick={onTriggerEmergency}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-xs transition"
            >
              Open Emergency SOS
            </button>
          </div>
        )}
      </div>

      {/* Preset Voice Test Prompts */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Quick Voice Simulations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {quickVoicePrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleVoiceInput(prompt)}
              className="p-3 bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-teal-500/30 rounded-xl text-xs text-slate-300 text-left transition flex items-center justify-between"
            >
              <span>"{prompt}"</span>
              <Mic size={14} className="text-slate-500 shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
