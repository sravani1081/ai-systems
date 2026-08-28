'use client';

import React from 'react';
import { BarChart3, Activity, Zap, Users } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import { MetricCard } from '../../../components/ui/MetricCard';

export default function UsageAnalyticsPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-blue-400" />
            System Usage & Traffic Analytics
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Request volume trends, agent execution counts, RAG query density, and active users.
          </p>
        </div>

        <Badge variant="success">Analytics Online</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Total Requests (24h)" value="79,860" glow="blue" />
        <MetricCard title="RAG Vector Searches" value="14,210" glow="purple" />
        <MetricCard title="Agent Executions" value="1,420" glow="emerald" />
        <MetricCard title="Active Teammates" value="4 members" glow="none" />
      </div>
    </div>
  );
}
