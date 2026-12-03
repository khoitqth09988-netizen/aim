'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Activity,
  Crosshair,
  Expand,
  Headphones,
  Keyboard,
  Maximize,
  MousePointer2,
  Sliders,
  Trophy,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import Hud, { formatTime, type HudStats } from './Hud';
import ScorePanel from './ScorePanel';
import OnlinePanel from './OnlinePanel';
import SettingsPanel from './SettingsPanel';
import TouchControls, { type TouchBridge } from './TouchControls';
import { SoundEngine } from '@/game/audio';
import { renderRadar } from '@/game/radar';
import { createArenaWorld } from '@/game/world';
import {
  parseInviteQuery,
  sendOnline,
  type OnlineConfig,
  type OnlineMessage,
  type OnlineSelf,
  type OnlineSession,
  type RemotePlayer,
} from '@/lib/online';
import { readLocalScores, SCORE_KEY, type Difficulty, type GameMode, type Score } from '@/lib/scores';
import {
  DEFAULT_SETTINGS,
  readSettings,
  writeSettings,
  type GameSettings,
} from '@/lib/settings';
import {
  BOT_SPAWNS,
  CROUCH_EYE_HEIGHT,
  GRAVITY,
  JUMP_VELOCITY,
  OFFLINE_RESPAWN_SPOTS,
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
import {
  WEAPONS,
  WEAPON_ORDER,
  computeDamage,
  computePelletDirections,
  type HitboxZone,
  type WeaponId,
} from '@/shared/weapons';

type Status = 'ready' | 'playing' | 'paused' | 'gameover';

function createInitialHudStats(mode: GameMode = 'waves'): HudStats {
  return {
    health: 100,
    weapon: 'rifle',
    ammo: WEAPONS.rifle.magazine,
    ammos: {
      rifle: WEAPONS.rifle.magazine,
      shotgun: WEAPONS.shotgun.magazine,
      dmr: WEAPONS.dmr.magazine,
    },
    kills: 0,
    shots: 0,
    hits: 0,
    headshots: 0,
    time: 0,
    reloading: false,
    medkits: 3,
    wave: 1,
    remaining: 6,
    mode,
    crouching: false,
    ads: false,
    downed: false,
    bleedout: 0,
    pingMs: 0,
  };
}

export default function Game() {
  const mountRef = useRef<HTMLDivElement>(null);
  const radarCanvasRef = useRef<HTMLCanvasElement>(null);
  const touchBridgeRef = useRef<TouchBridge>({ moveX: 0, moveY: 0 });

  const gameRef = useRef<{
    start: () => void;
    pause: () => void;
    reload: () => void;
    heal: () => void;
    jump: () => void;
    toggleCrouch: () => void;
    toggleAds: () => void;
    setFire: (down: boolean) => void;
    look: (dx: number, dy: number) => void;
    revive: () => void;
    selectWeapon: (w: WeaponId) => void;
    fullscreen: () => void;
    applyQuality: (q: GameSettings['quality']) => void;
  } | null>(null);

  const soundRef = useRef<SoundEngine | null>(null);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_SETTINGS);
  const settingsRef = useRef<GameSettings>(DEFAULT_SETTINGS);

  const [status, setStatus] = useState<Status>('ready');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const difficultyRef = useRef<Difficulty>('normal');
  const [gameMode, setGameMode] = useState<GameMode>('waves');
  const gameModeRef = useRef<GameMode>('waves');

  const [scoresOpen, setScoresOpen] = useState(false);
  const [onlineOpen, setOnlineOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [touchDismissed, setTouchDismissed] = useState(false);

  const [onlineConnected, setOnlineConnected] = useState(false);
  const [onlineConfig, setOnlineConfig] = useState<OnlineConfig | null>(null);
  const onlineRef = useRef<OnlineSession | null>(null);

  const [latestScore, setLatestScore] = useState<Score | null>(null);
  const [stats, setStats] = useState<HudStats>(() => createInitialHudStats('waves'));
  const [roster, setRoster] = useState<RemotePlayer[]>([]);
  const [tabOpen, setTabOpen] = useState(false);
  const [nearbyDownedName, setNearbyDownedName] = useState('');
  const [banner, setBanner] = useState('');
  const [notice, setNotice] = useState('');
  const [fullscreen, setFullscreen] = useState(false);
  const [hitState, setHitState] = useState<'none' | 'body' | 'head'>('none');
  const [hurt, setHurt] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const hitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hurtTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bannerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showBanner = useCallback((text: string, durationMs = 2400) => {
    setBanner(text);
    if (bannerTimer.current) clearTimeout(bannerTimer.current);
    bannerTimer.current = setTimeout(() => setBanner(''), durationMs);
  }, []);

  const updateSettings = useCallback((next: GameSettings) => {
    const clean = writeSettings(next);
    settingsRef.current = clean;
    setSettings(clean);
    soundRef.current?.setConfig(clean.volume, clean.muted);
    gameRef.current?.applyQuality(clean.quality);
  }, []);

  // Hydrate persisted settings and check invite query params on client mount
  useEffect(() => {
    const loaded = readSettings();
    settingsRef.current = loaded;
    soundRef.current?.setConfig(loaded.volume, loaded.muted);
    gameRef.current?.applyQuality(loaded.quality);
    queueMicrotask(() => {
      setSettings(loaded);
      const invite = parseInviteQuery(window.location.search);
      if (invite) {
        if (invite.difficulty) {
          difficultyRef.current = invite.difficulty;
          setDifficulty(invite.difficulty);
        }
        if (invite.mode) {
          gameModeRef.current = invite.mode;
          setGameMode(invite.mode);
        }
        setOnlineConfig({
          url: invite.server || '',
          room: invite.room || 'ARENA',
          name: loaded.agentName,
          difficulty: invite.difficulty || 'normal',
          mode: invite.mode || 'waves',
        });
        setOnlineOpen(true);
      }
    });
  }, []);

  const saveScore = useCallback((result: HudStats) => {
    const score: Score = {
      name: settingsRef.current.agentName || 'ĐẶC VỤ',
      kills: result.kills,
      shots: result.shots,
      hits: result.hits,
      headshots: result.headshots,
      wave: result.wave,
      mode: result.mode,
      time: Math.round(result.time),
      difficulty: difficultyRef.current,
      date: new Date().toISOString(),
    };
    setLatestScore(score);
    try {
      localStorage.setItem(SCORE_KEY, JSON.stringify([score, ...readLocalScores()].slice(0, 50)));
    } catch {
      /* Storage may be unavailable in private mode. */
    }
  }, []);

  async function connectOnline(config: OnlineConfig) {
    const socket = new WebSocket(config.url);
    const session: OnlineSession = {
      socket,
      config,
      id: '',
      joined: false,
      pingMs: 0,
      queue: [],
    };
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        socket.close();
        reject(new Error('Kết nối hết thời gian. Kiểm tra địa chỉ máy chủ.'));
      }, 8000);
      socket.onopen = () => {
        window.clearTimeout(timeout);
        resolve();
      };
      socket.onerror = () => {
        window.clearTimeout(timeout);
        reject(new Error('Không thể kết nối máy chủ. Kiểm tra WSS và trạng thái máy chủ.'));
      };
      socket.onclose = () => {
        window.clearTimeout(timeout);
        reject(new Error('Máy chủ đã đóng kết nối.'));
      };
    });
    onlineRef.current?.socket.close();
    onlineRef.current = session;
    socket.onmessage = event => {
      try {
        const message = JSON.parse(event.data) as OnlineMessage;
        if (message.type === 'pong') {
          session.pingMs = Math.max(1, Math.round(performance.now() - message.t));
          return;
        }
        if (session.queue.length < 140) session.queue.push(message);
      } catch {
        /* Ignore malformed packets. */
      }
    };
    socket.onclose = () => {
      if (onlineRef.current === session) {
        session.queue.push({ type: 'disconnected' });
        setOnlineConnected(false);
      }
    };
    socket.onerror = () => {};
    setOnlineConfig(config);
    setOnlineConnected(true);
    setNotice('');
  }

  function disconnectOnline() {
    const session = onlineRef.current;
    if (session) {
      sendOnline(session, { type: 'leave' });
      session.socket.close();
    }
    onlineRef.current = null;
    setOnlineConnected(false);
    setRoster([]);
    setNotice('');
  }

  const flashHit = useCallback((headshot: boolean) => {
    setHitState(headshot ? 'head' : 'body');
    if (hitTimer.current) clearTimeout(hitTimer.current);
    hitTimer.current = setTimeout(() => setHitState('none'), headshot ? 220 : 130);
  }, []);

  const flashHurt = useCallback(() => {
    setHurt(true);
    if (hurtTimer.current) clearTimeout(hurtTimer.current);
    hurtTimer.current = setTimeout(() => setHurt(false), 250);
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

    const { renderer, scene, camera, innerRing, weaponRig, muzzle, bots } = world;

    let state: Status = 'ready';
    let data: HudStats = createInitialHudStats(gameModeRef.current);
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
    let reloadUntil = 0;
    let elapsed = 0;
    let lastUi = 0;
    let recoil = 0;
    let strideAccum = 0;
    let frame = 0;
    let disposed = false;
    let onlineMode = false;
    let lastNetSend = 0;
    let lastPingSend = 0;

    // Offline wave & pickup state
    let waveQueue: BotKind[] = [];
    let nextWaveAt = 0;
    let spawnCounter = 6;
    let pickupSeq = 1;
    let offlinePickups: PickupData[] = [];
    let onlinePickups: PickupData[] = [];
    let latestRemoteList: RemotePlayer[] = [];

    const keys = new Set<string>();
    const clock = new THREE.Clock();
    const raycaster = new THREE.Raycaster();
    const direction = new THREE.Vector3();

    function publish() {
      setStats({
        ...data,
        ammos: { ...data.ammos },
        crouching,
        ads,
        pingMs: onlineRef.current?.pingMs || 0,
      });
    }

    function selectWeapon(next: WeaponId) {
      if (state !== 'playing' || data.downed || data.weapon === next) return;
      data.weapon = next;
      data.ammo = data.ammos[next];
      data.reloading = false;
      reloadUntil = 0;
      world.setActiveWeaponModel(next);
      sound.playWeaponSwitch();
      if (onlineMode) sendOnline(onlineRef.current, { type: 'weapon', weapon: next });
      publish();
    }

    function heal() {
      if (state !== 'playing' || data.downed || data.medkits <= 0 || data.health >= 100) return;
      if (onlineMode) {
        sendOnline(onlineRef.current, { type: 'heal' });
        sound.playHeal();
        return;
      }
      data.health = Math.min(100, data.health + 35);
      data.medkits--;
      sound.playHeal();
      publish();
    }

    function jump() {
      if (state !== 'playing' || data.downed) return;
      if (playerFootY <= 0.01) {
        crouching = false;
        verticalVel = JUMP_VELOCITY;
        sound.playJump();
      }
    }

    function revive() {
      if (state !== 'playing' || !onlineMode || data.downed) return;
      sendOnline(onlineRef.current, { type: 'revive' });
    }

    function initOfflineBots(mode: GameMode) {
      offlinePickups = [];
      nextWaveAt = 0;
      if (mode === 'waves') {
        const rosterKinds = buildWaveRoster(1, 1);
        const active = rosterKinds.slice(0, 6);
        waveQueue = rosterKinds.slice(6);
        spawnCounter = active.length;
        data.wave = 1;
        data.remaining = rosterKinds.length;
        bots.forEach((b, i) => {
          if (i < active.length) {
            const p = BOT_SPAWNS[i % BOT_SPAWNS.length];
            world.configureBotKind(b, active[i]);
            b.group.position.set(p[0], 0, p[1]);
            b.health = b.maxHealth;
            b.dead = false;
            b.group.visible = true;
            b.group.rotation.z = 0;
            b.hitFlash = 0;
            b.cooldown = 1 + Math.random() * 2.4;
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
            const p = BOT_SPAWNS[i];
            world.configureBotKind(b, 'striker');
            b.group.position.set(p[0], 0, p[1]);
            b.health = b.maxHealth;
            b.dead = false;
            b.group.visible = true;
            b.group.rotation.z = 0;
            b.hitFlash = 0;
            b.cooldown = 1 + Math.random() * 2.8;
          } else {
            b.dead = true;
            b.group.visible = false;
          }
        });
      }
    }

    function reset() {
      world.clearRemotePlayers();
      world.syncPickups([], 0);
      latestRemoteList = [];
      setRoster([]);
      setNearbyDownedName('');
      const mode = onlineRef.current
        ? onlineRef.current.config.mode || 'endless'
        : gameModeRef.current;
      data = createInitialHudStats(mode);
      elapsed = 0;
      reloadUntil = 0;
      lastShot = -10;
      shotIndex = 0;
      playerFootY = 0;
      verticalVel = 0;
      eyeHeight = STAND_EYE_HEIGHT;
      crouching = false;
      ads = false;
      camera.position.set(0, STAND_EYE_HEIGHT, 22);
      yaw = 0;
      pitch = 0;
      camera.rotation.set(0, 0, 0);
      world.setActiveWeaponModel('rifle');
      initOfflineBots(mode);
      publish();
    }

    function enterPlayingDirect() {
      state = 'playing';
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
            if (onlineMode) {
              sendOnline(onlineRef.current, { type: 'leave' });
              if (onlineRef.current) {
                onlineRef.current.joined = false;
                onlineRef.current.queue.length = 0;
              }
              onlineMode = false;
            }
            setNotice(
              'Không thể khóa chuột. Hãy nhấn lại vào màn hình hoặc bật Điều khiển cảm ứng trong Cài đặt.',
            );
          });
        }
      }
    }

    function start() {
      if (state === 'gameover' || state === 'ready') {
        const session = onlineRef.current;
        if (session && session.socket.readyState !== WebSocket.OPEN) {
          setNotice('Đã mất kết nối. Mở PHÒNG ONLINE để kết nối lại hoặc chọn chơi offline.');
          return;
        }
        reset();
        onlineMode = !!session;
        if (session) {
          session.joined = false;
          session.id = '';
          session.queue.length = 0;
          sendOnline(session, { type: 'leave' });
          sendOnline(session, {
            type: 'join',
            room: session.config.room,
            name: session.config.name,
            difficulty: session.config.difficulty || difficultyRef.current,
            mode: session.config.mode || gameModeRef.current,
          });
        } else if (gameModeRef.current === 'waves') {
          showBanner('ĐỢT 01 — TIÊU DIỆT TOÀN BỘ MỤC TIÊU');
        }
      }
      requestLockOrTouch();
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
        keys.clear();
        touchBridgeRef.current.moveX = 0;
        touchBridgeRef.current.moveY = 0;
      }
    }

    function reload() {
      const spec = WEAPONS[data.weapon];
      if (state !== 'playing' || data.downed || data.reloading || data.ammo >= spec.magazine) {
        return;
      }
      if (onlineMode) sendOnline(onlineRef.current, { type: 'reload' });
      data.reloading = true;
      reloadUntil = elapsed + spec.reloadSec;
      sound.playReloadStart();
      publish();
    }

    function shoot(now: number) {
      const spec = WEAPONS[data.weapon];
      if (
        state !== 'playing' ||
        data.downed ||
        data.reloading ||
        now - lastShot < spec.cooldownSec ||
        (onlineMode && !onlineRef.current?.joined)
      ) {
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
      recoil = Math.min(1.4, recoil + (spec.id === 'shotgun' ? 1.25 : spec.id === 'dmr' ? 1.05 : 0.85));
      muzzle.intensity = spec.id === 'shotgun' ? 9.5 : 7.2;
      sound.playShot(spec.id);

      const shotYaw = yaw;
      const shotPitch = pitch;
      const currentShotIdx = shotIndex++;
      const rays = computePelletDirections(shotYaw, shotPitch, spec, ads, currentShotIdx);
      const muzzleWorld = weaponRig.localToWorld(new THREE.Vector3(0, 0.05, -0.98));

      // Apply slight upward camera recoil kick after computing shot rays
      pitch = THREE.MathUtils.clamp(
        pitch + spec.recoilKick * (ads ? 0.65 : 1),
        -1.32,
        1.32,
      );
      camera.rotation.set(pitch, yaw, 0);

      let landedAny = false;
      let landedHeadshot = false;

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

        world.spawnTracer(muzzleWorld, end, spec.tracerColor);

        if (validBotHit && !blocked) {
          const zone = (validBotHit.object.userData.hitbox as HitboxZone) || 'body';
          world.spawnImpact(
            validBotHit.point,
            zone === 'head' ? '#ffe46b' : '#ff956c',
            zone === 'head' ? 9 : 5,
          );

          if (!onlineMode) {
            const bot = bots[validBotHit.object.userData.botIndex as number];
            const dmg = computeDamage(spec.damage, zone);
            bot.health -= dmg;
            bot.hitFlash = 0.18;
            landedAny = true;
            if (zone === 'head') landedHeadshot = true;

            if (bot.health <= 0 && !bot.dead) {
              bot.dead = true;
              bot.deathAt = elapsed;
              data.kills++;
              const botSpec = BOT_SPECS[bot.kind];
              if (offlinePickups.length < 6 && Math.random() < botSpec.dropChance) {
                offlinePickups.push({
                  id: pickupSeq++,
                  kind: Math.random() < 0.55 ? 'medkit' : 'ammo',
                  x: bot.group.position.x,
                  z: bot.group.position.z,
                });
              }
              if (data.mode === 'waves') {
                data.remaining = Math.max(0, data.remaining - 1);
                bot.cooldown = waveQueue.length > 0 ? elapsed + 1.4 : Number.POSITIVE_INFINITY;
              } else {
                bot.cooldown = elapsed + 3.0;
              }
            }
          }
        } else if (obstacleHit) {
          world.spawnImpact(obstacleHit.point, '#a9f5d4', 3);
        }
      }

      if (onlineMode) {
        sendOnline(onlineRef.current, {
          type: 'shoot',
          yaw: shotYaw,
          pitch: shotPitch,
          weapon: data.weapon,
          ads,
        });
        if (data.ammo <= 0) reload();
        publish();
        return;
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
      const sens = 0.0022 * settingsRef.current.sensitivity * (ads ? 0.62 : 1);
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
        setTabOpen(false);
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
        publish();
      }
    }

    function onUp(e: MouseEvent) {
      if (e.button === 0) {
        mouseDown = false;
        triggerReleased = true;
      } else if (e.button === 2) {
        ads = false;
        publish();
      }
    }

    function onWheel(e: WheelEvent) {
      if (state !== 'playing' || data.downed) return;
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
          'Tab',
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
      else if (e.code === 'KeyE') revive();
      else if (e.code === 'Tab') setTabOpen(true);
      else if (e.code === 'Escape' && settingsRef.current.touchControls) pauseGame();
    }

    function onKeyUp(e: KeyboardEvent) {
      keys.delete(e.code);
      if (e.code === 'ControlLeft' || e.code === 'ControlRight') {
        crouching = false;
        publish();
      } else if (e.code === 'Tab') {
        setTabOpen(false);
      }
    }

    function onBlur() {
      keys.clear();
      mouseDown = false;
      ads = false;
      setTabOpen(false);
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
          .catch(() => setNotice('Trình duyệt không hỗ trợ toàn màn hình.'));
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
      reload,
      heal,
      jump,
      toggleCrouch: () => {
        crouching = !crouching;
        publish();
      },
      toggleAds: () => {
        ads = !ads;
        publish();
      },
      setFire: down => {
        mouseDown = down;
        if (down) {
          triggerReleased = true;
          shoot(elapsed);
        } else {
          triggerReleased = true;
        }
      },
      look: applyLookDelta,
      revive,
      selectWeapon,
      fullscreen: fullscreenToggle,
      applyQuality: q => world.applyQuality(q),
    };

    function applySelf(self: OnlineSelf) {
      if (self.weapon && self.weapon !== data.weapon) {
        data.weapon = self.weapon;
        world.setActiveWeaponModel(self.weapon);
      }
      if (self.ammos) data.ammos = { ...self.ammos };
      data.health = self.health;
      data.ammo = self.ammo;
      data.medkits = self.medkits;
      data.kills = self.kills;
      data.shots = self.shots;
      data.hits = self.hits;
      data.headshots = self.headshots ?? data.headshots;
      data.time = self.time;
      data.reloading = self.reloading;
      data.downed = Boolean(self.downed);
      data.bleedout = self.bleedout ?? 0;

      const drift = Math.hypot(camera.position.x - self.x, camera.position.z - self.z);
      if (drift > 3.5) {
        camera.position.x = self.x;
        camera.position.z = self.z;
      } else if (drift > 0.65) {
        camera.position.x = THREE.MathUtils.lerp(camera.position.x, self.x, 0.3);
        camera.position.z = THREE.MathUtils.lerp(camera.position.z, self.z, 0.3);
      }
    }

    function applyNetwork() {
      const session = onlineRef.current;
      if (!onlineMode || !session) return;

      for (const msg of session.queue.splice(0)) {
        if (msg.type === 'joined') {
          session.joined = true;
          session.id = msg.id;
          if (msg.mode) data.mode = msg.mode;
          if (msg.wave) data.wave = msg.wave;
          if (msg.difficulty) difficultyRef.current = msg.difficulty;
          camera.position.set(msg.x, STAND_EYE_HEIGHT, msg.z);
        } else if (msg.type === 'snapshot' && session.joined) {
          applySelf(msg.self);
          if (msg.wave !== undefined) data.wave = msg.wave;
          if (msg.remaining !== undefined) data.remaining = msg.remaining;
          if (msg.mode) data.mode = msg.mode;
          onlinePickups = msg.pickups || [];

          const seenBots = new Set<number>();
          for (const remote of msg.bots) {
            seenBots.add(remote.id);
            const bot = bots[remote.id];
            if (!bot) continue;
            if (remote.kind && bot.kind !== remote.kind) {
              world.configureBotKind(bot, remote.kind);
            }
            bot.group.position.set(remote.x, 0, remote.z);
            if (remote.health <= 0) {
              if (!bot.dead) {
                bot.dead = true;
                bot.deathAt = elapsed;
              }
            } else {
              bot.dead = false;
              bot.group.visible = true;
              bot.group.rotation.z = 0;
              bot.group.rotation.y = Math.atan2(
                camera.position.x - remote.x,
                camera.position.z - remote.z,
              );
              bot.limbs.forEach((limb, idx) => {
                limb.rotation.x =
                  Math.sin(performance.now() * 0.006 + bot.phase + (idx % 2 ? Math.PI : 0)) * 0.22;
              });
            }
            bot.health = remote.health;
          }
          for (const b of bots) {
            if (!seenBots.has(b.index)) {
              b.dead = true;
              b.group.visible = false;
            }
          }

          const seenPlayers = new Set<string>();
          const others: RemotePlayer[] = [];
          let nearestDowned = '';
          let bestDownedDist = 3.6;

          for (const remote of msg.players) {
            if (remote.id === session.id) continue;
            seenPlayers.add(remote.id);
            others.push(remote);
            world.upsertRemotePlayer(
              remote.id,
              remote.name,
              remote.x,
              remote.z,
              remote.yaw,
              remote.health,
              Boolean(remote.downed),
            );
            if (remote.downed) {
              const d = Math.hypot(
                remote.x - camera.position.x,
                remote.z - camera.position.z,
              );
              if (d <= bestDownedDist) {
                bestDownedDist = d;
                nearestDowned = remote.name;
              }
            }
          }
          for (const id of [...world.remotePlayers.keys()]) {
            if (!seenPlayers.has(id)) world.removeRemotePlayer(id);
          }
          latestRemoteList = others;
          setRoster(others);
          setNearbyDownedName(nearestDowned);
          publish();
        } else if (msg.type === 'hit') {
          const hs = Boolean(msg.headshot);
          flashHit(hs);
          const bot = bots[msg.bot];
          if (bot) bot.hitFlash = 0.18;
          sound.playHit(hs);
        } else if (msg.type === 'tracer') {
          const from = new THREE.Vector3(msg.from[0], msg.from[1], msg.from[2]);
          const to = new THREE.Vector3(msg.to[0], msg.to[1], msg.to[2]);
          world.spawnTracer(from, to, msg.color);
          world.spawnImpact(to, msg.color, 3);
        } else if (msg.type === 'damage') {
          data.health = msg.health;
          if (msg.downed) {
            data.downed = true;
            ads = false;
            showBanner('⚠ BẠN ĐÃ GỤC — CHỜ ĐỒNG ĐỘI NHẤN [E] CỨU!', 3200);
          }
          flashHurt();
          sound.playHurt();
          publish();
        } else if (msg.type === 'revived') {
          data.downed = false;
          data.health = msg.health;
          sound.playHeal();
          showBanner(`✚ ĐƯỢC CỨU BỞI ${msg.by}`);
          publish();
        } else if (msg.type === 'wave') {
          data.wave = msg.wave;
          data.remaining = msg.total;
          sound.playWaveClear();
          showBanner(`ĐỢT ${String(msg.wave).padStart(2, '0')} BẮT ĐẦU · ${msg.total} MỤC TIÊU`);
          publish();
        } else if (msg.type === 'pickup') {
          sound.playPickup(msg.kind);
          showBanner(
            msg.kind === 'medkit' ? '✚ NHẶT BỘ CỨU THƯƠNG' : '⚡ TIẾP TẾ ĐẠN & GIÁP (+15 HP)',
            1800,
          );
        } else if (msg.type === 'defeated' && state !== 'gameover') {
          applySelf(msg.self);
          state = 'gameover';
          setStatus('gameover');
          saveScore(data);
          mouseDown = false;
          ads = false;
          session.joined = false;
          if (document.pointerLockElement) document.exitPointerLock();
          publish();
        } else if (msg.type === 'error') {
          setNotice(msg.message);
          state = 'gameover';
          setStatus('gameover');
          if (document.pointerLockElement) document.exitPointerLock();
        } else if (msg.type === 'disconnected' && (state === 'playing' || state === 'paused')) {
          state = 'gameover';
          setStatus('gameover');
          setNotice('Mất kết nối máy chủ. Hãy kết nối lại hoặc chọn chơi offline.');
          mouseDown = false;
          ads = false;
          saveScore(data);
          if (document.pointerLockElement) document.exitPointerLock();
          publish();
        }
      }
    }

    function animate() {
      if (disposed) return;
      frame = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);

      applyNetwork();
      world.updateEffects(dt);

      // Smoothly interpolate remote teammates & online bot death animations
      for (const avatar of world.remotePlayers.values()) {
        avatar.group.position.x = THREE.MathUtils.lerp(
          avatar.group.position.x,
          avatar.x,
          Math.min(1, dt * 12),
        );
        avatar.group.position.z = THREE.MathUtils.lerp(
          avatar.group.position.z,
          avatar.z,
          Math.min(1, dt * 12),
        );
        avatar.group.rotation.y = Math.atan2(-Math.sin(avatar.yaw), -Math.cos(avatar.yaw));
      }

      if (onlineMode) {
        for (const bot of bots) {
          bot.hitFlash = Math.max(0, bot.hitFlash - dt);
          (bot.body.material as THREE.MeshStandardMaterial).emissive.set(
            bot.hitFlash > 0 ? '#ff6644' : '#000000',
          );
          if (bot.dead && bot.group.visible) {
            bot.group.rotation.z = Math.min(1.35, (elapsed - bot.deathAt) * 4);
            if (elapsed - bot.deathAt > 0.7) bot.group.visible = false;
          }
        }
      }

      if (state === 'playing') {
        elapsed += dt;
        data.time = elapsed;

        // Periodic ping measurement in online mode
        if (
          onlineMode &&
          onlineRef.current?.joined &&
          performance.now() - lastPingSend > 2500
        ) {
          lastPingSend = performance.now();
          sendOnline(onlineRef.current, { type: 'ping', t: performance.now() });
        }

        // Offline weapon reload completion
        if (!onlineMode && data.reloading && elapsed >= reloadUntil) {
          const spec = WEAPONS[data.weapon];
          data.ammo = spec.magazine;
          data.ammos[data.weapon] = spec.magazine;
          data.reloading = false;
          sound.playReloadDone();
          publish();
        }

        if (mouseDown && WEAPONS[data.weapon].auto) {
          shoot(elapsed);
        }

        // Vertical jump & crouch smoothing
        const targetEye =
          crouching || data.downed ? CROUCH_EYE_HEIGHT : STAND_EYE_HEIGHT;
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

        // Smooth FOV & ADS weapon rig positioning
        const activeSpec = WEAPONS[data.weapon];
        const targetFov = settingsRef.current.fov * (ads ? activeSpec.adsZoom : 1);
        if (Math.abs(camera.fov - targetFov) > 0.05) {
          camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, Math.min(1, dt * 14));
          camera.updateProjectionMatrix();
        }

        // Horizontal movement (Keyboard + Touch joystick)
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

        const sprinting =
          (keys.has('ShiftLeft') || keys.has('ShiftRight')) &&
          !crouching &&
          !ads &&
          !data.downed;
        const baseSpeed = data.downed
          ? 2.1
          : crouching
            ? 3.1
            : ads
              ? 3.6
              : sprinting
                ? 8.0
                : 5.3;

        const dx = (normStrafe * Math.cos(yaw) - normFwd * Math.sin(yaw)) * baseSpeed * dt;
        const dz = (-normFwd * Math.cos(yaw) - normStrafe * Math.sin(yaw)) * baseSpeed * dt;

        let movedDist = 0;
        if (!onlineMode || onlineRef.current?.joined) {
          if (!collides(camera.position.x + dx, camera.position.z)) {
            camera.position.x += dx;
            movedDist += Math.abs(dx);
          }
          if (!collides(camera.position.x, camera.position.z + dz)) {
            camera.position.z += dz;
            movedDist += Math.abs(dz);
          }
        }

        if (movedDist > 0.001 && playerFootY <= 0.02 && !data.downed) {
          strideAccum += movedDist;
          const strideStep = sprinting ? 2.3 : 1.85;
          if (strideAccum >= strideStep) {
            strideAccum = 0;
            sound.playFootstep(sprinting);
          }
        }

        if (
          onlineMode &&
          onlineRef.current?.joined &&
          performance.now() - lastNetSend > 85
        ) {
          lastNetSend = performance.now();
          sendOnline(onlineRef.current, {
            type: 'move',
            x: camera.position.x,
            y: camera.position.y,
            z: camera.position.z,
            yaw,
            pitch,
          });
        }

        // Weapon bob, ADS centering & recoil animation
        recoil = Math.max(0, recoil - dt * 6.5);
        muzzle.intensity = Math.max(0, muzzle.intensity - dt * 65);
        const targetRigX = ads ? 0.13 : 0.42;
        const targetRigY =
          (ads ? -0.31 : -0.42) -
          recoil * 0.065 +
          (mag > 0.1 && playerFootY <= 0.02 ? Math.sin(elapsed * (sprinting ? 13 : 9.5)) * 0.012 : 0) -
          (data.reloading ? 0.14 : 0);
        const targetRigZ = (ads ? -0.68 : -0.83) + recoil * 0.11;

        weaponRig.position.x = THREE.MathUtils.lerp(weaponRig.position.x, targetRigX, dt * 14);
        weaponRig.position.y = THREE.MathUtils.lerp(weaponRig.position.y, targetRigY, dt * 16);
        weaponRig.position.z = THREE.MathUtils.lerp(weaponRig.position.z, targetRigZ, dt * 16);
        weaponRig.rotation.z = THREE.MathUtils.lerp(
          weaponRig.rotation.z,
          data.reloading ? -0.42 : normStrafe * -0.035 - (ads ? 0 : 0.02),
          dt * 7,
        );
        weaponRig.rotation.x = THREE.MathUtils.lerp(
          weaponRig.rotation.x,
          data.reloading ? -0.26 : -0.02 + recoil * 0.08,
          dt * 7,
        );
        innerRing.rotation.z += dt * 0.1;

        // Offline pickups & AI loop
        if (!onlineMode) {
          for (let i = offlinePickups.length - 1; i >= 0; i--) {
            const p = offlinePickups[i];
            if (Math.hypot(camera.position.x - p.x, camera.position.z - p.z) <= 1.65) {
              offlinePickups.splice(i, 1);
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
                data.health = Math.min(100, data.health + 15);
              }
              sound.playPickup(p.kind);
              showBanner(
                p.kind === 'medkit'
                  ? '✚ NHẶT BỘ CỨU THƯƠNG'
                  : '⚡ ĐẦY ĐẠN TOÀN BỘ VŨ KHÍ (+15 HP)',
                1800,
              );
              publish();
            }
          }
          world.syncPickups(offlinePickups, elapsed);

          // Wave completion check
          if (data.mode === 'waves') {
            const aliveCount = bots.filter(b => !b.dead && b.group.visible).length;
            if (aliveCount === 0 && waveQueue.length === 0) {
              if (!nextWaveAt) {
                nextWaveAt = elapsed + 2.3;
                sound.playWaveClear();
                showBanner(`HOÀN THÀNH ĐỢT ${String(data.wave).padStart(2, '0')} · +1 CỨU THƯƠNG`);
                data.medkits = Math.min(5, data.medkits + 1);
                publish();
              } else if (elapsed >= nextWaveAt) {
                nextWaveAt = 0;
                data.wave++;
                const nextRoster = buildWaveRoster(data.wave, 1);
                const active = nextRoster.slice(0, 6);
                waveQueue = nextRoster.slice(6);
                data.remaining = nextRoster.length;
                bots.forEach((b, idx) => {
                  if (idx < active.length) {
                    const spot = OFFLINE_RESPAWN_SPOTS[(idx + data.wave) % OFFLINE_RESPAWN_SPOTS.length];
                    world.configureBotKind(b, active[idx]);
                    b.group.position.set(spot[0], 0, spot[1]);
                    b.health = b.maxHealth;
                    b.dead = false;
                    b.group.visible = true;
                    b.group.rotation.z = 0;
                    b.cooldown = 1.6 + Math.random();
                  } else {
                    b.dead = true;
                    b.group.visible = false;
                  }
                });
                showBanner(
                  `ĐỢT ${String(data.wave).padStart(2, '0')} BẮT ĐẦU · ${nextRoster.length} MỤC TIÊU`,
                );
                publish();
              }
            }
          }

          const diff = DIFFICULTY_TUNING[difficultyRef.current];

          bots.forEach((bot, i) => {
            if (state !== 'playing') return;
            if (bot.dead) {
              if (bot.group.visible) {
                bot.group.rotation.z = Math.min(1.35, (elapsed - bot.deathAt) * 4);
                if (elapsed - bot.deathAt > 0.8) bot.group.visible = false;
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
                const spot =
                  OFFLINE_RESPAWN_SPOTS[(i + spawnCounter) % OFFLINE_RESPAWN_SPOTS.length];
                world.configureBotKind(bot, nextKind);
                bot.group.position.set(spot[0], 0, spot[1]);
                bot.health = bot.maxHealth;
                bot.dead = false;
                bot.group.visible = true;
                bot.group.rotation.z = 0;
                bot.cooldown = 1.8;
              }
              return;
            }

            const botSpec = BOT_SPECS[bot.kind];
            bot.hitFlash = Math.max(0, bot.hitFlash - dt);
            (bot.body.material as THREE.MeshStandardMaterial).emissive.set(
              bot.hitFlash > 0 ? '#ff6644' : '#000000',
            );

            direction.set(
              camera.position.x - bot.group.position.x,
              0,
              camera.position.z - bot.group.position.z,
            );
            const dist = direction.length();
            bot.group.rotation.y = Math.atan2(direction.x, direction.z);

            bot.limbs.forEach((limb, limbIndex) => {
              limb.rotation.x =
                Math.sin(elapsed * 7 + bot.phase + (limbIndex % 2 ? Math.PI : 0)) *
                (dist > botSpec.stopDistance ? 0.3 : 0.04);
            });

            if (dist > botSpec.stopDistance) {
              const [vx, vz] = steerTowardTarget(
                bot.group.position.x,
                bot.group.position.z,
                camera.position.x,
                camera.position.z,
                0.6,
                i % 2 === 0 ? 1 : -1,
              );
              const step = bot.speed * diff.speedMult * dt;
              const nx = bot.group.position.x + vx * step;
              const nz = bot.group.position.z + vz * step;
              if (!collides(nx, bot.group.position.z, 0.6)) bot.group.position.x = nx;
              if (!collides(bot.group.position.x, nz, 0.6)) bot.group.position.z = nz;
            } else {
              const strafeX =
                bot.group.position.x + Math.cos(elapsed * 1.4 + bot.phase) * dt * 0.45;
              if (!collides(strafeX, bot.group.position.z, 0.6)) {
                bot.group.position.x = strafeX;
              }
            }

            bot.cooldown -= dt;
            if (dist < botSpec.fireRange && bot.cooldown <= 0) {
              bot.cooldown =
                (botSpec.cooldownBase + Math.random() * botSpec.cooldownJitter) *
                diff.cooldownMult;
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
                world.spawnTracer(from, targetPoint, '#ff956c');
                const dmg = Math.max(1, Math.round(botSpec.damage * diff.damageMult));
                data.health = Math.max(0, data.health - dmg);
                flashHurt();
                sound.playHurt();
                publish();
              }
              if (data.health <= 0) {
                state = 'gameover';
                setStatus('gameover');
                saveScore(data);
                mouseDown = false;
                ads = false;
                if (document.pointerLockElement) document.exitPointerLock();
                publish();
              }
            }
          });
        } else {
          world.syncPickups(onlinePickups, elapsed);
        }

        // Update 2D Radar directly in animation loop (zero React re-render overhead)
        if (settingsRef.current.showMinimap && radarCanvasRef.current) {
          const activeBots = bots
            .filter(b => !b.dead && b.group.visible)
            .map(b => ({ x: b.group.position.x, z: b.group.position.z, kind: b.kind }));
          const allies = latestRemoteList
            .filter(a => a.health > 0 || a.downed)
            .map(a => ({ x: a.x, z: a.z, downed: a.downed }));
          renderRadar(
            radarCanvasRef.current,
            camera.position.x,
            camera.position.z,
            yaw,
            activeBots,
            allies,
            onlineMode ? onlinePickups : offlinePickups,
          );
        }

        if (elapsed - lastUi > 0.2) {
          lastUi = elapsed;
          publish();
        }
      } else if (state === 'ready') {
        camera.rotation.y = Math.sin(performance.now() * 0.00015) * 0.06;
      }

      renderer.render(scene, camera);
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
      onlineRef.current?.socket.close();
      onlineRef.current = null;
      world.dispose();
      sound.dispose();
      if (hitTimer.current) clearTimeout(hitTimer.current);
      if (hurtTimer.current) clearTimeout(hurtTimer.current);
      if (bannerTimer.current) clearTimeout(bannerTimer.current);
    };
  }, [flashHit, flashHurt, saveScore, showBanner]);

  useEffect(() => {
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      void navigator.serviceWorker.register(new URL('./sw.js', document.baseURI).href);
    }
  }, []);

  return (
    <main className="app-shell">
      <div className="game-canvas" ref={mountRef} />
      <div className="vignette" />
      <div className={`damage ${hurt ? 'show' : ''}`} />

      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <Crosshair size={21} />
          </div>
          <div>
            <div className="brand-name">
              AIM<span>FORGE</span>
              <i>®</i>
            </div>
            <div className="brand-sub">TACTICAL TRAINING SYSTEM · V2.0</div>
          </div>
        </div>
        <div className="top-center">
          <span className="status-dot" /> HỆ THỐNG SẴN SÀNG <span className="top-divider" />{' '}
          {onlineConnected
            ? `CO-OP / ${onlineConfig?.room}`
            : gameMode === 'waves'
              ? ' NGOẠI TUYẾN · THEO ĐỢT'
              : ' NGOẠI TUYẾN · TỰ DO'}
        </div>
        <div className="top-actions">
          <button
            title={settings.muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            onClick={() => updateSettings({ ...settings, muted: !settings.muted })}
          >
            {settings.muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
          </button>
          <button title="Cài đặt hệ thống" onClick={() => setSettingsOpen(true)}>
            <Sliders size={17} />
          </button>
          <button
            title={fullscreen ? 'Thoát toàn màn hình' : 'Toàn màn hình'}
            onClick={() => gameRef.current?.fullscreen()}
          >
            <Expand size={17} />
          </button>
          <div className="profile" onClick={() => setSettingsOpen(true)} title="Đổi tên đặc vụ">
            <span>01</span>
            <div>
              <b>{settings.agentName}</b>
              <small>ĐẶC VỤ</small>
            </div>
          </div>
        </div>
      </header>

      <div className="side-label left-label">
        <span>AF / TRAINING GROUNDS</span>
        <i /> <span>SECTOR 07</span>
      </div>
      <div className="side-label right-label">
        <span>SIMULATION ENVIRONMENT</span>
        <i /> <span>V.02</span>
      </div>

      {status === 'playing' && (
        <>
          <Hud
            stats={stats}
            settings={settings}
            onlineConnected={onlineConnected}
            roomName={onlineConfig?.room}
            hitState={hitState}
            banner={banner}
            nearbyDownedName={nearbyDownedName}
            tabOpen={tabOpen}
            roster={roster}
            radarCanvasRef={radarCanvasRef}
            onSelectWeapon={w => gameRef.current?.selectWeapon(w)}
          />
          {settings.touchControls && (
            <TouchControls
              bridgeRef={touchBridgeRef}
              ads={stats.ads}
              crouching={stats.crouching}
              canRevive={Boolean(nearbyDownedName) && !stats.downed}
              onLook={(dx, dy) => gameRef.current?.look(dx, dy)}
              onFireChange={down => gameRef.current?.setFire(down)}
              onToggleAds={() => gameRef.current?.toggleAds()}
              onReload={() => gameRef.current?.reload()}
              onJump={() => gameRef.current?.jump()}
              onToggleCrouch={() => gameRef.current?.toggleCrouch()}
              onHeal={() => gameRef.current?.heal()}
              onRevive={() => gameRef.current?.revive()}
              onPause={() => gameRef.current?.pause()}
            />
          )}
        </>
      )}

      {status !== 'playing' && (
        <div className="overlay">
          <div className="intro">
            <div className="eyebrow">
              <span className="eyebrow-line" /> PHÒNG HUẤN LUYỆN CHIẾN THUẬT{' '}
              <span className="eyebrow-number"> / 02</span>
            </div>
            <h1>
              {status === 'gameover' ? (
                <>
                  NHIỆM VỤ
                  <br />
                  <em>KẾT THÚC.</em>
                </>
              ) : status === 'paused' ? (
                <>
                  TẠM
                  <br />
                  <em>DỪNG.</em>
                </>
              ) : (
                <>
                  SẴN SÀNG
                  <br />
                  <em>CHIẾN ĐẤU.</em>
                </>
              )}
            </h1>
            <p>
              {status === 'gameover'
                ? `Bạn đã hạ ${stats.kills} mục tiêu (${stats.headshots} Headshot, Đợt ${stats.wave}) trong ${formatTime(stats.time)}.`
                : status === 'paused'
                  ? onlineConnected
                    ? 'Trận online vẫn tiếp diễn khi bạn tạm dừng. Quay lại ngay để yểm trợ đồng đội.'
                    : 'Mô phỏng đang tạm dừng. Bạn có thể tinh chỉnh độ nhạy chuột và góc nhìn trong Cài đặt.'
                  : 'Làm chủ 3 loại vũ khí, ngắm chuẩn Headshot, tận dụng vật cản và chinh phục các đợt tấn công AI hoặc phối hợp Co-op cùng đồng đội.'}
            </p>

            <div className="mode-card">
              <div className="mode-icon">
                <Crosshair size={22} />
              </div>
              <div className="mode-copy">
                <small>CHẾ ĐỘ ĐÃ CHỌN</small>
                <b>
                  {onlineConnected
                    ? `CO-OP / ${onlineConfig?.room}`
                    : gameMode === 'waves'
                      ? 'CHIẾN DỊCH THEO ĐỢT (WAVE)'
                      : 'HUẤN LUYỆN TỰ DO'}
                </b>
                <span>
                  {onlineConnected
                    ? `Phối hợp tối đa 8 người · ${onlineConfig?.mode === 'waves' ? 'Theo đợt Wave' : 'Tự do'}`
                    : gameMode === 'waves'
                      ? 'Độ khó tăng dần mỗi đợt · Rusher & Titan Boss'
                      : 'Mục tiêu xuất hiện liên tục · Luyện phản xạ & vũ khí'}
                </span>
              </div>
              <span className="mode-check">✓</span>
            </div>

            {!onlineConnected && (
              <>
                <div className="difficulty-selector">
                  <span>CHẾ ĐỘ</span>
                  {(
                    [
                      ['waves', 'ĐỢT WAVE'],
                      ['endless', 'TỰ DO'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      disabled={status === 'paused'}
                      className={gameMode === value ? 'selected' : ''}
                      onClick={() => {
                        gameModeRef.current = value;
                        setGameMode(value);
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="difficulty-selector">
                  <span>ĐỘ KHÓ</span>
                  {(
                    [
                      ['easy', 'DỄ'],
                      ['normal', 'THƯỜNG'],
                      ['hard', 'KHÓ'],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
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
              </>
            )}

            <div className="actions">
              <button
                className="start-button"
                onClick={() => gameRef.current?.start()}
                disabled={webglError}
              >
                <span>
                  {status === 'paused'
                    ? 'TIẾP TỤC'
                    : status === 'gameover'
                      ? 'CHƠI LẠI'
                      : 'BẮT ĐẦU HUẤN LUYỆN'}
                </span>
                <span className="arrow">↗</span>
              </button>
              <button
                className="fullscreen-button"
                onClick={() => setSettingsOpen(true)}
                title="Cài đặt chuột, FOV & tâm ngắm"
              >
                <Sliders size={18} />
              </button>
              <button
                className="fullscreen-button"
                onClick={() => gameRef.current?.fullscreen()}
                title="Bật / tắt toàn màn hình"
              >
                <Maximize size={18} />
              </button>
            </div>

            <div className="intro-bottom">
              <div className="offline-note">
                <span /> 3 VŨ KHÍ · HEADSHOT · OFFLINE &amp; CO-OP
              </div>
              {status !== 'paused' && (
                <button className="score-open" onClick={() => setOnlineOpen(true)}>
                  <Users size={14} /> PHÒNG ONLINE ↗
                </button>
              )}
              <button className="score-open" onClick={() => setScoresOpen(true)}>
                <Trophy size={14} /> THÀNH TÍCH ↗
              </button>
            </div>

            {notice && <div className="notice">{notice}</div>}
            {webglError && (
              <div className="notice">
                Không thể khởi tạo WebGL. Hãy bật tăng tốc phần cứng hoặc thử trình duyệt khác.
              </div>
            )}
          </div>

          <div className="environment-tag">
            <span className="tag-cross">✳</span>
            <div>
              <small>ĐỊA ĐIỂM HUẤN LUYỆN</small>
              <b>THE PROVING GROUND</b>
              <span>SECTOR 07 — MÔ PHỎNG CHIẾN THUẬT</span>
            </div>
          </div>
          <div className="coordinates">
            35° 41&apos; 22.8&quot; N
            <br />
            139° 41&apos; 30.1&quot; E
          </div>
        </div>
      )}

      {onlineOpen && (
        <OnlinePanel
          connected={onlineConnected}
          config={onlineConfig}
          defaultName={settings.agentName}
          defaultDifficulty={difficulty}
          defaultMode={gameMode}
          onConnect={connectOnline}
          onDisconnect={disconnectOnline}
          onNameChange={nextName => updateSettings({ ...settings, agentName: nextName })}
          onClose={() => setOnlineOpen(false)}
        />
      )}

      {scoresOpen && (
        <ScorePanel
          latest={status === 'gameover' ? latestScore : null}
          defaultName={settings.agentName}
          onlineConfig={onlineConfig}
          onNameChange={nextName => updateSettings({ ...settings, agentName: nextName })}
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
            <Keyboard size={17} />
            <span>
              <b>WASD / SPACE / C</b>
              <small>DI CHUYỂN · NHẢY · NGỒI</small>
            </span>
          </div>
          <div>
            <MousePointer2 size={16} />
            <span>
              <b>CHUỘT TRÁI / PHẢI</b>
              <small>BẮN &amp; NGẮM ADS</small>
            </span>
          </div>
          <div>
            <span className="key-icon">1-3</span>
            <span>
              <b>PHÍM 1 · 2 · 3</b>
              <small>ĐỔI VŨ KHÍ</small>
            </span>
          </div>
          <div>
            <span className="key-icon">R/Q</span>
            <span>
              <b>NẠP ĐẠN / MÁU</b>
              <small>[E] CỨU ĐỒNG ĐỘI</small>
            </span>
          </div>
        </div>
        <div className="bottom-right">
          <Headphones size={16} />
          <span>ĐEO TAI NGHE ĐỂ CẢM NHẬN ÂM THANH 3D</span>
          <i />{' '}
          <b>
            <Zap size={13} /> AIMFORGE ENGINE 2.0
          </b>
        </div>
      </footer>

      {!settings.touchControls && !touchDismissed && (
        <div className="mobile-warning">
          <Activity size={22} />
          <b>THIẾT BỊ MÀN HÌNH CẢM ỨNG</b>
          <span>
            AimForge tối ưu nhất với chuột &amp; bàn phím, hoặc bạn có thể bật bộ điều khiển cảm ứng
            ảo ngay bên dưới.
          </span>
          <div className="mobile-warning-actions">
            <button
              type="button"
              className="online-action"
              onClick={() => {
                updateSettings({ ...settings, touchControls: true });
                setTouchDismissed(true);
              }}
            >
              BẬT ĐIỀU KHIỂN CẢM ỨNG &amp; CHƠI NGAY
            </button>
            <button
              type="button"
              className="online-action secondary"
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
