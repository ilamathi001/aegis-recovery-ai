import React, { useState } from 'react';
import { MapPin, Navigation, ShieldCheck, AlertTriangle, Plus, Trash2, CheckCircle2, Shield } from 'lucide-react';

export default function SmartSafetyZones() {
  const [zones, setZones] = useState([
    { id: 1, name: 'Home Safe Haven', radius: '500m', type: 'safe', location: '1248 Oak Street, San Francisco', status: 'Active Safe Zone' },
    { id: 2, name: 'Recovery Community Center', radius: '300m', type: 'safe', location: '742 Mission St, San Francisco', status: 'Active Safe Zone' },
    { id: 3, name: 'Former High-Trigger Bar District', radius: '800m', type: 'trigger', location: 'Polk & Geary St, San Francisco', status: 'High-Risk Trigger Zone' }
  ]);

  const [newZoneName, setNewZoneName] = useState('');
  const [newZoneType, setNewZoneType] = useState('safe');

  const addZone = () => {
    if (!newZoneName) return;
    setZones([
      ...zones,
      {
        id: Date.now(),
        name: newZoneName,
        radius: '400m',
        type: newZoneType,
        location: 'Current GPS Coordinate',
        status: newZoneType === 'safe' ? 'Active Safe Zone' : 'High-Risk Trigger Zone'
      }
    ]);
    setNewZoneName('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-amber-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-amber flex items-center gap-1">
              <MapPin size={12} /> CONTEXTUAL GEOFENCING ENGINE
            </span>
            <span className="text-xs font-mono text-slate-400">PostGIS Spatial Queries • GPS Proximity Alerts</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">Smart Safety Zones & Trigger Management</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Define high-risk trigger zones and safe havens. Aegis provides real-time GPS rerouting and contextual safety warnings.
          </p>
        </div>
      </div>

      {/* Interactive Map Mock Visualizer & Zone Setup */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mock Map Panel */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 flex flex-col justify-between relative overflow-hidden min-h-[320px] bg-slate-950">
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#14b8a6_1px,transparent_1px)] [background-size:16px_16px]"></div>
          
          {/* Map Nodes Simulation */}
          <div className="relative z-10 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Navigation size={16} className="text-teal-400" /> Geofence Radar View
              </h3>
              <span className="badge-teal">GPS LOCK ACTIVE</span>
            </div>

            {/* Simulated Map Markers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-center">
                <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-xs font-bold text-emerald-300">Home Safe Haven</h4>
                <p className="text-[10px] text-slate-400 mt-1">Radius: 500m • Safe Zone</p>
              </div>

              <div className="p-4 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-center">
                <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="text-xs font-bold text-emerald-300">Recovery Center</h4>
                <p className="text-[10px] text-slate-400 mt-1">Radius: 300m • Safe Zone</p>
              </div>

              <div className="p-4 bg-rose-950/40 border border-rose-500/40 rounded-xl text-center animate-pulse">
                <div className="p-3 bg-rose-500/20 text-rose-400 rounded-full w-12 h-12 mx-auto mb-2 flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <h4 className="text-xs font-bold text-rose-300">High-Risk District</h4>
                <p className="text-[10px] text-rose-400 mt-1">Auto-Reroute Engaged</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span>Contextual Safety Recommendation: Avoid Polk St corridor after 8 PM.</span>
            <span className="text-teal-400 font-mono">Radar Active</span>
          </div>
        </div>

        {/* Add & List Zones */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider">Configure Safety Geofence</h3>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Zone Label</label>
              <input 
                type="text"
                value={newZoneName}
                onChange={(e) => setNewZoneName(e.target.value)}
                placeholder="e.g. Work Office or Trigger Street"
                className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-semibold block mb-1">Zone Type</label>
              <select 
                value={newZoneType}
                onChange={(e) => setNewZoneType(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
              >
                <option value="safe">Green Safe Haven (Support Zone)</option>
                <option value="trigger">Red High-Risk Trigger Zone (Alert Zone)</option>
              </select>
            </div>

            <button 
              onClick={addZone}
              className="w-full py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 transition"
            >
              <Plus size={14} /> Add Geofence Radius
            </button>
          </div>

          <div className="pt-3 border-t border-slate-800 space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Geofences ({zones.length})</h4>
            {zones.map((z) => (
              <div key={z.id} className="p-3 bg-slate-900/60 border border-slate-800 rounded-xl text-xs flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{z.name}</p>
                  <p className="text-[10px] text-slate-400">{z.location}</p>
                </div>
                <span className={z.type === 'safe' ? 'badge-teal text-[10px]' : 'badge-rose text-[10px]'}>
                  {z.type === 'safe' ? 'Safe' : 'Trigger'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
