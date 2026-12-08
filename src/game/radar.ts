import { ARENA_HALF, COVER_BLOCKS, type CoverBlock } from '../shared/arena.ts';
import type { BotKind, PickupData } from '../shared/bots.ts';

export type RadarEntity = {
  x: number;
  z: number;
  kind?: BotKind;
};

const staticDiscCache = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();

function getStaticRadarDisc(target: HTMLCanvasElement): HTMLCanvasElement {
  const cached = staticDiscCache.get(target);
  if (cached && cached.width === target.width) return cached;

  const off = document.createElement('canvas');
  off.width = target.width;
  off.height = target.height;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const size = off.width;
  const half = size / 2;

  ctx.beginPath();
  ctx.arc(half, half, half - 3, 0, Math.PI * 2);
  const bg = ctx.createRadialGradient(half, half, 8, half, half, half - 3);
  bg.addColorStop(0, 'rgba(10, 26, 28, 0.92)');
  bg.addColorStop(1, 'rgba(5, 13, 16, 0.96)');
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(185, 248, 224, 0.38)';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(185, 248, 224, 0.09)';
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

  staticDiscCache.set(target, off);
  return off;
}

export function renderRadar(
  canvas: HTMLCanvasElement,
  selfX: number,
  selfZ: number,
  selfYaw: number,
  bots: readonly RadarEntity[],
  pickups: readonly PickupData[],
  accentColor = '#69f7c6',
  timeSec = 0,
  coverBlocks: readonly CoverBlock[] = COVER_BLOCKS,
  arenaHalf = ARENA_HALF,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = canvas.width;
  const half = size / 2;
  const scale = (half - 12) / (arenaHalf + 2);

  ctx.clearRect(0, 0, size, size);
  ctx.drawImage(getStaticRadarDisc(canvas), 0, 0);

  ctx.save();
  ctx.beginPath();
  ctx.arc(half, half, half - 3, 0, Math.PI * 2);
  ctx.clip();

  // Subtle rotating radar sweep
  const sweepAngle = (timeSec * 1.9) % (Math.PI * 2);
  ctx.beginPath();
  ctx.moveTo(half, half);
  ctx.arc(half, half, half, sweepAngle, sweepAngle + 0.44);
  ctx.closePath();
  ctx.fillStyle = 'rgba(105, 247, 198, 0.08)';
  ctx.fill();

  // World space rotated to player's facing direction
  ctx.save();
  ctx.translate(half, half);
  ctx.rotate(selfYaw);

  const bx = (-arenaHalf - selfX) * scale;
  const bz = (-arenaHalf - selfZ) * scale;
  const arenaSpan = arenaHalf * 2 * scale;
  ctx.strokeStyle = 'rgba(165, 245, 232, 0.28)';
  ctx.lineWidth = 1.3;
  ctx.strokeRect(bx, bz, arenaSpan, arenaSpan);

  ctx.fillStyle = 'rgba(170, 200, 195, 0.4)';
  for (let i = 0; i < coverBlocks.length; i++) {
    const c = coverBlocks[i];
    ctx.fillRect(
      (c.x - c.w * 0.5 - selfX) * scale,
      (c.z - c.d * 0.5 - selfZ) * scale,
      c.w * scale,
      c.d * scale,
    );
  }

  for (let i = 0; i < pickups.length; i++) {
    const p = pickups[i];
    ctx.fillStyle = p.kind === 'medkit' ? '#7effbf' : '#7ce2ff';
    ctx.fillRect((p.x - selfX) * scale - 2.5, (p.z - selfZ) * scale - 2.5, 5.0, 5.0);
  }

  for (let i = 0; i < bots.length; i++) {
    const b = bots[i];
    const ex = (b.x - selfX) * scale;
    const ez = (b.z - selfZ) * scale;
    if (b.kind === 'heavy') {
      ctx.beginPath();
      ctx.arc(ex, ez, 7.0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 46, 126, 0.3)';
      ctx.fill();
    } else if (b.kind === 'ronin') {
      // Diamond melee threat marker for Ronin sword assassin
      ctx.beginPath();
      ctx.moveTo(ex, ez - 5.2);
      ctx.lineTo(ex + 5.2, ez);
      ctx.lineTo(ex, ez + 5.2);
      ctx.lineTo(ex - 5.2, ez);
      ctx.closePath();
      ctx.fillStyle = '#ff3864';
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    const radius =
      b.kind === 'heavy' ? 4.5 : b.kind === 'warden' ? 4.0 : b.kind === 'rusher' ? 3.2 : 3.6;
    ctx.arc(ex, ez, radius, 0, Math.PI * 2);
    ctx.fillStyle =
      b.kind === 'heavy'
        ? '#ff2e7e'
        : b.kind === 'warden'
          ? '#4dff9b'
          : b.kind === 'phantom'
            ? '#38e8ff'
            : b.kind === 'rusher'
              ? '#ffe03d'
              : '#ff6b35';
    ctx.fill();
  }

  ctx.restore();

  // Player Vision Cone
  ctx.beginPath();
  ctx.moveTo(half, half);
  ctx.arc(half, half, half * 0.72, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5);
  ctx.closePath();
  ctx.fillStyle = 'rgba(195, 250, 232, 0.13)';
  ctx.fill();

  // Player Arrowhead
  ctx.beginPath();
  ctx.moveTo(half, half - 5.5);
  ctx.lineTo(half + 4.2, half + 4.2);
  ctx.lineTo(half, half + 2);
  ctx.lineTo(half - 4.2, half + 4.2);
  ctx.closePath();
  ctx.fillStyle = accentColor;
  ctx.fill();

  ctx.restore();
}
