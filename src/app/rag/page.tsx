'use client';

import React, { useState } from 'react';
import { Search, Sparkles, RefreshCw, FileText, CheckCircle2, Layers, ArrowRight } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { LocalRAGEngine } from '../../simulation/ragEngine';
import { RAGPipelineRun } from '../../types';
import { Badge } from '../../components/ui/Badge';

export default function RAGPipelineInspectorPage() {
  const store = useStore();
  const { toast } = useToast();

  const [query, setQuery] = useState('How does AIEngine handle security guardrails and PII redaction?');
  const [pipelineRun, setPipelineRun] = useState<RAGPipelineRun | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const handleRunRAG = () => {
    setIsSearching(true);
    setPipelineRun(null);

    setTimeout(() => {
      // Build chunks pool from store documents
      const allChunksWithTitles: any[] = [];
      store.documents.forEach(doc => {
        const chunks = LocalRAGEngine.chunkDocument(doc.id, doc.content, 50, 10);
        chunks.forEach(chunk => {
          allChunksWithTitles.push({ chunk, documentTitle: doc.title });
        });
      });

      const result = LocalRAGEngine.executePipeline(query, allChunksWithTitles);
      setPipelineRun(result);
      setIsSearching(false);
      toast('success', 'RAG Pipeline Executed', `Retrieved ${result.retrievedChunks.length} chunks in ${result.latencyMs}ms.`);
    }, 350);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Search className="w-6 h-6 text-blue-400" />
            Local RAG Pipeline Inspector
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Inspect every stage of retrieval-augmented generation: Chunking → Hashed Vectors → Cosine Top-K → Response Synthesis.
          </p>
        </div>

        <Badge variant="purple">Local Cosine Similarity Engine</Badge>
      </div>

      {/* Query Search Bar */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">RAG Knowledge Query Prompt</label>
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a question to test local RAG retrieval..."
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 outline-none font-medium"
          />
          <button
            onClick={handleRunRAG}
            disabled={isSearching || !query.trim()}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            {isSearching ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            {isSearching ? 'Retrieving Chunks...' : 'Execute RAG Pipeline'}
          </button>
        </div>
      </div>

      {/* RAG Pipeline Output Breakdown */}
      {pipelineRun && (
        <div className="space-y-6 animate-in fade-in">
          {/* Top-K Retrieved Knowledge Chunks */}
          <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-400" />
                Stage 1: Top-K Vector Cosine Nearest Neighbors ({pipelineRun.retrievedChunks.length})
              </h3>
              <span className="text-xs font-mono text-slate-400">Latency: {pipelineRun.latencyMs}ms</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pipelineRun.retrievedChunks.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-200">Source: {item.documentTitle}</span>
                    <Badge variant="success">{(item.similarityScore * 100).toFixed(1)}% Similarity</Badge>
                  </div>
                  <p className="text-xs text-slate-300 font-mono line-clamp-3">{item.chunk.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Assembled Prompt Context */}
          <div className="glass-panel p-6 rounded-2xl space-y-3">
            <h3 className="text-base font-bold text-white">Stage 2: Assembled Context & System Prompt</h3>
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap">
              {pipelineRun.assembledPrompt}
            </div>
          </div>

          {/* Synthesized Response */}
          <div className="glass-panel p-6 rounded-2xl space-y-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Stage 3: Synthesized Local Response
            </h3>
            <div className="bg-purple-500/10 p-5 rounded-xl border border-purple-500/30 font-mono text-xs text-slate-100 whitespace-pre-wrap leading-relaxed">
              {pipelineRun.generatedResponse}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
