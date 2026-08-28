'use client';

import React, { useState } from 'react';
import { Zap, Lock, CheckCircle2, Shield, Sparkles, Plus } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { Badge } from '../../../components/ui/Badge';

export default function SkillTreesPage() {
  const store = useStore();

  const [skills, setSkills] = useState([
    { id: 'sk-1', name: 'Solaris Slash', tier: 1, manaCost: 25, cooldown: 4, isUnlocked: true, description: 'Infuses blade with solar fire dealing 140% physical damage.' },
    { id: 'sk-2', name: 'Radiant Aegis', tier: 1, manaCost: 35, cooldown: 12, isUnlocked: true, description: 'Summons a barrier absorbing up to 300 damage for 8 seconds.' },
    { id: 'sk-3', name: 'Astral Wrath', tier: 2, manaCost: 60, cooldown: 18, isUnlocked: false, description: 'Calls down celestial meteors in a 6-meter radius.' },
    { id: 'sk-4', name: 'Dawn Blessing', tier: 2, manaCost: 40, cooldown: 20, isUnlocked: false, description: 'Increases all party movement speed and attack speed by 25%.' },
    { id: 'sk-5', name: 'Supernova Avatar', tier: 3, manaCost: 100, cooldown: 60, isUnlocked: false, description: 'Transform into an invincible avatar of solar energy for 10s.' },
  ]);

  const [skillPoints, setSkillPoints] = useState(3);

  const handleUnlock = (id: string) => {
    if (skillPoints <= 0) return;
    setSkills(sList => sList.map(s => s.id === id ? { ...s, isUnlocked: true } : s));
    setSkillPoints(sp => sp - 1);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Zap className="w-6 h-6 text-purple-400" />
            Visual Skill Tree Studio
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Paladin Solar Discipline • Tier progression, mana costs, and passive modifiers.
          </p>
        </div>

        <Badge variant="purple">{skillPoints} Available Skill Points</Badge>
      </div>

      {/* Visual Tier Tree */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map(tier => (
          <div key={tier} className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Tier {tier} Abilities</span>
              <span className="text-[10px] text-purple-400 font-mono">Req: Level {tier * 5}</span>
            </div>

            <div className="space-y-3">
              {skills.filter(s => s.tier === tier).map(skill => (
                <div
                  key={skill.id}
                  className={`p-4 rounded-xl border transition-all space-y-2.5 ${
                    skill.isUnlocked
                      ? 'bg-purple-950/70 border-purple-500/80 shadow-md'
                      : 'bg-slate-950 border-slate-800/80 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-white">{skill.name}</span>
                    {skill.isUnlocked ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Lock className="w-3.5 h-3.5 text-slate-500" />
                    )}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{skill.description}</p>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>Mana: {skill.manaCost}</span>
                    <span>CD: {skill.cooldown}s</span>
                  </div>

                  {!skill.isUnlocked && (
                    <button
                      disabled={skillPoints <= 0}
                      onClick={() => handleUnlock(skill.id)}
                      className="w-full py-1.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white rounded text-xs font-semibold transition-colors"
                    >
                      Unlock Ability (-1 SP)
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
