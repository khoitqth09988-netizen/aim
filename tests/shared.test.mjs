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
import { ARENA_MAPS, MAP_ORDER, isMapId } from '../src/shared/maps.ts';
import {
  SECRET_WEAPON_PASSCODE,
  UNLOCKED_WEAPON_ORDER,
  WEAPONS,
  WEAPON_ORDER,
  computeDamage,
  computeLifesteal,
  computePelletDirections,
  createFullAmmoMap,
  intersectBotHitbox,
  isWeaponId,
  verifyWeaponPasscode,
} from '../src/shared/weapons.ts';
import {
  AGENT_SKINS,
  AGENT_SKIN_ORDER,
  ARENA_THEMES,
  BOT_ORDER,
  BOT_SPECS,
  buildWaveRoster,
  isAgentSkinId,
  isArenaTheme,
  isGameMode,
  pickEndlessBotKind,
} from '../src/shared/bots.ts';
import { computeCareerProfile, computeMatchXp, isScore, sortScores } from '../src/lib/scores.ts';
import { sanitizeSettings } from '../src/lib/settings.ts';
import { SoundEngine } from '../src/game/audio.ts';
import { readFileSync } from 'node:fs';

test('all 11 maps (including 10 brand-new maps) have valid non-colliding spawns and cover geometry', () => {
  assert.equal(MAP_ORDER.length, 11);
  const newMaps = MAP_ORDER.filter(id => ARENA_MAPS[id].isNew);
  assert.equal(newMaps.length, 10);

  for (const id of MAP_ORDER) {
    assert.equal(isMapId(id), true);
    const spec = ARENA_MAPS[id];
    assert.ok(spec.halfSize >= 24 && spec.halfSize <= 34, `${id} halfSize in expected range`);
    assert.ok(spec.coverBlocks.length >= 7, `${id} has rich tactical cover`);
    assert.ok(spec.floorPattern.length > 0, `${id} has PBR floorPattern`);
    assert.ok(
      spec.cloudIntensity >= 0 && spec.cloudIntensity <= 1,
      `${id} has valid cloudIntensity`,
    );

    const [px, pz] = spec.playerSpawn;
    assert.equal(
      collides(px, pz, 0.55, spec.coverBlocks, spec.halfSize),
      false,
      `${id} playerSpawn (${px}, ${pz}) must be clear`,
    );

    for (const [bx, bz] of spec.botSpawns) {
      assert.equal(
        collides(bx, bz, 0.65, spec.coverBlocks, spec.halfSize),
        false,
        `${id} botSpawn (${bx}, ${bz}) must not overlap cover`,
      );
    }
    for (const [rx, rz] of spec.respawnSpots) {
      assert.equal(
        collides(rx, rz, 0.65, spec.coverBlocks, spec.halfSize),
        false,
        `${id} respawnSpot (${rx}, ${rz}) must not overlap cover`,
      );
    }
  }
});

test('arena collision, sliding, low-cover crouch protection, and AI steering work accurately', () => {
  assert.equal(collides(0, 17.5), true);
  assert.equal(collides(0, 22.5), false);

  const [nx, nz] = moveWithSlide(26.9, 0, 1.0, -1.5);
  assert.equal(nx, 26.9);
  assert.equal(nz, -1.5);

  const botFrom = [0, 1.45, 10];
  const standDir = [0, (STAND_EYE_HEIGHT - 0.1 - 1.45) / 12.5, 1];
  const standLen = Math.hypot(standDir[0], standDir[1], standDir[2]);
  assert.equal(
    blockedByCover(
      botFrom,
      standDir.map(v => v / standLen),
      12.5 * standLen,
    ),
    false,
  );

  const crouchTargetY = CROUCH_EYE_HEIGHT - 0.12;
  const dy = crouchTargetY - 1.45;
  const dz = 12.5;
  const len = Math.hypot(0, dy, dz);
  assert.equal(blockedByCover(botFrom, [0, dy / len, dz / len], len), true);

  const [vx, vz] = steerTowardTarget(0, -17.2, 0, -11, 0.6, 1);
  assert.ok(Math.abs(vx) > 0.2);
  assert.equal(collides(0 + vx * 1.1, -17.2 + vz * 1.1, 0.6), false);
});

test('7-weapon arsenal, AoE plasma splash, revolver, SMG, and Vulcan-X6 passcode validate', () => {
  assert.equal(WEAPON_ORDER.length, 7);
  assert.equal(UNLOCKED_WEAPON_ORDER.length, 6);
  for (const id of WEAPON_ORDER) {
    assert.equal(isWeaponId(id), true);
  }

  const fullAmmo = createFullAmmoMap();
  assert.equal(fullAmmo.rifle, 30);
  assert.equal(fullAmmo.smg, 42);
  assert.equal(fullAmmo.shotgun, 8);
  assert.equal(fullAmmo.dmr, 10);
  assert.equal(fullAmmo.revolver, 6);
  assert.equal(fullAmmo.plasma, 24);
  assert.equal(fullAmmo.minigun, 999);

  // Secret slot 7 VULCAN-X6 6-barrel lifesteal minigun
  assert.equal(WEAPONS.minigun.slot, 7);
  assert.equal(WEAPONS.minigun.infiniteAmmo, true);
  assert.equal(WEAPONS.minigun.reloadSec, 0);
  assert.equal(WEAPONS.minigun.passcode, SECRET_WEAPON_PASSCODE);
  assert.equal(SECRET_WEAPON_PASSCODE, '123');
  assert.equal(verifyWeaponPasscode('minigun', '123'), true);
  assert.equal(verifyWeaponPasscode('minigun', ' 123 '), true);
  assert.equal(verifyWeaponPasscode('minigun', '999'), false);
  assert.equal(verifyWeaponPasscode('rifle', ''), true);

  // HELIOS-PLASMA AoE splash properties
  assert.ok(WEAPONS.plasma.splashRadius > 2);
  assert.ok(WEAPONS.plasma.splashDamage >= 15);

  assert.equal(computeLifesteal(WEAPONS.rifle, 'head'), 0);
  assert.equal(computeLifesteal(WEAPONS.minigun, 'body'), 6);
  assert.equal(computeLifesteal(WEAPONS.minigun, 'head'), 9);

  assert.equal(computeDamage(WEAPONS.rifle.damage, 'head'), 68);
  assert.equal(computeDamage(WEAPONS.revolver.damage, 'head'), 156);
  assert.equal(computeDamage(WEAPONS.dmr.damage, 'head'), 128);
  assert.equal(computeDamage(WEAPONS.minigun.damage, 'head'), 52);

  const shotgunRays = computePelletDirections(0, 0, WEAPONS.shotgun, false, 0);
  assert.equal(shotgunRays.length, 8);

  const dyHead = 2.08 - 1.7;
  const distHead = Math.hypot(dyHead, 10);
  const headHit = intersectBotHitbox(
    [0, 1.7, 0],
    [0, dyHead / distHead, -10 / distHead],
    0,
    -10,
    1,
  );
  assert.equal(headHit?.zone, 'head');

  const dyBody = 1.35 - 1.7;
  const distBody = Math.hypot(dyBody, 10);
  const bodyHit = intersectBotHitbox(
    [0, 1.7, 0],
    [0, dyBody / distBody, -10 / distBody],
    0,
    -10,
    1,
  );
  assert.equal(bodyHit?.zone, 'body');

  const dyLimb = 0.45 - 1.7;
  const distLimb = Math.hypot(dyLimb, 10);
  const limbHit = intersectBotHitbox(
    [0, 1.7, 0],
    [0, dyLimb / distLimb, -10 / distLimb],
    0,
    -10,
    1,
  );
  assert.equal(limbHit?.zone, 'limb');
});

test('5 character classes, 4 agent skins, BGM settings, and career XP progression validate', () => {
  assert.equal(BOT_ORDER.length, 5);
  assert.ok(BOT_SPECS.phantom.fireRange > BOT_SPECS.striker.fireRange);
  assert.ok(BOT_SPECS.warden.maxHealth > BOT_SPECS.striker.maxHealth);
  assert.equal(AGENT_SKIN_ORDER.length, 4);
  for (const skinId of AGENT_SKIN_ORDER) {
    assert.equal(isAgentSkinId(skinId), true);
    assert.ok(AGENT_SKINS[skinId].glowColor.startsWith('#'));
  }

  assert.equal(isGameMode('waves'), true);
  assert.equal(isGameMode('timeattack'), true);
  assert.equal(isGameMode('endless'), true);
  assert.equal(isArenaTheme('cyber'), true);
  assert.ok(ARENA_THEMES.cyber.accentColor.startsWith('#'));

  const wave1 = buildWaveRoster(1, 1);
  const wave2 = buildWaveRoster(2, 1);
  const wave4 = buildWaveRoster(4, 1);
  assert.equal(wave1.length, 6);
  assert.equal(wave2.includes('phantom'), true);
  assert.equal(wave4.includes('heavy'), true);
  assert.equal(wave4.includes('warden'), true);
  assert.equal(pickEndlessBotKind(6), 'warden');
  assert.equal(pickEndlessBotKind(4), 'phantom');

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
    mapId: 'neon_shibuya',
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
    mapId: 'quantum_grid',
  };

  assert.equal(isScore(matchA), true);
  assert.equal(isScore(matchB), true);
  assert.equal(isScore({ ...matchA, kills: 25 }), false);

  const sorted = sortScores([matchB, matchA]);
  assert.equal(sorted[0].points, 3450);

  const xp = computeMatchXp(matchA);
  assert.ok(xp > 500);
  const career = computeCareerProfile([matchA, matchB]);
  assert.ok(career.level >= 2);
  assert.equal(career.totalKills, 40);

  const clean = sanitizeSettings({
    agentName: '  SIÊU XẠ THỦ  ',
    sensitivity: 1.45,
    fov: 92,
    quality: 'ultra',
    mapId: 'orbital_station',
    agentSkin: 'crimson_vampire',
    bgmEnabled: false,
    enemyHighlight: true,
    showDamageNumbers: false,
  });
  assert.equal(clean.agentName, 'SIÊU XẠ THỦ');
  assert.equal(clean.quality, 'ultra');
  assert.equal(clean.mapId, 'orbital_station');
  assert.equal(clean.agentSkin, 'crimson_vampire');
  assert.equal(clean.bgmEnabled, false);
  assert.equal(clean.enemyHighlight, true);
  assert.equal(clean.showDamageNumbers, false);
});

test('SoundEngine unlocks cleanly, disconnects ephemeral nodes, and deprecated Three.js APIs are absent', () => {
  const gameSrc = readFileSync(new URL('../src/app/Game.tsx', import.meta.url), 'utf8');
  const worldSrc = readFileSync(new URL('../src/game/world.ts', import.meta.url), 'utf8');
  assert.equal(gameSrc.includes('THREE.Clock'), false, 'THREE.Clock must be replaced by THREE.Timer');
  assert.equal(gameSrc.includes('THREE.Timer'), true, 'THREE.Timer must be used');
  assert.equal(
    worldSrc.includes('PCFSoftShadowMap'),
    false,
    'PCFSoftShadowMap must be replaced by PCFShadowMap',
  );
  assert.equal(worldSrc.includes('PCFShadowMap'), true, 'PCFShadowMap must be used');

  let startedNodes = 0;
  let disconnectedNodes = 0;
  const makeParam = () => ({
    value: 0,
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {},
    setTargetAtTime() {},
    cancelScheduledValues() {},
  });
  const makeNode = () => ({
    connect() {},
    disconnect() {
      disconnectedNodes++;
    },
  });

  class FakeAudioContext {
    state = 'suspended';
    currentTime = 0.25;
    sampleRate = 44100;
    destination = makeNode();
    resume() {
      this.state = 'running';
      return Promise.resolve();
    }
    close() {
      this.state = 'closed';
      return Promise.resolve();
    }
    createGain() {
      return { ...makeNode(), gain: makeParam() };
    }
    createDynamicsCompressor() {
      return {
        ...makeNode(),
        threshold: makeParam(),
        knee: makeParam(),
        ratio: makeParam(),
        attack: makeParam(),
        release: makeParam(),
      };
    }
    createWaveShaper() {
      return { ...makeNode(), curve: null, oversample: 'none' };
    }
    createStereoPanner() {
      return { ...makeNode(), pan: makeParam() };
    }
    createBiquadFilter() {
      return { ...makeNode(), type: 'lowpass', frequency: makeParam(), Q: makeParam() };
    }
    createBuffer(_ch, len, sr) {
      const arr = new Float32Array(len);
      return {
        duration: len / sr,
        getChannelData() {
          return arr;
        },
      };
    }
    createOscillator() {
      const node = {
        ...makeNode(),
        type: 'sine',
        frequency: makeParam(),
        onended: null,
        start() {
          startedNodes++;
        },
        stop() {
          if (typeof this.onended === 'function') this.onended();
        },
      };
      return node;
    }
    createBufferSource() {
      const node = {
        ...makeNode(),
        buffer: null,
        onended: null,
        start() {
          startedNodes++;
          if (this.buffer && this.buffer.duration < 0.01 && typeof this.onended === 'function') {
            this.onended();
          }
        },
        stop() {
          if (typeof this.onended === 'function') this.onended();
        },
      };
      return node;
    }
  }

  // Simulate browser window & document for SoundEngine
  const prevWin = globalThis.window;
  const prevDoc = globalThis.document;
  globalThis.window = {
    AudioContext: FakeAudioContext,
    addEventListener() {},
    removeEventListener() {},
  };
  globalThis.document = {
    hidden: false,
    addEventListener() {},
    removeEventListener() {},
  };

  try {
    const engine = new SoundEngine();
    engine.setConfig(0.85, false, false);
    engine.unlockAudioFromGesture();

    // Test every weapon profile + spatial enemy fire + kill + UI sounds
    for (const w of WEAPON_ORDER) {
      engine.lastShotAt = -100;
      engine.playShot(w);
    }
    engine.playEnemyShot('phantom', -0.75);
    engine.playEnemyShot('heavy', 0.8);
    engine.playHit(true, true);
    engine.playKill(true, 4, true, -0.5);
    engine.playInspect();
    engine.playReloadStart();
    engine.playReloadDone();
    engine.playFootstep(true);
    engine.playHurt(0.6);
    engine.dispose();

    assert.ok(startedNodes > 20, 'SoundEngine must synthesize all weapon & combat voices');
    assert.ok(disconnectedNodes > 10, 'SoundEngine must disconnect finished nodes cleanly');
  } finally {
    globalThis.window = prevWin;
    globalThis.document = prevDoc;
  }
});

