'use client';

import React, { useState } from 'react';
import { Layers, Plus, Eye, EyeOff, Lock, Unlock, Trash2, Sliders, Box, Move } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { SceneObject } from '../../../types';
import { SceneCanvas } from '../../../components/ui/SceneCanvas';
import { Badge } from '../../../components/ui/Badge';

export default function ScenesPage() {
  const store = useStore();
  const currentScene = store.scenes[0];

  const [objects, setObjects] = useState<SceneObject[]>(currentScene?.objects || []);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(objects[0]?.id || null);

  const selectedObject = objects.find(o => o.id === selectedObjectId) || null;

  const handleUpdateObject = (updated: SceneObject) => {
    setObjects(objs => objs.map(o => o.id === updated.id ? updated : o));
  };

  const handleAddObject = (type: SceneObject['type']) => {
    const newObj: SceneObject = {
      id: `obj-${Date.now().toString().slice(-4)}`,
      sceneId: currentScene?.id || 'scene-1',
      name: `New_${type}`,
      type,
      layer: 'Default',
      visible: true,
      locked: false,
      transform: { x: 200, y: 200, rotation: 0, scaleX: 1, scaleY: 1 },
      colorHex: type === 'Enemy' ? '#ef4444' : type === 'NPC' ? '#10b981' : '#3b82f6',
      icon: type === 'Enemy' ? 'Skull' : 'Box',
      components: ['Transform', 'Sprite'],
      properties: {},
    };
    setObjects([...objects, newObj]);
    setSelectedObjectId(newObj.id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-purple-400" />
            Scene Editor & Hierarchy
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Active Scene: <span className="text-purple-300 font-semibold">{currentScene?.name || 'Sunken Valley'}</span> ({currentScene?.environmentType || 'Overworld'})
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleAddObject('NPC')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Add NPC
          </button>
          <button
            onClick={() => handleAddObject('Enemy')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Enemy
          </button>
          <button
            onClick={() => handleAddObject('Prop')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Prop
          </button>
        </div>
      </div>

      {/* Editor Grid: Hierarchy (Left) | Canvas (Center) | Inspector (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Scene Object Hierarchy Tree */}
        <div className="lg:col-span-3 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Scene Tree</span>
            <Badge variant="purple">{objects.length} Nodes</Badge>
          </div>

          <div className="space-y-1 max-h-[420px] overflow-y-auto">
            {objects.map(obj => {
              const isSelected = obj.id === selectedObjectId;
              return (
                <div
                  key={obj.id}
                  onClick={() => setSelectedObjectId(obj.id)}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-md text-xs cursor-pointer transition-colors ${
                    isSelected ? 'bg-purple-950/80 text-purple-200 border border-purple-800/60' : 'text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: obj.colorHex }} />
                    <span className="truncate font-medium">{obj.name}</span>
                  </div>

                  <div className="flex items-center gap-1.5 text-slate-500">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUpdateObject({ ...obj, visible: !obj.visible });
                      }}
                      className="hover:text-slate-300"
                    >
                      {obj.visible ? <Eye className="w-3 h-3 text-slate-400" /> : <EyeOff className="w-3 h-3 text-slate-600" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUpdateObject({ ...obj, locked: !obj.locked });
                      }}
                      className="hover:text-slate-300"
                    >
                      {obj.locked ? <Lock className="w-3 h-3 text-amber-400" /> : <Unlock className="w-3 h-3 text-slate-600" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center: 2D Viewport Canvas */}
        <div className="lg:col-span-6">
          <SceneCanvas
            objects={objects}
            onUpdateObject={handleUpdateObject}
            onSelectObject={obj => setSelectedObjectId(obj ? obj.id : null)}
            selectedObjectId={selectedObjectId}
          />
        </div>

        {/* Right: Property Inspector */}
        <div className="lg:col-span-3 p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Inspector</span>
            {selectedObject && <Badge variant="info">{selectedObject.type}</Badge>}
          </div>

          {selectedObject ? (
            <div className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 block">Object Name</label>
                <input
                  type="text"
                  value={selectedObject.name}
                  onChange={e => handleUpdateObject({ ...selectedObject, name: e.target.value })}
                  className="mt-1 w-full px-2.5 py-1 bg-slate-950 border border-slate-800 rounded text-white font-mono"
                />
              </div>

              {/* Transform Coordinates */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Transform (X, Y)</span>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 font-mono">Position X</label>
                    <input
                      type="number"
                      value={selectedObject.transform.x}
                      onChange={e => handleUpdateObject({
                        ...selectedObject,
                        transform: { ...selectedObject.transform, x: Number(e.target.value) }
                      })}
                      className="w-full px-2 py-1 bg-slate-950 border border-slate-800 rounded text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 font-mono">Position Y</label>
                    <input
                      type="number"
                      value={selectedObject.transform.y}
                      onChange={e => handleUpdateObject({
                        ...selectedObject,
                        transform: { ...selectedObject.transform, y: Number(e.target.value) }
                      })}
                      className="w-full px-2 py-1 bg-slate-950 border border-slate-800 rounded text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Color & Visuals */}
              <div className="pt-2 border-t border-slate-800/80">
                <label className="text-slate-400 block">Gizmo Color</label>
                <input
                  type="color"
                  value={selectedObject.colorHex}
                  onChange={e => handleUpdateObject({ ...selectedObject, colorHex: e.target.value })}
                  className="mt-1 w-full h-8 bg-slate-950 border border-slate-800 rounded cursor-pointer"
                />
              </div>

              {/* Components List */}
              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1.5">Attached ECS Components</span>
                <div className="flex flex-wrap gap-1">
                  {selectedObject.components.map(comp => (
                    <Badge key={comp} variant="purple">{comp}</Badge>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800/80">
                <button
                  onClick={() => {
                    setObjects(objs => objs.filter(o => o.id !== selectedObject.id));
                    setSelectedObjectId(null);
                  }}
                  className="w-full py-1.5 bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/60 rounded text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Object
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              Select an object in the scene hierarchy to inspect properties.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
