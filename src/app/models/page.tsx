'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Cpu, Plus, Play, Filter, Download, ArrowUpRight } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { DataGrid, Column } from '../../components/ui/DataGrid';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { AIModel, ModelType, ModelFramework } from '../../types';

export default function ModelsRegistryPage() {
  const store = useStore();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New Model Form State
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<ModelType>('sentiment-analysis');
  const [framework, setFramework] = useState<ModelFramework>('PyTorch');

  const handleCreateModel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newModel: AIModel = {
      id: 'mod-' + Math.random().toString(36).substr(2, 7),
      name,
      description,
      type,
      ownerId: 'usr-1',
      ownerName: 'Sarah Chen',
      currentVersion: 'v1.0.0',
      tags: ['Custom', framework],
      status: 'Ready',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      versions: [
        {
          id: 'ver-' + Math.random().toString(36).substr(2, 7),
          modelId: 'mod-temp',
          version: '1.0.0',
          description: 'Initial local model version.',
          framework,
          sizeMb: 240,
          parametersCount: '85M',
          status: 'Ready',
          datasetId: 'ds-1',
          datasetVersion: 'v1.2',
          createdAt: new Date().toISOString(),
          createdById: 'usr-1',
          metrics: {
            accuracy: 0.915,
            precision: 0.910,
            recall: 0.920,
            f1Score: 0.915,
            latencyMs: 32,
            throughputRps: 280,
          },
          hyperparameters: {
            learningRate: 0.0001,
            batchSize: 32,
            epochs: 5,
            optimizer: 'adamw',
          },
        },
      ],
    };

    store.models.unshift(newModel);
    store.saveToStorage();
    toast('success', 'Model Created', `Model "${name}" added to registry.`);
    setIsModalOpen(false);
    setName('');
    setDescription('');
  };

  const columns: Column<AIModel>[] = [
    {
      key: 'name',
      header: 'Model Name & Description',
      render: row => (
        <div>
          <Link href={`/models/${row.id}`} className="font-semibold text-slate-100 hover:text-blue-400 transition-colors">
            {row.name}
          </Link>
          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{row.description}</p>
        </div>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: row => (
        <span className="text-xs font-mono px-2 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800">
          {row.type}
        </span>
      ),
    },
    {
      key: 'currentVersion',
      header: 'Version',
      render: row => <span className="text-xs font-mono text-blue-400">{row.currentVersion}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: row => {
        let variant: any = 'default';
        if (row.status === 'Deployed') variant = 'success';
        if (row.status === 'Ready') variant = 'purple';
        if (row.status === 'Training') variant = 'warning';
        if (row.status === 'Failed') variant = 'danger';
        return <Badge variant={variant}>{row.status}</Badge>;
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
            href={`/playground?model=${row.id}`}
            className="p-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-xs font-medium border border-blue-500/30 transition-colors flex items-center gap-1"
          >
            <Play className="w-3 h-3 fill-blue-400" />
            Test
          </Link>
          <Link
            href={`/models/${row.id}`}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 transition-colors"
          >
            Details →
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
            <Cpu className="w-6 h-6 text-blue-400" />
            Model Registry & Versioning
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Central ML model catalog tracking parameters, metrics, accuracy, and deployment status.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          Register New Model
        </button>
      </div>

      {/* Data Grid */}
      <DataGrid data={store.models} columns={columns} searchPlaceholder="Search models by name, type, framework or version..." />

      {/* Register Model Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Register New Model" subtitle="Add a model entity to local registry.">
        <form onSubmit={handleCreateModel} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Model Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Legal Contract Analyzer v1"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Brief description of model purpose and training parameters..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Model Type</label>
              <select
                value={type}
                onChange={e => setType(e.target.value as ModelType)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
              >
                <option value="sentiment-analysis">Sentiment Analysis</option>
                <option value="intent-detection">Intent Detection</option>
                <option value="spam-filter">Spam Classifier</option>
                <option value="code-vulnerability">Code Vulnerability</option>
                <option value="regression">Regression / Churn</option>
                <option value="anomaly-detection">Anomaly Detection</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Framework</label>
              <select
                value={framework}
                onChange={e => setFramework(e.target.value as ModelFramework)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
              >
                <option value="PyTorch">PyTorch</option>
                <option value="TensorFlow">TensorFlow</option>
                <option value="ONNX">ONNX</option>
                <option value="Scikit-Learn">Scikit-Learn</option>
                <option value="XGBoost">XGBoost</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-xl shadow-lg neural-glow"
            >
              Create Model Entity
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
