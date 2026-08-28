'use client';

import React, { useState } from 'react';
import { Grid, RefreshCw, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalBSPDungeonEngine } from '../../../simulation/bspDungeonEngine';
import { LocalCellularAutomataEngine } from '../../../simulation/cellularAutomataEngine';
import { LevelTile } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function LevelsPage() {
  const store = useStore();
  const currentLevel = store.levels[0];

  const [generatorType, setGeneratorType] = useState<'BSP' | 'Cellular'>('BSP');
  const [seed, setSeed] = useState(77);
  const [tiles, setTiles] = useState<LevelTile[]>(currentLevel?.tiles || []);

  const handleGenerate = (type = generatorType, newSeed = seed) => {
    let newTiles: LevelTile[] = [];
    if (type === 'BSP') {
      newTiles = LocalBSPDungeonEngine.generateDungeon(32, 20, 5, 3, newSeed);
    } else {
      newTiles = LocalCellularAutomataEngine.generateCave(32, 20, 0.46, 4, newSeed);
    }
    setTiles(newTiles);
  };

  const floorCount = tiles.filter(t => t.passable).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Grid className="w-6 h-6 text-purple-400" />
            Level Designer & Dungeon Matrix
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Procedural dungeon carving using Binary Space Partitioning (BSP) and Cellular Automata.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="purple">{floorCount} Walkable Floor Tiles</Badge>
          <Badge variant="success">Zero Clipping Guaranteed</Badge>
        </div>
      </div>

      {/* Controls */}
      <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-300">Generator Algorithm:</span>
          <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
            <button
              onClick={() => {
                setGeneratorType('BSP');
                handleGenerate('BSP', seed);
              }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                generatorType === 'BSP' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              BSP Rooms & Corridors
            </button>
            <button
              onClick={() => {
                setGeneratorType('Cellular');
                handleGenerate('Cellular', seed);
              }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                generatorType === 'Cellular' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Organic Cave Automata
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Seed:</span>
          <input
            type="number"
            value={seed}
            onChange={e => setSeed(Number(e.target.value))}
            className="w-20 px-2 py-1 text-xs bg-slate-950 border border-slate-700 rounded text-white font-mono"
          />
          <button
            onClick={() => handleGenerate(generatorType, seed)}
            className="flex items-center gap-1.5 px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded text-xs font-semibold"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Carve Dungeon
          </button>
        </div>
      </div>

      {/* Grid Canvas Viewport */}
      <div className="p-6 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto flex justify-center">
        <div
          className="grid gap-[2px] bg-slate-900 p-2 rounded-lg border border-slate-800"
          style={{ gridTemplateColumns: 'repeat(32, minmax(0, 1fr))' }}
        >
          {tiles.map((tile, idx) => (
            <div
              key={idx}
              className={`w-5 h-5 rounded-[2px] transition-colors ${
                tile.tileType === 'Wall' ? 'bg-slate-800 border border-slate-700/50' : 'bg-indigo-950/80 border border-indigo-800/40 hover:bg-indigo-800'
              }`}
              title={`(${tile.x}, ${tile.y}) - ${tile.tileType}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
