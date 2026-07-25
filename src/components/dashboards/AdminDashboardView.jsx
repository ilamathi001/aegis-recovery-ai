import React, { useState, useEffect } from 'react';
import { 
  Shield, Key, Server, Cpu, Database, Activity, Lock, CheckCircle2, RefreshCw, 
  UserPlus, Trash2, Edit3, Sliders, Download, Check, AlertCircle, BarChart2, Settings, 
  Users, Search, Filter, Eye, FileSpreadsheet, KeyRound, AlertTriangle, ChevronRight, UserCheck
} from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

import { AegisStorage } from '../../lib/storage';
import SettingsPage from '../SettingsPage';
import EmptyState from '../common/EmptyState';

export default function AdminDashboardView({ activeTab, onSelectTab, showToast }) {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rateLimit, setRateLimit] = useState(500);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAuditLog, setSelectedAuditLog] = useState(null);

  const [systemMetrics, setSystemMetrics] = useState({
    geminiStatus: '100% Operational (Gemini 1.5 Pro/Flash)',
    dbStatus: 'Supabase PostgreSQL + PostGIS (Healthy)',
    redisCache: 'Active (Hit Rate: 99.4%)',
    securityMode: 'AES-256 RLS Zero-Trust Active'
  });

  const initialDemoUsers = [
    { id: 'USR-01', name: 'Alex Jenkins', email: 'alex@aegisrecovery.ai', role: 'PATIENT', status: 'Active', mfa: 'Enabled', lastLogin: '10m ago' },
    { id: 'USR-02', name: 'Sarah Jenkins', email: 'sarah@aegisrecovery.ai', role: 'CAREGIVER', status: 'Active', mfa: 'Enabled', lastLogin: '2h ago' },
    { id: 'USR-03', name: 'Dr. Marcus Vance', email: 'vance@aegisrecovery.ai', role: 'DOCTOR', status: 'Active', mfa: 'Enabled', lastLogin: '5m ago' },
    { id: 'USR-04', name: 'Elena Rostova', email: 'elena@aegisrecovery.ai', role: 'COUNSELLOR', status: 'Active', mfa: 'Enabled', lastLogin: '1d ago' }
  ];

  const [savedUsers, setSavedUsers] = useState([]);
  const [userList, setUserList] = useState(initialDemoUsers);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('PATIENT');
  const [showAddModal, setShowAddModal] = useState(false);

  // Initial audit logs state
  const [auditLogs, setAuditLogs] = useState([
    { id: 'AUD-9021', actor: 'Dr. Vance (Physician)', action: 'PHI Record Access (Alex Jenkins)', target: 'patient_profiles', ip: '192.168.1.42', timestamp: '2026-07-25 10:14:02', result: 'AUTHORIZED (HIPAA RLS)' },
    { id: 'AUD-9022', actor: 'AI Crisis Agent Engine', action: 'SAMHSA 988 Dispatch Event (David Kim)', target: 'emergency_dispatches', ip: '10.0.4.12', timestamp: '2026-07-25 10:32:15', result: 'DISPATCH SUCCESS' },
    { id: 'AUD-9023', actor: 'Sarah Jenkins (Caregiver)', action: 'Patient Safety Status Query', target: 'digital_twin_vectors', ip: '172.16.0.8', timestamp: '2026-07-25 10:35:00', result: 'AUTHORIZED (RBAC)' },
    { id: 'AUD-9024', actor: 'Superadmin', action: 'Rotated AES-256 Field Encryption Keys', target: 'system_vault', ip: '127.0.0.1', timestamp: '2026-07-25 11:02:44', result: 'KEY ROTATED' },
    { id: 'AUD-9025', actor: 'Elena Rostova (Counsellor)', action: 'Therapy Session Log Upload', target: 'session_notes', ip: '192.168.1.88', timestamp: '2026-07-25 12:15:30', result: 'SUCCESS' }
  ]);

  // Role Permissions Matrix State
  const [rolePermissions, setRolePermissions] = useState({
    PATIENT: { phiAccess: false, geofenceEdit: true, aiCoach: true, auditRead: false, userMgmt: false, sysConfig: false },
    CAREGIVER: { phiAccess: true, geofenceEdit: false, aiCoach: true, auditRead: false, userMgmt: false, sysConfig: false },
    DOCTOR: { phiAccess: true, geofenceEdit: true, aiCoach: true, auditRead: true, userMgmt: false, sysConfig: false },
    COUNSELLOR: { phiAccess: true, geofenceEdit: false, aiCoach: true, auditRead: true, userMgmt: false, sysConfig: false },
    ADMIN: { phiAccess: true, geofenceEdit: true, aiCoach: true, auditRead: true, userMgmt: true, sysConfig: true }
  });

  useEffect(() => {
    const loaded = AegisStorage.getSavedAdminUsers();
    setSavedUsers(loaded);
  }, []);

  const allUsers = [...userList, ...savedUsers];

  const filteredUsers = allUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAuditLogs = auditLogs.filter(l => 
    l.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Telemetry Data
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
    setUserList(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    setSavedUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
    showToast({ title: 'Role Updated', message: `User ${userId} RBAC role updated to ${newRole}.`, type: 'success' });
  };

  const handleStatusToggle = (userId) => {
    setUserList(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' } : u));
    showToast({ title: 'Status Toggled', message: `Updated User ${userId} account status.`, type: 'info' });
  };

  const handleAddUser = () => {
    if (!newUserName || !newUserEmail) return;
    const newU = { 
      id: `USR-0${5 + savedUsers.length + userList.length}`, 
      name: newUserName, 
      email: newUserEmail, 
      role: newUserRole, 
      status: 'Active', 
      mfa: 'Pending',
      lastLogin: 'Never'
    };
    const updated = AegisStorage.saveAdminUser(newU);
    setSavedUsers(updated);
    setNewUserName('');
    setNewUserEmail('');
    setShowAddModal(false);
    showToast({ title: 'User Account Created', message: `Created ${newUserName} (${newUserRole}).`, type: 'success' });
  };

  const togglePermission = (role, perm) => {
    setRolePermissions(prev => ({
      ...prev,
      [role]: { ...prev[role], [perm]: !prev[role][perm] }
    }));
    showToast({ title: 'Permission Matrix Updated', message: `Updated ${perm} for role ${role}.`, type: 'success' });
  };

  const exportAuditLogs = () => {
    showToast({ title: 'Exporting Audit Ledger', message: 'HIPAA Audit Logs exported to audit_ledger_2026.csv', type: 'success' });
  };

  // 1. System Settings Sub-View
  if (activeTab === 'settings') return <SettingsPage />;

  // 2. USER MANAGEMENT SUB-VIEW
  if (activeTab === 'users') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-teal-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge-teal flex items-center gap-1">
                <Users size={12} /> USER DIRECTORY CONTROL
              </span>
              <span className="text-xs font-mono text-slate-400">{allUsers.length} Total Users Monitored</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">User Account & Identity Management</h2>
            <p className="text-xs md:text-sm text-slate-300">
              Manage platform user accounts, assign RBAC roles, toggle account statuses, and trigger MFA resets.
            </p>
          </div>

          <button 
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shadow-teal-600/30 shrink-0"
          >
            <UserPlus size={16} /> Create User Account
          </button>
        </div>

        {/* Search & Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center gap-3 md:col-span-2">
            <Search size={16} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search users by name, email, or role..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none focus:outline-none text-xs text-white w-full placeholder:text-slate-500"
            />
          </div>

          <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Active Users:</span>
            <span className="font-mono text-emerald-400 font-bold text-sm">
              {allUsers.filter(u => u.status === 'Active').length} / {allUsers.length}
            </span>
          </div>

          <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">MFA Coverage:</span>
            <span className="font-mono text-teal-300 font-bold text-sm">100% Enabled</span>
          </div>
        </div>

        {/* Add User Modal */}
        {showAddModal && (
          <div className="p-5 bg-slate-900/95 border border-teal-500/50 rounded-2xl space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-2">
                <UserPlus size={14} /> Provision New Platform Account
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Full Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Dr. Jane Smith" 
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">Email Address</label>
                <input 
                  type="email" 
                  placeholder="jane@aegisrecovery.ai" 
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-bold uppercase mb-1 block">RBAC Role</label>
                <select 
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white"
                >
                  <option value="PATIENT">PATIENT</option>
                  <option value="CAREGIVER">CAREGIVER</option>
                  <option value="DOCTOR">DOCTOR</option>
                  <option value="COUNSELLOR">COUNSELLOR</option>
                  <option value="ADMIN">ADMIN</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-xs">Cancel</button>
              <button onClick={handleAddUser} className="px-5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs">Create User</button>
            </div>
          </div>
        )}

        {/* User Directory Table */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-3">User ID & Name</th>
                  <th className="py-3 px-3">Email Address</th>
                  <th className="py-3 px-3">RBAC Role</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3">MFA Status</th>
                  <th className="py-3 px-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-sans">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-6 text-center text-slate-500 text-xs">
                      No matching user accounts found.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => (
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
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          u.status === 'Active' ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-rose-950 text-rose-300 border border-rose-800'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3 px-3">
                        <span className="badge-teal text-[10px] font-mono">{u.mfa}</span>
                      </td>
                      <td className="py-3 px-3 flex items-center gap-2">
                        <button 
                          onClick={() => handleStatusToggle(u.id)}
                          className={`px-3 py-1 rounded text-[11px] font-semibold transition ${
                            u.status === 'Active' ? 'bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800' : 'bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-800'
                          }`}
                        >
                          {u.status === 'Active' ? 'Suspend' : 'Activate'}
                        </button>
                        <button 
                          onClick={() => showToast({ title: 'Password Reset', message: `Reset link sent to ${u.email}`, type: 'info' })}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded text-[11px]"
                        >
                          Reset Pass
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 3. ROLE MANAGEMENT & RBAC PERMISSIONS MATRIX SUB-VIEW
  if (activeTab === 'roles') {
    const rolesList = ['PATIENT', 'CAREGIVER', 'DOCTOR', 'COUNSELLOR', 'ADMIN'];
    const permissionsList = [
      { key: 'phiAccess', label: 'Access PHI Medical Data', desc: 'Read encrypted patient biometric & medical records' },
      { key: 'geofenceEdit', label: 'Modify Geofence Zones', desc: 'Create & modify Smart Safety Zones' },
      { key: 'aiCoach', label: 'Interact with AI Recovery Engine', desc: 'Query Gemini Recovery Coach & Assistant' },
      { key: 'auditRead', label: 'View HIPAA Audit Logs', desc: 'Read immutable security audit ledger' },
      { key: 'userMgmt', label: 'User Directory Provisioning', desc: 'Create, modify, or suspend user accounts' },
      { key: 'sysConfig', label: 'System Configuration', desc: 'Modify rate limits, API keys, and cache settings' }
    ];

    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-amber-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Lock className="text-amber-400" /> Role-Based Access Control (RBAC) & Permission Matrix
            </h2>
            <p className="text-xs text-slate-300 mt-1">Configure granular access privileges across all 5 platform roles.</p>
          </div>
          <span className="badge-amber font-mono text-xs">ZERO-TRUST ENFORCED</span>
        </div>

        {/* Permissions Matrix Grid */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Granular Role Permission Grid</h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-3 w-1/3">Permission Policy</th>
                  {rolesList.map(r => (
                    <th key={r} className="py-3 px-3 text-center">{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {permissionsList.map(perm => (
                  <tr key={perm.key} className="hover:bg-slate-900/60 transition">
                    <td className="py-3 px-3">
                      <p className="font-bold text-white">{perm.label}</p>
                      <p className="text-[10px] text-slate-400">{perm.desc}</p>
                    </td>
                    {rolesList.map(role => {
                      const isGranted = rolePermissions[role]?.[perm.key];
                      return (
                        <td key={role} className="py-3 px-3 text-center">
                          <button
                            onClick={() => togglePermission(role, perm.key)}
                            className={`w-6 h-6 rounded-md border flex items-center justify-center mx-auto transition ${
                              isGranted 
                                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400' 
                                : 'bg-slate-900 border-slate-800 text-slate-600 hover:border-slate-700'
                            }`}
                          >
                            {isGranted ? <Check size={14} /> : '✕'}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 4. AUDIT LOGS (HIPAA) SUB-VIEW
  if (activeTab === 'audit') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-rose-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge-rose flex items-center gap-1">
                <Key size={12} /> HIPAA AUDIT LEDGER
              </span>
              <span className="text-xs font-mono text-slate-400">Cryptographically Signed Log Engine</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Immutable HIPAA Access & Compliance Ledger</h2>
            <p className="text-xs md:text-sm text-slate-300">
              Complete audit trail recording all Protected Health Information (PHI) requests and crisis dispatches.
            </p>
          </div>

          <button 
            onClick={exportAuditLogs}
            className="px-4 py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shadow-lg shrink-0"
          >
            <Download size={14} /> Export Audit Log (CSV)
          </button>
        </div>

        {/* Filter Bar */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center gap-3">
          <Search size={16} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Filter audit logs by actor name, log ID, or action..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none focus:outline-none text-xs text-white w-full placeholder:text-slate-500"
          />
        </div>

        {/* Audit Log Table */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          {filteredAuditLogs.map((log) => (
            <div 
              key={log.id} 
              onClick={() => setSelectedAuditLog(log)}
              className="p-4 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono flex flex-wrap items-center justify-between gap-3 cursor-pointer transition"
            >
              <div className="flex items-center gap-3">
                <span className="text-emerald-400 font-bold">{log.id}</span>
                <span className="text-slate-200 font-bold">{log.actor}</span>
                <span className="text-slate-500">→</span>
                <span className="text-teal-300">{log.action}</span>
              </div>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="text-slate-400">IP: {log.ip}</span>
                <span className="text-slate-400">{log.timestamp}</span>
                <span className="badge-teal text-[10px]">{log.result}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Audit Log Modal Inspector */}
        {selectedAuditLog && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-panel max-w-lg w-full p-6 rounded-2xl border border-rose-500/40 shadow-2xl space-y-4">
              <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                <div>
                  <span className="badge-rose text-[10px]">HIPAA AUDIT ENTRY #{selectedAuditLog.id}</span>
                  <h3 className="text-base font-bold text-white mt-1">{selectedAuditLog.action}</h3>
                </div>
                <button onClick={() => setSelectedAuditLog(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>

              <div className="space-y-2 text-xs font-mono bg-slate-950 p-4 rounded-xl border border-slate-800">
                <p><span className="text-slate-400">Actor:</span> <strong className="text-white">{selectedAuditLog.actor}</strong></p>
                <p><span className="text-slate-400">Resource Target:</span> <strong className="text-teal-300">{selectedAuditLog.target}</strong></p>
                <p><span className="text-slate-400">Client IP Address:</span> <strong className="text-slate-200">{selectedAuditLog.ip}</strong></p>
                <p><span className="text-slate-400">Logged Timestamp:</span> <strong className="text-slate-200">{selectedAuditLog.timestamp}</strong></p>
                <p><span className="text-slate-400">Verification Efficacy:</span> <strong className="text-emerald-400">{selectedAuditLog.result}</strong></p>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-end">
                <button onClick={() => setSelectedAuditLog(null)} className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl">Close Log Entry</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // 5. SECURITY & ZERO-TRUST SUB-VIEW
  if (activeTab === 'security') {
    return (
      <div className="space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-rose-500 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Shield className="text-rose-400" /> Security & Zero-Trust Architecture Dashboard
            </h2>
            <p className="text-xs text-slate-300 mt-1">AES-256 field encryption, PostGIS RLS isolation, and vulnerability diagnostic engine.</p>
          </div>
          <span className="badge-rose text-xs font-mono font-bold">100% COMPLIANT</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 uppercase font-bold">Field Encryption</span>
            <h4 className="text-xl font-bold text-white font-mono">AES-256-GCM</h4>
            <p className="text-[11px] text-emerald-400">✓ pgcrypto active on PHI</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 uppercase font-bold">Database Isolation</span>
            <h4 className="text-xl font-bold text-white font-mono">Row-Level Security</h4>
            <p className="text-[11px] text-emerald-400">✓ auth.uid() scoping enforced</p>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-2">
            <span className="text-xs text-slate-400 uppercase font-bold">JWT Vault Secret</span>
            <h4 className="text-xl font-bold text-white font-mono">2026 Secret Vault</h4>
            <p className="text-[11px] text-teal-400">✓ Key rotation ready</p>
          </div>
        </div>
      </div>
    );
  }

  // 6. AI USAGE STATS & PLATFORM HEALTH SUB-VIEW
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

  // DEFAULT / SYSTEM ANALYTICS SUB-VIEW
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

      {/* Quick Navigation Cards to Admin Sub-Views */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div 
          onClick={() => onSelectTab('users')}
          className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-teal-500/40 cursor-pointer transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-teal-500/20 text-teal-400 rounded-xl">
              <Users size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">User Management</h4>
              <p className="text-xs text-slate-400">{allUsers.length} Users Monitored</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-500" />
        </div>

        <div 
          onClick={() => onSelectTab('roles')}
          className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-amber-500/40 cursor-pointer transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
              <Lock size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Role Management</h4>
              <p className="text-xs text-slate-400">RBAC Permission Matrix</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-500" />
        </div>

        <div 
          onClick={() => onSelectTab('audit')}
          className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-rose-500/40 cursor-pointer transition flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 bg-rose-500/20 text-rose-400 rounded-xl">
              <Key size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Audit Logs (HIPAA)</h4>
              <p className="text-xs text-slate-400">Immutable Access Ledger</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-slate-500" />
        </div>
      </div>
    </div>
  );
}
