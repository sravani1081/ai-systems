'use client';

import React, { useState } from 'react';
import { Scroll, Sparkles, RefreshCw, Plus, CheckCircle2, Shield, Coins, Star } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalQuestGeneratorEngine } from '../../../simulation/questGeneratorEngine';
import { GameQuest } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function QuestsPage() {
  const store = useStore();
  const [seed, setSeed] = useState(219);
  const [questType, setQuestType] = useState<GameQuest['questType']>('Main');
  const [generatedQuest, setGeneratedQuest] = useState<GameQuest>(() =>
    LocalQuestGeneratorEngine.generateQuest(store.activeProjectId, 219, 'Main')
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleGenerate = (s = seed, qType = questType) => {
    const q = LocalQuestGeneratorEngine.generateQuest(store.activeProjectId, s, qType);
    setGeneratedQuest(q);
    setSavedSuccess(false);
  };

  const handleSaveToProject = () => {
    store.addQuest(generatedQuest);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Scroll className="w-6 h-6 text-purple-400" />
            Procedural Quest Designer
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Generate multi-stage quest storylines, objectives (Explore, Kill, Fetch), and reward curves.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="purple">{store.quests.length} Active Quests</Badge>
          <Badge variant="success">Procedural Narrative</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls (Left) */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider block border-b border-slate-800 pb-2">
            Quest Parameters
          </span>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Quest Category</label>
              <select
                value={questType}
                onChange={e => {
                  const t = e.target.value as GameQuest['questType'];
                  setQuestType(t);
                  handleGenerate(seed, t);
                }}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-lg text-white font-medium"
              >
                <option value="Main">Main Campaign Arc</option>
                <option value="Side">Side Exploration Quest</option>
                <option value="Faction">Faction Contract</option>
                <option value="Daily">Daily Bounty</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Story Seed</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={seed}
                  onChange={e => {
                    const s = Number(e.target.value);
                    setSeed(s);
                    handleGenerate(s, questType);
                  }}
                  className="flex-1 px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-lg text-white font-mono"
                />
                <button
                  onClick={() => {
                    const rand = Math.floor(Math.random() * 9000) + 100;
                    setSeed(rand);
                    handleGenerate(rand, questType);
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
              <Plus className="w-4 h-4" />
              {savedSuccess ? 'Added to Project Quests!' : 'Save Quest to Project'}
            </button>
          </div>
        </div>

        {/* Quest Document Card (Right) */}
        <div className="lg:col-span-8 p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{generatedQuest.title}</h2>
                <Badge variant="purple">{generatedQuest.questType}</Badge>
              </div>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">{generatedQuest.description}</p>
            </div>
            <Badge variant={generatedQuest.difficulty === 'Hard' ? 'danger' : 'info'}>
              {generatedQuest.difficulty}
            </Badge>
          </div>

          {/* Multi-Stage Objectives */}
          <div className="space-y-2.5">
            <span className="text-xs font-bold text-white uppercase tracking-wider block">
              Sequential Objectives
            </span>
            {generatedQuest.objectives.map((obj, idx) => (
              <div key={obj.id} className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <span className="w-5 h-5 rounded-full bg-purple-950 border border-purple-800 text-purple-300 flex items-center justify-center font-bold text-[10px]">
                    {idx + 1}
                  </span>
                  <span className="text-slate-200">{obj.description}</span>
                </div>
                <Badge variant="neutral">{obj.type} ({obj.targetCount})</Badge>
              </div>
            ))}
          </div>

          {/* Rewards */}
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-amber-400 font-bold">
                <Coins className="w-4 h-4" />
                {generatedQuest.rewardGold} Gold
              </div>
              <div className="flex items-center gap-1.5 text-purple-400 font-bold">
                <Star className="w-4 h-4" />
                {generatedQuest.rewardXp} XP
              </div>
            </div>
            <div className="text-slate-400">
              Loot Drops: <span className="text-slate-200">{generatedQuest.rewardItems.join(', ')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
