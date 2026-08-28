'use client';

import React, { useRef, useEffect, useState } from 'react';
import { WorldMapTile, BiomeConfig } from '../../types';
import { Globe, RefreshCw, Layers, Sparkles } from 'lucide-react';
import { Badge } from './Badge';

interface WorldMapCanvasProps {
  tiles: WorldMapTile[];
  width: number;
  height: number;
  seed: number;
  onRegenerate: (newSeed: number) => void;
}

export function WorldMapCanvas({ tiles, width, height, seed, onRegenerate }: WorldMapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredTile, setHoveredTile] = useState<WorldMapTile | null>(null);
  const [inputSeed, setInputSeed] = useState(seed);

  const BIOME_COLORS: Record<string, string> = {
    'Ocean': '#1d4ed8',
    'Grassland': '#16a34a',
    'Forest': '#047857',
    'Desert': '#d97706',
    'Mountains': '#64748b',
    'Tundra': '#93c5fd',
    'Swamp': '#4d7c0f',
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const tileW = canvas.width / width;
    const tileH = canvas.height / height;

    tiles.forEach(tile => {
      ctx.fillStyle = BIOME_COLORS[tile.biome] || '#15803d';
      ctx.fillRect(tile.x * tileW, tile.y * tileH, tileW + 0.5, tileH + 0.5);

      // Structure Marker (Villages, Dungeons)
      if (tile.hasStructure) {
        ctx.fillStyle = tile.poiType === 'Village' ? '#fde047' : '#ef4444';
        ctx.beginPath();
        ctx.arc(tile.x * tileW + tileW / 2, tile.y * tileH + tileH / 2, Math.max(3, tileW / 3), 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });
  }, [tiles, width, height]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const tileW = canvas.width / width;
    const tileH = canvas.height / height;

    const tx = Math.floor(mouseX / tileW);
    const ty = Math.floor(mouseY / tileH);

    const match = tiles.find(t => t.x === tx && t.y === ty) || null;
    setHoveredTile(match);
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-900 border border-slate-800 rounded-lg">
        <div className="flex items-center gap-3">
          <Globe className="w-4 h-4 text-purple-400" />
          <span className="text-xs font-semibold text-slate-100">Procedural Terrain Matrix</span>
          <Badge variant="purple">FBM Octaves: 4</Badge>
          <Badge variant="info">Size: {width}x{height}</Badge>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">Seed:</span>
          <input
            type="number"
            value={inputSeed}
            onChange={e => setInputSeed(Number(e.target.value))}
            className="w-24 px-2 py-1 text-xs rounded bg-slate-950 border border-slate-700 text-white font-mono"
          />
          <button
            onClick={() => onRegenerate(inputSeed)}
            className="flex items-center gap-1.5 px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded text-xs font-semibold transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Regenerate
          </button>
          <button
            onClick={() => {
              const rand = Math.floor(Math.random() * 90000) + 10000;
              setInputSeed(rand);
              onRegenerate(rand);
            }}
            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-semibold transition-colors"
          >
            Random Seed
          </button>
        </div>
      </div>

      {/* Canvas Viewport */}
      <div className="relative border border-slate-800 rounded-lg overflow-hidden bg-slate-950">
        <canvas
          ref={canvasRef}
          width={640}
          height={420}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoveredTile(null)}
          className="w-full h-[420px] cursor-pointer"
        />

        {/* Hover Inspector Tooltip */}
        {hoveredTile && (
          <div className="absolute bottom-3 left-3 p-2.5 rounded-md bg-slate-900/90 border border-slate-700 backdrop-blur-md shadow-xl text-xs space-y-1">
            <div className="font-semibold text-slate-100 flex items-center gap-2">
              <span>{hoveredTile.biome} Biome</span>
              <span className="text-[10px] text-slate-400 font-mono">({hoveredTile.x}, {hoveredTile.y})</span>
            </div>
            <div className="text-[11px] text-slate-400 font-mono">
              Elevation: {(hoveredTile.elevation * 100).toFixed(0)}% • Moisture: {(hoveredTile.moisture * 100).toFixed(0)}%
            </div>
            {hoveredTile.hasStructure && (
              <div className="text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                {hoveredTile.structureName || 'Point of Interest'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
