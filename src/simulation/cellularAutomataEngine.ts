// Cellular Automata Cave Generation Engine
import { LevelTile } from '../types';

export class LocalCellularAutomataEngine {
  /**
   * Generates organic cave maps using cellular automata 4-5 simulation rules
   */
  public static generateCave(
    width = 36,
    height = 24,
    fillProbability = 0.46,
    iterations = 4,
    seed = 101
  ): LevelTile[] {
    let map: boolean[] = new Array(width * height).fill(false);

    // Initial pseudo-random seeding
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (x === 0 || x === width - 1 || y === 0 || y === height - 1) {
          map[y * width + x] = true; // Edges are solid wall
        } else {
          const pseudo = Math.abs(Math.sin(x * 19.3 + y * 43.7 + seed * 13.9));
          map[y * width + x] = pseudo < fillProbability;
        }
      }
    }

    // Run cellular automata smoothing iterations
    for (let it = 0; it < iterations; it++) {
      const nextMap = [...map];
      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const wallNeighbors = this.countWallNeighbors(map, x, y, width, height);
          if (wallNeighbors > 4) {
            nextMap[y * width + x] = true;
          } else if (wallNeighbors < 4) {
            nextMap[y * width + x] = false;
          }
        }
      }
      map = nextMap;
    }

    // Convert boolean cave array to LevelTile models
    const tiles: LevelTile[] = [];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const isWall = map[y * width + x];
        tiles.push({
          x,
          y,
          tileType: isWall ? 'Wall' : 'Floor',
          layer: 0,
          passable: !isWall,
        });
      }
    }

    return tiles;
  }

  private static countWallNeighbors(map: boolean[], x: number, y: number, width: number, height: number): number {
    let count = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height || map[ny * width + nx]) {
          count++;
        }
      }
    }
    return count;
  }
}
