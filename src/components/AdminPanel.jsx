import React, { useState } from 'react';
import { Shield, Key, Server, Cpu, Database, Activity, Lock, CheckCircle2, RefreshCw } from 'lucide-react';

export default function AdminPanel() {
  const [systemMetrics, setSystemMetrics] = useState({
    geminiStatus: 'Operational (Gemini 1.5 Pro/Flash)',
    dbStatus: 'Supabase PostgreSQL + PostGIS (Healthy)',
    redisCache: 'Active (Hit Rate: 99.4%)',
    securityMode: 'AES-256 RLS Zero-Trust Active'
  });

  const [activeUsers, setActiveUsers] = useState([
    { id: 'USR-01', name: 'Alex Jenkins', role: 'PATIENT', status: 'Active', mfa: 'Enabled' },
    { id: 'USR-02', name: 'Sarah Jenkins', role: 'CAREGIVER', status: 'Active', mfa: 'Enabled' },
    { id: 'USR-03', name: 'Dr. Marcus Vance', role: 'DOCTOR', status: 'Active', mfa: 'Enabled' },
    { id: 'USR-04', name: 'Elena Rostova', role: 'COUNSELLOR', status: 'Active', mfa: 'Enabled' }
  ]);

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
            Monitor Google Gemini API health, database encryption keys, user roles, and security policies.
          </p>
        </div>

        <button className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-teal-500/30 rounded-xl text-xs font-semibold flex items-center gap-2 transition">
          <RefreshCw size={14} /> Refresh Health Diagnostics
        </button>
      </div>

      {/* Infrastructure Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Gemini Engine</span>
            <span className="badge-teal">100% ONLINE</span>
          </div>
          <p className="text-sm font-bold text-white mt-1">{systemMetrics.geminiStatus}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Supabase DB</span>
            <span className="badge-teal">CONNECTED</span>
          </div>
          <p className="text-sm font-bold text-white mt-1">{systemMetrics.dbStatus}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Redis Cache</span>
            <span className="badge-teal">ACTIVE</span>
          </div>
          <p className="text-sm font-bold text-white mt-1">{systemMetrics.redisCache}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span>Security Layer</span>
            <span className="badge-purple">AES-256 RLS</span>
          </div>
          <p className="text-sm font-bold text-white mt-1">{systemMetrics.securityMode}</p>
        </div>
      </div>

      {/* User Management & Security Table */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Lock size={16} className="text-rose-400" /> Platform User Directory & RBAC Security
          </h3>
          <span className="badge-teal">4 ACTIVE USERS</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3">User ID & Name</th>
                <th className="py-3 px-3">RBAC Role</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3">MFA Security</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {activeUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/60 transition">
                  <td className="py-3 px-3">
                    <p className="font-bold text-white font-sans">{u.name}</p>
                    <span className="text-[10px] text-slate-500">{u.id}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="badge-purple text-[10px]">{u.role}</span>
                  </td>
                  <td className="py-3 px-3 text-emerald-400 font-bold">{u.status}</td>
                  <td className="py-3 px-3 text-teal-300">{u.mfa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
