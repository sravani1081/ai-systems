'use client';

import React, { useState } from 'react';
import { Zap, Play, CheckCircle2, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalBehaviorTreeEngine } from '../../../simulation/behaviorTreeEngine';
import { BehaviorNode } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function BehaviorTreesPage() {
  const store = useStore();
  const tree = store.behaviorTrees[0];

  const [enemyInSight, setEnemyInSight] = useState(true);
  const [healthPct, setHealthPct] = useState(0.85);
  const [isNightTime, setIsNightTime] = useState(false);

  const [tickResult, setTickResult] = useState<{ activeNodeId: string; status: string; actionTaken: string } | null>(null);

  const handleSimulateTick = () => {
    if (!tree) return;
    const res = LocalBehaviorTreeEngine.tickTree(tree, {
      healthPct,
      enemyInSight,
      distanceToPlayer: 45,
      isNightTime,
      inventoryFull: false,
    });
    setTickResult(res);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Zap className="w-6 h-6 text-purple-400" />
            Visual NPC Behavior Tree Studio
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Evaluate hierarchical Selector and Sequence decision trees for guard routines, aggression, and combat.
          </p>
        </div>

        <button
          onClick={handleSimulateTick}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Tick Behavior Tree
        </button>
      </div>

      {/* Simulator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Context Controls (Left) */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block border-b border-slate-800 pb-2">
            World Sensory Context
          </span>

          <div className="space-y-4 text-xs">
            <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
              <span className="text-slate-200 font-medium">Enemy In Line of Sight</span>
              <input
                type="checkbox"
                checked={enemyInSight}
                onChange={e => setEnemyInSight(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 bg-slate-900 border-slate-700"
              />
            </label>

            <label className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer">
              <span className="text-slate-200 font-medium">Nighttime Patrol Cycle</span>
              <input
                type="checkbox"
                checked={isNightTime}
                onChange={e => setIsNightTime(e.target.checked)}
                className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 bg-slate-900 border-slate-700"
              />
            </label>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>NPC Health:</span>
                <span className="text-purple-300">{(healthPct * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={healthPct}
                onChange={e => setHealthPct(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {tickResult && (
              <div className="p-3 rounded-lg bg-purple-950/60 border border-purple-800/60 space-y-1">
                <span className="text-[10px] font-bold text-purple-300 uppercase tracking-wider block">Evaluator Result</span>
                <div className="text-xs text-white font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  Action: {tickResult.actionTaken}
                </div>
                <div className="text-[10px] font-mono text-purple-300">Status: {tickResult.status}</div>
              </div>
            )}
          </div>
        </div>

        {/* Behavior Tree SVG Visualizer (Right) */}
        <div className="lg:col-span-8 p-6 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-center items-center min-h-[380px]">
          <div className="space-y-6 w-full max-w-lg">
            {tree?.nodes.map(node => (
              <div
                key={node.id}
                className={`p-3.5 rounded-xl border transition-all ${
                  tickResult?.activeNodeId === node.id
                    ? 'bg-purple-950/80 border-purple-500 shadow-xl shadow-purple-500/20'
                    : 'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-white">{node.name}</span>
                    <Badge variant={node.type === 'Selector' ? 'purple' : node.type === 'Sequence' ? 'info' : 'success'}>
                      {node.type}
                    </Badge>
                  </div>
                  {node.actionType && <Badge variant="neutral">{node.actionType}</Badge>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
