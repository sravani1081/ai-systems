'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Gamepad2, Search, Sparkles, CheckCircle2, ChevronDown, 
  FolderKanban, Bell, ShieldCheck, Download, Plus
} from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from './Badge';

export function Navbar() {
  const store = useStore();
  const activeProject = store.getActiveProject();
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-[#090d16]/90 backdrop-blur-md">
      <div className="flex h-14 items-center justify-between px-4 lg:px-6">
        {/* Left: Brand & Project Switcher */}
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-white tracking-tight">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/20">
              <Gamepad2 className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold tracking-wider bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                GAMEFLOW
              </span>
              <span className="text-[10px] font-mono tracking-widest text-purple-400 -mt-1 font-semibold">
                AI GAME STUDIO
              </span>
            </div>
          </Link>

          {/* Project Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProjectDropdown(!showProjectDropdown)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-900/80 border border-slate-700/70 hover:border-purple-500/50 transition-all text-xs text-slate-200"
            >
              <FolderKanban className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-semibold max-w-[140px] truncate">{activeProject?.name || 'Select Project'}</span>
              <Badge variant="purple">{activeProject?.genre || 'RPG'}</Badge>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
            </button>

            {showProjectDropdown && (
              <div className="absolute left-0 mt-1.5 w-64 rounded-lg bg-slate-900 border border-slate-800 shadow-2xl z-50 p-2 space-y-1">
                <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase tracking-wider">
                  Active Projects
                </div>
                {store.projects.map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      store.setActiveProject(p.id);
                      setShowProjectDropdown(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-md flex items-center justify-between text-xs transition-colors ${
                      p.id === activeProject?.id ? 'bg-purple-950/60 text-purple-200 border border-purple-800/60' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <div className="font-medium text-slate-100">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.genre} • {p.version}</div>
                    </div>
                    {p.id === activeProject?.id && <CheckCircle2 className="w-3.5 h-3.5 text-purple-400" />}
                  </button>
                ))}
                <div className="pt-2 border-t border-slate-800">
                  <Link
                    href="/projects/new"
                    onClick={() => setShowProjectDropdown(false)}
                    className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    New Game Project
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center: Global Search & Shortcuts */}
        <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              readOnly
              onClick={() => {
                const event = new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true });
                document.dispatchEvent(event);
              }}
              placeholder="Search assets, NPCs, quests, levels... (Ctrl + K)"
              className="w-full h-9 pl-9 pr-12 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 cursor-pointer hover:border-slate-700 transition-colors"
            />
            <kbd className="absolute right-2.5 top-2 px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] text-slate-400 font-mono">
              Ctrl+K
            </kbd>
          </div>
        </div>

        {/* Right: Mode Badges, Save Indicator & Profile */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono text-emerald-400 font-semibold">Local Demo Mode</span>
          </div>

          <div className="h-4 w-px bg-slate-800 hidden sm:block" />

          <Badge variant="success" className="hidden lg:inline-flex gap-1 items-center">
            <ShieldCheck className="w-3 h-3" />
            Zero Secret Keys
          </Badge>

          <Link
            href="/settings"
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors"
            title="Export Local State Backup"
          >
            <Download className="w-4 h-4" />
          </Link>

          <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center font-bold text-xs text-white border border-purple-400/30">
              AV
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
