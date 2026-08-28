'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FolderPlus, Gamepad2, Layers, Sparkles, Check, ArrowRight } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { GameGenre, GamePlatform, VisualStyle } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function NewProjectPage() {
  const store = useStore();
  const router = useRouter();

  const [name, setName] = useState('Chrono Vanguard');
  const [tagline, setTagline] = useState('Sci-fi tactical roguelike with timeline mechanics.');
  const [description, setDescription] = useState('Command a squad of temporal operatives defending humanity across branching timelines.');
  const [genre, setGenre] = useState<GameGenre>('Strategy');
  const [platform, setPlatform] = useState<GamePlatform>('PC');
  const [visualStyle, setVisualStyle] = useState<VisualStyle>('Stylized 3D');

  const genres: GameGenre[] = ['RPG', 'Platformer', 'Strategy', 'Shooter', 'Adventure', 'Simulation', 'Puzzle', 'Horror', 'Survival'];
  const platforms: GamePlatform[] = ['PC', 'Console', 'Mobile', 'Web', 'VR', 'Cross-Platform'];
  const styles: VisualStyle[] = ['Pixel Art', 'Low Poly 3D', 'Stylized 3D', 'Hand Drawn 2D', 'Realistic 3D', 'Voxel'];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `proj-${name.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString().slice(-4)}`;

    store.addProject({
      id,
      name,
      tagline,
      description,
      genre,
      platform,
      visualStyle,
      version: 'v0.1.0-prototype',
      status: 'Prototype',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      scenesCount: 1,
      assetsCount: 8,
      npcsCount: 2,
      questsCount: 1,
      bugsCount: 0,
      buildHealthScore: 100,
      activePlaytestsCount: 0,
      author: 'Aveline Vance',
    });

    router.push('/studio/scenes');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <FolderPlus className="w-6 h-6 text-purple-400" />
          Create Game Project
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Configure game genre, platform, visual art direction, and initialize your project workspace.
        </p>
      </div>

      <form onSubmit={handleCreate} className="p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-6">
        {/* Basic Details */}
        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-200">Project Title</label>
            <input
              type="text"
              required
              value={name}
              onChange={e => setName(e.target.value)}
              className="mt-1.5 w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-200">Tagline / Pitch</label>
            <input
              type="text"
              required
              value={tagline}
              onChange={e => setTagline(e.target.value)}
              className="mt-1.5 w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-200">Project Overview</label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="mt-1.5 w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-sm text-white focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        {/* Genre Selector */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <label className="text-xs font-semibold text-slate-200">Select Genre</label>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {genres.map(g => (
              <button
                type="button"
                key={g}
                onClick={() => setGenre(g)}
                className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                  genre === g ? 'bg-purple-950/80 text-purple-200 border-purple-500 shadow-md shadow-purple-500/20' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Platform & Visual Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
          <div>
            <label className="text-xs font-semibold text-slate-200">Primary Target Platform</label>
            <select
              value={platform}
              onChange={e => setPlatform(e.target.value as GamePlatform)}
              className="mt-1.5 w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
            >
              {platforms.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-200">Visual Art Direction</label>
            <select
              value={visualStyle}
              onChange={e => setVisualStyle(e.target.value as VisualStyle)}
              className="mt-1.5 w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-xs text-white"
            >
              {styles.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-lg shadow-purple-500/25"
          >
            <Sparkles className="w-4 h-4" />
            Initialize Studio Project
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
