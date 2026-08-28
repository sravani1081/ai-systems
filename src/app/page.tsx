'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Cpu, Database, FlaskConical, Bot, Rocket, ShieldCheck, Activity, Zap, 
  ArrowUpRight, RefreshCw, AlertTriangle, Plus, Play, HardDrive, FileText 
} from 'lucide-react';
import { MetricCard } from '../components/ui/MetricCard';
import { Badge } from '../components/ui/Badge';
import { useStore } from '../hooks/useStore';
import { LocalSyntheticMetrics } from '../simulation/syntheticMetrics';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line 
} from 'recharts';

export default function DashboardPage() {
  const store = useStore();
  const health = store.getSystemHealth();
  const [chartData] = useState(() => LocalSyntheticMetrics.generateMonitoringTimeSeries(24));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold tracking-tight text-white">AI Operations Control Plane</h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time telemetry, model deployment health, active agent execution, and system guardrails.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/playground"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            <Play className="w-4 h-4 fill-white" />
            Open Model Playground
          </Link>
          <Link
            href="/terminal"
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-medium text-xs rounded-xl transition-all"
          >
            <Zap className="w-4 h-4 text-blue-400" />
            Launch Terminal CLI
          </Link>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard
          title="Active Deployed Models"
          value={health.activeModels}
          change="+12% this week"
          isPositive={true}
          icon={Cpu}
          subtext="across 3 production endpoints"
          glow="blue"
        />
        <MetricCard
          title="Average Inference P95 Latency"
          value={`${health.avgLatencyMs} ms`}
          change="-4.2 ms optimization"
          isPositive={true}
          icon={Activity}
          subtext="Target SLA < 100ms"
          glow="emerald"
        />
        <MetricCard
          title="System Throughput"
          value={`${health.throughputRps} RPS`}
          change="+85 RPS peak"
          isPositive={true}
          icon={Zap}
          subtext="Peak load capacity 1,200 RPS"
          glow="purple"
        />
        <MetricCard
          title="Estimated Local Cost"
          value={`$${health.simulatedCostUsd.toFixed(2)}`}
          change="Demo Pricing Model"
          isPositive={true}
          icon={Rocket}
          subtext="Simulated compute & token usage"
          glow="none"
        />
      </div>

      {/* Main Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Latency & Throughput Time Series */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-semibold text-white">Inference Throughput & P95 Latency</h3>
              <p className="text-xs text-slate-400 mt-0.5">24-hour telemetry curve across all endpoints</p>
            </div>
            <Badge variant="success">Live Streaming</Badge>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="throughputRps" name="Throughput (RPS)" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRps)" />
                <Area type="monotone" dataKey="latencyP95" name="P95 Latency (ms)" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorLatency)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Drift & Data Quality */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-white">Model Drift & Data PSI</h3>
              <Badge variant="purple">KSL Metric</Badge>
            </div>
            <p className="text-xs text-slate-400 mb-6">Kolmogorov-Smirnov & Population Stability Index tracking</p>

            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData.slice(-12)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="timestamp" stroke="#64748b" fontSize={10} />
                  <YAxis stroke="#64748b" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '11px' }} />
                  <Line type="monotone" dataKey="modelDriftKsl" name="Model Drift (KSL)" stroke="#f43f5e" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="dataDriftPsi" name="Data Drift (PSI)" stroke="#f59e0b" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
            <span className="text-slate-400">Status: <span className="text-emerald-400 font-semibold">Normal (Drift &lt; 0.05)</span></span>
            <Link href="/monitoring" className="text-blue-400 hover:underline font-medium">Inspect Drift Details →</Link>
          </div>
        </div>
      </div>

      {/* Model & Agent Operational Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Model Registry Highlights */}
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400" />
              Active Models in Registry
            </h3>
            <Link href="/models" className="text-xs text-blue-400 hover:underline font-medium">View All ({store.models.length})</Link>
          </div>

          <div className="space-y-3">
            {store.models.map(m => (
              <div key={m.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-100">{m.name}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{m.description.substring(0, 55)}...</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-blue-400">{m.currentVersion}</span>
                  <Badge variant={m.status === 'Deployed' ? 'success' : 'default'}>{m.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active AI Agents & Workflows */}
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-semibold text-white flex items-center gap-2">
              <Bot className="w-4 h-4 text-purple-400" />
              Autonomous Agents & Workflows
            </h3>
            <Link href="/agents" className="text-xs text-purple-400 hover:underline font-medium">View Agents ({store.agents.length})</Link>
          </div>

          <div className="space-y-3">
            {store.agents.map(ag => (
              <div key={ag.id} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-100">{ag.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-slate-400">Tools: {ag.tools.length} built-in</span>
                    <span className="text-[10px] text-slate-400">• Memory: {ag.memoryType}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-300">{ag.executionCount} runs</span>
                  <Badge variant="purple">{ag.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
