'use client';

import React from 'react';
import { Play, Sparkles, Gamepad2, ShieldCheck } from 'lucide-react';
import { PlaytestCanvas } from '../../components/ui/PlaytestCanvas';
import { Badge } from '../../components/ui/Badge';

export default function PlaytestPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Play className="w-6 h-6 text-emerald-400 fill-emerald-400" />
            Interactive 2D Playtest Viewport
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time Entity-Component-System (ECS) simulation loop with WASD input, collision physics, and NPC interactions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="success">60 FPS Game Loop</Badge>
          <Badge variant="purple">HTML5 Canvas Engine</Badge>
        </div>
      </div>

      <PlaytestCanvas />
    </div>
  );
}
