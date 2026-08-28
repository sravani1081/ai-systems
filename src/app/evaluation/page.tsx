'use client';

import React from 'react';
import { CheckSquare, BarChart2, ShieldCheck, Cpu } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';
import { MetricCard } from '../../components/ui/MetricCard';

export default function ModelEvaluationPage() {
  const store = useStore();
  const model = store.models[0];
  const ver = model?.versions[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <CheckSquare className="w-6 h-6 text-blue-400" />
            Model Evaluation & Benchmark Reports
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Evaluate models on precision, recall, F1, ROC-AUC, and slice-based subgroup performance.
          </p>
        </div>

        <Badge variant="success">Evaluation Complete</Badge>
      </div>

      {ver && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard title="Overall Accuracy" value={`${(ver.metrics.accuracy * 100).toFixed(1)}%`} glow="emerald" />
            <MetricCard title="Precision" value={ver.metrics.precision.toFixed(3)} glow="blue" />
            <MetricCard title="Recall" value={ver.metrics.recall.toFixed(3)} glow="purple" />
            <MetricCard title="F1 Score" value={ver.metrics.f1Score.toFixed(3)} glow="none" />
          </div>

          {/* Subgroup Slices Evaluation */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-base font-semibold text-white">Slice-Based Subgroup Evaluation</h3>
            <p className="text-xs text-slate-400">Model accuracy breakdown across different ticket domains and customer tiers.</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase">
                    <th className="p-3">Subgroup Slice</th>
                    <th className="p-3">Sample Size</th>
                    <th className="p-3">Accuracy</th>
                    <th className="p-3">Precision</th>
                    <th className="p-3">Recall</th>
                    <th className="p-3">F1 Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3 font-semibold text-slate-200">Billing Inquiry Tickets</td>
                    <td className="p-3 font-mono text-slate-400">4,200</td>
                    <td className="p-3 font-mono text-emerald-400 font-bold">95.4%</td>
                    <td className="p-3 font-mono text-slate-300">0.951</td>
                    <td className="p-3 font-mono text-slate-300">0.958</td>
                    <td className="p-3 font-mono text-slate-300">0.954</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3 font-semibold text-slate-200">Technical API Integration</td>
                    <td className="p-3 font-mono text-slate-400">3,800</td>
                    <td className="p-3 font-mono text-emerald-400 font-bold">93.2%</td>
                    <td className="p-3 font-mono text-slate-300">0.928</td>
                    <td className="p-3 font-mono text-slate-300">0.936</td>
                    <td className="p-3 font-mono text-slate-300">0.932</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3 font-semibold text-slate-200">Enterprise SLA Accounts</td>
                    <td className="p-3 font-mono text-slate-400">2,500</td>
                    <td className="p-3 font-mono text-emerald-400 font-bold">96.8%</td>
                    <td className="p-3 font-mono text-slate-300">0.965</td>
                    <td className="p-3 font-mono text-slate-300">0.970</td>
                    <td className="p-3 font-mono text-slate-300">0.967</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
