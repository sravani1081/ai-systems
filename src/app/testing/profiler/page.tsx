'use client';

import React, { useState, useEffect } from 'react';
import { Activity, Play, Pause, RefreshCw, Cpu, Layers, HardDrive } from 'lucide-react';
import { LocalSyntheticTelemetry } from '../../../simulation/syntheticTelemetry';
import { PerformanceSnapshot } from '../../../types';
import { MetricCard } from '../../../components/ui/MetricCard';
import { Badge } from '../../../components/ui/Badge';

export default function ProfilerPage() {
  const [snapshot, setSnapshot] = useState<PerformanceSnapshot>(() =>
    LocalSyntheticTelemetry.generatePerformanceSnapshot(120)
  );
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setSnapshot(LocalSyntheticTelemetry.generatePerformanceSnapshot(120));
    }, 1500);
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Activity className="w-6 h-6 text-purple-400" />
            Performance Profiler & Frame Telemetry
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time simulated frame times, CPU usage, memory allocations, and draw calls.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLive(!isLive)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              isLive ? 'bg-emerald-950 text-emerald-300 border border-emerald-800' : 'bg-slate-800 text-slate-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {isLive ? 'Live Stream Active' : 'Stream Paused'}
          </button>
        </div>
      </div>

      {/* Primary KPI Profiler Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Frame Rate (FPS)"
          value={`${snapshot.fps} FPS`}
          subtitle={`${snapshot.frameTimeMs}ms / frame`}
          isPositive={snapshot.fps >= 55}
          change={snapshot.fps >= 55 ? 'Target 60 FPS' : 'Frame drop'}
          icon={Activity}
        />
        <MetricCard
          title="Memory Heap"
          value={`${snapshot.memoryMb} MB`}
          subtitle="V8 runtime allocated"
          icon={HardDrive}
        />
        <MetricCard
          title="GPU Draw Calls"
          value={snapshot.drawCalls.toString()}
          subtitle="Batch rendering active"
          icon={Layers}
        />
        <MetricCard
          title="CPU Core Load"
          value={`${snapshot.cpuUsagePct}%`}
          subtitle="Physics & ECS loop"
          icon={Cpu}
        />
      </div>

      {/* Detailed Timing Breakdown */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-slate-800 pb-2">
          Frame Time Step Breakdown
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-500">Physics Subsystem</span>
            <div className="text-xl font-bold text-purple-400">{snapshot.physicsTimeMs} ms</div>
            <div className="text-[11px] text-slate-500">AABB collision tests</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-500">AI Behavior Trees</span>
            <div className="text-xl font-bold text-blue-400">{snapshot.aiProcessingTimeMs} ms</div>
            <div className="text-[11px] text-slate-500">Sensory evaluation</div>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-slate-500">2D Viewport Render</span>
            <div className="text-xl font-bold text-emerald-400">{snapshot.renderTimeMs} ms</div>
            <div className="text-[11px] text-slate-500">HTML5 Canvas context</div>
          </div>
        </div>
      </div>
    </div>
  );
}
