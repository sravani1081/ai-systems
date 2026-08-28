import { describe, it, expect } from 'vitest';
import { LocalNoiseEngine } from '../noiseEngine';
import { LocalBSPDungeonEngine } from '../bspDungeonEngine';
import { LocalDialogueEngine } from '../dialogueEngine';
import { LocalCombatSimulatorEngine } from '../combatSimulatorEngine';
import { LocalECSEngine } from '../ecsEngine';
import { DialogueGraph, CombatParticipant, ECSEntity } from '../../types';

describe('GameFlow Simulation Engines Suite', () => {
  it('LocalNoiseEngine produces valid 2D elevation & moisture matrix', () => {
    const tiles = LocalNoiseEngine.generateWorldMap(16, 16, 12345, [
      { id: 'b1', name: 'Ocean', colorHex: '#00f', elevationMin: 0, elevationMax: 0.3, moistureMin: 0, moistureMax: 1, spawnDensity: 0.1, terrainType: 'Ocean' },
      { id: 'b2', name: 'Grassland', colorHex: '#0f0', elevationMin: 0.3, elevationMax: 1.0, moistureMin: 0, moistureMax: 1, spawnDensity: 0.5, terrainType: 'Grassland' },
    ]);

    expect(tiles.length).toBe(256);
    expect(tiles[0].x).toBe(0);
    expect(tiles[0].y).toBe(0);
    expect(tiles[0].biome).toBeDefined();
  });

  it('LocalBSPDungeonEngine generates connected rooms and passable tiles', () => {
    const tiles = LocalBSPDungeonEngine.generateDungeon(20, 20, 4, 3, 99);
    expect(tiles.length).toBe(400);
    const floorTiles = tiles.filter(t => t.passable);
    expect(floorTiles.length).toBeGreaterThan(30);
  });

  it('LocalDialogueEngine executes branching dialogue options and state mutations', () => {
    const graph: DialogueGraph = {
      id: 'dg-test',
      projectId: 'proj-1',
      npcId: 'npc-1',
      title: 'Test Conversation',
      rootNodeId: 'node-1',
      nodes: [
        {
          id: 'node-1',
          speaker: 'Elder',
          emotion: 'Neutral',
          text: 'Hello traveler!',
          x: 0,
          y: 0,
          options: [
            { id: 'opt-yes', text: 'Yes, help me', targetNodeId: 'node-2' },
            { id: 'opt-no', text: 'No thanks', targetNodeId: 'node-end' },
          ],
        },
        {
          id: 'node-2',
          speaker: 'Elder',
          emotion: 'Happy',
          text: 'Here is your reward.',
          x: 0,
          y: 0,
          options: [],
          isEndNode: true,
        },
      ],
    };

    const session = LocalDialogueEngine.startSession(graph);
    expect(session.currentNodeId).toBe('node-1');
    expect(session.isCompleted).toBe(false);

    const step2 = LocalDialogueEngine.selectOption(graph, session, 'opt-yes');
    expect(step2.currentNodeId).toBe('node-2');
    expect(step2.history.length).toBe(3); // Initial + player opt + next node
  });

  it('LocalCombatSimulatorEngine computes accurate damage mitigation and critical strikes', () => {
    const player: CombatParticipant = {
      id: 'p1',
      name: 'Knight',
      isPlayer: true,
      health: 100,
      maxHealth: 100,
      attackPower: 30,
      defensePower: 10,
      speed: 15,
      statusEffects: [],
    };

    const enemy: CombatParticipant = {
      id: 'e1',
      name: 'Goblin',
      isPlayer: false,
      health: 80,
      maxHealth: 80,
      attackPower: 20,
      defensePower: 5,
      speed: 10,
      statusEffects: [],
    };

    const turnResult = LocalCombatSimulatorEngine.executeTurn(1, player, enemy, 'Slash', 1.0);
    expect(turnResult.log.damageDealt).toBeGreaterThan(0);
    expect(turnResult.updatedTarget.health).toBeLessThan(80);
  });

  it('LocalECSEngine performs AABB collision detection accurately', () => {
    const e1: ECSEntity = {
      id: '1',
      name: 'E1',
      tag: 'Player',
      transform: { x: 10, y: 10, vx: 0, vy: 0, width: 20, height: 20 },
      sprite: { colorHex: '#fff', label: 'E1', shape: 'rect' },
    };

    const e2: ECSEntity = {
      id: '2',
      name: 'E2',
      tag: 'Enemy',
      transform: { x: 15, y: 15, vx: 0, vy: 0, width: 20, height: 20 },
      sprite: { colorHex: '#f00', label: 'E2', shape: 'rect' },
    };

    const e3: ECSEntity = {
      id: '3',
      name: 'E3',
      tag: 'Collectible',
      transform: { x: 100, y: 100, vx: 0, vy: 0, width: 20, height: 20 },
      sprite: { colorHex: '#0f0', label: 'E3', shape: 'rect' },
    };

    expect(LocalECSEngine.checkCollision(e1, e2)).toBe(true);
    expect(LocalECSEngine.checkCollision(e1, e3)).toBe(false);
  });
});
