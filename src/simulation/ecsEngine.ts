// 2D Entity-Component-System (ECS) Simulation Engine for Interactive Playtesting
import { ECSEntity } from '../types';

export class LocalECSEngine {
  /**
   * Updates entity positions based on velocities and boundary limits
   */
  public static updateMovementSystem(entities: ECSEntity[], bounds: { width: number; height: number }): ECSEntity[] {
    return entities.map(entity => {
      let newX = entity.transform.x + entity.transform.vx;
      let newY = entity.transform.y + entity.transform.vy;

      // Bound checking
      newX = Math.max(0, Math.min(bounds.width - entity.transform.width, newX));
      newY = Math.max(0, Math.min(bounds.height - entity.transform.height, newY));

      return {
        ...entity,
        transform: {
          ...entity.transform,
          x: newX,
          y: newY,
        },
      };
    });
  }

  /**
   * Checks AABB (Axis-Aligned Bounding Box) collision between two entities
   */
  public static checkCollision(a: ECSEntity, b: ECSEntity): boolean {
    return (
      a.transform.x < b.transform.x + b.transform.width &&
      a.transform.x + a.transform.width > b.transform.x &&
      a.transform.y < b.transform.y + b.transform.height &&
      a.transform.y + a.transform.height > b.transform.y
    );
  }

  /**
   * Simple AI System: wanders NPCs and chases player if in detection radius
   */
  public static updateAISystem(entities: ECSEntity[], player: ECSEntity): ECSEntity[] {
    return entities.map(entity => {
      if (entity.tag !== 'Enemy' && entity.tag !== 'NPC') return entity;

      const dx = player.transform.x - entity.transform.x;
      const dy = player.transform.y - entity.transform.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      let vx = entity.transform.vx;
      let vy = entity.transform.vy;

      if (entity.tag === 'Enemy' && distance < 180 && distance > 10) {
        // Chase player
        vx = (dx / distance) * 2;
        vy = (dy / distance) * 2;
      } else if (Math.random() < 0.05) {
        // Random wandering
        vx = (Math.random() - 0.5) * 1.5;
        vy = (Math.random() - 0.5) * 1.5;
      }

      return {
        ...entity,
        transform: {
          ...entity.transform,
          vx,
          vy,
        },
      };
    });
  }
}
