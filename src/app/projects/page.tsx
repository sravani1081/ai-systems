'use client';

import React from 'react';
import Link from 'next/link';
import { FolderKanban, Plus, Layers, Users, Scroll, Activity, ArrowRight, Play } from 'lucide-react';
import { useStore } from '../../hooks/useStore';
import { Badge } from '../../components/ui/Badge';

export default function ProjectsPage() {
  const store = useStore();

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <FolderKanban className="w-6 h-6 text-purple-400" />
            Game Projects Hub
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your local game development titles, prototypes, and production releases.
          </p>
        </div>

        <Link
          href="/projects/new"
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
        >
          <Plus className="w-4 h-4" />
          Create New Project
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {store.projects.map(project => {
          const isActive = project.id === store.activeProjectId;

          return (
            <div
              key={project.id}
              className={`p-5 rounded-xl bg-slate-900/70 border transition-all flex flex-col justify-between space-y-4 ${
                isActive ? 'border-purple-500/60 shadow-lg shadow-purple-500/10' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={project.genre === 'RPG' ? 'purple' : project.genre === 'Shooter' ? 'danger' : 'info'}>
                      {project.genre}
                    </Badge>
                    <Badge variant="neutral">{project.platform}</Badge>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{project.version}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">{project.name}</h3>
                  <p className="text-xs text-purple-300/80 font-medium italic mt-0.5">{project.tagline}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{project.description}</p>
                </div>

                {/* Project Stats */}
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
                  <div>
                    <span className="text-slate-500 block">Scenes:</span>
                    <span className="text-slate-200 font-bold">{project.scenesCount}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">NPCs:</span>
                    <span className="text-slate-200 font-bold">{project.npcsCount}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Health:</span>
                    <span className="text-emerald-400 font-bold">{project.buildHealthScore}%</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
                <button
                  onClick={() => store.setActiveProject(project.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    isActive ? 'bg-purple-950 text-purple-300 border border-purple-800/50' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                  }`}
                >
                  {isActive ? 'Active Workspace' : 'Set as Active'}
                </button>

                <Link
                  href="/playtest"
                  className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-medium"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Playtest
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
