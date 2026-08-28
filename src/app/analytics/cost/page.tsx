'use client';

import React, { useState } from 'react';
import { DollarSign, BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { LocalCostEngine } from '../../../simulation/costEngine';
import { Badge } from '../../../components/ui/Badge';
import { MetricCard } from '../../../components/ui/MetricCard';
import { DataGrid, Column } from '../../../components/ui/DataGrid';
import { CostRecord } from '../../../types';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export default function CostAnalyticsPage() {
  const [costRecords] = useState(() => LocalCostEngine.generateHistoricalCostRecords());

  // Aggregate by date for bar chart
  const chartData = React.useMemo(() => {
    const map: Record<string, number> = {};
    costRecords.forEach(r => {
      map[r.date] = (map[r.date] || 0) + r.estimatedCostUsd;
    });
    return Object.keys(map).slice(-14).map(date => ({
      date: date.slice(5),
      costUsd: Number(map[date].toFixed(2)),
    }));
  }, [costRecords]);

  const totalCost = costRecords.reduce((sum, r) => sum + r.estimatedCostUsd, 0);

  const columns: Column<CostRecord>[] = [
    { key: 'date', header: 'Date', render: r => <span className="font-mono text-xs text-slate-300">{r.date}</span> },
    { key: 'modelName', header: 'Model Name', render: r => <span className="font-semibold text-slate-100">{r.modelName}</span> },
    { key: 'requestsCount', header: 'Requests', render: r => <span className="font-mono text-xs text-slate-400">{r.requestsCount.toLocaleString()}</span> },
    { key: 'tokenCount', header: 'Tokens', render: r => <span className="font-mono text-xs text-purple-400">{r.tokenCount.toLocaleString()}</span> },
    { key: 'computeHours', header: 'Compute Hours', render: r => <span className="font-mono text-xs text-slate-300">{r.computeHours} hrs</span> },
    { key: 'estimatedCostUsd', header: 'Est. Cost ($)', render: r => <span className="font-mono text-xs text-emerald-400 font-bold">${r.estimatedCostUsd.toFixed(2)}</span> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <DollarSign className="w-6 h-6 text-emerald-400" />
            AI Cost Analytics & Token Pricing Simulator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulated cost forecasting across model inference, compute hours, and vector storage.
          </p>
        </div>

        <Badge variant="warning">Simulated Demo Cost Model</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Demo Cost (30d)" value={`$${totalCost.toFixed(2)}`} glow="emerald" />
        <MetricCard title="Avg Daily Cost" value={`$${(totalCost / 30).toFixed(2)}`} glow="blue" />
        <MetricCard title="Tokens Processed" value="48.5M" glow="purple" />
        <MetricCard title="Compute Hours" value="124.2 hrs" glow="none" />
      </div>

      {/* Daily Cost Bar Chart */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <h3 className="text-base font-semibold text-white">Daily Cost Breakdown ($ USD)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              <Bar dataKey="costUsd" name="Daily Cost ($)" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cost Table */}
      <DataGrid data={costRecords} columns={columns} searchPlaceholder="Filter cost records by model or date..." />
    </div>
  );
}
