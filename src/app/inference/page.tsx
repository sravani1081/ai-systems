'use client';

import React, { useState } from 'react';
import { Zap, Search, Filter } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';

export default function InferenceLogsPage() {
  const store = useStore();

  const [logs] = useState(() => {
    const list = [];
    for (let i = 1; i <= 20; i++) {
      list.push({
        id: `inf-log-${i}`,
        requestId: `req-${Math.random().toString(36).substr(2, 7)}`,
        modelName: i % 2 === 0 ? 'Customer Sentiment Classifier' : 'Support Intent Router',
        endpoint: i % 2 === 0 ? '/demo/models/sentiment/predict' : '/demo/models/intent/predict',
        latencyMs: Math.floor(20 + Math.random() * 60),
        confidence: Number((0.85 + Math.random() * 0.14).toFixed(2)),
        status: i === 5 ? '422 Guardrail Violation' : '200 OK',
        timestamp: new Date(Date.now() - i * 120 * 1000).toISOString().split('T')[1].slice(0, 8),
      });
    }
    return list;
  });

  const columns: Column<any>[] = [
    { key: 'requestId', header: 'Request ID', render: r => <span className="font-mono text-xs text-blue-400">{r.requestId}</span> },
    { key: 'modelName', header: 'Model Name', render: r => <span className="font-semibold text-slate-100">{r.modelName}</span> },
    { key: 'endpoint', header: 'Endpoint', render: r => <span className="font-mono text-xs text-slate-400">{r.endpoint}</span> },
    { key: 'latencyMs', header: 'Latency', render: r => <span className="font-mono text-xs font-bold text-emerald-400">{r.latencyMs} ms</span> },
    { key: 'confidence', header: 'Confidence', render: r => <span className="font-mono text-xs text-purple-400">{(r.confidence * 100).toFixed(0)}%</span> },
    {
      key: 'status',
      header: 'HTTP Status',
      render: r => <Badge variant={r.status === '200 OK' ? 'success' : 'danger'}>{r.status}</Badge>,
    },
    { key: 'timestamp', header: 'Timestamp', render: r => <span className="font-mono text-xs text-slate-500">{r.timestamp}</span> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Zap className="w-6 h-6 text-emerald-400" />
            Inference Logs & Telemetry Stream
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Real-time request logs, latencies, confidence scores, and guardrail pass rates.
          </p>
        </div>

        <Badge variant="success">200 OK Stream</Badge>
      </div>

      <DataGrid data={logs} columns={columns} searchPlaceholder="Filter inference logs by request ID, model, or status..." />
    </div>
  );
}
