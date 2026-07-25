import React, { useState } from 'react';
import { 
  Activity, AlertTriangle, Bot, Mic, Cpu, BookOpen, History, MapPin, 
  Users, Shield, Settings, Heart, Zap, PhoneCall, Sparkles, ChevronRight, LogOut, CheckCircle2, UserCheck, Lock, Info, FileText, Calendar, BarChart2, Bell
} from 'lucide-react';

import EmergencyScreen from './components/EmergencyScreen';
import RelapseDigitalTwin from './components/RelapseDigitalTwin';
import VoiceCompanion from './components/VoiceCompanion';
import RecoveryChat from './components/RecoveryChat';
import CaregiverDashboard from './components/CaregiverDashboard';
import AIJournal from './components/AIJournal';
import BehaviourTimeline from './components/BehaviourTimeline';
import SmartSafetyZones from './components/SmartSafetyZones';
import AdminAnalytics from './components/AdminAnalytics';
import CounsellorPortal from './components/CounsellorPortal';
import AdminPanel from './components/AdminPanel';
import OnboardingFlow from './components/OnboardingFlow';
import SettingsPage from './components/SettingsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userRole, setUserRole] = useState('Patient'); // Patient | Caregiver | Doctor | Counsellor | Admin
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [isOnboarding, setIsOnboarding] = useState(false);

  // Stats state for dashboard overview
  const recoveryDays = 42;
  const recoveryScore = 88;
  const relapseRisk = 18;

  // Role Demo Messages Specification
  const roleDemoMessages = {
    Patient: "Patient recovery journey-ai manage panrar. AI daily support kudukkudhu, mood analyse pannudhu, relapse prevent pannudhu.",
    Caregiver: "Caregiver patient progress-ai monitor pannalam. Emergency vandha immediate alert receive pannuvanga.",
    Doctor: "Doctor high-risk patients identify panni timely intervention plan pannuvanga.",
    Counsellor: "Counsellor patient emotional progress paathu personalized counselling provide pannuvanga.",
    Admin: "Admin complete platform-ai manage pannuvanga. Security, users, analytics ellam monitor pannuvanga."
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 via-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/25">
              <Activity className="text-white" size={22} />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-white flex items-center gap-2">
                Aegis<span className="text-teal-400">Recovery</span> AI
                <span className="badge-teal text-[10px]">HACKATHON EDITION</span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium">Multi-Modal SUD Recovery & Prevention Platform</p>
            </div>
          </div>

          {/* Quick Role Switcher Pill */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-900/90 border border-slate-800 p-1 rounded-xl text-xs">
            <span className="text-[10px] text-slate-500 font-semibold px-2 uppercase">Role:</span>
            {[
              { role: 'Patient', tab: 'dashboard' },
              { role: 'Caregiver', tab: 'caregiver' },
              { role: 'Doctor', tab: 'admin' },
              { role: 'Counsellor', tab: 'counsellor' },
              { role: 'Admin', tab: 'admin_panel' }
            ].map((item) => (
              <button
                key={item.role}
                onClick={() => {
                  setUserRole(item.role);
                  setActiveTab(item.tab);
                }}
                className={`px-3 py-1 rounded-lg font-bold transition text-xs ${
                  userRole === item.role ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.role}
              </button>
            ))}
          </div>

          {/* Action Buttons: Emergency SOS Trigger */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowEmergencyModal(true)}
              className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-rose-600/40 animate-pulse-emergency transition"
            >
              <AlertTriangle size={16} />
              <span className="hidden sm:inline">Zero-Typing Emergency SOS</span>
              <span className="sm:hidden">SOS</span>
            </button>
          </div>
        </div>
      </header>

      {/* Role Demo Banner Notification */}
      <div className="bg-slate-900/90 border-b border-teal-500/30 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="badge-teal flex items-center gap-1">
              <Info size={12} /> {userRole.toUpperCase()} ROLE DEMO
            </span>
            <p className="text-slate-200 font-medium italic">
              "{roleDemoMessages[userRole]}"
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] text-slate-400">
            <span>Switch Role Above ↗</span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
        {/* Left Side Navigation Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 space-y-4">
          <div className="glass-panel p-3 rounded-2xl border border-slate-800 space-y-1">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 px-3 py-1.5">Navigation Menu</p>

            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'dashboard' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Activity size={16} className="text-teal-400" /> Executive Overview
            </button>

            <button 
              onClick={() => setActiveTab('chat')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'chat' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Bot size={16} className="text-cyan-400" /> GenAI Recovery Coach
            </button>

            <button 
              onClick={() => setActiveTab('voice')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'voice' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Mic size={16} className="text-rose-400" /> Voice Companion
            </button>

            <button 
              onClick={() => setActiveTab('twin')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'twin' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Cpu size={16} className="text-amber-400" /> Relapse Digital Twin
            </button>

            <button 
              onClick={() => setActiveTab('journal')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'journal' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <BookOpen size={16} className="text-emerald-400" /> AI Recovery Journal
            </button>

            <button 
              onClick={() => setActiveTab('timeline')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'timeline' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <History size={16} className="text-blue-400" /> Behaviour Timeline
            </button>

            <button 
              onClick={() => setActiveTab('safety')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'safety' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <MapPin size={16} className="text-amber-400" /> Smart Safety Zones
            </button>

            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 px-3 pt-3 pb-1">Role Portals</p>

            <button 
              onClick={() => { setUserRole('Caregiver'); setActiveTab('caregiver'); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'caregiver' ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Heart size={16} className="text-purple-400" /> Caregiver Hub
            </button>

            <button 
              onClick={() => { setUserRole('Doctor'); setActiveTab('admin'); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'admin' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Shield size={16} className="text-indigo-400" /> Doctor & Clinical Portal
            </button>

            <button 
              onClick={() => { setUserRole('Counsellor'); setActiveTab('counsellor'); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'counsellor' ? 'bg-teal-600/20 text-teal-300 border border-teal-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <UserCheck size={16} className="text-teal-400" /> Counsellor Portal
            </button>

            <button 
              onClick={() => { setUserRole('Admin'); setActiveTab('admin_panel'); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'admin_panel' ? 'bg-rose-600/20 text-rose-300 border border-rose-500/30' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Lock size={16} className="text-rose-400" /> Admin System Panel
            </button>

            <button 
              onClick={() => setActiveTab('settings')}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                activeTab === 'settings' ? 'bg-slate-800 text-white' : 'text-slate-300 hover:bg-slate-900'
              }`}
            >
              <Settings size={16} className="text-slate-400" /> Settings & Security
            </button>
          </div>

          {/* Quick Active Patient Status Card */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-400">
              <span>Active Role:</span>
              <span className="badge-teal text-[10px] uppercase">{userRole}</span>
            </div>
            <p className="font-bold text-white text-sm">Alex Jenkins</p>
            <p className="text-[11px] text-emerald-400 font-mono">42 Days Sobriety Milestone</p>
          </div>
        </aside>

        {/* Main Body View */}
        <main className="flex-1 min-w-0">
          {isOnboarding ? (
            <OnboardingFlow onComplete={() => setIsOnboarding(false)} />
          ) : activeTab === 'dashboard' ? (
            /* Dashboard Executive View (Patient View) */
            <div className="space-y-6">
              {/* Hero Banner */}
              <div className="glass-panel p-6 md:p-8 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="badge-teal flex items-center gap-1">
                      <Sparkles size={12} /> AI RECOVERY ENGINE ACTIVE
                    </span>
                    <span className="text-xs text-slate-400 font-mono">SAMHSA 988 Pipeline Ready</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                    Welcome back, Alex.
                  </h2>
                  <p className="text-xs md:text-sm text-slate-300 max-w-xl mt-1 leading-relaxed">
                    You have achieved <strong className="text-teal-400">{recoveryDays} days</strong> of continuous recovery. Your biometric Relapse Digital Twin indicates high resilience today.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button 
                    onClick={() => setActiveTab('chat')}
                    className="px-5 py-3 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition"
                  >
                    <Bot size={16} /> Open GenAI Coach
                  </button>
                  <button 
                    onClick={() => setShowEmergencyModal(true)}
                    className="px-4 py-3 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                  >
                    <AlertTriangle size={16} /> Zero-Typing SOS
                  </button>
                </div>
              </div>

              {/* Patient Features Grid: Daily Goals & Quick Access */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div 
                  onClick={() => setActiveTab('twin')}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 cursor-pointer transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase">Recovery Score</span>
                    <span className="badge-teal">TOP 10%</span>
                  </div>
                  <div className="text-3xl font-black text-emerald-400 font-mono">{recoveryScore}/100</div>
                  <p className="text-xs text-slate-400 mt-1">Calculated via HRV & Sleep</p>
                </div>

                <div 
                  onClick={() => setActiveTab('twin')}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 cursor-pointer transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase">Relapse Risk</span>
                    <span className="badge-teal text-[10px]">LOW RISK</span>
                  </div>
                  <div className="text-3xl font-black text-teal-300 font-mono">{relapseRisk}% Risk</div>
                  <p className="text-xs text-slate-400 mt-1">Continuous ML Twin Prediction</p>
                </div>

                <div 
                  onClick={() => setActiveTab('chat')}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 cursor-pointer transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase">AI Recovery Chat</span>
                    <span className="badge-teal">GEMINI 1.5</span>
                  </div>
                  <div className="text-sm font-bold text-white mt-1">CBT Urge Surfing Active</div>
                  <p className="text-xs text-slate-400 mt-1">Tap to chat with AI Coach</p>
                </div>

                <div 
                  onClick={() => setActiveTab('journal')}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 cursor-pointer transition"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-400 uppercase">Daily Goals</span>
                    <span className="badge-purple">2/3 DONE</span>
                  </div>
                  <div className="text-sm font-bold text-white mt-1">Morning CBT Reset Complete</div>
                  <p className="text-xs text-slate-400 mt-1">Tap to view Recovery Journal</p>
                </div>
              </div>

              {/* Digital Twin & Behaviour Timeline Quick Visualizer */}
              <RelapseDigitalTwin />
            </div>
          ) : activeTab === 'chat' ? (
            <RecoveryChat onTriggerEmergency={() => setShowEmergencyModal(true)} />
          ) : activeTab === 'voice' ? (
            <VoiceCompanion onTriggerEmergency={() => setShowEmergencyModal(true)} />
          ) : activeTab === 'twin' ? (
            <RelapseDigitalTwin />
          ) : activeTab === 'journal' ? (
            <AIJournal />
          ) : activeTab === 'timeline' ? (
            <BehaviourTimeline />
          ) : activeTab === 'safety' ? (
            <SmartSafetyZones />
          ) : activeTab === 'caregiver' ? (
            <CaregiverDashboard />
          ) : activeTab === 'admin' ? (
            <AdminAnalytics />
          ) : activeTab === 'counsellor' ? (
            <CounsellorPortal />
          ) : activeTab === 'admin_panel' ? (
            <AdminPanel />
          ) : activeTab === 'settings' ? (
            <SettingsPage />
          ) : null}
        </main>
      </div>

      {/* Zero-Typing Emergency Modal Overlay */}
      {showEmergencyModal && (
        <EmergencyScreen onClose={() => setShowEmergencyModal(false)} />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 px-4 text-center text-xs text-slate-500 bg-slate-950/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© 2026 AegisRecovery AI Platform. HIPAA & GDPR Compliant. Built for Hackathon Excellence.</p>
          <div className="flex items-center gap-4">
            <span className="hover:underline cursor-pointer" onClick={() => setIsOnboarding(true)}>Re-run Onboarding</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer" onClick={() => setActiveTab('settings')}>Privacy Policy</span>
            <span>•</span>
            <span className="text-rose-400 font-bold flex items-center gap-1">
              <PhoneCall size={12} /> SAMHSA 988 Crisis Lifeline
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
