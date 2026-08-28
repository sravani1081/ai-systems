'use client';

import React from 'react';
import { Zap, Plus, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { FeatureFlag } from '../../types';

export default function FeatureFlagsPage() {
  const store = useStore();
  const { toast } = useToast();

  const handleToggleFlag = (ff: FeatureFlag) => {
    ff.enabled = !ff.enabled;
    store.saveToStorage();
    toast('info', 'Feature Flag Updated', `Flag "${ff.name}" is now ${ff.enabled ? 'Enabled' : 'Disabled'}.`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Zap className="w-6 h-6 text-amber-400" />
            AI Feature Flags & Percentage Rollout Manager
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Toggle experimental AI capability rollouts across production, staging, and development environments.
          </p>
        </div>

        <Badge variant="warning">Rollout Engine Active</Badge>
      </div>

      <div className="space-y-4">
        {store.featureFlags.map(ff => (
          <div key={ff.id} className="glass-panel p-6 rounded-2xl flex items-center justify-between glass-panel-hover">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-white">{ff.name}</h3>
                <span className="font-mono text-xs text-blue-400 font-bold">{ff.key}</span>
              </div>
              <p className="text-xs text-slate-400">{ff.description}</p>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-1">
                <span>Rollout: <code className="text-emerald-400 font-mono">{ff.rolloutPercentage}%</code></span>
                <span>• Target Envs: <code className="text-purple-400">{ff.targetEnvironments.join(', ')}</code></span>
              </div>
            </div>

            <button
              onClick={() => handleToggleFlag(ff)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${
                ff.enabled ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 glow-emerald' : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {ff.enabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
