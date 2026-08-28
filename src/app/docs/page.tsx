'use client';

import React from 'react';
import { BookOpen, Cpu, Database, Shield, Bot, Workflow, HardDrive, Terminal } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export default function PlatformDocsPage() {
  const sections = [
    {
      title: '1. Getting Started & Local Demo Strategy',
      content: 'AIEngine Systems operates completely in Local Demo / Simulation Mode. No API keys, cloud credentials, or external databases are required. All vector embeddings, cosine search calculations, ML predictions, and agent graph workflows execute deterministically in browser memory and IndexedDB.',
    },
    {
      title: '2. Local AI & Embedding Engines',
      content: 'The platform features a 64-dimensional feature-hashing embedding engine. Text is tokenized, mapped into polynomial hash bins, L2-normalized, and searched using exact cosine similarity dot products.',
    },
    {
      title: '3. Autonomous Agents & ReAct Loop',
      content: 'Agents decompose complex prompts into planning, tool dispatching (Calculator, Doc Search, DB Query, Code Sandbox), memory synthesis, and safety guardrail inspection before rendering traces.',
    },
    {
      title: '4. AI Safety & Guardrails',
      content: 'Guardrail scanners run Regex and AST checks against input prompts and model completions to mask PII (SSN, credit cards, emails) and block prompt injection jailbreak attempts.',
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-purple-400" />
          AIEngine Systems — Comprehensive Platform Manual
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Detailed technical documentation covering architecture, vector engines, safety guardrails, and simulation logic.
        </p>
      </div>

      <div className="space-y-6">
        {sections.map((sec, idx) => (
          <div key={idx} className="glass-panel p-6 rounded-2xl space-y-3">
            <h3 className="text-base font-bold text-white">{sec.title}</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{sec.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
