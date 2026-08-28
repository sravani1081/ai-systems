// Web Audio API Procedural Sound & Waveform Synthesizer
export class LocalAudioSynthEngine {
  private static audioCtx: AudioContext | null = null;

  private static getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    return this.audioCtx;
  }

  /**
   * Plays a synthesized game tone (Square / Sine / Sawtooth / Triangle) with ADSR envelope
   */
  public static playTone(
    frequency = 440,
    type: OscillatorType = 'square',
    durationSeconds = 0.25,
    gainLevel = 0.2
  ): void {
    const ctx = this.getAudioContext();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);

      // ADSR Envelope: Attack -> Decay
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(gainLevel, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSeconds);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + durationSeconds);
    } catch (e) {
      console.warn('Audio synthesis playback skipped', e);
    }
  }

  /**
   * Presets for common game retro sound effects
   */
  public static playPreset(soundType: 'Jump' | 'Coin' | 'Laser' | 'Hit' | 'Powerup' | 'Explosion'): void {
    switch (soundType) {
      case 'Jump':
        this.playTone(320, 'sine', 0.15, 0.25);
        setTimeout(() => this.playTone(580, 'sine', 0.15, 0.2), 60);
        break;
      case 'Coin':
        this.playTone(987, 'square', 0.1, 0.2);
        setTimeout(() => this.playTone(1318, 'square', 0.2, 0.2), 90);
        break;
      case 'Laser':
        this.playTone(880, 'sawtooth', 0.12, 0.2);
        setTimeout(() => this.playTone(220, 'sawtooth', 0.15, 0.15), 50);
        break;
      case 'Hit':
        this.playTone(120, 'triangle', 0.18, 0.3);
        break;
      case 'Powerup':
        this.playTone(440, 'sine', 0.1, 0.2);
        setTimeout(() => this.playTone(554, 'sine', 0.1, 0.2), 70);
        setTimeout(() => this.playTone(659, 'sine', 0.2, 0.2), 140);
        break;
      case 'Explosion':
        this.playTone(90, 'sawtooth', 0.35, 0.35);
        break;
    }
  }
}
