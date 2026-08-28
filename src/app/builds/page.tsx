'use client';

import React, { useState } from 'react';
import { Boxes, Play, CheckCircle2, AlertCircle, Clock, Package, Terminal } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { BuildPipelineJob } from '../../types';
import { Badge } from '../../components/ui/Badge';

export default function BuildsPage() {
  const store = useStore();
  const [builds, setBuilds] = useState<BuildPipelineJob[]>(store.builds);
  const [isBuilding, setIsBuilding] = useState(false);
  const [activeJob, setActiveJob] = useState<BuildPipelineJob | null>(null);

  const handleStartBuild = () => {
    setIsBuilding(true);
    const newJob: BuildPipelineJob = {
      id: `build-job-${Date.now().toString().slice(-4)}`,
      projectId: store.activeProjectId,
      targetPlatform: 'PC',
      version: 'v0.8.5-alpha',
      status: 'Compiling',
      progressPct: 15,
      currentStep: 'Validating scene tree & dependencies',
      durationSeconds: 0,
      logs: ['[0.0s] Initializing GameFlow compiler pipeline...'],
      startedAt: new Date().toISOString(),
    };

    setActiveJob(newJob);

    // Step 1
    setTimeout(() => {
      newJob.progressPct = 45;
      newJob.currentStep = 'Compiling shaders and ECS logic';
      newJob.logs.push('[1.2s] Compiling 2D scene object hierarchy: OK');
      newJob.logs.push('[2.4s] Checking Behavior Tree state machines: 0 errors');
      setActiveJob({ ...newJob });
    }, 600);

    // Step 2
    setTimeout(() => {
      newJob.progressPct = 80;
      newJob.currentStep = 'Bundling audio and texture assets';
      newJob.logs.push('[3.8s] Packing 38 assets into game data package: OK');
      setActiveJob({ ...newJob });
    }, 1200);

    // Step 3
    setTimeout(() => {
      newJob.progressPct = 100;
      newJob.status = 'Success';
      newJob.currentStep = 'Build Complete';
      newJob.durationSeconds = 4.2;
      newJob.artifactSizeBytes = 41943040;
      newJob.logs.push('[4.2s] Artifact output: eldoria_v0.8.5_pc.zip (40.0 MB)');
      newJob.completedAt = new Date().toISOString();

      setActiveJob({ ...newJob });
      setBuilds(prev => [newJob, ...prev]);
      store.addBuildJob(newJob);
      setIsBuilding(false);
    }, 1800);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Boxes className="w-6 h-6 text-purple-400" />
            Build Pipeline & Packaging Simulator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulate asset validation, shader compilation, automated test execution, and target platform packaging.
          </p>
        </div>

        <button
          disabled={isBuilding}
          onClick={handleStartBuild}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          {isBuilding ? 'Compiling Build...' : 'Trigger Production Build'}
        </button>
      </div>

      {/* Live Build Active Job */}
      {activeJob && (
        <div className="p-5 rounded-xl bg-slate-900 border border-purple-500/40 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 animate-ping" />
              <span className="font-bold text-xs text-white">Active Job: {activeJob.id} ({activeJob.version})</span>
            </div>
            <Badge variant={activeJob.status === 'Success' ? 'success' : 'purple'}>{activeJob.status}</Badge>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>{activeJob.currentStep}</span>
              <span className="text-purple-300 font-bold">{activeJob.progressPct}%</span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-300"
                style={{ width: `${activeJob.progressPct}%` }}
              />
            </div>
          </div>

          {/* Terminal Console Logs */}
          <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1 max-h-32 overflow-y-auto">
            {activeJob.logs.map((log, idx) => (
              <div key={idx} className="text-emerald-400">{log}</div>
            ))}
          </div>
        </div>
      )}

      {/* Build History Table */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-slate-800 pb-2">
          Build Execution History
        </span>

        <div className="space-y-3">
          {builds.map(b => (
            <div
              key={b.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white font-sans">{b.id}</span>
                  <Badge variant="purple">{b.targetPlatform}</Badge>
                  <span className="text-purple-300">{b.version}</span>
                </div>
                <div className="text-[11px] text-slate-500">
                  Duration: {b.durationSeconds}s • Artifact: {(b.artifactSizeBytes ? b.artifactSizeBytes / (1024 * 1024) : 40).toFixed(1)} MB
                </div>
              </div>

              <Badge variant="success">
                <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                {b.status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
