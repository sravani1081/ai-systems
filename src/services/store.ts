// Central State Management & Persistence Store for GameFlow
import {
  GameProject, Scene, WorldMap, GameLevel, GameCharacter, NPC, NPCBehaviorTree,
  DialogueGraph, GameQuest, GameItem, MarketItem, GameAsset, TestCase, BugReport,
  PerformanceSnapshot, BuildPipelineJob, GameRelease, TeamMember, StudioTask,
  GameDesignDocument, BiomeConfig
} from '../types';
import { LocalNoiseEngine } from '../simulation/noiseEngine';
import { LocalBSPDungeonEngine } from '../simulation/bspDungeonEngine';

const STORE_KEY = 'gameflow_studio_state_v1';

export class AppStore {
  private static instance: AppStore;
  private listeners: Set<() => void> = new Set();

  public activeProjectId = 'proj-eldoria';

  // Domain Collections
  public projects: GameProject[] = [];
  public scenes: Scene[] = [];
  public worldMaps: WorldMap[] = [];
  public levels: GameLevel[] = [];
  public characters: GameCharacter[] = [];
  public npcs: NPC[] = [];
  public behaviorTrees: NPCBehaviorTree[] = [];
  public dialogueGraphs: DialogueGraph[] = [];
  public quests: GameQuest[] = [];
  public items: GameItem[] = [];
  public marketItems: MarketItem[] = [];
  public assets: GameAsset[] = [];
  public testCases: TestCase[] = [];
  public bugs: BugReport[] = [];
  public builds: BuildPipelineJob[] = [];
  public releases: GameRelease[] = [];
  public teamMembers: TeamMember[] = [];
  public tasks: StudioTask[] = [];
  public gdds: GameDesignDocument[] = [];

  // Legacy Collections
  public models: any[] = [];
  public datasets: any[] = [];
  public agents: any[] = [];
  public endpoints: any[] = [];
  public documents: any[] = [];
  public prompts: any[] = [];
  public safetyEvents: any[] = [];
  public featureFlags: any[] = [];
  public experiments: any[] = [];
  public guardrails: any[] = [];
  public pipelines: any[] = [];
  public alertRules: any[] = [];

  public getSystemHealth() {
    return {
      score: 98,
      status: 'Healthy',
      activeWorkers: 4,
      uptimePercentage: 99.98,
      activeModels: 8,
      activeAgents: 6,
      avgLatencyMs: 24,
      throughputRps: 1450,
      simulatedCostUsd: 14.85,
    };
  }

  private constructor() {
    this.seedInitialData();
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(STORE_KEY);
        if (raw) {
          this.loadFromStorage();
        }
      } catch (e) {
        // storage disabled or unavailable
      }
    }
  }

  public static getInstance(): AppStore {
    if (!AppStore.instance) {
      AppStore.instance = new AppStore();
    }
    return AppStore.instance;
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.saveToStorage();
    this.listeners.forEach(fn => fn());
  }

  public getActiveProject(): GameProject {
    return this.projects.find(p => p.id === this.activeProjectId) || this.projects[0];
  }

  public setActiveProject(id: string) {
    this.activeProjectId = id;
    this.notify();
  }

  public loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.projects && parsed.projects.length > 0) this.projects = parsed.projects;
        if (parsed.scenes) this.scenes = parsed.scenes;
        if (parsed.worldMaps) this.worldMaps = parsed.worldMaps;
        if (parsed.levels) this.levels = parsed.levels;
        if (parsed.characters) this.characters = parsed.characters;
        if (parsed.npcs) this.npcs = parsed.npcs;
        if (parsed.behaviorTrees) this.behaviorTrees = parsed.behaviorTrees;
        if (parsed.dialogueGraphs) this.dialogueGraphs = parsed.dialogueGraphs;
        if (parsed.quests) this.quests = parsed.quests;
        if (parsed.items) this.items = parsed.items;
        if (parsed.marketItems) this.marketItems = parsed.marketItems;
        if (parsed.assets) this.assets = parsed.assets;
        if (parsed.testCases) this.testCases = parsed.testCases;
        if (parsed.bugs) this.bugs = parsed.bugs;
        if (parsed.builds) this.builds = parsed.builds;
        if (parsed.releases) this.releases = parsed.releases;
        if (parsed.teamMembers) this.teamMembers = parsed.teamMembers;
        if (parsed.tasks) this.tasks = parsed.tasks;
        if (parsed.gdds) this.gdds = parsed.gdds;
        if (parsed.activeProjectId) this.activeProjectId = parsed.activeProjectId;
        return;
      }
    } catch (e) {
      console.warn('Could not load storage, using seed data', e);
    }
  }

  public saveToStorage() {
    if (typeof window === 'undefined') return;
    try {
      const payload = {
        activeProjectId: this.activeProjectId,
        projects: this.projects,
        scenes: this.scenes,
        worldMaps: this.worldMaps,
        levels: this.levels,
        characters: this.characters,
        npcs: this.npcs,
        behaviorTrees: this.behaviorTrees,
        dialogueGraphs: this.dialogueGraphs,
        quests: this.quests,
        items: this.items,
        marketItems: this.marketItems,
        assets: this.assets,
        testCases: this.testCases,
        bugs: this.bugs,
        builds: this.builds,
        releases: this.releases,
        teamMembers: this.teamMembers,
        tasks: this.tasks,
        gdds: this.gdds,
      };
      localStorage.setItem(STORE_KEY, JSON.stringify(payload));
    } catch (e) {
      // Storage quota or disabled
    }
  }

  public resetSeedData() {
    this.seedInitialData();
    this.notify();
  }

  private seedInitialData() {
    // 1. Projects
    this.projects = [
      {
        id: 'proj-eldoria',
        name: 'Eldoria: Astral Shard',
        tagline: 'An open-world action RPG in a shattered celestial realm.',
        description: 'Explore the ancestral ruins of Eldoria, discover ancient magic, and unite the splintered guilds against the Shadowclaw Behemoth.',
        genre: 'RPG',
        platform: 'PC',
        visualStyle: 'Stylized 3D',
        version: 'v0.8.4-alpha',
        status: 'Alpha',
        createdAt: '2026-08-01T10:00:00Z',
        updatedAt: '2026-08-28T21:00:00Z',
        scenesCount: 4,
        assetsCount: 38,
        npcsCount: 6,
        questsCount: 5,
        bugsCount: 3,
        buildHealthScore: 94,
        activePlaytestsCount: 12,
        author: 'Aveline Vance',
      },
      {
        id: 'proj-neon-grid',
        name: 'Neon Grid: Cyber Breach',
        tagline: 'Fast-paced top-down cyberpunk tactical shooter.',
        description: 'Infiltrate megacorp databanks, deploy automated defense turrets, and hack neural cybergrids under neon rain.',
        genre: 'Shooter',
        platform: 'Cross-Platform',
        visualStyle: 'Pixel Art',
        version: 'v0.4.1-prototype',
        status: 'Prototype',
        createdAt: '2026-08-12T14:30:00Z',
        updatedAt: '2026-08-27T18:15:00Z',
        scenesCount: 3,
        assetsCount: 24,
        npcsCount: 4,
        questsCount: 3,
        bugsCount: 2,
        buildHealthScore: 88,
        activePlaytestsCount: 6,
        author: 'Dax Kurosawa',
      },
      {
        id: 'proj-pixel-realm',
        name: 'Pixel Realm: Echoes',
        tagline: 'Charming 2D precision platformer with time-bending puzzles.',
        description: 'Journey through the Forest of Echoes using spectral echoes to solve temporal environmental platforming puzzles.',
        genre: 'Platformer',
        platform: 'Web',
        visualStyle: 'Hand Drawn 2D',
        version: 'v1.0.0-rc',
        status: 'Beta',
        createdAt: '2026-07-20T09:00:00Z',
        updatedAt: '2026-08-28T19:40:00Z',
        scenesCount: 2,
        assetsCount: 19,
        npcsCount: 3,
        questsCount: 2,
        bugsCount: 1,
        buildHealthScore: 98,
        activePlaytestsCount: 18,
        author: 'Elowen Reed',
      },
    ];

    // 2. Scenes
    this.scenes = [
      {
        id: 'scene-eldoria-overworld',
        projectId: 'proj-eldoria',
        name: 'Sunken Valley Overworld',
        isMainScene: true,
        environmentType: 'Overworld',
        ambientColor: '#1a233a',
        gravity: -9.81,
        createdAt: '2026-08-01',
        updatedAt: '2026-08-28',
        objects: [
          {
            id: 'obj-player',
            sceneId: 'scene-eldoria-overworld',
            name: 'Hero_Paladin',
            type: 'Player',
            layer: 'Default',
            visible: true,
            locked: false,
            transform: { x: 120, y: 180, rotation: 0, scaleX: 1, scaleY: 1 },
            colorHex: '#3b82f6',
            icon: 'User',
            components: ['Transform', 'Sprite', 'Physics', 'Health', 'Inventory'],
            properties: { speed: 5, health: 100 },
          },
          {
            id: 'obj-elder',
            sceneId: 'scene-eldoria-overworld',
            name: 'Elder_Theron',
            type: 'NPC',
            layer: 'Characters',
            visible: true,
            locked: false,
            transform: { x: 240, y: 180, rotation: 0, scaleX: 1, scaleY: 1 },
            colorHex: '#10b981',
            icon: 'MessageSquare',
            components: ['Transform', 'Sprite', 'Dialogue', 'AI'],
            properties: { dialogueId: 'dia-theron-01' },
          },
          {
            id: 'obj-chest',
            sceneId: 'scene-eldoria-overworld',
            name: 'Ancient_Loot_Chest',
            type: 'Prop',
            layer: 'Environment',
            visible: true,
            locked: false,
            transform: { x: 380, y: 140, rotation: 0, scaleX: 1, scaleY: 1 },
            colorHex: '#f59e0b',
            icon: 'Box',
            components: ['Transform', 'Sprite', 'Interactable'],
            properties: { lootTableId: 'loot-rare' },
          },
        ],
      },
    ];

    // 3. Biomes & Procedural World Maps
    const biomes: BiomeConfig[] = [
      { id: 'b-ocean', name: 'Ocean', colorHex: '#1e3a8a', elevationMin: 0, elevationMax: 0.25, moistureMin: 0, moistureMax: 1, spawnDensity: 0.1, terrainType: 'Ocean' },
      { id: 'b-grass', name: 'Grassland', colorHex: '#15803d', elevationMin: 0.25, elevationMax: 0.6, moistureMin: 0.3, moistureMax: 0.7, spawnDensity: 0.6, terrainType: 'Grassland' },
      { id: 'b-forest', name: 'Forest', colorHex: '#065f46', elevationMin: 0.25, elevationMax: 0.65, moistureMin: 0.65, moistureMax: 1, spawnDensity: 0.8, terrainType: 'Forest' },
      { id: 'b-desert', name: 'Desert', colorHex: '#b45309', elevationMin: 0.25, elevationMax: 0.65, moistureMin: 0, moistureMax: 0.3, spawnDensity: 0.3, terrainType: 'Desert' },
      { id: 'b-mount', name: 'Mountains', colorHex: '#475569', elevationMin: 0.75, elevationMax: 1.0, moistureMin: 0, moistureMax: 1, spawnDensity: 0.2, terrainType: 'Mountains' },
    ];

    this.worldMaps = [
      {
        id: 'world-eldoria',
        projectId: 'proj-eldoria',
        name: 'Continent of Astral Eldoria',
        seed: 42918,
        width: 32,
        height: 24,
        scale: 0.08,
        octaves: 4,
        persistence: 0.5,
        biomes,
        tiles: LocalNoiseEngine.generateWorldMap(32, 24, 42918, biomes),
        createdAt: '2026-08-01',
      },
    ];

    // 4. Levels
    this.levels = [
      {
        id: 'lvl-crypt',
        projectId: 'proj-eldoria',
        name: 'Crypt of Forgotten Echoes',
        gridWidth: 32,
        gridHeight: 20,
        tileSize: 24,
        tiles: LocalBSPDungeonEngine.generateDungeon(32, 20, 5, 3, 77),
        spawnPoint: { x: 4, y: 4 },
        checkpointCount: 2,
        collectiblesCount: 5,
      },
    ];

    // 5. Characters & NPCs
    this.characters = [
      {
        id: 'char-hero',
        projectId: 'proj-eldoria',
        name: 'Valeria Sunseeker',
        characterClass: 'Paladin',
        faction: 'Order of the Sun',
        stats: {
          health: 480,
          maxHealth: 480,
          mana: 220,
          maxMana: 220,
          strength: 48,
          defense: 38,
          speed: 16,
          critChancePct: 18,
          level: 14,
          experience: 12450,
        },
        equippedItems: [{ slot: 'MainHand', itemId: 'item-20001' }, { slot: 'Chest', itemId: 'item-20002' }],
        skills: ['skill-solar-slash', 'skill-radiant-aegis'],
        avatarColor: '#f59e0b',
      },
    ];

    this.npcs = [
      {
        id: 'npc-theron',
        projectId: 'proj-eldoria',
        name: 'Theron Stormwind',
        role: 'Quest Giver',
        faction: 'Silver Enclave',
        personalityTrait: 'Stoic & Loyal',
        motivation: 'Restore ancestral balance to the Sunken Valley.',
        dialogueStyle: 'Formal and measured arch-scholar dialect.',
        defaultLocation: 'Valley Outpost',
        schedule: [
          { time: '07:00 - 12:00', activity: 'Reading ancient scrolls', location: 'Archive Library' },
          { time: '12:00 - 18:00', activity: 'Briefing scouts & adventurers', location: 'Central Outpost' },
          { time: '18:00 - 22:00', activity: 'Evening council meeting', location: 'High Hall' },
        ],
      },
      {
        id: 'npc-bram',
        projectId: 'proj-eldoria',
        name: 'Bram Ironwood',
        role: 'Merchant',
        faction: 'Iron Guild',
        personalityTrait: 'Pragmatic & Wealthy',
        motivation: 'Trade celestial ores and forged arms.',
        dialogueStyle: 'Hearty dwarven blacksmith tones.',
        defaultLocation: 'Forge District',
        schedule: [
          { time: '06:00 - 19:00', activity: 'Smelting ore and arms trade', location: 'Blacksmith Forge' },
          { time: '19:00 - 23:00', activity: 'Rest & ale', location: 'Boar Tavern' },
        ],
      },
    ];

    // 6. Behavior Trees
    this.behaviorTrees = [
      {
        id: 'bt-guard-patrol',
        projectId: 'proj-eldoria',
        name: 'Outpost Guard AI Tree',
        rootNodeId: 'node-root-sel',
        nodes: [
          {
            id: 'node-root-sel',
            name: 'Root Combat/Routine Selector',
            type: 'Selector',
            x: 240,
            y: 30,
            childrenIds: ['node-combat-seq', 'node-patrol-seq'],
          },
          {
            id: 'node-combat-seq',
            name: 'Combat Subtree',
            type: 'Sequence',
            x: 120,
            y: 110,
            childrenIds: ['node-enemy-cond', 'node-attack-act'],
          },
          {
            id: 'node-enemy-cond',
            name: 'Enemy In Sight?',
            type: 'Condition',
            conditionExpression: 'enemyInSight',
            x: 50,
            y: 200,
            childrenIds: [],
          },
          {
            id: 'node-attack-act',
            name: 'Engage & Attack',
            type: 'Action',
            actionType: 'Attack',
            x: 180,
            y: 200,
            childrenIds: [],
          },
          {
            id: 'node-patrol-seq',
            name: 'Routine Patrol',
            type: 'Sequence',
            x: 360,
            y: 110,
            childrenIds: ['node-patrol-act'],
          },
          {
            id: 'node-patrol-act',
            name: 'Wander & Patrol Outpost',
            type: 'Action',
            actionType: 'Patrol',
            x: 360,
            y: 200,
            childrenIds: [],
          },
        ],
      },
    ];

    // 7. Dialogue Graphs
    this.dialogueGraphs = [
      {
        id: 'dia-theron-01',
        projectId: 'proj-eldoria',
        npcId: 'npc-theron',
        title: 'Theron: The Astral Anomaly',
        rootNodeId: 'dia-1',
        nodes: [
          {
            id: 'dia-1',
            speaker: 'Theron Stormwind',
            emotion: 'Neutral',
            text: 'Greetings, Paladin. The celestial seals on the southern crypt have ruptured. Will you investigate the disturbance?',
            x: 180,
            y: 40,
            options: [
              { id: 'opt-accept', text: 'I will cleanse the crypt immediately.', targetNodeId: 'dia-accept' },
              { id: 'opt-lore', text: 'What broke the seals?', targetNodeId: 'dia-lore' },
              { id: 'opt-leave', text: 'I need more preparation first.', targetNodeId: 'dia-leave' },
            ],
          },
          {
            id: 'dia-accept',
            speaker: 'Theron Stormwind',
            emotion: 'Happy',
            text: 'May the sun light your blade. Take this warding talisman — it will shield you against shadow corruption.',
            x: 60,
            y: 180,
            options: [],
            isEndNode: true,
          },
          {
            id: 'dia-lore',
            speaker: 'Theron Stormwind',
            emotion: 'Suspicious',
            text: 'We suspect the Shadowclaw cultists unearthed an astral nexus stone deep in the catacombs.',
            x: 240,
            y: 180,
            options: [
              { id: 'opt-lore-back', text: 'I understand. I will take on the mission.', targetNodeId: 'dia-accept' },
            ],
          },
          {
            id: 'dia-leave',
            speaker: 'Theron Stormwind',
            emotion: 'Neutral',
            text: 'Do not tarry long. Darkness gathers quickly in the valley.',
            x: 420,
            y: 180,
            options: [],
            isEndNode: true,
          },
        ],
      },
    ];

    // 8. Quests
    this.quests = [
      {
        id: 'quest-shattered-seal',
        projectId: 'proj-eldoria',
        title: 'The Ruptured Astral Seal',
        description: 'Investigate the southern catacombs, defeat corrupted Shadowstalkers, and retrieve the Astral Nexus Shard.',
        questType: 'Main',
        giverNpcId: 'npc-theron',
        difficulty: 'Hard',
        objectives: [
          { id: 'q-obj-1', description: 'Enter the Crypt of Forgotten Echoes', type: 'Explore', targetCount: 1, currentCount: 1, isCompleted: true },
          { id: 'q-obj-2', description: 'Defeat Corrupted Crypt Wights', type: 'Kill', targetCount: 6, currentCount: 4, isCompleted: false },
          { id: 'q-obj-3', description: 'Recover the Astral Shard', type: 'Fetch', targetCount: 1, currentCount: 0, isCompleted: false },
        ],
        rewardXp: 1850,
        rewardGold: 450,
        rewardItems: ['Celestial Sigil Ring', 'Greater Healing Potion x3'],
        status: 'In Progress',
        prerequisiteQuestIds: [],
      },
    ];

    // 9. Items
    this.items = [
      {
        id: 'item-sol-blade',
        projectId: 'proj-eldoria',
        name: 'Solaris Greatsword',
        category: 'Weapon',
        rarity: 'Epic',
        description: 'A radiant blade forged in celestial fire, channeling solar energy with each heavy swing.',
        valueGold: 620,
        weightKg: 4.8,
        statsBonus: { damage: 54, critPct: 12 },
        icon: 'Sword',
        stackable: false,
        maxStack: 1,
      },
      {
        id: 'item-aegis-plate',
        projectId: 'proj-eldoria',
        name: 'Aegis of the Dawn',
        category: 'Armor',
        rarity: 'Rare',
        description: 'Reinforced auric chestplate offering high defense against blunt force and dark sorcery.',
        valueGold: 440,
        weightKg: 9.2,
        statsBonus: { defense: 42, healthRestore: 5 },
        icon: 'Shield',
        stackable: false,
        maxStack: 1,
      },
      {
        id: 'item-elixir-life',
        projectId: 'proj-eldoria',
        name: 'Celestial Vitality Elixir',
        category: 'Consumable',
        rarity: 'Uncommon',
        description: 'Restores 250 HP and removes poison status effects over 5 seconds.',
        valueGold: 85,
        weightKg: 0.3,
        statsBonus: { healthRestore: 250 },
        icon: 'FlaskConical',
        stackable: true,
        maxStack: 20,
      },
    ];

    // 10. Market Items
    this.marketItems = [
      { itemId: 'item-sol-blade', name: 'Solaris Greatsword', basePrice: 620, currentPrice: 650, supplyCount: 8, demandIndex: 1.4, priceTrend: 'Rising' },
      { itemId: 'item-aegis-plate', name: 'Aegis of the Dawn', basePrice: 440, currentPrice: 425, supplyCount: 22, demandIndex: 0.9, priceTrend: 'Falling' },
      { itemId: 'item-elixir-life', name: 'Celestial Vitality Elixir', basePrice: 85, currentPrice: 92, supplyCount: 45, demandIndex: 1.6, priceTrend: 'Rising' },
    ];

    // 11. Assets
    this.assets = [
      { id: 'asset-hero-sprite', projectId: 'proj-eldoria', name: 'paladin_sheet_32x32.png', category: '2D Sprite', fileFormat: 'PNG', fileSizeBytes: 148500, tags: ['character', 'player', 'paladin'], version: 'v1.2', usageCount: 4, createdAt: '2026-08-05' },
      { id: 'asset-dungeon-tiles', projectId: 'proj-eldoria', name: 'crypt_tileset_16x16.png', category: 'Texture', fileFormat: 'PNG', fileSizeBytes: 294000, tags: ['tileset', 'dungeon', 'stone'], version: 'v2.0', usageCount: 12, createdAt: '2026-08-08' },
      { id: 'asset-slash-sfx', projectId: 'proj-eldoria', name: 'sword_swing_heavy.wav', category: 'Audio', fileFormat: 'WAV', fileSizeBytes: 84200, tags: ['sfx', 'combat', 'melee'], version: 'v1.0', usageCount: 7, createdAt: '2026-08-11' },
      { id: 'asset-theme-bgm', projectId: 'proj-eldoria', name: 'eldoria_overworld_theme.ogg', category: 'Audio', fileFormat: 'OGG', fileSizeBytes: 1450000, tags: ['bgm', 'orchestral', 'overworld'], version: 'v1.1', usageCount: 2, createdAt: '2026-08-14' },
    ];

    // 12. QA & Bug Reports
    this.testCases = [
      { id: 'tc-01', projectId: 'proj-eldoria', category: 'Gameplay', title: 'Player movement bounds collision', description: 'Ensure player does not clip outside dungeon walls during dashing.', expectedResult: 'Player stops cleanly at tile edge.', actualResult: 'Passes without jitter.', status: 'PASSED', executionDurationMs: 14 },
      { id: 'tc-02', projectId: 'proj-eldoria', category: 'Combat', title: 'Critical strike bonus multiplier', description: 'Confirm critical hits apply 1.8x damage correctly.', expectedResult: 'Damage scaled accurately.', actualResult: 'Validated on 50 simulated attacks.', status: 'PASSED', executionDurationMs: 22 },
      { id: 'tc-03', projectId: 'proj-eldoria', category: 'AI Behavior', title: 'Dialogue tree end node triggers', description: 'Check end nodes release player camera focus lock.', expectedResult: 'Camera restores free roam mode.', actualResult: 'Completed.', status: 'PASSED', executionDurationMs: 9 },
    ];

    this.bugs = [
      { id: 'bug-101', projectId: 'proj-eldoria', title: 'Shadowclaw hit box slightly offset on diagonal attacks', description: 'When attacking at 45 degrees, the sword sweep hits 2 frames late.', severity: 'MEDIUM', status: 'In Progress', assignee: 'Dax Kurosawa', sceneName: 'Crypt of Echoes', reproductionSteps: ['Equip Solaris Greatsword', 'Face northeast', 'Execute basic attack'], createdAt: '2026-08-25', updatedAt: '2026-08-28' },
      { id: 'bug-102', projectId: 'proj-eldoria', title: 'Tavern ambient loop crackle on scene transition', description: 'Audio buffer occasionally pops during scene load.', severity: 'LOW', status: 'Open', assignee: 'Elowen Reed', sceneName: 'Valley Outpost', reproductionSteps: ['Enter tavern from valley', 'Listen to background audio'], createdAt: '2026-08-26', updatedAt: '2026-08-27' },
    ];

    // 13. Builds & Releases
    this.builds = [
      { id: 'build-2026-084', projectId: 'proj-eldoria', targetPlatform: 'PC', version: 'v0.8.4-alpha', status: 'Success', progressPct: 100, currentStep: 'Package Complete', durationSeconds: 42, logs: ['[Validate] Checking scene references: OK', '[Compile] Compiling shaders and logic: OK', '[Bundle] Packing 38 assets into pak01: OK', '[Build] Output generated: eldoria_v0.8.4_pc.zip (38.4 MB)'], artifactSizeBytes: 40265318, startedAt: '2026-08-28T14:00:00Z', completedAt: '2026-08-28T14:00:42Z' },
    ];

    this.releases = [
      { id: 'rel-084', projectId: 'proj-eldoria', version: 'v0.8.4-alpha', releaseTag: 'alpha-release-084', status: 'Testing', changelogNotes: ['Added Sunken Valley Overworld scene', 'Integrated Theron dialogue tree', 'New Solaris Greatsword weapon model', 'Improved BSP dungeon generation corridor connectivity'], platformsSupported: ['PC', 'Web'], downloadCount: 142 },
    ];

    // 14. Team & Tasks
    this.teamMembers = [
      { id: 'team-1', name: 'Aveline Vance', email: 'aveline@gameflow.internal', role: 'Producer', assignedTasksCount: 4, avatarInitials: 'AV', onlineStatus: true },
      { id: 'team-2', name: 'Dax Kurosawa', email: 'dax@gameflow.internal', role: 'Gameplay Programmer', assignedTasksCount: 6, avatarInitials: 'DK', onlineStatus: true },
      { id: 'team-3', name: 'Elowen Reed', email: 'elowen@gameflow.internal', role: 'Technical Artist', assignedTasksCount: 5, avatarInitials: 'ER', onlineStatus: false },
      { id: 'team-4', name: 'Corvus Thorne', email: 'corvus@gameflow.internal', role: 'AI Engineer', assignedTasksCount: 3, avatarInitials: 'CT', onlineStatus: true },
    ];

    this.tasks = [
      { id: 'task-1', projectId: 'proj-eldoria', title: 'Tune Shadowclaw attack collision boxes', status: 'In Progress', priority: 'HIGH', assigneeId: 'team-2', dueDate: '2026-08-30' },
      { id: 'task-2', projectId: 'proj-eldoria', title: 'Author chapter 2 quest dialogue chains', status: 'Review', priority: 'MEDIUM', assigneeId: 'team-1', dueDate: '2026-09-02' },
      { id: 'task-3', projectId: 'proj-eldoria', title: 'Generate high-res procedural biome normal maps', status: 'Todo', priority: 'LOW', assigneeId: 'team-3', dueDate: '2026-09-05' },
    ];

    // 15. Game Design Document (GDD)
    this.gdds = [
      {
        id: 'gdd-eldoria',
        projectId: 'proj-eldoria',
        title: 'Eldoria: Astral Shard — Game Design Document',
        executiveSummary: 'Eldoria is a stylized third-person/top-down action RPG combining fluid tactical melee combat, elemental spellcraft, and dynamic procedural world exploration.',
        targetAudience: 'Core RPG and adventure gamers who enjoy rich lore, rewarding character progression, and tight combat mechanics.',
        coreGameplayLoop: 'Explore Overworld -> Descend into Dungeons -> Defeat Hostile Encounters -> Recover Astral Shards & Loot -> Upgrade Skills & Gear at Guild Outpost.',
        narrativeOutline: 'A celestial cataclysm shattered the Astral Nexus into glowing shards across Eldoria. As ancient guardians awaken in corruption, the player must unite the fragmented factions and rebuild the cosmic seal.',
        monetizationModel: 'Single premium purchase with expansive free seasonal content updates and modding support.',
        technicalRequirements: ['Target 60 FPS on mid-range hardware', 'Deterministic local procedural generation', 'Cross-platform state persistence'],
        artDirectionNotes: 'Stylized vibrant fantasy with dark celestial neon highlights, rich particle lighting, and atmospheric volumetric fog.',
        audioDirectives: 'Orchestral fantasy themes layered with ethereal synth pads and tactile physical sound design for weapon impacts.',
        updatedAt: '2026-08-28',
      },
    ];
  }

  // Mutation Helper Methods
  public addProject(p: GameProject) { this.projects.unshift(p); this.activeProjectId = p.id; this.notify(); }
  public addScene(s: Scene) { this.scenes.push(s); this.notify(); }
  public addNPC(n: NPC) { this.npcs.push(n); this.notify(); }
  public addQuest(q: GameQuest) { this.quests.push(q); this.notify(); }
  public addItem(i: GameItem) { this.items.push(i); this.notify(); }
  public addBug(b: BugReport) { this.bugs.unshift(b); this.notify(); }
  public updateBugStatus(id: string, status: BugReport['status']) {
    const bug = this.bugs.find(b => b.id === id);
    if (bug) { bug.status = status; bug.updatedAt = new Date().toISOString().split('T')[0]; this.notify(); }
  }
  public addBuildJob(b: BuildPipelineJob) { this.builds.unshift(b); this.notify(); }
}
