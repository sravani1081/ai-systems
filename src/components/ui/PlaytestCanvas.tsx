'use client';

import React, { useRef, useEffect, useState } from 'react';
import { ECSEntity } from '../../types';
import { LocalECSEngine } from '../../simulation/ecsEngine';
import { LocalAudioSynthEngine } from '../../simulation/audioSynthEngine';
import { Play, Pause, RotateCcw, Volume2, Shield, Heart, Sparkles } from 'lucide-react';
import { Badge } from './Badge';

export function PlaytestCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isRunning, setIsRunning] = useState(true);
  const [score, setScore] = useState(0);
  const [health, setHealth] = useState(100);
  const [dialoguePopup, setDialoguePopup] = useState<string | null>(null);

  const initialEntities: ECSEntity[] = [
    {
      id: 'player',
      name: 'Hero',
      tag: 'Player',
      transform: { x: 80, y: 120, vx: 0, vy: 0, width: 28, height: 28 },
      sprite: { colorHex: '#3b82f6', label: 'HERO', shape: 'rect' },
      health: { current: 100, max: 100 },
    },
    {
      id: 'npc-theron',
      name: 'Theron',
      tag: 'NPC',
      transform: { x: 260, y: 140, vx: 0, vy: 0, width: 26, height: 26 },
      sprite: { colorHex: '#10b981', label: 'NPC', shape: 'rect' },
      dialoguePrompt: 'Theron: "Greetings! The Astral Seals have broken in the east!"',
      isInteractable: true,
    },
    {
      id: 'enemy-slime',
      name: 'Shadow Imp',
      tag: 'Enemy',
      transform: { x: 440, y: 180, vx: -1, vy: 0.5, width: 24, height: 24 },
      sprite: { colorHex: '#ef4444', label: 'FOE', shape: 'circle' },
      health: { current: 40, max: 40 },
    },
    {
      id: 'shard-1',
      name: 'Astral Shard',
      tag: 'Collectible',
      transform: { x: 380, y: 80, vx: 0, vy: 0, width: 18, height: 18 },
      sprite: { colorHex: '#f59e0b', label: 'SHARD', shape: 'circle' },
    },
    {
      id: 'shard-2',
      name: 'Astral Shard',
      tag: 'Collectible',
      transform: { x: 520, y: 220, vx: 0, vy: 0, width: 18, height: 18 },
      sprite: { colorHex: '#f59e0b', label: 'SHARD', shape: 'circle' },
    },
  ];

  const entitiesRef = useRef<ECSEntity[]>(initialEntities);
  const keysRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = true;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // 60 FPS Game Loop
  useEffect(() => {
    let animationFrameId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gameLoop = () => {
      if (isRunning) {
        // 1. Process Player Input
        const player = entitiesRef.current.find(e => e.id === 'player');
        if (player) {
          let vx = 0;
          let vy = 0;
          const speed = 3.2;

          if (keysRef.current['w'] || keysRef.current['arrowup']) vy -= speed;
          if (keysRef.current['s'] || keysRef.current['arrowdown']) vy += speed;
          if (keysRef.current['a'] || keysRef.current['arrowleft']) vx -= speed;
          if (keysRef.current['d'] || keysRef.current['arrowright']) vx += speed;

          player.transform.vx = vx;
          player.transform.vy = vy;
        }

        // 2. Update Movement & AI Systems
        let updated = LocalECSEngine.updateMovementSystem(entitiesRef.current, { width: canvas.width, height: canvas.height });
        const curPlayer = updated.find(e => e.id === 'player') || updated[0];
        updated = LocalECSEngine.updateAISystem(updated, curPlayer);

        // 3. Collision & Collectibles Detection
        updated = updated.filter(entity => {
          if (entity.tag === 'Collectible' && LocalECSEngine.checkCollision(curPlayer, entity)) {
            setScore(s => s + 100);
            LocalAudioSynthEngine.playPreset('Coin');
            return false; // Collected
          }
          if (entity.tag === 'NPC' && LocalECSEngine.checkCollision(curPlayer, entity)) {
            if (entity.dialoguePrompt) {
              setDialoguePopup(entity.dialoguePrompt);
            }
          }
          if (entity.tag === 'Enemy' && LocalECSEngine.checkCollision(curPlayer, entity)) {
            setHealth(h => Math.max(0, h - 0.5));
          }
          return true;
        });

        entitiesRef.current = updated;
      }

      // 4. Render 2D Frame
      ctx.fillStyle = '#0a0f1d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Floor grid tiles
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Render Entities
      entitiesRef.current.forEach(e => {
        const { x, y, width: w, height: h } = e.transform;
        ctx.fillStyle = e.sprite.colorHex;

        if (e.sprite.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(x + w / 2, y + h / 2, w / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(x, y, w, h);
        }

        // Entity Label
        ctx.fillStyle = '#ffffff';
        ctx.font = '9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(e.name, x + w / 2, y - 4);
      });

      animationFrameId = requestAnimationFrame(gameLoop);
    };

    animationFrameId = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isRunning]);

  const handleReset = () => {
    entitiesRef.current = JSON.parse(JSON.stringify(initialEntities));
    setScore(0);
    setHealth(100);
    setDialoguePopup(null);
  };

  return (
    <div className="space-y-4">
      {/* Playtest Header HUD */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-3 bg-slate-900 border border-slate-800 rounded-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span className="text-xs font-mono font-bold text-white">HP: {health.toFixed(0)}/100</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-mono font-bold text-amber-300">Score: {score}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-1.5 px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white rounded text-xs font-semibold"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isRunning ? 'Pause' : 'Resume'}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restart
          </button>
        </div>
      </div>

      {/* 2D Canvas */}
      <div className="relative border border-slate-800 rounded-lg overflow-hidden bg-slate-950">
        <canvas ref={canvasRef} width={680} height={380} className="w-full h-[380px]" />

        {/* Dialogue Interaction Banner */}
        {dialoguePopup && (
          <div className="absolute bottom-3 left-4 right-4 p-3 rounded-lg bg-slate-900/95 border border-purple-500/50 backdrop-blur-md text-xs text-purple-200 flex items-center justify-between shadow-2xl">
            <span>{dialoguePopup}</span>
            <button
              onClick={() => setDialoguePopup(null)}
              className="px-2 py-0.5 rounded bg-purple-950 text-purple-300 hover:bg-purple-900 text-[10px] font-bold"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      <div className="text-center text-[11px] text-slate-400 font-mono">
        Controls: <kbd className="px-1.5 py-0.5 bg-slate-800 rounded">W</kbd> <kbd className="px-1.5 py-0.5 bg-slate-800 rounded">A</kbd> <kbd className="px-1.5 py-0.5 bg-slate-800 rounded">S</kbd> <kbd className="px-1.5 py-0.5 bg-slate-800 rounded">D</kbd> or Arrow Keys to move • Walk near NPCs to interact
      </div>
    </div>
  );
}
