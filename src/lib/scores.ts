import { isDifficulty, isGameMode, type Difficulty, type GameMode } from '../shared/bots.ts';
import { isMapId, type MapId } from '../shared/maps.ts';

export type { Difficulty, GameMode, MapId };

export type Score = {
  name: string;
  kills: number;
  shots: number;
  hits: number;
  headshots?: number;
  points?: number;
  maxStreak?: number;
  wave?: number;
  mode?: GameMode;
  mapId?: MapId;
  time: number;
  difficulty: Difficulty;
  date: string;
};

export type CareerProfile = {
  level: number;
  rankTitle: string;
  xpCurrent: number;
  xpNext: number;
  xpPercent: number;
  totalMatches: number;
  totalKills: number;
  totalHeadshots: number;
  bestPoints: number;
  bestWave: number;
  avgAccuracy: number;
};

export const SCORE_KEY = 'aimforge-scores-v1';

export function readLocalScores(): Score[] {
  if (typeof window === 'undefined') return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SCORE_KEY) || '[]');
    return Array.isArray(value) ? value.filter(isScore).slice(0, 60) : [];
  } catch {
    return [];
  }
}

export function clearLocalScores(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(SCORE_KEY);
  } catch {
    /* Ignore storage errors. */
  }
}

export function isScore(value: unknown): value is Score {
  if (!value || typeof value !== 'object') return false;
  const score = value as Record<string, unknown>;
  const validBase =
    typeof score.name === 'string' &&
    score.name.length >= 1 &&
    score.name.length <= 16 &&
    isDifficulty(score.difficulty) &&
    typeof score.date === 'string' &&
    !Number.isNaN(Date.parse(score.date)) &&
    Number.isInteger(score.kills) &&
    Number(score.kills) >= 0 &&
    Number(score.kills) <= 10000 &&
    Number.isInteger(score.shots) &&
    Number(score.shots) >= 0 &&
    Number(score.shots) <= 100000 &&
    Number.isInteger(score.hits) &&
    Number(score.hits) >= 0 &&
    Number(score.hits) <= Number(score.shots) &&
    Number(score.kills) <= Number(score.hits) &&
    typeof score.time === 'number' &&
    Number.isFinite(score.time) &&
    score.time >= 0 &&
    score.time <= 86400 &&
    Number(score.shots) <= (score.time + 1) * 9;

  if (!validBase) return false;
  if (
    score.headshots !== undefined &&
    (!Number.isInteger(score.headshots) ||
      Number(score.headshots) < 0 ||
      Number(score.headshots) > Number(score.hits))
  ) {
    return false;
  }
  if (
    score.points !== undefined &&
    (!Number.isInteger(score.points) || Number(score.points) < 0 || Number(score.points) > 9999999)
  ) {
    return false;
  }
  if (
    score.maxStreak !== undefined &&
    (!Number.isInteger(score.maxStreak) || Number(score.maxStreak) < 0)
  ) {
    return false;
  }
  if (
    score.wave !== undefined &&
    (!Number.isInteger(score.wave) || Number(score.wave) < 1 || Number(score.wave) > 999)
  ) {
    return false;
  }
  if (score.mode !== undefined && !isGameMode(score.mode)) {
    return false;
  }
  if (score.mapId !== undefined && !isMapId(score.mapId)) {
    return false;
  }
  return true;
}

export function sortScores(scores: Score[]): Score[] {
  return [...scores].sort(
    (a, b) =>
      (b.points ?? b.kills * 100) - (a.points ?? a.kills * 100) ||
      b.kills - a.kills ||
      (b.wave ?? 0) - (a.wave ?? 0) ||
      b.hits / Math.max(1, b.shots) - a.hits / Math.max(1, b.shots) ||
      a.time - b.time,
  );
}

const RANK_TITLES = [
  { minLevel: 1, title: 'TÂN BINH CHIẾN THUẬT' },
  { minLevel: 4, title: 'ĐẶC VỤ TIỀN PHONG' },
  { minLevel: 8, title: 'XẠ THỦ TINH NHUỆ' },
  { minLevel: 14, title: 'CHỈ HUY CHIẾN TRƯỜNG' },
  { minLevel: 22, title: 'BẬC THẦY TÂM NGẮM' },
  { minLevel: 32, title: 'HUYỀN THOẠI AIMFORGE' },
];

export function computeMatchXp(
  score: Pick<Score, 'kills' | 'headshots' | 'wave' | 'difficulty'>,
): number {
  const diffBonus = score.difficulty === 'hard' ? 1.35 : score.difficulty === 'easy' ? 0.85 : 1.0;
  const raw =
    score.kills * 28 + (score.headshots ?? 0) * 18 + Math.max(0, (score.wave ?? 1) - 1) * 55;
  return Math.round(raw * diffBonus);
}

export function computeCareerProfile(scores: readonly Score[]): CareerProfile {
  let totalXp = 0;
  let totalKills = 0;
  let totalHeadshots = 0;
  let totalShots = 0;
  let totalHits = 0;
  let bestPoints = 0;
  let bestWave = 1;

  for (const s of scores) {
    totalXp += computeMatchXp(s);
    totalKills += s.kills;
    totalHeadshots += s.headshots ?? 0;
    totalShots += s.shots;
    totalHits += s.hits;
    const pts = s.points ?? s.kills * 100;
    if (pts > bestPoints) bestPoints = pts;
    if ((s.wave ?? 1) > bestWave) bestWave = s.wave ?? 1;
  }

  let level = 1;
  let remainingXp = totalXp;
  let needed = 450;
  while (remainingXp >= needed && level < 99) {
    remainingXp -= needed;
    level++;
    needed = 450 + (level - 1) * 180;
  }

  let rankTitle = RANK_TITLES[0].title;
  for (const tier of RANK_TITLES) {
    if (level >= tier.minLevel) rankTitle = tier.title;
  }

  return {
    level,
    rankTitle,
    xpCurrent: remainingXp,
    xpNext: needed,
    xpPercent: Math.min(100, Math.round((remainingXp / needed) * 100)),
    totalMatches: scores.length,
    totalKills,
    totalHeadshots,
    bestPoints,
    bestWave,
    avgAccuracy: totalShots > 0 ? Math.round((totalHits / totalShots) * 100) : 0,
  };
}
