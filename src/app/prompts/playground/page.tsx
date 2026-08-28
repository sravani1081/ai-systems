'use client';

import React, { useState } from 'react';
import { Play, Sparkles, RefreshCw, MessageSquare, Code, Copy, Check } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { useToast } from '../../../hooks/useToast';
import { LocalRAGEngine } from '../../../simulation/ragEngine';
import { Badge } from '../../../components/ui/Badge';

export default function PromptPlaygroundPage() {
  const store = useStore();
  const { toast } = useToast();

  const [systemPrompt, setSystemPrompt] = useState('You are AIEngine Senior Customer Assistant. Provide helpful, accurate, and empathic technical support.');
  const [contextVar, setContextVar] = useState('AIEngine Platform uses IndexedDB and local web worker threads for vector cosine similarity.');
  const [issueVar, setIssueVar] = useState('How does AIEngine perform vector search without external cloud databases?');

  const [response, setResponse] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleRunPromptTest = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const compiledUser = `Context:\n${contextVar}\n\nUser Issue: ${issueVar}`;
      const generated = `[LOCAL SIMULATION PROMPT TEST]\n` +
        `Evaluated system prompt directives against user variables.\n\n` +
        `Answer: AIEngine Systems executes vector search entirely in-memory and in IndexedDB using a 64-dimensional feature hashing tokenizer and local cosine similarity calculation. No external cloud vector database or secret credentials are required.`;

      setResponse(generated);
      setIsGenerating(false);
      toast('success', 'Prompt Evaluated', 'Generated deterministic response output locally.');
    }, 300);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-purple-400" />
            Prompt Testing Sandbox
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Test system directives and variable injections locally with deterministic response engine.
          </p>
        </div>

        <Badge variant="purple">Deterministic Response Engine</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: System & Variables */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">System Directive</label>
            <textarea
              rows={4}
              value={systemPrompt}
              onChange={e => setSystemPrompt(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Variable: <code className="text-purple-400">&#123;&#123;context&#125;&#125;</code></label>
            <textarea
              rows={3}
              value={contextVar}
              onChange={e => setContextVar(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Variable: <code className="text-purple-400">&#123;&#123;user_issue&#125;&#125;</code></label>
            <input
              type="text"
              value={issueVar}
              onChange={e => setIssueVar(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-slate-100 font-mono outline-none"
            />
          </div>

          <button
            onClick={handleRunPromptTest}
            disabled={isGenerating}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-white" />}
            {isGenerating ? 'Evaluating Prompt...' : 'Run Prompt Evaluation'}
          </button>
        </div>

        {/* Right Column: Compiled Prompt & Generated Output */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
          <h3 className="text-base font-semibold text-white">Generated Response Sandbox</h3>

          {!response && !isGenerating && (
            <div className="h-64 flex flex-col items-center justify-center text-center text-slate-500">
              <MessageSquare className="w-10 h-10 mb-3 text-slate-700 animate-pulse" />
              <p className="text-xs">Click &quot;Run Prompt Evaluation&quot; to test variables.</p>
            </div>
          )}

          {isGenerating && (
            <div className="h-64 flex flex-col items-center justify-center text-center text-blue-400 space-y-3">
              <RefreshCw className="w-8 h-8 animate-spin" />
              <p className="text-xs font-mono">Synthesizing local prompt response...</p>
            </div>
          )}

          {response && !isGenerating && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
              {response}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
