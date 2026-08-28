'use client';

import React, { useState } from 'react';
import { Workflow, Plus, Play, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { NodeCanvas, CanvasNode, CanvasConnection } from '../../components/ui/NodeCanvas';
import { Badge } from '../../components/ui/Badge';

export default function AIWorkflowsPage() {
  const { toast } = useToast();

  const [nodes, setNodes] = useState<CanvasNode[]>([
    { id: 'wn-1', type: 'trigger', label: 'HTTP Webhook Ingest', config: {}, position: { x: 50, y: 180 }, status: 'pending' },
    { id: 'wn-2', type: 'guardrail', label: 'Input PII Guardrail', config: { action: 'mask' }, position: { x: 260, y: 180 }, status: 'pending' },
    { id: 'wn-3', type: 'model', label: 'Sentiment & Intent Model', config: { modelId: 'mod-1' }, position: { x: 470, y: 180 }, status: 'pending' },
    { id: 'wn-4', type: 'rag', label: 'Vector Knowledge Search', config: { topK: 3 }, position: { x: 680, y: 180 }, status: 'pending' },
    { id: 'wn-5', type: 'output', label: 'JSON Response Dispatcher', config: {}, position: { x: 890, y: 180 }, status: 'pending' },
  ]);

  const [connections, setConnections] = useState<CanvasConnection[]>([
    { id: 'wc-1', sourceNodeId: 'wn-1', targetNodeId: 'wn-2' },
    { id: 'wc-2', sourceNodeId: 'wn-2', targetNodeId: 'wn-3' },
    { id: 'wc-3', sourceNodeId: 'wn-3', targetNodeId: 'wn-4' },
    { id: 'wc-4', sourceNodeId: 'wn-4', targetNodeId: 'wn-5' },
  ]);

  const [isRunning, setIsRunning] = useState(false);

  const availableNodeTypes = [
    { type: 'trigger', label: 'Webhook Trigger', defaultConfig: {} },
    { type: 'guardrail', label: 'Safety Guardrail', defaultConfig: { action: 'mask' } },
    { type: 'model', label: 'ML Model Node', defaultConfig: { modelId: 'mod-1' } },
    { type: 'rag', label: 'RAG Retrieval', defaultConfig: { topK: 3 } },
    { type: 'output', label: 'Output Dispatcher', defaultConfig: {} },
  ];

  const handleRunWorkflow = () => {
    setIsRunning(true);
    nodes.forEach((node, idx) => {
      setTimeout(() => {
        setNodes(prev => prev.map((n, i) => (i === idx ? { ...n, status: 'running' as const } : n)));
        setTimeout(() => {
          setNodes(prev => prev.map((n, i) => (i === idx ? { ...n, status: 'completed' as const } : n)));
          if (idx === nodes.length - 1) {
            setIsRunning(false);
            toast('success', 'AI Workflow Complete', 'Executed multi-stage workflow pipeline.');
          }
        }, 300);
      }, idx * 450);
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Workflow className="w-6 h-6 text-indigo-400" />
            AI Workflow Automation Engine
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Build end-to-end automation graphs combining triggers, routers, ML models, RAG search, and guardrails.
          </p>
        </div>

        <Badge variant="purple">Visual Workflow Canvas</Badge>
      </div>

      <NodeCanvas
        nodes={nodes}
        connections={connections}
        onNodesChange={setNodes}
        onConnectionsChange={setConnections}
        onRun={handleRunWorkflow}
        isRunning={isRunning}
        availableNodeTypes={availableNodeTypes}
      />
    </div>
  );
}
