'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Search, Cpu, Database, FlaskConical, Bot, Terminal, ShieldAlert, Activity, FileText, Settings, Play, X 
} from 'lucide-react';

export const CommandPalette: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!isOpen) return null;

  const actions = [
    { label: 'Open Model Registry', category: 'Navigation', icon: Cpu, href: '/models' },
    { label: 'Open Datasets Catalog', category: 'Navigation', icon: Database, href: '/datasets' },
    { label: 'Open Model Playground', category: 'Testing', icon: Play, href: '/playground' },
    { label: 'Open Agent Builder', category: 'Build', icon: Bot, href: '/agents/builder' },
    { label: 'Open Visual Data Pipelines', category: 'Build', icon: Database, href: '/pipelines' },
    { label: 'Open Visual Workflows', category: 'Build', icon: FlaskConical, href: '/workflows' },
    { label: 'Open Observability & Monitoring', category: 'Ops', icon: Activity, href: '/monitoring' },
    { label: 'Open AI Safety & Guardrails', category: 'Security', icon: ShieldAlert, href: '/guardrails' },
    { label: 'Open Terminal CLI (`aiengine`)', category: 'Tools', icon: Terminal, href: '/terminal' },
    { label: 'Open API Documentation', category: 'Docs', icon: FileText, href: '/api-docs' },
    { label: 'System Settings & JSON Export', category: 'Settings', icon: Settings, href: '/settings' },
  ];

  const filtered = actions.filter(a =>
    a.label.toLowerCase().includes(query.toLowerCase()) ||
    a.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (href: string) => {
    setIsOpen(false);
    setQuery('');
    router.push(href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="w-full max-w-xl glass-panel rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col">
        {/* Input */}
        <div className="p-4 border-b border-slate-800 flex items-center gap-3 bg-slate-900/90">
          <Search className="w-5 h-5 text-blue-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command or search platform features... (Esc to close)"
            className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 outline-none"
          />
          <button onClick={() => setIsOpen(false)} className="p-1 text-slate-500 hover:text-slate-300">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">No matching commands found.</div>
          ) : (
            filtered.map((act, idx) => {
              const Icon = act.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(act.href)}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/80 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-blue-400 group-hover:border-blue-500/40">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm font-medium text-slate-200 group-hover:text-white">{act.label}</span>
                  </div>
                  <span className="text-[10px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                    {act.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="p-3 border-t border-slate-800 bg-slate-900/50 flex items-center justify-between text-[11px] text-slate-500">
          <span>Use ↑ ↓ to navigate</span>
          <span className="terminal-font">Ctrl + K</span>
        </div>
      </div>
    </div>
  );
};
