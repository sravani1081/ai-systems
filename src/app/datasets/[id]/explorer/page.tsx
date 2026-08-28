'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Table, Filter, Download, Search, AlertCircle, BarChart3 } from 'lucide-react';
import { useStore } from '../../../../hooks/useStore';
import { DataGrid, Column } from '../../../../components/ui/DataGrid';
import { Badge } from '../../../../components/ui/Badge';

export default function DataExplorerPage() {
  const params = useParams();
  const router = useRouter();
  const store = useStore();

  const datasetId = String(params?.id || '');
  const dataset = store.datasets.find(d => d.id === datasetId) || store.datasets[0];

  // Synthetic local rows generator for explorer
  const [rows] = useState(() => {
    const list = [];
    const sampleSentiments = ['POSITIVE', 'NEGATIVE', 'NEUTRAL'];
    const sampleTopics = ['Billing Issue', 'Password Reset', 'API Integration', 'Feature Request', 'Bug Report'];

    for (let i = 1; i <= 25; i++) {
      list.push({
        id: `rec-${i}`,
        ticket_id: `TICK-2026-${1000 + i}`,
        customer_id: `CUST-${Math.floor(100 + Math.random() * 900)}`,
        topic: sampleTopics[i % sampleTopics.length],
        sentiment: sampleSentiments[i % sampleSentiments.length],
        word_count: Math.floor(25 + Math.random() * 180),
        satisfaction_score: Number((3.5 + Math.random() * 1.5).toFixed(1)),
        split: i <= 20 ? 'train' : i <= 23 ? 'validation' : 'test',
      });
    }
    return list;
  });

  const columns: Column<any>[] = [
    { key: 'ticket_id', header: 'Ticket ID', render: r => <span className="font-mono text-xs text-blue-400">{r.ticket_id}</span> },
    { key: 'customer_id', header: 'Customer ID', render: r => <span className="font-mono text-xs text-slate-300">{r.customer_id}</span> },
    { key: 'topic', header: 'Topic Category' },
    {
      key: 'sentiment',
      header: 'Sentiment Label',
      render: r => (
        <Badge variant={r.sentiment === 'POSITIVE' ? 'success' : r.sentiment === 'NEGATIVE' ? 'danger' : 'default'}>
          {r.sentiment}
        </Badge>
      ),
    },
    { key: 'word_count', header: 'Word Count', render: r => <span className="font-mono text-xs">{r.word_count}</span> },
    { key: 'satisfaction_score', header: 'Score (1-5)', render: r => <span className="font-mono text-xs text-emerald-400 font-bold">{r.satisfaction_score}</span> },
    {
      key: 'split',
      header: 'Split Partition',
      render: r => (
        <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
          {r.split}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push(`/datasets/${dataset.id}`)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2.5">
              <Table className="w-6 h-6 text-blue-400" />
              Interactive Data Explorer — {dataset.name}
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Inspect raw dataset records, distributions, missing value audits, and split partitions.
            </p>
          </div>
        </div>

        <Badge variant="purple">Synthetic Preview (25 Records)</Badge>
      </div>

      {/* Explorer Grid */}
      <DataGrid data={rows} columns={columns} searchPlaceholder="Filter explorer records by ID, topic, sentiment or split..." />
    </div>
  );
}
