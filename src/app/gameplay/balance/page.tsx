'use client';

import React, { useState } from 'react';
import { BarChart3, Sliders, Activity, TrendingUp, ShieldCheck } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { Badge } from '../../../components/ui/Badge';

export default function GameBalancePage() {
  const store = useStore();

  const [baseDamage, setBaseDamage] = useState(45);
  const [armorScaling, setArmorScaling] = useState(0.4);
  const [critMultiplier, setCritMultiplier] = useState(1.8);

  const levels = [1, 5, 10, 15, 20, 25, 30];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BarChart3 className="w-6 h-6 text-purple-400" />
            Game Balancing Lab & Progression
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Tune damage-to-health ratios, armor mitigation curves, and XP leveling requirements.
          </p>
        </div>

        <Badge variant="success">Mathematical Progression Model</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sliders (Left) */}
        <div className="lg:col-span-4 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-slate-800 pb-2">
            Combat Scaling Coefficients
          </span>

          <div className="space-y-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Base Weapon Damage:</span>
                <span className="text-purple-300">{baseDamage}</span>
              </div>
              <input
                type="range"
                min="20"
                max="100"
                step="5"
                value={baseDamage}
                onChange={e => setBaseDamage(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Armor Mitigation Factor:</span>
                <span className="text-purple-300">{armorScaling.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="0.8"
                step="0.05"
                value={armorScaling}
                onChange={e => setArmorScaling(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-slate-400 font-mono">
                <span>Crit Damage Multiplier:</span>
                <span className="text-purple-300">{critMultiplier.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="1.2"
                max="2.5"
                step="0.1"
                value={critMultiplier}
                onChange={e => setCritMultiplier(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
              />
            </div>
          </div>
        </div>

        {/* Level Progression Table (Right) */}
        <div className="lg:col-span-8 p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-4">
          <span className="text-xs font-bold text-white uppercase tracking-wider block border-b border-slate-800 pb-2">
            Simulated Level Progression Matrix
          </span>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono">
              <thead className="text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="py-2">Level</th>
                  <th>Player HP</th>
                  <th>Base DPS</th>
                  <th>Avg TTK (Enemy)</th>
                  <th>Req. XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-200">
                {levels.map(lvl => {
                  const hp = 200 + lvl * 25;
                  const dps = Math.round(baseDamage * (1 + lvl * 0.12));
                  const enemyHp = 150 + lvl * 30;
                  const ttkSeconds = Number((enemyHp / dps).toFixed(1));
                  const reqXp = Math.round(100 * Math.pow(1.25, lvl));

                  return (
                    <tr key={lvl}>
                      <td className="py-2.5 font-bold text-purple-400">Lvl {lvl}</td>
                      <td>{hp} HP</td>
                      <td className="text-amber-300">{dps} DPS</td>
                      <td>{ttkSeconds}s</td>
                      <td className="text-slate-400">{reqXp.toLocaleString()} XP</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
