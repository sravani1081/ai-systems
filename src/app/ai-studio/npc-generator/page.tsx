'use client';

import React, { useState } from 'react';
import { Users, Sparkles, RefreshCw, Plus, Calendar, Clock, MapPin, Check } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalNPCGeneratorEngine } from '../../../simulation/npcGeneratorEngine';
import { NPC } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function NPCGeneratorPage() {
  const store = useStore();
  const [seed, setSeed] = useState(108);
  const [role, setRole] = useState<NPC['role']>('Quest Giver');
  const [generatedNPC, setGeneratedNPC] = useState<NPC>(() =>
    LocalNPCGeneratorEngine.generateNPC(store.activeProjectId, 108, 'Quest Giver')
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleGenerate = (s = seed, r = role) => {
    const npc = LocalNPCGeneratorEngine.generateNPC(store.activeProjectId, s, r);
    setGeneratedNPC(npc);
    setSavedSuccess(false);
  };

  const handleSaveToProject = () => {
    store.addNPC(generatedNPC);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Users className="w-6 h-6 text-purple-400" />
            NPC & Personality Generator
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Deterministic rule-based generator for character backgrounds, factions, motivations, and daily routines.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="purple">{store.npcs.length} Saved NPCs</Badge>
          <Badge variant="success">Zero External APIs</Badge>
        </div>
      </div>

      {/* Generator Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls (Left) */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block border-b border-slate-800 pb-2">
            Generator Parameters
          </span>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">NPC Role</label>
              <select
                value={role}
                onChange={e => {
                  const r = e.target.value as NPC['role'];
                  setRole(r);
                  handleGenerate(seed, r);
                }}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-medium"
              >
                <option value="Merchant">Merchant</option>
                <option value="Quest Giver">Quest Giver</option>
                <option value="Guard">Guard</option>
                <option value="Villager">Villager</option>
                <option value="Boss">Boss Encounter</option>
                <option value="Companion">Companion</option>
                <option value="Trainer">Skill Trainer</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Deterministic Seed</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={seed}
                  onChange={e => {
                    const s = Number(e.target.value);
                    setSeed(s);
                    handleGenerate(s, role);
                  }}
                  className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono"
                />
                <button
                  onClick={() => {
                    const rand = Math.floor(Math.random() * 9000) + 100;
                    setSeed(rand);
                    handleGenerate(rand, role);
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg font-semibold"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              onClick={handleSaveToProject}
              className="w-full mt-3 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-purple-500/20 flex items-center justify-center gap-1.5"
            >
              {savedSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Plus className="w-4 h-4" />}
              {savedSuccess ? 'Added to Active Project!' : 'Save NPC to Project'}
            </button>
          </div>
        </div>

        {/* Generated NPC Card (Right) */}
        <div className="lg:col-span-8 p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{generatedNPC.name}</h2>
                <Badge variant="purple">{generatedNPC.role}</Badge>
              </div>
              <p className="text-xs text-purple-300 font-mono mt-0.5">{generatedNPC.faction}</p>
            </div>
            <Badge variant="info">{generatedNPC.personalityTrait}</Badge>
          </div>

          {/* Motivation & Style */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Core Motivation</span>
              <p className="text-slate-200 leading-relaxed">{generatedNPC.motivation}</p>
            </div>

            <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800/80 space-y-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Dialogue Style</span>
              <p className="text-slate-200 leading-relaxed">{generatedNPC.dialogueStyle}</p>
            </div>
          </div>

          {/* 24-Hour Schedule Timeline */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Daily Routine Schedule</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {generatedNPC.schedule.map((item, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1 text-xs">
                  <span className="text-[10px] font-mono text-purple-400 font-bold block">{item.time}</span>
                  <div className="font-semibold text-slate-200">{item.activity}</div>
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-600" />
                    {item.location}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
