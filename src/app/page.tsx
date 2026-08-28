'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Gamepad2, Layers, Globe, Users, Scroll, Swords, 
  Activity, Play, Plus, Sparkles, ArrowRight, ShieldCheck,
  Boxes, Bug, Rocket, FolderKanban
} from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { MetricCard } from '../components/ui/MetricCard';
import { Badge } from '../components/ui/Badge';

export default function DashboardPage() {
  const store = useStore();
  const activeProject = store.getActiveProject();

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden border border-purple-900/40 bg-gradient-to-r from-[#0d1224] via-[#161330] to-[#0d1224] p-6 lg:p-8">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <Badge variant="purple">GameFlow Studio Engine</Badge>
              <Badge variant="success">Local Demo Mode • 0 Keys</Badge>
            </div>
            <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              {activeProject?.name || 'Eldoria: Astral Shard'}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {activeProject?.description || 'Unified AI-assisted game development workspace for designing scenes, procedural worlds, dialogue trees, combat mechanics, and live playtesting.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/playtest"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              Launch Playtest
            </Link>
            <Link
              href="/studio/scenes"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-500/20 transition-all"
            >
              <Layers className="w-4 h-4" />
              Open Scene Editor
            </Link>
          </div>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Active Game Scenes"
          value={store.scenes.length.toString()}
          subtitle="Viewport object hierarchies"
          change="+1 this week"
          isPositive={true}
          icon={Layers}
        />
        <MetricCard
          title="NPCs & Characters"
          value={(store.npcs.length + store.characters.length).toString()}
          subtitle="With Behavior Trees & Dialogue"
          icon={Users}
        />
        <MetricCard
          title="Procedural Quests"
          value={store.quests.length.toString()}
          subtitle="Multi-stage objective graphs"
          icon={Scroll}
        />
        <MetricCard
          title="Build Health Score"
          value={`${activeProject?.buildHealthScore || 94}%`}
          subtitle="0 compilation errors"
          change="Optimal 60 FPS"
          isPositive={true}
          icon={Activity}
        />
      </div>

      {/* Quick Launchpad Studio Tools */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-4 h-4 text-purple-400" />
            <h2 className="text-base font-bold text-white tracking-tight">Studio Workspaces</h2>
          </div>
          <span className="text-xs text-slate-400 font-mono">100% In-Browser Simulation</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/studio/world"
            className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Globe className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Procedural World Builder</h3>
              <p className="text-xs text-slate-400 mt-1">Generate multi-octave FBM terrain, biomes, and dungeon POIs with seeded noise.</p>
            </div>
          </Link>

          <Link
            href="/ai-studio/behavior-trees"
            className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">NPC Behavior Tree Studio</h3>
              <p className="text-xs text-slate-400 mt-1">Design visual Selector & Sequence AI behavior trees for patrols, combat, and daily schedules.</p>
            </div>
          </Link>

          <Link
            href="/gameplay/combat"
            className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <Swords className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Combat Simulator</h3>
              <p className="text-xs text-slate-400 mt-1">Simulate real-time and turn-based battle calculations, crits, and status effect logs.</p>
            </div>
          </Link>

          <Link
            href="/playtest"
            className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Play className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">2D ECS Playtest Mode</h3>
              <p className="text-xs text-slate-400 mt-1">Play your game prototype in live 60 FPS HTML5 canvas with movement, collision, and NPC chat.</p>
            </div>
          </Link>

          <Link
            href="/testing/profiler"
            className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Activity className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Performance Profiler</h3>
              <p className="text-xs text-slate-400 mt-1">Monitor FPS stability, draw calls, memory heap allocation, and physics step times.</p>
            </div>
          </Link>

          <Link
            href="/builds"
            className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-purple-500/50 hover:bg-slate-900 transition-all group space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Rocket className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Build & Release Pipeline</h3>
              <p className="text-xs text-slate-400 mt-1">Validate assets, compile shaders, run automated tests, and bundle release packages.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
