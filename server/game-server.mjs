import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import {
  BOT_SPAWNS,
  CROUCH_EYE_HEIGHT,
  PLAYER_SPAWNS,
  STAND_EYE_HEIGHT,
  blockedByCover,
  clamp,
  collides,
  isFiniteNumber,
  steerTowardTarget,
} from '../src/shared/arena.ts';
import {
  WEAPONS,
  computeDamage,
  computePelletDirections,
  intersectBotHitbox,
  isWeaponId,
} from '../src/shared/weapons.ts';
import {
  BOT_SPECS,
  DIFFICULTY_TUNING,
  buildWaveRoster,
  isDifficulty,
  isGameMode,
  pickEndlessBotKind,
} from '../src/shared/bots.ts';

const send = (socket, data) => {
  if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(data));
};

function broadcastRoom(room, data, excludeId = null) {
  for (const p of room.players.values()) {
    if (p.id !== excludeId) send(p.ws, data);
  }
}

function createBotEntity(id, kind = 'striker') {
  const spec = BOT_SPECS[kind];
  const [x, z] = BOT_SPAWNS[id % BOT_SPAWNS.length];
  return {
    id,
    kind,
    x,
    z,
    health: spec.maxHealth,
    maxHealth: spec.maxHealth,
    respawn: 0,
    cooldown: 1 + Math.random() * 2.5,
    phase: Math.random() * 10,
  };
}

function initRoomBots(mode, playerCount = 1) {
  if (mode === 'waves') {
    const roster = buildWaveRoster(1, playerCount);
    const activeKinds = roster.slice(0, 6);
    const waveQueue = roster.slice(6);
    return {
      bots: activeKinds.map((kind, id) => createBotEntity(id, kind)),
      wave: 1,
      waveQueue,
      waveTotal: roster.length,
      nextWaveAt: 0,
      spawnCounter: activeKinds.length,
    };
  }
  return {
    bots: Array.from({ length: 6 }, (_, id) => createBotEntity(id, 'striker')),
    wave: 1,
    waveQueue: [],
    waveTotal: 0,
    nextWaveAt: 0,
    spawnCounter: 6,
  };
}

export function createGameServer({
  dataDir = process.env.DATA_DIR || '.data',
  allowedOrigins = process.env.ALLOWED_ORIGINS || '*',
} = {}) {
  const rooms = new Map();
  const clients = new Set();
  const file = path.resolve(dataDir, 'online-history.json');
  const allow = origin =>
    allowedOrigins === '*' ||
    (origin &&
      allowedOrigins
        .split(',')
        .map(x => x.trim())
        .includes(origin));

  let history = [];
  let loaded = false;
  let writes = Promise.resolve();

  const ready = (async () => {
    try {
      const value = JSON.parse(await readFile(file, 'utf8'));
      if (Array.isArray(value)) history = value.slice(-500);
    } catch (e) {
      if (e.code !== 'ENOENT') console.error('Không thể đọc lịch sử:', e.message);
    }
    loaded = true;
  })();

  function buildSelfSnapshot(p, now) {
    return {
      health: p.health,
      ammo: p.ammos[p.weapon],
      weapon: p.weapon,
      ammos: { ...p.ammos },
      medkits: p.medkits,
      kills: p.kills,
      shots: p.shots,
      hits: p.hits,
      headshots: p.headshots,
      time: Math.floor((now - p.started) / 1000),
      reloading: !!p.reloadAt,
      downed: p.downed,
      bleedout: p.downed ? Math.max(0, Math.ceil((p.bleedoutUntil - now) / 1000)) : 0,
      x: p.x,
      z: p.z,
    };
  }

  function saveRound(p, room) {
    if (p.saved || !p.started || !loaded) return;
    p.saved = true;
    const record = {
      name: p.name,
      room: p.room,
      kills: p.kills,
      shots: p.shots,
      hits: p.hits,
      headshots: p.headshots,
      wave: room?.wave || 1,
      mode: room?.mode || 'endless',
      difficulty: room?.difficulty || 'normal',
      time: Math.round((Date.now() - p.started) / 1000),
      date: new Date().toISOString(),
      result: p.health <= 0 ? 'defeated' : 'left',
    };
    history.push(record);
    if (history.length > 500) history = history.slice(-500);
    const snapshot = JSON.stringify(history);
    writes = writes
      .then(async () => {
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file + '.tmp', snapshot);
        await rename(file + '.tmp', file);
      })
      .catch(e => console.error('Không thể lưu lịch sử:', e.message));
  }

  function defeatPlayer(p, room, now) {
    p.downed = false;
    p.health = 0;
    saveRound(p, room);
    send(p.ws, { type: 'defeated', self: buildSelfSnapshot(p, now) });
  }

  const server = http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    if (origin && !allow(origin)) {
      res.writeHead(403);
      return res.end('Origin not allowed');
    }
    res.setHeader(
      'Access-Control-Allow-Origin',
      allowedOrigins === '*' ? '*' : origin || allowedOrigins.split(',')[0].trim(),
    );
    res.setHeader('Vary', 'Origin');
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'OPTIONS') {
      res.writeHead(204, { 'Access-Control-Allow-Methods': 'GET, OPTIONS' });
      return res.end();
    }
    if (req.method !== 'GET') {
      res.writeHead(405);
      return res.end();
    }
    const url = new URL(req.url, 'http://game.local');
    if (url.pathname === '/') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(
        JSON.stringify({
          service: 'AimForge co-op',
          version: '2.0.0',
          websocket: '/multiplayer',
          health: '/health',
          scores: '/api/online-scores',
        }),
      );
    }
    if (url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ ok: true, rooms: rooms.size, clients: clients.size }));
    }
    if (url.pathname === '/api/online-scores') {
      await ready;
      const name = (url.searchParams.get('name') || '').trim().slice(0, 16).toLowerCase();
      const matching = name ? history.filter(item => item.name.toLowerCase() === name) : history;
      const scores =
        url.searchParams.get('sort') === 'recent'
          ? [...matching].reverse()
          : [...matching].sort(
              (a, b) =>
                b.kills - a.kills ||
                b.hits / Math.max(1, b.shots) - a.hits / Math.max(1, a.shots),
            );
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify(scores.slice(0, 50)));
    }
    res.writeHead(404);
    res.end();
  });

  const wss = new WebSocketServer({ noServer: true, maxPayload: 2048 });
  server.on('upgrade', (req, socket, head) => {
    if (
      new URL(req.url, 'http://game.local').pathname !== '/multiplayer' ||
      !allow(req.headers.origin) ||
      clients.size >= 200
    ) {
      socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
      socket.destroy();
      return;
    }
    wss.handleUpgrade(req, socket, head, ws => wss.emit('connection', ws, req));
  });

  wss.on('connection', ws => {
    clients.add(ws);
    let player = null;
    let messages = 0;
    let windowStart = Date.now();
    ws.alive = true;
    ws.on('pong', () => {
      ws.alive = true;
    });

    ws.on('message', raw => {
      const now = Date.now();
      if (now - windowStart > 1000) {
        messages = 0;
        windowStart = now;
      }
      if (++messages > 50) return ws.close(1008, 'Rate limit');

      let msg;
      try {
        msg = JSON.parse(raw.toString());
      } catch {
        return;
      }
      if (!msg || typeof msg !== 'object') return;

      if (msg.type === 'ping' && isFiniteNumber(msg.t)) {
        return send(ws, { type: 'pong', t: msg.t });
      }

      if (msg.type === 'join' && !player) {
        const roomName = typeof msg.room === 'string' ? msg.room.trim().toUpperCase() : '';
        const name = typeof msg.name === 'string' ? msg.name.trim().slice(0, 16) : '';
        if (!/^[A-Z0-9_-]{1,16}$/.test(roomName) || !name || !loaded) {
          return send(ws, {
            type: 'error',
            message: 'Tên hoặc mã phòng không hợp lệ, hoặc máy chủ đang khởi động.',
          });
        }
        if (!rooms.has(roomName)) {
          if (rooms.size >= 100) {
            return send(ws, { type: 'error', message: 'Máy chủ đã đầy.' });
          }
          const difficulty = isDifficulty(msg.difficulty) ? msg.difficulty : 'normal';
          const mode = isGameMode(msg.mode) ? msg.mode : 'endless';
          const init = initRoomBots(mode, 1);
          rooms.set(roomName, {
            name: roomName,
            difficulty,
            mode,
            players: new Map(),
            pickups: [],
            pickupSeq: 1,
            ...init,
          });
        }
        const roomState = rooms.get(roomName);
        if (roomState.players.size >= 8) {
          return send(ws, { type: 'error', message: 'Phòng đã đầy (8 người).' });
        }
        const used = new Set([...roomState.players.values()].map(p => p.spawn));
        const spawn = PLAYER_SPAWNS.findIndex((_, i) => !used.has(i));
        const [x, z] = PLAYER_SPAWNS[spawn >= 0 ? spawn : 0];
        player = {
          id: randomUUID(),
          ws,
          name,
          room: roomName,
          spawn,
          x,
          y: STAND_EYE_HEIGHT,
          z,
          yaw: 0,
          pitch: 0,
          health: 100,
          downed: false,
          bleedoutUntil: 0,
          weapon: 'rifle',
          ammos: {
            rifle: WEAPONS.rifle.magazine,
            shotgun: WEAPONS.shotgun.magazine,
            dmr: WEAPONS.dmr.magazine,
          },
          shotIndex: 0,
          medkits: 3,
          kills: 0,
          shots: 0,
          hits: 0,
          headshots: 0,
          started: now,
          lastMove: now,
          lastShot: 0,
          reloadAt: 0,
          saved: false,
        };
        roomState.players.set(player.id, player);
        send(ws, {
          type: 'joined',
          id: player.id,
          x,
          z,
          room: roomName,
          difficulty: roomState.difficulty,
          mode: roomState.mode,
          wave: roomState.wave,
        });
      } else if (msg.type === 'leave' && player) {
        const room = rooms.get(player.room);
        saveRound(player, room);
        room?.players.delete(player.id);
        if (room && room.players.size === 0) rooms.delete(player.room);
        else if (room) {
          const standing = [...room.players.values()].filter(p => p.health > 0 && !p.downed);
          if (standing.length === 0) {
            for (const p of room.players.values()) {
              if (p.downed) defeatPlayer(p, room, now);
            }
          }
        }
        player = null;
      } else if (player && (player.health > 0 || player.downed)) {
        const room = rooms.get(player.room);
        if (!room) return;

        if (msg.type === 'move' && [msg.x, msg.z, msg.yaw, msg.pitch].every(isFiniteNumber)) {
          const dt = clamp((now - player.lastMove) / 1000, 0, 0.25);
          player.lastMove = now;
          const maxSpeed = player.downed ? 2.4 : 9.2;
          const dx = msg.x - player.x;
          const dz = msg.z - player.z;
          const length = Math.hypot(dx, dz);
          const limit = maxSpeed * dt + 0.22;
          if (length <= limit && !collides(msg.x, msg.z)) {
            player.x = msg.x;
            player.z = msg.z;
          }
          if (isFiniteNumber(msg.y)) {
            player.y = clamp(
              msg.y,
              CROUCH_EYE_HEIGHT - 0.1,
              player.downed ? CROUCH_EYE_HEIGHT : STAND_EYE_HEIGHT + 1.85,
            );
          }
          player.yaw = clamp(msg.yaw, -100000, 100000);
          player.pitch = clamp(msg.pitch, -1.35, 1.35);

          // Check supply pickup collection for standing players.
          if (!player.downed && player.health > 0 && room.pickups.length > 0) {
            for (let i = room.pickups.length - 1; i >= 0; i--) {
              const item = room.pickups[i];
              if (Math.hypot(player.x - item.x, player.z - item.z) <= 1.65) {
                room.pickups.splice(i, 1);
                if (item.kind === 'medkit') {
                  if (player.medkits < 5) player.medkits++;
                  else player.health = Math.min(100, player.health + 25);
                } else {
                  player.ammos = {
                    rifle: WEAPONS.rifle.magazine,
                    shotgun: WEAPONS.shotgun.magazine,
                    dmr: WEAPONS.dmr.magazine,
                  };
                  player.reloadAt = 0;
                  player.health = Math.min(100, player.health + 15);
                }
                send(ws, { type: 'pickup', kind: item.kind });
              }
            }
          }
        } else if (!player.downed && player.health > 0) {
          if (msg.type === 'weapon' && isWeaponId(msg.weapon) && msg.weapon !== player.weapon) {
            player.weapon = msg.weapon;
            player.reloadAt = 0;
          } else if (msg.type === 'reload') {
            const spec = WEAPONS[player.weapon];
            if (!player.reloadAt && player.ammos[player.weapon] < spec.magazine) {
              player.reloadAt = now + Math.round(spec.reloadSec * 1000);
            }
          } else if (msg.type === 'heal' && player.medkits > 0 && player.health < 100) {
            player.medkits--;
            player.health = Math.min(100, player.health + 35);
          } else if (msg.type === 'revive') {
            let target = null;
            let bestDist = 3.6;
            for (const ally of room.players.values()) {
              if (ally.id === player.id || !ally.downed) continue;
              const d = Math.hypot(ally.x - player.x, ally.z - player.z);
              if (d <= bestDist) {
                bestDist = d;
                target = ally;
              }
            }
            if (target) {
              target.downed = false;
              target.health = 50;
              target.bleedoutUntil = 0;
              send(target.ws, { type: 'revived', by: player.name, health: 50 });
            }
          } else if (msg.type === 'shoot' && [msg.yaw, msg.pitch].every(isFiniteNumber)) {
            if (isWeaponId(msg.weapon) && msg.weapon !== player.weapon) {
              player.weapon = msg.weapon;
              player.reloadAt = 0;
            }
            const spec = WEAPONS[player.weapon];
            const cooldownMs = Math.round(spec.cooldownSec * 1000);
            if (
              now - player.lastShot < cooldownMs - 10 ||
              player.reloadAt ||
              player.ammos[player.weapon] <= 0
            ) {
              return;
            }
            player.lastShot = now;
            player.shots++;
            player.ammos[player.weapon]--;
            if (player.ammos[player.weapon] <= 0) {
              player.reloadAt = now + Math.round(spec.reloadSec * 1000);
            }

            const yaw = clamp(msg.yaw, -100000, 100000);
            const pitch = clamp(msg.pitch, -1.35, 1.35);
            const from = [player.x, player.y, player.z];
            const rays = computePelletDirections(yaw, pitch, spec, Boolean(msg.ads), player.shotIndex++);

            let landedAny = false;
            let landedHeadshot = false;
            let totalDamage = 0;
            let primaryBotId = -1;
            let killedAny = false;
            let primaryEnd = null;

            for (const dir of rays) {
              let closestBot = null;
              let bestDist = spec.maxRange;
              let hitZone = 'body';

              for (const bot of room.bots) {
                if (bot.health <= 0) continue;
                const botSpec = BOT_SPECS[bot.kind] || BOT_SPECS.striker;
                const hit = intersectBotHitbox(from, dir, bot.x, bot.z, botSpec.scale, bestDist);
                if (hit && !blockedByCover(from, dir, hit.distance)) {
                  closestBot = bot;
                  bestDist = hit.distance;
                  hitZone = hit.zone;
                }
              }

              const traceDist = closestBot ? bestDist : Math.min(spec.maxRange, 45);
              if (!primaryEnd) {
                primaryEnd = [
                  Number((from[0] + dir[0] * traceDist).toFixed(2)),
                  Number((from[1] + dir[1] * traceDist).toFixed(2)),
                  Number((from[2] + dir[2] * traceDist).toFixed(2)),
                ];
              }

              if (closestBot) {
                const dmg = computeDamage(spec.damage, hitZone);
                closestBot.health = Math.max(0, closestBot.health - dmg);
                landedAny = true;
                if (hitZone === 'head') landedHeadshot = true;
                totalDamage += dmg;
                primaryBotId = closestBot.id;

                if (closestBot.health <= 0) {
                  killedAny = true;
                  player.kills++;
                  const botSpec = BOT_SPECS[closestBot.kind] || BOT_SPECS.striker;
                  if (room.pickups.length < 6 && Math.random() < botSpec.dropChance) {
                    room.pickups.push({
                      id: room.pickupSeq++,
                      kind: Math.random() < 0.55 ? 'medkit' : 'ammo',
                      x: Number(closestBot.x.toFixed(2)),
                      z: Number(closestBot.z.toFixed(2)),
                    });
                  }
                  if (room.mode === 'waves') {
                    closestBot.respawn = room.waveQueue.length > 0 ? now + 1400 : 0;
                  } else {
                    closestBot.respawn = now + 3000;
                  }
                }
              }
            }

            if (primaryEnd) {
              broadcastRoom(
                room,
                {
                  type: 'tracer',
                  from: [
                    Number(from[0].toFixed(2)),
                    Number((from[1] - 0.12).toFixed(2)),
                    Number(from[2].toFixed(2)),
                  ],
                  to: primaryEnd,
                  color: spec.tracerColor,
                  actor: player.id,
                },
                player.id,
              );
            }

            if (landedAny) {
              player.hits++;
              if (landedHeadshot) player.headshots++;
              send(ws, {
                type: 'hit',
                bot: primaryBotId,
                killed: killedAny,
                headshot: landedHeadshot,
                damage: totalDamage,
              });
            }
          }
        }
      }
    });

    ws.on('close', () => {
      clients.delete(ws);
      if (!player) return;
      const room = rooms.get(player.room);
      saveRound(player, room);
      room?.players.delete(player.id);
      if (room && room.players.size === 0) {
        rooms.delete(player.room);
      } else if (room) {
        const now = Date.now();
        const standing = [...room.players.values()].filter(p => p.health > 0 && !p.downed);
        if (standing.length === 0) {
          for (const p of room.players.values()) {
            if (p.downed) defeatPlayer(p, room, now);
          }
        }
      }
    });
    ws.on('error', () => {});
  });

  let previous = Date.now();
  let snapshotAt = 0;

  const tick = setInterval(() => {
    const now = Date.now();
    const dt = clamp((now - previous) / 1000, 0, 0.1);
    previous = now;

    for (const room of rooms.values()) {
      const diff = DIFFICULTY_TUNING[room.difficulty] || DIFFICULTY_TUNING.normal;

      // Process reloads and bleedout timers.
      for (const p of room.players.values()) {
        if (p.reloadAt && now >= p.reloadAt) {
          p.reloadAt = 0;
          p.ammos[p.weapon] = WEAPONS[p.weapon].magazine;
        }
        if (p.downed && now >= p.bleedoutUntil) {
          defeatPlayer(p, room, now);
        }
      }

      const standing = [...room.players.values()].filter(p => p.health > 0 && !p.downed);

      // Wave progression check in 'waves' mode.
      if (room.mode === 'waves') {
        const aliveBots = room.bots.filter(b => b.health > 0).length;
        if (aliveBots === 0 && room.waveQueue.length === 0) {
          if (!room.nextWaveAt) {
            room.nextWaveAt = now + 2400;
          } else if (now >= room.nextWaveAt) {
            room.nextWaveAt = 0;
            room.wave++;
            const activePlayers = [...room.players.values()].filter(p => !p.saved).length || 1;
            const roster = buildWaveRoster(room.wave, activePlayers);
            const activeKinds = roster.slice(0, 6);
            room.waveQueue = roster.slice(6);
            room.waveTotal = roster.length;
            room.bots = activeKinds.map((kind, id) => createBotEntity(id, kind));

            // Auto-revive downed allies and grant +1 medkit on wave clear!
            for (const p of room.players.values()) {
              if (p.saved) continue;
              if (p.downed) {
                p.downed = false;
                p.health = 50;
                p.bleedoutUntil = 0;
                send(p.ws, { type: 'revived', by: 'ĐỢT MỚI', health: 50 });
              } else if (p.health > 0) {
                p.medkits = Math.min(5, p.medkits + 1);
              }
            }
            broadcastRoom(room, { type: 'wave', wave: room.wave, total: roster.length });
          }
        }
      }

      for (const bot of room.bots) {
        if (bot.health <= 0) {
          if (bot.respawn > 0 && now >= bot.respawn) {
            let nextKind = 'striker';
            if (room.mode === 'waves') {
              if (room.waveQueue.length === 0) {
                bot.respawn = 0;
                continue;
              }
              nextKind = room.waveQueue.shift();
            } else {
              nextKind = pickEndlessBotKind(room.spawnCounter++);
            }
            const spec = BOT_SPECS[nextKind];
            const [sx, sz] = BOT_SPAWNS[(bot.id + room.spawnCounter) % BOT_SPAWNS.length];
            bot.kind = nextKind;
            bot.x = sx;
            bot.z = sz;
            bot.health = spec.maxHealth;
            bot.maxHealth = spec.maxHealth;
            bot.respawn = 0;
            bot.cooldown = 1.6;
          }
          continue;
        }

        if (!standing.length) continue;
        const botSpec = BOT_SPECS[bot.kind] || BOT_SPECS.striker;
        const target = standing.reduce((a, b) =>
          Math.hypot(a.x - bot.x, a.z - bot.z) < Math.hypot(b.x - bot.x, b.z - bot.z) ? a : b,
        );
        const dx = target.x - bot.x;
        const dz = target.z - bot.z;
        const dist = Math.hypot(dx, dz) || 1;

        if (dist > botSpec.stopDistance) {
          const [vx, vz] = steerTowardTarget(
            bot.x,
            bot.z,
            target.x,
            target.z,
            0.6,
            bot.id % 2 === 0 ? 1 : -1,
          );
          const step = botSpec.speed * diff.speedMult * dt;
          const nx = bot.x + vx * step;
          const nz = bot.z + vz * step;
          if (!collides(nx, bot.z, 0.6)) bot.x = nx;
          if (!collides(bot.x, nz, 0.6)) bot.z = nz;
        }

        bot.cooldown -= dt;
        if (dist < botSpec.fireRange && bot.cooldown <= 0) {
          bot.cooldown =
            (botSpec.cooldownBase + Math.random() * botSpec.cooldownJitter) * diff.cooldownMult;
          const fromY = 1.5 * botSpec.scale;
          const targetY = target.y - 0.12;
          const dy = targetY - fromY;
          const len3d = Math.hypot(dx, dy, dz) || 1;
          const dir = [dx / len3d, dy / len3d, dz / len3d];

          if (!blockedByCover([bot.x, fromY, bot.z], dir, len3d)) {
            const dmg = Math.max(1, Math.round(botSpec.damage * diff.damageMult));
            target.health = Math.max(0, target.health - dmg);
            broadcastRoom(room, {
              type: 'tracer',
              from: [Number(bot.x.toFixed(2)), Number(fromY.toFixed(2)), Number(bot.z.toFixed(2))],
              to: [
                Number(target.x.toFixed(2)),
                Number(targetY.toFixed(2)),
                Number(target.z.toFixed(2)),
              ],
              color: '#ff956c',
            });

            if (target.health <= 0) {
              const otherStanding = standing.filter(p => p.id !== target.id && p.health > 0 && !p.downed);
              if (otherStanding.length > 0) {
                target.downed = true;
                target.bleedoutUntil = now + 25000;
                send(target.ws, { type: 'damage', health: 0, downed: true });
              } else {
                // Squad wipe or solo player defeated.
                send(target.ws, { type: 'damage', health: 0, downed: false });
                defeatPlayer(target, room, now);
                for (const ally of room.players.values()) {
                  if (ally.downed) defeatPlayer(ally, room, now);
                }
              }
            } else {
              send(target.ws, { type: 'damage', health: target.health, downed: false });
            }
          }
        }
      }

      if (now - snapshotAt >= 100) {
        const bots = room.bots.map(b => ({
          id: b.id,
          kind: b.kind,
          x: b.x,
          z: b.z,
          health: b.health,
          maxHealth: b.maxHealth,
        }));
        const players = [...room.players.values()].map(p => ({
          id: p.id,
          name: p.name,
          x: p.x,
          y: p.y,
          z: p.z,
          yaw: p.yaw,
          health: p.health,
          kills: p.kills,
          downed: p.downed,
          bleedout: p.downed ? Math.max(0, Math.ceil((p.bleedoutUntil - now) / 1000)) : 0,
          weapon: p.weapon,
        }));
        const remaining =
          room.mode === 'waves'
            ? room.bots.filter(b => b.health > 0).length + room.waveQueue.length
            : room.bots.filter(b => b.health > 0).length;

        for (const p of room.players.values()) {
          send(p.ws, {
            type: 'snapshot',
            bots,
            players,
            pickups: room.pickups,
            wave: room.wave,
            remaining,
            mode: room.mode,
            difficulty: room.difficulty,
            self: buildSelfSnapshot(p, now),
          });
        }
      }
    }
    if (now - snapshotAt >= 100) snapshotAt = now;
  }, 50);

  const heartbeat = setInterval(() => {
    for (const ws of clients) {
      if (!ws.alive) {
        ws.terminate();
        continue;
      }
      ws.alive = false;
      ws.ping();
    }
  }, 30000);

  server.on('close', () => {
    clearInterval(tick);
    clearInterval(heartbeat);
    for (const ws of clients) ws.terminate();
    wss.close();
  });

  return { server, ready, flush: () => writes };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const { server, ready } = createGameServer();
  const port = Number(process.env.PORT || 4000);
  await ready;
  server.listen(port, '0.0.0.0', () =>
    console.log(`AimForge multiplayer listening on 0.0.0.0:${port}`),
  );
}
