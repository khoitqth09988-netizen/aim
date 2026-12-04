'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Activity,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  Expand,
  Flame,
  Headphones,
  Infinity as InfinityIcon,
  Keyboard,
  Layers,
  Map as MapIcon,
  Maximize,
  MousePointer2,
  Sliders,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import Hud, {
  formatTime,
  type HudStats,
  type KillFeedEntry,
  type TargetEnemyReadout,
} from './Hud';
import MapSelectorModal, { MapBlueprintSvg } from './MapSelectorModal';
import ScorePanel from './ScorePanel';
import SettingsPanel from './SettingsPanel';
import TouchControls, { type TouchBridge } from './TouchControls';
import { SoundEngine } from '@/game/audio';
import { renderRadar } from '@/game/radar';
import { createArenaWorld } from '@/game/world';
import {
  computeCareerProfile,
  computeMatchXp,
  readLocalScores,
  SCORE_KEY,
  type Difficulty,
  type GameMode,
  type Score,
} from '@/lib/scores';
import {
  DEFAULT_SETTINGS,
  readSettings,
  writeSettings,
  type GameSettings,
} from '@/lib/settings';
import {
  CROUCH_EYE_HEIGHT,
  GRAVITY,
  JUMP_VELOCITY,
  STAND_EYE_HEIGHT,
  collides,
  steerTowardTarget,
} from '@/shared/arena';
import {
  BOT_SPECS,
  DIFFICULTY_TUNING,
  buildWaveRoster,
  pickEndlessBotKind,
  type BotKind,
  type PickupData,
} from '@/shared/bots';
import { ARENA_MAPS, MAP_ORDER, type MapId } from '@/shared/maps';
import {
  WEAPONS,
  WEAPON_ORDER,
  computeDamage,
  computePelletDirections,
  type HitboxZone,
  type WeaponId,
} from '@/shared/weapons';

type Status = 'ready' | 'playing' | 'paused' | 'gameover';
const TIME_ATTACK_SECONDS = 90;

function createInitialHudStats(
  mode: GameMode = 'waves',
  startWeapon: WeaponId = 'rifle',
): HudStats {
  return {
    health: 100,
    weapon: startWeapon,
    ammo: WEAPONS[startWeapon].magazine,
    ammos: {
      rifle: WEAPONS.rifle.magazine,
      shotgun: WEAPONS.shotgun.magazine,
      dmr: WEAPONS.dmr.magazine,
    },
    kills: 0,
    shots: 0,
    hits: 0,
    headshots: 0,
    points: 0,
    streak: 0,
    maxStreak: 0,
    time: 0,
    timeLeft: TIME_ATTACK_SECONDS,
    reloading: false,
    reloadProgress: 0,
    medkits: 3,
    wave: 1,
    remaining: 6,
    mode,
    crouching: false,
    airborne: false,
    ads: false,
    fps: 60,
    targetEnemy: null,
  };
}

export default function Game() {
  const mountRef = useRef<HTMLDivElement>(null);
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);
  const touchBridgeRef = useRef<TouchBridge>({ moveX: 0, moveY: 0 });

  const gameRef = useRef<{
    start: () => void;
    pause: () => void;
    returnToLobby: () => void;
    reload: () => void;
    heal: () => void;
    jump: () => void;
    toggleCrouch: () => void;
    toggleAds: () => void;
    setFire: (down: boolean) => void;
    look: (dx: number, dy: number) => void;
    selectWeapon: (w: WeaponId) => void;
    fullscreen: () => void;
    applyQuality: (q: GameSettings['quality']) => void;
    applyMap: (m: MapId) => void;
    applyEnemyHighlight: (enabled: boolean) => void;
  } | null>(null);

  const soundRef = useRef<SoundEngine | null>(null);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const settingsRef = useRef<GameSettings>(DEFAULT_SETTINGS);

  const [status, setStatus] = useState<Status>('ready');
  const [missionCleared, setMissionCleared] = useState(false);
  const [newRecord, setNewRecord] = useState(false);

  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const difficultyRef = useRef<Difficulty>('normal');

  const [gameMode, setGameMode] = useState<GameMode>('waves');
  const gameModeRef = useRef<GameMode>('waves');

  const [startWeapon, setStartWeapon] = useState<WeaponId>('rifle');
  const startWeaponRef = useRef<WeaponId>('rifle');

  const [savedScores, setSavedScores] = useState<Score[]>([]);
  const [scoresOpen, setScoresOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mapsOpen, setMapsOpen] = useState(false);
  const [touchDismissed, setTouchDismissed] = useState(false);

  const [stats, setStats] = useState<HudStats>(() => createInitialHudStats('waves', 'rifle'));
  const [killFeed, setKillFeed] = useState<KillFeedEntry[]>([]);
  const [banner, setBanner] = useState('');
  const [notice, setNotice] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [hitState, setHitState] = useState<'none' | 'body' | 'head'>('none');
  const [hurt, setHurt] = useState(false);
  const [hurtAngleDeg, setHurtAngleDeg] = useState<number | null>(null);
  const [webglError, setWebglError] = useState(false);

  const hitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hurtTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bannerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const killFeedSeq = useRef(1);

  const career = useMemo(() => computeCareerProfile(savedScores), [savedScores]);

  const showBanner = useCallback((text: string, durationMs = 2300) => {
    setBanner(text);
    if (bannerTimer.current) clearTimeout(bannerTimer.current);
    bannerTimer.current = setTimeout(() => setBanner(''), durationMs);
  }, []);

  const pushKillFeed = useCallback(
    (weaponCode: string, botLabel: string, headshot: boolean, points: number) => {
      const id = killFeedSeq.current++;
      setKillFeed(prev => [{ id, weaponCode, botLabel, headshot, points }, ...prev].slice(0, 4));
      setTimeout(() => {
        setKillFeed(prev => prev.filter(item => item.id !== id));
      }, 3600);
    },
    [],
  );

  const updateSettings = useCallback((next: GameSettings) => {
    const prevMap = settingsRef.current.mapId;
    const clean = writeSettings(next);
    settingsRef.current = clean;
    setSettings(clean);
    soundRef.current?.setConfig(clean.volume, clean.muted);
    gameRef.current?.applyQuality(clean.quality);
    gameRef.current?.applyEnemyHighlight(clean.enemyHighlight);
    if (clean.mapId !== prevMap) {
      gameRef.current?.applyMap(clean.mapId);
    }
  }, []);

  useEffect(() => {
    const loadedSettings = readSettings();
    const loadedScores = readLocalScores();
    settingsRef.current = loadedSettings;
    soundRef.current?.setConfig(loadedSettings.volume, loadedSettings.muted);
    gameRef.current?.applyQuality(loadedSettings.quality);
    gameRef.current?.applyEnemyHighlight(loadedSettings.enemyHighlight);
    gameRef.current?.applyMap(loadedSettings.mapId);
    queueMicrotask(() => {
      setSettings(loadedSettings);
      setSavedScores(loadedScores);
    });
  }, []);

  const saveScore = useCallback((result: HudStats) => {
    const existing = readLocalScores();
    const prevBest = existing.reduce((m, s) => Math.max(m, s.points ?? s.kills * 100), 0);
    const score: Score = {
      name: settingsRef.current.agentName || 'ĐẶC VỤ 01',
      kills: result.kills,
      shots: result.shots,
      hits: result.hits,
      headshots: result.headshots,
      points: result.points,
      maxStreak: result.maxStreak,
      wave: result.wave,
      mode: result.mode,
      mapId: settingsRef.current.mapId,
      time: Math.round(result.time),
      difficulty: difficultyRef.current,
      date: new Date().toISOString(),
    };
    const updated = [score, ...existing].slice(0, 60);
    setNewRecord(result.points > 0 && result.points > prevBest);
    setSavedScores(updated);
    try {
      localStorage.setItem(SCORE_KEY, JSON.stringify(updated));
    } catch {
      /* Storage may be unavailable in private mode. */
    }
  }, []);

  const flashHit = useCallback((headshot: boolean) => {
    setHitState(headshot ? 'head' : 'body');
    if (hitTimer.current) clearTimeout(hitTimer.current);
    hitTimer.current = setTimeout(() => setHitState('none'), headshot ? 230 : 130);
  }, []);

  const flashHurt = useCallback((angleDeg: number) => {
    setHurt(true);
    setHurtAngleDeg(angleDeg);
    if (hurtTimer.current) clearTimeout(hurtTimer.current);
    hurtTimer.current = setTimeout(() => {
      setHurt(false);
      setHurtAngleDeg(null);
    }, 340);
  }, []);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let world: ReturnType<typeof createArenaWorld>;
    try {
      world = createArenaWorld(mount);
    } catch {
      queueMicrotask(() => setWebglError(true));
      return;
    }

    const sound = new SoundEngine();
    sound.setConfig(settingsRef.current.volume, settingsRef.current.muted);
    soundRef.current = sound;
    world.applyQuality(settingsRef.current.quality);
    world.setEnemyHighlight(settingsRef.current.enemyHighlight);
    let currentMap = world.loadMap(settingsRef.current.mapId);

    const { renderer, camera, weaponRig, bots } = world;

    let state: Status = 'ready';
    let data: HudStats = createInitialHudStats(gameModeRef.current, startWeaponRef.current);
    let yaw = 0;
    let pitch = 0;
    let eyeHeight = STAND_EYE_HEIGHT;
    let playerFootY = 0;
    let verticalVel = 0;
    let crouching = false;
    let ads = false;
    let mouseDown = false;
    let triggerReleased = true;
    let shotIndex = 0;
    let lastShot = -10;
    let reloadStartedAt = 0;
    let reloadUntil = 0;
    let lastKillAt = -10;
    let elapsed = 0;
    let lastUi = 0;
    let recoil = 0;
    let strideAccum = 0;
    let fpsFrames = 0;
    let fpsWindow = 0;
    let currentFps = 60;
    let currentTarget: TargetEnemyReadout | null = null;
    let frame = 0;
    let disposed = false;

    let waveQueue: BotKind[] = [];
    let nextWaveAt = 0;
    let spawnCounter = 6;
    let pickupSeq = 1;
    let pickups: PickupData[] = [];

    const keys = new Set<string>();
    const clock = new THREE.Clock();
    const raycaster = new THREE.Raycaster();
    const centerNdc = new THREE.Vector2(0, 0);
    const direction = new THREE.Vector3();

    function publish() {
      const reloadProgress =
        data.reloading && reloadUntil > reloadStartedAt
          ? Math.max(0, Math.min(1, (elapsed - reloadStartedAt) / (reloadUntil - reloadStartedAt)))
          : 0;
      setStats({
        ...data,
        ammos: { ...data.ammos },
        reloadProgress,
        crouching,
        airborne: playerFootY > 0.06,
        ads,
        fps: currentFps,
        targetEnemy: currentTarget,
      });
    }

    function selectWeapon(next: WeaponId) {
      if (state === 'ready') {
        world.setActiveWeaponModel(next);
        world.updateWeaponAmmoBar(WEAPONS[next].magazine, WEAPONS[next].magazine);
        return;
      }
      if (state !== 'playing' || data.weapon === next) return;
      data.weapon = next;
      data.ammo = data.ammos[next];
      data.reloading = false;
      reloadUntil = 0;
      world.setActiveWeaponModel(next);
      world.syncAdsVisuals(ads, next, true);
      world.updateWeaponAmmoBar(data.ammo, WEAPONS[next].magazine);
      sound.playWeaponSwitch();
      publish();
    }

    function heal() {
      if (state !== 'playing' || data.medkits <= 0 || data.health >= 100) return;
      data.health = Math.min(100, data.health + 35);
      data.medkits--;
      sound.playHeal();
      showBanner('✚ HỒI PHỤC +35 GIÁP SINH HỌC', 1400);
      publish();
    }

    function jump() {
      if (state !== 'playing') return;
      if (playerFootY <= 0.01) {
        crouching = false;
        verticalVel = JUMP_VELOCITY;
        sound.playJump();
      }
    }

    function initBotsForMode(mode: GameMode) {
      pickups = [];
      nextWaveAt = 0;
      const mapSpawns = currentMap.botSpawns;
      if (mode === 'waves') {
        const rosterKinds = buildWaveRoster(1, 1);
        const active = rosterKinds.slice(0, 6);
        waveQueue = rosterKinds.slice(6);
        spawnCounter = active.length;
        data.wave = 1;
        data.remaining = rosterKinds.length;
        bots.forEach((b, i) => {
          if (i < active.length) {
            const p = mapSpawns[i % mapSpawns.length];
            world.configureBotKind(b, active[i]);
            b.group.position.set(p[0], 0, p[1]);
            b.health = b.maxHealth;
            b.dead = false;
            b.group.visible = true;
            b.group.rotation.z = 0;
            b.hitFlash = 0;
            b.cooldown = 1 + Math.random() * 2.2;
          } else {
            b.dead = true;
            b.group.visible = false;
          }
        });
      } else {
        waveQueue = [];
        spawnCounter = 6;
        data.wave = 1;
        data.remaining = 6;
        bots.forEach((b, i) => {
          if (i < 6) {
            const p = mapSpawns[i % mapSpawns.length];
            const kind: BotKind = mode === 'timeattack' && i === 5 ? 'rusher' : 'striker';
            world.configureBotKind(b, kind);
            b.group.position.set(p[0], 0, p[1]);
            b.health = b.maxHealth;
            b.dead = false;
            b.group.visible = true;
            b.group.rotation.z = 0;
            b.hitFlash = 0;
            b.cooldown = 0.9 + Math.random() * 2.2;
          } else {
            b.dead = true;
            b.group.visible = false;
          }
        });
      }
    }

    // Place showcase bots onto initial map
    initBotsForMode(gameModeRef.current);

    function applyMap(nextMapId: MapId) {
      currentMap = world.loadMap(nextMapId);
      if (state !== 'playing') {
        initBotsForMode(gameModeRef.current);
      }
    }

    function reset() {
      currentMap = world.loadMap(settingsRef.current.mapId);
      world.syncPickups([], 0);
      setKillFeed([]);
      setMissionCleared(false);
      setNewRecord(false);
      const mode = gameModeRef.current;
      const weapon = startWeaponRef.current;
      data = createInitialHudStats(mode, weapon);
      currentTarget = null;
      elapsed = 0;
      reloadStartedAt = 0;
      reloadUntil = 0;
      lastShot = -10;
      lastKillAt = -10;
      shotIndex = 0;
      playerFootY = 0;
      verticalVel = 0;
      eyeHeight = STAND_EYE_HEIGHT;
      crouching = false;
      ads = false;
      weaponRig.visible = true;
      world.syncAdsVisuals(false, weapon, true);
      camera.position.set(
        currentMap.playerSpawn[0],
        STAND_EYE_HEIGHT,
        currentMap.playerSpawn[1],
      );
      yaw = 0;
      pitch = 0;
      camera.rotation.set(0, 0, 0);
      world.setActiveWeaponModel(weapon);
      world.updateWeaponAmmoBar(data.ammo, WEAPONS[weapon].magazine);
      initBotsForMode(mode);
      publish();
    }

    function finishMatch(cleared: boolean) {
      state = 'gameover';
      setMissionCleared(cleared);
      setStatus('gameover');
      saveScore(data);
      mouseDown = false;
      ads = false;
      currentTarget = null;
      world.syncAdsVisuals(false, data.weapon, false);
      if (document.pointerLockElement) document.exitPointerLock();
      if (cleared) sound.playWaveClear();
      publish();
    }

    function enterPlayingDirect() {
      state = 'playing';
      world.syncAdsVisuals(ads, data.weapon, true);
      setStatus('playing');
      setNotice('');
      clock.getDelta();
    }

    function requestLockOrTouch() {
      if (settingsRef.current.touchControls) {
        enterPlayingDirect();
        return;
      }
      if (document.pointerLockElement !== renderer.domElement) {
        const result = renderer.domElement.requestPointerLock();
        if (result && typeof result.catch === 'function') {
          result.catch(() => {
            setNotice(
              'Không thể khóa chuột tự động. Nhấn lại nút Xuất kích hoặc bật Cảm ứng trong Cài đặt.',
            );
          });
        }
      }
    }

    function start() {
      if (state === 'gameover' || state === 'ready') {
        reset();
        if (gameModeRef.current === 'waves') {
          showBanner(`ĐỢT 01 — ${currentMap.name}`);
        } else if (gameModeRef.current === 'timeattack') {
          showBanner(`90 GIÂY BẮT ĐẦU · ${currentMap.code}`);
        } else {
          showBanner(`HUẤN LUYỆN TỰ DO · ${currentMap.name}`);
        }
      }
      requestLockOrTouch();
    }

    function returnToLobby() {
      if (document.pointerLockElement) document.exitPointerLock();
      mouseDown = false;
      ads = false;
      keys.clear();
      reset();
      state = 'ready';
      setStatus('ready');
    }

    function pauseGame() {
      if (state !== 'playing') return;
      if (document.pointerLockElement === renderer.domElement) {
        document.exitPointerLock();
      } else {
        state = 'paused';
        setStatus('paused');
        mouseDown = false;
        ads = false;
        world.syncAdsVisuals(false, data.weapon, true);
        keys.clear();
        touchBridgeRef.current.moveX = 0;
        touchBridgeRef.current.moveY = 0;
      }
    }

    function reload() {
      const spec = WEAPONS[data.weapon];
      if (state !== 'playing' || data.reloading || data.ammo >= spec.magazine) return;
      data.reloading = true;
      reloadStartedAt = elapsed;
      reloadUntil = elapsed + spec.reloadSec;
      sound.playReloadStart();
      publish();
    }

    function shoot(now: number) {
      const spec = WEAPONS[data.weapon];
      if (state !== 'playing' || data.reloading || now - lastShot < spec.cooldownSec) {
        return;
      }
      if (!spec.auto && !triggerReleased) return;
      if (data.ammo <= 0) {
        reload();
        return;
      }

      triggerReleased = false;
      lastShot = now;
      data.ammo--;
      data.ammos[data.weapon] = data.ammo;
      data.shots++;
      recoil = Math.min(
        1.35,
        recoil + (spec.id === 'shotgun' ? 1.15 : spec.id === 'dmr' ? 0.95 : 0.75),
      );
      world.triggerMuzzleFlash(spec.tracerColor, ads);
      world.spawnShellCasing();
      world.updateWeaponAmmoBar(data.ammo, spec.magazine);
      sound.playShot(spec.id);

      const shotYaw = yaw;
      const shotPitch = pitch;
      const rays = computePelletDirections(shotYaw, shotPitch, spec, ads, shotIndex++);
      const muzzleOrigin =
        ads && spec.id === 'dmr'
          ? camera.localToWorld(new THREE.Vector3(0.08, -0.14, -0.5))
          : weaponRig.localToWorld(new THREE.Vector3(0, 0.02, -1.0));

      pitch = THREE.MathUtils.clamp(pitch + spec.recoilKick * (ads ? 0.55 : 1), -1.32, 1.32);
      camera.rotation.set(pitch, yaw, 0);

      let landedAny = false;
      let landedHeadshot = false;
      const damageByBot = new Map<number, { dmg: number; hs: boolean; point: THREE.Vector3 }>();

      for (const dirArr of rays) {
        const rayDir = new THREE.Vector3(dirArr[0], dirArr[1], dirArr[2]);
        raycaster.set(camera.position, rayDir);
        raycaster.far = spec.maxRange;

        const botHits = raycaster.intersectObjects(world.botHitboxMeshes, false);
        const validBotHit = botHits.find(h => {
          const b = bots[h.object.userData.botIndex as number];
          return b && !b.dead && b.group.visible;
        });

        const obstacleHit = raycaster.intersectObjects(world.obstacleMeshes, false)[0];
        const blocked = !!(
          validBotHit &&
          obstacleHit &&
          obstacleHit.distance < validBotHit.distance - 0.05
        );

        const end =
          validBotHit && !blocked
            ? validBotHit.point
            : obstacleHit?.point ?? raycaster.ray.at(spec.maxRange, new THREE.Vector3());

        world.spawnTracer(muzzleOrigin, end, spec.tracerColor);

        if (validBotHit && !blocked) {
          const botIdx = validBotHit.object.userData.botIndex as number;
          const bot = bots[botIdx];
          const zone = (validBotHit.object.userData.hitbox as HitboxZone) || 'body';
          const dmg = computeDamage(spec.damage, zone);
          const isHs = zone === 'head';

          world.spawnImpact(validBotHit.point, isHs ? '#ffe46b' : '#ff8a59', isHs ? 10 : 5);

          const prev = damageByBot.get(botIdx);
          if (prev) {
            prev.dmg += dmg;
            prev.hs = prev.hs || isHs;
          } else {
            damageByBot.set(botIdx, { dmg, hs: isHs, point: validBotHit.point.clone() });
          }

          const wasDead = bot.dead;
          bot.health -= dmg;
          bot.hitFlash = 0.18;
          landedAny = true;
          if (isHs) landedHeadshot = true;

          if (!wasDead && bot.health <= 0) {
            bot.dead = true;
            bot.deathAt = elapsed;
            data.kills++;

            if (elapsed - lastKillAt <= 4.5) {
              data.streak++;
            } else {
              data.streak = 1;
            }
            lastKillAt = elapsed;
            if (data.streak > data.maxStreak) data.maxStreak = data.streak;

            const botSpec = BOT_SPECS[bot.kind];
            const diffMult = DIFFICULTY_TUNING[difficultyRef.current].scoreMult;
            const hsMult = isHs ? 1.5 : 1.0;
            const comboMult = 1 + Math.min(1.5, (data.streak - 1) * 0.25);
            const earned = Math.round(botSpec.scoreValue * hsMult * comboMult * diffMult);
            data.points += earned;

            pushKillFeed(spec.code, botSpec.label, isHs, earned);
            world.spawnDeathBurst(bot.group.position.x, bot.group.position.z, botSpec.glowColor);

            if (data.streak === 3) showBanner('🔥 CHUỖI LIÊN HOÀN ×3!', 1500);
            else if (data.streak >= 5) showBanner(`⚡ HỦY DIỆT ×${data.streak}!`, 1600);

            if (pickups.length < 6 && Math.random() < botSpec.dropChance) {
              pickups.push({
                id: pickupSeq++,
                kind: Math.random() < 0.52 ? 'medkit' : 'ammo',
                x: bot.group.position.x,
                z: bot.group.position.z,
              });
            }

            if (data.mode === 'waves') {
              data.remaining = Math.max(0, data.remaining - 1);
              bot.cooldown = waveQueue.length > 0 ? elapsed + 1.3 : Number.POSITIVE_INFINITY;
            } else if (data.mode === 'timeattack') {
              bot.cooldown = elapsed + 1.15;
            } else {
              bot.cooldown = elapsed + 2.8;
            }
          }
          world.updateBotHealthBar(bot);
        } else if (obstacleHit) {
          world.spawnImpact(obstacleHit.point, spec.tracerColor, 4);
        }
      }

      if (settingsRef.current.showDamageNumbers) {
        for (const info of damageByBot.values()) {
          world.spawnDamagePopup(info.point, info.dmg, info.hs);
        }
      }

      if (landedAny) {
        data.hits++;
        if (landedHeadshot) data.headshots++;
        flashHit(landedHeadshot);
        sound.playHit(landedHeadshot);
      }
      if (data.ammo <= 0) reload();
      publish();
    }

    function applyLookDelta(dx: number, dy: number) {
      if (state !== 'playing') return;
      const sens = 0.0022 * settingsRef.current.sensitivity * (ads ? 0.58 : 1);
      yaw -= dx * sens;
      pitch = THREE.MathUtils.clamp(pitch - dy * sens, -1.32, 1.32);
      camera.rotation.set(pitch, yaw, 0);
    }

    function onLockChange() {
      if (document.pointerLockElement === renderer.domElement) {
        enterPlayingDirect();
      } else if (state === 'playing' && !settingsRef.current.touchControls) {
        state = 'paused';
        setStatus('paused');
        mouseDown = false;
        ads = false;
        world.syncAdsVisuals(false, data.weapon, true);
        keys.clear();
      }
    }

    function onMouseMove(e: MouseEvent) {
      if (document.pointerLockElement !== renderer.domElement) return;
      applyLookDelta(e.movementX, e.movementY);
    }

    function onDown(e: MouseEvent) {
      if (state !== 'playing') return;
      if (e.button === 0) {
        mouseDown = true;
        triggerReleased = true;
        shoot(elapsed);
      } else if (e.button === 2) {
        ads = true;
        world.syncAdsVisuals(true, data.weapon, true);
        publish();
      }
    }

    function onUp(e: MouseEvent) {
      if (e.button === 0) {
        mouseDown = false;
        triggerReleased = true;
      } else if (e.button === 2) {
        ads = false;
        world.syncAdsVisuals(false, data.weapon, state === 'playing');
        publish();
      }
    }

    function onWheel(e: WheelEvent) {
      if (state !== 'playing') return;
      const idx = WEAPON_ORDER.indexOf(data.weapon);
      const nextIdx = (idx + (e.deltaY > 0 ? 1 : -1) + WEAPON_ORDER.length) % WEAPON_ORDER.length;
      selectWeapon(WEAPON_ORDER[nextIdx]);
    }

    function onContextMenu(e: MouseEvent) {
      e.preventDefault();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (state !== 'playing') return;
      if (
        [
          'KeyW',
          'KeyA',
          'KeyS',
          'KeyD',
          'Space',
          'ArrowUp',
          'ArrowDown',
          'ArrowLeft',
          'ArrowRight',
        ].includes(e.code)
      ) {
        e.preventDefault();
      }
      keys.add(e.code);
      if (e.repeat) return;
      if (e.code === 'KeyR') reload();
      else if (e.code === 'KeyQ') heal();
      else if (e.code === 'Space') jump();
      else if (e.code === 'KeyC') {
        crouching = !crouching;
        publish();
      } else if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
        crouching = true;
        publish();
      } else if (e.code === 'Digit1') selectWeapon('rifle');
      else if (e.code === 'Digit2') selectWeapon('shotgun');
      else if (e.code === 'Digit3') selectWeapon('dmr');
      else if (e.code === 'Escape' && settingsRef.current.touchControls) pauseGame();
    }

    function onKeyUp(e: KeyboardEvent) {
      keys.delete(e.code);
      if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
        crouching = false;
        publish();
      }
    }

    function onBlur() {
      keys.clear();
      mouseDown = false;
      ads = false;
      world.syncAdsVisuals(false, data.weapon, state === 'playing');
    }

    function onResize() {
      world.resize();
    }

    function onFullscreen() {
      setFullscreen(!!document.fullscreenElement);
      world.resize();
    }

    function fullscreenToggle() {
      if (document.fullscreenElement) {
        void document.exitFullscreen();
      } else {
        void document.documentElement
          .requestFullscreen()
          .catch(() => setNotice('Trình duyệt không hỗ trợ chế độ toàn màn hình.'));
      }
    }

    document.addEventListener('pointerlockchange', onLockChange);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    window.addEventListener('wheel', onWheel, { passive: true });
    renderer.domElement.addEventListener('contextmenu', onContextMenu);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    window.addEventListener('resize', onResize);
    document.addEventListener('fullscreenchange', onFullscreen);

    gameRef.current = {
      start,
      pause: pauseGame,
      returnToLobby,
      reload,
      heal,
      jump,
      toggleCrouch: () => {
        crouching = !crouching;
        publish();
      },
      toggleAds: () => {
        ads = !ads;
        world.syncAdsVisuals(ads, data.weapon, state === 'playing');
        publish();
      },
      setFire: down => {
        mouseDown = down;
        triggerReleased = true;
        if (down) shoot(elapsed);
      },
      look: applyLookDelta,
      selectWeapon,
      fullscreen: fullscreenToggle,
      applyQuality: q => world.applyQuality(q),
      applyMap,
      applyEnemyHighlight: enabled => world.setEnemyHighlight(enabled),
    };

    function animate() {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      const rawDt = clock.getDelta();
      const dt = Math.min(rawDt, 0.05);

      fpsFrames++;
      fpsWindow += rawDt;
      if (fpsWindow >= 0.5) {
        currentFps = Math.min(240, Math.max(1, Math.round(fpsFrames / fpsWindow)));
        fpsFrames = 0;
        fpsWindow = 0;
      }

      const nowSec = performance.now() * 0.001;
      world.updateEffects(dt, state === 'playing' ? elapsed : nowSec);

      if (state === 'playing') {
        elapsed += dt;
        data.time = elapsed;

        if (data.streak > 0 && elapsed - lastKillAt > 4.5) {
          data.streak = 0;
        }

        if (data.mode === 'timeattack') {
          data.timeLeft = Math.max(0, TIME_ATTACK_SECONDS - elapsed);
          if (data.timeLeft <= 0) {
            finishMatch(true);
            world.renderFrame();
            return;
          }
        }

        if (data.reloading && elapsed >= reloadUntil) {
          const spec = WEAPONS[data.weapon];
          data.ammo = spec.magazine;
          data.ammos[data.weapon] = spec.magazine;
          data.reloading = false;
          world.updateWeaponAmmoBar(data.ammo, spec.magazine);
          sound.playReloadDone();
          publish();
        }

        if (mouseDown && WEAPONS[data.weapon].auto) {
          shoot(elapsed);
        }

        // Vertical jump & crouch smoothing
        const targetEye = crouching ? CROUCH_EYE_HEIGHT : STAND_EYE_HEIGHT;
        eyeHeight = THREE.MathUtils.lerp(eyeHeight, targetEye, Math.min(1, dt * 12));
        if (playerFootY > 0 || verticalVel !== 0) {
          playerFootY += verticalVel * dt;
          verticalVel -= GRAVITY * dt;
          if (playerFootY <= 0) {
            playerFootY = 0;
            verticalVel = 0;
          }
        }
        camera.position.y = eyeHeight + playerFootY;

        // Smooth FOV & ADS optical zoom
        const activeSpec = WEAPONS[data.weapon];
        const targetFov = settingsRef.current.fov * (ads ? activeSpec.adsZoom : 1);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 15));
          camera.updateProjectionMatrix();
        }

        // Horizontal movement against active map's coverBlocks & halfSize
        const keyFwd =
          Number(keys.has('KeyW') || keys.has('ArrowUp')) -
          Number(keys.has('KeyS') || keys.has('ArrowDown'));
        const keyStrafe =
          Number(keys.has('KeyD') || keys.has('ArrowRight')) -
          Number(keys.has('KeyA') || keys.has('ArrowLeft'));
        const rawFwd = keyFwd + touchBridgeRef.current.moveY;
        const rawStrafe = keyStrafe + touchBridgeRef.current.moveX;
        const mag = Math.hypot(rawFwd, rawStrafe);
        const normFwd = mag > 1 ? rawFwd / mag : rawFwd;
        const normStrafe = mag > 1 ? rawStrafe / mag : rawStrafe;

        const sprinting = (keys.has('ShiftLeft') || keys.has('ShiftRight')) && !crouching && !ads;
        const baseSpeed = crouching ? 3.1 : ads ? 3.7 : sprinting ? 8.1 : 5.4;

        const dx = (normStrafe * Math.cos(yaw) - normFwd * Math.sin(yaw)) * baseSpeed * dt;
        const dz = (-normFwd * Math.cos(yaw) - normStrafe * Math.sin(yaw)) * baseSpeed * dt;

        let movedDist = 0;
        if (
          !collides(
            camera.position.x + dx,
            camera.position.z,
            0.45,
            currentMap.coverBlocks,
            currentMap.halfSize,
          )
        ) {
          camera.position.x += dx;
          movedDist += Math.abs(dx);
        }
        if (
          !collides(
            camera.position.x,
            camera.position.z + dz,
            0.45,
            currentMap.coverBlocks,
            currentMap.halfSize,
          )
        ) {
          camera.position.z += dz;
          movedDist += Math.abs(dz);
        }

        if (movedDist > 0.001 && playerFootY <= 0.02) {
          strideAccum += movedDist;
          const strideStep = sprinting ? 2.3 : 1.85;
          if (strideAccum >= strideStep) {
            strideAccum = 0;
            sound.playFootstep(sprinting);
          }
        }

        // Precision ADS Sight Alignment: open hollow window centered at (0, -0.242),
        // damped vertical recoil in ADS so gun body NEVER blocks sightline!
        recoil = Math.max(0, recoil - dt * 7.2);
        world.syncAdsVisuals(ads, data.weapon, true);

        const targetRigX = ads ? 0.0 : 0.36;
        const targetRigY =
          (ads ? -0.242 : -0.38) -
          recoil * (ads ? 0.014 : 0.052) +
          (mag > 0.1 && playerFootY <= 0.02
            ? Math.sin(elapsed * (sprinting ? 13 : 9.5)) * (ads ? 0.0025 : 0.011)
            : 0) -
          (data.reloading ? 0.16 : 0);
        const targetRigZ = (ads ? -0.47 : -0.76) + recoil * (ads ? 0.045 : 0.095);

        weaponRig.position.x = THREE.MathUtils.lerp(weaponRig.position.x, targetRigX, dt * 16);
        weaponRig.position.y = THREE.MathUtils.lerp(weaponRig.position.y, targetRigY, dt * 17);
        weaponRig.position.z = THREE.MathUtils.lerp(weaponRig.position.z, targetRigZ, dt * 17);
        weaponRig.rotation.y = THREE.MathUtils.lerp(
          weaponRig.rotation.y,
          ads ? 0 : -0.05,
          dt * 15,
        );
        weaponRig.rotation.z = THREE.MathUtils.lerp(
          weaponRig.rotation.z,
          data.reloading ? -0.44 : normStrafe * (ads ? -0.008 : -0.032) - (ads ? 0 : 0.02),
          dt * 8,
        );
        weaponRig.rotation.x = THREE.MathUtils.lerp(
          weaponRig.rotation.x,
          data.reloading ? -0.26 : ads ? recoil * 0.01 : -0.02 + recoil * 0.075,
          dt * 8,
        );

        // Supply Pickup collection
        for (let i = pickups.length - 1; i >= 0; i--) {
          const p = pickups[i];
          if (Math.hypot(camera.position.x - p.x, camera.position.z - p.z) <= 1.7) {
            pickups.splice(i, 1);
            if (p.kind === 'medkit') {
              if (data.medkits < 5) data.medkits++;
              else data.health = Math.min(100, data.health + 25);
            } else {
              data.ammos = {
                rifle: WEAPONS.rifle.magazine,
                shotgun: WEAPONS.shotgun.magazine,
                dmr: WEAPONS.dmr.magazine,
              };
              data.ammo = data.ammos[data.weapon];
              data.reloading = false;
              world.updateWeaponAmmoBar(data.ammo, WEAPONS[data.weapon].magazine);
              data.health = Math.min(100, data.health + 15);
            }
            data.points += 50;
            sound.playPickup(p.kind);
            showBanner(
              p.kind === 'medkit'
                ? '✚ TIẾP TẾ BỘ CỨU THƯƠNG (+50 PTS)'
                : '⚡ ĐẦY ĐẠN TOÀN BỘ VŨ KHÍ & +15 HP',
              1700,
            );
            publish();
          }
        }
        world.syncPickups(pickups, elapsed);

        // Wave progression check
        if (data.mode === 'waves') {
          const aliveCount = bots.filter(b => !b.dead && b.group.visible).length;
          if (aliveCount === 0 && waveQueue.length === 0) {
            if (!nextWaveAt) {
              nextWaveAt = elapsed + 2.3;
              const waveBonus = data.wave * 250;
              data.points += waveBonus;
              data.medkits = Math.min(5, data.medkits + 1);
              sound.playWaveClear();
              showBanner(
                `HOÀN THÀNH ĐỢT ${String(data.wave).padStart(2, '0')} · +${waveBonus} PTS · +1 MÁU`,
              );
              publish();
            } else if (elapsed >= nextWaveAt) {
              nextWaveAt = 0;
              data.wave++;
              const nextRoster = buildWaveRoster(data.wave, 1);
              const active = nextRoster.slice(0, 6);
              waveQueue = nextRoster.slice(6);
              data.remaining = nextRoster.length;
              const respawns = currentMap.respawnSpots;
              bots.forEach((b, idx) => {
                if (idx < active.length) {
                  const spot = respawns[(idx + data.wave) % respawns.length];
                  world.configureBotKind(b, active[idx]);
                  b.group.position.set(spot[0], 0, spot[1]);
                  b.health = b.maxHealth;
                  b.dead = false;
                  b.group.visible = true;
                  b.group.rotation.z = 0;
                  b.cooldown = 1.5 + Math.random();
                } else {
                  b.dead = true;
                  b.group.visible = false;
                }
              });
              showBanner(
                `ĐỢT ${String(data.wave).padStart(2, '0')} XUẤT KÍCH · ${nextRoster.length} MỤC TIÊU`,
              );
              publish();
            }
          }
        }

        const diff = DIFFICULTY_TUNING[difficultyRef.current];
        const respawns = currentMap.respawnSpots;

        bots.forEach((bot, i) => {
          if (state !== 'playing') return;
          if (bot.dead) {
            if (bot.group.visible) {
              bot.group.rotation.z = Math.min(1.4, (elapsed - bot.deathAt) * 4.2);
              if (elapsed - bot.deathAt > 0.75) bot.group.visible = false;
            }
            if (elapsed >= bot.cooldown) {
              let nextKind: BotKind = 'striker';
              if (data.mode === 'waves') {
                if (waveQueue.length === 0) {
                  bot.cooldown = Number.POSITIVE_INFINITY;
                  return;
                }
                nextKind = waveQueue.shift()!;
              } else {
                nextKind = pickEndlessBotKind(spawnCounter++);
              }
              const spot = respawns[(i + spawnCounter) % respawns.length];
              world.configureBotKind(bot, nextKind);
              bot.group.position.set(spot[0], 0, spot[1]);
              bot.health = bot.maxHealth;
              bot.dead = false;
              bot.group.visible = true;
              bot.group.rotation.z = 0;
              bot.cooldown = data.mode === 'timeattack' ? 1.2 : 1.7;
            }
            return;
          }

          const botSpec = BOT_SPECS[bot.kind];
          bot.hitFlash = Math.max(0, bot.hitFlash - dt);
          (bot.body.material as THREE.MeshStandardMaterial).emissive.set(
            bot.hitFlash > 0
              ? '#ff6644'
              : settingsRef.current.enemyHighlight
                ? botSpec.glowColor
                : '#000000',
          );
          (bot.body.material as THREE.MeshStandardMaterial).emissiveIntensity =
            bot.hitFlash > 0 ? 1.1 : settingsRef.current.enemyHighlight ? 0.16 : 0;

          direction.set(
            camera.position.x - bot.group.position.x,
            0,
            camera.position.z - bot.group.position.z,
          );
          const dist = direction.length();
          bot.group.rotation.y = Math.atan2(direction.x, direction.z);

          bot.limbs.forEach((limb, limbIndex) => {
            limb.rotation.x =
              Math.sin(elapsed * 7.5 + bot.phase + (limbIndex % 2 ? Math.PI : 0)) *
              (dist > botSpec.stopDistance ? 0.34 : 0.05);
          });

          if (dist > botSpec.stopDistance) {
            const [vx, vz] = steerTowardTarget(
              bot.group.position.x,
              bot.group.position.z,
              camera.position.x,
              camera.position.z,
              0.6,
              i % 2 === 0 ? 1 : -1,
              currentMap.coverBlocks,
              currentMap.halfSize,
            );
            const step = bot.speed * diff.speedMult * dt;
            const nx = bot.group.position.x + vx * step;
            const nz = bot.group.position.z + vz * step;
            if (
              !collides(
                nx,
                bot.group.position.z,
                0.6,
                currentMap.coverBlocks,
                currentMap.halfSize,
              )
            ) {
              bot.group.position.x = nx;
            }
            if (
              !collides(
                bot.group.position.x,
                nz,
                0.6,
                currentMap.coverBlocks,
                currentMap.halfSize,
              )
            ) {
              bot.group.position.z = nz;
            }
          } else {
            const strafeX =
              bot.group.position.x + Math.cos(elapsed * 1.5 + bot.phase) * dt * 0.48;
            if (
              !collides(
                strafeX,
                bot.group.position.z,
                0.6,
                currentMap.coverBlocks,
                currentMap.halfSize,
              )
            ) {
              bot.group.position.x = strafeX;
            }
          }

          bot.cooldown -= dt;
          if (dist < botSpec.fireRange && bot.cooldown <= 0) {
            bot.cooldown =
              (botSpec.cooldownBase + Math.random() * botSpec.cooldownJitter) * diff.cooldownMult;
            const from = bot.group.position
              .clone()
              .add(new THREE.Vector3(0, 1.5 * botSpec.scale, 0));
            const targetPoint = camera.position.clone().add(new THREE.Vector3(0, -0.1, 0));
            const to = targetPoint.clone().sub(from);
            const distance = to.length();
            raycaster.set(from, to.normalize());
            raycaster.far = distance;
            const blocked = raycaster
              .intersectObjects(world.obstacleMeshes, false)
              .some(h => h.distance < distance - 0.25);

            if (!blocked) {
              world.spawnTracer(from, targetPoint, botSpec.glowColor);
              const dmg = Math.max(1, Math.round(botSpec.damage * diff.damageMult));
              data.health = Math.max(0, data.health - dmg);

              const worldBearing = Math.atan2(
                bot.group.position.x - camera.position.x,
                -(bot.group.position.z - camera.position.z),
              );
              const relDeg = ((worldBearing + yaw) * 180) / Math.PI;
              flashHurt(relDeg);
              sound.playHurt();
              publish();
            }
            if (data.health <= 0) {
              finishMatch(false);
            }
          }
        });

        // Update 2D Tactical Radar with active map layout
        if (settingsRef.current.showMinimap && radarCanvasRef.current) {
          const activeBots = bots
            .filter(b => !b.dead && b.group.visible)
            .map(b => ({ x: b.group.position.x, z: b.group.position.z, kind: b.kind }));
          renderRadar(
            radarCanvasRef.current,
            camera.position.x,
            camera.position.z,
            yaw,
            activeBots,
            pickups,
            currentMap.accentColor,
            elapsed,
            currentMap.coverBlocks,
            currentMap.halfSize,
          );
        }

        if (elapsed - lastUi > 0.1) {
          lastUi = elapsed;
          // Detect enemy directly under center crosshair for instant HUD Target Lock & HP bar
          raycaster.setFromCamera(centerNdc, camera);
          raycaster.far = 75;
          const bHits = raycaster.intersectObjects(world.botHitboxMeshes, false);
          const firstBotHit = bHits.find(h => {
            const b = bots[h.object.userData.botIndex as number];
            return b && !b.dead && b.group.visible;
          });
          let targetedBotIndex = -1;
          if (firstBotHit) {
            const obs = raycaster.intersectObjects(world.obstacleMeshes, false)[0];
            if (!obs || obs.distance > firstBotHit.distance - 0.05) {
              const idx = firstBotHit.object.userData.botIndex as number;
              const b = bots[idx];
              const bSpec = BOT_SPECS[b.kind];
              targetedBotIndex = idx;
              currentTarget = {
                label: bSpec.label,
                hpPercent: Math.max(1, Math.round((b.health / b.maxHealth) * 100)),
                distanceMeters: Math.max(1, Math.round(firstBotHit.distance)),
                color: bSpec.glowColor,
              };
            } else {
              currentTarget = null;
            }
          } else {
            currentTarget = null;
          }
          bots.forEach((b, idx) => {
            if (!b.dead && b.group.visible) {
              world.updateBotHealthBar(b, idx === targetedBotIndex);
            }
          });
          publish();
        }
      } else if (state === 'ready') {
        weaponRig.visible = false;
        const orbitAngle = nowSec * 0.12;
        const orbitRadius = Math.min(22, currentMap.halfSize * 0.72);
        camera.position.set(
          Math.sin(orbitAngle) * orbitRadius,
          7.2 + Math.sin(nowSec * 0.35) * 0.6,
          Math.cos(orbitAngle) * orbitRadius,
        );
        camera.lookAt(0, 1.6, -2);
      }

      world.renderFrame();
    }

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      gameRef.current = null;
      soundRef.current = null;
      document.removeEventListener('pointerlockchange', onLockChange);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      window.removeEventListener('wheel', onWheel);
      renderer.domElement.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('fullscreenchange', onFullscreen);
      if (document.pointerLockElement === renderer.domElement) document.exitPointerLock();
      world.dispose();
      sound.dispose();
      if (hitTimer.current) clearTimeout(hitTimer.current);
      if (hurtTimer.current) clearTimeout(hurtTimer.current);
      if (bannerTimer.current) clearTimeout(bannerTimer.current);
    };
  }, [flashHit, flashHurt, pushKillFeed, saveScore, showBanner]);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      void navigator.serviceWorker.register(new URL('./sw.js', document.baseURI).href);
    }
  }, []);

  function stepMap(delta: number) {
    if (status === 'playing' || status === 'paused') return;
    const idx = MAP_ORDER.indexOf(settings.mapId);
    const nextIdx = (idx + delta + MAP_ORDER.length) % MAP_ORDER.length;
    updateSettings({ ...settings, mapId: MAP_ORDER[nextIdx] });
  }

  const activeMap = ARENA_MAPS[settings.mapId] ?? ARENA_MAPS.sector07;
  const inspectedWeapon = WEAPONS[startWeapon];
  const accuracy = stats.shots ? Math.round((stats.hits / stats.shots) * 100) : 0;
  const earnedXp = useMemo(
    () =>
      computeMatchXp({
        kills: stats.kills,
        headshots: stats.headshots,
        wave: stats.wave,
        difficulty,
      }),
    [stats.kills, stats.headshots, stats.wave, difficulty],
  );

  return (
    <main
      className="app-shell"
      style={{ '--theme-accent': activeMap.accentColor } as React.CSSProperties}
    >
      <div className="game-canvas" ref={mountRef} />
      <div className={`vignette ${status === 'playing' ? 'in-game' : ''}`} />
      <div className={`damage ${hurt ? 'show' : ''}`} />

      {/* Top Command Header */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Crosshair size={20} />
          </div>
          <div>
            <div className="brand-name">
              AIM<span>FORGE</span>
              <i>5.0</i>
            </div>
            <div className="brand-sub">11 REALISTIC PBR MAPS · ULTRA HDR ENGINE</div>
          </div>
        </div>

        <div className="top-center">
          <button
            type="button"
            className="theme-pill-btn"
            disabled={status === 'playing' || status === 'paused'}
            onClick={() => setMapsOpen(true)}
            title="Mở danh sách 11 Bản đồ chiến đấu"
          >
            <MapIcon size={13} /> #{String(activeMap.index).padStart(2, '0')} · {activeMap.name}
          </button>
          <span className="top-divider" />
          <span className="quality-tag">
            <Sparkles size={12} />{' '}
            {settings.quality === 'ultra'
              ? 'HDR BLOOM'
              : settings.quality === 'high'
                ? 'CAO CẤP'
                : 'TỐI ƯU FPS'}
          </span>
        </div>

        <div className="top-actions">
          <button
            title={settings.muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            onClick={() => updateSettings({ ...settings, muted: !settings.muted })}
          >
            {settings.muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button title="Đồ hoạ, Bản đồ & Điều khiển" onClick={() => setSettingsOpen(true)}>
            <Sliders size={17} />
          </button>
          <button
            title={fullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            onClick={() => gameRef.current?.fullscreen()}
          >
            <Expand size={17} />
          </button>
          <button
            type="button"
            className="agent-badge"
            onClick={() => setScoresOpen(true)}
            title="Xem Hồ sơ Quân hàm & Kỷ lục"
          >
            <span className="agent-lv">LV.{career.level}</span>
            <div>
              <b>{settings.agentName}</b>
              <small>{career.rankTitle}</small>
            </div>
          </button>
        </div>
      </header>

      {/* Active Gameplay HUD */}
      {status === 'playing' && (
        <>
          <Hud
            stats={stats}
            settings={settings}
            mapCode={activeMap.code}
            hitState={hitState}
            hurtAngleDeg={hurtAngleDeg}
            banner={banner}
            killFeed={killFeed}
            radarCanvasRef={radarCanvasRef}
            onSelectWeapon={w => gameRef.current?.selectWeapon(w)}
          />
          {settings.touchControls && (
            <TouchControls
              bridgeRef={touchBridgeRef}
              ads={stats.ads}
              crouching={stats.crouching}
              onLook={(dx, dy) => gameRef.current?.look(dx, dy)}
              onFireChange={down => gameRef.current?.setFire(down)}
              onToggleAds={() => gameRef.current?.toggleAds()}
              onReload={() => gameRef.current?.reload()}
              onJump={() => gameRef.current?.jump()}
              onToggleCrouch={() => gameRef.current?.toggleCrouch()}
              onHeal={() => gameRef.current?.heal()}
              onPause={() => gameRef.current?.pause()}
            />
          )}
        </>
      )}

      {/* Command Deck Overlay (Lobby / Pause / Post-Match Debrief) */}
      {status !== 'playing' && (
        <div className="command-overlay">
          <div className="command-grid">
            {/* Left Column: Mission Control, Map Selector & Launch */}
            <div className="mission-deck">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                {status === 'gameover'
                  ? missionCleared
                    ? 'HOÀN THÀNH CHIẾN DỊCH'
                    : 'BÁO CÁO SAU TRẬN ĐẤU'
                  : status === 'paused'
                    ? 'TẠM DỪNG MÔ PHỎNG'
                    : '11 ĐẤU TRƯỜNG 3D · 10 BẢN ĐỒ MỚI'}
              </div>

              <h1>
                {status === 'gameover' ? (
                  missionCleared ? (
                    <>
                      CHIẾN THẮNG
                      <br />
                      <em>XUẤT SẮC.</em>
                    </>
                  ) : (
                    <>
                      NHIỆM VỤ
                      <br />
                      <em>KẾT THÚC.</em>
                    </>
                  )
                ) : status === 'paused' ? (
                  <>
                    TẠM
                    <br />
                    <em>DỪNG.</em>
                  </>
                ) : (
                  <>
                    LÀM CHỦ
                    <br />
                    <em>ĐƯỜNG ĐẠN.</em>
                  </>
                )}
              </h1>

              {/* Interactive Lobby Map Selector Strip */}
              <div className="lobby-map-selector">
                <MapBlueprintSvg spec={activeMap} size={52} />
                <div className="lms-info">
                  <div className="lms-top">
                    <span>
                      MAP #{String(activeMap.index).padStart(2, '0')}/11 · {activeMap.combatTag}
                    </span>
                    {activeMap.isNew && <em>MỚI</em>}
                  </div>
                  <b>{activeMap.name}</b>
                </div>
                <div className="lms-actions">
                  <button
                    type="button"
                    disabled={status === 'paused'}
                    onClick={() => stepMap(-1)}
                    title="Bản đồ trước"
                    aria-label="Bản đồ trước"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    disabled={status === 'paused'}
                    onClick={() => stepMap(1)}
                    title="Bản đồ tiếp theo"
                    aria-label="Bản đồ tiếp theo"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    className="lms-all-btn"
                    disabled={status === 'paused'}
                    onClick={() => setMapsOpen(true)}
                  >
                    11 MAP
                  </button>
                </div>
              </div>

              {/* 3 Offline Game Modes */}
              <div className="mode-cards-grid">
                {(
                  [
                    {
                      id: 'waves',
                      title: 'CHIẾN DỊCH WAVE',
                      sub: 'Đợt tấn công tăng dần & Boss Titan',
                      Icon: Layers,
                    },
                    {
                      id: 'timeattack',
                      title: 'ĐUA ĐIỂM 90 GIÂY',
                      sub: 'Tốc độ cao & Nhân điểm chuỗi Combo',
                      Icon: Clock,
                    },
                    {
                      id: 'endless',
                      title: 'HUẤN LUYỆN TỰ DO',
                      sub: 'Không giới hạn thời gian · Luyện tâm',
                      Icon: InfinityIcon,
                    },
                  ] as const
                ).map(({ id, title, sub, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    disabled={status === 'paused'}
                    className={`mode-tile ${gameMode === id ? 'selected' : ''}`}
                    onClick={() => {
                      gameModeRef.current = id;
                      setGameMode(id);
                    }}
                  >
                    <Icon size={18} />
                    <div>
                      <b>{title}</b>
                      <span>{sub}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Difficulty Bar */}
              <div className="difficulty-bar">
                <span>CẤP ĐỘ AI</span>
                {(
                  [
                    ['easy', 'DỄ (0.85x ĐIỂM)'],
                    ['normal', 'THƯỜNG (1.0x)'],
                    ['hard', 'KHÓ (1.35x ĐIỂM)'],
                  ] as const
                ).map(([value, label]) => (
                  <button
                    key={value}
                    type="button"
                    disabled={status === 'paused'}
                    className={difficulty === value ? 'selected' : ''}
                    onClick={() => {
                      difficultyRef.current = value;
                      setDifficulty(value);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Primary Launch Actions */}
              <div className="launch-row">
                <button
                  type="button"
                  className="launch-button"
                  onClick={() => gameRef.current?.start()}
                  disabled={webglError}
                >
                  <span>
                    {status === 'paused'
                      ? 'TIẾP TỤC CHIẾN ĐẤU'
                      : status === 'gameover'
                        ? 'TÁI ĐẤU NGAY'
                        : 'BẮT ĐẦU XUẤT KÍCH'}
                  </span>
                  <span className="arrow">↗</span>
                </button>
                {status === 'paused' && (
                  <button
                    type="button"
                    className="square-btn wide"
                    onClick={() => gameRef.current?.returnToLobby()}
                    title="Về sảnh chính đổi bản đồ hoặc chế độ"
                  >
                    ĐỔI MAP / CHẾ ĐỘ
                  </button>
                )}
                <button
                  type="button"
                  className="square-btn"
                  disabled={status === 'paused'}
                  onClick={() => setMapsOpen(true)}
                  title="Chọn trong 11 Bản đồ"
                >
                  <MapIcon size={18} />
                </button>
                <button
                  type="button"
                  className="square-btn"
                  onClick={() => setSettingsOpen(true)}
                  title="Cài đặt Đồ hoạ & Tâm ngắm"
                >
                  <Sliders size={18} />
                </button>
                <button
                  type="button"
                  className="square-btn"
                  onClick={() => gameRef.current?.fullscreen()}
                  title="Toàn màn hình"
                >
                  <Maximize size={18} />
                </button>
              </div>

              <div className="deck-links">
                <span className="offline-ready">
                  <i /> 100% OFFLINE · KÍNH NGẮM QUANG HỌC SẮC NÉT
                </span>
                <button type="button" className="text-link-btn" onClick={() => setScoresOpen(true)}>
                  <Trophy size={14} /> HỒ SƠ &amp; KỶ LỤC ({savedScores.length}) ↗
                </button>
              </div>

              {notice && <div className="notice">{notice}</div>}
              {webglError && (
                <div className="notice">
                  Không thể khởi tạo WebGL. Hãy bật tăng tốc phần cứng trên trình duyệt của bạn.
                </div>
              )}
            </div>

            {/* Right Column: Post-Match Debrief OR Interactive Weapon Loadout Inspector */}
            <aside className="intel-deck">
              {status === 'gameover' ? (
                <div className="debrief-card">
                  <div className="intel-head">
                    <span>TỔNG KẾT · {activeMap.code}</span>
                    {newRecord && (
                      <em className="record-badge">
                        <Sparkles size={12} /> KỶ LỤC MỚI!
                      </em>
                    )}
                  </div>
                  <div className="debrief-score">
                    <small>TỔNG ĐIỂM ĐẠT ĐƯỢC ({formatTime(stats.time)})</small>
                    <strong>{stats.points.toLocaleString('vi-VN')}</strong>
                  </div>
                  <div className="debrief-grid">
                    <div>
                      <span>HẠ GỤC</span>
                      <b>{stats.kills}</b>
                    </div>
                    <div>
                      <span>HEADSHOT</span>
                      <b>{stats.headshots}</b>
                    </div>
                    <div>
                      <span>ĐỘ CHÍNH XÁC</span>
                      <b>{accuracy}%</b>
                    </div>
                    <div>
                      <span>CHUỖI TỐI ĐA</span>
                      <b>×{stats.maxStreak}</b>
                    </div>
                  </div>
                  <div className="debrief-xp">
                    <div className="xp-row">
                      <span>
                        <Award size={14} /> {career.rankTitle} (LV.{career.level})
                      </span>
                      <b>+{earnedXp} XP</b>
                    </div>
                    <div className="xp-track">
                      <i style={{ width: `${career.xpPercent}%` }} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="arsenal-card">
                  <div className="intel-head">
                    <span>KHO VŨ KHÍ QUANG HỌC</span>
                    <small>PHÍM 1 · 2 · 3 TRONG TRẬN</small>
                  </div>

                  <div className="arsenal-tabs">
                    {WEAPON_ORDER.map(id => {
                      const w = WEAPONS[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          className={startWeapon === id ? 'active' : ''}
                          onClick={() => {
                            startWeaponRef.current = id;
                            setStartWeapon(id);
                            gameRef.current?.selectWeapon(id);
                          }}
                        >
                          <small>[{w.slot}]</small> {w.code}
                        </button>
                      );
                    })}
                  </div>

                  <div className="weapon-detail">
                    <div className="wd-title">
                      <b>{inspectedWeapon.code}</b>
                      <span>{inspectedWeapon.label}</span>
                    </div>
                    <p>{inspectedWeapon.description}</p>

                    <div className="stat-bars">
                      <div>
                        <span>SÁT THƯƠNG</span>
                        <div className="bar-track">
                          <i style={{ width: `${inspectedWeapon.bars.power}%` }} />
                        </div>
                      </div>
                      <div>
                        <span>NHỊP ĐỘ BẮN</span>
                        <div className="bar-track">
                          <i style={{ width: `${inspectedWeapon.bars.cadence}%` }} />
                        </div>
                      </div>
                      <div>
                        <span>ĐỘ CHÍNH XÁC</span>
                        <div className="bar-track">
                          <i style={{ width: `${inspectedWeapon.bars.precision}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="threat-intel">
                    <small>MỤC TIÊU VIỀN PHÁT QUANG ĐỘ TƯƠNG PHẢN CAO</small>
                    <div className="threat-chips">
                      <span>
                        <i style={{ background: '#ff6b35' }} /> STRIKER · 100 HP
                      </span>
                      <span>
                        <i style={{ background: '#ffe03d' }} /> RUSHER · CƠ ĐỘNG
                      </span>
                      <span>
                        <i style={{ background: '#ff2e7e' }} /> TITAN · 240 HP
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      )}

      {mapsOpen && (
        <MapSelectorModal
          selectedMapId={settings.mapId}
          onSelectMap={mapId => updateSettings({ ...settings, mapId })}
          onClose={() => setMapsOpen(false)}
        />
      )}

      {scoresOpen && (
        <ScorePanel
          onCleared={() => setSavedScores([])}
          onClose={() => setScoresOpen(false)}
        />
      )}

      {settingsOpen && (
        <SettingsPanel
          settings={settings}
          onChange={updateSettings}
          onClose={() => setSettingsOpen(false)}
        />
      )}

      <footer className="bottom-bar">
        <div className="controls">
          <div>
            <Keyboard size={16} />
            <span>
              <b>WASD · SHIFT · SPACE · C</b>
              <small>CHẠY · NHẢY · NGỒI NẤP</small>
            </span>
          </div>
          <div>
            <MousePointer2 size={15} />
            <span>
              <b>CHUỘT TRÁI / PHẢI</b>
              <small>BẮN &amp; KÍNH NGẮM RÕ NÉT</small>
            </span>
          </div>
          <div>
            <span className="key-icon">1-3</span>
            <span>
              <b>PHÍM 1 · 2 · 3</b>
              <small>ĐỔI SÚNG NHANH</small>
            </span>
          </div>
          <div>
            <span className="key-icon">R/Q</span>
            <span>
              <b>NẠP ĐẠN / +35 HP</b>
              <small>ESC TẠM DỪNG</small>
            </span>
          </div>
        </div>
        <div className="bottom-right">
          <Headphones size={15} />
          <span>ÂM THANH 3D TỔNG HỢP</span>
          <i />
          <b>
            <Flame size={13} /> <Zap size={13} /> AIMFORGE 5.0 · 11 MAPS PBR
          </b>
        </div>
      </footer>

      {!settings.touchControls && !touchDismissed && (
        <div className="mobile-warning">
          <Activity size={22} />
          <b>THIẾT BỊ MÀN HÌNH CẢM ỨNG</b>
          <span>
            AimForge phát huy tối đa sức mạnh với chuột &amp; bàn phím, hoặc bật giao diện điều
            khiển cảm ứng đa điểm để chơi ngay.
          </span>
          <div className="mobile-warning-actions">
            <button
              type="button"
              className="tactical-btn primary"
              onClick={() => {
                updateSettings({ ...settings, touchControls: true });
                setTouchDismissed(true);
              }}
            >
              BẬT ĐIỀU KHIỂN CẢM ỨNG &amp; CHƠI NGAY
            </button>
            <button
              type="button"
              className="tactical-btn secondary"
              onClick={() => setTouchDismissed(true)}
            >
              TÔI ĐANG DÙNG BÀN PHÍM &amp; CHUỘT RỜI
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
