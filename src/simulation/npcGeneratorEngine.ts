// Local Deterministic NPC & Character Generator Engine
import { NPC, GameCharacter } from '../types';

export class LocalNPCGeneratorEngine {
  private static FIRST_NAMES = ['Kaelen', 'Lyra', 'Theron', 'Valeria', 'Bram', 'Rowan', 'Elowen', 'Drakar', 'Seraphina', 'Corvus', 'Aurelia', 'Sylas'];
  private static SURNAMES = ['Stormwind', 'Shadowalker', 'Ironwood', 'Silverstone', 'Emberfall', 'Nightshade', 'Frostborn', 'Starling', 'Grimward'];
  private static ROLES: NPC['role'][] = ['Merchant', 'Quest Giver', 'Guard', 'Villager', 'Boss', 'Companion', 'Trainer'];
  private static TRAITS = ['Stoic & Loyal', 'Cunning & Suspicious', 'Cheerful & Talkative', 'Enigmatic & Brooding', 'Arrogant & Wealthy', 'Pragmatic & Veteran'];
  private static FACTIONS = ['Iron Guild', 'Silver Enclave', 'Shadow Syndicate', 'Order of the Sun', 'Free Wanderers', 'Arcane Academy'];

  /**
   * Deterministically generates a fully detailed NPC from seed and context
   */
  public static generateNPC(projectId: string, seed: number, roleOverride?: NPC['role']): NPC {
    const pseudo = Math.abs(Math.sin(seed * 91.3 + 127.1));
    const fn = this.FIRST_NAMES[Math.floor(pseudo * 100) % this.FIRST_NAMES.length];
    const sn = this.SURNAMES[Math.floor(pseudo * 250) % this.SURNAMES.length];
    const role = roleOverride || this.ROLES[Math.floor(pseudo * 500) % this.ROLES.length];
    const trait = this.TRAITS[Math.floor(pseudo * 750) % this.TRAITS.length];
    const faction = this.FACTIONS[Math.floor(pseudo * 900) % this.FACTIONS.length];

    const motivations: Record<NPC['role'], string> = {
      'Merchant': 'Accumulate rare artifacts and establish trade monopolies.',
      'Quest Giver': 'Restore balance to the ancestral realm and avenge lost kin.',
      'Guard': 'Uphold district curfew and protect citizens from beast incursions.',
      'Villager': 'Tend to local harvests and gather gossip from the town tavern.',
      'Boss': 'Dominate the lower dungeons and harvest cosmic energy.',
      'Companion': 'Travel the outer frontiers and assist brave adventurers.',
      'Trainer': 'Master ancestral combat techniques and pass them to worthy disciples.',
    };

    const schedule = [
      { time: '06:00 - 12:00', activity: 'Morning Routines & Logistics', location: 'District Plaza' },
      { time: '12:00 - 18:00', activity: `Operational Duty (${role})`, location: 'Main Outpost' },
      { time: '18:00 - 23:00', activity: 'Evening Gathering & Rest', location: 'Local Tavern' },
    ];

    return {
      id: `npc-${seed}-${Math.floor(pseudo * 1000)}`,
      projectId,
      name: `${fn} ${sn}`,
      role,
      faction,
      personalityTrait: trait,
      motivation: motivations[role],
      dialogueStyle: `Spoke in ${trait.toLowerCase()} tones with regional dialect.`,
      defaultLocation: 'Central Market',
      schedule,
    };
  }
}
