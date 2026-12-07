class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.14,
    delay = 0
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playPop() {
    const pitchFactor = 0.94 + Math.random() * 0.12;
    this.playTone(420 * pitchFactor, 660 * pitchFactor, 0.11, 'sine', 0.12);
  }

  public playPickup() {
    this.playTone(520, 780, 0.12, 'triangle', 0.12);
  }

  public playDrop() {
    this.playTone(420, 260, 0.13, 'sine', 0.12);
  }

  public playDoor() {
    this.playTone(220, 310, 0.18, 'triangle', 0.1);
    this.playTone(340, 280, 0.14, 'sine', 0.08, 0.09);
  }

  public playSwitch() {
    this.playTone(760, 980, 0.06, 'square', 0.06);
  }

  public playWater() {
    this.playTone(380, 560, 0.12, 'sine', 0.09);
    this.playTone(520, 740, 0.14, 'sine', 0.08, 0.08);
    this.playTone(680, 880, 0.12, 'sine', 0.07, 0.16);
  }

  public playCookSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, n * 1.02, 0.18, 'triangle', 0.12, i * 0.08);
    });
  }

  public playAnimalHappy() {
    this.playTone(580, 820, 0.11, 'sine', 0.11);
    this.playTone(720, 940, 0.14, 'sine', 0.11, 0.11);
  }

  public playMusicChime() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((n, idx) => {
      this.playTone(n, n, 0.2, 'sine', 0.09, idx * 0.1);
    });
  }

  public playCameraShutter() {
    this.playTone(900, 320, 0.07, 'square', 0.09);
    this.playTone(1200, 620, 0.08, 'triangle', 0.08, 0.05);
  }
}

export const soundEngine = new SoundEngine();
