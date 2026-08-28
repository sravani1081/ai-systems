'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Boxes, RefreshCw, Download, Sparkles, Sliders } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';

export default function AssetGeneratorPage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [patternType, setPatternType] = useState<'DungeonBricks' | 'PixelShield' | 'CyberGrid'>('DungeonBricks');
  const [primaryColor, setPrimaryColor] = useState('#8b5cf6');
  const [noiseScale, setNoiseScale] = useState(16);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (patternType === 'DungeonBricks') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 2;

      for (let y = 0; y < canvas.height; y += 32) {
        const offset = (y / 32) % 2 === 0 ? 0 : 24;
        for (let x = offset; x < canvas.width; x += 48) {
          ctx.strokeRect(x, y, 46, 30);
        }
      }
    } else if (patternType === 'PixelShield') {
      ctx.fillStyle = '#0a0f1d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = primaryColor;
      // Draw 8-bit shield sprite
      const midX = canvas.width / 2;
      const midY = canvas.height / 2;
      ctx.fillRect(midX - 40, midY - 60, 80, 70);
      ctx.fillRect(midX - 30, midY + 10, 60, 30);
      ctx.fillRect(midX - 20, midY + 40, 40, 20);
      ctx.fillRect(midX - 10, midY + 60, 20, 15);
    } else {
      // CyberGrid
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 1.5;
      for (let i = 0; i < canvas.width; i += noiseScale) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(canvas.width, i);
        ctx.stroke();
      }
    }
  }, [patternType, primaryColor, noiseScale]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Boxes className="w-6 h-6 text-purple-400" />
            Procedural Texture & Sprite Generator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Generate 2D procedural textures, pixel sprites, and material normal maps without external image APIs.
          </p>
        </div>

        <Badge variant="success">Procedural HTML5 Canvas Synthesis</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls (Left) */}
        <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-slate-800 pb-2">
            Generator Parameters
          </span>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Pattern Template</label>
              <select
                value={patternType}
                onChange={e => setPatternType(e.target.value as any)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-medium"
              >
                <option value="DungeonBricks">Dungeon Stone Wall Texture</option>
                <option value="PixelShield">8-Bit Pixel Shield Sprite</option>
                <option value="CyberGrid">Sci-Fi Neon Cybergrid</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Accent Hue</label>
              <input
                type="color"
                value={primaryColor}
                onChange={e => setPrimaryColor(e.target.value)}
                className="w-full h-9 bg-slate-950 border border-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Pattern Granularity:</span>
                <span className="text-purple-300">{noiseScale}px</span>
              </div>
              <input
                type="range"
                min="8"
                max="48"
                step="4"
                value={noiseScale}
                onChange={e => setNoiseScale(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Viewport Preview (Right) */}
        <div className="lg:col-span-7 p-6 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center">
          <canvas
            ref={canvasRef}
            width={280}
            height={280}
            className="rounded-lg border border-slate-800 shadow-2xl"
          />
          <span className="text-[11px] text-slate-500 font-mono mt-3">280 x 280 Canvas Texture Output</span>
        </div>
      </div>
    </div>
  );
}
