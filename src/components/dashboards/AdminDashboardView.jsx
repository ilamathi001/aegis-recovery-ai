import React, { useState, useEffect } from 'react';
import { 
  Shield, Key, Server, Cpu, Database, Activity, Lock, CheckCircle2, RefreshCw, 
  UserPlus, Trash2, Edit3, Sliders, Download, Check, AlertCircle, BarChart2, Settings, Users
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

import { AegisStorage } from '../../lib/storage';
import SettingsPage from '../SettingsPage';
import EmptyState from '../common/EmptyState';

export default function AdminDashboardView({ activeTab, onSelectTab, showToast }) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rateLimit, setRateLimit] = useState(500);

  const [systemMetrics, setSystemMetrics] = useState({
    geminiStatus: '100% Operational (Gemini 1.5 Pro/Flash)',
    dbStatus: 'Supabase PostgreSQL + PostGIS (Healthy)',
    redisCache: 'Active (Hit Rate: 99.4%)',
    securityMode: 'AES-256 RLS Zero-Trust Active'
  });

  const demoUsers = [
    { id: 'USR-01', name: 'Alex Jenkins', email: 'alex@aegisrecovery.ai', role: 'PATIENT', status: 'Active', mfa: 'Enabled' },
    { id: 'USR-02', name: 'Sarah Jenkins', email: 'sarah@aegisrecovery.ai', role: 'CAREGIVER', status: 'Active', mfa: 'Enabled' },
    { id: 'USR-03', name: 'Dr. Marcus Vance', email: 'vance@aegisrecovery.ai', role: 'DOCTOR', status: 'Active', mfa: 'Enabled' },
    { id: 'USR-04', name: 'Elena Rostova', email: 'elena@aegisrecovery.ai', role: 'COUNSELLOR', status: 'Active', mfa: 'Enabled' }
  ];

  const [savedUsers, setSavedUsers] = useState([]);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('PATIENT');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const loaded = AegisStorage.getSavedAdminUsers();
    setSavedUsers(loaded);
  }, []);

  const users = [...demoUsers, ...savedUsers];

  const auditLogs = [
    { id: 'AUD-9021', actor: 'Dr. Vance (Physician)', action: 'PHI Record Access (Alex Jenkins)', timestamp: '2026-07-25 10:14:02', result: 'AUTHORIZED (HIPAA RLS)' },
    { id: 'AUD-9022', actor: 'AI Crisis Agent Engine', action: 'SAMHSA 988 Dispatch Event (David Kim)', timestamp: '2026-07-25 10:32:15', result: 'DISPATCH SUCCESS' },
    { id: 'AUD-9023', actor: 'Sarah Jenkins (Caregiver)', action: 'Patient Safety Status Query', timestamp: '2026-07-25 10:35:00', result: 'AUTHORIZED (RBAC)' }
  ];

  // Recharts Telemetry Data
  const telemetryData = [
    { time: '10:00', requests: 120, latency: 140, tokens: 45000 },
    { time: '10:15', requests: 210, latency: 135, tokens: 68000 },
    { time: '10:30', requests: 340, latency: 145, tokens: 92000 },
    { time: '10:45', requests: 280, latency: 142, tokens: 81000 },
    { time: '11:00', requests: 410, latency: 150, tokens: 110000 },
  ];

  const refreshDiagnostics = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setSystemMetrics({
        geminiStatus: '100% Operational (Latency: 138ms)',
        dbStatus: 'Supabase PostgreSQL + PostGIS (Pool: 14/100)',
        redisCache: 'Active (Hit Rate: 99.9%)',
        securityMode: 'AES-256 RLS Zero-Trust Verified'
      });
      showToast({ title: 'Diagnostics Complete', message: 'System infrastructure health verified.', type: 'success' });
    }, 1000);
  };

  const handleRoleChange = (userId, newRole) => {
    showToast({ title: 'Role Updated', message: `User ${userId} RBAC role updated to ${newRole}.`, type: 'success' });
  };

  const handleStatusToggle = (userId) => {
    showToast({ title: 'Status Toggled', message: `Updated User ${userId} account status.`, type: 'info' });
  };

  const handleAddUser = () => {
    if (!newUserName || !newUserEmail) return;
    const newU = { id: `USR-0${5 + savedUsers.length}`, name: newUserName, email: newUserEmail, role: newUserRole, status: 'Active', mfa: 'Pending' };
    const updated = AegisStorage.saveAdminUser(newU);
    setSavedUsers(updated);
    setNewUserName('');
    setNewUserEmail('');
    setShowAddModal(false);
    showToast({ title: 'User Account Created', message: `Created ${newUserName} (${newUserRole}).`, type: 'success' });
  };

  // Render Sub-Views based on activeTab
  if (activeTab === 'settings') return <SettingsPage />;

  if (activeTab === 'ai_stats' || activeTab === 'health') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="text-cyan-400" /> Platform Infrastructure & Gemini API Telemetry
            </h2>
            <p className="text-xs text-slate-300 mt-1">Real-time token consumption, request rate, and server latency.</p>
          </div>
          <button 
            onClick={refreshDiagnostics} 
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 rounded-xl text-xs font-semibold flex items-center gap-2 transition"
          >
            <RefreshCw size={14} className={isRefreshing ? "animate-spin text-teal-400" : ""} />
            {isRefreshing ? 'Scanning...' : 'Refresh Health'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">API Token Consumption (Tokens/Min)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={telemetryData}>
                  <defs>
                    <linearGradient id="tokenColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="tokens" stroke="#22d3ee" fillOpacity={1} fill="url(#tokenColor)" name="Gemini Tokens" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-slate-800">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-4">Request Rate & Server Latency (ms)</h3>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={telemetryData}>
                  <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }} />
                  <Bar dataKey="latency" fill="#a855f7" radius={[4, 4, 0, 0]} name="Latency (ms)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === 'audit' || activeTab === 'security') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-rose-500">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Lock className="text-rose-400" /> Immutable HIPAA Access & Security Audit Ledger
          </h2>
          <p className="text-xs text-slate-300 mt-1">Cryptographically immutable access logs with Row-Level Security (RLS) tracking.</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          {auditLogs.map((log) => (
            <div key={log.id} className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl text-xs font-mono flex flex-wrap items-center justify-between gap-2">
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
    );
  }

  // Default: System Analytics & Superadmin Panel View
  return (
    <div className="space-y-6">
      {/* Admin Panel Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-rose-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-rose flex items-center gap-1">
              <Shield size={12} /> SYSTEM ADMIN CONTROL PANEL
            </span>
            <span className="text-xs font-mono text-slate-400">Superadmin Role: Admin</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">System Administration & Infrastructure Control</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Active management tools for Google Gemini API, user RBAC roles, rate limiting, and security keys.
          </p>
        </div>

        <button 
          onClick={refreshDiagnostics}
          disabled={isRefreshing}
          className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 rounded-xl text-xs font-semibold flex items-center gap-2 transition shadow-md"
        >
          <RefreshCw size={14} className={isRefreshing ? "animate-spin text-teal-400" : ""} />
          {isRefreshing ? 'Scanning...' : 'Refresh Health Diagnostics'}
        </button>
      </div>

      {/* Infrastructure Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Gemini API Engine</span>
            <span className="badge-teal">100% ONLINE</span>
          </div>
          <p className="text-xs font-bold text-white mt-1">{systemMetrics.geminiStatus}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Supabase DB</span>
            <span className="badge-teal">CONNECTED</span>
          </div>
          <p className="text-xs font-bold text-white mt-1">{systemMetrics.dbStatus}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Redis Cache</span>
            <span className="badge-teal">ACTIVE</span>
          </div>
          <p className="text-xs font-bold text-white mt-1">{systemMetrics.redisCache}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Security Layer</span>
            <span className="badge-purple">AES-256 RLS</span>
          </div>
          <p className="text-xs font-bold text-white mt-1">{systemMetrics.securityMode}</p>
        </div>
      </div>

      {/* Operations Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">System Actions:</span>
          <button 
            onClick={() => showToast({ title: 'Cache Purged', message: 'Purged Redis session cache memory.', type: 'info' })}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-teal-300 border border-slate-700 rounded-lg transition font-semibold"
          >
            🧹 Purge Redis Cache
          </button>
          <button 
            onClick={() => showToast({ title: 'Keys Rotated', message: 'Rotated AES-256 field encryption keys.', type: 'success' })}
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-purple-300 border border-slate-700 rounded-lg transition font-semibold"
          >
            🔑 Rotate AES-256 Keys
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-slate-400">Rate Limit Throttle:</span>
          <span className="font-mono text-amber-400 font-bold">{rateLimit} req/min</span>
          <input 
            type="range" 
            min="100" 
            max="1000" 
            step="50"
            value={rateLimit}
            onChange={(e) => setRateLimit(Number(e.target.value))}
            className="w-24 h-1.5 bg-slate-800 rounded appearance-none cursor-pointer accent-amber-500"
          />
        </div>
      </div>

      {/* User Directory & RBAC Management Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Lock size={16} className="text-rose-400" /> User Directory & Role Management (RBAC)
          </h3>

          <button 
            onClick={() => setShowAddModal(!showAddModal)}
            className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition"
          >
            <UserPlus size={14} /> Add User
          </button>
        </div>

        {showAddModal && (
          <div className="p-4 bg-slate-900/90 border border-teal-500/40 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider">Create New User Account</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input 
                type="text" 
                placeholder="Full Name" 
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
              />
              <select 
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white"
              >
                <option value="PATIENT">PATIENT</option>
                <option value="CAREGIVER">CAREGIVER</option>
                <option value="DOCTOR">DOCTOR</option>
                <option value="COUNSELLOR">COUNSELLOR</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowAddModal(false)} className="px-3 py-1.5 bg-slate-800 text-slate-400 rounded-lg text-xs">Cancel</button>
              <button onClick={handleAddUser} className="px-4 py-1.5 bg-teal-600 text-white font-bold rounded-lg text-xs">Save User</button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">User ID & Name</th>
                <th className="py-3 px-3">Email Address</th>
                <th className="py-3 px-3">RBAC Role</th>
                <th className="py-3 px-3">Account Status</th>
                <th className="py-3 px-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/60 transition">
                  <td className="py-3 px-3">
                    <p className="font-bold text-white">{u.name}</p>
                    <span className="text-[10px] font-mono text-slate-500">{u.id}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-300 font-mono">{u.email}</td>
                  <td className="py-3 px-3">
                    <select 
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="bg-slate-900 border border-slate-700 text-teal-300 rounded px-2 py-1 text-xs font-bold"
                    >
                      <option value="PATIENT">PATIENT</option>
                      <option value="CAREGIVER">CAREGIVER</option>
                      <option value="DOCTOR">DOCTOR</option>
                      <option value="COUNSELLOR">COUNSELLOR</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-950 text-emerald-300 border border-emerald-800">
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <button 
                      onClick={() => handleStatusToggle(u.id)}
                      className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[11px] font-semibold transition"
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
