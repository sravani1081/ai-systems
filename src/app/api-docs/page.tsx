'use client';

import React, { useState } from 'react';
import { BookMarked, Copy, Check, Code, Server } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export default function APIDocumentationPage() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const endpoints = [
    {
      method: 'POST',
      path: '/demo/models/sentiment/predict',
      title: 'Run Sentiment Model Inference',
      description: 'Dispatches text payload to fine-tuned sentiment transformer model.',
      requestExample: `{\n  "text": "Great customer service and fast delivery!",\n  "version": "2.1.0"\n}`,
      responseExample: `{\n  "id": "inf-9812a3",\n  "output": {\n    "sentiment": "POSITIVE",\n    "score": 0.942,\n    "probabilities": { "POSITIVE": 0.942, "NEUTRAL": 0.04, "NEGATIVE": 0.018 }\n  },\n  "confidence": 0.94,\n  "latencyMs": 38,\n  "guardrailPassed": true\n}`,
    },
    {
      method: 'POST',
      path: '/demo/rag/query',
      title: 'Execute Local RAG Knowledge Search',
      description: 'Performs token hashing embedding and top-K cosine similarity retrieval.',
      requestExample: `{\n  "query": "How does AIEngine store local vectors?",\n  "topK": 3\n}`,
      responseExample: `{\n  "retrievedChunks": 3,\n  "topSimilarityScore": 0.94,\n  "generatedResponse": "AIEngine stores vectors locally using 64-dimensional feature hashing in IndexedDB...",\n  "latencyMs": 42\n}`,
    },
    {
      method: 'POST',
      path: '/demo/guardrails/scan',
      title: 'Inspect Payload for PII & Injections',
      description: 'Scans text against SSN, credit cards, emails, and DAN mode prompt injection rules.',
      requestExample: `{\n  "text": "My SSN is 000-12-3456 please reset password"\n}`,
      responseExample: `{\n  "passed": false,\n  "action": "Masked",\n  "sanitizedText": "My SSN is [REDACTED_SSN] please reset password",\n  "violations": [{ "category": "PII", "ruleName": "Social Security Number" }]\n}`,
    },
  ];

  const handleCopy = (idx: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BookMarked className="w-6 h-6 text-blue-400" />
            Platform REST & SDK API Documentation
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Complete API reference for local ML inference, RAG queries, guardrail scans, and model management.
          </p>
        </div>

        <Badge variant="purple">Local API Specs</Badge>
      </div>

      <div className="space-y-6">
        {endpoints.map((ep, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-blue-600/20 text-blue-400 font-mono text-xs font-bold border border-blue-500/30">
                  {ep.method}
                </span>
                <span className="font-mono text-sm text-slate-100 font-semibold">{ep.path}</span>
              </div>
              <Badge variant="outline">Local Demo Endpoint</Badge>
            </div>

            <div>
              <h3 className="text-base font-bold text-white">{ep.title}</h3>
              <p className="text-xs text-slate-400 mt-0.5">{ep.description}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              <div>
                <span className="text-[10px] font-semibold uppercase text-slate-400 block mb-1">Request Payload</span>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 relative">
                  <pre>{ep.requestExample}</pre>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-semibold uppercase text-slate-400">Response Output (200 OK)</span>
                  <button onClick={() => handleCopy(idx, ep.responseExample)} className="text-[11px] text-slate-400 hover:text-slate-200 flex items-center gap-1">
                    {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    {copiedIdx === idx ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-xs text-slate-300">
                  <pre>{ep.responseExample}</pre>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
