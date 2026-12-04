// Synthesized 8-bit Stark HUD sound effects via Web Audio API (no external audio assets).

class StarkSfxEngine {
  private ctx: AudioContext | null = null;
  public enabled = false;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    gainLevel = 0.04,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.playTone(740, 0.055, 'square', 0.025);
  }

  public lockIn() {
    this.playTone(523.25, 0.07, 'square', 0.03, 0);
    this.playTone(659.25, 0.07, 'square', 0.03, 0.06);
    this.playTone(1046.5, 0.12, 'triangle', 0.045, 0.12);
  }

  public unlock() {
    this.playTone(440, 0.06, 'triangle', 0.03, 0);
    this.playTone(329.63, 0.08, 'triangle', 0.025, 0.05);
  }

  public rouletteTick(step: number) {
    const scale = [392, 440, 493.88, 587.33, 659.25, 783.99];
    this.playTone(scale[step % scale.length], 0.045, 'square', 0.022);
  }

  public rouletteComplete() {
    this.playTone(587.33, 0.08, 'square', 0.03, 0);
    this.playTone(783.99, 0.08, 'square', 0.03, 0.07);
    this.playTone(987.77, 0.09, 'square', 0.03, 0.14);
    this.playTone(1174.66, 0.18, 'triangle', 0.045, 0.21);
  }

  public toggleHud(hidden: boolean) {
    if (hidden) {
      this.playTone(880, 0.08, 'sine', 0.03, 0);
      this.playTone(440, 0.14, 'sine', 0.025, 0.07);
    } else {
      this.playTone(440, 0.07, 'sine', 0.025, 0);
      this.playTone(880, 0.12, 'sine', 0.03, 0.06);
    }
  }
}

export const starkSfx = new StarkSfxEngine();
