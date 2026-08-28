// Procedural Multi-Stage Quest Generator Engine
import { GameQuest, QuestObjective } from '../types';

export class LocalQuestGeneratorEngine {
  private static QUEST_PREFIXES = ['The Legend of', 'Reclaiming the', 'Whispers of the', 'The Mystery of', 'Trial of the', 'Shadow over'];
  private static QUEST_NOUNS = ['Astral Shard', 'Forgotten Ruins', 'Sunken Relic', 'Cursed Fortress', 'Dragon Heart', 'Ancient Gate', 'Bloodmoon Altar'];
  private static TARGET_ENEMIES = ['Goblin Raiders', 'Undead Skeletons', 'Arcane Constructs', 'Bandit Marauders', 'Shadowstalkers', 'Void Wyrms'];
  private static LOCATIONS = ['Whispering Caves', 'Ember Peak', 'Sunken Catacombs', 'Blackwood Mire', 'Silverstone Keep'];

  /**
   * Deterministically generates a structured quest from seed and context
   */
  public static generateQuest(projectId: string, seed: number, questType: GameQuest['questType'] = 'Side'): GameQuest {
    const pseudo = Math.abs(Math.sin(seed * 43.17 + 89.23));
    const prefix = this.QUEST_PREFIXES[Math.floor(pseudo * 100) % this.QUEST_PREFIXES.length];
    const noun = this.QUEST_NOUNS[Math.floor(pseudo * 250) % this.QUEST_NOUNS.length];
    const enemy = this.TARGET_ENEMIES[Math.floor(pseudo * 400) % this.TARGET_ENEMIES.length];
    const location = this.LOCATIONS[Math.floor(pseudo * 600) % this.LOCATIONS.length];

    const title = `${prefix} ${noun}`;
    const targetCount = 3 + (Math.floor(pseudo * 10) % 5);

    const objectives: QuestObjective[] = [
      {
        id: `obj-${seed}-1`,
        description: `Travel to the ${location} and scout hostile enemy presence.`,
        type: 'Explore',
        targetCount: 1,
        currentCount: 0,
        isCompleted: false,
      },
      {
        id: `obj-${seed}-2`,
        description: `Defeat ${targetCount} ${enemy} prowling around the perimeter.`,
        type: 'Kill',
        targetCount,
        currentCount: 0,
        isCompleted: false,
      },
      {
        id: `obj-${seed}-3`,
        description: `Recover the sacred ${noun} and return it to the quest giver.`,
        type: 'Fetch',
        targetCount: 1,
        currentCount: 0,
        isCompleted: false,
      },
    ];

    const difficulties: GameQuest['difficulty'][] = ['Easy', 'Normal', 'Hard', 'Nightmare'];
    const difficulty = difficulties[Math.floor(pseudo * 800) % difficulties.length];

    const rewardXp = 250 + Math.floor(pseudo * 1500);
    const rewardGold = 100 + Math.floor(pseudo * 800);

    return {
      id: `quest-${seed}-${Math.floor(pseudo * 1000)}`,
      projectId,
      title,
      description: `A mysterious disturbance has occurred near ${location}. Investigate the area, eliminate ${enemy}, and secure the ${noun}.`,
      questType,
      giverNpcId: `npc-${seed}`,
      difficulty,
      objectives,
      rewardXp,
      rewardGold,
      rewardItems: [`item-potion-${seed % 5}`, `item-weapon-${seed % 8}`],
      status: 'Not Started',
      prerequisiteQuestIds: [],
    };
  }
}
