'use client';

import React, { useRef, useEffect, useState } from 'react';
import { SceneObject } from '../../types';
import { Move, Eye, EyeOff, Lock, Unlock, Plus, Trash2, Copy, Layers } from 'lucide-react';

interface SceneCanvasProps {
  objects: SceneObject[];
  onUpdateObject: (updated: SceneObject) => void;
  onSelectObject: (obj: SceneObject | null) => void;
  selectedObjectId: string | null;
}

export function SceneCanvas({ objects, onUpdateObject, onSelectObject, selectedObjectId }: SceneCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const selectedObject = objects.find(o => o.id === selectedObjectId) || null;

  // Render Scene Objects on HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas & draw grid
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    const gridSize = 32;

    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw objects
    objects.forEach(obj => {
      if (!obj.visible) return;

      const { x, y } = obj.transform;
      const size = 36;

      ctx.save();
      ctx.translate(x, y);

      // Selection glow
      if (obj.id === selectedObjectId) {
        ctx.strokeStyle = '#a855f7';
        ctx.lineWidth = 2;
        ctx.strokeRect(-size / 2 - 4, -size / 2 - 4, size + 8, size + 8);
      }

      // Draw Object shape
      ctx.fillStyle = obj.colorHex || '#3b82f6';
      ctx.fillRect(-size / 2, -size / 2, size, size);

      ctx.fillStyle = '#ffffff';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(obj.name.substring(0, 10), 0, size / 2 + 14);

      ctx.restore();
    });
  }, [objects, selectedObjectId]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Find clicked object
    const clicked = objects.slice().reverse().find(obj => {
      if (!obj.visible || obj.locked) return false;
      const { x, y } = obj.transform;
      return Math.abs(mouseX - x) < 24 && Math.abs(mouseY - y) < 24;
    });

    if (clicked) {
      onSelectObject(clicked);
      setIsDragging(true);
      setDragOffset({ x: mouseX - clicked.transform.x, y: mouseY - clicked.transform.y });
    } else {
      onSelectObject(null);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !selectedObject || selectedObject.locked) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    onUpdateObject({
      ...selectedObject,
      transform: {
        ...selectedObject.transform,
        x: Math.round(mouseX - dragOffset.x),
        y: Math.round(mouseY - dragOffset.y),
      },
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div className="relative border border-slate-800 rounded-lg overflow-hidden bg-slate-950 flex flex-col">
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-purple-400" />
          <span className="font-semibold text-slate-100">2D Viewport Canvas</span>
          <span className="text-[11px] text-slate-500 font-mono">({objects.length} Objects)</span>
        </div>
        <div className="text-[11px] text-slate-400 font-mono">
          {selectedObject ? `Selected: ${selectedObject.name} (${selectedObject.transform.x}, ${selectedObject.transform.y})` : 'Click object to select & transform'}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={720}
        height={460}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="cursor-crosshair w-full h-[460px] bg-[#0b1120]"
      />
    </div>
  );
}
