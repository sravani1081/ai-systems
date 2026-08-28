'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Cpu, ArrowLeft, Play, Rocket, CheckCircle2, Clock, Activity, BarChart2, ShieldCheck 
} from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { useToast } from '../../../hooks/useToast';
import { Badge } from '../../../components/ui/Badge';
import { Tabs } from '../../../components/ui/Tabs';
import { MetricCard } from '../../../components/ui/MetricCard';

export default function ModelDetailPage() {
  const params = useParams();
  const router = useRouter();
  const store = useStore();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');

  const modelId = String(params?.id || '');
  const model = store.models.find(m => m.id === modelId);

  if (!model) {
    return (
      <div className="p-12 text-center glass-panel rounded-2xl max-w-lg mx-auto">
        <Cpu className="w-12 h-12 text-slate-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Model Not Found</h2>
        <p className="text-xs text-slate-400 mb-6">The requested model ID &quot;{modelId}&quot; does not exist in local registry.</p>
        <Link href="/models" className="px-4 py-2 bg-blue-600 text-white text-xs font-medium rounded-xl">
          Return to Registry
        </Link>
      </div>
    );
  }

  const currentVer = model.versions[0];

  const handleToggleDeployment = () => {
    if (model.status === 'Deployed') {
      model.status = 'Ready';
      toast('warning', 'Model Undeployed', `Model "${model.name}" status set to Ready.`);
    } else {
      model.status = 'Deployed';
      toast('success', 'Model Deployed', `Model "${model.name}" promoted to Production endpoint.`);
    }
    store.saveToStorage();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Navigation & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/models')}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{model.name}</h1>
              <Badge variant={model.status === 'Deployed' ? 'success' : 'purple'}>{model.status}</Badge>
            </div>
            <p className="text-xs text-slate-400 mt-1">{model.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={`/playground?model=${model.id}`}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium rounded-xl transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-slate-200" />
            Test in Playground
          </Link>
          <button
            onClick={handleToggleDeployment}
            className={`flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xl shadow-lg transition-all ${
              model.status === 'Deployed'
                ? 'bg-rose-600/20 text-rose-300 border border-rose-500/40 hover:bg-rose-600/30'
                : 'bg-blue-600 hover:bg-blue-500 text-white neural-glow'
            }`}
          >
            <Rocket className="w-3.5 h-3.5" />
            {model.status === 'Deployed' ? 'Un-deploy Model' : 'Deploy to Production'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'overview', label: 'Model Overview' },
          { id: 'versions', label: `Versions (${model.versions.length})` },
          { id: 'confusion', label: 'Confusion Matrix' },
          { id: 'features', label: 'Feature Importance' },
        ]}
      />

      {/* Overview Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Key Metrics */}
          {currentVer && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard title="Accuracy" value={`${(currentVer.metrics.accuracy * 100).toFixed(1)}%`} glow="emerald" />
              <MetricCard title="F1-Score" value={currentVer.metrics.f1Score.toFixed(3)} glow="blue" />
              <MetricCard title="P95 Latency" value={`${currentVer.metrics.latencyMs} ms`} glow="purple" />
              <MetricCard title="Throughput" value={`${currentVer.metrics.throughputRps} RPS`} glow="none" />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Model Metadata */}
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-semibold text-white">Model Architecture & Specifications</h3>
              <div className="divide-y divide-slate-800 text-xs">
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-400">Model ID</span>
                  <span className="font-mono text-slate-200">{model.id}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-400">Framework</span>
                  <span className="font-mono text-blue-400">{currentVer?.framework}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-400">Parameters Count</span>
                  <span className="font-semibold text-slate-200">{currentVer?.parametersCount}</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-400">Model Size</span>
                  <span className="text-slate-200">{currentVer?.sizeMb} MB</span>
                </div>
                <div className="py-2.5 flex justify-between">
                  <span className="text-slate-400">Linked Dataset</span>
                  <span className="font-mono text-slate-200">{currentVer?.datasetId} ({currentVer?.datasetVersion})</span>
                </div>
              </div>
            </div>

            {/* Hyperparameters */}
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="text-base font-semibold text-white">Training Hyperparameters</h3>
              {currentVer?.hyperparameters && (
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase">Learning Rate</span>
                    <span className="text-sm font-mono text-blue-400">{currentVer.hyperparameters.learningRate}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase">Batch Size</span>
                    <span className="text-sm font-mono text-purple-400">{currentVer.hyperparameters.batchSize}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase">Epochs</span>
                    <span className="text-sm font-mono text-emerald-400">{currentVer.hyperparameters.epochs}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[10px] uppercase">Optimizer</span>
                    <span className="text-sm font-mono text-amber-400">{currentVer.hyperparameters.optimizer}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Confusion Matrix Tab */}
      {activeTab === 'confusion' && currentVer?.confusionMatrix && (
        <div className="glass-panel p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-semibold text-white">Model Confusion Matrix Heatmap</h3>
          <p className="text-xs text-slate-400">Actual vs Predicted classification counts on validation split.</p>

          <div className="inline-block border border-slate-800 rounded-xl overflow-hidden p-4 bg-slate-950">
            <table className="text-xs text-center border-collapse">
              <thead>
                <tr>
                  <th className="p-2 text-slate-500 font-mono">Actual \ Pred</th>
                  {currentVer.confusionMatrix.labels.map((lbl: any) => (
                    <th key={lbl} className="p-3 font-semibold text-slate-300">{lbl}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {currentVer.confusionMatrix.matrix.map((row: any[], rIdx: number) => (
                  <tr key={rIdx}>
                    <td className="p-3 font-semibold text-slate-300 text-left">
                      {currentVer.confusionMatrix?.labels[rIdx]}
                    </td>
                    {row.map((val: any, cIdx: number) => {
                      const isDiagonal = rIdx === cIdx;
                      const bg = isDiagonal ? 'bg-blue-600/30 text-blue-300 font-bold border border-blue-500/40' : 'bg-slate-900 text-slate-400';
                      return (
                        <td key={cIdx} className={`p-4 rounded-lg m-1 ${bg}`}>
                          {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Feature Importance Tab */}
      {activeTab === 'features' && currentVer?.featureImportances && (
        <div className="glass-panel p-6 rounded-2xl space-y-6">
          <h3 className="text-base font-semibold text-white">Feature Importance Weights</h3>
          <div className="space-y-4 max-w-xl">
            {currentVer.featureImportances.map((f: any) => (
              <div key={f.feature} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300">{f.feature}</span>
                  <span className="text-blue-400 font-bold">{(f.importance * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-indigo-500" style={{ width: `${f.importance * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Versions Tab */}
      {activeTab === 'versions' && (
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-semibold text-white">Version History</h3>
          <div className="space-y-3">
            {model.versions.map((v: any) => (
              <div key={v.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold text-blue-400 font-mono">Version {v.version}</span>
                  <p className="text-xs text-slate-400 mt-1">{v.description}</p>
                </div>
                <div className="text-right text-xs">
                  <span className="text-slate-300 font-semibold">Accuracy: {(v.metrics.accuracy * 100).toFixed(1)}%</span>
                  <span className="block text-slate-500 text-[10px] mt-0.5">{v.createdAt.split('T')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
