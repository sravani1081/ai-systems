'use client';

import React from 'react';
import { Lock, Plus, CheckCircle2, ShieldCheck, ToggleLeft, ToggleRight } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { GuardrailRule } from '../../types';

export default function GuardrailsConfigPage() {
  const store = useStore();
  const { toast } = useToast();

  const handleToggleRule = (rule: GuardrailRule) => {
    rule.enabled = !rule.enabled;
    store.saveToStorage();
    toast(rule.enabled ? 'success' : 'warning', 'Guardrail Updated', `Rule "${rule.name}" is now ${rule.enabled ? 'Enabled' : 'Disabled'}.`);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Lock className="w-6 h-6 text-blue-400" />
            Input & Output Guardrails Engine Configuration
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Enforce rules for PII masking (SSN, credit cards, emails), prompt injection detection, and output JSON validation.
          </p>
        </div>

        <Badge variant="purple">Active Guardrails Engine</Badge>
      </div>

      <div className="space-y-4">
        {store.guardrails.map(gr => (
          <div key={gr.id} className="glass-panel p-6 rounded-2xl flex items-center justify-between glass-panel-hover">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="text-base font-bold text-white">{gr.name}</h3>
                <Badge variant={gr.action === 'block' ? 'danger' : 'warning'}>{gr.action}</Badge>
              </div>
              <p className="text-xs text-slate-400 font-mono">Type: {gr.type} • Action: {gr.action.toUpperCase()}</p>
            </div>

            <button
              onClick={() => handleToggleRule(gr)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${
                gr.enabled
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 glow-emerald'
                  : 'bg-slate-800 text-slate-400 border-slate-700'
              }`}
            >
              {gr.enabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
