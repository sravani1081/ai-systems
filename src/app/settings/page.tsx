'use client';

import React, { useState } from 'react';
import { Settings, Download, Upload, RotateCcw, ShieldCheck, Database, Check } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';

export default function SettingsPage() {
  const store = useStore();
  const { toast } = useToast();
  const [importJson, setImportJson] = useState('');

  const handleExport = () => {
    const jsonStr = store.exportStateAsJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aiengine-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('success', 'Backup Exported', 'Local platform state downloaded as JSON.');
  };

  const handleImport = () => {
    if (!importJson.trim()) return;
    const ok = store.importStateFromJSON(importJson);
    if (ok) {
      toast('success', 'State Imported', 'Restored platform data from JSON payload.');
      setImportJson('');
    } else {
      toast('error', 'Import Failed', 'Invalid JSON structure or version mismatch.');
    }
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all platform data to initial seed defaults?')) {
      store.resetToSeeds();
      toast('warning', 'Data Reset', 'Restored default seed models, datasets, and agents.');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-slate-300" />
          System Settings & Local Data Persistence
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Export local IndexedDB state as JSON, restore previous backups, or reset seed data.
        </p>
      </div>

      <div className="space-y-6">
        {/* Export JSON */}
        <div className="glass-panel p-6 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">Export Platform State</h3>
              <p className="text-xs text-slate-400 mt-0.5">Download all models, datasets, prompts, and agents as JSON backup.</p>
            </div>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
            >
              <Download className="w-4 h-4" />
              Download JSON State
            </button>
          </div>
        </div>

        {/* Import JSON */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-bold text-white">Import Backup JSON Payload</h3>
          <textarea
            rows={4}
            value={importJson}
            onChange={e => setImportJson(e.target.value)}
            placeholder="Paste exported JSON state payload here..."
            className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
          />
          <button
            onClick={handleImport}
            disabled={!importJson.trim()}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-medium text-xs rounded-xl shadow-lg neural-glow-accent transition-all"
          >
            <Upload className="w-4 h-4" />
            Import JSON State
          </button>
        </div>

        {/* Reset */}
        <div className="glass-panel p-6 rounded-2xl space-y-3 border-rose-500/30">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-rose-400">Reset System to Seed Defaults</h3>
              <p className="text-xs text-slate-400 mt-0.5">Clears local storage and regenerates initial seed data.</p>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2 bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/40 font-medium text-xs rounded-xl transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              Reset All Seeds
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
