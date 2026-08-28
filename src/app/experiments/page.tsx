'use client';

import React, { useState } from 'react';
import { FlaskConical, Plus, Trophy, ArrowRight, BarChart2, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { ExperimentRun } from '../../types';

export default function ExperimentsPage() {
  const store = useStore();
  const exp = store.experiments[0];

  const columns: Column<ExperimentRun>[] = [
    { key: 'name', header: 'Run Name', render: r => <span className="font-semibold text-slate-100">{r.name}</span> },
    { key: 'modelVersion', header: 'Model Version', render: r => <span className="font-mono text-xs text-blue-400">{r.modelVersion}</span> },
    {
      key: 'learningRate',
      header: 'Learning Rate',
      render: r => <span className="font-mono text-xs text-purple-400">{r.parameters.learningRate}</span>,
    },
    {
      key: 'accuracy',
      header: 'Accuracy',
      render: r => <span className="font-mono text-xs font-bold text-emerald-400">{(r.metrics.accuracy * 100).toFixed(1)}%</span>,
    },
    {
      key: 'f1Score',
      header: 'F1-Score',
      render: r => <span className="font-mono text-xs text-slate-200">{r.metrics.f1Score.toFixed(3)}</span>,
    },
    {
      key: 'latencyMs',
      header: 'Latency',
      render: r => <span className="font-mono text-xs text-slate-300">{r.metrics.latencyMs} ms</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: r => <Badge variant={r.status === 'completed' ? 'success' : 'warning'}>{r.status}</Badge>,
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <FlaskConical className="w-6 h-6 text-purple-400" />
            Experiment Tracking & Hyperparameter Sweeps
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Compare model parameters, metrics, duration, and select winner runs.
          </p>
        </div>

        <Badge variant="purple">Experiment Active</Badge>
      </div>

      {exp && (
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">{exp.name}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{exp.description}</p>
            </div>
            {exp.bestRunId && (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold glow-emerald">
                <Trophy className="w-4 h-4" />
                Best Run: run-102 (Acc 94.2%)
              </div>
            )}
          </div>

          {/* Runs Table */}
          <DataGrid data={exp.runs} columns={columns} searchPlaceholder="Search runs by parameter or version..." />
        </div>
      )}
    </div>
  );
}
