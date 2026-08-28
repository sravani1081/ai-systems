'use client';

import React, { useState } from 'react';
import { FileText, Search, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { LocalSyntheticMetrics } from '../../simulation/syntheticMetrics';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { LogEntry } from '../../types';

export default function ExecutionLogsPage() {
  const [logs] = useState(() => LocalSyntheticMetrics.generateLogs());

  const columns: Column<LogEntry>[] = [
    { key: 'timestamp', header: 'Timestamp', render: r => <span className="font-mono text-xs text-slate-500">{r.timestamp.split('T')[1].slice(0, 8)}</span> },
    {
      key: 'severity',
      header: 'Severity',
      render: r => {
        let variant: any = 'info';
        if (r.severity === 'WARN') variant = 'warning';
        if (r.severity === 'ERROR') variant = 'danger';
        return <Badge variant={variant}>{r.severity}</Badge>;
      },
    },
    { key: 'requestId', header: 'Request ID', render: r => <span className="font-mono text-xs text-blue-400">{r.requestId}</span> },
    { key: 'message', header: 'Log Message', render: r => <span className="font-mono text-xs text-slate-200">{r.message}</span> },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-blue-400" />
            AI Execution Log Explorer
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Searchable execution logs with severity filters, component context, and trace IDs.
          </p>
        </div>

        <Badge variant="purple">40 Generated Logs</Badge>
      </div>

      <DataGrid data={logs} columns={columns} searchPlaceholder="Search logs by message, severity, or request ID..." />
    </div>
  );
}
