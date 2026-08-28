'use client';

import React from 'react';
import { UserCheck, Shield, Heart, Zap, Swords, Activity, Award } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { Badge } from '../../../components/ui/Badge';

export default function CharactersPage() {
  const store = useStore();
  const hero = store.characters[0];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <UserCheck className="w-6 h-6 text-purple-400" />
            Character Database & Stats
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Player heroes, base attributes (Strength, Defense, Speed), and equipment loadouts.
          </p>
        </div>

        <Badge variant="purple">Level {hero?.stats.level || 14} {hero?.characterClass || 'Paladin'}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Character Card (Left) */}
        <div className="lg:col-span-4 p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-5 text-center flex flex-col items-center">
          <div
            className="w-24 h-24 rounded-2xl flex items-center justify-center font-extrabold text-2xl text-white shadow-2xl border border-white/20"
            style={{ backgroundColor: hero?.avatarColor || '#f59e0b' }}
          >
            {hero?.name.substring(0, 2).toUpperCase() || 'VS'}
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">{hero?.name || 'Valeria Sunseeker'}</h2>
            <div className="text-xs text-purple-300 font-mono mt-0.5">{hero?.characterClass} • {hero?.faction}</div>
          </div>

          {/* Core Stat Bars */}
          <div className="w-full space-y-3 text-left text-xs pt-3 border-t border-slate-800">
            <div className="space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-rose-400 flex items-center gap-1"><Heart className="w-3.5 h-3.5" /> HP</span>
                <span className="text-white">{hero?.stats.health} / {hero?.stats.maxHealth}</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full w-[100%]" />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-mono">
                <span className="text-blue-400 flex items-center gap-1"><Zap className="w-3.5 h-3.5" /> Mana</span>
                <span className="text-white">{hero?.stats.mana} / {hero?.stats.maxMana}</span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-[100%]" />
              </div>
            </div>
          </div>
        </div>

        {/* Attribute Breakdown (Right) */}
        <div className="lg:col-span-8 p-6 rounded-xl bg-slate-900 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <span className="text-xs font-bold text-white uppercase tracking-wider">Attribute Matrix</span>
            <span className="text-xs font-mono text-purple-400">Total XP: {hero?.stats.experience.toLocaleString()}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-center">
              <Swords className="w-5 h-5 text-purple-400 mx-auto" />
              <div className="text-xs text-slate-400">Strength</div>
              <div className="text-xl font-bold text-white font-mono">{hero?.stats.strength || 48}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-center">
              <Shield className="w-5 h-5 text-blue-400 mx-auto" />
              <div className="text-xs text-slate-400">Defense</div>
              <div className="text-xl font-bold text-white font-mono">{hero?.stats.defense || 38}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-center">
              <Activity className="w-5 h-5 text-emerald-400 mx-auto" />
              <div className="text-xs text-slate-400">Speed</div>
              <div className="text-xl font-bold text-white font-mono">{hero?.stats.speed || 16}</div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-center">
              <Award className="w-5 h-5 text-amber-400 mx-auto" />
              <div className="text-xs text-slate-400">Crit Chance</div>
              <div className="text-xl font-bold text-white font-mono">{hero?.stats.critChancePct || 18}%</div>
            </div>
          </div>

          {/* Equipped Gear Loadout */}
          <div className="pt-4 border-t border-slate-800 space-y-2.5">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Equipped Loadout</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Main Hand Weapon:</span>
                <span className="font-bold text-purple-300">Solaris Greatsword (Epic)</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Chest Armor:</span>
                <span className="font-bold text-blue-300">Aegis of the Dawn (Rare)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
