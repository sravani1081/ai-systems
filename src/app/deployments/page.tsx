'use client';

import React, { useState } from 'react';
import { Rocket, RefreshCw, CheckCircle2, RotateCcw, Server, Activity } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { DeploymentEndpoint } from '../../types';

export default function DeploymentsPage() {
  const store = useStore();
  const { toast } = useToast();
  const [deployingId, setDeployingId] = useState<string | null>(null);

  const handleRollback = (ep: DeploymentEndpoint) => {
    setDeployingId(ep.id);
    toast('warning', 'Rollback Triggered', `Rolling back ${ep.name} to previous revision...`);

    setTimeout(() => {
      ep.status = 'Healthy';
      store.saveToStorage();
      setDeployingId(null);
      toast('success', 'Rollback Complete', `${ep.name} restored to stable release.`);
    }, 1200);
  };

  const columns: Column<DeploymentEndpoint>[] = [
    { key: 'name', header: 'Endpoint Name', render: r => <span className="font-semibold text-slate-100">{r.name}</span> },
    { key: 'environment', header: 'Env', render: r => <span className="font-mono text-xs text-purple-400 uppercase">{r.environment}</span> },
    { key: 'path', header: 'Path', render: r => <span className="font-mono text-xs text-blue-400">{r.path}</span> },
    { key: 'replicas', header: 'Replicas', render: r => <span className="font-mono text-xs text-slate-300">{r.replicas} pods</span> },
    {
      key: 'status',
      header: 'Status',
      render: r => (
        <Badge variant={r.status === 'Healthy' ? 'success' : 'warning'}>
          {deployingId === r.id ? 'Rolling back...' : r.status}
        </Badge>
      ),
    },
    { key: 'avgLatencyMs', header: 'Latency', render: r => <span className="font-mono text-xs font-bold text-emerald-400">{r.avgLatencyMs} ms</span> },
    {
      key: 'actions',
      header: 'Actions',
      sortable: false,
      render: r => (
        <button
          onClick={() => handleRollback(r)}
          disabled={deployingId === r.id}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl border border-slate-700 transition-all"
        >
          {deployingId === r.id ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5 text-amber-400" />}
          Rollback
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Rocket className="w-6 h-6 text-blue-400" />
            Deployment Lifecycle Simulator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulate container builds, health check probes, rolling updates, and emergency rollbacks.
          </p>
        </div>

        <Badge variant="success">Deployments Active</Badge>
      </div>

      <DataGrid data={store.endpoints} columns={columns} searchPlaceholder="Search deployments by name or environment..." />
    </div>
  );
}
