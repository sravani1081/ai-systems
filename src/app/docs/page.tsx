'use client';

import React from 'react';
import { BookOpen, Terminal, Sparkles, Layers, Globe, Zap, Swords } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export default function DocumentationPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-purple-400" />
            GameFlow Platform Documentation
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Comprehensive manual, procedural algorithms reference, ECS architecture, and engine guides.
          </p>
        </div>

        <Badge variant="purple">Architecture Specs v1.0</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-purple-400 font-bold text-sm">
            <Globe className="w-4 h-4" />
            Procedural World & FBM Noise
          </div>
          <p className="text-slate-300 leading-relaxed">
            GameFlow utilizes Fractal Brownian Motion (FBM) noise layering multi-octave 2D value noise at frequencies scaled by persistence factors. Biomes are mapped deterministically via 2D elevation and moisture matrices.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
            <Zap className="w-4 h-4" />
            Entity-Component-System (ECS)
          </div>
          <p className="text-slate-300 leading-relaxed">
            The lightweight 2D playtest engine operates an explicit separation of entity data components (Transform, Sprite, Health, Physics) and execution systems (MovementSystem, AISystem, CollisionSystem) running at 60 FPS in HTML5 Canvas.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <Swords className="w-4 h-4" />
            Combat Math & Damage Mitigation
          </div>
          <p className="text-slate-300 leading-relaxed">
            Damage calculations factor weapon scaling multipliers, flat defense mitigation coefficients (0.4x), and status effect turn ticks (Poison, Burn) with 1.8x critical strike multipliers.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <Terminal className="w-4 h-4" />
            100% Local Persistence
          </div>
          <p className="text-slate-300 leading-relaxed">
            All project assets, scene graphs, behavior trees, and bug reports are stored directly in browser IndexedDB/localStorage with zero cloud dependencies or external API keys required.
          </p>
        </div>
      </div>
    </div>
  );
}
