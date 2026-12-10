'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Activity,
  Award,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  Expand,
  Flame,
  Headphones,
  HeartPulse,
  Infinity as InfinityIcon,
  KeyRound,
  Keyboard,
  Layers,
  Lock,
  Map as MapIcon,
  Maximize,
  MousePointer2,
  Music,
  Sliders,
  Sparkles,
  Swords,
  Trophy,
  Unlock,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import ArmoryModal from './ArmoryModal';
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
import { renderRadar, type RadarEntity } from '@/game/radar';
import { createArenaWorld, type BotActor, type MechanicState } from '@/game/world';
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
  CAMERA_PERSPECTIVES,
  CAMERA_PERSPECTIVE_ORDER,
  DEFAULT_SETTINGS,
  cycleCameraPerspective,
  readSettings,
  writeSettings,
  type CameraPerspective,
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
  AGENT_SKINS,
  BOT_ORDER,
  BOT_SPECS,
  BOT_WEAPON_TUNING,
  DIFFICULTY_TUNING,
  buildWaveRoster,
  computeBotAttackDamage,
  pickEndlessBotKind,
  type AgentSkinId,
  type BotKind,
  type PickupData,
} from '@/shared/bots';
import { ARENA_MAPS, MAP_ORDER, type MapId } from '@/shared/maps';
import {
  UNLOCKED_WEAPON_ORDER,
  WEAPONS,
  WEAPON_ORDER,
  computeDamage,
  computeLifesteal,
  computePelletDirections,
  createFullAmmoMap,
  verifyWeaponPasscode,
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
    ammos: createFullAmmoMap(),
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
    lifestealTotal: 0,
  };
}

export default function Game() {
  const mountRef = useRef<HTMLDivElement>(null);
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);
  const passcodeInputRef = useRef<HTMLInputElement>(null);
  const touchBridgeRef = useRef<TouchBridge>({ moveX: 0, moveY: 0 });

  const gameRef = useRef<{
    start: () => void;
    pause: () => void;
    returnToLobby: () => void;
    reload: () => void;
    heal: () => void;
    jump: () => void;
    inspect: () => void;
    cycleCamera: () => void;
    syncCameraMode: (mode: CameraPerspective) => void;
    toggleCrouch: () => void;
    toggleAds: () => void;
    setFire: (down: boolean) => void;
    look: (dx: number, dy: number) => void;
    selectWeapon: (w: WeaponId) => void;
    forceEquipMinigun: (resumeMatch: boolean) => void;
    fullscreen: () => void;
    applyQuality: (q: GameSettings['quality']) => void;
    applyMap: (m: MapId) => void;
    applyAgentSkin: (s: AgentSkinId) => void;
    applyEnemyHighlight: (enabled: boolean) => void;
    setChristmasEvent: (enabled: boolean) => void;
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

  // Secret 6-Barrel Lifesteal Minigun Passcode State (Requires '123')
  const [minigunUnlocked, setMinigunUnlocked] = useState(false);
  const minigunUnlockedRef = useRef(false);
  const [passcodeOpen, setPasscodeOpen] = useState(false);
  const passcodeOpenRef = useRef(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState('');
  const resumeAfterUnlockRef = useRef(false);

  const [savedScores, setSavedScores] = useState<Score[]>([]);
  const [scoresOpen, setScoresOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [mapsOpen, setMapsOpen] = useState(false);
  const [armoryOpen, setArmoryOpen] = useState(false);
  const [touchDismissed, setTouchDismissed] = useState(false);

  const [stats, setStats] = useState<HudStats>(() => createInitialHudStats('waves', 'rifle'));
  const [killFeed, setKillFeed] = useState<KillFeedEntry[]>([]);
  const [banner, setBanner] = useState('');
  const [notice, setNotice] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [hitState, setHitState] = useState<'none' | 'body' | 'head'>('none');
  const [lifestealActive, setLifestealActive] = useState(false);
  const [hurt, setHurt] = useState(false);
  const [hurtAngleDeg, setHurtAngleDeg] = useState<number | null>(null);
  const [webglError, setWebglError] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const [initErrorStack, setInitErrorStack] = useState<string | null>(null);

  const hitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lifestealTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hurtTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bannerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const killFeedSeq = useRef(1);

  const career = useMemo(() => computeCareerProfile(savedScores), [savedScores]);

  const openPasscodeModal = useCallback((resumeAfter: boolean) => {
    resumeAfterUnlockRef.current = resumeAfter;
    passcodeOpenRef.current = true;
    setPasscodeInput('');
    setPasscodeError('');
    setPasscodeOpen(true);
    setTimeout(() => passcodeInputRef.current?.focus(), 30);
  }, []);

  const closePasscodeModal = useCallback(() => {
    passcodeOpenRef.current = false;
    setPasscodeOpen(false);
    setPasscodeError('');
  }, []);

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
    const prevSkin = settingsRef.current.agentSkin;
    const prevCam = settingsRef.current.cameraMode;
    const prevChristmas = settingsRef.current.christmasEvent;
    const wasMuted = settingsRef.current.muted;
    const prevVol = settingsRef.current.volume;
    const clean = writeSettings(next);
    settingsRef.current = clean;
    setSettings(clean);
    soundRef.current?.setConfig(clean.volume, clean.muted, clean.bgmEnabled);
    if (!clean.muted && (wasMuted || Math.abs(clean.volume - prevVol) >= 0.04)) {
      soundRef.current?.unlockAudioFromGesture();
      soundRef.current?.playUiClick();
    }
    gameRef.current?.applyQuality(clean.quality);
    gameRef.current?.applyEnemyHighlight(clean.enemyHighlight);
    if (clean.agentSkin !== prevSkin) {
      gameRef.current?.applyAgentSkin(clean.agentSkin);
    }
    if (clean.cameraMode !== prevCam) {
      gameRef.current?.syncCameraMode(clean.cameraMode);
    }
    if (clean.mapId !== prevMap) {
      gameRef.current?.applyMap(clean.mapId);
    }
    if (clean.christmasEvent !== prevChristmas) {
      gameRef.current?.setChristmasEvent(clean.christmasEvent);
    }
  }, []);

  const handleSelectCameraMode = useCallback(
    (camMode: CameraPerspective) => {
      soundRef.current?.unlockAudioFromGesture();
      soundRef.current?.playCameraSwitch();
      updateSettings({ ...settingsRef.current, cameraMode: camMode });
      showBanner(`🎥 GÓC NHÌN: ${CAMERA_PERSPECTIVES[camMode].label}`, 1450);
    },
    [showBanner, updateSettings],
  );

  const handleCycleCameraMode = useCallback(() => {
    const nextCam = cycleCameraPerspective(settingsRef.current.cameraMode);
    handleSelectCameraMode(nextCam);
  }, [handleSelectCameraMode]);

  useEffect(() => {
    const loadedSettings = readSettings();
    const loadedScores = readLocalScores();
    settingsRef.current = loadedSettings;
    soundRef.current?.setConfig(
      loadedSettings.volume,
      loadedSettings.muted,
      loadedSettings.bgmEnabled,
    );
    gameRef.current?.applyQuality(loadedSettings.quality);
    gameRef.current?.applyEnemyHighlight(loadedSettings.enemyHighlight);
    gameRef.current?.applyAgentSkin(loadedSettings.agentSkin);
    gameRef.current?.syncCameraMode(loadedSettings.cameraMode);
    gameRef.current?.applyMap(loadedSettings.mapId);
    gameRef.current?.setChristmasEvent(loadedSettings.christmasEvent);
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

  const flashHit = useCallback((headshot: boolean, didLifesteal: boolean) => {
    setHitState(headshot ? 'head' : 'body');
    if (hitTimer.current) clearTimeout(hitTimer.current);
    hitTimer.current = setTimeout(() => setHitState('none'), headshot ? 220 : 120);

    if (didLifesteal) {
      setLifestealActive(true);
      if (lifestealTimer.current) clearTimeout(lifestealTimer.current);
      lifestealTimer.current = setTimeout(() => setLifestealActive(false), 480);
    }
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

    // Capture any uncaught error / rejected promise (async texture or
    // resource loads, etc.) so the real cause can be read from the crash log.
    const reportGlobal = (msg: string, stack: string | null | undefined) => {
      try {
        fetch('/api/crash-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg, stack }),
        }).catch(() => {});
      } catch {
        /* ignore */
      }
    };
    const onError = (e: ErrorEvent) =>
      reportGlobal('GLOBAL: ' + e.message, e.error?.stack ?? null);
    const onRejection = (e: PromiseRejectionEvent) =>
      reportGlobal(
        'UNHANDLED: ' + (e.reason instanceof Error ? e.reason.message : String(e.reason)),
        e.reason instanceof Error ? e.reason.stack : null,
      );
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);

    let world: ReturnType<typeof createArenaWorld>;
    try {
      world = createArenaWorld(mount);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : String(err ?? 'unknown error');
      const stack = err instanceof Error ? err.stack : null;
      // Surface the real failure instead of mislabeling every init error as "WebGL".
      console.error('[AimForge] createArenaWorld failed:', err);
      // Best-effort: report the real error to the server so it can be read
      // from the crash log (diagnostic for "không thể chạy webgl").
      try {
        fetch('/api/crash-log', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: msg, stack }),
        }).catch(() => {});
      } catch {
        /* ignore */
      }
      queueMicrotask(() => {
        setWebglError(true);
        setInitError(msg);
        setInitErrorStack(stack ?? null);
      });
      return;
    }

    const sound = new SoundEngine();
    sound.setConfig(
      settingsRef.current.volume,
      settingsRef.current.muted,
      settingsRef.current.bgmEnabled,
    );
    soundRef.current = sound;
    world.applyQuality(settingsRef.current.quality);
    world.setEnemyHighlight(settingsRef.current.enemyHighlight);
    world.applyAgentSkin(settingsRef.current.agentSkin);
    let currentMap = world.loadMap(settingsRef.current.mapId);
    world.setActiveWeaponModel(startWeaponRef.current);

    const { renderer, camera, weaponRig, bots } = world;

    let state: Status = 'ready';
    let data: HudStats = createInitialHudStats(gameModeRef.current, startWeaponRef.current);
    let playerX = currentMap.playerSpawn[0];
    let playerZ = currentMap.playerSpawn[1];
    let yaw = 0;
    let pitch = 0;
    let swayX = 0;
    let swayY = 0;
    let inspectTimer = 0;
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
    let lastPublishAt = -1;
    let lastRadarAt = -1;
    let recoil = 0;
    let strideAccum = 0;
    let fpsFrames = 0;
    let fpsWindow = 0;
    let currentFps = 60;
    let currentTarget: TargetEnemyReadout | null = null;
    let frame: number | null = 0;
    let disposed = false;
    let renderFailed = false;

    // Active per-map mechanic state (updated each frame; read by shoot() & bot AI)
    let activeMec: MechanicState = {
      mechanic: 'power_core',
      zones: [],
      gravityMult: 1,
      slowFactor: 1,
      hazardDamagePerSec: 0,
      playerBuff: null,
      overdrive: false,
      sanctuary: false,
      botEngageMult: 1,
      reconHighlight: false,
      buffChargeProgress: 0,
      bellRinging: false,
      blizzardActive: false,
    };
    let mecPrevBell = false;
    let mecPrevBlizzard = false;
    let mecReconOn = false;
    let presentBuffTimer = 0;

    // Smooth Spring-Arm 3rd-Person Camera Interpolators
    let camSideCur = 0.68;
    let camDistCur = 2.55;
    let camUpCur = 0.28;

    let waveQueue: BotKind[] = [];
    let nextWaveAt = 0;
    let spawnCounter = 6;
    let weaponSeedSeq = 0;
    let pickupSeq = 1;
    let pickups: PickupData[] = [];

    const keys = new Set<string>();
    const timer = new THREE.Timer();
    timer.connect(document);
    const raycaster = new THREE.Raycaster();
    const centerNdc = new THREE.Vector2(0, 0);

    // Pre-allocated scratch vectors & buffers (Zero GC in 60+ FPS hot loop!)
    const direction = new THREE.Vector3();
    const _muzzleOrigin = new THREE.Vector3();
    const _shotOrigin = new THREE.Vector3();
    const _rayDir = new THREE.Vector3();
    const _rayEnd = new THREE.Vector3();
    const _hitNormal = new THREE.Vector3();
    const _botFrom = new THREE.Vector3();
    const _botTarget = new THREE.Vector3();
    const _botTo = new THREE.Vector3();
    const _botSpreadTarget = new THREE.Vector3();
    const _camPivot = new THREE.Vector3();
    const _camDesired = new THREE.Vector3();
    const _camRayDir = new THREE.Vector3();
    const radarBotBuffer: RadarEntity[] = [];
    const damageSlotDmg = new Int32Array(8);
    const damageSlotHs = new Uint8Array(8);
    const damageSlotPoints = Array.from({ length: 8 }, () => new THREE.Vector3());

    function computeStereoPan(targetX: number, targetZ: number): number {
      const dx = targetX - playerX;
      const dz = targetZ - playerZ;
      const len = Math.hypot(dx, dz);
      if (len < 0.001) return 0;
      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);
      return Math.max(-1, Math.min(1, (dx * rightX + dz * rightZ) / len));
    }

    function syncGameplayCamera(dt: number, snap = false): void {
      const camMode = settingsRef.current.cameraMode;
      const dmrScoped = ads && data.weapon === 'dmr';

      if (camMode === 'fps' || dmrScoped) {
        camera.position.set(playerX, eyeHeight + playerFootY, playerZ);
        camera.rotation.set(pitch, yaw, 0);
        return;
      }

      // In Hero Front view, holding Right-Click ADS glides over the right shoulder for precision aim
      const effectiveMode: Exclude<CameraPerspective, 'fps'> =
        camMode === 'tps_front' && ads ? 'tps_right' : camMode;

      const rightX = Math.cos(yaw);
      const rightZ = -Math.sin(yaw);

      if (effectiveMode === 'tps_front') {
        const fwdX = -Math.sin(yaw);
        const fwdZ = -Math.cos(yaw);
        _camPivot.set(playerX, playerFootY + eyeHeight * 0.84, playerZ);
        const frontDist = 2.42;
        _camDesired.set(
          playerX + fwdX * frontDist + rightX * 0.36,
          Math.max(0.45, _camPivot.y + 0.16 - Math.sin(pitch) * 0.65),
          playerZ + fwdZ * frontDist + rightZ * 0.36,
        );
        _camRayDir.subVectors(_camDesired, _camPivot);
        const maxDist = _camRayDir.length();
        let finalDist = maxDist;
        if (maxDist > 0.05) {
          _camRayDir.multiplyScalar(1 / maxDist);
          raycaster.set(_camPivot, _camRayDir);
          raycaster.far = maxDist;
          const hit = raycaster.intersectObjects(world.obstacleMeshes, false)[0];
          if (hit && hit.distance < maxDist) {
            finalDist = Math.max(0.55, hit.distance - 0.25);
          }
        }
        const bound = currentMap.halfSize - 0.48;
        camera.position.set(
          THREE.MathUtils.clamp(_camPivot.x + _camRayDir.x * finalDist, -bound, bound),
          Math.max(0.38, _camPivot.y + _camRayDir.y * finalDist),
          THREE.MathUtils.clamp(_camPivot.z + _camRayDir.z * finalDist, -bound, bound),
        );
        camera.lookAt(playerX, playerFootY + eyeHeight * 0.82, playerZ);
        return;
      }

      const targetSide =
        effectiveMode === 'tps_right'
          ? ads
            ? 0.52
            : 0.68
          : effectiveMode === 'tps_left'
            ? ads
              ? -0.52
              : -0.68
            : ads
              ? 0.44
              : 0.0;
      const targetDist =
        effectiveMode === 'tps_panoramic' ? (ads ? 2.05 : 3.85) : ads ? 1.48 : 2.52;
      const targetUp =
        effectiveMode === 'tps_panoramic' ? (ads ? 0.28 : 0.64) : ads ? 0.16 : 0.26;

      const alpha = snap ? 1 : Math.min(1, dt * 14);
      camSideCur = THREE.MathUtils.lerp(camSideCur, targetSide, alpha);
      camDistCur = THREE.MathUtils.lerp(camDistCur, targetDist, alpha);
      camUpCur = THREE.MathUtils.lerp(camUpCur, targetUp, alpha);

      _camPivot.set(
        playerX + rightX * camSideCur,
        playerFootY + eyeHeight * 0.94 + camUpCur,
        playerZ + rightZ * camSideCur,
      );

      const cosP = Math.cos(pitch);
      const lookFwdX = -Math.sin(yaw) * cosP;
      const lookFwdY = Math.sin(pitch);
      const lookFwdZ = -Math.cos(yaw) * cosP;

      _camDesired.set(
        _camPivot.x - lookFwdX * camDistCur,
        Math.max(0.35, _camPivot.y - lookFwdY * camDistCur),
        _camPivot.z - lookFwdZ * camDistCur,
      );

      // Spring-arm wall collision raycast so 3rd-person camera never clips inside cover or walls
      _camRayDir.subVectors(_camDesired, _camPivot);
      const wantDist = _camRayDir.length();
      let safeDist = wantDist;
      if (wantDist > 0.05) {
        _camRayDir.multiplyScalar(1 / wantDist);
        raycaster.set(_camPivot, _camRayDir);
        raycaster.far = wantDist;
        const obsHit = raycaster.intersectObjects(world.obstacleMeshes, false)[0];
        if (obsHit && obsHit.distance < wantDist) {
          safeDist = Math.max(0.42, obsHit.distance - 0.26);
        }
      }

      const bound = currentMap.halfSize - 0.48;
      camera.position.set(
        THREE.MathUtils.clamp(_camPivot.x + _camRayDir.x * safeDist, -bound, bound),
        Math.max(0.35, _camPivot.y + _camRayDir.y * safeDist),
        THREE.MathUtils.clamp(_camPivot.z + _camRayDir.z * safeDist, -bound, bound),
      );
      camera.rotation.set(pitch, yaw, 0);
    }

    function publish(immediate = true) {
      if (!immediate && elapsed - lastPublishAt < 0.062) return;
      lastPublishAt = elapsed;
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

    function triggerInspect() {
      if (state !== 'playing' || ads || data.reloading) return;
      inspectTimer = 1.65;
      sound.playInspect();
      showBanner(`🔍 KIỂM TRA VŨ KHÍ 3D · ${WEAPONS[data.weapon].code}`, 1300);
    }

    function selectWeapon(next: WeaponId) {
      if (WEAPONS[next].passcode && !minigunUnlockedRef.current) {
        const wasPlaying = state === 'playing';
        if (wasPlaying) {
          mouseDown = false;
          ads = false;
          keys.clear();
          if (document.pointerLockElement === renderer.domElement) {
            document.exitPointerLock();
          } else {
            state = 'paused';
            sound.setCombatState(false);
            setStatus('paused');
          }
        }
        openPasscodeModal(wasPlaying);
        return;
      }

      if (state === 'ready') {
        world.setActiveWeaponModel(next);
        const wSpec = WEAPONS[next];
        world.updateWeaponAmmoBar(wSpec.magazine, wSpec.magazine, wSpec.infiniteAmmo);
        sound.playWeaponSwitch();
        return;
      }
      if (state !== 'playing' && state !== 'paused') return;
      if (data.weapon === next) return;
      data.weapon = next;
      inspectTimer = 0;
      const wSpec = WEAPONS[next];
      data.ammo = wSpec.infiniteAmmo ? wSpec.magazine : data.ammos[next];
      data.reloading = false;
      reloadUntil = 0;
      world.setActiveWeaponModel(next);
      world.syncAdsVisuals(ads, next, state === 'playing', settingsRef.current.cameraMode);
      world.updateWeaponAmmoBar(data.ammo, wSpec.magazine, wSpec.infiniteAmmo);
      sound.playWeaponSwitch();
      publish(true);
    }

    function forceEquipMinigun(resumeMatch: boolean) {
      const wSpec = WEAPONS.minigun;
      if (state === 'playing' || state === 'paused') {
        data.weapon = 'minigun';
        data.ammo = wSpec.magazine;
        data.ammos.minigun = wSpec.magazine;
        data.reloading = false;
        reloadUntil = 0;
      }
      world.setActiveWeaponModel('minigun');
      world.updateWeaponAmmoBar(wSpec.magazine, wSpec.magazine, true);
      publish(true);
      if (resumeMatch && state === 'paused') {
        requestLockOrTouch();
      }
    }

    function heal() {
      if (state !== 'playing' || data.medkits <= 0 || data.health >= 100) return;
      data.health = Math.min(100, data.health + 35);
      data.medkits--;
      sound.playHeal();
      showBanner('✚ HỒI PHỤC +35 GIÁP SINH HỌC', 1400);
      publish(true);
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
      weaponSeedSeq = 0;
      const mapSpawns = currentMap.botSpawns;
      if (mode === 'waves') {
        const rosterKinds = buildWaveRoster(1, 1);
        const active = rosterKinds.slice(0, 6);
        waveQueue = rosterKinds.slice(6);
        spawnCounter = active.length;
        data.wave = 1;
        data.remaining = rosterKinds.length;
        for (let i = 0; i < bots.length; i++) {
          const b = bots[i];
          if (i < active.length) {
            const p = mapSpawns[i % mapSpawns.length];
            world.configureBotKind(b, active[i], weaponSeedSeq++);
            b.group.position.set(p[0], 0, p[1]);
            b.health = b.maxHealth;
            b.dead = false;
            b.group.visible = true;
            b.group.rotation.z = 0;
            b.hitFlash = 0;
            b.cooldown = 1 + Math.random() * 2.0;
          } else {
            b.dead = true;
            b.group.visible = false;
          }
        }
      } else {
        waveQueue = [];
        spawnCounter = 6;
        data.wave = 1;
        data.remaining = 6;
        // Starter roster includes Ronin sword assassin + all ranged archetypes!
        const starterKinds: BotKind[] = [
          'striker',
          'ronin',
          'rusher',
          'phantom',
          'warden',
          mode === 'timeattack' ? 'ronin' : 'heavy',
        ];
        for (let i = 0; i < bots.length; i++) {
          const b = bots[i];
          if (i < 6) {
            const p = mapSpawns[i % mapSpawns.length];
            world.configureBotKind(b, starterKinds[i], weaponSeedSeq++);
            b.group.position.set(p[0], 0, p[1]);
            b.health = b.maxHealth;
            b.dead = false;
            b.group.visible = true;
            b.group.rotation.z = 0;
            b.hitFlash = 0;
            b.cooldown = 0.9 + Math.random() * 2.0;
          } else {
            b.dead = true;
            b.group.visible = false;
          }
        }
      }
    }

    initBotsForMode(gameModeRef.current);

    function spawnPresentPickup(): void {
      if (pickups.length >= 8) return;
      const half = currentMap.halfSize - 2.5;
      // Try a few random spots until one isn't buried inside cover.
      for (let attempt = 0; attempt < 6; attempt++) {
        const x = (Math.random() - 0.5) * 2 * half;
        const z = (Math.random() - 0.5) * 2 * half;
        const blocked = currentMap.coverBlocks.some(
          cb => Math.abs(x - cb.x) < cb.w / 2 + 1.0 && Math.abs(z - cb.z) < cb.d / 2 + 1.0,
        );
        if (!blocked) {
          pickups.push({ id: pickupSeq++, kind: 'present', x, z });
          showBanner('🎁 HỘP QUÀ GIÁNG SINH XUẤT HIỆN!', 1400);
          return;
        }
      }
    }

    function applyMap(nextMapId: MapId) {
      currentMap = world.loadMap(nextMapId);
      if (state !== 'playing') {
        playerX = currentMap.playerSpawn[0];
        playerZ = currentMap.playerSpawn[1];
        initBotsForMode(gameModeRef.current);
      }
    }

    function reset() {
      currentMap = world.loadMap(settingsRef.current.mapId);
      world.syncPickups([], 0);
      world.clearActiveEffects();
      setKillFeed([]);
      setMissionCleared(false);
      setNewRecord(false);
      const mode = gameModeRef.current;
      const requestedWeapon = startWeaponRef.current;
      const weapon: WeaponId =
        WEAPONS[requestedWeapon].passcode && !minigunUnlockedRef.current
          ? 'rifle'
          : requestedWeapon;
      data = createInitialHudStats(mode, weapon);
      currentTarget = null;
      elapsed = 0;
      lastUi = 0;
      lastPublishAt = -1;
      lastRadarAt = -1;
      reloadStartedAt = 0;
      reloadUntil = 0;
      lastShot = -10;
      lastKillAt = -10;
      shotIndex = 0;
      inspectTimer = 0;
      swayX = 0;
      swayY = 0;
      playerX = currentMap.playerSpawn[0];
      playerZ = currentMap.playerSpawn[1];
      playerFootY = 0;
      verticalVel = 0;
      eyeHeight = STAND_EYE_HEIGHT;
      crouching = false;
      ads = false;
      yaw = 0;
      pitch = 0;
      const wSpec = WEAPONS[weapon];
      world.setActiveWeaponModel(weapon);
      world.syncAdsVisuals(false, weapon, true, settingsRef.current.cameraMode);
      world.updateWeaponAmmoBar(data.ammo, wSpec.magazine, wSpec.infiniteAmmo);
      syncGameplayCamera(0.016, true);
      initBotsForMode(mode);
      publish(true);
    }

    function finishMatch(cleared: boolean) {
      state = 'gameover';
      sound.setCombatState(false);
      setMissionCleared(cleared);
      setStatus('gameover');
      saveScore(data);
      mouseDown = false;
      ads = false;
      currentTarget = null;
      world.syncAdsVisuals(false, data.weapon, false, settingsRef.current.cameraMode);
      if (document.pointerLockElement) document.exitPointerLock();
      if (cleared) sound.playWaveClear();
      publish(true);
    }

    function enterPlayingDirect() {
      state = 'playing';
      sound.unlockAudioFromGesture();
      sound.setCombatState(true);
      world.syncAdsVisuals(ads, data.weapon, true, settingsRef.current.cameraMode);
      syncGameplayCamera(0.016, true);
      setStatus('playing');
      setNotice('');
      timer.reset();
    }

    function requestLockOrTouch() {
      sound.unlockAudioFromGesture();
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
      sound.unlockAudioFromGesture();
      if (state === 'gameover' || state === 'ready') {
        reset();
        sound.playWeaponSwitch();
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
      sound.setCombatState(false);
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
        sound.setCombatState(false);
        setStatus('paused');
        mouseDown = false;
        ads = false;
        world.syncAdsVisuals(false, data.weapon, true, settingsRef.current.cameraMode);
        keys.clear();
        touchBridgeRef.current.moveX = 0;
        touchBridgeRef.current.moveY = 0;
      }
    }

    function reload() {
      const spec = WEAPONS[data.weapon];
      if (state !== 'playing') return;
      if (spec.infiniteAmmo) {
        showBanner('⚡ SÁU NÒNG VÔ HẠN ĐẠN — KHÔNG CẦN NẠP', 1100);
        return;
      }
      if (data.reloading || data.ammo >= spec.magazine) return;
      inspectTimer = 0;
      data.reloading = true;
      reloadStartedAt = elapsed;
      reloadUntil = elapsed + spec.reloadSec;
      sound.playReloadStart();
      publish(true);
    }

    function handleBotKilled(bot: BotActor, weaponCode: string, isHs: boolean): void {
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

      const pan = computeStereoPan(bot.group.position.x, bot.group.position.z);
      sound.playKill(isHs, data.streak, bot.kind === 'heavy' || bot.kind === 'warden', pan);

      pushKillFeed(weaponCode, botSpec.label, isHs, earned);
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

    function findClosestBotHit(
      origin: THREE.Vector3,
      dir: THREE.Vector3,
      maxRange: number,
    ): THREE.Intersection | null {
      let bestHit: THREE.Intersection | null = null;
      const ox = origin.x;
      const oz = origin.z;
      const dx = dir.x;
      const dz = dir.z;
      const horizSq = dx * dx + dz * dz;

      for (let i = 0; i < bots.length; i++) {
        const b = bots[i];
        if (b.dead || !b.group.visible) continue;
        const bx = b.group.position.x - ox;
        const bz = b.group.position.z - oz;
        if (horizSq > 1e-6) {
          const tProj = (bx * dx + bz * dz) / horizSq;
          if (tProj < -1.0 || tProj * Math.sqrt(horizSq) > maxRange + 1.2) continue;
          const perpX = bx - dx * tProj;
          const perpZ = bz - dz * tProj;
          const maxRad = 1.18 * BOT_SPECS[b.kind].scale;
          if (perpX * perpX + perpZ * perpZ > maxRad * maxRad) continue;
        }
        const hits = raycaster.intersectObjects(b.hitboxMeshes, false);
        if (hits.length > 0) {
          const h = hits[0];
          if (!bestHit || h.distance < bestHit.distance) {
            bestHit = h;
          }
        }
      }
      return bestHit;
    }

    function shoot(now: number) {
      const spec = WEAPONS[data.weapon];
      const fireRateMult = activeMec.playerBuff?.fireRateMult ?? 1;
      if (state !== 'playing' || data.reloading || now - lastShot < spec.cooldownSec / fireRateMult) {
        return;
      }
      if (!spec.auto && !triggerReleased) return;
      if (!spec.infiniteAmmo && data.ammo <= 0) {
        reload();
        return;
      }

      inspectTimer = 0;
      triggerReleased = false;
      lastShot = now;
      if (!spec.infiniteAmmo) {
        data.ammo--;
        data.ammos[data.weapon] = data.ammo;
      }
      data.shots++;

      world.triggerWeaponAction(spec.id);

      const camMode = settingsRef.current.cameraMode;
      const isThirdPerson = camMode !== 'fps' && !(ads && spec.id === 'dmr');

      recoil = Math.min(
        1.35,
        recoil +
          (spec.id === 'shotgun' || spec.id === 'revolver'
            ? 1.15
            : spec.id === 'dmr'
              ? 0.95
              : spec.id === 'smg' || spec.id === 'minigun'
                ? 0.34
                : 0.72),
      );
      world.triggerMuzzleFlash(spec.tracerColor, ads);
      if (spec.id !== 'plasma') {
        world.spawnShellCasing(isThirdPerson, yaw);
      }
      world.updateWeaponAmmoBar(data.ammo, spec.magazine, spec.infiniteAmmo);
      sound.playShot(spec.id);

      const shotYaw = yaw;
      const shotPitch = pitch;
      const rays = computePelletDirections(shotYaw, shotPitch, spec, ads, shotIndex++);

      if (isThirdPerson) {
        world.getThirdPersonMuzzleWorldPos(_muzzleOrigin);
      } else if (ads && spec.id === 'dmr') {
        _muzzleOrigin.set(0.08, -0.14, -0.5);
        camera.localToWorld(_muzzleOrigin);
      } else {
        _muzzleOrigin.set(0, 0.02, -1.0);
        weaponRig.localToWorld(_muzzleOrigin);
      }

      // In Hero Front hipfire, bullets originate from the character's chest/eye line forward;
      // in FPS & Over-Shoulder TPS, bullets converge straight down the camera crosshair!
      if (camMode === 'tps_front' && !ads) {
        _shotOrigin.set(playerX, playerFootY + eyeHeight * 0.9, playerZ);
      } else {
        _shotOrigin.copy(camera.position);
      }

      pitch = THREE.MathUtils.clamp(pitch + spec.recoilKick * (ads ? 0.55 : 1), -1.32, 1.32);

      let landedAny = false;
      let landedHeadshot = false;
      let healedAny = false;
      let forcePublish = false;
      damageSlotDmg.fill(0);
      damageSlotHs.fill(0);

      for (let rIdx = 0; rIdx < rays.length; rIdx++) {
        const dirArr = rays[rIdx];
        _rayDir.set(dirArr[0], dirArr[1], dirArr[2]);
        raycaster.set(_shotOrigin, _rayDir);
        raycaster.far = spec.maxRange;

        const validBotHit = findClosestBotHit(_shotOrigin, _rayDir, spec.maxRange);
        const obstacleHit = raycaster.intersectObjects(world.obstacleMeshes, false)[0];
        const blocked = Boolean(
          validBotHit &&
            obstacleHit &&
            obstacleHit.distance < validBotHit.distance - 0.05,
        );

        let endPoint: THREE.Vector3;
        if (validBotHit && !blocked) {
          endPoint = validBotHit.point;
        } else if (obstacleHit) {
          endPoint = obstacleHit.point;
        } else {
          raycaster.ray.at(spec.maxRange, _rayEnd);
          endPoint = _rayEnd;
        }

        world.spawnTracer(_muzzleOrigin, endPoint, spec.tracerColor);

        if (validBotHit && !blocked) {
          const botIdx = validBotHit.object.userData.botIndex as number;
          const bot = bots[botIdx];
          const zone = (validBotHit.object.userData.hitbox as HitboxZone) || 'body';
          const dmg = Math.max(
            1,
            Math.round(
              computeDamage(spec.damage, zone) *
                (activeMec.playerBuff?.damageMult ?? 1) *
                (presentBuffTimer > 0 ? 1.3 : 1),
            ),
          );
          const isHs = zone === 'head';

          world.spawnImpact(
            validBotHit.point,
            isHs ? '#ffe46b' : spec.lifesteal > 0 ? '#ff4d79' : spec.tracerColor,
            isHs ? 9 : 5,
          );

          if (damageSlotDmg[botIdx] === 0) {
            damageSlotPoints[botIdx].copy(validBotHit.point);
          }
          damageSlotDmg[botIdx] += dmg;
          if (isHs) damageSlotHs[botIdx] = 1;

          const stealHp = computeLifesteal(spec, zone);
          if (stealHp > 0) {
            const prevHp = data.health;
            data.health = Math.min(100, data.health + stealHp);
            const gained = data.health - prevHp;
            if (gained > 0) {
              data.lifestealTotal += gained;
              forcePublish = true;
            }
            healedAny = true;
          }

          const wasDead = bot.dead;
          bot.health -= dmg;
          bot.hitFlash = 0.18;
          landedAny = true;
          if (isHs) landedHeadshot = true;

          if (!wasDead && bot.health <= 0) {
            forcePublish = true;
            handleBotKilled(bot, spec.code, isHs);
          }
          world.updateBotHealthBar(bot);
        } else if (obstacleHit) {
          if (obstacleHit.face) {
            _hitNormal
              .copy(obstacleHit.face.normal)
              .transformDirection(obstacleHit.object.matrixWorld);
            world.spawnImpact(obstacleHit.point, spec.tracerColor, 4, _hitNormal);
          } else {
            world.spawnImpact(obstacleHit.point, spec.tracerColor, 4);
          }
        }

        if (spec.splashRadius > 0 && (validBotHit || obstacleHit)) {
          world.spawnPlasmaBlast(endPoint, spec.splashRadius, spec.tracerColor);
          const directBotIdx =
            validBotHit && !blocked ? (validBotHit.object.userData.botIndex as number) : -1;
          for (let bIdx = 0; bIdx < bots.length; bIdx++) {
            if (bIdx === directBotIdx) continue;
            const b = bots[bIdx];
            if (b.dead || !b.group.visible) continue;
            const dSplash = Math.hypot(
              b.group.position.x - endPoint.x,
              b.group.position.z - endPoint.z,
            );
            if (dSplash <= spec.splashRadius) {
              const splashDmg = Math.max(
                6,
                Math.round(spec.splashDamage * (1 - (dSplash / spec.splashRadius) * 0.45)),
              );
              if (damageSlotDmg[bIdx] === 0) {
                damageSlotPoints[bIdx].set(b.group.position.x, 1.5, b.group.position.z);
              }
              damageSlotDmg[bIdx] += splashDmg;
              const wasDead = b.dead;
              b.health -= splashDmg;
              b.hitFlash = 0.18;
              landedAny = true;
              if (!wasDead && b.health <= 0) {
                forcePublish = true;
                handleBotKilled(b, spec.code, false);
              }
              world.updateBotHealthBar(b);
            }
          }
        }
      }

      if (settingsRef.current.showDamageNumbers) {
        for (let bIdx = 0; bIdx < 8; bIdx++) {
          if (damageSlotDmg[bIdx] > 0) {
            world.spawnDamagePopup(
              damageSlotPoints[bIdx],
              damageSlotDmg[bIdx],
              damageSlotHs[bIdx] === 1,
              spec.lifesteal > 0,
            );
          }
        }
      }

      if (landedAny) {
        data.hits++;
        if (landedHeadshot) data.headshots++;
        flashHit(landedHeadshot, healedAny);
        sound.playHit(landedHeadshot, spec.lifesteal > 0);
      }
      if (!spec.infiniteAmmo && data.ammo <= 0) {
        reload();
        return;
      }
      publish(forcePublish);
    }

    function applyLookDelta(dx: number, dy: number) {
      if (state !== 'playing') return;
      const sens = 0.0022 * settingsRef.current.sensitivity * (ads ? 0.58 : 1);
      yaw -= dx * sens;
      pitch = THREE.MathUtils.clamp(pitch - dy * sens, -1.25, 1.25);
      swayX = THREE.MathUtils.clamp(swayX - dx * 0.00028, -0.045, 0.045);
      swayY = THREE.MathUtils.clamp(swayY + dy * 0.00028, -0.035, 0.035);
    }

    function onLockChange() {
      if (document.pointerLockElement === renderer.domElement) {
        enterPlayingDirect();
      } else if (state === 'playing' && !settingsRef.current.touchControls) {
        state = 'paused';
        sound.setCombatState(false);
        setStatus('paused');
        mouseDown = false;
        ads = false;
        world.syncAdsVisuals(false, data.weapon, true, settingsRef.current.cameraMode);
        keys.clear();
      }
    }

    function onMouseMove(e: MouseEvent) {
      if (document.pointerLockElement !== renderer.domElement) return;
      applyLookDelta(e.movementX, e.movementY);
    }

    function onDown(e: MouseEvent) {
      sound.unlockAudioFromGesture();
      if (state !== 'playing' || passcodeOpenRef.current) return;
      if (e.button === 0) {
        mouseDown = true;
        triggerReleased = true;
        shoot(elapsed);
      } else if (e.button === 2) {
        inspectTimer = 0;
        ads = true;
        world.syncAdsVisuals(true, data.weapon, true, settingsRef.current.cameraMode);
        publish(true);
      }
    }

    function onUp(e: MouseEvent) {
      if (e.button === 0) {
        mouseDown = false;
        triggerReleased = true;
      } else if (e.button === 2) {
        ads = false;
        world.syncAdsVisuals(
          false,
          data.weapon,
          state === 'playing',
          settingsRef.current.cameraMode,
        );
        publish(true);
      }
    }

    function onWheel(e: WheelEvent) {
      if (state !== 'playing' || passcodeOpenRef.current) return;
      const cycle = minigunUnlockedRef.current ? WEAPON_ORDER : UNLOCKED_WEAPON_ORDER;
      const curIdx = Math.max(0, cycle.indexOf(data.weapon));
      const nextIdx = (curIdx + (e.deltaY > 0 ? 1 : -1) + cycle.length) % cycle.length;
      selectWeapon(cycle[nextIdx]);
    }

    function onContextMenu(e: MouseEvent) {
      e.preventDefault();
    }

    function onKeyDown(e: KeyboardEvent) {
      sound.unlockAudioFromGesture();
      if (passcodeOpenRef.current) return;
      if (e.code === 'KeyV' && !e.repeat) {
        const activeTag = document.activeElement?.tagName;
        if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
          handleCycleCameraMode();
          return;
        }
      }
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
      else if (e.code === 'KeyF') triggerInspect();
      else if (e.code === 'Space') jump();
      else if (e.code === 'KeyC') {
        crouching = !crouching;
        publish(true);
      } else if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
        crouching = true;
        publish(true);
      } else if (e.code === 'Digit1') selectWeapon('rifle');
      else if (e.code === 'Digit2') selectWeapon('smg');
      else if (e.code === 'Digit3') selectWeapon('shotgun');
      else if (e.code === 'Digit4') selectWeapon('dmr');
      else if (e.code === 'Digit5') selectWeapon('revolver');
      else if (e.code === 'Digit6') selectWeapon('plasma');
      else if (e.code === 'Digit7') selectWeapon('minigun');
      else if (e.code === 'Escape' && settingsRef.current.touchControls) pauseGame();
    }

    function onKeyUp(e: KeyboardEvent) {
      keys.delete(e.code);
      if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
        crouching = false;
        publish(true);
      }
    }

    function onBlur() {
      keys.clear();
      mouseDown = false;
      ads = false;
      world.syncAdsVisuals(
        false,
        data.weapon,
        state === 'playing',
        settingsRef.current.cameraMode,
      );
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

    // Ensure the canvas matches the mount once layout has settled (guards the
    // initial 0/1-size fallback used during WebGL context creation).
    requestAnimationFrame(() => world.resize());

    gameRef.current = {
      start,
      pause: pauseGame,
      returnToLobby,
      reload,
      heal,
      jump,
      inspect: triggerInspect,
      cycleCamera: handleCycleCameraMode,
      syncCameraMode: mode => {
        world.syncAdsVisuals(ads, data.weapon, state === 'playing', mode);
        if (state === 'playing' || state === 'paused') {
          syncGameplayCamera(0.016, false);
        }
      },
      toggleCrouch: () => {
        crouching = !crouching;
        publish(true);
      },
      toggleAds: () => {
        ads = !ads;
        if (ads) inspectTimer = 0;
        world.syncAdsVisuals(
          ads,
          data.weapon,
          state === 'playing',
          settingsRef.current.cameraMode,
        );
        publish(true);
      },
      setFire: down => {
        mouseDown = down;
        triggerReleased = true;
        if (down) shoot(elapsed);
      },
      look: applyLookDelta,
      selectWeapon,
      forceEquipMinigun,
      fullscreen: fullscreenToggle,
      applyQuality: q => world.applyQuality(q),
      applyMap,
      applyAgentSkin: skinId => world.applyAgentSkin(skinId),
      applyEnemyHighlight: enabled => world.setEnemyHighlight(enabled),
      setChristmasEvent: enabled => world.setChristmasEvent(enabled),
    };

    function animate(timestamp?: number) {
      if (disposed || renderFailed) return;
      frame = requestAnimationFrame(animate);
      try {
        runAnimateFrame(timestamp);
      } catch (err) {
        // A throw inside the render loop would black-screen without ever
        // triggering the init notice. Report the real cause once, then stop.
        renderFailed = true;
        const msg =
          err instanceof Error ? err.message : String(err ?? 'unknown error');
        const stack = err instanceof Error ? err.stack : null;
        console.error('[AimForge] render frame failed:', err);
        try {
          fetch('/api/crash-log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: 'RENDER: ' + msg, stack }),
          }).catch(() => {});
        } catch {
          /* ignore */
        }
      }
    }

    function runAnimateFrame(timestamp?: number) {
      timer.update(timestamp);
      const rawDt = timer.getDelta();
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

          // Snapshot the current map's distinct mechanic and apply its effects.
          activeMec = world.getMechanicState(playerX, playerZ);

          // SFX transitions for bell blessing & blizzard
          if (activeMec.bellRinging && !mecPrevBell) sound.playBell();
          if (activeMec.blizzardActive && !mecPrevBlizzard) sound.playBlizzard();
          mecPrevBell = activeMec.bellRinging;
          mecPrevBlizzard = activeMec.blizzardActive;

          // Recon glow: force-highlight all enemies during the sweep, then restore.
          if (activeMec.reconHighlight && !mecReconOn) {
            world.setEnemyHighlight(true);
            mecReconOn = true;
          } else if (!activeMec.reconHighlight && mecReconOn) {
            world.setEnemyHighlight(settingsRef.current.enemyHighlight);
            mecReconOn = false;
          }

          // Christmas gift powerup drops
          if (world.consumePresentSpawn()) {
            spawnPresentPickup();
          }

          // Hazard damage (lava eruption / lava moat) while standing in a hazard zone
          if (activeMec.hazardDamagePerSec > 0 && state === 'playing') {
            const before = data.health;
            data.health = Math.max(0, data.health - activeMec.hazardDamagePerSec * dt);
            if (data.health < before && data.health <= 0) {
              finishMatch(false);
            } else if (data.health < before) {
              flashHurt(0);
            }
          }

          // Christmas gift damage buff expiry
          if (presentBuffTimer > 0) presentBuffTimer -= dt;

          // Sanctuary heal (bell blessing): slowly recover health in the temple zone
          if (activeMec.sanctuary && data.health < 100) {
            const beforeHeal = data.health;
            data.health = Math.min(100, data.health + 6 * dt);
            if (data.health > beforeHeal) publish(true);
          }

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

        const activeSpec = WEAPONS[data.weapon];
        if (data.reloading && elapsed >= reloadUntil) {
          data.ammo = activeSpec.magazine;
          data.ammos[data.weapon] = activeSpec.magazine;
          data.reloading = false;
          world.updateWeaponAmmoBar(data.ammo, activeSpec.magazine, activeSpec.infiniteAmmo);
          sound.playReloadDone();
          publish(true);
        }

        if (mouseDown && activeSpec.auto) {
          shoot(elapsed);
        }

        const targetEye = crouching ? CROUCH_EYE_HEIGHT : STAND_EYE_HEIGHT;
        eyeHeight = THREE.MathUtils.lerp(eyeHeight, targetEye, Math.min(1, dt * 12));

        if (playerFootY > 0 || verticalVel !== 0) {
          playerFootY += verticalVel * dt;
          verticalVel -= GRAVITY * activeMec.gravityMult * dt;
          if (playerFootY <= 0) {
            playerFootY = 0;
            verticalVel = 0;
          }
        }

        const targetFov = settingsRef.current.fov * (ads ? activeSpec.adsZoom : 1);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 15));
          camera.updateProjectionMatrix();
        }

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
        const baseSpeed =
          (crouching
            ? 3.1
            : ads
              ? 5.4 * activeSpec.adsMoveMult
              : sprinting
                ? 8.1
                : 5.4) * activeMec.slowFactor;

        const cosYaw = Math.cos(yaw);
        const sinYaw = Math.sin(yaw);
        const dx = (normStrafe * cosYaw - normFwd * sinYaw) * baseSpeed * dt;
        const dz = (-normFwd * cosYaw - normStrafe * sinYaw) * baseSpeed * dt;

        let movedDist = 0;
        if (
          !collides(
            playerX + dx,
            playerZ,
            0.45,
            currentMap.coverBlocks,
            currentMap.halfSize,
          )
        ) {
          playerX += dx;
          movedDist += Math.abs(dx);
        }
        if (
          !collides(
            playerX,
            playerZ + dz,
            0.45,
            currentMap.coverBlocks,
            currentMap.halfSize,
          )
        ) {
          playerZ += dz;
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

        recoil = Math.max(0, recoil - dt * 7.2);
        swayX = THREE.MathUtils.lerp(swayX, 0, Math.min(1, dt * 10));
        swayY = THREE.MathUtils.lerp(swayY, 0, Math.min(1, dt * 10));
        if (inspectTimer > 0) {
          inspectTimer = Math.max(0, inspectTimer - dt);
        }
        const inspectWave = inspectTimer > 0 ? Math.sin((inspectTimer / 1.65) * Math.PI) : 0;

        const camMode = settingsRef.current.cameraMode;
        world.syncAdsVisuals(ads, data.weapon, true, camMode);
        world.updatePlayerAvatar({
          x: playerX,
          footY: playerFootY,
          z: playerZ,
          yaw,
          pitch,
          moveForward: normFwd,
          moveStrafe: normStrafe,
          sprinting,
          crouching,
          airborne: playerFootY > 0.06,
          ads,
          reloading: data.reloading,
          recoil,
          inspectWave,
          cameraMode: camMode,
          inLobbyShowcase: false,
          elapsedSec: elapsed,
          dt,
        });
        syncGameplayCamera(dt, false);

        if (camMode === 'fps') {
          const targetRigX = (ads ? 0.0 : 0.36 - inspectWave * 0.17) + (ads ? 0 : swayX);
          const targetRigY =
            (ads ? -0.242 : -0.38 + inspectWave * 0.085) -
            recoil * (ads ? 0.014 : 0.052) +
            (ads ? 0 : swayY) +
            (mag > 0.1 && playerFootY <= 0.02
              ? Math.sin(elapsed * (sprinting ? 13 : 9.5)) * (ads ? 0.0025 : 0.011)
              : 0) -
            (data.reloading ? 0.16 : 0);
          const targetRigZ =
            (ads ? -0.47 : -0.76 + inspectWave * 0.07) + recoil * (ads ? 0.045 : 0.095);

          weaponRig.position.x = THREE.MathUtils.lerp(weaponRig.position.x, targetRigX, dt * 16);
          weaponRig.position.y = THREE.MathUtils.lerp(weaponRig.position.y, targetRigY, dt * 17);
          weaponRig.position.z = THREE.MathUtils.lerp(weaponRig.position.z, targetRigZ, dt * 17);
          weaponRig.rotation.y = THREE.MathUtils.lerp(
            weaponRig.rotation.y,
            ads ? 0 : -0.05 + inspectWave * 0.62,
            dt * 12,
          );
          weaponRig.rotation.z = THREE.MathUtils.lerp(
            weaponRig.rotation.z,
            data.reloading
              ? -0.44
              : inspectWave > 0.01
                ? inspectWave * 0.42
                : normStrafe * (ads ? -0.008 : -0.032) - (ads ? 0 : 0.02),
            dt * 9,
          );
          weaponRig.rotation.x = THREE.MathUtils.lerp(
            weaponRig.rotation.x,
            data.reloading
              ? -0.26
              : ads
                ? recoil * 0.01
                : -0.02 + recoil * 0.075 + inspectWave * 0.16,
            dt * 9,
          );
        }

        // Supply Pickup collection
        for (let i = pickups.length - 1; i >= 0; i--) {
          const p = pickups[i];
          if (Math.hypot(playerX - p.x, playerZ - p.z) <= 1.7) {
            pickups.splice(i, 1);
            if (p.kind === 'medkit') {
              if (data.medkits < 5) data.medkits++;
              else data.health = Math.min(100, data.health + 25);
            } else if (p.kind === 'present') {
              // Christmas gift: big heal + temporary damage buff
              data.health = Math.min(100, data.health + 40);
              presentBuffTimer = 8;
            } else {
              data.ammos = createFullAmmoMap();
              data.ammo = data.ammos[data.weapon];
              data.reloading = false;
              const curSpec = WEAPONS[data.weapon];
              world.updateWeaponAmmoBar(data.ammo, curSpec.magazine, curSpec.infiniteAmmo);
              data.health = Math.min(100, data.health + 15);
            }
            data.points += p.kind === 'present' ? 75 : 50;
            sound.playPickup(p.kind);
            showBanner(
              p.kind === 'medkit'
                ? '✚ TIẾP TẾ BỘ CỨU THƯƠNG (+50 PTS)'
                : p.kind === 'present'
                  ? '🎁 HỘP QUÀ GIÁNG SINH · +40 HP & BỘI SÁT THƯƠNG (+75 PTS)'
                  : '⚡ ĐẦY ĐẠN TOÀN BỘ 7 VŨ KHÍ & +15 HP',
              1700,
            );
            publish(true);
          }
        }
        world.syncPickups(pickups, elapsed);

        // Wave progression check
        if (data.mode === 'waves') {
          let aliveCount = 0;
          for (let i = 0; i < bots.length; i++) {
            if (!bots[i].dead && bots[i].group.visible) aliveCount++;
          }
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
              publish(true);
            } else if (elapsed >= nextWaveAt) {
              nextWaveAt = 0;
              data.wave++;
              const nextRoster = buildWaveRoster(data.wave, 1);
              const active = nextRoster.slice(0, 6);
              waveQueue = nextRoster.slice(6);
              data.remaining = nextRoster.length;
              const respawns = currentMap.respawnSpots;
              for (let idx = 0; idx < bots.length; idx++) {
                const b = bots[idx];
                if (idx < active.length) {
                  const spot = respawns[(idx + data.wave) % respawns.length];
                  world.configureBotKind(b, active[idx], weaponSeedSeq++);
                  b.group.position.set(spot[0], 0, spot[1]);
                  b.health = b.maxHealth;
                  b.dead = false;
                  b.group.visible = true;
                  b.group.rotation.z = 0;
                  b.cooldown = 1.4 + Math.random();
                } else {
                  b.dead = true;
                  b.group.visible = false;
                }
              }
              showBanner(
                `ĐỢT ${String(data.wave).padStart(2, '0')} XUẤT KÍCH · ${nextRoster.length} MỤC TIÊU`,
              );
              publish(true);
            }
          }
        }

        const diff = DIFFICULTY_TUNING[difficultyRef.current];
        const respawns = currentMap.respawnSpots;

        for (let i = 0; i < bots.length; i++) {
          if (state !== 'playing') break;
          const bot = bots[i];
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
                  continue;
                }
                nextKind = waveQueue.shift()!;
              } else {
                nextKind = pickEndlessBotKind(spawnCounter++);
              }
              const spot = respawns[(i + spawnCounter) % respawns.length];
              world.configureBotKind(bot, nextKind, weaponSeedSeq++);
              bot.group.position.set(spot[0], 0, spot[1]);
              bot.health = bot.maxHealth;
              bot.dead = false;
              bot.group.visible = true;
              bot.group.rotation.z = 0;
              bot.cooldown = data.mode === 'timeattack' ? 1.15 : 1.6;
            }
            continue;
          }

          const botSpec = BOT_SPECS[bot.kind];
          const wepTune = BOT_WEAPON_TUNING[bot.loadout];

          if (bot.hitFlash > 0) {
            bot.hitFlash = Math.max(0, bot.hitFlash - dt);
          }
          world.setBotHitFlashVisual(bot, bot.hitFlash > 0);

          direction.set(playerX - bot.group.position.x, 0, playerZ - bot.group.position.z);
          const dist = direction.length();
          bot.group.rotation.y = Math.atan2(direction.x, direction.z);

          const isMoving = dist > botSpec.stopDistance;
          const limbAmp = isMoving ? (botSpec.isMelee ? 0.56 : 0.36) : 0.06;
          const limbFreq = botSpec.isMelee ? 10.5 : 7.8;
          for (let lIdx = 0; lIdx < bot.limbs.length; lIdx++) {
            bot.limbs[lIdx].rotation.x =
              Math.sin(elapsed * limbFreq + bot.phase + (lIdx % 2 ? Math.PI : 0)) * limbAmp;
          }

          // Ronin Katana Melee Stance & Diagonal Slash Animation!
          if (bot.slashAnim > 0) {
            bot.slashAnim = Math.max(0, bot.slashAnim - dt * 4.2);
            const swing = 1 - bot.slashAnim;
            bot.rightArmPivot.rotation.set(
              -2.15 + swing * 1.85,
              -0.35 + swing * 0.8,
              -0.55 + swing * 1.15,
            );
            bot.torsoGroup.rotation.y = (0.45 - swing * 0.9) * (bot.index % 2 === 0 ? 1 : -1);
          } else if (botSpec.isMelee) {
            bot.rightArmPivot.rotation.set(-0.55, 0.18, -0.34);
            bot.torsoGroup.rotation.y = 0;
          }

          if (isMoving) {
            const [vx, vz] = steerTowardTarget(
              bot.group.position.x,
              bot.group.position.z,
              playerX,
              playerZ,
              0.6,
              i % 2 === 0 ? 1 : -1,
              currentMap.coverBlocks,
              currentMap.halfSize,
            );
            // Ronin weaves evasively while sprinting in with Katana!
            const weave = botSpec.isMelee ? Math.sin(elapsed * 5.6 + bot.phase) * 0.32 : 0;
            const perpX = -vz * weave;
            const perpZ = vx * weave;
            const step = bot.speed * diff.speedMult * dt;
            const nx = bot.group.position.x + (vx + perpX) * step;
            const nz = bot.group.position.z + (vz + perpZ) * step;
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
          } else if (!botSpec.isMelee) {
            const strafeSpeed = bot.kind === 'phantom' ? 1.15 : 0.52;
            const strafeX =
              bot.group.position.x + Math.cos(elapsed * 1.7 + bot.phase) * dt * strafeSpeed;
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
          const effectiveRange = botSpec.isMelee
            ? botSpec.fireRange
            : botSpec.fireRange * wepTune.rangeMult * activeMec.botEngageMult;

          if (dist <= effectiveRange && bot.cooldown <= 0) {
            bot.cooldown =
              (botSpec.cooldownBase + Math.random() * botSpec.cooldownJitter) *
              wepTune.cooldownMult *
              diff.cooldownMult;

            _botFrom.set(
              bot.group.position.x,
              bot.group.position.y + 1.48 * botSpec.scale,
              bot.group.position.z,
            );
            // Bots always target center body (never head — strictly NON-CRITICAL!)
            _botTarget.set(playerX, playerFootY + eyeHeight - 0.28, playerZ);
            _botTo.subVectors(_botTarget, _botFrom);
            const distance = _botTo.length();
            _botTo.multiplyScalar(1 / Math.max(1e-4, distance));
            raycaster.set(_botFrom, _botTo);
            raycaster.far = distance;
            const obsHits = raycaster.intersectObjects(world.obstacleMeshes, false);
            const blocked = obsHits.length > 0 && obsHits[0].distance < distance - 0.25;

            if (!blocked) {
              const pan = computeStereoPan(bot.group.position.x, bot.group.position.z);
              sound.playEnemyAttack(bot.loadout, pan);

              if (bot.loadout === 'katana') {
                world.triggerBotSlash(bot);
              } else {
                const pCount = wepTune.pellets;
                for (let pIdx = 0; pIdx < pCount; pIdx++) {
                  const spreadAmt = pCount > 1 ? 0.45 : 0.1;
                  _botSpreadTarget.set(
                    _botTarget.x + (Math.random() - 0.5) * spreadAmt,
                    _botTarget.y + (Math.random() - 0.5) * (spreadAmt * 0.6),
                    _botTarget.z + (Math.random() - 0.5) * spreadAmt,
                  );
                  world.spawnTracer(_botFrom, _botSpreadTarget, wepTune.tracerColor);
                }
                if (bot.loadout === 'plasma') {
                  world.spawnImpact(_botTarget, wepTune.tracerColor, 6);
                }
              }

              // Strictly NON-CRITICAL bot attack damage (isCritical === false, capped <= 18)
              const { damage: dmg } = computeBotAttackDamage(
                bot.kind,
                bot.loadout,
                difficultyRef.current,
              );
              data.health = Math.max(0, data.health - dmg);

              const worldBearing = Math.atan2(
                bot.group.position.x - playerX,
                -(bot.group.position.z - playerZ),
              );
              const relDeg = ((worldBearing + yaw) * 180) / Math.PI;
              flashHurt(relDeg);
              sound.playHurt(pan);
              publish(true);
            }
            if (data.health <= 0) {
              finishMatch(false);
            }
          }
        }

        // Throttled 30 Hz Zero-Allocation Tactical Radar Redraw
        if (
          settingsRef.current.showMinimap &&
          radarCanvasRef.current &&
          elapsed - lastRadarAt >= 0.033
        ) {
          lastRadarAt = elapsed;
          radarBotBuffer.length = 0;
          for (let i = 0; i < bots.length; i++) {
            const b = bots[i];
            if (!b.dead && b.group.visible) {
              radarBotBuffer.push({ x: b.group.position.x, z: b.group.position.z, kind: b.kind });
            }
          }
          renderRadar(
            radarCanvasRef.current,
            playerX,
            playerZ,
            yaw,
            radarBotBuffer,
            pickups,
            currentMap.accentColor,
            elapsed,
            currentMap.coverBlocks,
            currentMap.halfSize,
          );
        }

        if (elapsed - lastUi > 0.1) {
          lastUi = elapsed;
          const targetRayOrigin =
            settingsRef.current.cameraMode === 'tps_front' && !ads
              ? _shotOrigin.set(playerX, playerFootY + eyeHeight * 0.9, playerZ)
              : camera.position;
          if (settingsRef.current.cameraMode === 'tps_front' && !ads) {
            const cosP = Math.cos(pitch);
            _rayDir.set(-Math.sin(yaw) * cosP, Math.sin(pitch), -Math.cos(yaw) * cosP);
            raycaster.set(targetRayOrigin, _rayDir);
          } else {
            raycaster.setFromCamera(centerNdc, camera);
          }
          raycaster.far = 75;
          const firstBotHit = findClosestBotHit(targetRayOrigin, raycaster.ray.direction, 75);
          let targetedBotIndex = -1;
          if (firstBotHit) {
            const obs = raycaster.intersectObjects(world.obstacleMeshes, false)[0];
            if (!obs || obs.distance > firstBotHit.distance - 0.05) {
              const idx = firstBotHit.object.userData.botIndex as number;
              const b = bots[idx];
              const bSpec = BOT_SPECS[b.kind];
              const bWep = BOT_WEAPON_TUNING[b.loadout].code;
              targetedBotIndex = idx;
              currentTarget = {
                label: `${bSpec.label} · ${bWep}`,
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
          for (let idx = 0; idx < bots.length; idx++) {
            const b = bots[idx];
            if (!b.dead && b.group.visible) {
              world.updateBotHealthBar(b, idx === targetedBotIndex);
            }
          }
          publish(true);
        }
      } else if (state === 'ready') {
        // Lobby 3D Hero Character Showcase: admire your 3D Agent from any of the 5 perspectives!
        weaponRig.visible = false;
        const heroX = currentMap.playerSpawn[0];
        const heroZ = currentMap.playerSpawn[1];
        const outwardAngle = Math.atan2(-heroX, -heroZ);
        // Hero faces outward so camera looking from edge toward Hero also frames the 3D Arena behind!
        const heroYaw = outwardAngle + Math.PI + Math.sin(nowSec * 0.45) * 0.14;

        world.updatePlayerAvatar({
          x: heroX,
          footY: 0,
          z: heroZ,
          yaw: heroYaw,
          pitch: 0.04,
          moveForward: 0,
          moveStrafe: 0,
          sprinting: false,
          crouching: false,
          airborne: false,
          ads: false,
          reloading: false,
          recoil: 0,
          inspectWave: 0.12 + Math.sin(nowSec * 1.4) * 0.08,
          cameraMode: settingsRef.current.cameraMode,
          inLobbyShowcase: true,
          elapsedSec: nowSec,
          dt,
        });

        const lobbyCam = settingsRef.current.cameraMode;
        const fwdX = -Math.sin(heroYaw);
        const fwdZ = -Math.cos(heroYaw);
        const rightX = Math.cos(heroYaw);
        const rightZ = -Math.sin(heroYaw);

        let camX = heroX + fwdX * 2.85 + rightX * 0.25;
        let camY = 1.52;
        let camZ = heroZ + fwdZ * 2.85 + rightZ * 0.25;

        if (lobbyCam === 'tps_right') {
          camX = heroX - fwdX * 2.4 + rightX * 0.85;
          camY = 1.68;
          camZ = heroZ - fwdZ * 2.4 + rightZ * 0.85;
        } else if (lobbyCam === 'tps_left') {
          camX = heroX - fwdX * 2.4 - rightX * 0.85;
          camY = 1.68;
          camZ = heroZ - fwdZ * 2.4 - rightZ * 0.85;
        } else if (lobbyCam === 'tps_panoramic') {
          const spin = nowSec * 0.35;
          camX = heroX + Math.sin(spin) * 3.8;
          camY = 2.15;
          camZ = heroZ + Math.cos(spin) * 3.8;
        } else if (lobbyCam === 'fps') {
          camX = heroX + fwdX * 1.75 + rightX * 0.45;
          camY = 1.62;
          camZ = heroZ + fwdZ * 1.75 + rightZ * 0.45;
        }

        const bound = currentMap.halfSize - 0.8;
        camera.position.set(
          THREE.MathUtils.clamp(camX, -bound, bound),
          camY,
          THREE.MathUtils.clamp(camZ, -bound, bound),
        );
        camera.lookAt(heroX, 1.32, heroZ);
      }

      world.renderFrame();
    }

    animate();

    return () => {
      disposed = true;
      if (frame != null) cancelAnimationFrame(frame);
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
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
      if (document.pointerLockElement === renderer.domElement) document.exitPointerLock();
      timer.disconnect();
      timer.dispose();
      world.dispose();
      sound.dispose();
      if (hitTimer.current) clearTimeout(hitTimer.current);
      if (lifestealTimer.current) clearTimeout(lifestealTimer.current);
      if (hurtTimer.current) clearTimeout(hurtTimer.current);
      if (bannerTimer.current) clearTimeout(bannerTimer.current);
    };
  }, [
    flashHit,
    flashHurt,
    handleCycleCameraMode,
    openPasscodeModal,
    pushKillFeed,
    saveScore,
    showBanner,
  ]);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      void navigator.serviceWorker
        .register(new URL('./sw.js', document.baseURI).href)
        .then(reg => reg.update())
        .catch(() => {});
    }
  }, []);

  function stepMap(delta: number) {
    if (status === 'playing' || status === 'paused') return;
    soundRef.current?.playUiClick();
    const idx = MAP_ORDER.indexOf(settings.mapId);
    const nextIdx = (idx + delta + MAP_ORDER.length) % MAP_ORDER.length;
    updateSettings({ ...settings, mapId: MAP_ORDER[nextIdx] });
  }

  function handleSelectArsenalWeapon(id: WeaponId) {
    soundRef.current?.unlockAudioFromGesture();
    if (WEAPONS[id].passcode && !minigunUnlockedRef.current) {
      openPasscodeModal(false);
      return;
    }
    startWeaponRef.current = id;
    setStartWeapon(id);
    gameRef.current?.selectWeapon(id);
    soundRef.current?.playShot(id);
  }

  function handleSubmitPasscode(e: React.FormEvent) {
    e.preventDefault();
    if (verifyWeaponPasscode('minigun', passcodeInput)) {
      minigunUnlockedRef.current = true;
      setMinigunUnlocked(true);
      startWeaponRef.current = 'minigun';
      setStartWeapon('minigun');
      const shouldResume = resumeAfterUnlockRef.current;
      closePasscodeModal();
      soundRef.current?.playUnlock();
      showBanner('🔓 ĐÃ MỞ KHÓA SÁU NÒNG VULCAN-X6 · HÚT MÁU & VÔ HẠN ĐẠN!', 2800);
      gameRef.current?.forceEquipMinigun(shouldResume);
    } else {
      soundRef.current?.playLockedError();
      setPasscodeError('Mật khẩu không chính xác! Vui lòng nhập đúng mật khẩu bảo mật.');
    }
  }

  const activeMap = ARENA_MAPS[settings.mapId] ?? ARENA_MAPS.sector07;
  const activeCamSpec = CAMERA_PERSPECTIVES[settings.cameraMode];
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
              <i>7.0</i>
            </div>
            <div className="brand-sub">5 GÓC NHÌN 3D · RONIN KIẾM · 6 SÚNG BOT</div>
          </div>
        </div>

        <div className="top-center">
          <button
            type="button"
            className="theme-pill-btn"
            disabled={status === 'playing' || status === 'paused'}
            onClick={() => {
              soundRef.current?.playUiClick();
              setMapsOpen(true);
            }}
            title="Mở danh sách 11 Bản đồ chiến đấu"
          >
            <MapIcon size={13} /> #{String(activeMap.index).padStart(2, '0')} · {activeMap.name}
          </button>
          <span className="top-divider" />
          <button
            type="button"
            className="theme-pill-btn armory-pill-btn"
            disabled={status === 'playing'}
            onClick={() => {
              soundRef.current?.playUiClick();
              setArmoryOpen(true);
            }}
            title="Mở Kho Súng 7 Vũ Khí & Nhân Vật 3D"
          >
            <Crosshair size={13} /> KHO SÚNG (7) · {inspectedWeapon.code}
          </button>
          <span className="top-divider" />
          <button
            type="button"
            className="theme-pill-btn cam-pill-btn"
            onClick={handleCycleCameraMode}
            title="Đổi góc nhìn nhân vật 3D (Phím tắt [V])"
          >
            <Camera size={13} /> [V] {activeCamSpec.shortLabel}
          </button>
        </div>

        <div className="top-actions">
          <button
            title={settings.bgmEnabled ? 'Tắt nhạc nền điện tử' : 'Bật nhạc nền điện tử'}
            className={settings.bgmEnabled && !settings.muted ? 'active-icon-btn' : ''}
            onClick={() => {
              soundRef.current?.unlockAudioFromGesture();
              updateSettings({ ...settings, bgmEnabled: !settings.bgmEnabled });
            }}
          >
            <Music size={16} />
          </button>
          <button
            title={settings.muted || settings.volume <= 0.02 ? 'Bật âm thanh' : 'Tắt âm thanh'}
            onClick={() => {
              soundRef.current?.unlockAudioFromGesture();
              const isSilent = settings.muted || settings.volume <= 0.02;
              updateSettings({
                ...settings,
                muted: !isSilent,
                volume: isSilent && settings.volume <= 0.02 ? 0.85 : settings.volume,
              });
            }}
          >
            {settings.muted || settings.volume <= 0.02 ? (
              <VolumeX size={17} />
            ) : (
              <Volume2 size={17} />
            )}
          </button>
          <button title="Góc nhìn, Đồ hoạ & Điều khiển" onClick={() => setSettingsOpen(true)}>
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
            minigunUnlocked={minigunUnlocked}
            hitState={hitState}
            lifestealActive={lifestealActive}
            hurtAngleDeg={hurtAngleDeg}
            banner={banner}
            killFeed={killFeed}
            radarCanvasRef={radarCanvasRef}
            onSelectWeapon={w => gameRef.current?.selectWeapon(w)}
            onCycleCamera={handleCycleCameraMode}
          />
          {settings.touchControls && (
            <TouchControls
              bridgeRef={touchBridgeRef}
              ads={stats.ads}
              crouching={stats.crouching}
              cameraShortLabel={activeCamSpec.badge}
              onLook={(dx, dy) => gameRef.current?.look(dx, dy)}
              onFireChange={down => gameRef.current?.setFire(down)}
              onToggleAds={() => gameRef.current?.toggleAds()}
              onReload={() => gameRef.current?.reload()}
              onJump={() => gameRef.current?.jump()}
              onToggleCrouch={() => gameRef.current?.toggleCrouch()}
              onHeal={() => gameRef.current?.heal()}
              onCycleCamera={handleCycleCameraMode}
              onPause={() => gameRef.current?.pause()}
            />
          )}
        </>
      )}

      {/* Command Deck Overlay (Lobby / Pause / Post-Match Debrief) */}
      {status !== 'playing' && (
        <div className="command-overlay">
          <div className="command-grid">
            {/* Left Column: Mission Control, Map & Camera Perspective Selector & Launch */}
            <div className="mission-deck">
              <div className="eyebrow">
                <span className="eyebrow-line" />
                {status === 'gameover'
                  ? missionCleared
                    ? 'HOÀN THÀNH CHIẾN DỊCH'
                    : 'BÁO CÁO SAU TRẬN ĐẤU'
                  : status === 'paused'
                    ? 'TẠM DỪNG MÔ PHỎNG'
                    : '5 GÓC NHÌN NHÂN VẬT 3D · BOT KIẾM RONIN · 6 SÚNG BOT'}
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
                    {activeMap.isNew && <em>PBR</em>}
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

              {/* 5-Perspective 3D Character Camera Switcher Strip */}
              <div className="lobby-cam-bar">
                <span className="lcb-label">
                  <Camera size={12} /> GÓC NHÌN [V]
                </span>
                <div className="lcb-pills">
                  {CAMERA_PERSPECTIVE_ORDER.map(camId => {
                    const c = CAMERA_PERSPECTIVES[camId];
                    return (
                      <button
                        key={camId}
                        type="button"
                        className={settings.cameraMode === camId ? 'active' : ''}
                        onClick={() => handleSelectCameraMode(camId)}
                        title={c.description}
                      >
                        {c.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3 Offline Game Modes */}
              <div className="mode-cards-grid">
                {(
                  [
                    {
                      id: 'waves',
                      title: 'CHIẾN DỊCH WAVE',
                      sub: '6 chủng địch 3D · Ronin Kiếm & Titan',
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
                      sub: 'Không giới hạn thời gian · Thử 5 góc nhìn',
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
                      soundRef.current?.playUiClick();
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
                      soundRef.current?.playUiClick();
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
                  className="square-btn wide armory-launch-btn"
                  onClick={() => {
                    soundRef.current?.playUiClick();
                    setArmoryOpen(true);
                  }}
                  title="Mở Kho Súng 7 Vũ Khí, 4 Bộ Giáp & 5 Góc Nhìn 3D"
                >
                  <Crosshair size={16} /> NHÂN VẬT &amp; SÚNG
                </button>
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
                  title="Cài đặt Góc nhìn, Đồ hoạ, Âm thanh & Tâm ngắm"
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
                  <i /> 5 GÓC NHÌN [V] · ĐỊCH KHÔNG BẮN CHÍ MẠNG · 60+ FPS
                </span>
                <button type="button" className="text-link-btn" onClick={() => setScoresOpen(true)}>
                  <Trophy size={14} /> HỒ SƠ &amp; KỶ LỤC ({savedScores.length}) ↗
                </button>
              </div>

              {notice && <div className="notice">{notice}</div>}
              {webglError && (
                <div className="notice">
                  Không thể khởi tạo WebGL. Hãy bật tăng tốc phần cứng trên trình duyệt của bạn.
                  {initError && (
                    <>
                      <br />
                      <span style={{ opacity: 0.8 }}>Lỗi chi tiết: {initError}</span>
                      {initErrorStack && (
                        <pre
                          style={{
                            whiteSpace: 'pre-wrap',
                            wordBreak: 'break-word',
                            fontSize: 11,
                            marginTop: 6,
                            opacity: 0.7,
                          }}
                        >
                          {initErrorStack}
                        </pre>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Right Column: Post-Match Debrief OR Interactive 7-Weapon Arsenal & Bot Intel */}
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
                    <span>KHO VŨ KHÍ 7 KHẨU (PHÍM 1–7)</span>
                    <button
                      type="button"
                      className="armory-inline-btn"
                      onClick={() => {
                        soundRef.current?.playUiClick();
                        setArmoryOpen(true);
                      }}
                    >
                      ĐỔI GIÁP &amp; GÓC NHÌN 3D ↗
                    </button>
                  </div>

                  <div className="arsenal-tabs seven-grid">
                    {WEAPON_ORDER.map(id => {
                      const w = WEAPONS[id];
                      const locked = Boolean(w.passcode && !minigunUnlocked);
                      return (
                        <button
                          key={id}
                          type="button"
                          className={`${startWeapon === id ? 'active' : ''} ${
                            w.infiniteAmmo ? 'vip-tab' : ''
                          }`}
                          style={{ '--tab-accent': w.accentHex } as React.CSSProperties}
                          onClick={() => handleSelectArsenalWeapon(id)}
                        >
                          <small>[{w.slot}]</small>
                          {locked ? (
                            <Lock size={10} />
                          ) : w.infiniteAmmo ? (
                            <Unlock size={10} />
                          ) : null}
                          {w.code.split('-')[0]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="weapon-detail">
                    <div className="wd-title">
                      <b>{inspectedWeapon.code}</b>
                      <span>
                        {inspectedWeapon.label} · {inspectedWeapon.perkTag}
                      </span>
                    </div>
                    <p>{inspectedWeapon.description}</p>

                    {inspectedWeapon.infiniteAmmo && (
                      <div className="vip-perks-row">
                        <span className="vip-perk-chip">
                          <HeartPulse size={11} /> HÚT MÁU +{inspectedWeapon.lifesteal} HP/VIÊN
                        </span>
                        <span className="vip-perk-chip">
                          <InfinityIcon size={11} /> ĐỘC QUYỀN ĐẶC VỤ (BOT KHÔNG CẦM)
                        </span>
                      </div>
                    )}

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
                    <small>
                      GIÁP 3D: {AGENT_SKINS[settings.agentSkin].label} · 6 CHỦNG ĐỊCH (6 SÚNG &amp;
                      KIẾM · KHÔNG CHÍ MẠNG)
                    </small>
                    <div className="threat-chips">
                      {BOT_ORDER.map(kind => {
                        const b = BOT_SPECS[kind];
                        return (
                          <span key={kind}>
                            <i style={{ background: b.glowColor }} />
                            {b.isMelee && <Swords size={10} />} {b.label} · {b.maxHealth}HP
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      )}

      {/* Secret 6-Barrel Lifesteal Gatling Passcode Modal */}
      {passcodeOpen && (
        <div className="modal-backdrop" onClick={closePasscodeModal}>
          <section
            className="modal-card passcode-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Mở khóa Súng Sáu Nòng VULCAN-X6"
            onClick={e => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="modal-eyebrow" style={{ color: '#ff6b92' }}>
                  VŨ KHÍ TỐI MẬT · ĐỘC QUYỀN NGƯỜI CHƠI · BOT KHÔNG ĐƯỢC SỬ DỤNG
                </span>
                <h2>
                  <KeyRound size={22} /> NHẬP MẬT KHẨU VULCAN-X6
                </h2>
              </div>
              <button className="icon-close" onClick={closePasscodeModal} aria-label="Đóng">
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmitPasscode}>
              <div className="passcode-body">
                <p className="passcode-desc">
                  Nhập mật khẩu bảo mật để mở khóa đại liên 6 nòng <strong>VULCAN-X6</strong> (bắn
                  hút máu hồi giáp tức thì, vô hạn đạn, chỉ đặc vụ người chơi sở hữu):
                </p>
                <input
                  ref={passcodeInputRef}
                  type="password"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="•••"
                  value={passcodeInput}
                  onChange={e => {
                    setPasscodeInput(e.target.value);
                    if (passcodeError) setPasscodeError('');
                  }}
                  className="passcode-input"
                />
                {passcodeError && <div className="passcode-error">{passcodeError}</div>}
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="tactical-btn secondary"
                  onClick={closePasscodeModal}
                >
                  HỦY BỎ
                </button>
                <button type="submit" className="tactical-btn vampire">
                  MỞ KHÓA &amp; TRANG BỊ NGAY
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {armoryOpen && (
        <ArmoryModal
          selectedWeapon={startWeapon}
          minigunUnlocked={minigunUnlocked}
          agentSkin={settings.agentSkin}
          cameraMode={settings.cameraMode}
          onSelectWeapon={id => {
            if (WEAPONS[id].passcode && !minigunUnlockedRef.current) {
              setArmoryOpen(false);
              openPasscodeModal(false);
              return;
            }
            handleSelectArsenalWeapon(id);
          }}
          onSelectSkin={skinId => {
            soundRef.current?.playUiClick();
            updateSettings({ ...settings, agentSkin: skinId });
          }}
          onSelectCameraMode={camId => handleSelectCameraMode(camId)}
          onClose={() => setArmoryOpen(false)}
        />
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
            <span className="key-icon">V</span>
            <span>
              <b>5 GÓC NHÌN NHÂN VẬT 3D</b>
              <small>VAI PHẢI · TRÁI · TOÀN CẢNH · TRƯỚC · FPS</small>
            </span>
          </div>
          <div>
            <span className="key-icon">1-7</span>
            <span>
              <b>KHO SÚNG 7 KHẨU</b>
              <small>[7] SÁU NÒNG · [R/Q/F]</small>
            </span>
          </div>
        </div>
        <div className="bottom-right">
          <Headphones size={15} />
          <span>PCM WAV 3D AUDIO + SYNTH BGM</span>
          <i />
          <b>
            <Flame size={13} /> <Zap size={13} /> AIMFORGE 7.0 · MULTI-CAM 3D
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
