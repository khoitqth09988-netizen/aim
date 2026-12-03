import { isDifficulty, isGameMode, type Difficulty, type GameMode } from '../shared/bots.ts';

export type { Difficulty, GameMode };

export type Score = {
  name: string;
  kills: number;
  shots: number;
  hits: number;
  headshots?: number;
  wave?: number;
  mode?: GameMode;
  time: number;
  difficulty: Difficulty;
  date: string;
};

export const SCORE_KEY = 'aimforge-scores-v1';

export function readLocalScores(): Score[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SCORE_KEY) || '[]');
    return Array.isArray(value) ? value.filter(isScore).slice(0, 50) : [];
  } catch {
    return [];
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
    Number(score.shots) <= (score.time + 1) * 8;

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
    score.wave !== undefined &&
    (!Number.isInteger(score.wave) || Number(score.wave) < 1 || Number(score.wave) > 999)
  ) {
    return false;
  }
  if (score.mode !== undefined && !isGameMode(score.mode)) {
    return false;
  }
  return true;
}

export function sortScores(scores: Score[]): Score[] {
  return [...scores].sort(
    (a, b) =>
      b.kills - a.kills ||
      (b.wave ?? 0) - (a.wave ?? 0) ||
      b.hits / Math.max(1, b.shots) - a.hits / Math.max(1, a.shots) ||
      a.time - b.time,
  );
}
