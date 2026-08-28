'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Database, ArrowLeft, Table, BarChart2, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { MetricCard } from '../../../components/ui/MetricCard';
import { Badge } from '../../../components/ui/Badge';

export default function DatasetDetailPage() {
  const params = useParams();
  const router = useRouter();
  const store = useStore();

  const datasetId = String(params?.id || '');
  const dataset = store.datasets.find(d => d.id === datasetId);

  if (!dataset) {
    return (
      <div className="p-12 text-center glass-panel rounded-2xl max-w-lg mx-auto">
        <Database className="w-12 h-12 text-slate-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Dataset Not Found</h2>
        <Link href="/datasets" className="px-4 py-2 bg-blue-600 text-white text-xs font-medium rounded-xl">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const ver = dataset.versions[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push('/datasets')}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-white">{dataset.name}</h1>
            <p className="text-xs text-slate-400 mt-1">{dataset.description}</p>
          </div>
        </div>

        <Link
          href={`/datasets/${dataset.id}/explorer`}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
        >
          <Table className="w-4 h-4" />
          Launch Interactive Data Explorer
        </Link>
      </div>

      {/* KPI Cards */}
      {ver && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard title="Total Records" value={ver.recordsCount.toLocaleString()} glow="blue" />
          <MetricCard title="Quality Score" value={`${ver.quality.overallScore.toFixed(1)}%`} glow="emerald" />
          <MetricCard title="Size" value={`${ver.sizeMb} MB`} glow="purple" />
          <MetricCard title="Split Ratio" value="80 / 10 / 10" subtext="Train / Val / Test" glow="none" />
        </div>
      )}

      {/* Quality Metrics Breakdown */}
      {ver && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-base font-semibold text-white">Data Quality Audit Scorecard</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Completeness (Non-null ratio)</span>
                <span className="font-mono text-emerald-400 font-bold">{ver.quality.completeness}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-emerald-500" style={{ width: `${ver.quality.completeness}%` }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-400">Uniqueness (Deduplication score)</span>
                <span className="font-mono text-blue-400 font-bold">{ver.quality.uniqueness}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: `${ver.quality.uniqueness}%` }}></div>
              </div>

              <div className="flex justify-between items-center text-xs pt-2">
                <span className="text-slate-400">Validity (Type conformance)</span>
                <span className="font-mono text-purple-400 font-bold">{ver.quality.validity}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: `${ver.quality.validity}%` }}></div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <h3 className="text-base font-semibold text-white">Feature Statistics Overview</h3>
            <div className="divide-y divide-slate-800 text-xs">
              {dataset.features?.map((f: any) => (
                <div key={f.name} className="py-2.5 flex justify-between items-center">
                  <div>
                    <span className="font-mono font-bold text-slate-200">{f.name}</span>
                    <span className="ml-2 text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">{f.type}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-300 font-mono">{f.uniqueValues.toLocaleString()} unique</span>
                    <span className="block text-[10px] text-slate-500">Missing: {f.missingPercentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
