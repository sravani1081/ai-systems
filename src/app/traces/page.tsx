'use client';

import React, { useState } from 'react';
import { GitPullRequest, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import { LocalSyntheticMetrics } from '../../simulation/syntheticMetrics';
import { Badge } from '../../components/ui/Badge';
import { AITrace } from '../../types';

export default function TracingVisualizerPage() {
  const [traces] = useState(() => LocalSyntheticMetrics.generateTraces());
  const [selectedTrace, setSelectedTrace] = useState<AITrace>(traces[0]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <GitPullRequest className="w-6 h-6 text-purple-400" />
            AI Step Execution Tracing Visualizer
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Distributed waterfall traces showing step durations across Router → Guardrails → Vector Store → LLM Synthesis.
          </p>
        </div>

        <Badge variant="purple">Waterfall Spans</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traces List */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Recent Request Traces</h3>
          {traces.map(tr => {
            const isSelected = selectedTrace.id === tr.id;
            return (
              <div
                key={tr.id}
                onClick={() => setSelectedTrace(tr)}
                className={`p-4 rounded-xl glass-panel cursor-pointer transition-all ${
                  isSelected ? 'border-blue-500/60 bg-blue-500/10 ring-2 ring-blue-500/40' : 'hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-blue-400">{tr.id}</span>
                  <Badge variant="success">{tr.totalDurationMs} ms</Badge>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Req: {tr.requestId}</span>
                  <span>{tr.spans.length} spans</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Trace Waterfall View */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-base font-bold text-white">Trace Waterfall Spans — {selectedTrace.id}</h3>
              <p className="text-xs text-slate-400 mt-0.5">Total Request Duration: {selectedTrace.totalDurationMs}ms</p>
            </div>
            <Badge variant="success">Status 200 OK</Badge>
          </div>

          <div className="space-y-4">
            {selectedTrace.spans.map((span: any) => {
              const widthPct = Math.max(10, Math.round((span.durationMs / selectedTrace.totalDurationMs) * 100));
              return (
                <div key={span.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">{span.name}</span>
                    <span className="font-mono text-purple-400 font-bold">{span.durationMs} ms</span>
                  </div>

                  {/* Waterfall Bar */}
                  <div className="w-full h-3 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full" style={{ width: `${widthPct}%` }}></div>
                  </div>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono pt-1">
                    <span>Component: {span.component}</span>
                    <span>Started: {span.startedAt.split('T')[1].slice(0, 8)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
