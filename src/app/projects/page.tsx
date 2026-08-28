'use client';

import React, { useState } from 'react';
import { Workflow, Plus, Folder, ArrowRight } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { useToast } from '../../hooks/useToast';
import { Badge } from '../../components/ui/Badge';
import { Modal } from '../../components/ui/Modal';
import { AIProject } from '../../types';

export default function ProjectsPage() {
  const store = useStore();
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProj: AIProject = {
      id: 'proj-' + Math.random().toString(36).substr(2, 7),
      name,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      description,
      modelsCount: 1,
      datasetsCount: 1,
      agentsCount: 1,
      deploymentsCount: 1,
      teamMembersCount: 2,
      createdAt: new Date().toISOString(),
    };

    store.projects.unshift(newProj);
    store.saveToStorage();
    toast('success', 'Project Created', `Project "${name}" initialized.`);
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
            <Workflow className="w-6 h-6 text-purple-400" />
            AI Multi-Tenant Projects
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Organize models, datasets, agents, deployments, and team permissions into isolated project workspaces.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs rounded-xl shadow-lg neural-glow transition-all"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {store.projects.map(pj => (
          <div key={pj.id} className="glass-panel p-6 rounded-2xl space-y-4 glass-panel-hover">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Folder className="w-4 h-4 text-purple-400" />
                  {pj.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{pj.description}</p>
              </div>
              <Badge variant="purple">Active</Badge>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-800 text-center text-xs">
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Models</span>
                <span className="font-bold text-blue-400">{pj.modelsCount}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Datasets</span>
                <span className="font-bold text-purple-400">{pj.datasetsCount}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Agents</span>
                <span className="font-bold text-emerald-400">{pj.agentsCount}</span>
              </div>
              <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                <span className="text-[10px] text-slate-400 block">Deployments</span>
                <span className="font-bold text-amber-400">{pj.deploymentsCount}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New AI Project" subtitle="Isolated workspace for models & team.">
        <form onSubmit={handleCreateProject} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Project Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Fraud Detection & Risk Modeling"
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-3 py-2 text-sm text-slate-100 outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl p-3 text-xs text-slate-100 outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-medium rounded-xl">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-xl shadow-lg neural-glow">
              Create Project
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
