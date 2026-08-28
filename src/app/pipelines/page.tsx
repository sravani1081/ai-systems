'use client';

import React, { useState } from 'react';
import { GitMerge, Plus, Play, RefreshCw, CheckCircle2, FileCode } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { NodeCanvas, CanvasNode, CanvasConnection } from '../../components/ui/NodeCanvas';
import { Badge } from '../../components/ui/Badge';

export default function PipelinesPage() {
  const store = useStore();
  const { toast } = useToast();
  const activePipeline = store.pipelines[0];

  const [nodes, setNodes] = useState<CanvasNode[]>(activePipeline?.nodes || []);
  const [connections, setConnections] = useState<CanvasConnection[]>(activePipeline?.connections || []);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const availableNodeTypes = [
    { type: 'source', label: 'CSV / JSON Ingestion', defaultConfig: { format: 'csv' } },
    { type: 'validation', label: 'Schema Validator', defaultConfig: { allowMissing: false } },
    { type: 'cleaning', label: 'PII & HTML Cleaner', defaultConfig: { redactEmail: true } },
    { type: 'transformation', label: 'Token Embedding Generator', defaultConfig: { dimensions: 64 } },
    { type: 'split', label: 'Train / Test Splitter', defaultConfig: { ratio: 0.8 } },
  ];

  const handleRunPipeline = () => {
    setIsRunning(true);
    setLogs(['[00:00.000] Pipeline execution started...', '[00:00.012] Validating node connections...']);

    // Step by step node status update simulation
    const updated = nodes.map(n => ({ ...n, status: 'pending' as const }));
    setNodes(updated);

    nodes.forEach((node, idx) => {
      setTimeout(() => {
        setNodes(prev =>
          prev.map((n, i) => (i === idx ? { ...n, status: 'running' as const } : n))
        );
        setLogs(l => [...l, `[Step ${idx + 1}] Executing ${node.label} (${node.type})...`]);

        setTimeout(() => {
          setNodes(prev =>
            prev.map((n, i) => (i === idx ? { ...n, status: 'completed' as const } : n))
          );
          setLogs(l => [...l, `[Step ${idx + 1}] ${node.label} completed. Processed 15,000 rows.`]);

          if (idx === nodes.length - 1) {
            setIsRunning(false);
            setLogs(l => [...l, '[SUCCESS] Data pipeline execution finished in 1.4s. Dataset v1.3 created.']);
            toast('success', 'Pipeline Completed', 'Processed 15,000 rows through feature engineering nodes.');
          }
        }, 350);
      }, idx * 500);
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <GitMerge className="w-6 h-6 text-blue-400" />
            Visual Data Pipeline Builder
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Construct, connect, and execute visual ETL pipelines for ML dataset preprocessing.
          </p>
        </div>

        <Badge variant="purple">Interactive Graph Canvas</Badge>
      </div>

      {/* Node Canvas Builder */}
      <NodeCanvas
        nodes={nodes}
        connections={connections}
        onNodesChange={setNodes}
        onConnectionsChange={setConnections}
        onRun={handleRunPipeline}
        isRunning={isRunning}
        availableNodeTypes={availableNodeTypes}
      />

      {/* Execution Logs Terminal */}
      <div className="glass-panel p-5 rounded-2xl space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <FileCode className="w-4 h-4 text-blue-400" />
          Pipeline Step Execution Logs
        </h3>
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 space-y-1 max-h-48 overflow-y-auto">
          {logs.length === 0 ? (
            <p className="text-slate-600">Click &quot;Execute Node Pipeline&quot; above to view live execution logs.</p>
          ) : (
            logs.map((line, i) => <p key={i}>{line}</p>)
          )}
        </div>
      </div>
    </div>
  );
}
