// Combat Simulation Engine for Real-Time & Turn-Based Battles
import { CombatParticipant, CombatEventLog } from '../types';

export class LocalCombatSimulatorEngine {
  /**
   * Executes a single turn of combat between an actor and a target
   */
  public static executeTurn(
    turnNumber: number,
    actor: CombatParticipant,
    target: CombatParticipant,
    skillName = 'Basic Attack',
    skillPowerMultiplier = 1.0
  ): { updatedActor: CombatParticipant; updatedTarget: CombatParticipant; log: CombatEventLog } {
    const updatedActor = { ...actor, statusEffects: [...actor.statusEffects] };
    const updatedTarget = { ...target, statusEffects: [...target.statusEffects] };

    // 1. Process status effects on actor (Poison, Burn, etc.)
    let dotDamage = 0;
    updatedActor.statusEffects.forEach(effect => {
      dotDamage += effect.damagePerTurn;
      effect.durationTurns -= 1;
    });
    updatedActor.statusEffects = updatedActor.statusEffects.filter(e => e.durationTurns > 0);
    updatedActor.health = Math.max(0, updatedActor.health - dotDamage);

    if (updatedActor.health === 0) {
      return {
        updatedActor,
        updatedTarget,
        log: {
          turn: turnNumber,
          timestamp: new Date().toLocaleTimeString(),
          actorName: actor.name,
          targetName: target.name,
          actionName: 'Defeated by status effect',
          damageDealt: dotDamage,
          isCritical: false,
          isBlocked: false,
          resultMessage: `${actor.name} succumbed to damage over time and collapsed!`,
        },
      };
    }

    // 2. Calculate damage dealt to target
    const baseDamage = actor.attackPower * skillPowerMultiplier;
    const damageMitigation = target.defensePower * 0.4;
    const rawDamage = Math.max(1, Math.floor(baseDamage - damageMitigation));

    // Roll for critical strike (15% base chance)
    const isCritical = Math.random() < 0.18;
    const finalDamage = isCritical ? Math.floor(rawDamage * 1.8) : rawDamage;
    const isBlocked = target.defensePower > actor.attackPower * 1.5 && Math.random() < 0.25;

    const actualDamageDealt = isBlocked ? Math.floor(finalDamage * 0.3) : finalDamage;
    updatedTarget.health = Math.max(0, updatedTarget.health - actualDamageDealt);

    const message = isBlocked
      ? `${actor.name} attacked with ${skillName}, but ${target.name} blocked! Dealt only ${actualDamageDealt} dmg.`
      : isCritical
      ? `CRITICAL STRIKE! ${actor.name} struck ${target.name} with ${skillName} for ${actualDamageDealt} massive damage!`
      : `${actor.name} used ${skillName} against ${target.name}, dealing ${actualDamageDealt} damage.`;

    return {
      updatedActor,
      updatedTarget,
      log: {
        turn: turnNumber,
        timestamp: new Date().toLocaleTimeString(),
        actorName: actor.name,
        targetName: target.name,
        actionName: skillName,
        damageDealt: actualDamageDealt,
        isCritical,
        isBlocked,
        resultMessage: message,
      },
    };
  }
}
