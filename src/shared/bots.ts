export type Difficulty = 'easy' | 'normal' | 'hard';
export type GameMode = 'waves' | 'timeattack' | 'endless';
export type BotKind = 'striker' | 'rusher' | 'heavy';
export type PickupKind = 'medkit' | 'ammo';
export type ArenaTheme = 'cyber' | 'solar' | 'cryo';

export type PickupData = {
  id: number;
  kind: PickupKind;
  x: number;
  z: number;
};

export type BotSpec = {
  kind: BotKind;
  label: string;
  maxHealth: number;
  speed: number;
  stopDistance: number;
  fireRange: number;
  damage: number;
  cooldownBase: number;
  cooldownJitter: number;
  scale: number;
  armorColor: string;
  secondaryColor: string;
  glowColor: string;
  dropChance: number;
  scoreValue: number;
};

export const ARENA_THEMES: Record<
  ArenaTheme,
  {
    id: ArenaTheme;
    label: string;
    shortLabel: string;
    skyTop: string;
    skyHorizon: string;
    fogColor: string;
    fogDensity: number;
    hemiSky: string;
    hemiGround: string;
    sunColor: string;
    sunIntensity: number;
    floorBase: string;
    wallBase: string;
    coverBase: string;
    accentColor: string;
    secondaryAccent: string;
  }
> = {
  cyber: {
    id: 'cyber',
    label: 'ĐÊM NGỌC LỤC · SECTOR 07',
    shortLabel: 'NGỌC LỤC',
    skyTop: '#071116',
    skyHorizon: '#1b3538',
    fogColor: '#15272a',
    fogDensity: 0.0085,
    hemiSky: '#b7f0df',
    hemiGround: '#1a2428',
    sunColor: '#d9f4e6',
    sunIntensity: 3.0,
    floorBase: '#2a3635',
    wallBase: '#233030',
    coverBase: '#1b2627',
    accentColor: '#69f7c6',
    secondaryAccent: '#f0a854',
  },
  solar: {
    id: 'solar',
    label: 'HOÀNG HÔN LÒ PHẢN ỨNG',
    shortLabel: 'HOÀNG HÔN',
    skyTop: '#191019',
    skyHorizon: '#593325',
    fogColor: '#36221c',
    fogDensity: 0.0085,
    hemiSky: '#ffd5a8',
    hemiGround: '#2b1d1b',
    sunColor: '#ffbe7b',
    sunIntensity: 3.3,
    floorBase: '#382f2c',
    wallBase: '#2f2726',
    coverBase: '#241d1d',
    accentColor: '#ff9d47',
    secondaryAccent: '#5de6ff',
  },
  cryo: {
    id: 'cryo',
    label: 'PHÒNG THÍ NGHIỆM CRYO',
    shortLabel: 'BĂNG GIÁ',
    skyTop: '#0b1829',
    skyHorizon: '#2d4f6c',
    fogColor: '#1f374d',
    fogDensity: 0.007,
    hemiSky: '#dff4ff',
    hemiGround: '#243546',
    sunColor: '#eef8ff',
    sunIntensity: 3.2,
    floorBase: '#3c4c5c',
    wallBase: '#324252',
    coverBase: '#243240',
    accentColor: '#56dcff',
    secondaryAccent: '#a78bfa',
  },
};

export const DIFFICULTY_TUNING: Record<
  Difficulty,
  { speedMult: number; damageMult: number; cooldownMult: number; scoreMult: number; label: string }
> = {
  easy: { speedMult: 0.72, damageMult: 0.625, cooldownMult: 1.4, scoreMult: 0.85, label: 'DỄ' },
  normal: { speedMult: 1.0, damageMult: 1.0, cooldownMult: 1.0, scoreMult: 1.0, label: 'THƯỜNG' },
  hard: { speedMult: 1.42, damageMult: 1.5, cooldownMult: 0.7, scoreMult: 1.35, label: 'KHÓ' },
};

export const BOT_SPECS: Record<BotKind, BotSpec> = {
  striker: {
    kind: 'striker',
    label: 'STRIKER',
    maxHealth: 100,
    speed: 1.55,
    stopDistance: 9,
    fireRange: 22,
    damage: 8,
    cooldownBase: 2.3,
    cooldownJitter: 1.4,
    scale: 1.0,
    armorColor: '#b5c7be',
    secondaryColor: '#2d4040',
    glowColor: '#ff6b35',
    dropChance: 0.26,
    scoreValue: 100,
  },
  rusher: {
    kind: 'rusher',
    label: 'RUSHER',
    maxHealth: 70,
    speed: 2.65,
    stopDistance: 3.4,
    fireRange: 14,
    damage: 6,
    cooldownBase: 1.42,
    cooldownJitter: 0.8,
    scale: 0.88,
    armorColor: '#d9c882',
    secondaryColor: '#363022',
    glowColor: '#ffe03d',
    dropChance: 0.3,
    scoreValue: 135,
  },
  heavy: {
    kind: 'heavy',
    label: 'TITAN',
    maxHealth: 240,
    speed: 1.08,
    stopDistance: 10.5,
    fireRange: 26,
    damage: 13,
    cooldownBase: 2.45,
    cooldownJitter: 1.05,
    scale: 1.26,
    armorColor: '#b3a3cc',
    secondaryColor: '#2c243b',
    glowColor: '#ff2e7e',
    dropChance: 0.88,
    scoreValue: 300,
  },
};

export function isDifficulty(value: unknown): value is Difficulty {
  return value === 'easy' || value === 'normal' || value === 'hard';
}

export function isGameMode(value: unknown): value is GameMode {
  return value === 'waves' || value === 'timeattack' || value === 'endless';
}

export function isArenaTheme(value: unknown): value is ArenaTheme {
  return value === 'cyber' || value === 'solar' || value === 'cryo';
}

export function pickEndlessBotKind(spawnCounter: number): BotKind {
  if (spawnCounter < 6) return 'striker';
  if (spawnCounter % 8 === 0) return 'heavy';
  if (spawnCounter % 3 === 0) return 'rusher';
  return 'striker';
}

export function buildWaveRoster(wave: number, playerCount = 1): BotKind[] {
  const w = Math.max(1, Math.floor(wave));
  const extra = Math.max(0, playerCount - 1) * 2;
  const total = Math.min(30, 4 + w * 2 + extra);
  const roster: BotKind[] = [];

  const heavyCount = w >= 3 ? Math.min(4, Math.floor((w - 1) / 2) + (w % 5 === 0 ? 1 : 0)) : 0;
  const rusherCount = w >= 2 ? Math.min(total - heavyCount - 2, Math.floor(total * 0.35)) : 1;
  const strikerCount = Math.max(1, total - heavyCount - rusherCount);

  for (let i = 0; i < strikerCount; i++) roster.push('striker');
  for (let i = 0; i < rusherCount; i++) roster.push('rusher');
  for (let i = 0; i < heavyCount; i++) roster.push('heavy');
  return roster;
}
