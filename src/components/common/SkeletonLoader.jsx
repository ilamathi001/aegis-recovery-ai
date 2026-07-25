import React from 'react';

export default function SkeletonLoader({ count = 4, type = 'cards' }) {
  if (type === 'table') {
    return (
      <div className="space-y-3 animate-pulse">
        <div className="h-8 bg-slate-800/60 rounded-xl w-full"></div>
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="h-12 bg-slate-900/50 rounded-xl w-full border border-slate-800/40"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <div className="h-3 bg-slate-800 rounded w-24"></div>
            <div className="h-4 bg-slate-800 rounded-full w-12"></div>
          </div>
          <div className="h-8 bg-slate-800/80 rounded w-32"></div>
          <div className="h-3 bg-slate-800/50 rounded w-40"></div>
        </div>
      ))}
    </div>
  );
}
