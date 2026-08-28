'use client';

import React from 'react';
import { Shield, ShieldAlert, CheckCircle2, Lock, AlertTriangle } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { MetricCard } from '../../components/ui/MetricCard';
import { SafetyEvent } from '../../types';

export default function AISafetyDashboardPage() {
  const store = useStore();

  const columns: Column<SafetyEvent>[] = [
    { key: 'timestamp', header: 'Timestamp', render: r => <span className="font-mono text-xs text-slate-500">{r.timestamp.split('T')[1].slice(0, 8)}</span> },
    { key: 'category', header: 'Category', render: r => <Badge variant="purple">{r.category}</Badge> },
    { key: 'ruleTriggered', header: 'Rule Triggered', render: r => <span className="font-semibold text-slate-100">{r.ruleTriggered}</span> },
    { key: 'inputSnippet', header: 'Input Snippet', render: r => <span className="font-mono text-xs text-slate-300 line-clamp-1">{r.inputSnippet}</span> },
    {
      key: 'actionTaken',
      header: 'Action',
      render: r => <Badge variant={r.actionTaken === 'Blocked' ? 'danger' : 'warning'}>{r.actionTaken}</Badge>,
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Shield className="w-6 h-6 text-emerald-400" />
            AI Safety & Content Moderation Dashboard
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time tracking of blocked toxic content, PII redactions, prompt injection attacks, and policy compliance.
          </p>
        </div>

        <Badge variant="success">99.4% Safety Score</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Safety Compliance" value="99.4%" glow="emerald" />
        <MetricCard title="Blocked Injections" value="14" glow="rose" />
        <MetricCard title="Redacted PII" value="48" glow="blue" />
        <MetricCard title="Toxic Outputs Filtered" value="0" glow="none" />
      </div>

      <DataGrid data={store.safetyEvents} columns={columns} searchPlaceholder="Search safety audit logs..." />
    </div>
  );
}
