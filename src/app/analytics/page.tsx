'use client';

import React from 'react';
import { BarChart3, Users, Clock, ArrowUpRight, TrendingUp, Sparkles } from 'lucide-react';
import { LocalSyntheticTelemetry } from '../../simulation/syntheticTelemetry';
import { MetricCard } from '../../components/ui/MetricCard';
import { Badge } from '../../components/ui/Badge';

export default function AnalyticsPage() {
  const retention = LocalSyntheticTelemetry.generateRetentionData();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-purple-400" />
            Game Telemetry & Player Analytics
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulated player retention curves, daily active users (DAU), and average play session length.
          </p>
        </div>

        <Badge variant="purple">Synthetic Demo Telemetry</Badge>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Daily Active Players (DAU)"
          value="4,520"
          subtitle="Peak concurrent: 890"
          change="+18% week-over-week"
          isPositive={true}
          icon={Users}
        />
        <MetricCard
          title="Avg Session Duration"
          value="42 Mins"
          subtitle="Median playtime: 34 mins"
          icon={Clock}
        />
        <MetricCard
          title="D1 Player Retention"
          value="68%"
          subtitle="Industry benchmark: 40%"
          isPositive={true}
          change="Strong onboarding"
          icon={TrendingUp}
        />
        <MetricCard
          title="Quest Completion Rate"
          value="74.2%"
          subtitle="Chapter 1 Main Arc"
          icon={BarChart3}
        />
      </div>

      {/* Retention Cohort Table */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
        <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-slate-800 pb-2">
          30-Day Cohort Retention Matrix
        </span>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="text-slate-500 border-b border-slate-800">
              <tr>
                <th className="py-2">Cohort Day</th>
                <th>Active Players</th>
                <th>Retention %</th>
                <th>Avg Session (Mins)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-200">
              {retention.map(r => (
                <tr key={r.day}>
                  <td className="py-2.5 font-bold text-purple-400">{r.day}</td>
                  <td>{r.dau.toLocaleString()}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-slate-950 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500 rounded-full" style={{ width: `${r.retentionPct}%` }} />
                      </div>
                      <span>{r.retentionPct}%</span>
                    </div>
                  </td>
                  <td className="text-slate-400">{r.sessionLengthMins} mins</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
