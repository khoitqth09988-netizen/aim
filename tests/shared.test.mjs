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
import { ARENA_THEMES, buildWaveRoster, isArenaTheme, isGameMode } from '../src/shared/bots.ts';
import { computeCareerProfile, computeMatchXp, isScore, sortScores } from '../src/lib/scores.ts';
import { sanitizeSettings } from '../src/lib/settings.ts';

test('arena collision, sliding, low-cover crouch protection, and AI steering work accurately', () => {
  assert.equal(collides(0, 18), true);
  assert.equal(collides(0, 22), false);

  const [nx, nz] = moveWithSlide(26.9, 0, 1.0, -1.5);
  assert.equal(nx, 26.9);
  assert.equal(nz, -1.5);

  // Low cover at (0, 18) has height 1.5m: standing player is exposed, crouching player is protected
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

  const crouchTargetY = CROUCH_EYE_HEIGHT - 0.12;
  const dy = crouchTargetY - 1.5;
  const dz = 12;
  const len = Math.hypot(0, dy, dz);
  assert.equal(blockedByCover(botFrom, [0, dy / len, dz / len], len), true);

  const [vx, vz] = steerTowardTarget(0, -17.2, 0, -12, 0.6, 1);
  assert.ok(Math.abs(vx) > 0.2);
  assert.equal(collides(0 + vx * 1.1, -17.2 + vz * 1.1, 0.6), false);
});

test('weapons, pellet spread, and multi-zone hitboxes compute expected multipliers', () => {
  assert.equal(computeDamage(WEAPONS.rifle.damage, 'head'), 68);
  assert.equal(computeDamage(WEAPONS.rifle.damage, 'body'), 34);
  assert.equal(computeDamage(WEAPONS.rifle.damage, 'limb'), 26);
  assert.equal(computeDamage(WEAPONS.dmr.damage, 'head'), 128);

  const shotgunRays = computePelletDirections(0, 0, WEAPONS.shotgun, false, 0);
  assert.equal(shotgunRays.length, 7);

  const dyHead = 2.08 - 1.7;
  const distHead = Math.hypot(dyHead, 10);
  const headHit = intersectBotHitbox([0, 1.7, 0], [0, dyHead / distHead, -10 / distHead], 0, -10, 1);
  assert.equal(headHit?.zone, 'head');

  const dyBody = 1.35 - 1.7;
  const distBody = Math.hypot(dyBody, 10);
  const bodyHit = intersectBotHitbox([0, 1.7, 0], [0, dyBody / distBody, -10 / distBody], 0, -10, 1);
  assert.equal(bodyHit?.zone, 'body');

  const dyLimb = 0.45 - 1.7;
  const distLimb = Math.hypot(dyLimb, 10);
  const limbHit = intersectBotHitbox([0, 1.7, 0], [0, dyLimb / distLimb, -10 / distLimb], 0, -10, 1);
  assert.equal(limbHit?.zone, 'limb');
});

test('offline modes, themes, career XP progression, score sorting, and graphics settings validate', () => {
  assert.equal(isGameMode('waves'), true);
  assert.equal(isGameMode('timeattack'), true);
  assert.equal(isGameMode('endless'), true);
  assert.equal(isArenaTheme('cyber'), true);
  assert.equal(isArenaTheme('solar'), true);
  assert.equal(isArenaTheme('cryo'), true);
  assert.ok(ARENA_THEMES.cyber.accentColor.startsWith('#'));

  const wave1 = buildWaveRoster(1, 1);
  const wave4 = buildWaveRoster(4, 1);
  assert.equal(wave1.length, 6);
  assert.equal(wave4.includes('heavy'), true);

  const matchA = {
    name: 'ĐẶC VỤ 01',
    kills: 18,
    shots: 24,
    hits: 20,
    headshots: 10,
    points: 3450,
    maxStreak: 6,
    wave: 4,
    mode: 'waves',
    time: 85,
    difficulty: 'hard',
    date: new Date().toISOString(),
  };
  const matchB = {
    ...matchA,
    kills: 22,
    shots: 30,
    hits: 24,
    points: 2900,
    mode: 'timeattack',
  };

  assert.equal(isScore(matchA), true);
  assert.equal(isScore(matchB), true);
  assert.equal(isScore({ ...matchA, kills: 25 }), false);

  // Points sort first ahead of raw kill count
  const sorted = sortScores([matchB, matchA]);
  assert.equal(sorted[0].points, 3450);

  const xp = computeMatchXp(matchA);
  assert.ok(xp > 500);
  const career = computeCareerProfile([matchA, matchB]);
  assert.ok(career.level >= 2);
  assert.equal(career.totalKills, 40);
  assert.equal(career.bestPoints, 3450);
  assert.equal(career.bestWave, 4);

  const clean = sanitizeSettings({
    agentName: '  SIÊU XẠ THỦ  ',
    sensitivity: 1.45,
    fov: 92,
    quality: 'ultra',
    theme: 'solar',
    showDamageNumbers: false,
  });
  assert.equal(clean.agentName, 'SIÊU XẠ THỦ');
  assert.equal(clean.quality, 'ultra');
  assert.equal(clean.theme, 'solar');
  assert.equal(clean.showDamageNumbers, false);
});
