import { ARENA_MAPS, type CoverBlock } from './maps.ts';

export type { CoverBlock };

export const ARENA_HALF = ARENA_MAPS.sector07.halfSize;
export const STAND_EYE_HEIGHT = 1.7;
export const CROUCH_EYE_HEIGHT = 1.05;
export const JUMP_VELOCITY = 7.4;
export const GRAVITY = 20.5;

export const COVER_BLOCKS: readonly CoverBlock[] = ARENA_MAPS.sector07.coverBlocks;
export const BOT_SPAWNS: readonly (readonly [number, number])[] = ARENA_MAPS.sector07.botSpawns;
export const OFFLINE_RESPAWN_SPOTS: readonly (readonly [number, number])[] =
  ARENA_MAPS.sector07.respawnSpots;
export const PLAYER_SPAWNS: readonly (readonly [number, number])[] = [
  ARENA_MAPS.sector07.playerSpawn,
];

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export function isFiniteNumber(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n);
}

export function collides(
  x: number,
  z: number,
  radius = 0.45,
  blocks: readonly CoverBlock[] = COVER_BLOCKS,
  halfSize = ARENA_HALF,
): boolean {
  if (x < -halfSize || x > halfSize || z < -halfSize || z > halfSize) return true;
  for (let i = 0, len = blocks.length; i < len; i++) {
    const c = blocks[i];
    if (Math.abs(x - c.x) < c.w * 0.5 + radius && Math.abs(z - c.z) < c.d * 0.5 + radius) {
      return true;
    }
  }
  return false;
}

export function moveWithSlide(
  x: number,
  z: number,
  dx: number,
  dz: number,
  radius = 0.45,
  blocks: readonly CoverBlock[] = COVER_BLOCKS,
  halfSize = ARENA_HALF,
): [number, number] {
  let nx = x;
  let nz = z;
  if (!collides(nx + dx, nz, radius, blocks, halfSize)) nx += dx;
  if (!collides(nx, nz + dz, radius, blocks, halfSize)) nz += dz;
  return [nx, nz];
}

/**
 * Zero-allocation 3D slab intersection test against all solid rectangular cover blocks.
 */
export function blockedByCover(
  from: readonly [number, number, number],
  dir: readonly [number, number, number],
  maxDistance: number,
  blocks: readonly CoverBlock[] = COVER_BLOCKS,
): boolean {
  const fx = from[0];
  const fy = from[1];
  const fz = from[2];
  const dx = dir[0];
  const dy = dir[1];
  const dz = dir[2];

  for (let i = 0, len = blocks.length; i < len; i++) {
    const c = blocks[i];
    let lo = 0;
    let hi = maxDistance;

    const minX = c.x - c.w * 0.5;
    const maxX = c.x + c.w * 0.5;
    if (Math.abs(dx) < 1e-8) {
      if (fx < minX || fx > maxX) continue;
    } else {
      const invX = 1 / dx;
      let a = (minX - fx) * invX;
      let b = (maxX - fx) * invX;
      if (a > b) {
        const t = a;
        a = b;
        b = t;
      }
      if (a > lo) lo = a;
      if (b < hi) hi = b;
      if (lo > hi) continue;
    }

    if (Math.abs(dy) < 1e-8) {
      if (fy < 0 || fy > c.h) continue;
    } else {
      const invY = 1 / dy;
      let a = -fy * invY;
      let b = (c.h - fy) * invY;
      if (a > b) {
        const t = a;
        a = b;
        b = t;
      }
      if (a > lo) lo = a;
      if (b < hi) hi = b;
      if (lo > hi) continue;
    }

    const minZ = c.z - c.d * 0.5;
    const maxZ = c.z + c.d * 0.5;
    if (Math.abs(dz) < 1e-8) {
      if (fz < minZ || fz > maxZ) continue;
    } else {
      const invZ = 1 / dz;
      let a = (minZ - fz) * invZ;
      let b = (maxZ - fz) * invZ;
      if (a > b) {
        const t = a;
        a = b;
        b = t;
      }
      if (a > lo) lo = a;
      if (b < hi) hi = b;
      if (lo > hi) continue;
    }

    return true;
  }
  return false;
}

const STEER_ANGLES = [0, 0.55, -0.55, 1.05, -1.05, 1.52, -1.52];

/**
 * Computes a unit steering vector (vx, vz) from (x, z) toward (targetX, targetZ)
 * that routes smoothly around cover blocks on any arena map.
 */
export function steerTowardTarget(
  x: number,
  z: number,
  targetX: number,
  targetZ: number,
  radius = 0.6,
  preferSign = 1,
  blocks: readonly CoverBlock[] = COVER_BLOCKS,
  halfSize = ARENA_HALF,
): [number, number] {
  const dx = targetX - x;
  const dz = targetZ - z;
  const dist = Math.hypot(dx, dz);
  if (dist < 1e-4) return [0, 0];
  const baseAngle = Math.atan2(dx, dz);
  const probe = Math.min(1.35, dist);
  const sign = preferSign >= 0 ? 1 : -1;

  for (let i = 0; i < STEER_ANGLES.length; i++) {
    const angle = baseAngle + STEER_ANGLES[i] * sign;
    const vx = Math.sin(angle);
    const vz = Math.cos(angle);
    if (
      !collides(x + vx * probe, z + vz * probe, radius, blocks, halfSize) &&
      !collides(x + vx * (probe * 0.5), z + vz * (probe * 0.5), radius, blocks, halfSize)
    ) {
      return [vx, vz];
    }
  }
  return [dx / dist, dz / dist];
}
