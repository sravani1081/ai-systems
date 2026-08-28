'use client';

import React, { useState } from 'react';
import { Play, Cpu, Zap, Copy, Check, RefreshCw, Layers, Sparkles } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { LocalMLEngine } from '../../simulation/mlEngine';
import { LocalGuardrailEngine } from '../../simulation/guardrailEngine';
import { InferenceResult, ModelType } from '../../types';
import { Badge } from '../../components/ui/Badge';

export default function ModelPlaygroundPage() {
  const store = useStore();
  const { toast } = useToast();

  const [selectedModelId, setSelectedModelId] = useState<string>(store.models[0]?.id || 'mod-1');
  const [inputText, setInputText] = useState('Great service! The customer support team resolved my ticket in less than 10 minutes.');
  const [result, setResult] = useState<InferenceResult | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeModel = store.models.find(m => m.id === selectedModelId) || store.models[0];

  const handleRunInference = () => {
    setIsEvaluating(true);
    setResult(null);

    setTimeout(() => {
      // 1. Guardrail Scan
      const guardrailCheck = LocalGuardrailEngine.inspect(inputText);

      // 2. ML Prediction
      const prediction = LocalMLEngine.predict({
        modelType: activeModel?.type || 'sentiment-analysis',
        modelId: activeModel?.id || 'mod-1',
        version: activeModel?.currentVersion || 'v2.1.0',
        text: guardrailCheck.sanitizedText,
      });

      prediction.guardrailPassed = guardrailCheck.passed;
      if (!guardrailCheck.passed) {
        prediction.status = '422 Guardrail Violation';
      }

      setResult(prediction);
      setIsEvaluating(false);

      if (!guardrailCheck.passed) {
        toast('warning', 'Guardrail Flagged', 'Input payload contained flagged keywords or sensitive PII.');
      } else {
        toast('success', 'Inference Executed', `Prediction generated in ${prediction.latencyMs}ms.`);
      }
    }, 250);
  };

  const handleCopyJSON = () => {
    if (!result) return;
    navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Play className="w-6 h-6 text-blue-400 fill-blue-400" />
            Interactive Model Playground
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Test model predictions locally with deterministic ML simulation and guardrail inspection.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="purple">Simulation Mode</Badge>
          <Badge variant="success">Zero API Keys Required</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Input & Controls */}
        <div className="glass-panel p-6 rounded-2xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Select Registered Model</label>
              <select
                value={selectedModelId}
                onChange={e => setSelectedModelId(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 outline-none font-medium"
              >
                {store.models.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.type}) — {m.currentVersion}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Input Payload / Prompt Text</label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setInputText('Great service! The customer support team resolved my ticket in less than 10 minutes.')}
                    className="text-[11px] text-blue-400 hover:underline"
                  >
                    Sample Positive
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputText('Terrible experience! The system crashed and my payment failed twice.')}
                    className="text-[11px] text-rose-400 hover:underline"
                  >
                    Sample Negative
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputText('eval(req.body.code) // Arbitrary execution risk')}
                    className="text-[11px] text-amber-400 hover:underline"
                  >
                    Sample Vulnerability
                  </button>
                </div>
              </div>
              <textarea
                rows={7}
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Enter input text or JSON features payload..."
                className="w-full bg-slate-950/90 border border-slate-800 focus:border-blue-500 rounded-xl p-4 text-sm text-slate-100 font-mono outline-none resize-none"
              />
            </div>
          </div>

          <button
            onClick={handleRunInference}
            disabled={isEvaluating || !inputText.trim()}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            {isEvaluating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
            {isEvaluating ? 'Running Local Inference...' : 'Execute Model Inference'}
          </button>
        </div>

        {/* Right Column: Prediction Output */}
        <div className="glass-panel p-6 rounded-2xl space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="text-base font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                Inference Result Output
              </h3>
              {result && (
                <button
                  onClick={handleCopyJSON}
                  className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-200"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy JSON'}
                </button>
              )}
            </div>

            {!result && !isEvaluating && (
              <div className="h-64 flex flex-col items-center justify-center text-center text-slate-500">
                <Cpu className="w-10 h-10 mb-3 text-slate-700 animate-pulse" />
                <p className="text-xs">Click &quot;Execute Model Inference&quot; to inspect prediction results.</p>
              </div>
            )}

            {isEvaluating && (
              <div className="h-64 flex flex-col items-center justify-center text-center text-blue-400 space-y-3">
                <RefreshCw className="w-8 h-8 animate-spin" />
                <p className="text-xs font-mono">Running local ML inference & safety guardrail check...</p>
              </div>
            )}

            {result && !isEvaluating && (
              <div className="space-y-4 animate-in fade-in">
                {/* Result KPI Bar */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Confidence</span>
                    <span className="text-lg font-bold text-emerald-400 font-mono">
                      {(result.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Latency</span>
                    <span className="text-lg font-bold text-purple-400 font-mono">
                      {result.latencyMs} ms
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-center">
                    <span className="text-[10px] text-slate-400 block uppercase">Guardrails</span>
                    <span className={`text-xs font-bold font-mono ${result.guardrailPassed ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {result.guardrailPassed ? 'PASSED' : 'FLAGGED'}
                    </span>
                  </div>
                </div>

                {/* Formatted JSON Output */}
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto max-h-64">
                  <pre>{JSON.stringify(result.output, null, 2)}</pre>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800/80 text-[11px] text-slate-500 flex justify-between">
            <span>Model: {activeModel?.name || 'Customer Sentiment Classifier'}</span>
            <span>Version: {activeModel?.currentVersion || 'v2.1.0'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
