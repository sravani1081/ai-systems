'use client';

import React, { useState } from 'react';
import { Play, Plus, Trash2, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

export interface CanvasNode {
  id: string;
  type: string;
  label: string;
  config: Record<string, any>;
  position: { x: number; y: number };
  status?: 'pending' | 'running' | 'completed' | 'failed';
}

export interface CanvasConnection {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
}

export interface NodeCanvasProps {
  nodes: CanvasNode[];
  connections: CanvasConnection[];
  onNodesChange?: (nodes: CanvasNode[]) => void;
  onConnectionsChange?: (connections: CanvasConnection[]) => void;
  onRun?: () => void;
  isRunning?: boolean;
  availableNodeTypes?: { type: string; label: string; defaultConfig: any }[];
}

export const NodeCanvas: React.FC<NodeCanvasProps> = ({
  nodes,
  connections,
  onNodesChange,
  onConnectionsChange,
  onRun,
  isRunning = false,
  availableNodeTypes = [],
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const selectedNode = nodes.find(n => n.id === selectedNodeId);

  const handleAddNode = (typeObj: { type: string; label: string; defaultConfig: any }) => {
    const newNode: CanvasNode = {
      id: 'node-' + Math.random().toString(36).substr(2, 7),
      type: typeObj.type,
      label: typeObj.label,
      config: { ...typeObj.defaultConfig },
      position: { x: 100 + nodes.length * 40, y: 150 + (nodes.length % 3) * 60 },
      status: 'pending',
    };

    const newNodes = [...nodes, newNode];
    if (nodes.length > 0) {
      const prevNode = nodes[nodes.length - 1];
      const newConn: CanvasConnection = {
        id: 'conn-' + Math.random().toString(36).substr(2, 7),
        sourceNodeId: prevNode.id,
        targetNodeId: newNode.id,
      };
      if (onConnectionsChange) onConnectionsChange([...connections, newConn]);
    }

    if (onNodesChange) onNodesChange(newNodes);
    setSelectedNodeId(newNode.id);
  };

  const handleDeleteNode = (id: string) => {
    const filteredNodes = nodes.filter(n => n.id !== id);
    const filteredConns = connections.filter(c => c.sourceNodeId !== id && c.targetNodeId !== id);
    if (onNodesChange) onNodesChange(filteredNodes);
    if (onConnectionsChange) onConnectionsChange(filteredConns);
    if (selectedNodeId === id) setSelectedNodeId(null);
  };

  return (
    <div className="glass-panel rounded-2xl overflow-hidden flex flex-col h-[600px] relative">
      {/* Top Toolbar */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/80 flex flex-wrap items-center justify-between gap-3 z-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-semibold uppercase text-slate-400 mr-2">Add Node:</span>
          {availableNodeTypes.map((t, idx) => (
            <button
              key={idx}
              onClick={() => handleAddNode(t)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-xl transition-all"
            >
              <Plus className="w-3.5 h-3.5 text-blue-400" />
              {t.label}
            </button>
          ))}
        </div>

        {onRun && (
          <button
            onClick={onRun}
            disabled={isRunning}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            {isRunning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
            {isRunning ? 'Executing Graph...' : 'Execute Node Pipeline'}
          </button>
        )}
      </div>

      {/* Canvas Area */}
      <div className="flex-1 bg-grid-pattern relative overflow-auto p-8 flex items-center justify-start min-w-[900px]">
        {/* Connection Lines (SVG Overlay) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
          {connections.map(conn => {
            const src = nodes.find(n => n.id === conn.sourceNodeId);
            const tgt = nodes.find(n => n.id === conn.targetNodeId);
            if (!src || !tgt) return null;

            const x1 = src.position.x + 180;
            const y1 = src.position.y + 40;
            const x2 = tgt.position.x;
            const y2 = tgt.position.y + 40;
            const dx = Math.abs(x2 - x1) / 2;

            return (
              <path
                key={conn.id}
                d={`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.5"
                strokeDasharray={isRunning ? '6 6' : 'none'}
                className={isRunning ? 'animate-pulse' : ''}
              />
            );
          })}
        </svg>

        {/* Nodes */}
        {nodes.map(node => {
          const isSelected = node.id === selectedNodeId;
          let border = 'border-slate-700/80';
          let statusBg = 'bg-slate-800';

          if (node.status === 'completed') {
            border = 'border-emerald-500/60 glow-emerald';
            statusBg = 'bg-emerald-500/20 text-emerald-400';
          } else if (node.status === 'running') {
            border = 'border-blue-500 animate-pulse neural-glow';
            statusBg = 'bg-blue-500/20 text-blue-400';
          } else if (node.status === 'failed') {
            border = 'border-rose-500/60 glow-rose';
            statusBg = 'bg-rose-500/20 text-rose-400';
          }

          if (isSelected) {
            border += ' ring-2 ring-blue-500';
          }

          return (
            <div
              key={node.id}
              onClick={() => setSelectedNodeId(node.id)}
              style={{ position: 'absolute', left: `${node.position.x}px`, top: `${node.position.y}px` }}
              className={`w-48 glass-panel p-4 rounded-2xl border ${border} cursor-pointer shadow-xl transition-all z-10 hover:scale-105`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{node.type}</span>
                <button
                  onClick={e => {
                    e.stopPropagation();
                    handleDeleteNode(node.id);
                  }}
                  className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <h4 className="text-xs font-semibold text-white truncate mb-3">{node.label}</h4>

              <div className="flex items-center justify-between text-[11px]">
                <span className={`px-2 py-0.5 rounded-full font-medium ${statusBg}`}>
                  {node.status || 'pending'}
                </span>
                {node.status === 'completed' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {node.status === 'failed' && <AlertCircle className="w-4 h-4 text-rose-400" />}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Node Inspector Drawer */}
      {selectedNode && (
        <div className="p-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs z-20">
          <div>
            <span className="font-semibold text-slate-200">Selected Node: {selectedNode.label}</span>
            <span className="ml-3 text-slate-400">Type: {selectedNode.type}</span>
          </div>
          <div className="terminal-font text-slate-400">Config: {JSON.stringify(selectedNode.config)}</div>
        </div>
      )}
    </div>
  );
};
