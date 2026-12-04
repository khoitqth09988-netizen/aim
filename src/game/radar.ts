import { ARENA_HALF, COVER_BLOCKS } from '../shared/arena.ts';
import type { BotKind, PickupData } from '../shared/bots.ts';

export type RadarEntity = {
  x: number;
  z: number;
  kind?: BotKind;
};

export function renderRadar(
  canvas: HTMLCanvasElement,
  selfX: number,
  selfZ: number,
  selfYaw: number,
  bots: readonly RadarEntity[],
  pickups: readonly PickupData[],
  accentColor = '#69f7c6',
  timeSec = 0,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = canvas.width;
  const half = size / 2;
  const scale = (half - 12) / (ARENA_HALF + 2);

  ctx.clearRect(0, 0, size, size);

  // Outer radar disc
  ctx.save();
  ctx.beginPath();
  ctx.arc(half, half, half - 3, 0, Math.PI * 2);
  const bg = ctx.createRadialGradient(half, half, 8, half, half, half - 3);
  bg.addColorStop(0, 'rgba(10, 26, 24, 0.9)');
  bg.addColorStop(1, 'rgba(5, 14, 15, 0.94)');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(185, 248, 213, 0.36)';
  ctx.stroke();
  ctx.clip();

  // Concentric range rings + crosshairs
  ctx.strokeStyle = 'rgba(185, 248, 213, 0.09)';
  ctx.lineWidth = 1;
  for (const r of [half * 0.35, half * 0.68]) {
    ctx.beginPath();
    ctx.arc(half, half, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(half, 6);
  ctx.lineTo(half, size - 6);
  ctx.moveTo(6, half);
  ctx.lineTo(size - 6, half);
  ctx.stroke();

  // Subtle rotating radar sweep
  const sweepAngle = (timeSec * 1.8) % (Math.PI * 2);
  ctx.beginPath();
  ctx.moveTo(half, half);
  ctx.arc(half, half, half, sweepAngle, sweepAngle + 0.42);
  ctx.closePath();
  ctx.fillStyle = 'rgba(105, 247, 198, 0.08)';
  ctx.fill();

  // World space rotated to player's facing direction
  ctx.save();
  ctx.translate(half, half);
  ctx.rotate(selfYaw);

  const toLocal = (wx: number, wz: number): [number, number] => [
    (wx - selfX) * scale,
    (wz - selfZ) * scale,
  ];

  const [bx, bz] = toLocal(-ARENA_HALF, -ARENA_HALF);
  const arenaSpan = ARENA_HALF * 2 * scale;
  ctx.strokeStyle = 'rgba(143, 255, 225, 0.24)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(bx, bz, arenaSpan, arenaSpan);

  // Tactical Cover Bunkers
  ctx.fillStyle = 'rgba(155, 185, 174, 0.36)';
  for (const c of COVER_BLOCKS) {
    const [cx, cz] = toLocal(c.x - c.w / 2, c.z - c.d / 2);
    ctx.fillRect(cx, cz, c.w * scale, c.d * scale);
  }

  // Supply Pickups
  for (const p of pickups) {
    const [px, pz] = toLocal(p.x, p.z);
    ctx.fillStyle = p.kind === 'medkit' ? '#7effbf' : '#7ce2ff';
    ctx.fillRect(px - 2.4, pz - 2.4, 4.8, 4.8);
  }

  // Active Bots with outer pulse halo for Titans
  for (const b of bots) {
    const [ex, ez] = toLocal(b.x, b.z);
    if (b.kind === 'heavy') {
      ctx.beginPath();
      ctx.arc(ex, ez, 6.8, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 59, 127, 0.26)';
      ctx.fill();
    }
    ctx.beginPath();
    const radius = b.kind === 'heavy' ? 4.4 : b.kind === 'rusher' ? 3.0 : 3.5;
    ctx.arc(ex, ez, radius, 0, Math.PI * 2);
    ctx.fillStyle =
      b.kind === 'heavy' ? '#ff3b7f' : b.kind === 'rusher' ? '#ffdd4a' : '#ff7b47';
    ctx.fill();
  }

  ctx.restore();

  // Player Vision Cone (always straight up)
  ctx.beginPath();
  ctx.moveTo(half, half);
  ctx.arc(half, half, half * 0.72, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5);
  ctx.closePath();
  ctx.fillStyle = 'rgba(185, 248, 213, 0.12)';
  ctx.fill();

  // Player Arrowhead
  ctx.beginPath();
  ctx.moveTo(half, half - 5);
  ctx.lineTo(half + 4, half + 4);
  ctx.lineTo(half, half + 2);
  ctx.lineTo(half - 4, half + 4);
  ctx.closePath();
  ctx.fillStyle = accentColor;
  ctx.fill();

  ctx.restore();
}
