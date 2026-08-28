'use client';

import React, { useState } from 'react';
import { MessageSquare, Play, RotateCcw, User, Bot, Check, ArrowRight } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalDialogueEngine, DialogueSessionState } from '../../../simulation/dialogueEngine';
import { Badge } from '../../../components/ui/Badge';

export default function DialoguePage() {
  const store = useStore();
  const graph = store.dialogueGraphs[0];

  const [session, setSession] = useState<DialogueSessionState>(() =>
    graph ? LocalDialogueEngine.startSession(graph) : { currentNodeId: 'end', history: [], flags: {}, isCompleted: true }
  );

  const currentNode = graph?.nodes.find(n => n.id === session.currentNodeId);

  const handleSelectOption = (optionId: string) => {
    if (!graph) return;
    const nextState = LocalDialogueEngine.selectOption(graph, session, optionId);
    setSession(nextState);
  };

  const handleReset = () => {
    if (!graph) return;
    setSession(LocalDialogueEngine.startSession(graph));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <MessageSquare className="w-6 h-6 text-purple-400" />
            Branching Dialogue Graph Editor
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulate interactive dialogue trees, conditional story flags, and player branching choices.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Restart Conversation
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Dialogue Simulator */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between h-[480px]">
          {/* Conversation History */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2">
            {session.history.map((h, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg text-xs leading-relaxed ${
                  h.speaker === 'Player'
                    ? 'bg-purple-950/70 border border-purple-800/50 text-purple-200 ml-8'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 mr-8'
                }`}
              >
                <div className="font-bold text-[10px] uppercase text-slate-400 mb-1">{h.speaker}</div>
                <div>{h.text}</div>
              </div>
            ))}
          </div>

          {/* Player Choice Action Buttons */}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            {!session.isCompleted && currentNode && currentNode.options.length > 0 ? (
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Select Player Response:
                </span>
                {currentNode.options.map(opt => (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    className="w-full text-left p-2.5 rounded-lg bg-slate-950 hover:bg-purple-600/80 border border-slate-800 hover:border-purple-500 text-xs text-slate-200 hover:text-white transition-all flex items-center justify-between group"
                  >
                    <span>{opt.text}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-2 text-xs font-mono text-emerald-400">
                ✓ Dialogue Completed.
              </div>
            )}
          </div>
        </div>

        {/* Right: Graph Nodes Catalog */}
        <div className="lg:col-span-6 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Dialogue Node Hierarchy</span>
            <Badge variant="purple">{graph?.nodes.length || 0} Nodes</Badge>
          </div>

          <div className="space-y-2 max-h-[380px] overflow-y-auto">
            {graph?.nodes.map(node => (
              <div
                key={node.id}
                className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                  session.currentNodeId === node.id
                    ? 'bg-purple-950/80 border-purple-500 text-purple-200 shadow-md'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-200">{node.speaker}</span>
                  <Badge variant="neutral">{node.emotion}</Badge>
                </div>
                <p className="line-clamp-2 text-slate-300">{node.text}</p>
                <div className="text-[10px] text-slate-500 font-mono">Options: {node.options.length} branching branches</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
