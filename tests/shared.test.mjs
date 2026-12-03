import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CROUCH_EYE_HEIGHT,
  STAND_EYE_HEIGHT,
  blockedByCover,
  collides,
  moveWithSlide,
  steerTowardTarget,
} from '../src/shared/arena.ts';
import {
  WEAPONS,
  computeDamage,
  computePelletDirections,
  intersectBotHitbox,
} from '../src/shared/weapons.ts';
import { buildWaveRoster } from '../src/shared/bots.ts';
import { isScore, sortScores } from '../src/lib/scores.ts';
import { sanitizeSettings } from '../src/lib/settings.ts';
import { buildInviteUrl, parseInviteQuery } from '../src/lib/online.ts';

test('arena collision, sliding, low-cover crouch protection, and AI steering work accurately', () => {
  // Center of cover block { x: 0, z: 18, w: 5, d: 3, h: 1.5 } collides
  assert.equal(collides(0, 18), true);
  assert.equal(collides(0, 22), false);

  // Sliding along arena perimeter keeps valid axis movement
  const [nx, nz] = moveWithSlide(26.9, 0, 1.0, -1.5);
  assert.equal(nx, 26.9);
  assert.equal(nz, -1.5);

  // Low cover at (0, 18) has height 1.5m:
  // Bot at (0, 10, y=1.5) shooting at standing player (0, 22, y=1.6) goes ABOVE 1.5m cover -> NOT blocked
  const botFrom = [0, 1.5, 10];
  const standDir = [0, (STAND_EYE_HEIGHT - 0.1 - 1.5) / 12, 1];
  const standLen = Math.hypot(standDir[0], standDir[1], standDir[2]);
  assert.equal(
    blockedByCover(
      botFrom,
      standDir.map(v => v / standLen),
      12 * standLen,
    ),
    false,
  );

  // Same bot shooting at crouching player (0, 22, y=0.95) passes through y ~ 1.15m < 1.5m -> BLOCKED by cover!
  const crouchTargetY = CROUCH_EYE_HEIGHT - 0.12;
  const dx = 0;
  const dy = crouchTargetY - 1.5;
  const dz = 12;
  const len = Math.hypot(dx, dy, dz);
  assert.equal(blockedByCover(botFrom, [dx / len, dy / len, dz / len], len), true);

  // AI steering routes around cover at (0, -15) instead of walking straight into it
  const [vx, vz] = steerTowardTarget(0, -17.2, 0, -12, 0.6, 1);
  assert.ok(Math.abs(vx) > 0.2, 'Expected non-zero lateral steering around cover block');
  assert.equal(collides(0 + vx * 1.1, -17.2 + vz * 1.1, 0.6), false);
});

test('weapons, pellet spread, and multi-zone hitboxes compute expected multipliers', () => {
  assert.equal(computeDamage(WEAPONS.rifle.damage, 'head'), 68);
  assert.equal(computeDamage(WEAPONS.rifle.damage, 'body'), 34);
  assert.equal(computeDamage(WEAPONS.rifle.damage, 'limb'), 26);
  assert.equal(computeDamage(WEAPONS.dmr.damage, 'head'), 124);

  const shotgunRays = computePelletDirections(0, 0, WEAPONS.shotgun, false, 0);
  assert.equal(shotgunRays.length, 7);

  // Ray aimed at bot head (0, 2.08, -10) from (0, 1.7, 0)
  const dyHead = 2.08 - 1.7;
  const distHead = Math.hypot(dyHead, 10);
  const headHit = intersectBotHitbox([0, 1.7, 0], [0, dyHead / distHead, -10 / distHead], 0, -10, 1);
  assert.equal(headHit?.zone, 'head');

  // Ray aimed at bot torso (0, 1.35, -10)
  const dyBody = 1.35 - 1.7;
  const distBody = Math.hypot(dyBody, 10);
  const bodyHit = intersectBotHitbox([0, 1.7, 0], [0, dyBody / distBody, -10 / distBody], 0, -10, 1);
  assert.equal(bodyHit?.zone, 'body');

  // Ray aimed at bot legs (0, 0.45, -10)
  const dyLimb = 0.45 - 1.7;
  const distLimb = Math.hypot(dyLimb, 10);
  const limbHit = intersectBotHitbox([0, 1.7, 0], [0, dyLimb / distLimb, -10 / distLimb], 0, -10, 1);
  assert.equal(limbHit?.zone, 'limb');
});

test('wave roster, score validation with sniper headshots, settings sanitizer, and invite URLs', () => {
  const wave1 = buildWaveRoster(1, 1);
  const wave4Coop = buildWaveRoster(4, 3);
  assert.equal(wave1.length, 6);
  assert.equal(wave1.includes('heavy'), false);
  assert.ok(wave4Coop.length > wave1.length);
  assert.equal(wave4Coop.includes('heavy'), true);

  // 1-shot DMR headshot score (5 shots, 5 hits, 5 kills, 5 headshots) is accepted
  const sniperScore = {
    name: 'XẠ THỦ',
    kills: 5,
    shots: 5,
    hits: 5,
    headshots: 5,
    wave: 2,
    mode: 'waves',
    time: 18,
    difficulty: 'hard',
    date: new Date().toISOString(),
  };
  assert.equal(isScore(sniperScore), true);

  // Impossible kills > hits is rejected
  assert.equal(isScore({ ...sniperScore, kills: 6 }), false);

  const sorted = sortScores([
    { ...sniperScore, kills: 4, wave: 3 },
    { ...sniperScore, kills: 5, wave: 1 },
  ]);
  assert.equal(sorted[0].kills, 5);

  const clean = sanitizeSettings({
    agentName: '  SIÊU ĐẶC VỤ RẤT DÀI TÊN  ',
    sensitivity: 99,
    fov: 30,
    volume: -1,
    crosshairStyle: 'circle',
  });
  assert.equal(clean.agentName.length <= 16, true);
  assert.equal(clean.sensitivity, 3);
  assert.equal(clean.fov, 60);
  assert.equal(clean.volume, 0);
  assert.equal(clean.crosshairStyle, 'circle');

  const inviteUrl = buildInviteUrl('https://aimforge.example/', {
    url: 'wss://coop.example/multiplayer',
    room: 'ALPHA_1',
    name: 'KHOI',
    difficulty: 'hard',
    mode: 'waves',
  });
  const parsed = parseInviteQuery(new URL(inviteUrl).search);
  assert.deepEqual(parsed, {
    server: 'wss://coop.example/multiplayer',
    room: 'ALPHA_1',
    difficulty: 'hard',
    mode: 'waves',
  });
});
