'use client';

import React, { useState } from 'react';
import { Swords, Play, RotateCcw, Shield, Heart, Zap, Sparkles } from 'lucide-react';
import { useStore } from '../../../hooks/useStore';
import { LocalCombatSimulatorEngine } from '../../../simulation/combatSimulatorEngine';
import { CombatParticipant, CombatEventLog } from '../../../types';
import { Badge } from '../../../components/ui/Badge';

export default function CombatPage() {
  const store = useStore();

  const initialPlayer: CombatParticipant = {
    id: 'hero',
    name: 'Valeria (Paladin)',
    isPlayer: true,
    health: 480,
    maxHealth: 480,
    attackPower: 54,
    defensePower: 38,
    speed: 18,
    statusEffects: [],
  };

  const initialEnemy: CombatParticipant = {
    id: 'boss',
    name: 'Shadowclaw Behemoth',
    isPlayer: false,
    health: 750,
    maxHealth: 750,
    attackPower: 46,
    defensePower: 32,
    speed: 12,
    statusEffects: [],
  };

  const [player, setPlayer] = useState<CombatParticipant>(initialPlayer);
  const [enemy, setEnemy] = useState<CombatParticipant>(initialEnemy);
  const [turn, setTurn] = useState(1);
  const [logs, setLogs] = useState<CombatEventLog[]>([]);

  const handlePlayerAttack = (skillName: string, multiplier: number) => {
    if (player.health === 0 || enemy.health === 0) return;

    // 1. Player attacks enemy
    const playerTurn = LocalCombatSimulatorEngine.executeTurn(turn, player, enemy, skillName, multiplier);
    setPlayer(playerTurn.updatedActor);
    setEnemy(playerTurn.updatedTarget);
    setLogs(prev => [playerTurn.log, ...prev]);

    // 2. Enemy counters if still alive
    if (playerTurn.updatedTarget.health > 0) {
      setTimeout(() => {
        const enemyTurn = LocalCombatSimulatorEngine.executeTurn(
          turn + 1,
          playerTurn.updatedTarget,
          playerTurn.updatedActor,
          'Shadow Swipe',
          1.1
        );
        setEnemy(enemyTurn.updatedActor);
        setPlayer(enemyTurn.updatedTarget);
        setLogs(prev => [enemyTurn.log, ...prev]);
        setTurn(t => t + 2);
      }, 300);
    } else {
      setTurn(t => t + 1);
    }
  };

  const handleReset = () => {
    setPlayer(initialPlayer);
    setEnemy(initialEnemy);
    setTurn(1);
    setLogs([]);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <Swords className="w-6 h-6 text-purple-400" />
            Combat Simulation Lab
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Simulate turn-based battle calculations, armor mitigation, critical hits, and combat logs.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Encounter
        </button>
      </div>

      {/* Combat Arena View */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Player Fighter Card */}
        <div className="p-6 rounded-xl bg-slate-900 border border-blue-900/40 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
              <h2 className="text-base font-bold text-white">{player.name}</h2>
            </div>
            <Badge variant="info">Player Hero</Badge>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-rose-400 font-bold">HP: {player.health} / {player.maxHealth}</span>
              <span className="text-slate-400 font-bold">{Math.round((player.health / player.maxHealth) * 100)}%</span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="h-full bg-rose-500 rounded-full transition-all duration-300"
                style={{ width: `${(player.health / player.maxHealth) * 100}%` }}
              />
            </div>
          </div>

          {/* Action Skills */}
          <div className="pt-3 border-t border-slate-800 space-y-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Attack Actions</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                disabled={player.health === 0 || enemy.health === 0}
                onClick={() => handlePlayerAttack('Basic Strike', 1.0)}
                className="py-2 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white font-semibold text-xs transition-colors"
              >
                Solaris Slash (1.0x)
              </button>
              <button
                disabled={player.health === 0 || enemy.health === 0}
                onClick={() => handlePlayerAttack('Radiant Smite', 1.6)}
                className="py-2 px-3 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 text-white font-bold text-xs transition-colors"
              >
                Radiant Smite (1.6x)
              </button>
            </div>
          </div>
        </div>

        {/* Enemy Fighter Card */}
        <div className="p-6 rounded-xl bg-slate-900 border border-rose-900/40 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
              <h2 className="text-base font-bold text-white">{enemy.name}</h2>
            </div>
            <Badge variant="danger">Boss Encounter</Badge>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-rose-400 font-bold">HP: {enemy.health} / {enemy.maxHealth}</span>
              <span className="text-slate-400 font-bold">{Math.round((enemy.health / enemy.maxHealth) * 100)}%</span>
            </div>
            <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="h-full bg-rose-600 rounded-full transition-all duration-300"
                style={{ width: `${(enemy.health / enemy.maxHealth) * 100}%` }}
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 flex justify-between font-mono">
            <span>Atk Power: {enemy.attackPower}</span>
            <span>Defense: {enemy.defensePower}</span>
          </div>
        </div>
      </div>

      {/* Real-Time Combat Event Log */}
      <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Combat Execution Log</span>
          <span className="text-xs font-mono text-purple-400">Turn {turn}</span>
        </div>

        <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
          {logs.length === 0 ? (
            <div className="text-center py-6 text-xs text-slate-500">
              Choose an action above to initiate simulated combat.
            </div>
          ) : (
            logs.map((log, idx) => (
              <div key={idx} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono flex items-center justify-between">
                <span className={log.isCritical ? 'text-amber-400 font-bold' : 'text-slate-300'}>
                  {log.resultMessage}
                </span>
                <span className="text-[10px] text-slate-500">{log.timestamp}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
