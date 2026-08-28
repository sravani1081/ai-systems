'use client';

import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Search, Filter, Tag, FileText, Music, Box } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { GameAsset } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function AssetLibraryPage() {
  const store = useStore();
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const filtered = filterCategory === 'ALL'
    ? store.assets
    : store.assets.filter(a => a.category === filterCategory);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <ImageIcon className="w-6 h-6 text-purple-400" />
            Asset Library & Media Manager
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            2D sprites, tilesets, sound effects, audio tracks, and procedural particle textures.
          </p>
        </div>

        <Badge variant="purple">{store.assets.length} Bundled Project Assets</Badge>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 pb-2 border-b border-slate-800 text-xs">
        {['ALL', '2D Sprite', 'Texture', 'Audio'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
              filterCategory === cat ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white bg-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Assets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filtered.map(asset => (
          <div key={asset.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-28 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center text-purple-400">
                {asset.category === 'Audio' ? (
                  <Music className="w-8 h-8 opacity-80" />
                ) : (
                  <Box className="w-8 h-8 opacity-80" />
                )}
              </div>

              <div>
                <h3 className="font-bold text-xs text-white truncate">{asset.name}</h3>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  {asset.fileFormat} • {(asset.fileSizeBytes / 1024).toFixed(1)} KB
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <Badge variant="neutral">{asset.category}</Badge>
              <span className="text-[10px] font-mono text-purple-300">{asset.version}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
