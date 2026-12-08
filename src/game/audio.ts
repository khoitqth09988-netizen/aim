import type { WeaponId } from '../shared/weapons.ts';
import type { BotKind, PickupKind } from '../shared/bots.ts';

const BGM_BASS_NOTES = [73.42, 73.42, 87.31, 73.42, 65.41, 65.41, 82.41, 98.0];
const BGM_ARP_NOTES = [293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63, 261.63];

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private volume = 0.78;
  private muted = false;
  private bgmEnabled = true;
  private inCombat = false;
  private lastHitAt = 0;
  private bgmTimer: ReturnType<typeof setInterval> | null = null;
  private bgmStep = 0;

  setConfig(volume: number, muted: boolean, bgmEnabled = this.bgmEnabled): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.muted = muted;
    this.bgmEnabled = bgmEnabled;
    if (this.masterGain && this.ctx) {
      const target = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.025);
    }
    this.syncBgmLoop();
  }

  setCombatState(inCombat: boolean): void {
    this.inCombat = inCombat;
    this.syncBgmLoop();
  }

  unlockAudioFromGesture(): void {
    const ctx = this.ensureContext();
    if (ctx) this.syncBgmLoop();
  }

  private ensureContext(): AudioContext | null {
    if (this.muted || this.volume <= 0.001) return null;
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
        this.compressor = this.ctx.createDynamicsCompressor();
        this.compressor.threshold.value = -14;
        this.compressor.knee.value = 18;
        this.compressor.ratio.value = 6;
        this.compressor.attack.value = 0.003;
        this.compressor.release.value = 0.16;

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0.0001 : Math.max(0.0001, this.volume);
        this.masterGain.connect(this.compressor);
        this.compressor.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      if (!this.noiseBuffer) {
        const length = Math.floor(this.ctx.sampleRate * 0.25);
        const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.36));
        }
        this.noiseBuffer = buffer;
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private connectOutput(node: AudioNode, ctx: AudioContext, pan = 0): void {
    const dest = this.masterGain ?? ctx.destination;
    if (Math.abs(pan) > 0.02 && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.value = Math.max(-0.95, Math.min(0.95, pan));
      node.connect(panner);
      panner.connect(dest);
    } else {
      node.connect(dest);
    }
  }

  private syncBgmLoop(): void {
    const shouldPlay = !this.muted && this.volume > 0.005 && this.bgmEnabled && Boolean(this.ctx);
    if (!shouldPlay) {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      return;
    }
    if (!this.bgmTimer) {
      this.bgmTimer = setInterval(() => this.tickBgmStep(), 240);
    }
  }

  private tickBgmStep(): void {
    if (!this.ctx || this.ctx.state !== 'running' || this.muted || !this.bgmEnabled) return;
    const step = this.bgmStep++;
    const idx = (step >> 1) % BGM_BASS_NOTES.length;

    if (this.inCombat) {
      // Driving tactical synth bass + subtle electronic pulse
      const bassFreq = BGM_BASS_NOTES[idx] * (step % 2 === 0 ? 1 : 2);
      this.playFilteredNote(bassFreq, 0.19, 'sawtooth', 320, 0.032);
      if (step % 2 === 0) {
        this.playTone(96, 34, 0.11, 'sine', 0.042);
      } else {
        this.playNoise(5400, 'highpass', 0.028, 0.012, 0.9);
      }
      if (step % 4 === 3) {
        const arp = BGM_ARP_NOTES[(step >> 2) % BGM_ARP_NOTES.length];
        this.playFilteredNote(arp, 0.18, 'triangle', 1200, 0.016);
      }
    } else if (step % 2 === 0) {
      // Calm futuristic lobby synth ambience
      const arp = BGM_ARP_NOTES[(step >> 1) % BGM_ARP_NOTES.length];
      this.playFilteredNote(arp * 0.5, 0.42, 'sine', 680, 0.02);
      if (step % 8 === 0) {
        this.playFilteredNote(BGM_BASS_NOTES[idx], 0.85, 'triangle', 220, 0.024);
      }
    }
  }

  private playFilteredNote(
    freq: number,
    duration: number,
    type: OscillatorType,
    cutoff: number,
    gainVal: number,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain) return;
    try {
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(gainVal, t0 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    } catch {
      /* Audio synthesis is optional. */
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    baseGain: number,
    delay = 0,
    pan = 0,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(26, freqEnd), t0 + duration);
      gain.gain.setValueAtTime(Math.max(0.0005, baseGain), t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      this.connectOutput(gain, ctx, pan);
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
    pan = 0,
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
      gain.gain.setValueAtTime(Math.max(0.0005, baseGain), t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      src.connect(filter);
      filter.connect(gain);
      this.connectOutput(gain, ctx, pan);
      src.start(t0);
      src.stop(t0 + duration + 0.01);
    } catch {
      /* Audio synthesis is optional. */
    }
  }

  playShot(weapon: WeaponId): void {
    this.syncBgmLoop();
    switch (weapon) {
      case 'rifle':
        this.playNoise(1900, 'bandpass', 0.075, 0.11, 0.9);
        this.playTone(165, 52, 0.088, 'sawtooth', 0.07);
        this.playTone(1450, 720, 0.025, 'triangle', 0.022, 0.02);
        break;
      case 'smg':
        this.playNoise(2650, 'bandpass', 0.048, 0.082, 1.35);
        this.playTone(230, 82, 0.052, 'triangle', 0.058);
        break;
      case 'shotgun':
        this.playNoise(880, 'lowpass', 0.18, 0.17, 0.8);
        this.playTone(104, 32, 0.19, 'sawtooth', 0.12);
        this.playTone(360, 220, 0.05, 'square', 0.028, 0.24);
        this.playNoise(2200, 'bandpass', 0.045, 0.035, 1.8, 0.28);
        break;
      case 'dmr':
        this.playNoise(2800, 'bandpass', 0.11, 0.12, 1.3);
        this.playTone(250, 42, 0.16, 'sawtooth', 0.085);
        this.playTone(1180, 360, 0.11, 'sine', 0.038);
        break;
      case 'revolver':
        this.playNoise(1250, 'lowpass', 0.15, 0.16, 0.95);
        this.playTone(145, 38, 0.17, 'sawtooth', 0.12);
        this.playTone(920, 540, 0.055, 'triangle', 0.04, 0.015);
        break;
      case 'plasma':
        this.playTone(780, 165, 0.13, 'sawtooth', 0.08);
        this.playTone(1420, 420, 0.1, 'sine', 0.055);
        this.playNoise(3200, 'bandpass', 0.07, 0.055, 2.0);
        break;
      case 'minigun':
        this.playNoise(2200, 'bandpass', 0.044, 0.08, 1.05);
        this.playTone(182, 64, 0.048, 'sawtooth', 0.058);
        break;
    }
  }

  playEnemyShot(kind: BotKind, pan = 0): void {
    if (kind === 'phantom') {
      this.playTone(620, 180, 0.1, 'sawtooth', 0.042, 0, pan);
      this.playNoise(2400, 'bandpass', 0.06, 0.035, 1.4, 0, pan);
    } else if (kind === 'heavy') {
      this.playTone(130, 45, 0.14, 'sawtooth', 0.055, 0, pan);
      this.playNoise(900, 'lowpass', 0.1, 0.045, 0.9, 0, pan);
    } else {
      this.playTone(360, 120, 0.075, 'triangle', 0.035, 0, pan);
    }
  }

  playHit(headshot: boolean, lifesteal = false): void {
    const now = performance.now();
    if (now - this.lastHitAt < 36) return;
    this.lastHitAt = now;
    if (headshot) {
      this.playTone(1260, 1560, 0.07, 'sine', 0.07);
      this.playTone(1920, 2280, 0.1, 'triangle', 0.05, 0.018);
    } else {
      this.playTone(lifesteal ? 790 : 680, lifesteal ? 980 : 420, 0.052, 'sine', 0.045);
    }
  }

  playKill(headshot: boolean, streak: number, isHeavy: boolean, pan = 0): void {
    // 3D Spatialized enemy shatter explosion
    this.playNoise(isHeavy ? 620 : 1100, 'lowpass', isHeavy ? 0.22 : 0.13, 0.08, 0.9, 0, pan);
    this.playTone(isHeavy ? 95 : 140, 36, isHeavy ? 0.2 : 0.12, 'sawtooth', 0.06, 0, pan);

    if (headshot) {
      this.playTone(1568, 2093, 0.11, 'sine', 0.055, 0.02);
    }
    if (streak >= 2) {
      const pitchBoost = Math.min(6, streak - 2) * 65;
      this.playTone(587.33 + pitchBoost, 880 + pitchBoost, 0.12, 'triangle', 0.048, 0.05);
      if (streak >= 3) {
        this.playTone(880 + pitchBoost, 1174.66 + pitchBoost, 0.16, 'sine', 0.05, 0.13);
      }
    }
  }

  playInspect(): void {
    this.playTone(340, 520, 0.06, 'triangle', 0.03, 0);
    this.playNoise(2800, 'bandpass', 0.04, 0.025, 1.8, 0.05);
    this.playTone(620, 480, 0.055, 'sine', 0.024, 0.14);
  }

  playUiClick(): void {
    this.playTone(780, 1080, 0.032, 'sine', 0.025);
  }

  playUnlock(): void {
    this.playTone(523.25, 659.25, 0.09, 'triangle', 0.06, 0);
    this.playTone(659.25, 783.99, 0.09, 'triangle', 0.06, 0.08);
    this.playTone(1046.5, 1318.5, 0.18, 'sine', 0.065, 0.16);
  }

  playLockedError(): void {
    this.playTone(210, 140, 0.12, 'sawtooth', 0.055, 0);
    this.playTone(155, 110, 0.14, 'sawtooth', 0.055, 0.09);
  }

  playWeaponSwitch(): void {
    this.playTone(420, 590, 0.045, 'triangle', 0.032);
    this.playNoise(2200, 'bandpass', 0.03, 0.02, 1.6, 0.02);
  }

  playReloadStart(): void {
    this.playTone(280, 170, 0.09, 'triangle', 0.042);
    this.playNoise(1450, 'bandpass', 0.05, 0.035, 1.5, 0.08);
  }

  playReloadDone(): void {
    this.playTone(390, 580, 0.07, 'triangle', 0.042);
    this.playTone(660, 840, 0.06, 'sine', 0.032, 0.05);
  }

  playFootstep(sprint: boolean): void {
    this.playTone(sprint ? 92 : 76, 36, 0.052, 'sine', sprint ? 0.03 : 0.02);
    this.playNoise(380, 'lowpass', 0.038, sprint ? 0.02 : 0.013);
  }

  playJump(): void {
    this.playTone(115, 225, 0.09, 'sine', 0.038);
  }

  playHeal(): void {
    this.playTone(480, 660, 0.12, 'sine', 0.055);
    this.playTone(660, 920, 0.14, 'sine', 0.048, 0.08);
  }

  playPickup(kind: PickupKind): void {
    if (kind === 'medkit') {
      this.playHeal();
    } else {
      this.playTone(440, 590, 0.08, 'triangle', 0.048);
      this.playTone(620, 860, 0.09, 'triangle', 0.042, 0.06);
    }
  }

  playHurt(pan = 0): void {
    this.playTone(108, 42, 0.15, 'sawtooth', 0.065, 0, pan);
    this.playNoise(440, 'lowpass', 0.1, 0.05, 1.0, 0, pan);
  }

  playWaveClear(): void {
    this.playTone(523.25, 530, 0.12, 'triangle', 0.055, 0);
    this.playTone(659.25, 665, 0.12, 'triangle', 0.055, 0.11);
    this.playTone(783.99, 795, 0.14, 'triangle', 0.055, 0.22);
    this.playTone(1046.5, 1060, 0.24, 'sine', 0.06, 0.33);
  }

  dispose(): void {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.compressor = null;
      this.noiseBuffer = null;
    }
  }
}
