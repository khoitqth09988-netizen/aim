export type CoverBlock = {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
};

export const ARENA_HALF = 27;
export const STAND_EYE_HEIGHT = 1.7;
export const CROUCH_EYE_HEIGHT = 1.05;
export const JUMP_VELOCITY = 7.4;
export const GRAVITY = 20.5;

export const COVER_BLOCKS: readonly CoverBlock[] = [
  { x: -9, z: -8, w: 5, d: 3, h: 2.5 },
  { x: 9, z: -10, w: 5, d: 3, h: 2.5 },
  { x: -15, z: -1, w: 3, d: 5, h: 2.8 },
  { x: 15, z: 1, w: 3, d: 5, h: 2.8 },
  { x: -7, z: 7, w: 4, d: 3, h: 1.5 },
  { x: 8, z: 8, w: 4, d: 3, h: 1.5 },
  { x: 0, z: -15, w: 5, d: 3, h: 2.0 },
  { x: 0, z: 18, w: 5, d: 3, h: 1.5 },
];

export const BOT_SPAWNS: readonly [number, number][] = [
  [-11, -17],
  [0, -20],
  [11, -16],
  [-18, -12],
  [17, -4],
  [-13, 2],
  [-21, -21],
  [21, -20],
  [-21, 12],
  [21, 12],
];

export const OFFLINE_RESPAWN_SPOTS: readonly [number, number][] = [
  [-20, -20],
  [20, -18],
  [-20, 10],
  [20, 10],
  [0, -22],
  [-10, -20],
  [12, -22],
  [-18, -4],
];

export const PLAYER_SPAWNS: readonly [number, number][] = [
  [0, 22],
  [-4, 22],
  [4, 22],
  [-8, 22],
  [8, 22],
  [-12, 22],
  [12, 22],
  [0, 25],
];

export function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, n));
}

export function isFiniteNumber(n: unknown): n is number {
  return typeof n === 'number' && Number.isFinite(n);
}

export function collides(x: number, z: number, radius = 0.45): boolean {
  if (Math.abs(x) > ARENA_HALF || Math.abs(z) > ARENA_HALF) return true;
  return COVER_BLOCKS.some(
    c => Math.abs(x - c.x) < c.w / 2 + radius && Math.abs(z - c.z) < c.d / 2 + radius,
  );
}

export function moveWithSlide(
  x: number,
  z: number,
  dx: number,
  dz: number,
  radius = 0.45,
): [number, number] {
  let nx = x;
  let nz = z;
  if (!collides(nx + dx, nz, radius)) nx += dx;
  if (!collides(nx, nz + dz, radius)) nz += dz;
  return [nx, nz];
}

/**
 * 3D slab intersection test against all solid rectangular cover blocks.
 */
export function blockedByCover(
  from: readonly [number, number, number],
  dir: readonly [number, number, number],
  maxDistance: number,
): boolean {
  return COVER_BLOCKS.some(c => {
    let lo = 0;
    let hi = maxDistance;
    const bounds: [number, number][] = [
      [c.x - c.w / 2, c.x + c.w / 2],
      [0, c.h],
      [c.z - c.d / 2, c.z + c.d / 2],
    ];
    for (let i = 0; i < 3; i++) {
      if (Math.abs(dir[i]) < 1e-8) {
        if (from[i] < bounds[i][0] || from[i] > bounds[i][1]) return false;
        continue;
      }
      let a = (bounds[i][0] - from[i]) / dir[i];
      let b = (bounds[i][1] - from[i]) / dir[i];
      if (a > b) [a, b] = [b, a];
      lo = Math.max(lo, a);
      hi = Math.min(hi, b);
      if (lo > hi) return false;
    }
    return true;
  });
}

const STEER_ANGLES = [0, 0.55, -0.55, 1.05, -1.05, 1.52, -1.52];

/**
 * Computes a unit steering vector (vx, vz) from (x, z) toward (targetX, targetZ)
 * that routes smoothly around cover blocks instead of getting stuck against walls.
 */
export function steerTowardTarget(
  x: number,
  z: number,
  targetX: number,
  targetZ: number,
  radius = 0.6,
  preferSign = 1,
): [number, number] {
  const dx = targetX - x;
  const dz = targetZ - z;
  const dist = Math.hypot(dx, dz);
  if (dist < 1e-4) return [0, 0];
  const baseAngle = Math.atan2(dx, dz);
  const probe = Math.min(1.35, dist);

  for (let i = 0; i < STEER_ANGLES.length; i++) {
    const rawOffset = STEER_ANGLES[i];
    const offset = rawOffset * (preferSign >= 0 ? 1 : -1);
    const angle = baseAngle + offset;
    const vx = Math.sin(angle);
    const vz = Math.cos(angle);
    if (
      !collides(x + vx * probe, z + vz * probe, radius) &&
      !collides(x + vx * (probe * 0.5), z + vz * (probe * 0.5), radius)
    ) {
      return [vx, vz];
    }
  }
  return [dx / dist, dz / dist];
}
