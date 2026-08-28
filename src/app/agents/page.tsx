'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Bot, Plus, Play, RefreshCw, CheckCircle2, ShieldCheck, Wrench, Clock, ChevronRight } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { LocalAgentEngine } from '../../simulation/agentEngine';
import { Agent, AgentExecutionStep } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';

export default function AgentsPage() {
  const store = useStore();
  const { toast } = useToast();

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(store.agents[0] || null);
  const [userPrompt, setUserPrompt] = useState('Compute monthly cost for 1,250 requests at $0.0042 rate and search local SLA docs.');
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionTrace, setExecutionTrace] = useState<{ steps: AgentExecutionStep[]; finalResponse: string; durationMs: number } | null>(null);

  const handleRunAgent = () => {
    if (!selectedAgent) return;
    setIsExecuting(true);
    setExecutionTrace(null);

    setTimeout(() => {
      const trace = LocalAgentEngine.runAgent(selectedAgent, userPrompt);
      setExecutionTrace(trace);
      selectedAgent.executionCount += 1;
      store.saveToStorage();
      setIsExecuting(false);
      toast('success', 'Agent Executed', `Completed ${trace.steps.length} reasoning steps in ${trace.durationMs}ms.`);
    }, 400);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Bot className="w-6 h-6 text-purple-400" />
            Autonomous AI Agents Control
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Agent list, ReAct multi-step reasoning traces, built-in tool dispatchers, and memory buffers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/agents/builder"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow-accent transition-all"
          >
            <Plus className="w-4 h-4" />
            Open Visual Agent Builder
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Agent Cards Selector */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Registered Agents</h3>
          {store.agents.map(ag => {
            const isSelected = selectedAgent?.id === ag.id;
            return (
              <div
                key={ag.id}
                onClick={() => setSelectedAgent(ag)}
                className={`glass-panel p-5 rounded-2xl cursor-pointer transition-all ${
                  isSelected ? 'border-purple-500/60 ring-2 ring-purple-500/40 bg-purple-500/10' : 'hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-sm font-bold text-white">{ag.name}</h4>
                  <Badge variant="purple">{ag.status}</Badge>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2 mb-3">{ag.description}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Tools: {ag.tools.length}</span>
                  <span className="font-mono text-purple-400">{ag.executionCount} runs</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Interactive Agent Execution Harness & Trace */}
        <div className="lg:col-span-2 space-y-6">
          {selectedAgent && (
            <div className="glass-panel p-6 rounded-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-white">{selectedAgent.name} Execution Test</h3>
                  <span className="text-xs text-slate-400">Memory: {selectedAgent.memoryType} • Model: {selectedAgent.modelId}</span>
                </div>
                <button
                  onClick={handleRunAgent}
                  disabled={isExecuting}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold text-xs rounded-xl shadow-lg neural-glow-accent transition-all"
                >
                  {isExecuting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
                  {isExecuting ? 'Running ReAct Loop...' : 'Execute Agent Step Loop'}
                </button>
              </div>

              {/* User Prompt Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">User Inquiry Prompt</label>
                <input
                  type="text"
                  value={userPrompt}
                  onChange={e => setUserPrompt(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-purple-500 rounded-xl px-4 py-2.5 text-xs text-slate-100 font-mono outline-none"
                />
              </div>

              {/* Execution Trace Timeline */}
              {executionTrace && (
                <div className="space-y-4 pt-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    Agent Step-by-Step ReAct Trace ({executionTrace.durationMs}ms)
                  </h4>

                  <div className="space-y-3">
                    {executionTrace.steps.map(step => (
                      <div key={step.stepNumber} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-purple-400">Step {step.stepNumber}: {step.title}</span>
                          <span className="font-mono text-[10px] text-slate-500">{step.durationMs}ms</span>
                        </div>
                        <p className="text-xs text-slate-300">{step.details}</p>
                        {step.toolOutput && (
                          <div className="p-2 rounded-lg bg-slate-900 font-mono text-[11px] text-emerald-400 overflow-x-auto">
                            Tool Output: {JSON.stringify(step.toolOutput)}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Final Output */}
                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
                    {executionTrace.finalResponse}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
