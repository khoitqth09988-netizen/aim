export type WeaponId = 'rifle' | 'shotgun' | 'dmr';
export type HitboxZone = 'head' | 'body' | 'limb';

export type WeaponSpec = {
  id: WeaponId;
  slot: 1 | 2 | 3;
  code: string;
  label: string;
  auto: boolean;
  magazine: number;
  cooldownSec: number;
  reloadSec: number;
  damage: number;
  pellets: number;
  spreadHip: number;
  spreadAds: number;
  adsZoom: number;
  recoilKick: number;
  maxRange: number;
  tracerColor: string;
};

export const WEAPON_ORDER: readonly WeaponId[] = ['rifle', 'shotgun', 'dmr'];

export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  rifle: {
    id: 'rifle',
    slot: 1,
    code: 'AEGIS-IX',
    label: 'TRƯỜNG XUNG KÍCH',
    auto: true,
    magazine: 30,
    cooldownSec: 0.14,
    reloadSec: 1.4,
    damage: 34,
    pellets: 1,
    spreadHip: 0,
    spreadAds: 0,
    adsZoom: 0.78,
    recoilKick: 0.011,
    maxRange: 95,
    tracerColor: '#bfffe2',
  },
  shotgun: {
    id: 'shotgun',
    slot: 2,
    code: 'HYDRA-12',
    label: 'SHOTGUN CHIẾN THUẬT',
    auto: false,
    magazine: 8,
    cooldownSec: 0.66,
    reloadSec: 1.7,
    damage: 16,
    pellets: 7,
    spreadHip: 0.055,
    spreadAds: 0.032,
    adsZoom: 0.86,
    recoilKick: 0.042,
    maxRange: 38,
    tracerColor: '#ffd599',
  },
  dmr: {
    id: 'dmr',
    slot: 3,
    code: 'VORTEX-SR',
    label: 'BẮN TỈA TẦM XA',
    auto: false,
    magazine: 10,
    cooldownSec: 0.42,
    reloadSec: 1.55,
    damage: 62,
    pellets: 1,
    spreadHip: 0.008,
    spreadAds: 0,
    adsZoom: 0.52,
    recoilKick: 0.028,
    maxRange: 110,
    tracerColor: '#9be6ff',
  },
};

export const HITBOX_MULTIPLIER: Record<HitboxZone, number> = {
  head: 2.0,
  body: 1.0,
  limb: 0.75,
};

export function isWeaponId(value: unknown): value is WeaponId {
  return value === 'rifle' || value === 'shotgun' || value === 'dmr';
}

export function computeDamage(baseDamage: number, zone: HitboxZone): number {
  return Math.max(1, Math.round(baseDamage * HITBOX_MULTIPLIER[zone]));
}

/**
 * Generates deterministic unit direction vectors [dx, dy, dz] for a weapon shot.
 * Single-pellet shots fire along (yaw, pitch) with optional tiny hip offset;
 * multi-pellet shots (shotgun) fire 1 center ray + 6 hexagonal ring rays rotated by shotIndex.
 */
export function computePelletDirections(
  yaw: number,
  pitch: number,
  weapon: WeaponSpec,
  ads: boolean,
  shotIndex = 0,
): [number, number, number][] {
  const spread = ads ? weapon.spreadAds : weapon.spreadHip;
  const directions: [number, number, number][] = [];

  for (let i = 0; i < weapon.pellets; i++) {
    let dYaw = 0;
    let dPitch = 0;
    if (weapon.pellets > 1 && i > 0) {
      const angle = ((i - 1) / (weapon.pellets - 1)) * Math.PI * 2 + shotIndex * 0.67;
      const radius = spread * (i % 2 === 0 ? 1 : 0.78);
      dYaw = Math.cos(angle) * radius;
      dPitch = Math.sin(angle) * radius;
    } else if (weapon.pellets === 1 && spread > 0) {
      const angle = shotIndex * 2.39996;
      dYaw = Math.cos(angle) * spread * 0.5;
      dPitch = Math.sin(angle) * spread * 0.5;
    }
    const y = yaw + dYaw;
    const p = Math.max(-1.35, Math.min(1.35, pitch + dPitch));
    const cosP = Math.cos(p);
    directions.push([-Math.sin(y) * cosP, Math.sin(p), -Math.cos(y) * cosP]);
  }
  return directions;
}

/**
 * Ray vs multi-zone bot hitbox (head / body / limb) scaled by bot archetype scale.
 * Returns closest intersection distance `t` and zone, or null if missed.
 */
export function intersectBotHitbox(
  from: readonly [number, number, number],
  dir: readonly [number, number, number],
  botX: number,
  botZ: number,
  scale = 1,
  maxDistance = 100,
): { distance: number; zone: HitboxZone } | null {
  // Check priority zones: head sphere first, then torso sphere, then lower limbs sphere.
  const zones: { cy: number; radius: number; zone: HitboxZone }[] = [
    { cy: 2.08 * scale, radius: 0.36 * scale, zone: 'head' },
    { cy: 1.35 * scale, radius: 0.72 * scale, zone: 'body' },
    { cy: 0.52 * scale, radius: 0.54 * scale, zone: 'limb' },
  ];

  for (const part of zones) {
    const vx = botX - from[0];
    const vy = part.cy - from[1];
    const vz = botZ - from[2];
    const t = vx * dir[0] + vy * dir[1] + vz * dir[2];
    if (t < 0 || t > maxDistance) continue;
    const dist = Math.hypot(vx - dir[0] * t, vy - dir[1] * t, vz - dir[2] * t);
    if (dist <= part.radius) {
      return { distance: t, zone: part.zone };
    }
  }
  return null;
}
