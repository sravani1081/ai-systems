'use client';

import React, { useState } from 'react';
import { Globe, RefreshCw, Layers, Sparkles, Sliders, MapPin } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { WorldMapCanvas } from '../../../components/ui/WorldMapCanvas';
import { LocalNoiseEngine } from '../../../simulation/noiseEngine';
import { Badge } from '../../../components/ui/Badge';

export default function WorldBuilderPage() {
  const store = useStore();
  const initialWorld = store.worldMaps[0];

  const [seed, setSeed] = useState(initialWorld?.seed || 42918);
  const [scale, setScale] = useState(0.08);
  const [octaves, setOctaves] = useState(4);
  const [persistence, setPersistence] = useState(0.5);

  const [tiles, setTiles] = useState(initialWorld?.tiles || []);

  const handleRegenerate = (newSeed: number) => {
    setSeed(newSeed);
    const newTiles = LocalNoiseEngine.generateWorldMap(
      initialWorld?.width || 32,
      initialWorld?.height || 24,
      newSeed,
      initialWorld?.biomes || [],
      scale,
      octaves,
      persistence
    );
    setTiles(newTiles);
  };

  const poisCount = tiles.filter(t => t.hasStructure).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Globe className="w-6 h-6 text-purple-400" />
            Procedural World Builder
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Fractal Brownian Motion (FBM) multi-octave noise generator for open-world maps and biomes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="purple">{poisCount} Points of Interest (POIs)</Badge>
          <Badge variant="success">Deterministic Seed Generator</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive World Map Viewport */}
        <div className="lg:col-span-8">
          <WorldMapCanvas
            tiles={tiles}
            width={initialWorld?.width || 32}
            height={initialWorld?.height || 24}
            seed={seed}
            onRegenerate={handleRegenerate}
          />
        </div>

        {/* Right: Noise & Biome Parameters */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">FBM Parameters</span>
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Math.Noise2D</span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Frequency Scale:</span>
                <span className="text-purple-300">{scale.toFixed(3)}</span>
              </div>
              <input
                type="range"
                min="0.02"
                max="0.25"
                step="0.01"
                value={scale}
                onChange={e => {
                  setScale(Number(e.target.value));
                  handleRegenerate(seed);
                }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Octaves:</span>
                <span className="text-purple-300">{octaves}</span>
              </div>
              <input
                type="range"
                min="1"
                max="6"
                step="1"
                value={octaves}
                onChange={e => {
                  setOctaves(Number(e.target.value));
                  handleRegenerate(seed);
                }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Persistence:</span>
                <span className="text-purple-300">{persistence.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="0.8"
                step="0.05"
                value={persistence}
                onChange={e => {
                  setPersistence(Number(e.target.value));
                  handleRegenerate(seed);
                }}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            {/* Biome Legend */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Biome Legend</span>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#1d4ed8]" /> Ocean</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#16a34a]" /> Grassland</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#047857]" /> Forest</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#d97706]" /> Desert</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#64748b]" /> Mountains</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-[#93c5fd]" /> Tundra</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
