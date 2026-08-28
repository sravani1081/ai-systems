// 2D Simplex/Perlin Noise & Biome Procedural Generation Engine
import { WorldMapTile, BiomeConfig } from '../types';

export class LocalNoiseEngine {
  /**
   * Deterministic pseudo-random number generator based on coordinate hashing
   */
  private static hash2D(x: number, y: number, seed: number): number {
    let n = Math.sin(x * 12.9898 + y * 78.233 + seed * 43758.5453) * 43758.5453;
    return n - Math.floor(n);
  }

  /**
   * Smooth cosine interpolation
   */
  private static interpolate(a: number, b: number, t: number): number {
    const ft = t * Math.PI;
    const f = (1 - Math.cos(ft)) * 0.5;
    return a * (1 - f) + b * f;
  }

  /**
   * 2D Value Noise generator
   */
  public static getNoise2D(x: number, y: number, seed: number): number {
    const floorX = Math.floor(x);
    const floorY = Math.floor(y);
    const fracX = x - floorX;
    const fracY = y - floorY;

    const s = this.hash2D(floorX, floorY, seed);
    const t = this.hash2D(floorX + 1, floorY, seed);
    const u = this.hash2D(floorX, floorY + 1, seed);
    const v = this.hash2D(floorX + 1, floorY + 1, seed);

    const i1 = this.interpolate(s, t, fracX);
    const i2 = this.interpolate(u, v, fracX);

    return this.interpolate(i1, i2, fracY);
  }

  /**
   * Multi-octave Fractal Brownian Motion (FBM) noise
   */
  public static getOctaveNoise(x: number, y: number, seed: number, octaves = 4, persistence = 0.5, scale = 0.08): number {
    let total = 0;
    let frequency = scale;
    let amplitude = 1;
    let maxValue = 0;

    for (let i = 0; i < octaves; i++) {
      total += this.getNoise2D(x * frequency, y * frequency, seed + i * 37) * amplitude;
      maxValue += amplitude;
      amplitude *= persistence;
      frequency *= 2;
    }

    return Number((total / maxValue).toFixed(4));
  }

  /**
   * Generates a 2D grid world map with elevation, moisture, and biome classification
   */
  public static generateWorldMap(
    width: number,
    height: number,
    seed: number,
    biomes: BiomeConfig[],
    scale = 0.08,
    octaves = 4,
    persistence = 0.5
  ): WorldMapTile[] {
    const tiles: WorldMapTile[] = [];

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const elevation = this.getOctaveNoise(x, y, seed, octaves, persistence, scale);
        const moisture = this.getOctaveNoise(x, y, seed + 1000, octaves, persistence, scale * 0.9);

        let selectedBiome = 'Grassland';
        if (elevation < 0.25) selectedBiome = 'Ocean';
        else if (elevation > 0.75) selectedBiome = 'Mountains';
        else if (moisture > 0.65) selectedBiome = 'Forest';
        else if (moisture < 0.3) selectedBiome = 'Desert';
        else if (elevation > 0.6 && moisture < 0.4) selectedBiome = 'Tundra';
        else if (moisture > 0.55 && elevation < 0.4) selectedBiome = 'Swamp';

        // Check for Points of Interest (Villages, Dungeons)
        const structureHash = this.hash2D(x, y, seed + 5000);
        let hasStructure = false;
        let structureName: string | undefined = undefined;
        let poiType: WorldMapTile['poiType'] = undefined;

        if (structureHash > 0.96 && selectedBiome !== 'Ocean') {
          hasStructure = true;
          if (structureHash > 0.985) {
            poiType = 'Village';
            structureName = `Town of ${['Oakhaven', 'Ironvale', 'Silverdrift', 'Starfall', 'Emberhold'][Math.floor(structureHash * 100) % 5]}`;
          } else if (structureHash > 0.975) {
            poiType = 'Dungeon';
            structureName = `Crypt of ${['Shadows', 'Echoes', 'Torment', 'Flames', 'Frost'][Math.floor(structureHash * 100) % 5]}`;
          } else {
            poiType = 'Ruins';
            structureName = 'Ancient Forgotten Obelisk';
          }
        }

        tiles.push({
          x,
          y,
          elevation,
          moisture,
          biome: selectedBiome,
          hasStructure,
          structureName,
          poiType,
        });
      }
    }

    return tiles;
  }
}
