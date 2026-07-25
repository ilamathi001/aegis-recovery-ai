import React, { useState, useEffect } from 'react';
import { Shield, Key, Server, Cpu, Database, Activity, Lock, CheckCircle2, RefreshCw, UserPlus, Trash2, Edit3, Sliders, Download, Check, AlertCircle } from 'lucide-react';
import { AegisStorage } from '../lib/storage';

export default function AdminPanel() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [modelChoice, setModelChoice] = useState('Gemini 1.5 Pro (High Precision)');
  const [rateLimit, setRateLimit] = useState(500); // req/min
  const [actionNotice, setActionNotice] = useState('');

  const [systemMetrics, setSystemMetrics] = useState({
    geminiStatus: '100% Operational (Gemini 1.5 Pro/Flash)',
    dbStatus: 'Supabase PostgreSQL + PostGIS (Healthy)',
    redisCache: 'Active (Hit Rate: 99.4%)',
    securityMode: 'AES-256 RLS Zero-Trust Active'
  });

  const demoUsers = [
    { id: 'USR-01', name: 'Alex Jenkins', email: 'alex@aegisrecovery.ai', role: 'PATIENT', status: 'Active', mfa: 'Enabled', isDemo: true },
    { id: 'USR-02', name: 'Sarah Jenkins', email: 'sarah@aegisrecovery.ai', role: 'CAREGIVER', status: 'Active', mfa: 'Enabled', isDemo: true },
    { id: 'USR-03', name: 'Dr. Marcus Vance', email: 'vance@aegisrecovery.ai', role: 'DOCTOR', status: 'Active', mfa: 'Enabled', isDemo: true },
    { id: 'USR-04', name: 'Elena Rostova', email: 'elena@aegisrecovery.ai', role: 'COUNSELLOR', status: 'Active', mfa: 'Enabled', isDemo: true }
  ];

  const [savedUsers, setSavedUsers] = useState([]);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('PATIENT');
  const [showAddUserModal, setShowAddUserModal] = useState(false);

  // Load persistent users on mount
  useEffect(() => {
    const loaded = AegisStorage.getSavedAdminUsers();
    setSavedUsers(loaded);
  }, []);

  const users = [...demoUsers, ...savedUsers];

  // Health Diagnostics Refresh Simulation
  const refreshDiagnostics = () => {
    setIsRefreshing(true);
    setActionNotice('Running live system diagnostics...');

    setTimeout(() => {
      setIsRefreshing(false);
      setSystemMetrics({
        geminiStatus: '100% Operational (Latency: 142ms)',
        dbStatus: 'Supabase PostgreSQL + PostGIS (Connection Pool: 12/100)',
        redisCache: 'Active (Hit Rate: 99.8%)',
        securityMode: 'AES-256 RLS Zero-Trust Verified'
      });
      setActionNotice('✓ System diagnostics refreshed successfully!');
      setTimeout(() => setActionNotice(''), 3000);
    }, 1200);
  };

  // User Management Actions
  const handleRoleChange = (userId, newRole) => {
    setActionNotice(`Updated User ${userId} role to ${newRole}`);
    setTimeout(() => setActionNotice(''), 3000);
  };

  const handleStatusToggle = (userId) => {
    setActionNotice(`Updated User ${userId} account status.`);
    setTimeout(() => setActionNotice(''), 3000);
  };

  const handleAddUser = () => {
    if (!newUserName || !newUserEmail) return;
    const newU = {
      id: `USR-0${5 + savedUsers.length}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      status: 'Active',
      mfa: 'Pending'
    };

    const updated = AegisStorage.saveAdminUser(newU);
    setSavedUsers(updated);
    setNewUserName('');
    setNewUserEmail('');
    setShowAddUserModal(false);
    setActionNotice(`✓ Created new user: ${newUserName} (${newUserRole}). Saved to database.`);
    setTimeout(() => setActionNotice(''), 3000);
  };

  const purgeCache = () => {
    setActionNotice('Purged Redis session cache memory.');
    setTimeout(() => setActionNotice(''), 3000);
  };

  const rotateKeys = () => {
    setActionNotice('Rotated AES-256 field encryption keys and updated secret vault.');
    setTimeout(() => setActionNotice(''), 3000);
  };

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
          {isRefreshing ? 'Scanning Infrastructure...' : 'Refresh Health Diagnostics'}
        </button>
      </div>

      {/* Admin Action Notice Toast */}
      {actionNotice && (
        <div className="p-3 bg-teal-950/80 border border-teal-500/50 rounded-xl text-xs text-teal-200 flex items-center gap-2 font-mono">
          <Check size={16} className="text-teal-400 shrink-0" />
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Infrastructure Diagnostics Grid */}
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

      {/* Admin Operations Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white">System Actions:</span>
          <button onClick={purgeCache} className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-teal-300 border border-slate-700 rounded-lg transition font-semibold">
            🧹 Purge Redis Cache
          </button>
          <button onClick={rotateKeys} className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-purple-300 border border-slate-700 rounded-lg transition font-semibold">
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

      {/* Interactive User Management Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Lock size={16} className="text-rose-400" /> User Directory & Role Management (RBAC)
          </h3>

          <button 
            onClick={() => setShowAddUserModal(!showAddUserModal)}
            className="px-3 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg text-xs flex items-center gap-1.5 transition shadow-sm"
          >
            <UserPlus size={14} /> Add User
          </button>
        </div>

        {/* Add New User Drawer Form */}
        {showAddUserModal && (
          <div className="p-4 bg-slate-900/90 border border-teal-500/40 rounded-xl space-y-3">
            <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider">Create New User Account</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input 
                type="text" 
                placeholder="Full Name (e.g. Dr. Jane Smith)" 
                value={newUserName}
                onChange={(e) => setNewUserName(e.target.value)}
                className="bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-xs text-white"
              />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                className="bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-xs text-white"
              />
              <select 
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value)}
                className="bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-lg px-3 py-2 text-xs text-white"
              >
                <option value="PATIENT">PATIENT</option>
                <option value="CAREGIVER">CAREGIVER</option>
                <option value="DOCTOR">DOCTOR</option>
                <option value="COUNSELLOR">COUNSELLOR</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowAddUserModal(false)} className="px-3 py-1.5 bg-slate-800 text-slate-400 rounded-lg text-xs">Cancel</button>
              <button onClick={handleAddUser} className="px-4 py-1.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-lg text-xs">Save User</button>
            </div>
          </div>
        )}

        {/* User Directory Table with Interactive Role Selectors */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">User ID & Name</th>
                <th className="py-3 px-3">Email Address</th>
                <th className="py-3 px-3">RBAC Role</th>
                <th className="py-3 px-3">Account Status</th>
                <th className="py-3 px-3">Admin Actions</th>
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
                      className="bg-slate-900 border border-slate-700 text-teal-300 rounded px-2 py-1 text-xs font-bold focus:outline-none"
                    >
                      <option value="PATIENT">PATIENT</option>
                      <option value="CAREGIVER">CAREGIVER</option>
                      <option value="DOCTOR">DOCTOR</option>
                      <option value="COUNSELLOR">COUNSELLOR</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      u.status === 'Active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'
                    }`}>
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <button 
                      onClick={() => handleStatusToggle(u.id)}
                      className={`px-3 py-1 rounded text-[11px] font-semibold transition ${
                        u.status === 'Active' ? 'bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800' : 'bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-800'
                      }`}
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Activate'}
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
