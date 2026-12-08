import type { WeaponId } from '../shared/weapons.ts';
import type { PickupKind } from '../shared/bots.ts';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private volume = 0.75;
  private muted = false;
  private lastHitAt = 0;

  setConfig(volume: number, muted: boolean): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.muted = muted;
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || this.volume <= 0.001) return null;
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (!this.noiseBuffer) {
        const length = Math.floor(this.ctx.sampleRate * 0.22);
        const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.35));
        }
        this.noiseBuffer = buffer;
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private gainScale(base: number): number {
    return Math.max(0.0005, base * this.volume);
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    baseGain: number,
    delay = 0,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(28, freqEnd), t0 + duration);
      gain.gain.setValueAtTime(this.gainScale(baseGain), t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.01);
    } catch {
      /* Audio synthesis is optional. */
    }
  }

  private playNoise(
    filterFreq: number,
    filterType: BiquadFilterType,
    duration: number,
    baseGain: number,
    q = 1.1,
    delay = 0,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    try {
      const t0 = ctx.currentTime + delay;
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterFreq, t0);
      filter.Q.setValueAtTime(q, t0);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(this.gainScale(baseGain), t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(t0);
      src.stop(t0 + duration + 0.01);
    } catch {
      /* Audio synthesis is optional. */
    }
  }

  playShot(weapon: WeaponId): void {
    if (weapon === 'rifle') {
      this.playNoise(1850, 'bandpass', 0.075, 0.09, 0.9);
      this.playTone(155, 50, 0.085, 'sawtooth', 0.055);
    } else if (weapon === 'shotgun') {
      this.playNoise(920, 'lowpass', 0.16, 0.14, 0.8);
      this.playTone(98, 34, 0.17, 'triangle', 0.09);
      this.playTone(340, 220, 0.05, 'square', 0.02, 0.24);
    } else if (weapon === 'minigun') {
      // Crisp 6-barrel rotary Gatling pulse + motorized harmonic
      this.playNoise(2150, 'bandpass', 0.046, 0.068, 1.05);
      this.playTone(175, 62, 0.05, 'sawtooth', 0.048);
    } else {
      this.playNoise(2600, 'bandpass', 0.11, 0.1, 1.3);
      this.playTone(220, 44, 0.15, 'sawtooth', 0.065);
      this.playTone(880, 310, 0.09, 'sine', 0.025);
    }
  }

  playHit(headshot: boolean, lifesteal = false): void {
    const now = performance.now();
    if (now - this.lastHitAt < 38) return;
    this.lastHitAt = now;
    if (headshot) {
      this.playTone(1220, 1480, 0.07, 'sine', 0.055);
      this.playTone(1840, 2120, 0.095, 'triangle', 0.04, 0.018);
    } else {
      this.playTone(lifesteal ? 760 : 680, lifesteal ? 920 : 420, 0.052, 'sine', 0.036);
    }
  }

  playUnlock(): void {
    this.playTone(523.25, 659.25, 0.09, 'triangle', 0.05, 0);
    this.playTone(659.25, 783.99, 0.09, 'triangle', 0.05, 0.08);
    this.playTone(1046.5, 1318.5, 0.18, 'sine', 0.055, 0.16);
  }

  playLockedError(): void {
    this.playTone(210, 140, 0.12, 'sawtooth', 0.045, 0);
    this.playTone(155, 110, 0.14, 'sawtooth', 0.045, 0.09);
  }

  playWeaponSwitch(): void {
    this.playTone(420, 560, 0.045, 'triangle', 0.025);
  }

  playReloadStart(): void {
    this.playTone(280, 170, 0.09, 'triangle', 0.035);
    this.playNoise(1400, 'bandpass', 0.05, 0.03, 1.5, 0.08);
  }

  playReloadDone(): void {
    this.playTone(390, 580, 0.07, 'triangle', 0.035);
    this.playTone(640, 780, 0.06, 'sine', 0.025, 0.05);
  }

  playFootstep(sprint: boolean): void {
    this.playTone(sprint ? 92 : 76, 36, 0.055, 'sine', sprint ? 0.026 : 0.017);
    this.playNoise(380, 'lowpass', 0.04, sprint ? 0.018 : 0.011);
  }

  playJump(): void {
    this.playTone(115, 210, 0.09, 'sine', 0.03);
  }

  playHeal(): void {
    this.playTone(480, 660, 0.12, 'sine', 0.045);
    this.playTone(660, 880, 0.14, 'sine', 0.04, 0.08);
  }

  playPickup(kind: PickupKind): void {
    if (kind === 'medkit') {
      this.playHeal();
    } else {
      this.playTone(440, 590, 0.08, 'triangle', 0.04);
      this.playTone(620, 820, 0.09, 'triangle', 0.035, 0.06);
    }
  }

  playHurt(): void {
    this.playTone(105, 42, 0.15, 'sawtooth', 0.05);
    this.playNoise(420, 'lowpass', 0.1, 0.04);
  }

  playWaveClear(): void {
    this.playTone(523.25, 530, 0.12, 'triangle', 0.045, 0);
    this.playTone(659.25, 665, 0.12, 'triangle', 0.045, 0.11);
    this.playTone(783.99, 795, 0.22, 'sine', 0.05, 0.22);
  }

  dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.noiseBuffer = null;
    }
  }
}
