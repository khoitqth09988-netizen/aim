export type CrosshairStyle = 'cross' | 'dot' | 'circle';
export type GraphicsQuality = 'high' | 'low';

export type GameSettings = {
  agentName: string;
  sensitivity: number;
  fov: number;
  volume: number;
  muted: boolean;
  crosshairStyle: CrosshairStyle;
  crosshairColor: string;
  quality: GraphicsQuality;
  showMinimap: boolean;
  touchControls: boolean;
};

export const SETTINGS_KEY = 'aimforge-settings-v1';

export const CROSSHAIR_COLORS: readonly { value: string; label: string }[] = [
  { value: '#ddffdf', label: 'XANH BẠC HÀ' },
  { value: '#63f5ff', label: 'XANH CYAN' },
  { value: '#ffe46b', label: 'VÀNG QUANG HỌC' },
  { value: '#ff7b9c', label: 'HỒNG LASER' },
];

export const DEFAULT_SETTINGS: GameSettings = {
  agentName: 'ĐẶC VỤ',
  sensitivity: 1.0,
  fov: 72,
  volume: 0.75,
  muted: false,
  crosshairStyle: 'cross',
  crosshairColor: '#ddffdf',
  quality: 'high',
  showMinimap: true,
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
  const style: CrosshairStyle =
    input.crosshairStyle === 'dot' || input.crosshairStyle === 'circle' || input.crosshairStyle === 'cross'
      ? input.crosshairStyle
      : DEFAULT_SETTINGS.crosshairStyle;
  const quality: GraphicsQuality =
    input.quality === 'low' || input.quality === 'high' ? input.quality : DEFAULT_SETTINGS.quality;
  const color =
    typeof input.crosshairColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(input.crosshairColor)
      ? input.crosshairColor
      : DEFAULT_SETTINGS.crosshairColor;

  return {
    agentName: name || DEFAULT_SETTINGS.agentName,
    sensitivity: Number(clampNum(input.sensitivity, 0.25, 3.0, DEFAULT_SETTINGS.sensitivity).toFixed(2)),
    fov: Math.round(clampNum(input.fov, 60, 105, DEFAULT_SETTINGS.fov)),
    volume: Number(clampNum(input.volume, 0, 1, DEFAULT_SETTINGS.volume).toFixed(2)),
    muted: Boolean(input.muted),
    crosshairStyle: style,
    crosshairColor: color,
    quality,
    showMinimap: typeof input.showMinimap === 'boolean' ? input.showMinimap : DEFAULT_SETTINGS.showMinimap,
    touchControls: typeof input.touchControls === 'boolean' ? input.touchControls : DEFAULT_SETTINGS.touchControls,
  };
}

export function readSettings(): GameSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_SETTINGS };
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return sanitizeSettings(JSON.parse(raw));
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
