import type { WeaponId } from '../shared/weapons.ts';
import type { BotKind, PickupKind } from '../shared/bots.ts';

const BGM_CHORD_ROOTS = [146.83, 130.81, 116.54, 130.81]; // D3 - C3 - Bb2 - C3
const BGM_FIFTHS = [220.0, 196.0, 174.61, 196.0];
const MAX_ACTIVE_VOICES = 26;

function createWarmSaturationCurve(): Float32Array<ArrayBuffer> {
  const samples = 1024;
  const buffer = new ArrayBuffer(samples * 4);
  const curve = new Float32Array(buffer);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / (samples - 1) - 1;
    curve[i] = Math.tanh(x * 1.45);
  }
  return curve;
}

function getAudioContextConstructor(): (new (options?: AudioContextOptions) => AudioContext) | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window & { webkitAudioContext?: typeof AudioContext };
  return window.AudioContext ?? win.webkitAudioContext ?? null;
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private saturator: WaveShaperNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private panBuses: (StereoPannerNode | GainNode)[] = [];
  private whiteNoiseBuffer: AudioBuffer | null = null;
  private brownBlastBuffer: AudioBuffer | null = null;
  private unlockBuffer: AudioBuffer | null = null;

  private unlockedOnce = false;
  private activeVoices = 0;
  private volume = 0.82;
  private muted = false;
  private bgmEnabled = false;
  private inCombat = false;
  private lastHitAt = 0;
  private lastShotAt = 0;
  private bgmTimer: ReturnType<typeof setInterval> | null = null;
  private bgmNextTime = 0;
  private bgmStep = 0;

  private readonly boundUnlock: () => void;
  private readonly boundVisibility: () => void;

  constructor() {
    this.boundUnlock = () => {
      this.unlockAudioFromGesture();
    };
    this.boundVisibility = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        this.bgmNextTime = 0;
      } else if (this.ctx && this.ctx.state !== 'running' && !this.muted) {
        void this.ctx.resume().catch(() => {});
      }
    };

    if (typeof window !== 'undefined') {
      const opts: AddEventListenerOptions = { capture: true, passive: true };
      window.addEventListener('pointerdown', this.boundUnlock, opts);
      window.addEventListener('pointerup', this.boundUnlock, opts);
      window.addEventListener('click', this.boundUnlock, opts);
      window.addEventListener('touchend', this.boundUnlock, opts);
      window.addEventListener('keydown', this.boundUnlock, opts);
      document.addEventListener('visibilitychange', this.boundVisibility);
    }
  }

  setConfig(volume: number, muted: boolean, bgmEnabled = this.bgmEnabled): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.muted = muted;
    this.bgmEnabled = bgmEnabled;
    if (this.masterGain && this.ctx) {
      const target = this.muted ? 0.0001 : Math.max(0.0001, this.volume * 1.15);
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.02);
    }
    this.syncBgmLoop();
  }

  setCombatState(inCombat: boolean): void {
    this.inCombat = inCombat;
    this.syncBgmLoop();
  }

  unlockAudioFromGesture(): void {
    const ctx = this.initGraphIfNeeded();
    if (!ctx) return;

    if (ctx.state !== 'running') {
      void ctx
        .resume()
        .then(() => {
          this.syncBgmLoop();
        })
        .catch(() => {});
    }

    // Play a 1-frame silent buffer once inside a real user gesture to unlock Safari/iOS/Mobile WebAudio
    if (!this.unlockedOnce && this.unlockBuffer) {
      this.unlockedOnce = true;
      try {
        const src = ctx.createBufferSource();
        src.buffer = this.unlockBuffer;
        src.connect(ctx.destination);
        src.start(0);
        src.onended = () => {
          try {
            src.disconnect();
          } catch {
            /* ignore */
          }
        };
      } catch {
        /* ignore */
      }
    }

    this.syncBgmLoop();
  }

  private initGraphIfNeeded(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return null;

    try {
      let ctx: AudioContext;
      try {
        ctx = new AudioCtx({ latencyHint: 'interactive' });
      } catch {
        ctx = new AudioCtx();
      }
      this.ctx = ctx;

      this.compressor = ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -8;
      this.compressor.knee.value = 12;
      this.compressor.ratio.value = 8;
      this.compressor.attack.value = 0.002;
      this.compressor.release.value = 0.12;

      this.masterGain = ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0.0001 : Math.max(0.0001, this.volume * 1.15);

      this.saturator = ctx.createWaveShaper();
      this.saturator.curve = createWarmSaturationCurve();
      this.saturator.oversample = '2x';

      this.sfxGain = ctx.createGain();
      this.sfxGain.gain.value = 1.0;

      this.bgmGain = ctx.createGain();
      this.bgmGain.gain.value = 0.24;

      this.sfxGain.connect(this.saturator);
      this.saturator.connect(this.masterGain);
      this.bgmGain.connect(this.masterGain);
      this.masterGain.connect(this.compressor);
      this.compressor.connect(ctx.destination);

      // 5 Permanent Pre-allocated Spatial Pan Sub-Buses (-0.8, -0.4, 0, +0.4, +0.8) -> Zero per-shot node leak!
      const panPositions = [-0.82, -0.42, 0, 0.42, 0.82];
      this.panBuses = panPositions.map(panVal => {
        if (Math.abs(panVal) > 0.01 && typeof ctx.createStereoPanner === 'function') {
          const p = ctx.createStereoPanner();
          p.pan.value = panVal;
          p.connect(this.sfxGain!);
          return p;
        }
        return this.sfxGain!;
      });

      // 1-sample silent unlock buffer
      this.unlockBuffer = ctx.createBuffer(1, 1, ctx.sampleRate);

      // 1.2s Uniform White Noise Buffer (sampled at random offsets -> zero comb-filtering!)
      const whiteLen = Math.floor(ctx.sampleRate * 1.2);
      const whiteBuf = ctx.createBuffer(1, whiteLen, ctx.sampleRate);
      const whiteData = whiteBuf.getChannelData(0);
      for (let i = 0; i < whiteLen; i++) {
        whiteData[i] = Math.random() * 2 - 1;
      }
      this.whiteNoiseBuffer = whiteBuf;

      // 1.2s Warm Low-Mid Blast Noise Buffer (gives gunshots & explosions real chest punch on all speakers!)
      const blastBuf = ctx.createBuffer(1, whiteLen, ctx.sampleRate);
      const blastData = blastBuf.getChannelData(0);
      let acc = 0;
      let peak = 0.001;
      for (let i = 0; i < whiteLen; i++) {
        const w = Math.random() * 2 - 1;
        acc = (acc + 0.22 * w) * 0.84;
        blastData[i] = acc;
        const abs = Math.abs(acc);
        if (abs > peak) peak = abs;
      }
      const norm = 0.94 / peak;
      for (let i = 0; i < whiteLen; i++) {
        blastData[i] *= norm;
      }
      this.brownBlastBuffer = blastBuf;

      return ctx;
    } catch {
      return null;
    }
  }

  private getPlayableContext(): AudioContext | null {
    if (this.muted || this.volume <= 0.002) return null;
    const ctx = this.initGraphIfNeeded();
    if (!ctx) return null;

    if (ctx.state !== 'running') {
      void ctx.resume().catch(() => {});
      // Do not queue voices onto a frozen clock before first user gesture unlock
      if (!this.unlockedOnce && ctx.currentTime === 0) return null;
      if (this.activeVoices >= 4) return null;
    }

    if (this.activeVoices >= MAX_ACTIVE_VOICES) return null;
    return ctx;
  }

  private getSpatialBus(pan: number): AudioNode {
    if (this.panBuses.length === 5) {
      const clamped = Math.max(-1, Math.min(1, pan));
      const idx = Math.max(0, Math.min(4, Math.round((clamped + 1) * 2)));
      return this.panBuses[idx];
    }
    return this.sfxGain ?? this.ctx!.destination;
  }

  private syncBgmLoop(): void {
    const shouldPlay =
      !this.muted && this.volume > 0.005 && this.bgmEnabled && Boolean(this.ctx);
    if (!shouldPlay) {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      this.bgmNextTime = 0;
      return;
    }
    if (!this.bgmTimer) {
      this.bgmNextTime = 0;
      this.bgmTimer = setInterval(() => this.scheduleBgmLookahead(), 180);
    }
  }

  private scheduleBgmLookahead(): void {
    if (
      !this.ctx ||
      !this.bgmGain ||
      this.ctx.state !== 'running' ||
      this.muted ||
      !this.bgmEnabled ||
      (typeof document !== 'undefined' && document.hidden)
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const stepDur = this.inCombat ? 0.48 : 0.96;
    if (this.bgmNextTime < now || this.bgmNextTime > now + 2.0) {
      this.bgmNextTime = now + 0.05;
    }

    while (this.bgmNextTime < now + 0.36) {
      const step = this.bgmStep++;
      const chordIdx = (step >> 2) % BGM_CHORD_ROOTS.length;
      const root = BGM_CHORD_ROOTS[chordIdx];
      const fifth = BGM_FIFTHS[chordIdx];

      if (this.inCombat) {
        // Warm filtered cyber-bass pulse (smooth 35ms attack -> zero clicking!)
        const octaveMult = step % 2 === 0 ? 0.5 : 1.0;
        this.schedulePadNote(root * octaveMult, this.bgmNextTime, 0.42, 'triangle', 340, 0.18, 0.035);
        if (step % 4 === 0) {
          this.schedulePadNote(fifth, this.bgmNextTime, 1.5, 'sine', 620, 0.11, 0.18);
        }
      } else if (step % 2 === 0) {
        // Calm lush ambient pad in lobby
        this.schedulePadNote(root, this.bgmNextTime, 1.8, 'sine', 480, 0.12, 0.28);
        this.schedulePadNote(fifth, this.bgmNextTime, 1.8, 'triangle', 520, 0.07, 0.32);
      }

      this.bgmNextTime += stepDur;
    }
  }

  private schedulePadNote(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    cutoff: number,
    peakGain: number,
    attackSec: number,
  ): void {
    const ctx = this.ctx;
    if (!ctx || !this.bgmGain) return;
    try {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + attackSec);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.bgmGain);

      osc.onended = () => {
        try {
          osc.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch {
          /* ignore */
        }
      };

      osc.start(startTime);
      osc.stop(startTime + duration + 0.02);
    } catch {
      /* ignore */
    }
  }

  private playTone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType,
    peakGain: number,
    delay = 0,
    pan = 0,
  ): void {
    const ctx = this.getPlayableContext();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + 0.003 + delay;
      const attack = Math.min(0.004, duration * 0.2);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(Math.max(30, freqStart), t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + duration);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(Math.max(0.001, peakGain), t0 + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      osc.connect(gain);
      gain.connect(this.getSpatialBus(pan));

      this.activeVoices++;
      osc.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {
          /* ignore */
        }
      };

      osc.start(t0);
      osc.stop(t0 + duration + 0.015);
    } catch {
      /* ignore */
    }
  }

  private playNoise(
    useBlastBuffer: boolean,
    filterFreq: number,
    filterType: BiquadFilterType,
    duration: number,
    peakGain: number,
    q = 0.9,
    delay = 0,
    pan = 0,
  ): void {
    const ctx = this.getPlayableContext();
    const buf = useBlastBuffer ? this.brownBlastBuffer : this.whiteNoiseBuffer;
    if (!ctx || !buf) return;
    try {
      const t0 = ctx.currentTime + 0.003 + delay;
      const attack = Math.min(0.0025, duration * 0.15);
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(filterFreq, t0);
      filter.Q.setValueAtTime(q, t0);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(Math.max(0.001, peakGain), t0 + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.getSpatialBus(pan));

      this.activeVoices++;
      src.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        try {
          src.disconnect();
          filter.disconnect();
          gain.disconnect();
        } catch {
          /* ignore */
        }
      };

      // Random buffer offset prevents robotic comb-filtering on rapid-fire weapons!
      const maxOffset = Math.max(0, buf.duration - duration - 0.05);
      const offset = maxOffset > 0 ? Math.random() * maxOffset : 0;
      src.start(t0, offset, duration + 0.02);
    } catch {
      /* ignore */
    }
  }

  playShot(weapon: WeaponId): void {
    const now = performance.now();
    if (now - this.lastShotAt < 28) return;
    this.lastShotAt = now;

    // Tiny +/- 4% natural pitch variance keeps automatic gunfire sounding organic & crisp
    const detune = 0.97 + Math.random() * 0.06;

    switch (weapon) {
      case 'rifle':
        this.playNoise(true, 1850 * detune, 'lowpass', 0.095, 0.42, 0.8);
        this.playNoise(false, 2500 * detune, 'bandpass', 0.055, 0.25, 1.1);
        this.playTone(215 * detune, 68, 0.088, 'triangle', 0.32);
        break;
      case 'smg':
        this.playNoise(false, 1950 * detune, 'bandpass', 0.046, 0.26, 1.2);
        this.playNoise(true, 1200 * detune, 'lowpass', 0.055, 0.28, 0.7);
        this.playTone(265 * detune, 96, 0.05, 'triangle', 0.26);
        break;
      case 'shotgun':
        this.playNoise(true, 1300 * detune, 'lowpass', 0.19, 0.62, 0.75);
        this.playNoise(false, 2100, 'bandpass', 0.09, 0.34, 0.9);
        this.playTone(170 * detune, 50, 0.16, 'sawtooth', 0.36);
        // Mechanical pump-action rack ("chk-chk")
        this.playNoise(false, 2800, 'bandpass', 0.04, 0.14, 1.8, 0.2);
        this.playNoise(false, 3300, 'bandpass', 0.045, 0.16, 1.8, 0.28);
        break;
      case 'dmr':
        this.playNoise(true, 2400 * detune, 'lowpass', 0.13, 0.48, 0.85);
        this.playNoise(false, 3200, 'bandpass', 0.075, 0.3, 1.2);
        this.playTone(240 * detune, 58, 0.14, 'sawtooth', 0.32);
        this.playTone(1480 * detune, 390, 0.11, 'sine', 0.18);
        break;
      case 'revolver':
        this.playNoise(true, 1600 * detune, 'lowpass', 0.17, 0.56, 0.85);
        this.playNoise(false, 2600, 'bandpass', 0.07, 0.3, 1.1);
        this.playTone(195 * detune, 56, 0.15, 'sawtooth', 0.36);
        this.playTone(980, 620, 0.055, 'triangle', 0.14, 0.012);
        break;
      case 'plasma':
        this.playTone(860 * detune, 185, 0.13, 'sawtooth', 0.28);
        this.playTone(1540 * detune, 420, 0.11, 'sine', 0.22);
        this.playNoise(false, 2900, 'bandpass', 0.068, 0.22, 1.6);
        break;
      case 'minigun':
        this.playNoise(true, 2100 * detune, 'lowpass', 0.048, 0.34, 0.8);
        this.playTone(225 * detune, 82, 0.046, 'triangle', 0.26);
        break;
    }
  }

  playEnemyShot(kind: BotKind, pan = 0): void {
    if (kind === 'phantom') {
      this.playTone(680, 195, 0.1, 'sawtooth', 0.16, 0, pan);
      this.playNoise(false, 2500, 'bandpass', 0.06, 0.14, 1.3, 0, pan);
    } else if (kind === 'heavy') {
      this.playNoise(true, 950, 'lowpass', 0.12, 0.26, 0.8, 0, pan);
      this.playTone(155, 58, 0.13, 'sawtooth', 0.2, 0, pan);
    } else {
      this.playNoise(false, 1900, 'bandpass', 0.05, 0.14, 1.2, 0, pan);
      this.playTone(390, 135, 0.07, 'triangle', 0.15, 0, pan);
    }
  }

  playHit(headshot: boolean, lifesteal = false): void {
    const now = performance.now();
    if (now - this.lastHitAt < 34) return;
    this.lastHitAt = now;
    if (headshot) {
      this.playTone(1320, 1680, 0.075, 'sine', 0.26);
      this.playTone(1980, 2420, 0.095, 'triangle', 0.2, 0.016);
    } else {
      this.playTone(lifesteal ? 840 : 740, lifesteal ? 1060 : 460, 0.052, 'sine', 0.2);
    }
  }

  playKill(headshot: boolean, streak: number, isHeavy: boolean, pan = 0): void {
    this.playNoise(true, isHeavy ? 850 : 1350, 'lowpass', isHeavy ? 0.22 : 0.14, 0.34, 0.8, 0, pan);
    this.playTone(isHeavy ? 130 : 175, 52, isHeavy ? 0.2 : 0.12, 'triangle', 0.24, 0, pan);

    if (headshot) {
      this.playTone(1568, 2093, 0.11, 'sine', 0.2, 0.02);
    }
    if (streak >= 2) {
      const pitchBoost = Math.min(6, streak - 2) * 65;
      this.playTone(587.33 + pitchBoost, 880 + pitchBoost, 0.12, 'triangle', 0.18, 0.045);
      if (streak >= 3) {
        this.playTone(880 + pitchBoost, 1174.66 + pitchBoost, 0.16, 'sine', 0.18, 0.12);
      }
    }
  }

  playInspect(): void {
    this.playTone(380, 560, 0.06, 'triangle', 0.14, 0);
    this.playNoise(false, 2800, 'bandpass', 0.04, 0.12, 1.6, 0.05);
    this.playTone(640, 490, 0.055, 'sine', 0.12, 0.14);
  }

  playUiClick(): void {
    this.playTone(820, 1140, 0.032, 'sine', 0.12);
  }

  playUnlock(): void {
    this.playTone(523.25, 659.25, 0.09, 'triangle', 0.22, 0);
    this.playTone(659.25, 783.99, 0.09, 'triangle', 0.22, 0.08);
    this.playTone(1046.5, 1318.5, 0.18, 'sine', 0.24, 0.16);
  }

  playLockedError(): void {
    this.playTone(220, 145, 0.12, 'sawtooth', 0.2, 0);
    this.playTone(165, 115, 0.14, 'sawtooth', 0.2, 0.09);
  }

  playWeaponSwitch(): void {
    this.playTone(440, 620, 0.048, 'triangle', 0.15);
    this.playNoise(false, 2400, 'bandpass', 0.032, 0.11, 1.5, 0.018);
  }

  playReloadStart(): void {
    this.playTone(310, 185, 0.09, 'triangle', 0.18);
    this.playNoise(false, 1650, 'bandpass', 0.055, 0.15, 1.4, 0.075);
  }

  playReloadDone(): void {
    this.playTone(420, 620, 0.07, 'triangle', 0.18);
    this.playTone(680, 880, 0.065, 'sine', 0.15, 0.05);
  }

  playFootstep(sprint: boolean): void {
    this.playNoise(true, sprint ? 540 : 420, 'lowpass', 0.048, sprint ? 0.14 : 0.09, 0.7);
    this.playTone(sprint ? 135 : 112, 58, 0.045, 'sine', sprint ? 0.1 : 0.07);
  }

  playJump(): void {
    this.playTone(135, 260, 0.09, 'sine', 0.16);
  }

  playHeal(): void {
    this.playTone(480, 660, 0.12, 'sine', 0.2);
    this.playTone(660, 920, 0.14, 'sine', 0.18, 0.08);
  }

  playPickup(kind: PickupKind): void {
    if (kind === 'medkit') {
      this.playHeal();
    } else {
      this.playTone(460, 620, 0.08, 'triangle', 0.18);
      this.playTone(640, 880, 0.09, 'triangle', 0.16, 0.06);
    }
  }

  playHurt(pan = 0): void {
    this.playNoise(true, 680, 'lowpass', 0.12, 0.28, 0.85, 0, pan);
    this.playTone(145, 58, 0.14, 'sawtooth', 0.22, 0, pan);
  }

  playWaveClear(): void {
    this.playTone(523.25, 530, 0.12, 'triangle', 0.2, 0);
    this.playTone(659.25, 665, 0.12, 'triangle', 0.2, 0.11);
    this.playTone(783.99, 795, 0.14, 'triangle', 0.2, 0.22);
    this.playTone(1046.5, 1060, 0.24, 'sine', 0.22, 0.33);
  }

  dispose(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('pointerdown', this.boundUnlock, true);
      window.removeEventListener('pointerup', this.boundUnlock, true);
      window.removeEventListener('click', this.boundUnlock, true);
      window.removeEventListener('touchend', this.boundUnlock, true);
      window.removeEventListener('keydown', this.boundUnlock, true);
      document.removeEventListener('visibilitychange', this.boundVisibility);
    }
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
      this.sfxGain = null;
      this.bgmGain = null;
      this.saturator = null;
      this.compressor = null;
      this.panBuses = [];
      this.whiteNoiseBuffer = null;
      this.brownBlastBuffer = null;
      this.unlockBuffer = null;
    }
  }
}
