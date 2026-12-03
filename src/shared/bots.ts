export type Difficulty = 'easy' | 'normal' | 'hard';
export type GameMode = 'endless' | 'waves';
export type BotKind = 'striker' | 'rusher' | 'heavy';
export type PickupKind = 'medkit' | 'ammo';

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
  glowColor: string;
  dropChance: number;
};

export const DIFFICULTY_TUNING: Record<
  Difficulty,
  { speedMult: number; damageMult: number; cooldownMult: number; label: string }
> = {
  easy: { speedMult: 0.72, damageMult: 0.625, cooldownMult: 1.4, label: 'DỄ' },
  normal: { speedMult: 1.0, damageMult: 1.0, cooldownMult: 1.0, label: 'THƯỜNG' },
  hard: { speedMult: 1.42, damageMult: 1.5, cooldownMult: 0.7, label: 'KHÓ' },
};

export const BOT_SPECS: Record<BotKind, BotSpec> = {
  striker: {
    kind: 'striker',
    label: 'STRIKER',
    maxHealth: 100,
    speed: 1.5,
    stopDistance: 9,
    fireRange: 22,
    damage: 8,
    cooldownBase: 2.3,
    cooldownJitter: 1.5,
    scale: 1.0,
    armorColor: '#879889',
    glowColor: '#ff8a59',
    dropChance: 0.25,
  },
  rusher: {
    kind: 'rusher',
    label: 'RUSHER',
    maxHealth: 70,
    speed: 2.55,
    stopDistance: 3.4,
    fireRange: 14,
    damage: 6,
    cooldownBase: 1.45,
    cooldownJitter: 0.85,
    scale: 0.86,
    armorColor: '#98926e',
    glowColor: '#ffda57',
    dropChance: 0.28,
  },
  heavy: {
    kind: 'heavy',
    label: 'TITAN',
    maxHealth: 240,
    speed: 1.05,
    stopDistance: 10.5,
    fireRange: 26,
    damage: 13,
    cooldownBase: 2.5,
    cooldownJitter: 1.1,
    scale: 1.24,
    armorColor: '#6f6478',
    glowColor: '#ff477e',
    dropChance: 0.85,
  },
};

export function isDifficulty(value: unknown): value is Difficulty {
  return value === 'easy' || value === 'normal' || value === 'hard';
}

export function isGameMode(value: unknown): value is GameMode {
  return value === 'endless' || value === 'waves';
}

/**
 * Picks the next respawn archetype in endless mode based on total team/player kills.
 * First 6 spawns are always standard 'striker' units for consistent opening & test parity.
 */
export function pickEndlessBotKind(spawnCounter: number): BotKind {
  if (spawnCounter < 6) return 'striker';
  if (spawnCounter % 9 === 0) return 'heavy';
  if (spawnCounter % 3 === 0) return 'rusher';
  return 'striker';
}

/**
 * Generates the bot roster for a given wave number (1-indexed) and active player count.
 */
export function buildWaveRoster(wave: number, playerCount = 1): BotKind[] {
  const w = Math.max(1, Math.floor(wave));
  const extraForCoop = Math.max(0, playerCount - 1) * 2;
  const total = Math.min(30, 4 + w * 2 + extraForCoop);
  const roster: BotKind[] = [];

  const heavyCount = w >= 3 ? Math.min(4, Math.floor((w - 1) / 2) + (w % 5 === 0 ? 1 : 0)) : 0;
  const rusherCount = w >= 2 ? Math.min(total - heavyCount - 2, Math.floor(total * 0.35)) : 1;
  const strikerCount = Math.max(1, total - heavyCount - rusherCount);

  for (let i = 0; i < strikerCount; i++) roster.push('striker');
  for (let i = 0; i < rusherCount; i++) roster.push('rusher');
  for (let i = 0; i < heavyCount; i++) roster.push('heavy');
  return roster;
}
