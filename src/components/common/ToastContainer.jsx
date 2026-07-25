import React from 'react';
import { CheckCircle2, AlertTriangle, X, Info } from 'lucide-react';

export default function ToastContainer({ toasts = [], onCloseToast }) {
  if (!toasts.length) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto p-4 rounded-xl border shadow-xl backdrop-blur-xl flex items-start justify-between gap-3 text-xs transition-all duration-300 transform translate-y-0 animate-in fade-in slide-in-from-bottom-3 ${
            toast.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/40 text-rose-200 shadow-rose-950/50'
              : toast.type === 'warning'
              ? 'bg-amber-950/90 border-amber-500/40 text-amber-200 shadow-amber-950/50'
              : 'bg-teal-950/90 border-teal-500/40 text-teal-200 shadow-teal-950/50'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {toast.type === 'error' ? (
              <AlertTriangle size={16} className="text-rose-400 shrink-0 mt-0.5" />
            ) : toast.type === 'warning' ? (
              <AlertTriangle size={16} className="text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 size={16} className="text-teal-400 shrink-0 mt-0.5" />
            )}
            <div>
              {toast.title && <h5 className="font-bold text-white mb-0.5">{toast.title}</h5>}
              <p className="leading-relaxed">{toast.message}</p>
            </div>
          </div>

          <button
            onClick={() => onCloseToast(toast.id)}
            className="text-slate-400 hover:text-white transition p-0.5 rounded"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
