'use client';

import React, { useState } from 'react';
import { Activity, AlertTriangle, TrendingUp, BarChart3, RefreshCw } from 'lucide-react';
import { LocalSyntheticMetrics } from '../../simulation/syntheticMetrics';
import { Badge } from '../../components/ui/Badge';
import { MetricCard } from '../../components/ui/MetricCard';
import { ResponsiveContainer, AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function MonitoringPage() {
  const [data] = useState(() => LocalSyntheticMetrics.generateMonitoringTimeSeries(24));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Activity className="w-6 h-6 text-blue-400" />
            AI Observability, Latency & Drift Telemetry
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time latency distributions (P50/P95/P99), Model Drift (KSL), Data Drift (PSI), and error rates.
          </p>
        </div>

        <Badge variant="success">Monitoring Online</Badge>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="P95 Latency" value="38 ms" glow="blue" />
        <MetricCard title="P99 Latency" value="108 ms" glow="purple" />
        <MetricCard title="Model Drift (KSL)" value="0.034" subtext="Threshold < 0.08" glow="emerald" />
        <MetricCard title="Data Drift (PSI)" value="0.048" subtext="Threshold < 0.10" glow="none" />
      </div>

      {/* Latency Percentiles Chart */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-semibold text-white">Latency Distribution Percentiles (P50, P95, P99)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="latencyP50" name="P50 Latency (ms)" stroke="#3b82f6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="latencyP95" name="P95 Latency (ms)" stroke="#8b5cf6" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="latencyP99" name="P99 Latency (ms)" stroke="#f43f5e" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Error Rate Chart */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-semibold text-white">HTTP 4xx / 5xx Error Rate Percentage</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              <Area type="monotone" dataKey="errorRatePct" name="Error Rate (%)" stroke="#f43f5e" fill="#f43f5e22" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
