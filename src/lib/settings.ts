import {
  isAgentSkinId,
  isArenaTheme,
  type AgentSkinId,
  type ArenaTheme,
} from '../shared/bots.ts';
import { isMapId, type MapId } from '../shared/maps.ts';

export type CrosshairStyle = 'cross' | 'dot' | 'circle';
export type GraphicsQuality = 'ultra' | 'high' | 'low';

export type GameSettings = {
  agentName: string;
  agentSkin: AgentSkinId;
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
  enemyHighlight: boolean;
  showMinimap: boolean;
  showDamageNumbers: boolean;
  showFps: boolean;
  touchControls: boolean;
};

export const SETTINGS_KEY = 'aimforge-settings-v4';

export const CROSSHAIR_COLORS: readonly { value: string; label: string }[] = [
  { value: '#b9f8d5', label: 'NGỌC LỤC' },
  { value: '#56dcff', label: 'XANH QUANG HỌC' },
  { value: '#ffe066', label: 'VÀNG TÂM ĐIỂM' },
  { value: '#ff6b9d', label: 'HỒNG LASER' },
];

export const DEFAULT_SETTINGS: GameSettings = {
  agentName: 'ĐẶC VỤ 01',
  agentSkin: 'cyber_emerald',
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
    const v4 = localStorage.getItem(SETTINGS_KEY);
    if (v4) return sanitizeSettings(JSON.parse(v4));

    const legacy =
      localStorage.getItem('aimforge-settings-v3') ||
      localStorage.getItem('aimforge-settings-v2') ||
      localStorage.getItem('aimforge-settings-v1');
    if (!legacy) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(legacy) as Record<string, unknown>;
    const legacyVol = typeof parsed.volume === 'number' ? parsed.volume : 0.85;
    const migrated = sanitizeSettings({
      ...parsed,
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
