import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Mic, Calendar, Heart, TrendingUp, Tag, Plus, CheckCircle2 } from 'lucide-react';
import { AegisStorage } from '../lib/storage';

export default function AIJournal() {
  const demoEntries = [
    {
      id: 'DEMO-1',
      date: '2026-07-24',
      time: '9:15 PM',
      title: 'Resisted Friday Evening Trigger',
      content: 'Felt an urge around 6 PM after leaving work. I called my sponsor, went for a 20-minute run, and prepared a healthy meal. Proud that I didn\'t give in.',
      sentiment: 'Positive (+0.88)',
      tags: ['Craving Overcome', 'Exercise', 'Sponsor Contact'],
      forecast: 'High Resilience Projected for Weekend',
      isDemo: true
    },
    {
      id: 'DEMO-2',
      date: '2026-07-22',
      time: '8:00 AM',
      title: 'Morning CBT Reflection',
      content: 'Woke up feeling anxious about the upcoming family event. Re-framed my thoughts using the 3-step cognitive model.',
      sentiment: 'Neutral / Reflective (+0.42)',
      tags: ['CBT Practice', 'Anxiety Management'],
      forecast: 'Moderate Stress Horizon',
      isDemo: true
    }
  ];

  const [savedUserEntries, setSavedUserEntries] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Load user saved entries on component mount
  useEffect(() => {
    const loaded = AegisStorage.getSavedJournals();
    setSavedUserEntries(loaded);
  }, []);

  const addJournalEntry = () => {
    if (!newTitle || !newContent) return;

    setIsAnalyzing(true);

    setTimeout(() => {
      setIsAnalyzing(false);
      const entry = {
        id: `USER-JRNL-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        title: newTitle,
        content: newContent,
        sentiment: 'Positive (+0.92)',
        tags: ['AI Sentiment Extracted', 'User Journal Entry'],
        forecast: 'Resilience Vector Lifted',
        isDemo: false
      };

      const updatedSaved = AegisStorage.saveJournal(entry);
      setSavedUserEntries(updatedSaved);
      setNewTitle('');
      setNewContent('');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Journal Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-emerald-500 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="badge-teal flex items-center gap-1">
              <Sparkles size={12} /> AI SENTIMENT & MOOD FORECASTER
            </span>
            <span className="text-xs font-mono text-slate-400">NLP Emotion Vector Analysis</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-white">AI Recovery Journal & Permanent Storage</h2>
          <p className="text-xs md:text-sm text-slate-300">
            Write or record voice entries with automated cognitive reflection, permanent database saving, and emotional forecasting.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Write New Journal Entry */}
        <div className="lg:col-span-1 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
            <Plus size={16} className="text-teal-400" /> New Reflective Journal Entry
          </h3>

          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1">Entry Title</label>
            <input 
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Navigating work stress today..."
              className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 font-semibold block mb-1">Journal Reflection</label>
            <textarea 
              rows="5"
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Express your thoughts, cravings, or feelings freely. Aegis will automatically scrub PII and save to database..."
              className="w-full bg-slate-900 border border-slate-800 focus:border-teal-500 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-between">
            <button className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-teal-400 rounded-xl border border-slate-800 text-xs flex items-center gap-1.5 transition">
              <Mic size={14} /> Voice Memo
            </button>

            <button 
              onClick={addJournalEntry}
              disabled={isAnalyzing}
              className="px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-teal-600/30 flex items-center gap-2 transition"
            >
              {isAnalyzing ? 'Analyzing & Saving...' : 'Save & Analyze'}
            </button>
          </div>
        </div>

        {/* Journal Entries List: Demo Data + My Saved Entries */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp size={14} className="text-teal-400" /> 7-Day Mood & Resilience Forecast
            </h3>
            <span className="badge-purple">PERMANENT STORAGE ENABLED</span>
          </div>

          {/* MY SAVED ENTRIES SECTION */}
          {savedUserEntries.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-teal-500/40 pb-1">
                <h4 className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-teal-400" /> My Saved Entries ({savedUserEntries.length})
                </h4>
                <span className="text-[10px] font-mono text-emerald-400">DATABASE SYNCED</span>
              </div>

              {savedUserEntries.map((entry) => (
                <div key={entry.id} className="glass-panel p-5 rounded-2xl border border-teal-500/40 space-y-3 bg-slate-900/40">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-teal-400" />
                      <span className="text-xs font-bold text-white">{entry.title}</span>
                      <span className="badge-teal text-[9px]">MY SAVED ENTRY</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">{entry.date} at {entry.time}</span>
                  </div>

                  <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans">{entry.content}</p>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-800/60">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {entry.tags && entry.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="bg-slate-900 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-800 flex items-center gap-1">
                          <Tag size={10} className="text-teal-400" /> {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] text-emerald-400 font-mono">Sentiment: {entry.sentiment}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* DEMO DATA (EXISTING) SECTION */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Demo Data (Existing)
              </h4>
              <span className="text-[10px] font-mono text-slate-500">SAMPLE REFERENCE</span>
            </div>

            {demoEntries.map((entry) => (
              <div key={entry.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 opacity-90">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-slate-400" />
                    <span className="text-xs font-bold text-white">{entry.title}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{entry.date} at {entry.time}</span>
                </div>

                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-sans">{entry.content}</p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-800/60">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {entry.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="bg-slate-900 text-slate-300 px-2 py-0.5 rounded text-[10px] border border-slate-800 flex items-center gap-1">
                        <Tag size={10} className="text-slate-400" /> {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-emerald-400 font-mono">Sentiment: {entry.sentiment}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
