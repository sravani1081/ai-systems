'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MessageSquare, Plus, Play, Sparkles, Copy, Check } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { PromptTemplate } from '../../types';

export default function PromptsPage() {
  const store = useStore();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('You are an expert AI assistant.');
  const [userTemplate, setUserTemplate] = useState('Context:\n{{context}}\n\nUser Question: {{question}}');

  const handleCreatePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newPrompt: PromptTemplate = {
      id: 'pr-' + Math.random().toString(36).substr(2, 7),
      name,
      description,
      category: 'agent-system',
      currentVersion: 'v1.0',
      tags: ['Custom', 'System'],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      versions: [
        {
          id: 'pr-ver-' + Math.random().toString(36).substr(2, 7),
          promptId: 'pr-temp',
          version: 'v1.0',
          systemPrompt,
          userTemplate,
          variables: ['context', 'question'],
          temperature: 0.3,
          topP: 0.9,
          maxTokens: 512,
          performanceScore: 4.6,
          createdAt: new Date().toISOString(),
        },
      ],
    };

    store.prompts.unshift(newPrompt);
    store.saveToStorage();
    toast('success', 'Prompt Template Created', `Prompt "${name}" added to library.`);
    setIsModalOpen(false);
    setName('');
    setDescription('');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <MessageSquare className="w-6 h-6 text-blue-400" />
            Prompt Engineering & Template Management
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Prompt versioning, variable substitution templates, temperature tuning, and output evaluations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/prompts/playground"
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-medium rounded-xl transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-slate-200" />
            Open Prompt Testing Sandbox
          </Link>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
          >
            <Plus className="w-4 h-4" />
            New Prompt Template
          </button>
        </div>
      </div>

      {/* Prompts Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {store.prompts.map(pr => {
          const ver = pr.versions[0];
          return (
            <div key={pr.id} className="glass-panel p-6 rounded-2xl space-y-4 glass-panel-hover">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">{pr.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{pr.description}</p>
                </div>
                <Badge variant="purple">{pr.currentVersion}</Badge>
              </div>

              {ver && (
                <div className="space-y-2">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono text-slate-300">
                    <span className="text-[10px] text-blue-400 block uppercase font-bold mb-1">System Prompt:</span>
                    <p className="line-clamp-2">{ver.systemPrompt}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span>Variables: <code className="text-purple-400">{ver.variables.join(', ')}</code></span>
                    <span>Temp: <code className="text-emerald-400">{ver.temperature}</code></span>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-800/80">
                <Link
                  href={`/prompts/playground?template=${pr.id}`}
                  className="px-3 py-1.5 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 text-xs font-medium rounded-xl transition-colors flex items-center gap-1"
                >
                  <Play className="w-3 h-3 fill-blue-400" />
                  Test Template
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Prompt Template" subtitle="Versioned prompt template with variable slots.">
        <form onSubmit={handleCreatePrompt} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Template Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Legal Contract Extraction Prompt"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
            <input
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Brief description..."
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">System Prompt Directive</label>
            <textarea
              rows={3}
              value={systemPrompt}
              onChange={e => setSystemPrompt(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">User Template with Variable Slots</label>
            <textarea
              rows={3}
              value={userTemplate}
              onChange={e => setUserTemplate(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 font-mono outline-none resize-none"
            />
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
              Save Template
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
