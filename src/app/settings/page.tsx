'use client';

import React, { useState } from 'react';
import { Settings, Download, Upload, RotateCcw, ShieldCheck, Check, Database } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';

export default function SettingsPage() {
  const store = useStore();
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleExportBackup = () => {
    const data = {
      activeProjectId: store.activeProjectId,
      projects: store.projects,
      scenes: store.scenes,
      worldMaps: store.worldMaps,
      levels: store.levels,
      characters: store.characters,
      npcs: store.npcs,
      behaviorTrees: store.behaviorTrees,
      dialogueGraphs: store.dialogueGraphs,
      quests: store.quests,
      items: store.items,
      marketItems: store.marketItems,
      assets: store.assets,
      testCases: store.testCases,
      bugs: store.bugs,
      builds: store.builds,
      releases: store.releases,
      teamMembers: store.teamMembers,
      tasks: store.tasks,
      gdds: store.gdds,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gameflow-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 2500);
  };

  const handleResetSeeds = () => {
    if (confirm('Are you sure you want to restore default seed project datasets?')) {
      store.resetSeedData();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 2500);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Settings className="w-6 h-6 text-purple-400" />
            Studio Settings & Local Persistence
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Export JSON backups, restore project databases, and manage local storage caching.
          </p>
        </div>

        <Badge variant="success">Local-First Architecture</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Export Card */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2.5 text-white font-bold text-sm">
            <Database className="w-4 h-4 text-purple-400" />
            Export Project Database (JSON)
          </div>
          <p className="text-slate-400 leading-relaxed">
            Download your full GameFlow state including scenes, procedural worlds, dialogue trees, character stats, and bug tracker history as a standalone JSON backup file.
          </p>
          <button
            onClick={handleExportBackup}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg font-bold transition-all shadow-md shadow-purple-500/20"
          >
            {downloadSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Download className="w-4 h-4" />}
            {downloadSuccess ? 'Backup Downloaded!' : 'Export JSON Backup'}
          </button>
        </div>

        {/* Reset Card */}
        <div className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center gap-2.5 text-white font-bold text-sm">
            <RotateCcw className="w-4 h-4 text-rose-400" />
            Restore Initial Demo Seeds
          </div>
          <p className="text-slate-400 leading-relaxed">
            Reset the in-memory and local storage database back to the default pre-populated GameFlow projects (Eldoria RPG, Neon Grid, Pixel Realm).
          </p>
          <button
            onClick={handleResetSeeds}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-rose-900 text-rose-300 hover:text-white border border-rose-800/40 rounded-lg font-bold transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            {resetSuccess ? 'Restored Seeds!' : 'Reset to Default Seeds'}
          </button>
        </div>
      </div>
    </div>
  );
}
