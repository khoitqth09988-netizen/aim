import type { WeaponId } from '../shared/weapons.ts';
import type { BotKind, BotLoadoutId, PickupKind } from '../shared/bots.ts';

const SFX_SAMPLE_RATE = 32000;
const BGM_SAMPLE_RATE = 24000;

type SpatialPrefix =
  | 'enemy_std'
  | 'enemy_sniper'
  | 'enemy_heavy'
  | 'enemy_shotgun'
  | 'enemy_plasma'
  | 'enemy_katana'
  | 'kill_std'
  | 'kill_heavy'
  | 'hurt';

type SfxKey =
  | WeaponId
  | `${SpatialPrefix}_${'l' | 'c' | 'r'}`
  | 'hit_body'
  | 'hit_lifesteal'
  | 'hit_head'
  | 'streak_2'
  | 'streak_3'
  | 'inspect'
  | 'cam_switch'
  | 'ui_click'
  | 'unlock'
  | 'locked_err'
  | 'switch'
  | 'reload_start'
  | 'reload_done'
  | 'step_walk'
  | 'step_sprint'
  | 'jump'
  | 'heal'
  | 'pickup_ammo'
  | 'wave_clear'
  | 'bell'
  | 'present'
  | 'blizzard';

type AudioPool = {
  url: string;
  elements: HTMLAudioElement[];
  cursor: number;
  baseGain: number;
};

// Deterministic fast PRNG so offline synthesis is crisp, repeatable, and fast
let rngSeed = 0x51f3a9d7;
function fastRand(): number {
  rngSeed = (rngSeed * 1664525 + 1013904223) >>> 0;
  return (rngSeed >>> 8) / 8388608 - 1;
}

/**
 * Encodes stereo Float32 [-1, 1] channels into a standard 16-bit PCM RIFF WAVE ArrayBuffer.
 */
export function encodeStereoWav(
  left: Float32Array,
  right: Float32Array,
  sampleRate: number,
): ArrayBuffer {
  const numFrames = Math.min(left.length, right.length);
  const dataBytes = numFrames * 4;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);

  const writeAscii = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); // Linear PCM
  view.setUint16(22, 2, true); // 2 Channels (Stereo)
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 4, true); // ByteRate
  view.setUint16(32, 4, true); // BlockAlign
  view.setUint16(34, 16, true); // 16-bit
  writeAscii(36, 'data');
  view.setUint32(40, dataBytes, true);

  let byteOffset = 44;
  for (let i = 0; i < numFrames; i++) {
    const l = Math.max(-1, Math.min(1, left[i]));
    const r = Math.max(-1, Math.min(1, right[i]));
    view.setInt16(byteOffset, l < 0 ? l * 32768 : l * 32767, true);
    view.setInt16(byteOffset + 2, r < 0 ? r * 32768 : r * 32767, true);
    byteOffset += 4;
  }

  return buffer;
}

function renderMonoToStereoWav(
  durationSec: number,
  sampleRate: number,
  pan: number,
  synthFn: (t: number, i: number, total: number) => number,
): ArrayBuffer {
  const n = Math.max(64, Math.floor(durationSec * sampleRate));
  const left = new Float32Array(n);
  const right = new Float32Array(n);

  // Constant-power stereo panning
  const angle = ((Math.max(-1, Math.min(1, pan)) + 1) * Math.PI) / 4;
  const gainL = Math.cos(angle);
  const gainR = Math.sin(angle);

  // Subtle stereo room ambience delay (11ms offset on opposite channel)
  const roomDelay = Math.floor(sampleRate * 0.011);
  const mono = new Float32Array(n);

  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const envIn = Math.min(1, i / (sampleRate * 0.002));
    const envOut = Math.min(1, (n - 1 - i) / (sampleRate * 0.006));
    mono[i] = Math.tanh(synthFn(t, i, n)) * envIn * envOut;
  }

  for (let i = 0; i < n; i++) {
    const dry = mono[i];
    const room = i >= roomDelay ? mono[i - roomDelay] * 0.16 : 0;
    left[i] = Math.tanh((dry + room) * gainL * 1.18);
    right[i] = Math.tanh((dry - room * 0.7) * gainR * 1.18);
  }

  return encodeStereoWav(left, right, sampleRate);
}

/**
 * Synthesizes high-impact mono waveform samples for each of the 7 weapons (used for WAV encoding & unit tests).
 */
export function synthesizeWeaponPcm(weapon: WeaponId, sampleRate = SFX_SAMPLE_RATE): Float32Array {
  const durations: Record<WeaponId, number> = {
    rifle: 0.21,
    smg: 0.13,
    shotgun: 0.42,
    dmr: 0.32,
    revolver: 0.29,
    plasma: 0.25,
    minigun: 0.12,
  };
  const n = Math.floor(durations[weapon] * sampleRate);
  const out = new Float32Array(n);
  let lp = 0;
  let lp2 = 0;
  let phase1 = 0;
  let phase2 = 0;

  for (let i = 0; i < n; i++) {
    const t = i / sampleRate;
    const white = fastRand();
    let sample = 0;

    switch (weapon) {
      case 'rifle': {
        // AEGIS-IX: Crisp supersonic crack + punchy 5.56/6.8mm chamber thump + mechanical bolt clack
        const freq = 62 + 185 * Math.exp(-t * 36);
        phase1 += (2 * Math.PI * freq) / sampleRate;
        lp = lp * 0.72 + white * 0.28;
        const crack = white * Math.exp(-t * 58) * 1.1;
        const body = lp * Math.exp(-t * 19) * 1.45;
        const punch = Math.sin(phase1) * Math.exp(-t * 24) * 0.95;
        const bolt =
          t > 0.042 ? Math.sin(2 * Math.PI * 2150 * (t - 0.042)) * Math.exp(-(t - 0.042) * 85) * 0.35 : 0;
        sample = (crack + body + punch + bolt) * 1.35;
        break;
      }
      case 'smg': {
        // SPECTRE-MP9: Tight carbon-suppressed tactical snap ("thwip-thump")
        const freq = 92 + 220 * Math.exp(-t * 52);
        phase1 += (2 * Math.PI * freq) / sampleRate;
        lp = lp * 0.82 + white * 0.18;
        const baffle = lp * Math.exp(-t * 38) * 1.5;
        const snap = (white - lp) * Math.exp(-t * 75) * 0.65;
        const bolt = Math.sin(phase1) * Math.exp(-t * 34) * 0.95;
        sample = (baffle + snap + bolt) * 1.3;
        break;
      }
      case 'shotgun': {
        // HYDRA-12: Thunderous 12-gauge double-barrel cannon + crisp pump-action "chk-chk"
        const freq = 42 + 135 * Math.exp(-t * 22);
        phase1 += (2 * Math.PI * freq) / sampleRate;
        lp = lp * 0.84 + white * 0.16;
        const boom = lp * Math.exp(-t * 11.5) * 2.1;
        const shred = white * Math.exp(-t * 28) * 0.95;
        const sub = Math.sin(phase1) * Math.exp(-t * 14) * 1.15;
        let pump = 0;
        if (t > 0.21 && t < 0.27) {
          const pt = t - 0.21;
          pump = (white * 0.6 + Math.sin(2 * Math.PI * 2400 * pt) * 0.4) * Math.exp(-pt * 55) * 0.55;
        } else if (t >= 0.29 && t < 0.37) {
          const pt = t - 0.29;
          pump = (white * 0.6 + Math.sin(2 * Math.PI * 3100 * pt) * 0.4) * Math.exp(-pt * 50) * 0.62;
        }
        sample = (boom + shred + sub + pump) * 1.4;
        break;
      }
      case 'dmr': {
        // VORTEX-SR: High-velocity electromagnetic rail-sniper whip + deep cannon echo
        const freq = 52 + 210 * Math.exp(-t * 28);
        const railFreq = 340 + 2400 * Math.exp(-t * 24);
        phase1 += (2 * Math.PI * freq) / sampleRate;
        phase2 += (2 * Math.PI * railFreq) / sampleRate;
        lp = lp * 0.74 + white * 0.26;
        const crack = white * Math.exp(-t * 44) * 1.2;
        const body = lp * Math.exp(-t * 14) * 1.4;
        const railWhip = Math.sin(phase2) * Math.exp(-t * 20) * 0.58;
        const sub = Math.sin(phase1) * Math.exp(-t * 16) * 0.95;
        sample = (crack + body + railWhip + sub) * 1.35;
        break;
      }
      case 'revolver': {
        // JUDGE-500: Heavy .500 Magnum hand-cannon blast + metallic cylinder ring
        const freq = 50 + 175 * Math.exp(-t * 26);
        phase1 += (2 * Math.PI * freq) / sampleRate;
        lp = lp * 0.78 + white * 0.22;
        const blast = lp * Math.exp(-t * 14.5) * 1.85;
        const crack = white * Math.exp(-t * 48) * 1.05;
        const punch = Math.sin(phase1) * Math.exp(-t * 18) * 1.1;
        const ring =
          (Math.sin(2 * Math.PI * 1140 * t) + 0.5 * Math.sin(2 * Math.PI * 1720 * t)) *
          Math.exp(-t * 26) *
          0.26;
        sample = (blast + crack + punch + ring) * 1.4;
        break;
      }
      case 'plasma': {
        // HELIOS-PLASMA: Magnetic plasma discharge + dual harmonic sweep + ionized crackle
        const f1 = 165 + 920 * Math.exp(-t * 18);
        const f2 = 330 + 1840 * Math.exp(-t * 21);
        phase1 += (2 * Math.PI * f1) / sampleRate;
        phase2 += (2 * Math.PI * f2) / sampleRate;
        lp2 = lp2 * 0.6 + white * 0.4;
        const beam = (Math.sin(phase1) * 0.75 + Math.sin(phase2) * 0.48) * Math.exp(-t * 12);
        const zap = (white - lp2) * Math.exp(-t * 26) * 0.75;
        sample = (beam + zap) * 1.25;
        break;
      }
      case 'minigun': {
        // VULCAN-X6: Ferocious 6-barrel rotary gatling burst + turbine harmonic
        const freq = 78 + 195 * Math.exp(-t * 48);
        phase1 += (2 * Math.PI * freq) / sampleRate;
        lp = lp * 0.75 + white * 0.25;
        const bark = lp * Math.exp(-t * 32) * 1.55;
        const crack = white * Math.exp(-t * 68) * 0.85;
        const thump = Math.sin(phase1) * Math.exp(-t * 34) * 0.95;
        const motor = Math.sin(2 * Math.PI * 185 * t) * Math.exp(-t * 22) * 0.28;
        sample = (bark + crack + thump + motor) * 1.32;
        break;
      }
    }

    const fadeIn = Math.min(1, i / (sampleRate * 0.0018));
    const fadeOut = Math.min(1, (n - 1 - i) / (sampleRate * 0.005));
    out[i] = Math.tanh(sample) * fadeIn * fadeOut;
  }

  return out;
}

/**
 * Synthesizes an exact 8.0-second seamlessly looping stereo cyber-tactical soundtrack (120 BPM, 4 bars).
 */
export function synthesizeBgmLoopWav(combat: boolean, sampleRate = BGM_SAMPLE_RATE): ArrayBuffer {
  const loopSec = 8.0; // 4 bars at 120 BPM (0.5s beat, 0.125s 16th note) -> exact integer frames!
  const totalFrames = Math.floor(loopSec * sampleRate);
  const left = new Float32Array(totalFrames);
  const right = new Float32Array(totalFrames);

  // D-minor cyber progression across 4 bars (2.0s per bar): Dm -> Bb -> Gm -> A
  const bassRoots = [73.42, 58.27, 49.0, 55.0];
  const padTriads: readonly [number, number, number][] = [
    [146.83, 174.61, 220.0], // Dm
    [116.54, 146.83, 174.61], // Bb
    [196.0, 233.08, 293.66], // Gm
    [164.81, 220.0, 277.18], // A
  ];
  const arpScale = [293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63, 261.63];

  let hatLp = 0;

  for (let i = 0; i < totalFrames; i++) {
    const t = i / sampleRate;
    const bar = Math.min(3, Math.floor(t / 2.0));
    const barT = t - bar * 2.0;
    const beatT = t % 0.5;
    const beatIndex = Math.floor(t / 0.5);
    const step16 = Math.floor(t / 0.125);
    const stepT = t % 0.125;

    const root = bassRoots[bar];
    const chord = padTriads[bar];

    // Smooth bar envelope so chord transitions never click
    const barEnv = Math.sin(Math.min(1, barT / 0.08) * (Math.PI / 2)) *
      Math.sin(Math.min(1, (2.0 - barT) / 0.08) * (Math.PI / 2));

    // Lush Stereo Detuned Cyber Pad
    let padL = 0;
    let padR = 0;
    for (let c = 0; c < 3; c++) {
      const f = chord[c];
      padL += Math.sin(2 * Math.PI * (f * 0.998) * t + c) * 0.12;
      padR += Math.sin(2 * Math.PI * (f * 1.002) * t + c * 1.7) * 0.12;
    }
    padL *= barEnv;
    padR *= barEnv;

    if (!combat) {
      // Atmospheric Command-Deck Lobby BGM: Deep sub-bass + warm pad + crystalline stereo arp
      const sub = Math.sin(2 * Math.PI * root * t) * 0.24 * barEnv;
      const arpNote = arpScale[step16 % arpScale.length] * (bar === 3 && step16 % 4 === 3 ? 1.06 : 1);
      const arpEnv = Math.exp(-stepT * 14) * Math.min(1, stepT / 0.005);
      const arp = Math.sin(2 * Math.PI * arpNote * t) * arpEnv * 0.14;
      const panL = step16 % 2 === 0 ? 1.0 : 0.45;
      const panR = step16 % 2 === 0 ? 0.45 : 1.0;

      left[i] = Math.tanh((sub + padL + arp * panL) * 1.15);
      right[i] = Math.tanh((sub + padR + arp * panR) * 1.15);
    } else {
      // High-Energy 120 BPM Combat Synthwave Track: Kick + Snare + Driving Bass + Lead Arp
      // 1. Electronic Punch Kick on every beat (0.5s)
      const kickPhase = 2 * Math.PI * (46 * beatT + 3.2 * (1 - Math.exp(-beatT * 38)));
      const kick = Math.sin(kickPhase) * Math.exp(-beatT * 11) * 0.48;

      // 2. Crisp Electronic Snare on beats 2 & 4 + 16th Hi-Hat groove
      const white = fastRand();
      hatLp = hatLp * 0.55 + white * 0.45;
      const hiPass = white - hatLp;
      let drums = hiPass * Math.exp(-stepT * 42) * (step16 % 2 === 1 ? 0.14 : 0.06);
      if (beatIndex % 2 === 1) {
        drums += (white * 0.65 + Math.sin(2 * Math.PI * 185 * beatT) * 0.35) * Math.exp(-beatT * 18) * 0.28;
      }

      // 3. Driving 8th-note Octave Cyber-Bassline (rich filtered sawtooth harmonics)
      const eighthT = t % 0.25;
      const bassFreq = root * (Math.floor(t / 0.25) % 2 === 1 ? 2 : 1);
      const bassEnv = Math.exp(-eighthT * 7.5) * Math.min(1, eighthT / 0.004);
      const bass =
        (Math.sin(2 * Math.PI * bassFreq * t) * 0.65 +
          Math.sin(4 * Math.PI * bassFreq * t) * 0.28 +
          Math.sin(6 * Math.PI * bassFreq * t) * 0.12) *
        bassEnv *
        0.34;

      // 4. Stereo Tactical Lead Arpeggio
      const arpFreq = arpScale[(step16 + bar * 2) % arpScale.length];
      const arpEnv = Math.exp(-stepT * 16) * Math.min(1, stepT / 0.004);
      const arp =
        (Math.sin(2 * Math.PI * arpFreq * t) + 0.35 * Math.sin(4 * Math.PI * arpFreq * t)) *
        arpEnv *
        0.15;
      const arpL = step16 % 2 === 0 ? arp : arp * 0.4;
      const arpR = step16 % 2 === 1 ? arp : arp * 0.4;

      left[i] = Math.tanh((kick + drums + bass + padL * 0.75 + arpL) * 1.18);
      right[i] = Math.tanh((kick + drums + bass + padR * 0.75 + arpR) * 1.18);
    }
  }

  // Smooth 12ms crossfade at loop boundary so wrap-around is 100% seamless
  const fadeFrames = Math.floor(sampleRate * 0.012);
  for (let i = 0; i < fadeFrames; i++) {
    const alpha = i / fadeFrames;
    left[i] *= alpha;
    right[i] *= alpha;
    left[totalFrames - 1 - i] *= alpha;
    right[totalFrames - 1 - i] *= alpha;
  }

  return encodeStereoWav(left, right, sampleRate);
}

export class SoundEngine {
  private pools = new Map<SfxKey, AudioPool>();
  private bgmLobbyEl: HTMLAudioElement | null = null;
  private bgmCombatEl: HTMLAudioElement | null = null;
  private bgmLobbyUrl = '';
  private bgmCombatUrl = '';
  private built = false;

  private volume = 0.85;
  private muted = false;
  private bgmEnabled = true;
  private inCombat = false;
  private lastHitAt = 0;
  public lastShotAt = 0;

  private readonly boundUnlock: () => void;
  private readonly boundVisibility: () => void;

  constructor() {
    this.boundUnlock = () => {
      this.unlockAudioFromGesture();
    };
    this.boundVisibility = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        this.bgmLobbyEl?.pause();
        this.bgmCombatEl?.pause();
      } else {
        this.syncBgmPlayback();
      }
    };

    if (typeof window !== 'undefined') {
      // Listen specifically to trusted user-activation events that browsers accept for audio playback
      const opts: AddEventListenerOptions = { capture: true, passive: true };
      window.addEventListener('click', this.boundUnlock, opts);
      window.addEventListener('pointerup', this.boundUnlock, opts);
      window.addEventListener('touchend', this.boundUnlock, opts);
      window.addEventListener('keydown', this.boundUnlock, opts);
      document.addEventListener('visibilitychange', this.boundVisibility);

      // Switch iOS 17+ Safari AudioSession from ringer/ambient to media playback if supported
      const nav = navigator as Navigator & { audioSession?: { type: string } };
      if (nav.audioSession) {
        try {
          nav.audioSession.type = 'playback';
        } catch {
          /* ignore */
        }
      }
    }
  }

  private ensureBuilt(): boolean {
    if (this.built) return true;
    if (
      typeof window === 'undefined' ||
      typeof Audio === 'undefined' ||
      typeof URL === 'undefined' ||
      typeof URL.createObjectURL !== 'function'
    ) {
      return false;
    }

    try {
      // NOTE: this.built is intentionally NOT set here. It is only committed to
      // true AFTER every pool and BGM element is registered successfully. If we
      // set it up front and any synthesis throws, the engine would be stuck with
      // built=true but empty pools — every later ensureBuilt() would short-circuit
      // to true without rebuilding, and triggerClip() would silently find no pool
      // and never play audio (a silent, permanent "audio lost" failure).

      const registerMono = (
        key: SfxKey,
        voices: number,
        baseGain: number,
        durationSec: number,
        pan: number,
        fn: (t: number) => number,
      ) => {
        const wav = renderMonoToStereoWav(durationSec, SFX_SAMPLE_RATE, pan, fn);
        this.registerWavPool(key, wav, voices, baseGain);
      };

      const registerSpatialTriplet = (
        prefix: SpatialPrefix,
        voices: number,
        baseGain: number,
        durationSec: number,
        fn: (t: number) => number,
      ) => {
        registerMono(`${prefix}_l` as SfxKey, voices, baseGain, durationSec, -0.78, fn);
        registerMono(`${prefix}_c` as SfxKey, voices, baseGain, durationSec, 0, fn);
        registerMono(`${prefix}_r` as SfxKey, voices, baseGain, durationSec, 0.78, fn);
      };

      // 1. Register all 7 distinct studio-synthesized weapon gunshots
      const weaponVoices: Record<WeaponId, [number, number]> = {
        rifle: [6, 0.92],
        smg: [7, 0.85],
        shotgun: [4, 1.0],
        dmr: [4, 0.96],
        revolver: [4, 0.98],
        plasma: [6, 0.9],
        minigun: [8, 0.82],
      };
      const weapons: WeaponId[] = [
        'rifle',
        'smg',
        'shotgun',
        'dmr',
        'revolver',
        'plasma',
        'minigun',
      ];
      for (const w of weapons) {
        const mono = synthesizeWeaponPcm(w, SFX_SAMPLE_RATE);
        const wav = renderMonoToStereoWav(
          mono.length / SFX_SAMPLE_RATE,
          SFX_SAMPLE_RATE,
          0,
          (_t, idx) => mono[Math.min(mono.length - 1, idx)],
        );
        const [vCount, bGain] = weaponVoices[w];
        this.registerWavPool(w, wav, vCount, bGain);
      }

      // 2. Spatialized Enemy Attacks (6 Guns + Cyber-Katana Melee Slash — Left / Center / Right)
      registerSpatialTriplet('enemy_std', 3, 0.58, 0.1, t => {
        const f = 140 + 320 * Math.exp(-t * 38);
        return (Math.sin(2 * Math.PI * f * t) * 0.7 + fastRand() * 0.45) * Math.exp(-t * 28);
      });
      registerSpatialTriplet('enemy_sniper', 2, 0.68, 0.15, t => {
        const f = 190 + 680 * Math.exp(-t * 30);
        return (Math.sin(2 * Math.PI * f * t) * 0.75 + fastRand() * 0.5) * Math.exp(-t * 20);
      });
      registerSpatialTriplet('enemy_heavy', 3, 0.74, 0.17, t => {
        const f = 58 + 140 * Math.exp(-t * 24);
        return (Math.sin(2 * Math.PI * f * t) * 0.85 + fastRand() * 0.65) * Math.exp(-t * 17);
      });
      registerSpatialTriplet('enemy_shotgun', 2, 0.74, 0.18, t => {
        const f = 68 + 165 * Math.exp(-t * 26);
        return (Math.sin(2 * Math.PI * f * t) * 0.8 + fastRand() * 0.8) * Math.exp(-t * 16);
      });
      registerSpatialTriplet('enemy_plasma', 3, 0.66, 0.16, t => {
        const sweep = 980 - 660 * (t / 0.16);
        return (
          (Math.sin(2 * Math.PI * sweep * t) * 0.72 + Math.sin(2 * Math.PI * sweep * 1.5 * t) * 0.35) *
          Math.exp(-t * 19)
        );
      });
      registerSpatialTriplet('enemy_katana', 3, 0.82, 0.22, t => {
        const whoosh = fastRand() * Math.sin(Math.min(1, t / 0.08) * Math.PI) * 0.7;
        const bladeRing =
          (Math.sin(2 * Math.PI * 1840 * t) * 0.55 + Math.sin(2 * Math.PI * 2760 * t) * 0.35) *
          Math.exp(-t * 18);
        return (whoosh + bladeRing) * Math.exp(-t * 9);
      });

      // 3. Crisp Hitmarkers & 3D Kill Explosions + Streak Stingers
      registerMono('hit_body', 5, 0.68, 0.065, 0, t => {
        return (
          (Math.sin(2 * Math.PI * 820 * t) * 0.6 + fastRand() * 0.45) * Math.exp(-t * 52) * 1.2
        );
      });
      registerMono('hit_lifesteal', 5, 0.7, 0.08, 0, t => {
        const f = 780 + 420 * (t / 0.08);
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 36) * 1.1;
      });
      registerMono('hit_head', 4, 0.86, 0.13, 0, t => {
        const ding =
          Math.sin(2 * Math.PI * 1480 * t) * 0.65 + Math.sin(2 * Math.PI * 2220 * t) * 0.55;
        return (ding + fastRand() * Math.exp(-t * 80) * 0.5) * Math.exp(-t * 24) * 1.15;
      });

      registerSpatialTriplet('kill_std', 3, 0.78, 0.22, t => {
        const f = 52 + 135 * Math.exp(-t * 20);
        return (Math.sin(2 * Math.PI * f * t) * 0.8 + fastRand() * 0.75) * Math.exp(-t * 14);
      });
      registerSpatialTriplet('kill_heavy', 2, 0.9, 0.32, t => {
        const f = 42 + 110 * Math.exp(-t * 14);
        return (Math.sin(2 * Math.PI * f * t) * 0.95 + fastRand() * 0.85) * Math.exp(-t * 9.5);
      });

      registerMono('streak_2', 2, 0.68, 0.22, 0, t => {
        const f = t < 0.09 ? 587.33 : 880.0;
        const localT = t < 0.09 ? t : t - 0.09;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-localT * 16) * 0.9;
      });
      registerMono('streak_3', 2, 0.76, 0.34, 0, t => {
        const f = t < 0.09 ? 659.25 : t < 0.18 ? 880.0 : 1174.66;
        const localT = t < 0.09 ? t : t < 0.18 ? t - 0.09 : t - 0.18;
        return (
          (Math.sin(2 * Math.PI * f * t) * 0.75 + Math.sin(4 * Math.PI * f * t) * 0.25) *
          Math.exp(-localT * 14)
        );
      });

      registerSpatialTriplet('hurt', 3, 0.8, 0.18, t => {
        const f = 55 + 115 * Math.exp(-t * 22);
        return (Math.sin(2 * Math.PI * f * t) * 0.85 + fastRand() * 0.6) * Math.exp(-t * 18);
      });

      // 4. Weapon Handling, Movement & Tactical UI Sounds
      registerMono('inspect', 2, 0.62, 0.26, 0, t => {
        if (t < 0.1) {
          return (
            (Math.sin(2 * Math.PI * (420 + t * 1800) * t) * 0.5 + fastRand() * 0.35) *
            Math.exp(-t * 28)
          );
        }
        const t2 = t - 0.12;
        if (t2 > 0) {
          return Math.sin(2 * Math.PI * 1280 * t2) * Math.exp(-t2 * 32) * 0.65;
        }
        return 0;
      });

      registerMono('cam_switch', 3, 0.56, 0.09, 0, t => {
        const f = t < 0.045 ? 740 + t * 3600 : 1220;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 36) * 0.85;
      });

      registerMono('ui_click', 3, 0.52, 0.045, 0, t => {
        return Math.sin(2 * Math.PI * (920 + t * 4200) * t) * Math.exp(-t * 70);
      });

      registerMono('unlock', 2, 0.8, 0.38, 0, t => {
        const f = t < 0.1 ? 523.25 : t < 0.2 ? 659.25 : 1046.5;
        const lt = t < 0.1 ? t : t < 0.2 ? t - 0.1 : t - 0.2;
        return (
          (Math.sin(2 * Math.PI * f * t) * 0.75 + Math.sin(4 * Math.PI * f * t) * 0.25) *
          Math.exp(-lt * 12)
        );
      });

      registerMono('locked_err', 2, 0.72, 0.26, 0, t => {
        const f = t < 0.12 ? 195 : 138;
        return Math.sin(2 * Math.PI * f * t + Math.sin(2 * Math.PI * f * 2 * t) * 0.6) * Math.exp(-(t % 0.12) * 14);
      });

      registerMono('switch', 3, 0.58, 0.085, 0, t => {
        return (
          (Math.sin(2 * Math.PI * (480 + t * 2400) * t) * 0.6 + fastRand() * 0.4) *
          Math.exp(-t * 42)
        );
      });

      registerMono('reload_start', 2, 0.68, 0.18, 0, t => {
        const magOut = Math.sin(2 * Math.PI * (340 - t * 900) * t) * Math.exp(-t * 24) * 0.7;
        const clack =
          t > 0.08 ? (fastRand() * 0.6 + Math.sin(2 * Math.PI * 1650 * t) * 0.4) * Math.exp(-(t - 0.08) * 45) : 0;
        return magOut + clack;
      });

      registerMono('reload_done', 2, 0.74, 0.18, 0, t => {
        const lockIn = Math.sin(2 * Math.PI * 520 * t) * Math.exp(-t * 32) * 0.7;
        const boltSnap =
          t > 0.06
            ? (fastRand() * 0.5 + Math.sin(2 * Math.PI * 1920 * (t - 0.06)) * 0.55) *
              Math.exp(-(t - 0.06) * 38)
            : 0;
        return lockIn + boltSnap;
      });

      registerMono('step_walk', 3, 0.42, 0.075, 0, t => {
        return (Math.sin(2 * Math.PI * (115 - t * 650) * t) * 0.7 + fastRand() * 0.4) * Math.exp(-t * 44);
      });
      registerMono('step_sprint', 3, 0.52, 0.08, 0, t => {
        return (Math.sin(2 * Math.PI * (140 - t * 800) * t) * 0.75 + fastRand() * 0.5) * Math.exp(-t * 40);
      });
      registerMono('jump', 2, 0.55, 0.11, 0, t => {
        return Math.sin(2 * Math.PI * (140 + t * 1100) * t) * Math.exp(-t * 26);
      });
      registerMono('heal', 2, 0.72, 0.28, 0, t => {
        const f = t < 0.12 ? 523.25 : 783.99;
        const lt = t < 0.12 ? t : t - 0.12;
        return Math.sin(2 * Math.PI * f * t) * Math.exp(-lt * 14);
      });
      registerMono('pickup_ammo', 2, 0.72, 0.22, 0, t => {
        const f = t < 0.09 ? 440 : 659.25;
        const lt = t < 0.09 ? t : t - 0.09;
        return (Math.sin(2 * Math.PI * f * t) * 0.7 + fastRand() * 0.25) * Math.exp(-lt * 18);
      });
      registerMono('wave_clear', 1, 0.82, 0.55, 0, t => {
        const f = t < 0.12 ? 523.25 : t < 0.24 ? 659.25 : t < 0.36 ? 783.99 : 1046.5;
        const lt = t % 0.12;
        return (
          (Math.sin(2 * Math.PI * f * t) * 0.75 + Math.sin(4 * Math.PI * f * t) * 0.25) *
          Math.exp(-lt * 8.5)
        );
      });

      // 6. Christmas Event SFX — Temple Bell, Gift Powerup, Blizzard Wind
      registerMono('bell', 2, 0.85, 0.9, 0, t => {
        const strike = t < 0.04 ? fastRand() * 0.5 : 0;
        const base = 659.25;
        const over = 987.77;
        const lt = t < 0.04 ? t : t - 0.04;
        const decay = Math.exp(-lt * 4.5);
        return (
          (Math.sin(2 * Math.PI * base * t) * 0.7 +
            Math.sin(2 * Math.PI * over * t) * 0.35 +
            strike) *
          decay
        );
      });
      registerMono('present', 2, 0.78, 0.34, 0, t => {
        const f = t < 0.1 ? 523.25 : t < 0.2 ? 783.99 : 1046.5;
        const lt = t < 0.1 ? t : t < 0.2 ? t - 0.1 : t - 0.2;
        return (
          (Math.sin(2 * Math.PI * f * t) * 0.7 + fastRand() * 0.25) * Math.exp(-lt * 13)
        );
      });
      registerMono('blizzard', 1, 0.32, 1.2, 0, t => {
        // Low wind howl with swirling noise bursts
        const wind =
          (Math.sin(2 * Math.PI * (70 + 28 * Math.sin(t * 1.4)) * t) * 0.5 + fastRand() * 0.55) *
          0.6;
        return wind * (0.6 + 0.4 * Math.sin(t * 3.2));
      });

      // 5. Build Dual Seamless Looping Cyber-Synth Background Music Tracks (Lobby & Combat)
      const lobbyWav = synthesizeBgmLoopWav(false, BGM_SAMPLE_RATE);
      const combatWav = synthesizeBgmLoopWav(true, BGM_SAMPLE_RATE);
      this.bgmLobbyUrl = URL.createObjectURL(new Blob([lobbyWav], { type: 'audio/wav' }));
      this.bgmCombatUrl = URL.createObjectURL(new Blob([combatWav], { type: 'audio/wav' }));

      this.bgmLobbyEl = new Audio(this.bgmLobbyUrl);
      this.bgmLobbyEl.loop = true;
      this.bgmLobbyEl.preload = 'auto';

      this.bgmCombatEl = new Audio(this.bgmCombatUrl);
      this.bgmCombatEl.loop = true;
      this.bgmCombatEl.preload = 'auto';

      // Only now — after every SFX pool and both BGM loops are registered —
      // commit the engine as "built". See the note at the top of this try block.
      this.built = true;
      return true;
    } catch {
      this.built = false;
      return false;
    }
  }

  private registerWavPool(
    key: SfxKey,
    wavBuffer: ArrayBuffer,
    voices: number,
    baseGain: number,
  ): void {
    const url = URL.createObjectURL(new Blob([wavBuffer], { type: 'audio/wav' }));
    const elements: HTMLAudioElement[] = [];
    for (let i = 0; i < voices; i++) {
      const el = new Audio(url);
      el.preload = 'auto';
      elements.push(el);
    }
    this.pools.set(key, { url, elements, cursor: 0, baseGain });
  }

  private triggerClip(key: SfxKey, gainScale = 1.0, rateJitter = 0): void {
    if (this.muted || this.volume <= 0.005) return;
    if (!this.ensureBuilt()) return;
    let pool = this.pools.get(key);
    // Defensive self-heal: if the engine reports built but a specific pool is
    // missing (e.g. a prior partial build left built=true with empty pools),
    // force a rebuild so audio can never get permanently stuck silently.
    if (!pool || pool.elements.length === 0) {
      this.built = false;
      if (!this.ensureBuilt()) return;
      pool = this.pools.get(key);
      if (!pool || pool.elements.length === 0) return;
    }

    const el = pool.elements[pool.cursor];
    pool.cursor = (pool.cursor + 1) % pool.elements.length;

    try {
      el.pause();
      el.currentTime = 0;
      el.volume = Math.max(0, Math.min(1, this.volume * pool.baseGain * gainScale));
      if (rateJitter > 0) {
        el.playbackRate = 1 + (Math.random() * 2 - 1) * rateJitter;
      }
      const p = el.play();
      if (p && typeof p.catch === 'function') {
        // Rejection here is usually the browser autoplay policy (no user gesture
        // yet). That is handled by unlockAudioFromGesture() on the next real
        // gesture — we deliberately do NOT reset `built` here, as doing so on
        // every rejection would force a costly full WAV re-synthesis storm.
        p.catch(() => {});
      }
    } catch {
      /* ignore */
    }
  }

  private triggerSpatial(prefix: SpatialPrefix, pan: number, gainScale = 1.0): void {
    const suffix = pan < -0.25 ? 'l' : pan > 0.25 ? 'r' : 'c';
    this.triggerClip(`${prefix}_${suffix}` as SfxKey, gainScale, 0.04);
  }

  private syncBgmPlayback(): void {
    if (!this.built) return;
    const lobby = this.bgmLobbyEl;
    const combat = this.bgmCombatEl;
    if (!lobby || !combat) return;

    const shouldPlay =
      !this.muted &&
      this.bgmEnabled &&
      this.volume > 0.005 &&
      (typeof document === 'undefined' || !document.hidden);

    if (!shouldPlay) {
      lobby.pause();
      combat.pause();
      return;
    }

    lobby.volume = Math.max(0, Math.min(1, this.volume * 0.36));
    combat.volume = Math.max(0, Math.min(1, this.volume * 0.42));

    const active = this.inCombat ? combat : lobby;
    const inactive = this.inCombat ? lobby : combat;

    if (!inactive.paused) {
      inactive.pause();
    }
    if (active.paused) {
      const p = active.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
  }

  setConfig(volume: number, muted: boolean, bgmEnabled = this.bgmEnabled): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.muted = muted;
    this.bgmEnabled = bgmEnabled;
    if (!this.muted && this.bgmEnabled) {
      this.ensureBuilt();
    }
    this.syncBgmPlayback();
  }

  setCombatState(inCombat: boolean): void {
    this.inCombat = inCombat;
    this.syncBgmPlayback();
  }

  unlockAudioFromGesture(): void {
    if (!this.ensureBuilt()) return;
    this.syncBgmPlayback();
  }

  playShot(weapon: WeaponId): void {
    const now = performance.now();
    if (now - this.lastShotAt < 25) return;
    this.lastShotAt = now;
    this.triggerClip(weapon, 1.0, 0.04);
  }

  playEnemyShot(kind: BotKind, pan = 0): void {
    if (kind === 'ronin') {
      this.triggerSpatial('enemy_katana', pan);
    } else if (kind === 'phantom') {
      this.triggerSpatial('enemy_sniper', pan);
    } else if (kind === 'heavy') {
      this.triggerSpatial('enemy_heavy', pan);
    } else {
      this.triggerSpatial('enemy_std', pan);
    }
  }

  playEnemyAttack(loadout: BotLoadoutId, pan = 0): void {
    if (loadout === 'katana') {
      this.triggerSpatial('enemy_katana', pan);
    } else if (loadout === 'shotgun') {
      this.triggerSpatial('enemy_shotgun', pan);
    } else if (loadout === 'dmr') {
      this.triggerSpatial('enemy_sniper', pan);
    } else if (loadout === 'plasma') {
      this.triggerSpatial('enemy_plasma', pan);
    } else if (loadout === 'revolver') {
      this.triggerSpatial('enemy_heavy', pan, 0.88);
    } else {
      this.triggerSpatial('enemy_std', pan, loadout === 'smg' ? 0.85 : 1.0);
    }
  }

  playCameraSwitch(): void {
    this.triggerClip('cam_switch');
  }

  playHit(headshot: boolean, lifesteal = false): void {
    const now = performance.now();
    if (now - this.lastHitAt < 32) return;
    this.lastHitAt = now;
    if (headshot) {
      this.triggerClip('hit_head');
    } else {
      this.triggerClip(lifesteal ? 'hit_lifesteal' : 'hit_body');
    }
  }

  playKill(headshot: boolean, streak: number, isHeavy: boolean, pan = 0): void {
    this.triggerSpatial(isHeavy ? 'kill_heavy' : 'kill_std', pan);
    if (headshot) {
      this.triggerClip('hit_head', 0.85);
    }
    if (streak === 2) {
      this.triggerClip('streak_2');
    } else if (streak >= 3) {
      this.triggerClip('streak_3');
    }
  }

  playInspect(): void {
    this.triggerClip('inspect');
  }

  playUiClick(): void {
    this.triggerClip('ui_click');
  }

  playUnlock(): void {
    this.triggerClip('unlock');
  }

  playLockedError(): void {
    this.triggerClip('locked_err');
  }

  playWeaponSwitch(): void {
    this.triggerClip('switch');
  }

  playReloadStart(): void {
    this.triggerClip('reload_start');
  }

  playReloadDone(): void {
    this.triggerClip('reload_done');
  }

  playFootstep(sprint: boolean): void {
    this.triggerClip(sprint ? 'step_sprint' : 'step_walk', 1.0, 0.06);
  }

  playJump(): void {
    this.triggerClip('jump');
  }

  playHeal(): void {
    this.triggerClip('heal');
  }

  playPickup(kind: PickupKind): void {
    if (kind === 'medkit') {
      this.triggerClip('heal');
    } else if (kind === 'present') {
      this.triggerClip('present');
    } else {
      this.triggerClip('pickup_ammo');
    }
  }

  playHurt(pan = 0): void {
    this.triggerSpatial('hurt', pan);
  }

  playWaveClear(): void {
    this.triggerClip('wave_clear');
  }

  playBell(): void {
    this.triggerClip('bell');
  }

  playPresent(): void {
    this.triggerClip('present');
  }

  playBlizzard(): void {
    this.triggerClip('blizzard', 0.8, 0.0);
  }

  dispose(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('click', this.boundUnlock, true);
      window.removeEventListener('pointerup', this.boundUnlock, true);
      window.removeEventListener('touchend', this.boundUnlock, true);
      window.removeEventListener('keydown', this.boundUnlock, true);
      document.removeEventListener('visibilitychange', this.boundVisibility);
    }
    if (this.bgmLobbyEl) {
      this.bgmLobbyEl.pause();
      this.bgmLobbyEl.src = '';
      this.bgmLobbyEl = null;
    }
    if (this.bgmCombatEl) {
      this.bgmCombatEl.pause();
      this.bgmCombatEl.src = '';
      this.bgmCombatEl = null;
    }
    if (this.bgmLobbyUrl && typeof URL !== 'undefined') {
      URL.revokeObjectURL(this.bgmLobbyUrl);
      this.bgmLobbyUrl = '';
    }
    if (this.bgmCombatUrl && typeof URL !== 'undefined') {
      URL.revokeObjectURL(this.bgmCombatUrl);
      this.bgmCombatUrl = '';
    }
    for (const pool of this.pools.values()) {
      for (const el of pool.elements) {
        el.pause();
        el.src = '';
      }
      if (typeof URL !== 'undefined') {
        URL.revokeObjectURL(pool.url);
      }
    }
    this.pools.clear();
    this.built = false;
  }
}
