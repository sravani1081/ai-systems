// Synthetic Game Analytics & Performance Profiler Telemetry Generator
import { PerformanceSnapshot } from '../types';

export class LocalSyntheticTelemetry {
  /**
   * Generates realistic simulated FPS, CPU, memory, and draw calls snapshots
   */
  public static generatePerformanceSnapshot(activeEntities = 120): PerformanceSnapshot {
    const baseFps = 60;
    const fpsVariance = (Math.random() - 0.5) * 4;
    const fps = Math.max(45, Math.min(60, Math.round(baseFps + fpsVariance)));

    const memoryMb = Math.round(180 + activeEntities * 0.45 + (Math.random() - 0.5) * 10);
    const cpuUsagePct = Math.round(18 + activeEntities * 0.12 + Math.random() * 5);
    const drawCalls = Math.round(45 + activeEntities * 0.35);

    return {
      fps,
      frameTimeMs: Number((1000 / fps).toFixed(2)),
      cpuUsagePct,
      memoryMb,
      drawCalls,
      activeEntitiesCount: activeEntities,
      physicsTimeMs: Number((1.8 + Math.random() * 0.8).toFixed(2)),
      aiProcessingTimeMs: Number((2.4 + Math.random() * 1.2).toFixed(2)),
      renderTimeMs: Number((6.2 + Math.random() * 2.1).toFixed(2)),
      timestamp: new Date().toLocaleTimeString(),
    };
  }

  /**
   * Generates player retention curves and DAU telemetry
   */
  public static generateRetentionData(): { day: string; retentionPct: number; dau: number; sessionLengthMins: number }[] {
    return [
      { day: 'Day 1', retentionPct: 100, dau: 4520, sessionLengthMins: 42 },
      { day: 'Day 2', retentionPct: 68, dau: 3073, sessionLengthMins: 38 },
      { day: 'Day 3', retentionPct: 54, dau: 2440, sessionLengthMins: 35 },
      { day: 'Day 7', retentionPct: 42, dau: 1898, sessionLengthMins: 33 },
      { day: 'Day 14', retentionPct: 31, dau: 1401, sessionLengthMins: 29 },
      { day: 'Day 30', retentionPct: 24, dau: 1084, sessionLengthMins: 27 },
    ];
  }
}
