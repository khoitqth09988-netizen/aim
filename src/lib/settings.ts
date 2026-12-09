import {
  isAgentSkinId,
  isArenaTheme,
  type AgentSkinId,
  type ArenaTheme,
} from '../shared/bots.ts';
import { isMapId, type MapId } from '../shared/maps.ts';

export type CrosshairStyle = 'cross' | 'dot' | 'circle';
export type GraphicsQuality = 'ultra' | 'high' | 'low';
export type CameraPerspective =
  | 'fps'
  | 'tps_right'
  | 'tps_left'
  | 'tps_panoramic'
  | 'tps_front';

export type CameraPerspectiveSpec = {
  id: CameraPerspective;
  label: string;
  shortLabel: string;
  badge: string;
  description: string;
};

export const CAMERA_PERSPECTIVE_ORDER: readonly CameraPerspective[] = [
  'tps_right',
  'tps_left',
  'tps_panoramic',
  'tps_front',
  'fps',
];

export const CAMERA_PERSPECTIVES: Record<CameraPerspective, CameraPerspectiveSpec> = {
  tps_right: {
    id: 'tps_right',
    label: 'VAI PHẢI 3D (TPS)',
    shortLabel: 'VAI PHẢI',
    badge: '3RD · R',
    description: 'Góc nhìn thứ 3 qua vai phải sắc nét, hiển thị trọn vẹn nhân vật 3D & vũ khí.',
  },
  tps_left: {
    id: 'tps_left',
    label: 'VAI TRÁI 3D (TPS)',
    shortLabel: 'VAI TRÁI',
    badge: '3RD · L',
    description: 'Góc nhìn thứ 3 qua vai trái tối ưu kê góc & quan sát bộ giáp bên trái.',
  },
  tps_panoramic: {
    id: 'tps_panoramic',
    label: 'TOÀN CẢNH ĐIỆN ẢNH',
    shortLabel: 'TOÀN CẢNH',
    badge: 'WIDE 3D',
    description: 'Góc máy hành động tầm rộng bao quát chuyển động parkour, động cơ lưng & đấu trường.',
  },
  tps_front: {
    id: 'tps_front',
    label: 'DIỆN MẠO TRƯỚC MẶT',
    shortLabel: 'TRƯỚC MẶT',
    badge: 'HERO 3D',
    description: 'Chiêm ngưỡng trực diện mũ giáp, lõi năng lượng ngực & súng (tự chuyển qua vai khi ngắm).',
  },
  fps: {
    id: 'fps',
    label: 'GÓC NHÌN THỨ 1 (FPS)',
    shortLabel: 'THỨ NHẤT',
    badge: '1ST · FPS',
    description: 'Góc nhìn tay súng thứ nhất truyền thống với kính ngắm quang học cận cảnh.',
  },
};

export function isCameraPerspective(value: unknown): value is CameraPerspective {
  return (
    value === 'fps' ||
    value === 'tps_right' ||
    value === 'tps_left' ||
    value === 'tps_panoramic' ||
    value === 'tps_front'
  );
}

export function cycleCameraPerspective(current: CameraPerspective): CameraPerspective {
  const idx = CAMERA_PERSPECTIVE_ORDER.indexOf(current);
  return CAMERA_PERSPECTIVE_ORDER[(idx + 1) % CAMERA_PERSPECTIVE_ORDER.length];
}

export type GameSettings = {
  agentName: string;
  agentSkin: AgentSkinId;
  cameraMode: CameraPerspective;
  sensitivity: number;
  fov: number;
  volume: number;
  muted: boolean;
  bgmEnabled: boolean;
  crosshairStyle: CrosshairStyle;
  crosshairColor: string;
  quality: GraphicsQuality;
  theme: ArenaTheme;
  mapId: MapId;
  christmasEvent: boolean;
  enemyHighlight: boolean;
  showMinimap: boolean;
  showDamageNumbers: boolean;
  showFps: boolean;
  touchControls: boolean;
};

export const SETTINGS_KEY = 'aimforge-settings-v6';

export const CROSSHAIR_COLORS: readonly { value: string; label: string }[] = [
  { value: '#b9f8d5', label: 'NGỌC LỤC' },
  { value: '#56dcff', label: 'XANH QUANG HỌC' },
  { value: '#ffe066', label: 'VÀNG TÂM ĐIỂM' },
  { value: '#ff6b9d', label: 'HỒNG LASER' },
];

export const DEFAULT_SETTINGS: GameSettings = {
  agentName: 'ĐẶC VỤ 01',
  agentSkin: 'cyber_emerald',
  cameraMode: 'tps_right',
  sensitivity: 1.0,
  fov: 76,
  volume: 0.85,
  muted: false,
  bgmEnabled: true,
  crosshairStyle: 'cross',
  crosshairColor: '#b9f8d5',
  quality: 'ultra',
  theme: 'cyber',
  mapId: 'sector07',
  christmasEvent: true,
  enemyHighlight: true,
  showMinimap: true,
  showDamageNumbers: true,
  showFps: true,
  touchControls: false,
};

function clampNum(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

export function sanitizeSettings(raw: unknown): GameSettings {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_SETTINGS };
  const input = raw as Record<string, unknown>;
  const name = typeof input.agentName === 'string' ? input.agentName.trim().slice(0, 16) : '';
  const agentSkin: AgentSkinId = isAgentSkinId(input.agentSkin)
    ? input.agentSkin
    : DEFAULT_SETTINGS.agentSkin;
  const cameraMode: CameraPerspective = isCameraPerspective(input.cameraMode)
    ? input.cameraMode
    : DEFAULT_SETTINGS.cameraMode;
  const style: CrosshairStyle =
    input.crosshairStyle === 'dot' ||
    input.crosshairStyle === 'circle' ||
    input.crosshairStyle === 'cross'
      ? input.crosshairStyle
      : DEFAULT_SETTINGS.crosshairStyle;
  const quality: GraphicsQuality =
    input.quality === 'low' || input.quality === 'high' || input.quality === 'ultra'
      ? input.quality
      : DEFAULT_SETTINGS.quality;
  const theme: ArenaTheme = isArenaTheme(input.theme) ? input.theme : DEFAULT_SETTINGS.theme;
  const mapId: MapId = isMapId(input.mapId) ? input.mapId : DEFAULT_SETTINGS.mapId;
  const color =
    typeof input.crosshairColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(input.crosshairColor)
      ? input.crosshairColor
      : DEFAULT_SETTINGS.crosshairColor;

  return {
    agentName: name || DEFAULT_SETTINGS.agentName,
    agentSkin,
    cameraMode,
    sensitivity: Number(
      clampNum(input.sensitivity, 0.25, 3.0, DEFAULT_SETTINGS.sensitivity).toFixed(2),
    ),
    fov: Math.round(clampNum(input.fov, 60, 105, DEFAULT_SETTINGS.fov)),
    volume: Number(clampNum(input.volume, 0, 1, DEFAULT_SETTINGS.volume).toFixed(2)),
    muted: Boolean(input.muted),
    bgmEnabled:
      typeof input.bgmEnabled === 'boolean' ? input.bgmEnabled : DEFAULT_SETTINGS.bgmEnabled,
    crosshairStyle: style,
    crosshairColor: color,
    quality,
    theme,
    mapId,
    christmasEvent:
      typeof input.christmasEvent === 'boolean'
        ? input.christmasEvent
        : DEFAULT_SETTINGS.christmasEvent,
    enemyHighlight:
      typeof input.enemyHighlight === 'boolean'
        ? input.enemyHighlight
        : DEFAULT_SETTINGS.enemyHighlight,
    showMinimap:
      typeof input.showMinimap === 'boolean' ? input.showMinimap : DEFAULT_SETTINGS.showMinimap,
    showDamageNumbers:
      typeof input.showDamageNumbers === 'boolean'
        ? input.showDamageNumbers
        : DEFAULT_SETTINGS.showDamageNumbers,
    showFps: typeof input.showFps === 'boolean' ? input.showFps : DEFAULT_SETTINGS.showFps,
    touchControls:
      typeof input.touchControls === 'boolean'
        ? input.touchControls
        : DEFAULT_SETTINGS.touchControls,
  };
}

export function readSettings(): GameSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_SETTINGS };
  try {
    const v6 = localStorage.getItem(SETTINGS_KEY);
    if (v6) return sanitizeSettings(JSON.parse(v6));

    // Migrate from v5 (pre-Christmas-event saves) — enable the event by default.
    const v5 = localStorage.getItem('aimforge-settings-v5');
    if (v5) {
      const parsed = JSON.parse(v5) as Record<string, unknown>;
      const migrated = sanitizeSettings({ ...parsed, christmasEvent: true });
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(migrated));
      } catch {
        /* ignore */
      }
      return migrated;
    }

    const v4 = localStorage.getItem('aimforge-settings-v4');
    if (v4) {
      const parsed = JSON.parse(v4) as Record<string, unknown>;
      const migrated = sanitizeSettings({
        ...parsed,
        cameraMode: 'tps_right',
      });
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(migrated));
      } catch {
        /* ignore */
      }
      return migrated;
    }

    const legacy =
      localStorage.getItem('aimforge-settings-v3') ||
      localStorage.getItem('aimforge-settings-v2') ||
      localStorage.getItem('aimforge-settings-v1');
    if (!legacy) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(legacy) as Record<string, unknown>;
    const legacyVol = typeof parsed.volume === 'number' ? parsed.volume : 0.85;
    const migrated = sanitizeSettings({
      ...parsed,
      cameraMode: 'tps_right',
      muted: false,
      bgmEnabled: true,
      volume: Math.max(0.75, legacyVol),
    });
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(migrated));
    } catch {
      /* ignore */
    }
    return migrated;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function writeSettings(settings: GameSettings): GameSettings {
  const clean = sanitizeSettings(settings);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(clean));
    } catch {
      /* Storage may be unavailable in private mode. */
    }
  }
  return clean;
}
