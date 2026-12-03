import { ARENA_HALF, COVER_BLOCKS } from '../shared/arena.ts';
import type { BotKind, PickupData } from '../shared/bots.ts';

export type RadarEntity = {
  x: number;
  z: number;
  kind?: BotKind;
  downed?: boolean;
};

export function renderRadar(
  canvas: HTMLCanvasElement,
  selfX: number,
  selfZ: number,
  selfYaw: number,
  bots: readonly RadarEntity[],
  allies: readonly RadarEntity[],
  pickups: readonly PickupData[],
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = canvas.width;
  const half = size / 2;
  const scale = (half - 10) / (ARENA_HALF + 2);

  ctx.clearRect(0, 0, size, size);

  // Circular radar background
  ctx.save();
  ctx.beginPath();
  ctx.arc(half, half, half - 2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(8, 19, 16, 0.82)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(185, 248, 213, 0.35)';
  ctx.stroke();
  ctx.clip();

  // Concentric range rings
  ctx.strokeStyle = 'rgba(185, 248, 213, 0.1)';
  ctx.lineWidth = 1;
  for (const r of [half * 0.38, half * 0.72]) {
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Rotate world around player so "up" on radar is always where the player is looking!
  ctx.save();
  ctx.translate(half, half);
  ctx.rotate(selfYaw);

  const toLocal = (wx: number, wz: number): [number, number] => [
    (wx - selfX) * scale,
    (wz - selfZ) * scale,
  ];

  // Arena boundary box
  const [bx, bz] = toLocal(-ARENA_HALF, -ARENA_HALF);
  const arenaSpan = ARENA_HALF * 2 * scale;
  ctx.strokeStyle = 'rgba(143, 255, 225, 0.25)';
  ctx.strokeRect(bx, bz, arenaSpan, arenaSpan);

  // Cover blocks
  ctx.fillStyle = 'rgba(145, 175, 158, 0.34)';
  for (const c of COVER_BLOCKS) {
    const [cx, cz] = toLocal(c.x - c.w / 2, c.z - c.d / 2);
    ctx.fillRect(cx, cz, c.w * scale, c.d * scale);
  }

  // Supply Pickups
  for (const p of pickups) {
    const [px, pz] = toLocal(p.x, p.z);
    ctx.fillStyle = p.kind === 'medkit' ? '#7dffb3' : '#73dbff';
    ctx.fillRect(px - 2.2, pz - 2.2, 4.4, 4.4);
  }

  // Allies
  for (const a of allies) {
    const [ax, az] = toLocal(a.x, a.z);
    ctx.beginPath();
    ctx.arc(ax, az, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = a.downed ? '#ff6448' : '#7efcd2';
    ctx.fill();
  }

  // Active Bots
  for (const b of bots) {
    const [ex, ez] = toLocal(b.x, b.z);
    ctx.beginPath();
    const radius = b.kind === 'heavy' ? 4.4 : b.kind === 'rusher' ? 2.8 : 3.3;
    ctx.arc(ex, ez, radius, 0, Math.PI * 2);
    ctx.fillStyle =
      b.kind === 'heavy' ? '#ff477e' : b.kind === 'rusher' ? '#ffda57' : '#ff8a59';
    ctx.fill();
  }

  ctx.restore();

  // Player FOV cone (always pointing straight up in radar space)
  ctx.beginPath();
  ctx.moveTo(half, half);
  ctx.arc(half, half, half * 0.65, -Math.PI / 2 - 0.52, -Math.PI / 2 + 0.52);
  ctx.closePath();
  ctx.fillStyle = 'rgba(185, 248, 213, 0.11)';
  ctx.fill();

  // Center player marker
  ctx.beginPath();
  ctx.arc(half, half, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.restore();
}
