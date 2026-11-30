class SoundFxEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
  }

  isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    freqEnd?: number
  ) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const jitter = 1 + (Math.random() * 0.16 - 0.08);
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq * jitter, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, freqEnd * jitter),
        now + duration
      );
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playPickup() {
    this.playTone(620, 0.09, 'triangle', 0.06, 980);
  }

  playDash() {
    this.playTone(320, 0.12, 'sawtooth', 0.05, 140);
  }

  playPulse() {
    this.playTone(540, 0.2, 'sine', 0.08, 160);
  }

  playBolt() {
    this.playTone(860, 0.1, 'sawtooth', 0.045, 380);
  }

  playRailgun() {
    this.playTone(1240, 0.18, 'sawtooth', 0.07, 190);
    setTimeout(() => this.playTone(420, 0.14, 'square', 0.05, 110), 25);
  }

  playCloak() {
    this.playTone(720, 0.22, 'sine', 0.055, 290);
  }

  playCrate() {
    this.playTone(440, 0.09, 'triangle', 0.06, 660);
    setTimeout(() => this.playTone(660, 0.12, 'triangle', 0.07, 880), 80);
  }

  playInformant() {
    this.playTone(587, 0.09, 'sine', 0.055, 784);
  }

  playOverload() {
    this.playTone(300, 0.16, 'square', 0.06, 95);
    setTimeout(() => this.playTone(580, 0.14, 'triangle', 0.05, 880), 60);
  }

  playError() {
    this.playTone(190, 0.15, 'sawtooth', 0.07, 130);
  }

  playTelegraph() {
    this.playTone(440, 0.14, 'square', 0.035, 680);
  }

  playHit() {
    this.playTone(170, 0.18, 'sawtooth', 0.09, 65);
  }

  playUnlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playTone(523.25, 0.12, 'triangle', 0.07);
    setTimeout(() => this.playTone(659.25, 0.12, 'triangle', 0.07), 85);
    setTimeout(() => this.playTone(783.99, 0.2, 'triangle', 0.08), 170);
  }

  playVictory() {
    this.playTone(523.25, 0.14, 'triangle', 0.08);
    setTimeout(() => this.playTone(659.25, 0.14, 'triangle', 0.08), 110);
    setTimeout(() => this.playTone(783.99, 0.14, 'triangle', 0.08), 220);
    setTimeout(() => this.playTone(1046.5, 0.35, 'triangle', 0.09), 330);
  }
}

export const soundFx = new SoundFxEngine();
