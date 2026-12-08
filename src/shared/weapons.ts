export type WeaponId =
  | 'rifle'
  | 'smg'
  | 'shotgun'
  | 'dmr'
  | 'revolver'
  | 'plasma'
  | 'minigun';
export type HitboxZone = 'head' | 'body' | 'limb';

export const SECRET_WEAPON_PASSCODE = '123';

export type WeaponSpec = {
  id: WeaponId;
  slot: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  code: string;
  label: string;
  category: string;
  perkTag: string;
  description: string;
  auto: boolean;
  infiniteAmmo: boolean;
  lifesteal: number;
  splashRadius: number;
  splashDamage: number;
  adsMoveMult: number;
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

export const WEAPON_ORDER: readonly WeaponId[] = [
  'rifle',
  'smg',
  'shotgun',
  'dmr',
  'revolver',
  'plasma',
  'minigun',
];

export const UNLOCKED_WEAPON_ORDER: readonly WeaponId[] = [
  'rifle',
  'smg',
  'shotgun',
  'dmr',
  'revolver',
  'plasma',
];

export const WEAPONS: Record<WeaponId, WeaponSpec> = {
  rifle: {
    id: 'rifle',
    slot: 1,
    code: 'AEGIS-IX',
    label: 'TRƯỜNG XUNG KÍCH',
    category: 'SÚNG TRƯỜNG',
    perkTag: 'CÂN BẰNG TOÀN DIỆN',
    description:
      'Súng trường xung kích tiêu chuẩn quân đội: ổn định hoàn hảo ở mọi cự ly với kính ngắm Holo khung rỗng.',
    auto: true,
    infiniteAmmo: false,
    lifesteal: 0,
    splashRadius: 0,
    splashDamage: 0,
    adsMoveMult: 0.72,
    magazine: 30,
    cooldownSec: 0.135,
    reloadSec: 1.35,
    damage: 34,
    pellets: 1,
    spreadHip: 0,
    spreadAds: 0,
    adsZoom: 0.77,
    recoilKick: 0.0095,
    maxRange: 95,
    tracerColor: '#8effd8',
    accentHex: '#69f7c6',
    bars: { power: 58, cadence: 82, precision: 85 },
  },
  smg: {
    id: 'smg',
    slot: 2,
    code: 'SPECTRE-MP9',
    label: 'TIỂU LIÊN SIÊU TỐC',
    category: 'TIỂU LIÊN CQB',
    perkTag: '880 RPM · CƠ ĐỘNG CAO',
    description:
      'Tiểu liên giảm thanh băng trống kép 42 viên: tốc độ xả đạn cực đại, thay băng chớp nhoáng và di chuyển linh hoạt khi ngắm.',
    auto: true,
    infiniteAmmo: false,
    lifesteal: 0,
    splashRadius: 0,
    splashDamage: 0,
    adsMoveMult: 0.92,
    magazine: 42,
    cooldownSec: 0.068,
    reloadSec: 1.02,
    damage: 22,
    pellets: 1,
    spreadHip: 0.014,
    spreadAds: 0.003,
    adsZoom: 0.84,
    recoilKick: 0.0055,
    maxRange: 72,
    tracerColor: '#a78bfa',
    accentHex: '#b392ff',
    bars: { power: 44, cadence: 96, precision: 78 },
  },
  shotgun: {
    id: 'shotgun',
    slot: 3,
    code: 'HYDRA-12',
    label: 'SHOTGUN NHIỆT ÁP',
    category: 'SHOTGUN HẠNG NẶNG',
    perkTag: '8 MẢNH ĐẠN RỰC LỬA',
    description:
      'Phóng đồng loạt 8 mảnh đạn nhiệt áp nòng đôi, thổi bay mục tiêu áp sát chỉ trong một nhịp bóp cò.',
    auto: false,
    infiniteAmmo: false,
    lifesteal: 0,
    splashRadius: 0,
    splashDamage: 0,
    adsMoveMult: 0.75,
    magazine: 8,
    cooldownSec: 0.62,
    reloadSec: 1.62,
    damage: 17,
    pellets: 8,
    spreadHip: 0.052,
    spreadAds: 0.028,
    adsZoom: 0.86,
    recoilKick: 0.038,
    maxRange: 38,
    tracerColor: '#ffd280',
    accentHex: '#ffb357',
    bars: { power: 95, cadence: 40, precision: 48 },
  },
  dmr: {
    id: 'dmr',
    slot: 4,
    code: 'VORTEX-SR',
    label: 'BẮN TỈA QUANG HỌC',
    category: 'RAILGUN BẮN TỈA',
    perkTag: 'OPTIC 2.2× · XUYÊN GIÁP',
    description:
      'Súng bắn tỉa điện từ siêu thanh, trang bị thấu kính thu phóng 2.2× trong suốt — 1 viên Headshot hạ gục.',
    auto: false,
    infiniteAmmo: false,
    lifesteal: 0,
    splashRadius: 0,
    splashDamage: 0,
    adsMoveMult: 0.65,
    magazine: 10,
    cooldownSec: 0.4,
    reloadSec: 1.5,
    damage: 64,
    pellets: 1,
    spreadHip: 0.007,
    spreadAds: 0,
    adsZoom: 0.5,
    recoilKick: 0.025,
    maxRange: 120,
    tracerColor: '#7be3ff',
    accentHex: '#56dcff',
    bars: { power: 92, cadence: 52, precision: 99 },
  },
  revolver: {
    id: 'revolver',
    slot: 5,
    code: 'JUDGE-500',
    label: 'LỤC BẠC HẠNG NẶNG',
    category: 'SÚNG LỤC MAGNUM',
    perkTag: '156 SÁT THƯƠNG HEADSHOT',
    description:
      'Đại pháo cầm tay ổ xoay 6 viên cỡ nòng .500 Magnum mạ crôm: uy lực khủng khiếp, tâm điểm tuyệt đối chính xác.',
    auto: false,
    infiniteAmmo: false,
    lifesteal: 0,
    splashRadius: 0,
    splashDamage: 0,
    adsMoveMult: 0.88,
    magazine: 6,
    cooldownSec: 0.34,
    reloadSec: 1.28,
    damage: 78,
    pellets: 1,
    spreadHip: 0.003,
    spreadAds: 0,
    adsZoom: 0.8,
    recoilKick: 0.032,
    maxRange: 98,
    tracerColor: '#ffe57f',
    accentHex: '#ffd86b',
    bars: { power: 97, cadence: 56, precision: 95 },
  },
  plasma: {
    id: 'plasma',
    slot: 6,
    code: 'HELIOS-PLASMA',
    label: 'XUNG NHIỆT HẠCH',
    category: 'VŨ KHÍ NĂNG LƯỢNG',
    perkTag: 'NỔ LAN AOE 2.8M',
    description:
      'Phóng xung cầu plasma siêu nhiệt kích nổ sóng xung kích bán kính 2.8m tại điểm chạm, thiêu đốt cả nhóm mục tiêu đứng gần.',
    auto: true,
    infiniteAmmo: false,
    lifesteal: 0,
    splashRadius: 2.8,
    splashDamage: 18,
    adsMoveMult: 0.78,
    magazine: 24,
    cooldownSec: 0.19,
    reloadSec: 1.42,
    damage: 44,
    pellets: 1,
    spreadHip: 0.004,
    spreadAds: 0,
    adsZoom: 0.78,
    recoilKick: 0.012,
    maxRange: 96,
    tracerColor: '#38f9d7',
    accentHex: '#2af5d6',
    bars: { power: 86, cadence: 74, precision: 90 },
  },
  minigun: {
    id: 'minigun',
    slot: 7,
    code: 'VULCAN-X6',
    label: 'SÁU NÒNG HÚT MÁU',
    category: 'VŨ KHÍ TỐI MẬT',
    perkTag: 'HÚT MÁU · VÔ HẠN ĐẠN',
    description:
      'Đại liên xoay 6 nòng tối mật: vô hạn đạn, không cần nạp đạn, mỗi viên trúng đích hút máu hồi giáp tức thì. Mở khóa bằng mật khẩu bảo mật.',
    auto: true,
    infiniteAmmo: true,
    lifesteal: 6,
    splashRadius: 0,
    splashDamage: 0,
    adsMoveMult: 0.76,
    passcode: SECRET_WEAPON_PASSCODE,
    magazine: 999,
    cooldownSec: 0.06,
    reloadSec: 0,
    damage: 26,
    pellets: 1,
    spreadHip: 0.01,
    spreadAds: 0.0035,
    adsZoom: 0.82,
    recoilKick: 0.0038,
    maxRange: 110,
    tracerColor: '#ff4d79',
    accentHex: '#ff4d79',
    bars: { power: 99, cadence: 100, precision: 89 },
  },
};

export function createFullAmmoMap(): Record<WeaponId, number> {
  return {
    rifle: WEAPONS.rifle.magazine,
    smg: WEAPONS.smg.magazine,
    shotgun: WEAPONS.shotgun.magazine,
    dmr: WEAPONS.dmr.magazine,
    revolver: WEAPONS.revolver.magazine,
    plasma: WEAPONS.plasma.magazine,
    minigun: WEAPONS.minigun.magazine,
  };
}

export const HITBOX_MULTIPLIER: Record<HitboxZone, number> = {
  head: 2.0,
  body: 1.0,
  limb: 0.75,
};

export function isWeaponId(value: unknown): value is WeaponId {
  return (
    value === 'rifle' ||
    value === 'smg' ||
    value === 'shotgun' ||
    value === 'dmr' ||
    value === 'revolver' ||
    value === 'plasma' ||
    value === 'minigun'
  );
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
