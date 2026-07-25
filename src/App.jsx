import React, { useState, useEffect } from 'react';
import { 
  Activity, AlertTriangle, Info, PhoneCall, ShieldCheck, Heart, UserCheck, Lock, Bot, Mic, Cpu, BookOpen, History, MapPin, Bell
} from 'lucide-react';

import EmergencyScreen from './components/EmergencyScreen';
import OnboardingFlow from './components/OnboardingFlow';

import RoleSidebar from './components/RoleSidebar';
import PatientDashboardView from './components/dashboards/PatientDashboardView';
import CaregiverDashboardView from './components/dashboards/CaregiverDashboardView';
import DoctorDashboardView from './components/dashboards/DoctorDashboardView';
import CounsellorDashboardView from './components/dashboards/CounsellorDashboardView';
import AdminDashboardView from './components/dashboards/AdminDashboardView';

import ToastContainer from './components/common/ToastContainer';
import SkeletonLoader from './components/common/SkeletonLoader';
import { AegisStorage } from './lib/storage';

export default function App() {
  // Map Route Path to Active Role
  const getRoleFromPath = (pathname) => {
    if (pathname.startsWith('/caregiver')) return 'Caregiver';
    if (pathname.startsWith('/doctor')) return 'Doctor';
    if (pathname.startsWith('/counsellor')) return 'Counsellor';
    if (pathname.startsWith('/admin')) return 'Admin';
    return 'Patient'; // Default for '/' or '/patient'
  };

  const getPathFromRole = (role) => {
    switch (role) {
      case 'Caregiver': return '/caregiver';
      case 'Doctor': return '/doctor';
      case 'Counsellor': return '/counsellor';
      case 'Admin': return '/admin';
      case 'Patient': default: return '/patient';
    }
  };

  const [userRole, setUserRole] = useState(() => getRoleFromPath(window.location.pathname));
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoadingRoute, setIsLoadingRoute] = useState(false);

  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const updateUnread = () => {
      setUnreadCount(AegisStorage.getUnreadEncouragementCount());
    };
    updateUnread();
    const unsubscribe = AegisStorage.subscribeEncouragementMessages(() => updateUnread());
    return () => unsubscribe();
  }, []);

  // Toast Notification Helper
  const showToast = ({ title, message, type = 'info' }) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Sync Route URL changes with role state
  const switchRole = (newRole) => {
    if (newRole === userRole) return;
    setIsLoadingRoute(true);
    setUserRole(newRole);
    setActiveTab('dashboard');

    const newPath = getPathFromRole(newRole);
    window.history.pushState({}, '', newPath);

    showToast({
      title: `${newRole} Mode Activated`,
      message: `Navigated to ${newPath} with role-restricted dataset & dashboard.`,
      type: 'info'
    });

    setTimeout(() => {
      setIsLoadingRoute(false);
    }, 350);
  };

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const routeRole = getRoleFromPath(window.location.pathname);
      setUserRole(routeRole);
      setActiveTab('dashboard');
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Demo banners per role
  const roleDemoMessages = {
    Patient: "Patient recovery journey engine. AI daily support, mood analytics, relapse digital twin prevention.",
    Caregiver: "Caregiver patient progress monitoring, emergency alerts, family guidance, burnout prevention index.",
    Doctor: "Clinical population risk stratification, high-risk patient queue, AI diagnosis support, medical charts.",
    Counsellor: "Therapy schedule, assigned patient caseload, AI NLP session summaries, CBT homework reviews.",
    Admin: "Platform system administration, RBAC user directory, security audit logs, rate limit throttle."
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-teal-500 selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/80 px-4 md:px-8 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & Branding */}
          <div 
            className="flex items-center gap-3 cursor-pointer group" 
            onClick={() => switchRole('Patient')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 via-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-teal-500/25 group-hover:scale-105 transition-transform">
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

          {/* Role Navigation Bar */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-900/90 border border-slate-800 p-1.5 rounded-xl text-xs shadow-inner">
            <span className="text-[10px] text-slate-500 font-semibold px-2 uppercase tracking-wider">Role Route:</span>
            {[
              { role: 'Patient', path: '/patient', badgeStyle: 'hover:border-teal-500/40' },
              { role: 'Caregiver', path: '/caregiver', badgeStyle: 'hover:border-purple-500/40' },
              { role: 'Doctor', path: '/doctor', badgeStyle: 'hover:border-amber-500/40' },
              { role: 'Counsellor', path: '/counsellor', badgeStyle: 'hover:border-cyan-500/40' },
              { role: 'Admin', path: '/admin', badgeStyle: 'hover:border-rose-500/40' }
            ].map((item) => (
              <button
                key={item.role}
                onClick={() => switchRole(item.role)}
                className={`px-3 py-1.5 rounded-lg font-bold transition text-xs flex items-center gap-1.5 ${
                  userRole === item.role 
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/30' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <span>{item.role}</span>
                <span className="text-[9px] opacity-60 font-mono">({item.path})</span>
              </button>
            ))}
          </div>

          {/* Action Header Items */}
          <div className="flex items-center gap-3">
            {/* Notification Bell Badge for Patient Role */}
            {userRole === 'Patient' && (
              <button 
                onClick={() => { switchRole('Patient'); setActiveTab('support_messages'); }}
                className="relative p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs transition flex items-center gap-1.5"
                title="Support Messages"
              >
                <Bell size={16} className={unreadCount > 0 ? "text-purple-400 animate-bounce" : "text-slate-400"} />
                <span className="hidden sm:inline font-bold">Notifications</span>
                {unreadCount > 0 && (
                  <span className="bg-purple-600 text-white text-[10px] px-1.5 py-0.5 rounded-full font-mono font-extrabold animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>
            )}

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

      {/* Role Banner Indicator */}
      <div className="bg-slate-900/90 border-b border-teal-500/30 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="badge-teal flex items-center gap-1">
              <Info size={12} /> {userRole.toUpperCase()} DASHBOARD ACTIVE
            </span>
            <p className="text-slate-200 font-medium italic">
              "{roleDemoMessages[userRole]}"
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2 text-[11px] text-slate-400 font-mono">
            <span>Route Path: <strong className="text-teal-300">{getPathFromRole(userRole)}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
        {/* Dynamic Role-Based Sidebar */}
        <RoleSidebar 
          activeRole={userRole} 
          activeTab={activeTab} 
          onSelectTab={setActiveTab}
          onTriggerEmergency={() => setShowEmergencyModal(true)}
        />

        {/* Dynamic Role-Based Main View */}
        <main className="flex-1 min-w-0">
          {isOnboarding ? (
            <OnboardingFlow onComplete={() => setIsOnboarding(false)} />
          ) : isLoadingRoute ? (
            <SkeletonLoader count={4} type="cards" />
          ) : userRole === 'Patient' ? (
            <PatientDashboardView 
              activeTab={activeTab} 
              onSelectTab={setActiveTab} 
              onTriggerEmergency={() => setShowEmergencyModal(true)}
              showToast={showToast}
            />
          ) : userRole === 'Caregiver' ? (
            <CaregiverDashboardView 
              activeTab={activeTab} 
              onSelectTab={setActiveTab}
              showToast={showToast}
            />
          ) : userRole === 'Doctor' ? (
            <DoctorDashboardView 
              activeTab={activeTab} 
              onSelectTab={setActiveTab}
              showToast={showToast}
            />
          ) : userRole === 'Counsellor' ? (
            <CounsellorDashboardView 
              activeTab={activeTab} 
              onSelectTab={setActiveTab}
              showToast={showToast}
            />
          ) : userRole === 'Admin' ? (
            <AdminDashboardView 
              activeTab={activeTab} 
              onSelectTab={setActiveTab}
              showToast={showToast}
            />
          ) : null}
        </main>
      </div>

      {/* Emergency Modal */}
      {showEmergencyModal && (
        <EmergencyScreen onClose={() => setShowEmergencyModal(false)} />
      )}

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onCloseToast={removeToast} />

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-6 px-4 text-center text-xs text-slate-500 bg-slate-950/60">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <p>© 2026 AegisRecovery AI Platform. HIPAA & GDPR Compliant. Multi-Role SaaS Architecture.</p>
          <div className="flex items-center gap-4">
            <span className="hover:underline cursor-pointer" onClick={() => setIsOnboarding(true)}>Re-run Onboarding</span>
            <span>•</span>
            <span className="hover:underline cursor-pointer" onClick={() => { switchRole('Admin'); setActiveTab('settings'); }}>Privacy Policy</span>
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
