export type Difficulty = 'easy' | 'normal' | 'hard';
export type GameMode = 'waves' | 'timeattack' | 'endless';
export type BotKind = 'striker' | 'rusher' | 'phantom' | 'warden' | 'heavy';
export type PickupKind = 'medkit' | 'ammo';
export type ArenaTheme = 'cyber' | 'solar' | 'cryo';
export type AgentSkinId = 'cyber_emerald' | 'crimson_vampire' | 'royal_aurum' | 'arctic_phantom';

export type PickupData = {
  id: number;
  kind: PickupKind;
  x: number;
  z: number;
};

export type AgentSkinSpec = {
  id: AgentSkinId;
  label: string;
  role: string;
  suitColor: string;
  armorColor: string;
  trimColor: string;
  glowColor: string;
};

export const AGENT_SKINS: Record<AgentSkinId, AgentSkinSpec> = {
  cyber_emerald: {
    id: 'cyber_emerald',
    label: 'BÓNG MA NGỌC LỤC',
    role: 'ĐẶC VỤ TIÊN PHONG',
    suitColor: '#192629',
    armorColor: '#354b50',
    trimColor: '#9ab8b0',
    glowColor: '#69f7c6',
  },
  crimson_vampire: {
    id: 'crimson_vampire',
    label: 'HUYẾT CHIẾN TỐI THƯỢNG',
    role: 'THỢ SĂN HÚT MÁU',
    suitColor: '#1c1218',
    armorColor: '#3d1d2a',
    trimColor: '#c9889b',
    glowColor: '#ff4d79',
  },
  royal_aurum: {
    id: 'royal_aurum',
    label: 'HOÀNG KIM VỆ',
    role: 'CHỈ HUY TỐI CAO',
    suitColor: '#24211c',
    armorColor: '#ebe5d8',
    trimColor: '#d4af37',
    glowColor: '#ffd86b',
  },
  arctic_phantom: {
    id: 'arctic_phantom',
    label: 'CỰC QUANG BĂNG GIÁ',
    role: 'TRINH SÁT BẮC CỰC',
    suitColor: '#152230',
    armorColor: '#52708a',
    trimColor: '#d4ecff',
    glowColor: '#56dcff',
  },
};

export const AGENT_SKIN_ORDER: readonly AgentSkinId[] = [
  'cyber_emerald',
  'crimson_vampire',
  'royal_aurum',
  'arctic_phantom',
];

export function isAgentSkinId(value: unknown): value is AgentSkinId {
  return (
    value === 'cyber_emerald' ||
    value === 'crimson_vampire' ||
    value === 'royal_aurum' ||
    value === 'arctic_phantom'
  );
}

export type BotSpec = {
  kind: BotKind;
  label: string;
  roleTitle: string;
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

export const BOT_ORDER: readonly BotKind[] = ['striker', 'rusher', 'phantom', 'warden', 'heavy'];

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
    roleTitle: 'BỘ BINH XUNG KÍCH',
    maxHealth: 100,
    speed: 1.58,
    stopDistance: 9,
    fireRange: 22,
    damage: 8,
    cooldownBase: 2.3,
    cooldownJitter: 1.4,
    scale: 1.0,
    armorColor: '#b9ccc4',
    secondaryColor: '#27383a',
    glowColor: '#ff6b35',
    dropChance: 0.26,
    scoreValue: 100,
  },
  rusher: {
    kind: 'rusher',
    label: 'RUSHER',
    roleTitle: 'SÁT THỦ ÁP SÁT',
    maxHealth: 72,
    speed: 2.7,
    stopDistance: 3.4,
    fireRange: 14,
    damage: 6,
    cooldownBase: 1.4,
    cooldownJitter: 0.75,
    scale: 0.9,
    armorColor: '#e0cd84',
    secondaryColor: '#332c1d',
    glowColor: '#ffe03d',
    dropChance: 0.3,
    scoreValue: 135,
  },
  phantom: {
    kind: 'phantom',
    label: 'PHANTOM',
    roleTitle: 'XẠ THỦ BÓNG ĐÊM',
    maxHealth: 90,
    speed: 1.72,
    stopDistance: 14.5,
    fireRange: 30,
    damage: 11,
    cooldownBase: 2.65,
    cooldownJitter: 1.1,
    scale: 0.98,
    armorColor: '#8ba8c7',
    secondaryColor: '#1b2638',
    glowColor: '#38e8ff',
    dropChance: 0.36,
    scoreValue: 165,
  },
  warden: {
    kind: 'warden',
    label: 'WARDEN',
    roleTitle: 'VỆ BINH KHIÊN CHẮN',
    maxHealth: 165,
    speed: 1.32,
    stopDistance: 7.5,
    fireRange: 20,
    damage: 9,
    cooldownBase: 2.1,
    cooldownJitter: 1.0,
    scale: 1.1,
    armorColor: '#9ec4b0',
    secondaryColor: '#1f3329',
    glowColor: '#4dff9b',
    dropChance: 0.52,
    scoreValue: 210,
  },
  heavy: {
    kind: 'heavy',
    label: 'TITAN',
    roleTitle: 'THIẾT GIÁP HẠNG NẶNG',
    maxHealth: 250,
    speed: 1.08,
    stopDistance: 10.5,
    fireRange: 26,
    damage: 13,
    cooldownBase: 2.45,
    cooldownJitter: 1.05,
    scale: 1.26,
    armorColor: '#b8a4d4',
    secondaryColor: '#292038',
    glowColor: '#ff2e7e',
    dropChance: 0.88,
    scoreValue: 320,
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
  if (spawnCounter < 4) return 'striker';
  if (spawnCounter % 9 === 0) return 'heavy';
  if (spawnCounter % 6 === 0) return 'warden';
  if (spawnCounter % 4 === 0) return 'phantom';
  if (spawnCounter % 3 === 0) return 'rusher';
  return 'striker';
}

export function buildWaveRoster(wave: number, playerCount = 1): BotKind[] {
  const w = Math.max(1, Math.floor(wave));
  const extra = Math.max(0, playerCount - 1) * 2;
  const total = Math.min(30, 4 + w * 2 + extra);
  const roster: BotKind[] = [];

  const heavyCount = w >= 3 ? Math.min(4, Math.floor((w - 1) / 2) + (w % 5 === 0 ? 1 : 0)) : 0;
  const wardenCount = w >= 2 ? Math.min(3, Math.floor(w / 2)) : 0;
  const phantomCount = w >= 2 ? Math.min(3, Math.floor((w + 1) / 2)) : 1;
  const rusherCount = w >= 1 ? Math.max(1, Math.min(5, Math.floor(total * 0.25))) : 1;
  const assigned = heavyCount + wardenCount + phantomCount + rusherCount;
  const strikerCount = Math.max(1, total - assigned);

  for (let i = 0; i < strikerCount; i++) roster.push('striker');
  for (let i = 0; i < rusherCount && roster.length < total; i++) roster.push('rusher');
  for (let i = 0; i < phantomCount && roster.length < total; i++) roster.push('phantom');
  for (let i = 0; i < wardenCount && roster.length < total; i++) roster.push('warden');
  for (let i = 0; i < heavyCount; i++) {
    if (roster.length < total) roster.push('heavy');
    else roster[i] = 'heavy';
  }
  return roster;
}
