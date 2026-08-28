// Binary Space Partitioning (BSP) Dungeon Procedural Generator
import { LevelTile } from '../types';

interface BSPNode {
  x: number;
  y: number;
  width: number;
  height: number;
  left?: BSPNode;
  right?: BSPNode;
  room?: { x: number; y: number; width: number; height: number };
}

export class LocalBSPDungeonEngine {
  /**
   * Generates a roguelike dungeon layout using recursive binary space partitioning
   */
  public static generateDungeon(
    gridWidth = 40,
    gridHeight = 30,
    minRoomSize = 6,
    maxSplitDepth = 4,
    seed = 42
  ): LevelTile[] {
    const grid: ('Wall' | 'Floor' | 'Door' | 'Spawn' | 'Exit' | 'Chest')[] = new Array(gridWidth * gridHeight).fill('Wall');

    const root: BSPNode = { x: 1, y: 1, width: gridWidth - 2, height: gridHeight - 2 };
    this.splitNode(root, 0, maxSplitDepth, minRoomSize, seed);
    this.createRooms(root, seed);
    this.carveRoomsAndCorridors(root, grid, gridWidth);

    // Convert grid array to LevelTile models
    const tiles: LevelTile[] = [];
    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const type = grid[y * gridWidth + x];
        tiles.push({
          x,
          y,
          tileType: type,
          layer: 0,
          passable: type !== 'Wall',
        });
      }
    }

    return tiles;
  }

  private static splitNode(node: BSPNode, depth: number, maxDepth: number, minSize: number, seed: number) {
    if (depth >= maxDepth) return;

    const pseudoRandom = Math.abs(Math.sin(node.x * 17 + node.y * 31 + depth * 13 + seed));
    const splitHorizontally = node.width < node.height ? true : node.width > node.height ? false : pseudoRandom > 0.5;

    if (splitHorizontally) {
      if (node.height < minSize * 2) return;
      const splitY = Math.floor(minSize + (node.height - minSize * 2) * pseudoRandom);
      node.left = { x: node.x, y: node.y, width: node.width, height: splitY };
      node.right = { x: node.x, y: node.y + splitY, width: node.width, height: node.height - splitY };
    } else {
      if (node.width < minSize * 2) return;
      const splitX = Math.floor(minSize + (node.width - minSize * 2) * pseudoRandom);
      node.left = { x: node.x, y: node.y, width: splitX, height: node.height };
      node.right = { x: node.x + splitX, y: node.y, width: node.width - splitX, height: node.height };
    }

    this.splitNode(node.left, depth + 1, maxDepth, minSize, seed + 1);
    this.splitNode(node.right, depth + 1, maxDepth, minSize, seed + 2);
  }

  private static createRooms(node: BSPNode, seed: number) {
    if (node.left || node.right) {
      if (node.left) this.createRooms(node.left, seed);
      if (node.right) this.createRooms(node.right, seed);
      return;
    }

    const roomW = Math.max(4, node.width - 2);
    const roomH = Math.max(4, node.height - 2);
    const roomX = node.x + 1;
    const roomY = node.y + 1;

    node.room = { x: roomX, y: roomY, width: roomW, height: roomH };
  }

  private static carveRoomsAndCorridors(node: BSPNode, grid: string[], gridWidth: number) {
    if (node.room) {
      for (let y = node.room.y; y < node.room.y + node.room.height; y++) {
        for (let x = node.room.x; x < node.room.x + node.room.width; x++) {
          grid[y * gridWidth + x] = 'Floor';
        }
      }
    }

    if (node.left && node.right) {
      this.carveRoomsAndCorridors(node.left, grid, gridWidth);
      this.carveRoomsAndCorridors(node.right, grid, gridWidth);

      // Carve corridor connecting left and right center
      const center1 = this.getNodeCenter(node.left);
      const center2 = this.getNodeCenter(node.right);

      let curX = center1.x;
      let curY = center1.y;

      while (curX !== center2.x) {
        grid[curY * gridWidth + curX] = 'Floor';
        curX += curX < center2.x ? 1 : -1;
      }
      while (curY !== center2.y) {
        grid[curY * gridWidth + curX] = 'Floor';
        curY += curY < center2.y ? 1 : -1;
      }
    }
  }

  private static getNodeCenter(node: BSPNode): { x: number; y: number } {
    if (node.room) {
      return {
        x: Math.floor(node.room.x + node.room.width / 2),
        y: Math.floor(node.room.y + node.room.height / 2),
      };
    }
    if (node.left) return this.getNodeCenter(node.left);
    if (node.right) return this.getNodeCenter(node.right);
    return { x: Math.floor(node.x + node.width / 2), y: Math.floor(node.y + node.height / 2) };
  }
}
