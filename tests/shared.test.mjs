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
import { ARENA_MAPS, MAP_ORDER, MECHANIC_META, isMapId } from '../src/shared/maps.ts';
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
  BOT_ALLOWED_WEAPONS,
  BOT_ORDER,
  BOT_SPECS,
  BOT_WEAPON_TUNING,
  MAX_BOT_NONCRIT_DAMAGE,
  buildWaveRoster,
  computeBotAttackDamage,
  isAgentSkinId,
  isArenaTheme,
  isGameMode,
  pickBotLoadout,
  pickEndlessBotKind,
} from '../src/shared/bots.ts';
import { computeCareerProfile, computeMatchXp, isScore, sortScores } from '../src/lib/scores.ts';
import {
  CAMERA_PERSPECTIVES,
  CAMERA_PERSPECTIVE_ORDER,
  DEFAULT_SETTINGS,
  cycleCameraPerspective,
  isCameraPerspective,
  sanitizeSettings,
} from '../src/lib/settings.ts';
import { SoundEngine, synthesizeBgmLoopWav, synthesizeWeaponPcm } from '../src/game/audio.ts';
import { existsSync, readFileSync } from 'node:fs';

test('all 12 maps (including the Christmas village) have valid non-colliding spawns, cover & a distinct mechanic', () => {
  assert.equal(MAP_ORDER.length, 12);
  const newMaps = MAP_ORDER.filter(id => ARENA_MAPS[id].isNew);
  assert.equal(newMaps.length, 11);
  assert.equal(isMapId('noel_village'), true);

  const seenMechanics = new Set();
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

    // Every map owns a distinct mechanic with valid metadata & zones
    assert.ok(MECHANIC_META[spec.mechanic], `${id} has valid mechanic metadata`);
    assert.ok(!seenMechanics.has(spec.mechanic), `${id} mechanic '${spec.mechanic}' must be unique`);
    seenMechanics.add(spec.mechanic);
    for (const z of spec.mechanicZones) {
      assert.ok(z.r > 0, `${id} mechanic zone has positive radius`);
      assert.ok(['buff', 'hazard', 'slow', 'overdrive', 'sanctuary'].includes(z.kind), `${id} zone kind valid`);
    }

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

test('6 character classes (incl. melee ronin), 5 agent skins (incl. Noel Santa), BGM settings, and career XP progression validate', () => {
  assert.equal(BOT_ORDER.length, 6);
  assert.ok(BOT_ORDER.includes('ronin'));
  assert.equal(BOT_SPECS.ronin.isMelee, true);
  assert.equal(BOT_SPECS.ronin.roleTitle.includes('KIẾM'), true);
  assert.ok(BOT_SPECS.phantom.fireRange > BOT_SPECS.striker.fireRange);
  assert.ok(BOT_SPECS.warden.maxHealth > BOT_SPECS.striker.maxHealth);
  assert.ok(BOT_SPECS.ronin.stopDistance < BOT_SPECS.striker.stopDistance);
  assert.equal(AGENT_SKIN_ORDER.length, 5);
  assert.equal(AGENT_SKIN_ORDER.includes('noel_santa'), true);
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
  assert.equal(wave1.includes('ronin'), true);
  assert.equal(pickEndlessBotKind(5), 'ronin');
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
  // Christmas event defaults to enabled and is sanitizeable
  assert.equal(clean.christmasEvent, true);
  assert.equal(DEFAULT_SETTINGS.christmasEvent, true);
  assert.equal(sanitizeSettings({ christmasEvent: false }).christmasEvent, false);
});

test('bots wield all weapons except the 6-barrel minigun and always attack non-critically', () => {
  assert.equal(BOT_ALLOWED_WEAPONS.length, 6);
  assert.equal(BOT_ALLOWED_WEAPONS.includes('minigun'), false);
  for (const gun of ['rifle', 'smg', 'shotgun', 'dmr', 'revolver', 'plasma']) {
    assert.equal(BOT_ALLOWED_WEAPONS.includes(gun), true, `${gun} must be allowed for bots`);
  }

  // ronin always wields the katana; ranged classes never wield minigun across any seed
  for (let seed = 0; seed < 200; seed++) {
    assert.equal(pickBotLoadout('ronin', seed), 'katana');
    const ranged = ['striker', 'rusher', 'phantom', 'warden', 'heavy'];
    for (const kind of ranged) {
      const loadout = pickBotLoadout(kind, seed);
      assert.notEqual(loadout, 'minigun');
      assert.equal(BOT_ALLOWED_WEAPONS.includes(loadout), true);
    }
  }

  // every class x loadout x difficulty must be strictly non-critical and within [1, 18]
  const allLoadouts = Object.keys(BOT_WEAPON_TUNING);
  for (const kind of BOT_ORDER) {
    for (const loadout of allLoadouts) {
      for (const difficulty of ['easy', 'normal', 'hard']) {
        const res = computeBotAttackDamage(kind, loadout, difficulty);
        assert.equal(res.isCritical, false);
        assert.ok(res.damage >= 1 && res.damage <= MAX_BOT_NONCRIT_DAMAGE, `${kind}/${loadout}/${difficulty} damage ${res.damage} in range`);
      }
    }
  }
});

test('5 character camera perspectives cycle and sanitize correctly', () => {
  assert.equal(CAMERA_PERSPECTIVE_ORDER.length, 5);
  assert.equal(CAMERA_PERSPECTIVES.fps.id, 'fps');
  assert.equal(CAMERA_PERSPECTIVES.tps_right.id, 'tps_right');
  assert.equal(CAMERA_PERSPECTIVES.tps_left.id, 'tps_left');
  assert.equal(CAMERA_PERSPECTIVES.tps_panoramic.id, 'tps_panoramic');
  assert.equal(CAMERA_PERSPECTIVES.tps_front.id, 'tps_front');

  for (const id of CAMERA_PERSPECTIVE_ORDER) {
    assert.equal(isCameraPerspective(id), true);
    assert.ok(CAMERA_PERSPECTIVES[id].label.length > 0);
  }

  // cycle wraps around through all 5 perspectives
  assert.equal(cycleCameraPerspective('tps_right'), 'tps_left');
  assert.equal(cycleCameraPerspective('fps'), 'tps_right');
  assert.equal(isCameraPerspective('invalid'), false);

  assert.equal(DEFAULT_SETTINGS.cameraMode, 'tps_right');
  const clean = sanitizeSettings({ cameraMode: 'tps_front', agentName: 'AGENT' });
  assert.equal(clean.cameraMode, 'tps_front');
  const clean2 = sanitizeSettings({ cameraMode: 'nope' });
  assert.equal(clean2.cameraMode, DEFAULT_SETTINGS.cameraMode);
});

test('PCM WAV weapon gunshots, dual BGM loops, SoundEngine HTMLAudio pools, and app icons validate', () => {
  assert.equal(DEFAULT_SETTINGS.bgmEnabled, true, 'BGM must be enabled by default');
  assert.equal(DEFAULT_SETTINGS.muted, false, 'Audio must not be muted by default');
  assert.equal(
    existsSync(new URL('../public/icon.svg', import.meta.url)),
    true,
    'public/icon.svg must exist',
  );
  assert.equal(
    existsSync(new URL('../src/app/icon.svg', import.meta.url)),
    true,
    'src/app/icon.svg must exist',
  );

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

  // Verify all 7 weapons generate loud, distinct, non-silent PCM waveforms
  for (const w of WEAPON_ORDER) {
    const pcm = synthesizeWeaponPcm(w, 16000);
    assert.ok(pcm.length >= 1600, `${w} PCM must have audible duration`);
    let peak = 0;
    let sumSq = 0;
    for (let i = 0; i < pcm.length; i++) {
      const abs = Math.abs(pcm[i]);
      if (abs > peak) peak = abs;
      sumSq += pcm[i] * pcm[i];
    }
    const rms = Math.sqrt(sumSq / pcm.length);
    assert.ok(peak > 0.6, `${w} peak amplitude (${peak.toFixed(2)}) must be strong`);
    assert.ok(rms > 0.05, `${w} RMS energy (${rms.toFixed(3)}) must be clearly audible`);
  }

  // Verify both Lobby & Combat BGM loops encode valid stereo RIFF WAVE files with strong energy
  for (const combat of [false, true]) {
    const wav = synthesizeBgmLoopWav(combat, 8000);
    const dv = new DataView(wav);
    assert.equal(
      String.fromCharCode(dv.getUint8(0), dv.getUint8(1), dv.getUint8(2), dv.getUint8(3)),
      'RIFF',
    );
    assert.equal(
      String.fromCharCode(dv.getUint8(8), dv.getUint8(9), dv.getUint8(10), dv.getUint8(11)),
      'WAVE',
    );
    let maxSample = 0;
    for (let byte = 44; byte < wav.byteLength; byte += 16) {
      const s = Math.abs(dv.getInt16(byte, true));
      if (s > maxSample) maxSample = s;
    }
    assert.ok(maxSample > 8000, `BGM (combat=${combat}) must have strong audible signal`);
  }

  // Verify SoundEngine plays every weapon, spatial SFX, and switches Lobby <-> Combat BGM cleanly
  let playCalls = 0;
  let loopPlays = 0;
  let createdBlobs = 0;
  let revokedBlobs = 0;

  class FakeAudio {
    src;
    loop = false;
    preload = 'none';
    volume = 1;
    currentTime = 0;
    playbackRate = 1;
    paused = true;
    constructor(src = '') {
      this.src = src;
    }
    play() {
      this.paused = false;
      playCalls++;
      if (this.loop) loopPlays++;
      return Promise.resolve();
    }
    pause() {
      this.paused = true;
    }
  }

  const prevWin = globalThis.window;
  const prevDoc = globalThis.document;
  const prevAudio = globalThis.Audio;
  const origCreateObj = URL.createObjectURL;
  const origRevokeObj = URL.revokeObjectURL;

  globalThis.window = {
    addEventListener() {},
    removeEventListener() {},
  };
  globalThis.document = {
    hidden: false,
    addEventListener() {},
    removeEventListener() {},
  };
  globalThis.Audio = FakeAudio;
  URL.createObjectURL = () => `blob:test-${++createdBlobs}`;
  URL.revokeObjectURL = () => {
    revokedBlobs++;
  };

  try {
    const engine = new SoundEngine();
    engine.setConfig(0.85, false, true);
    engine.unlockAudioFromGesture();
    engine.setCombatState(true);

    for (const w of WEAPON_ORDER) {
      engine.lastShotAt = -100;
      engine.playShot(w);
    }
    engine.playEnemyShot('phantom', -0.75);
    engine.playEnemyShot('heavy', 0.8);
    engine.playEnemyShot('ronin', 0.1);
    engine.playEnemyAttack('katana', -0.4);
    engine.playEnemyAttack('shotgun', 0.5);
    engine.playCameraSwitch();
    engine.playHit(true, true);
    engine.playKill(true, 4, true, -0.5);
    engine.playInspect();
    engine.playReloadStart();
    engine.playReloadDone();
    engine.playFootstep(true);
    engine.playHurt(0.6);
    engine.playBell();
    engine.playPresent();
    engine.playBlizzard();
    engine.setCombatState(false);
    engine.dispose();

    assert.ok(loopPlays >= 2, 'Both Lobby and Combat BGM tracks must play');
    assert.ok(playCalls >= 25, 'All 7 weapons, combat SFX & Christmas SFX must play');
    assert.equal(revokedBlobs, createdBlobs, 'All Blob URLs must be revoked on dispose');
  } finally {
    globalThis.window = prevWin;
    globalThis.document = prevDoc;
    globalThis.Audio = prevAudio;
    URL.createObjectURL = origCreateObj;
    URL.revokeObjectURL = origRevokeObj;
  }
});

