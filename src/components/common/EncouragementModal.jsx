import React, { useState } from 'react';
import { Heart, Send, X, Sparkles, MessageCircle } from 'lucide-react';

export default function EncouragementModal({ isOpen, onClose, onSend, initialMessage = '', recipientName = 'Alex Jenkins' }) {
  const [message, setMessage] = useState(initialMessage);
  const maxChars = 280;

  if (!isOpen) return null;

  const templates = [
    "Keep going! We're proud of you ❤️",
    "One day at a time. You can do this.",
    "Remember why you started.",
    "Stay strong. Your family believes in you.",
    "You've already made amazing progress."
  ];

  const handleTemplateClick = (template) => {
    setMessage(template);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend(message.trim());
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-panel max-w-lg w-full p-6 rounded-2xl border border-purple-500/40 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="badge-purple flex items-center gap-1">
                <Heart size={12} /> CAREGIVER ENCOURAGEMENT
              </span>
              <span className="text-xs font-mono text-slate-400">Direct Patient Support Ping</span>
            </div>
            <h3 className="text-xl font-bold text-white">Send Encouragement Ping</h3>
          </div>

          <button 
            onClick={onClose}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Recipient Input (Auto-filled) */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Recipient Patient
            </label>
            <div className="w-full bg-slate-900/80 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-teal-300 font-bold flex items-center justify-between">
              <span>{recipientName}</span>
              <span className="badge-teal text-[10px]">PATIENT ID: P-104</span>
            </div>
          </div>

          {/* Quick Message Templates */}
          <div>
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 flex items-center gap-1">
              <Sparkles size={12} className="text-purple-400" /> Quick Message Templates
            </label>
            <div className="flex flex-wrap gap-1.5">
              {templates.map((tpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTemplateClick(tpl)}
                  className="px-2.5 py-1 bg-slate-900/80 hover:bg-purple-950/60 text-slate-300 hover:text-purple-200 border border-slate-800 hover:border-purple-500/40 rounded-lg text-[11px] font-medium transition text-left"
                >
                  {tpl}
                </button>
              ))}
            </div>
          </div>

          {/* Textarea with Character Counter */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Encouragement Message
              </label>
              <span className={`text-[10px] font-mono font-bold ${message.length > maxChars ? 'text-rose-400' : 'text-slate-500'}`}>
                {message.length} / {maxChars}
              </span>
            </div>
            <textarea
              rows={4}
              maxLength={maxChars}
              placeholder="Type your encouraging words here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl p-3 text-xs text-white placeholder:text-slate-600 focus:outline-none transition leading-relaxed resize-none"
            />
          </div>

          {/* Modal Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-xl transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!message.trim() || message.length > maxChars}
              className="px-5 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-purple-600/30 transition"
            >
              <Send size={14} />
              <span>Send Encouragement</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
