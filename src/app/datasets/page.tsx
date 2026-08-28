'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Database, Plus, Table, CheckCircle2, FileSpreadsheet, Download } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { Dataset } from '../../types';

export default function DatasetsCatalogPage() {
  const store = useStore();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'text' | 'tabular' | 'unstructured'>('text');

  const handleCreateDataset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newDataset: Dataset = {
      id: 'ds-' + Math.random().toString(36).substr(2, 7),
      name,
      description,
      type,
      totalRecords: 12500,
      currentVersion: 'v1.0',
      tags: ['Imported', type],
      ownerName: 'Sarah Chen',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      versions: [
        {
          id: 'ds-ver-' + Math.random().toString(36).substr(2, 7),
          datasetId: 'ds-temp',
          version: 'v1.0',
          recordsCount: 12500,
          sizeMb: 34.5,
          splitRatio: { train: 0.8, validation: 0.1, test: 0.1 },
          createdAt: new Date().toISOString(),
          quality: {
            completeness: 99.2,
            uniqueness: 98.6,
            validity: 99.4,
            consistency: 98.0,
            overallScore: 98.8,
          },
          featureStats: [
            { name: 'record_id', type: 'string', missingPercentage: 0, uniqueValues: 12500 },
            { name: 'content', type: 'string', missingPercentage: 0.2, uniqueValues: 12450 },
            { name: 'label', type: 'categorical', missingPercentage: 0, uniqueValues: 4 },
          ],
        },
      ],
    };

    store.datasets.unshift(newDataset);
    store.saveToStorage();
    toast('success', 'Dataset Registered', `Dataset "${name}" added to catalog.`);
    setIsModalOpen(false);
    setName('');
    setDescription('');
  };

  const columns: Column<Dataset>[] = [
    {
      key: 'name',
      header: 'Dataset Name & Description',
      render: row => (
        <div>
          <Link href={`/datasets/${row.id}`} className="font-semibold text-slate-100 hover:text-blue-400 transition-colors">
            {row.name}
          </Link>
          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{row.description}</p>
        </div>
      ),
    },
    {
      key: 'totalRecords',
      header: 'Records Count',
      render: row => <span className="text-xs font-mono text-slate-200">{row.totalRecords.toLocaleString()}</span>,
    },
    {
      key: 'currentVersion',
      header: 'Version',
      render: row => <span className="text-xs font-mono text-purple-400">{row.currentVersion}</span>,
    },
    {
      key: 'quality',
      header: 'Quality Score',
      render: row => {
        const ver = row.versions[0];
        const score = ver ? ver.quality.overallScore : 98.5;
        return (
          <Badge variant={score > 95 ? 'success' : 'warning'}>
            {score.toFixed(1)}% Quality
          </Badge>
        );
      },
    },
    {
      key: 'ownerName',
      header: 'Owner',
      render: row => <span className="text-xs text-slate-400">{row.ownerName}</span>,
    },
    {
      key: 'actions',
      header: 'Action',
      sortable: false,
      render: row => (
        <div className="flex items-center gap-2">
          <Link
            href={`/datasets/${row.id}/explorer`}
            className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-xs font-medium border border-blue-500/30 transition-colors flex items-center gap-1"
          >
            <Table className="w-3.5 h-3.5" />
            Explore Data
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Database className="w-6 h-6 text-purple-400" />
            Dataset Catalog & Quality Management
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Catalog of training, validation, and test datasets with quality metrics and feature distributions.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          Import Dataset Entity
        </button>
      </div>

      {/* Grid */}
      <DataGrid data={store.datasets} columns={columns} searchPlaceholder="Search datasets by name, tag or owner..." />

      {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Import Dataset Entity" subtitle="Register a dataset version in local storage.">
        <form onSubmit={handleCreateDataset} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Dataset Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Financial News Sentiment Corpus"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Source, domain, and data formatting details..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Data Type</label>
            <select
              value={type}
              onChange={e => setType(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            >
              <option value="text">Unstructured Text Corpus</option>
              <option value="tabular">Tabular / CSV Features</option>
              <option value="unstructured">Multi-modal / JSON Documents</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-medium rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-xl shadow-lg neural-glow"
            >
              Import Dataset
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
