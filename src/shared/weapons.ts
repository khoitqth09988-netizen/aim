export type WeaponId = 'rifle' | 'shotgun' | 'dmr' | 'minigun';
export type HitboxZone = 'head' | 'body' | 'limb';

export const SECRET_WEAPON_PASSCODE = '123';

export type WeaponSpec = {
  id: WeaponId;
  slot: 1 | 2 | 3 | 4;
  code: string;
  label: string;
  description: string;
  auto: boolean;
  infiniteAmmo: boolean;
  lifesteal: number;
  passcode?: string;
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
  accentHex: string;
  bars: {
    power: number;
    cadence: number;
    precision: number;
  };
};

export const WEAPON_ORDER: readonly WeaponId[] = ['rifle', 'shotgun', 'dmr', 'minigun'];

export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  rifle: {
    id: 'rifle',
    slot: 1,
    code: 'AEGIS-IX',
    label: 'TRƯỜNG XUNG KÍCH',
    description: 'Cân bằng hoàn hảo ở mọi cự ly, bắn liên thanh tốc độ cao với kính ngắm Holo.',
    auto: true,
    infiniteAmmo: false,
    lifesteal: 0,
    magazine: 30,
    cooldownSec: 0.135,
    reloadSec: 1.38,
    damage: 34,
    pellets: 1,
    spreadHip: 0,
    spreadAds: 0,
    adsZoom: 0.77,
    recoilKick: 0.01,
    maxRange: 95,
    tracerColor: '#8effd8',
    accentHex: '#69f7c6',
    bars: { power: 58, cadence: 82, precision: 84 },
  },
  shotgun: {
    id: 'shotgun',
    slot: 2,
    code: 'HYDRA-12',
    label: 'SHOTGUN CHIẾN THUẬT',
    description: 'Phóng đồng loạt 7 mảnh đạn nhiệt áp, hủy diệt mục tiêu áp sát chỉ trong 1 nhịp.',
    auto: false,
    infiniteAmmo: false,
    lifesteal: 0,
    magazine: 8,
    cooldownSec: 0.64,
    reloadSec: 1.68,
    damage: 17,
    pellets: 7,
    spreadHip: 0.054,
    spreadAds: 0.03,
    adsZoom: 0.86,
    recoilKick: 0.04,
    maxRange: 38,
    tracerColor: '#ffd280',
    accentHex: '#ffb357',
    bars: { power: 94, cadence: 38, precision: 46 },
  },
  dmr: {
    id: 'dmr',
    slot: 3,
    code: 'VORTEX-SR',
    label: 'BẮN TỈA QUANG HỌC',
    description: 'Xuyên giáp vận tốc siêu thanh, trang bị ống ngắm thu phóng sâu — 1 viên Headshot hạ gục.',
    auto: false,
    infiniteAmmo: false,
    lifesteal: 0,
    magazine: 10,
    cooldownSec: 0.4,
    reloadSec: 1.52,
    damage: 64,
    pellets: 1,
    spreadHip: 0.007,
    spreadAds: 0,
    adsZoom: 0.5,
    recoilKick: 0.026,
    maxRange: 115,
    tracerColor: '#7be3ff',
    accentHex: '#56dcff',
    bars: { power: 92, cadence: 52, precision: 98 },
  },
  minigun: {
    id: 'minigun',
    slot: 4,
    code: 'VULCAN-X6',
    label: 'SÁU NÒNG HÚT MÁU',
    description:
      'Đại liên xoay 6 nòng tối mật: vô hạn đạn, không cần nạp đạn, mỗi viên trúng đích hút máu hồi giáp tức thì. Yêu cầu mật khẩu mở khóa.',
    auto: true,
    infiniteAmmo: true,
    lifesteal: 6,
    passcode: SECRET_WEAPON_PASSCODE,
    magazine: 999,
    cooldownSec: 0.062,
    reloadSec: 0,
    damage: 26,
    pellets: 1,
    spreadHip: 0.011,
    spreadAds: 0.004,
    adsZoom: 0.82,
    recoilKick: 0.004,
    maxRange: 108,
    tracerColor: '#ff4d79',
    accentHex: '#ff4d79',
    bars: { power: 98, cadence: 100, precision: 88 },
  },
};

export const HITBOX_MULTIPLIER: Record<HitboxZone, number> = {
  head: 2.0,
  body: 1.0,
  limb: 0.75,
};

export function isWeaponId(value: unknown): value is WeaponId {
  return value === 'rifle' || value === 'shotgun' || value === 'dmr' || value === 'minigun';
}

export function verifyWeaponPasscode(weaponId: WeaponId, code: string): boolean {
  const required = WEAPONS[weaponId].passcode;
  if (!required) return true;
  return code.trim() === required;
}

export function computeDamage(baseDamage: number, zone: HitboxZone): number {
  return Math.max(1, Math.round(baseDamage * HITBOX_MULTIPLIER[zone]));
}

export function computeLifesteal(weapon: WeaponSpec, zone: HitboxZone): number {
  if (weapon.lifesteal <= 0) return 0;
  return zone === 'head' ? Math.round(weapon.lifesteal * 1.5) : weapon.lifesteal;
}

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
      const radial = spread * (0.35 + ((shotIndex * 7) % 5) * 0.13);
      dYaw = Math.cos(angle) * radial;
      dPitch = Math.sin(angle) * radial;
    }
    const y = yaw + dYaw;
    const p = Math.max(-1.35, Math.min(1.35, pitch + dPitch));
    const cosP = Math.cos(p);
    directions.push([-Math.sin(y) * cosP, Math.sin(p), -Math.cos(y) * cosP]);
  }
  return directions;
}

export function intersectBotHitbox(
  from: readonly [number, number, number],
  dir: readonly [number, number, number],
  botX: number,
  botZ: number,
  scale = 1,
  maxDistance = 100,
): { distance: number; zone: HitboxZone } | null {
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
