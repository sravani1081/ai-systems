'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Cpu, Search, Terminal, Download, ShieldCheck, User, Bell, ChevronDown, Check 
} from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';

export const Navbar: React.FC = () => {
  const store = useStore();
  const { toast } = useToast();
  const [profileOpen, setProfileOpen] = useState(false);

  const handleExportJSON = () => {
    const jsonStr = store.exportStateAsJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aiengine-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast('success', 'Backup Exported', 'Local demo state saved as JSON file.');
  };

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-6">
      {/* Brand & Identity */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg neural-glow transition-transform group-hover:scale-105">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-bold tracking-tight text-white text-base">AIEngine <span className="text-blue-400">Systems</span></span>
            <span className="block text-[10px] text-slate-400 tracking-wider font-mono uppercase">Control Plane v2.4</span>
          </div>
        </Link>

        {/* Local Demo Pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold glow-emerald">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Local Demo Mode</span>
        </div>
      </div>

      {/* Global Search & Command Palette Trigger */}
      <div className="flex-1 max-w-md mx-6 hidden sm:block">
        <button
          onClick={() => {
            const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true });
            window.dispatchEvent(event);
          }}
          className="w-full flex items-center justify-between px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/50 text-slate-400 hover:text-slate-200 text-xs transition-all shadow-inner"
        >
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-400" />
            <span>Search models, datasets, agents...</span>
          </div>
          <kbd className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300 border border-slate-700">
            Ctrl + K
          </kbd>
        </button>
      </div>

      {/* Quick Action Buttons & Profile */}
      <div className="flex items-center gap-3">
        <Link
          href="/terminal"
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
          title="Open Terminal CLI"
        >
          <Terminal className="w-4 h-4 text-blue-400" />
        </Link>

        <button
          onClick={handleExportJSON}
          className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-900 border border-slate-800 hover:border-blue-500/40 text-slate-300 hover:text-white rounded-xl transition-all"
        >
          <Download className="w-3.5 h-3.5 text-blue-400" />
          <span>Export State</span>
        </button>

        {/* Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
              SC
            </div>
            <span className="hidden xl:block text-xs font-medium text-slate-200">Sarah Chen</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 glass-panel rounded-2xl border border-slate-800 shadow-2xl p-2 z-50 text-xs animate-in fade-in duration-100">
              <div className="p-3 border-b border-slate-800 mb-1">
                <p className="font-semibold text-white">Sarah Chen</p>
                <p className="text-slate-400 text-[11px]">sarah.chen@aiengine.internal</p>
                <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-semibold text-[10px]">
                  Role: ML Engineer
                </span>
              </div>
              <Link href="/team" onClick={() => setProfileOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 text-slate-300">
                Team & Permissions
              </Link>
              <Link href="/projects" onClick={() => setProfileOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 text-slate-300">
                AI Projects
              </Link>
              <Link href="/settings" onClick={() => setProfileOpen(false)} className="block p-2 rounded-lg hover:bg-slate-800 text-slate-300">
                System Settings
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
