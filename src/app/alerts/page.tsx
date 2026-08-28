'use client';

import React, { useState } from 'react';
import { Bell, Plus, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { Modal } from '../../components/ui/Modal';
import { AlertRule } from '../../types';

export default function AlertsPage() {
  const store = useStore();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [metric, setMetric] = useState<AlertRule['metric']>('latency_p95');
  const [threshold, setThreshold] = useState(200);

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newRule: AlertRule = {
      id: 'ar-' + Math.random().toString(36).substr(2, 7),
      name,
      metric,
      condition: '>',
      threshold,
      durationWindow: '5m',
      status: 'active',
      severity: 'high',
    };

    store.alertRules.unshift(newRule);
    store.saveToStorage();
    toast('success', 'Alert Rule Created', `Alert "${name}" initialized.`);
    setIsModalOpen(false);
    setName('');
  };

  const columns: Column<AlertRule>[] = [
    { key: 'name', header: 'Alert Rule Name', render: r => <span className="font-semibold text-slate-100">{r.name}</span> },
    { key: 'metric', header: 'Metric Monitored', render: r => <span className="font-mono text-xs text-blue-400">{r.metric}</span> },
    { key: 'threshold', header: 'Condition', render: r => <span className="font-mono text-xs text-purple-400">{r.condition} {r.threshold}</span> },
    { key: 'durationWindow', header: 'Window', render: r => <span className="font-mono text-xs text-slate-400">{r.durationWindow}</span> },
    {
      key: 'severity',
      header: 'Severity',
      render: r => <Badge variant={r.severity === 'critical' || r.severity === 'high' ? 'danger' : 'warning'}>{r.severity}</Badge>,
    },
    { key: 'status', header: 'Status', render: r => <Badge variant="success">{r.status}</Badge> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Bell className="w-6 h-6 text-amber-400" />
            Infrastructure & Safety Alert Rules
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Configure threshold rules for latency spikes, error rates, model drift, and guardrail violations.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          Create Alert Rule
        </button>
      </div>

      <DataGrid data={store.alertRules} columns={columns} searchPlaceholder="Search alert rules..." />

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Alert Rule" subtitle="Configure automated alert trigger threshold.">
        <form onSubmit={handleCreateRule} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Rule Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. High Error Rate Threshold (> 5%)"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Metric</label>
              <select
                value={metric}
                onChange={e => setMetric(e.target.value as any)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
              >
                <option value="latency_p95">Latency P95 (ms)</option>
                <option value="error_rate">Error Rate (%)</option>
                <option value="accuracy_drop">Accuracy Drop (KSL)</option>
                <option value="guardrail_violations">Guardrail Violations</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Threshold Value</label>
              <input
                type="number"
                value={threshold}
                onChange={e => setThreshold(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-medium rounded-xl">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-xl shadow-lg neural-glow">
              Save Rule
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
