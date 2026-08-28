'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, ArrowLeft, Play, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../../hooks/useToast';
import { NodeCanvas, CanvasNode, CanvasConnection } from '../../../components/ui/NodeCanvas';
import { Badge } from '../../../components/ui/Badge';

export default function AgentBuilderPage() {
  const { toast } = useToast();

  const [nodes, setNodes] = useState<CanvasNode[]>([
    { id: 'an-1', type: 'input', label: 'User Inquiry Input', config: {}, position: { x: 50, y: 180 }, status: 'pending' },
    { id: 'an-2', type: 'planner', label: 'ReAct Intent Planner', config: { memory: 'buffer-window' }, position: { x: 260, y: 180 }, status: 'pending' },
    { id: 'an-3', type: 'tool', label: 'Calculator Tool Node', config: { toolId: 'tool-calculator' }, position: { x: 470, y: 180 }, status: 'pending' },
    { id: 'an-4', type: 'guardrail', label: 'Safety PII Guardrail', config: { action: 'mask' }, position: { x: 680, y: 180 }, status: 'pending' },
    { id: 'an-5', type: 'output', label: 'Agent Response Synthesis', config: {}, position: { x: 890, y: 180 }, status: 'pending' },
  ]);

  const [connections, setConnections] = useState<CanvasConnection[]>([
    { id: 'ac-1', sourceNodeId: 'an-1', targetNodeId: 'an-2' },
    { id: 'ac-2', sourceNodeId: 'an-2', targetNodeId: 'an-3' },
    { id: 'ac-3', sourceNodeId: 'an-3', targetNodeId: 'an-4' },
    { id: 'ac-4', sourceNodeId: 'an-4', targetNodeId: 'an-5' },
  ]);

  const [isRunning, setIsRunning] = useState(false);

  const availableNodeTypes = [
    { type: 'input', label: 'User Input Trigger', defaultConfig: {} },
    { type: 'planner', label: 'ReAct Planner', defaultConfig: { memory: 'buffer-window' } },
    { type: 'tool', label: 'Tool Node', defaultConfig: { toolId: 'tool-calculator' } },
    { type: 'knowledge', label: 'Knowledge Retrieval', defaultConfig: { collectionId: 'col-1' } },
    { type: 'guardrail', label: 'Safety Guardrail', defaultConfig: { action: 'mask' } },
    { type: 'output', label: 'Response Output', defaultConfig: {} },
  ];

  const handleRunAgentGraph = () => {
    setIsRunning(true);
    nodes.forEach((node, idx) => {
      setTimeout(() => {
        setNodes(prev => prev.map((n, i) => (i === idx ? { ...n, status: 'running' as const } : n)));
        setTimeout(() => {
          setNodes(prev => prev.map((n, i) => (i === idx ? { ...n, status: 'completed' as const } : n)));
          if (idx === nodes.length - 1) {
            setIsRunning(false);
            toast('success', 'Agent Workflow Complete', 'All 5 agent graph nodes executed cleanly.');
          }
        }, 300);
      }, idx * 450);
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <Link
            href="/agents"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>

          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
              <Bot className="w-6 h-6 text-purple-400" />
              Visual Agent Architecture Builder
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Design multi-step agent reasoning topologies with tools, planners, and safety guardrails.
            </p>
          </div>
        </div>

        <Badge variant="purple">Visual Node Graph</Badge>
      </div>

      {/* Canvas */}
      <NodeCanvas
        nodes={nodes}
        connections={connections}
        onNodesChange={setNodes}
        onConnectionsChange={setConnections}
        onRun={handleRunAgentGraph}
        isRunning={isRunning}
        availableNodeTypes={availableNodeTypes}
      />
    </div>
  );
}
