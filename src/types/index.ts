// --- Legacy Backwards Compatibility Types ---
export type ModelType = string;
export type ModelFramework = string;

export interface AlertRule {
  [key: string]: any;
}

export interface AIModel {
  [key: string]: any;
}

export interface Dataset {
  [key: string]: any;
}

export interface DeploymentEndpoint {
  [key: string]: any;
}

export interface ExperimentRun {
  [key: string]: any;
}

export interface FeatureFlag {
  [key: string]: any;
}

export interface GuardrailRule {
  [key: string]: any;
}

export interface KnowledgeDocument {
  [key: string]: any;
}

export interface InferenceResult {
  [key: string]: any;
}

export interface Agent {
  [key: string]: any;
}

export interface AgentExecutionStep {
  [key: string]: any;
}

export interface AgentTool {
  [key: string]: any;
}

export interface CostRecord {
  [key: string]: any;
}

export interface SafetyEvent {
  [key: string]: any;
}

export interface DocumentChunk {
  id: string;
  documentId?: string;
  text?: string;
  content: string;
  embedding?: number[];
  vector: number[];
  chunkIndex?: number;
  tokensCount?: number;
  [key: string]: any;
}

export interface RAGSearchResult {
  chunk: DocumentChunk;
  score?: number;
  similarityScore: number;
  documentTitle: string;
  snippet?: any;
  [key: string]: any;
}

export interface RAGPipelineRun {
  query: string;
  results?: RAGSearchResult[];
  retrievedChunks: RAGSearchResult[];
  answer?: string;
  generatedResponse?: string;
  assembledPrompt?: string;
  latencyMs: number;
  [key: string]: any;
}

export interface LogEntry {
  [key: string]: any;
}

export interface TraceSpan {
  [key: string]: any;
}

export interface AITrace {
  [key: string]: any;
}

export interface Hyperparameters {
  [key: string]: any;
}

export interface TrainingEpoch {
  epoch: number;
  loss: number;
  valLoss?: number;
  accuracy?: number;
  valAccuracy: number;
  durationMs?: number;
  [key: string]: any;
}

export interface TrainingSimJob {
  [key: string]: any;
}

export interface PromptTemplate {
  [key: string]: any;
}

// GameFlow — Core Domain Data Models & Interfaces
export type GameGenre = 'RPG' | 'Platformer' | 'Strategy' | 'Shooter' | 'Adventure' | 'Simulation' | 'Puzzle' | 'Horror' | 'Racing' | 'Survival';
export type GamePlatform = 'PC' | 'Console' | 'Mobile' | 'Web' | 'VR' | 'Cross-Platform';
export type VisualStyle = 'Pixel Art' | 'Low Poly 3D' | 'Hand Drawn 2D' | 'Stylized 3D' | 'Realistic 3D' | 'Voxel';
export type ItemRarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary';
export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type BugStatus = 'Open' | 'Investigating' | 'In Progress' | 'Fixed' | 'Verified' | 'Closed';
export type BuildStatus = 'Queued' | 'Validating' | 'Compiling' | 'Packaging' | 'Success' | 'Failed';

// 1. Project Entity
export interface GameProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  genre: GameGenre;
  platform: GamePlatform;
  visualStyle: VisualStyle;
  version: string;
  status: 'Prototype' | 'Alpha' | 'Beta' | 'Production' | 'Archived';
  createdAt: string;
  updatedAt: string;
  scenesCount: number;
  assetsCount: number;
  npcsCount: number;
  questsCount: number;
  bugsCount: number;
  buildHealthScore: number;
  activePlaytestsCount: number;
  author: string;
}

// 2. Scene & Scene Object Entities
export interface SceneTransform {
  x: number;
  y: number;
  z?: number;
  rotation: number;
  scaleX: number;
  scaleY: number;
}

export interface SceneObject {
  id: string;
  sceneId: string;
  name: string;
  type: 'Player' | 'NPC' | 'Enemy' | 'Terrain' | 'Prop' | 'Light' | 'Trigger' | 'Camera' | 'AudioSource';
  layer: string;
  visible: boolean;
  locked: boolean;
  transform: SceneTransform;
  colorHex: string;
  icon: string;
  components: string[];
  properties: Record<string, any>;
}

export interface Scene {
  id: string;
  projectId: string;
  name: string;
  isMainScene: boolean;
  environmentType: 'Overworld' | 'Dungeon' | 'Town' | 'Interior' | 'Space' | 'Cybercity';
  ambientColor: string;
  gravity: number;
  objects: SceneObject[];
  createdAt: string;
  updatedAt: string;
}

// 3. Procedural World & Biome Entities
export interface BiomeConfig {
  id: string;
  name: string;
  colorHex: string;
  elevationMin: number;
  elevationMax: number;
  moistureMin: number;
  moistureMax: number;
  spawnDensity: number;
  terrainType: 'Grassland' | 'Desert' | 'Tundra' | 'Forest' | 'Mountains' | 'Ocean' | 'Swamp' | 'Volcanic';
}

export interface WorldMapTile {
  x: number;
  y: number;
  elevation: number;
  moisture: number;
  biome: string;
  hasStructure: boolean;
  structureName?: string;
  poiType?: 'Village' | 'Dungeon' | 'Ruins' | 'Shrine' | 'Camp';
}

export interface WorldMap {
  id: string;
  projectId: string;
  name: string;
  seed: number;
  width: number;
  height: number;
  scale: number;
  octaves: number;
  persistence: number;
  biomes: BiomeConfig[];
  tiles: WorldMapTile[];
  createdAt: string;
}

// 4. Level Tile & Designer Entities
export interface LevelTile {
  x: number;
  y: number;
  tileType: 'Empty' | 'Floor' | 'Wall' | 'Water' | 'Door' | 'Spawn' | 'Exit' | 'Hazard' | 'Chest';
  layer: number;
  passable: boolean;
  triggerId?: string;
}

export interface GameLevel {
  id: string;
  projectId: string;
  name: string;
  gridWidth: number;
  gridHeight: number;
  tileSize: number;
  tiles: LevelTile[];
  spawnPoint: { x: number; y: number };
  checkpointCount: number;
  collectiblesCount: number;
}

// 5. Character & NPC Entities
export interface CharacterStats {
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  strength: number;
  defense: number;
  speed: number;
  critChancePct: number;
  level: number;
  experience: number;
}

export interface GameCharacter {
  id: string;
  projectId: string;
  name: string;
  characterClass: 'Warrior' | 'Mage' | 'Rogue' | 'Paladin' | 'Ranger' | 'Necromancer' | 'CyberHacker';
  faction: string;
  stats: CharacterStats;
  equippedItems: { slot: string; itemId: string }[];
  skills: string[];
  avatarColor: string;
}

export interface NPC {
  id: string;
  projectId: string;
  name: string;
  role: 'Merchant' | 'Quest Giver' | 'Guard' | 'Villager' | 'Boss' | 'Companion' | 'Trainer';
  faction: string;
  personalityTrait: string;
  motivation: string;
  dialogueStyle: string;
  behaviorTreeId?: string;
  defaultLocation: string;
  schedule: { time: string; activity: string; location: string }[];
  dialogueTreeId?: string;
}

// 6. Visual Behavior Tree Entities
export type BehaviorNodeType = 'Selector' | 'Sequence' | 'Condition' | 'Action' | 'Inverter' | 'Repeater';

export interface BehaviorNode {
  id: string;
  name: string;
  type: BehaviorNodeType;
  actionType?: 'Idle' | 'Patrol' | 'Follow' | 'Flee' | 'Attack' | 'Trade' | 'Talk' | 'Investigate' | 'Sleep' | 'Wander';
  conditionExpression?: string;
  x: number;
  y: number;
  childrenIds: string[];
  status?: 'IDLE' | 'RUNNING' | 'SUCCESS' | 'FAILURE';
}

export interface NPCBehaviorTree {
  id: string;
  projectId: string;
  name: string;
  rootNodeId: string;
  nodes: BehaviorNode[];
}

// 7. Dialogue Tree Entities
export interface DialogueOption {
  id: string;
  text: string;
  targetNodeId: string;
  conditionRequiredFlag?: string;
  mutationSetFlag?: string;
}

export interface DialogueNode {
  id: string;
  speaker: string;
  emotion: 'Neutral' | 'Happy' | 'Angry' | 'Sad' | 'Surprised' | 'Suspicious' | 'Threatening';
  text: string;
  x: number;
  y: number;
  options: DialogueOption[];
  isEndNode?: boolean;
}

export interface DialogueGraph {
  id: string;
  projectId: string;
  npcId?: string;
  title: string;
  rootNodeId: string;
  nodes: DialogueNode[];
}

// 8. Quest System Entities
export interface QuestObjective {
  id: string;
  description: string;
  type: 'Kill' | 'Fetch' | 'Talk' | 'Explore' | 'Escort' | 'Puzzle';
  targetCount: number;
  currentCount: number;
  isCompleted: boolean;
}

export interface GameQuest {
  id: string;
  projectId: string;
  title: string;
  description: string;
  questType: 'Main' | 'Side' | 'Faction' | 'Daily' | 'Bounty';
  giverNpcId: string;
  difficulty: 'Easy' | 'Normal' | 'Hard' | 'Nightmare';
  objectives: QuestObjective[];
  rewardXp: number;
  rewardGold: number;
  rewardItems: string[];
  status: 'Not Started' | 'In Progress' | 'Completed' | 'Failed';
  prerequisiteQuestIds: string[];
}

// 9. Items & Inventory Entities
export interface GameItem {
  id: string;
  projectId: string;
  name: string;
  category: 'Weapon' | 'Armor' | 'Consumable' | 'Material' | 'QuestItem' | 'Accessory';
  rarity: ItemRarity;
  description: string;
  valueGold: number;
  weightKg: number;
  statsBonus: {
    damage?: number;
    defense?: number;
    healthRestore?: number;
    speed?: number;
    critPct?: number;
  };
  icon: string;
  stackable: boolean;
  maxStack: number;
}

export interface InventorySlot {
  slotIndex: number;
  item: GameItem;
  quantity: number;
}

// 10. Combat Simulation Entities
export interface CombatParticipant {
  id: string;
  name: string;
  isPlayer: boolean;
  health: number;
  maxHealth: number;
  attackPower: number;
  defensePower: number;
  speed: number;
  statusEffects: { name: string; durationTurns: number; damagePerTurn: number }[];
}

export interface CombatEventLog {
  turn: number;
  timestamp: string;
  actorName: string;
  targetName: string;
  actionName: string;
  damageDealt: number;
  isCritical: boolean;
  isBlocked: boolean;
  resultMessage: string;
}

// 11. Skill Tree Entities
export interface SkillNode {
  id: string;
  name: string;
  description: string;
  tier: number;
  manaCost: number;
  cooldownSeconds: number;
  effectType: 'Damage' | 'Heal' | 'Buff' | 'Debuff' | 'Passive';
  effectMagnitude: number;
  x: number;
  y: number;
  prerequisiteSkillIds: string[];
  isUnlocked: boolean;
  icon: string;
}

export interface SkillTree {
  id: string;
  projectId: string;
  name: string;
  characterClass: string;
  skills: SkillNode[];
}

// 12. Economy & Market Entities
export interface MarketItem {
  itemId: string;
  name: string;
  basePrice: number;
  currentPrice: number;
  supplyCount: number;
  demandIndex: number; // 0.5 to 2.0
  priceTrend: 'Rising' | 'Falling' | 'Stable';
}

// 13. Asset Library Entities
export interface GameAsset {
  id: string;
  projectId: string;
  name: string;
  category: '2D Sprite' | '3D Model' | 'Texture' | 'Audio' | 'UI Element' | 'Particle' | 'Font';
  fileFormat: string;
  fileSizeBytes: number;
  previewUrl?: string;
  tags: string[];
  version: string;
  usageCount: number;
  createdAt: string;
}

// 14. 2D ECS (Entity Component System) for Playtest
export interface ECSTransformComponent {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
}

export interface ECSSpriteComponent {
  colorHex: string;
  label: string;
  shape: 'rect' | 'circle';
}

export interface ECSHealthComponent {
  current: number;
  max: number;
}

export interface ECSEntity {
  id: string;
  name: string;
  tag: 'Player' | 'NPC' | 'Enemy' | 'Collectible' | 'Obstacle' | 'Portal';
  transform: ECSTransformComponent;
  sprite: ECSSpriteComponent;
  health?: ECSHealthComponent;
  dialoguePrompt?: string;
  isInteractable?: boolean;
}

// 15. QA, Bugs & Performance Profiler
export interface TestCase {
  id: string;
  projectId: string;
  category: 'Gameplay' | 'Physics' | 'AI Behavior' | 'Combat' | 'Quest Engine' | 'Save/Load' | 'Performance';
  title: string;
  description: string;
  expectedResult: string;
  actualResult: string;
  status: 'PASSED' | 'FAILED' | 'PENDING' | 'BLOCKED';
  executionDurationMs: number;
}

export interface BugReport {
  id: string;
  projectId: string;
  title: string;
  description: string;
  severity: SeverityLevel;
  status: BugStatus;
  assignee: string;
  sceneName: string;
  reproductionSteps: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PerformanceSnapshot {
  fps: number;
  frameTimeMs: number;
  cpuUsagePct: number;
  memoryMb: number;
  drawCalls: number;
  activeEntitiesCount: number;
  physicsTimeMs: number;
  aiProcessingTimeMs: number;
  renderTimeMs: number;
  timestamp: string;
}

// 16. Build Pipeline & Releases
export interface BuildPipelineJob {
  id: string;
  projectId: string;
  targetPlatform: GamePlatform;
  version: string;
  status: BuildStatus;
  progressPct: number;
  currentStep: string;
  durationSeconds: number;
  logs: string[];
  artifactSizeBytes?: number;
  startedAt: string;
  completedAt?: string;
}

export interface GameRelease {
  id: string;
  projectId: string;
  version: string;
  releaseTag: string;
  status: 'Draft' | 'Testing' | 'Staging' | 'Published' | 'Archived';
  changelogNotes: string[];
  platformsSupported: GamePlatform[];
  publishedAt?: string;
  downloadCount: number;
}

// 17. Studio Team & Collaboration
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Game Designer' | 'Gameplay Programmer' | 'AI Engineer' | 'Technical Artist' | 'Level Designer' | 'QA Engineer' | 'Producer';
  assignedTasksCount: number;
  avatarInitials: string;
  onlineStatus: boolean;
}

export interface StudioTask {
  id: string;
  projectId: string;
  title: string;
  status: 'Todo' | 'In Progress' | 'Review' | 'Done';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  assigneeId: string;
  dueDate: string;
}

// 18. Game Design Document (GDD)
export interface GameDesignDocument {
  id: string;
  projectId: string;
  title: string;
  executiveSummary: string;
  targetAudience: string;
  coreGameplayLoop: string;
  narrativeOutline: string;
  monetizationModel: string;
  technicalRequirements: string[];
  artDirectionNotes: string;
  audioDirectives: string;
  updatedAt: string;
}
