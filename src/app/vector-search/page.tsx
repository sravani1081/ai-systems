'use client';

import React, { useState } from 'react';
import { HardDrive, Search, RefreshCw, Layers } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { LocalEmbeddingEngine } from '../../simulation/embeddingEngine';
import { Badge } from '../../components/ui/Badge';
import { DataGrid, Column } from '../../components/ui/DataGrid';

export default function VectorSearchStorePage() {
  const store = useStore();
  const [query, setQuery] = useState('security guardrails PII detection');

  const queryVector = LocalEmbeddingEngine.generateEmbedding(query);

  const columns: Column<any>[] = [
    { key: 'id', header: 'Chunk ID', render: r => <span className="font-mono text-xs text-blue-400">{r.id}</span> },
    { key: 'docTitle', header: 'Document Source', render: r => <span className="font-semibold text-slate-200">{r.docTitle}</span> },
    { key: 'tokensCount', header: 'Tokens', render: r => <span className="font-mono text-xs text-slate-400">{r.tokensCount}</span> },
    {
      key: 'similarity',
      header: 'Cosine Similarity Score',
      render: r => <Badge variant={r.similarity > 0.7 ? 'success' : 'purple'}>{(r.similarity * 100).toFixed(1)}% Score</Badge>,
    },
    { key: 'content', header: 'Content Snippet', render: r => <span className="text-xs text-slate-300 font-mono line-clamp-1">{r.content}</span> },
  ];

  const rows = store.documents.flatMap(doc => {
    return [
      {
        id: `chunk-${doc.id}-0`,
        docTitle: doc.title,
        tokensCount: doc.content.split(' ').length,
        similarity: LocalEmbeddingEngine.cosineSimilarity(queryVector, LocalEmbeddingEngine.generateEmbedding(doc.content)),
        content: doc.content,
      },
    ];
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <HardDrive className="w-6 h-6 text-purple-400" />
            Vector Search Database & Embeddings Store
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            64-dimensional feature-hashed embeddings index stored in IndexedDB with local cosine similarity scoring.
          </p>
        </div>

        <Badge variant="purple">64-Dimension Vectors</Badge>
      </div>

      {/* Query Bar */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">Cosine Similarity Search Test</label>
        <div className="flex gap-3">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type query to recalculate vector similarity scores..."
            className="flex-1 bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-slate-100 outline-none font-medium"
          />
        </div>
      </div>

      {/* Data Grid */}
      <DataGrid data={rows} columns={columns} searchPlaceholder="Search vector store chunks..." />
    </div>
  );
}
