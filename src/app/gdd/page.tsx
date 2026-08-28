'use client';

import React, { useState } from 'react';
import { FileText, Save, Download, Sparkles, BookOpen, Check } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';

export default function GDDPage() {
  const store = useStore();
  const doc = store.gdds[0];

  const [summary, setSummary] = useState(doc?.executiveSummary || '');
  const [gameplayLoop, setGameplayLoop] = useState(doc?.coreGameplayLoop || '');
  const [narrative, setNarrative] = useState(doc?.narrativeOutline || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-purple-400" />
            Game Design Document (GDD)
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Author and export living design documents, narrative arcs, target audiences, and core mechanics.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-purple-500/20"
        >
          {savedSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
          {savedSuccess ? 'Document Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-6">
        <div className="space-y-4 text-xs">
          <div>
            <label className="text-slate-300 font-bold uppercase tracking-wider block mb-1.5">
              1. Executive Summary & Core Pitch
            </label>
            <textarea
              rows={3}
              value={summary}
              onChange={e => setSummary(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500 leading-relaxed"
            />
          </div>

          <div>
            <label className="text-slate-300 font-bold uppercase tracking-wider block mb-1.5">
              2. Core Gameplay Loop
            </label>
            <textarea
              rows={3}
              value={gameplayLoop}
              onChange={e => setGameplayLoop(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500 leading-relaxed"
            />
          </div>

          <div>
            <label className="text-slate-300 font-bold uppercase tracking-wider block mb-1.5">
              3. Narrative Outline & Setting
            </label>
            <textarea
              rows={4}
              value={narrative}
              onChange={e => setNarrative(e.target.value)}
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-lg text-slate-200 focus:outline-none focus:border-purple-500 leading-relaxed"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
