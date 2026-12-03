import {
  isDifficulty,
  isGameMode,
  type BotKind,
  type Difficulty,
  type GameMode,
  type PickupData,
  type PickupKind,
} from '../shared/bots.ts';
import type { WeaponId } from '../shared/weapons.ts';

export type OnlineConfig = {
  url: string;
  room: string;
  name: string;
  difficulty?: Difficulty;
  mode?: GameMode;
};

export type RemotePlayer = {
  id: string;
  name: string;
  x: number;
  y?: number;
  z: number;
  yaw: number;
  health: number;
  kills?: number;
  downed?: boolean;
  bleedout?: number;
  weapon?: WeaponId;
};

export type RemoteBot = {
  id: number;
  kind?: BotKind;
  x: number;
  z: number;
  health: number;
  maxHealth?: number;
};

export type OnlineSelf = {
  x: number;
  z: number;
  health: number;
  ammo: number;
  weapon?: WeaponId;
  ammos?: Record<WeaponId, number>;
  medkits: number;
  kills: number;
  shots: number;
  hits: number;
  headshots?: number;
  time: number;
  reloading: boolean;
  downed?: boolean;
  bleedout?: number;
};

export type OnlineMessage =
  | {
      type: 'joined';
      id: string;
      x: number;
      z: number;
      room: string;
      difficulty?: Difficulty;
      mode?: GameMode;
      wave?: number;
    }
  | {
      type: 'snapshot';
      bots: RemoteBot[];
      players: RemotePlayer[];
      pickups?: PickupData[];
      self: OnlineSelf;
      wave?: number;
      remaining?: number;
      mode?: GameMode;
      difficulty?: Difficulty;
    }
  | { type: 'hit'; bot: number; killed: boolean; headshot?: boolean; damage?: number }
  | {
      type: 'tracer';
      from: [number, number, number];
      to: [number, number, number];
      color: string;
      actor?: string;
    }
  | { type: 'damage'; health: number; downed?: boolean }
  | { type: 'revived'; by: string; health: number }
  | { type: 'wave'; wave: number; total: number }
  | { type: 'pickup'; kind: PickupKind }
  | { type: 'pong'; t: number }
  | { type: 'defeated'; self: OnlineSelf }
  | { type: 'error'; message: string }
  | { type: 'disconnected' };

export type OnlineSession = {
  socket: WebSocket;
  config: OnlineConfig;
  id: string;
  joined: boolean;
  pingMs: number;
  queue: OnlineMessage[];
};

export function normalizeServer(input: string): string {
  const url = new URL(input.trim());
  if (url.protocol === 'https:') url.protocol = 'wss:';
  if (url.protocol === 'http:') url.protocol = 'ws:';
  if (
    !['ws:', 'wss:'].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    (url.pathname !== '/' && url.pathname !== '/multiplayer')
  ) {
    throw new Error('Địa chỉ máy chủ không hợp lệ.');
  }
  if (typeof window !== 'undefined' && window.location.protocol === 'https:' && url.protocol !== 'wss:') {
    throw new Error('Trang HTTPS cần máy chủ có WSS (TLS).');
  }
  url.pathname = '/multiplayer';
  return url.toString();
}

export function scoreServer(url: string): string {
  const parsed = new URL(url);
  parsed.protocol = parsed.protocol === 'wss:' ? 'https:' : 'http:';
  parsed.pathname = '/api/online-scores';
  return parsed.toString();
}

export function sendOnline(session: OnlineSession | null, message: object): void {
  if (session?.socket.readyState === WebSocket.OPEN) {
    session.socket.send(JSON.stringify(message));
  }
}

export function buildInviteUrl(baseHref: string, config: OnlineConfig): string {
  const url = new URL(baseHref);
  url.searchParams.set('server', config.url);
  url.searchParams.set('room', config.room);
  if (config.difficulty) url.searchParams.set('difficulty', config.difficulty);
  if (config.mode) url.searchParams.set('mode', config.mode);
  return url.toString();
}

export function parseInviteQuery(search: string): {
  server?: string;
  room?: string;
  difficulty?: Difficulty;
  mode?: GameMode;
} | null {
  const params = new URLSearchParams(search);
  const server = params.get('server')?.trim() || undefined;
  const rawRoom = params.get('room')?.trim().toUpperCase() || undefined;
  const room = rawRoom && /^[A-Z0-9_-]{1,16}$/.test(rawRoom) ? rawRoom : undefined;
  const diffParam = params.get('difficulty');
  const modeParam = params.get('mode');
  const difficulty = isDifficulty(diffParam) ? diffParam : undefined;
  const mode = isGameMode(modeParam) ? modeParam : undefined;
  if (!server && !room) return null;
  return { server, room, difficulty, mode };
}
