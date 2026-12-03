import * as THREE from 'three';
import { COVER_BLOCKS } from '../shared/arena.ts';
import { BOT_SPECS, type BotKind, type PickupData } from '../shared/bots.ts';
import type { HitboxZone, WeaponId } from '../shared/weapons.ts';
import type { GraphicsQuality } from '../lib/settings.ts';

export type BotActor = {
  index: number;
  kind: BotKind;
  group: THREE.Group;
  body: THREE.Mesh;
  armorMeshes: THREE.Mesh[];
  glowMeshes: THREE.Mesh[];
  crest: THREE.Mesh;
  limbs: THREE.Mesh[];
  health: number;
  maxHealth: number;
  speed: number;
  phase: number;
  cooldown: number;
  dead: boolean;
  hitFlash: number;
  deathAt: number;
};

export type RemoteAvatar = {
  id: string;
  group: THREE.Group;
  labelSprite: THREE.Sprite;
  labelCanvas: HTMLCanvasElement;
  lastLabelKey: string;
  x: number;
  z: number;
  yaw: number;
  downed: boolean;
};

type TracerItem = { line: THREE.Line; life: number; maxLife: number };
type SparkItem = { mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number };
type PickupVisual = { id: number; kind: 'medkit' | 'ammo'; group: THREE.Group };

function drawTeammateBadge(
  canvas: HTMLCanvasElement,
  name: string,
  health: number,
  downed: boolean,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Background plate
  ctx.fillStyle = downed ? 'rgba(48, 14, 14, 0.88)' : 'rgba(10, 24, 20, 0.84)';
  ctx.strokeStyle = downed ? '#ff7b66' : '#8fffe1';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, w - 8, h - 8);
  ctx.fillRect(4, 4, w - 8, h - 8);

  // Agent name or downed alert
  ctx.font = 'bold 24px Barlow, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = downed ? '#ffb4a2' : '#e8fff2';
  const label = downed ? `⚠ ${name} · CẦN CỨU` : name;
  ctx.fillText(label.slice(0, 22), w / 2, 34);

  // Health bar track
  const barX = 22;
  const barY = 46;
  const barW = w - 44;
  const barH = 11;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.fillRect(barX, barY, barW, barH);

  const pct = downed ? 1 : Math.max(0, Math.min(1, health / 100));
  ctx.fillStyle = downed ? '#ff6448' : health > 35 ? '#9ef8c6' : '#ffad66';
  ctx.fillRect(barX, barY, Math.round(barW * pct), barH);
}

export function createArenaWorld(mount: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(mount.clientWidth, mount.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#1a292d');
  scene.fog = new THREE.FogExp2('#243638', 0.023);

  const camera = new THREE.PerspectiveCamera(
    72,
    mount.clientWidth / mount.clientHeight,
    0.08,
    115,
  );
  camera.position.set(0, 1.7, 22);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  scene.add(new THREE.HemisphereLight('#c4e7de', '#293338', 2.0));
  const sun = new THREE.DirectionalLight('#e0e8d3', 2.8);
  sun.position.set(-15, 35, 15);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -35;
  sun.shadow.camera.right = 35;
  sun.shadow.camera.top = 35;
  sun.shadow.camera.bottom = -35;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);

  const disposableMaterials: THREE.Material[] = [];
  const disposableGeometries: THREE.BufferGeometry[] = [];

  const mat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.82, ...extra });
    disposableMaterials.push(m);
    return m;
  };

  const groundMat = mat('#404d49');
  const wallMat = mat('#354441');
  const darkMat = mat('#202d2c');
  const trimMat = mat('#81958a');
  const lineMat = mat('#74847a');
  const orange = mat('#e0ad63', { emissive: '#9c5a1c', emissiveIntensity: 0.35 });
  const teal = mat('#8fffe1', { emissive: '#59f6c6', emissiveIntensity: 2 });
  const cyanGlow = mat('#8be8ff', { emissive: '#35c9ff', emissiveIntensity: 2.1 });
  const gunDark = mat('#172321', { metalness: 0.55, roughness: 0.4 });
  const gunLight = mat('#586c61', { metalness: 0.5, roughness: 0.45 });
  const friendlyMat = mat('#9eeac4', { emissive: '#165e42', emissiveIntensity: 0.5 });
  const medkitMat = mat('#9dfcc5', { emissive: '#25c26e', emissiveIntensity: 1.4 });
  const ammoMat = mat('#93e7ff', { emissive: '#2295d4', emissiveIntensity: 1.4 });

  const obstacleMeshes: THREE.Mesh[] = [];

  function box(
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = scene,
    isSolidObstacle = false,
  ): THREE.Mesh {
    const geometry = new THREE.BoxGeometry(w, h, d);
    disposableGeometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (isSolidObstacle) obstacleMeshes.push(mesh);
    return mesh;
  }

  // Arena floor & grid seams
  box(58, 0.4, 58, groundMat, 0, -0.25, 0, scene, true);
  for (let i = -24; i <= 24; i += 6) {
    box(0.025, 0.012, 54, lineMat, i, -0.035, 0);
    box(54, 0.012, 0.025, lineMat, 0, -0.034, i);
  }

  // Perimeter walls
  for (const x of [-28, 28]) {
    box(1, 9, 58, wallMat, x, 4.5, 0, scene, true);
    box(0.12, 0.1, 55, teal, x * 0.98, 3.1, 0);
    for (let z = -24; z <= 24; z += 8) box(1.5, 10, 1.4, darkMat, x, 5, z, scene, true);
  }
  for (const z of [-28, 28]) {
    box(58, 9, 1, wallMat, 0, 4.5, z, scene, true);
    box(55, 0.1, 0.12, teal, 0, 3.1, z * 0.98);
    for (let x = -24; x <= 24; x += 8) box(1.4, 10, 1.5, darkMat, x, 5, z, scene, true);
  }

  // Distant industrial skyline
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const r = 38 + (i % 3) * 5;
    const height = 12 + (i % 5) * 4;
    box(
      5 + (i % 3),
      height,
      5,
      i % 2 ? darkMat : wallMat,
      Math.sin(a) * r,
      height / 2 - 1,
      Math.cos(a) * r,
    );
  }

  // Tactical cover blocks (shared geometry with server)
  for (const c of COVER_BLOCKS) {
    box(c.w, c.h, c.d, darkMat, c.x, c.h / 2, c.z, scene, true);
    box(c.w + 0.12, 0.12, c.d + 0.12, trimMat, c.x, c.h + 0.02, c.z);
    box(c.w * 0.55, 0.09, 0.04, orange, c.x, c.h * 0.65, c.z + c.d / 2 + 0.025);
    for (const side of [-1, 1]) {
      box(
        0.1,
        c.h * 0.8,
        0.08,
        trimMat,
        c.x + side * (c.w / 2 - 0.25),
        c.h / 2,
        c.z + c.d / 2 + 0.04,
      );
    }
  }

  // Central landing pad rings
  const ringGeo = new THREE.RingGeometry(4.4, 4.47, 64);
  const ringMat = new THREE.MeshBasicMaterial({ color: '#97c0a9', side: THREE.DoubleSide });
  disposableGeometries.push(ringGeo);
  disposableMaterials.push(ringMat);
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = -0.02;
  scene.add(ring);

  const innerRing = ring.clone();
  innerRing.scale.setScalar(0.75);
  scene.add(innerRing);

  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const mark = box(0.12, 0.018, 0.8, orange, Math.sin(a) * 4.1, -0.01, Math.cos(a) * 4.1);
    mark.rotation.y = a;
  }

  // First-person weapon mount + 3 distinct weapon viewmodels
  const weaponRig = new THREE.Group();
  weaponRig.position.set(0.42, -0.42, -0.83);
  weaponRig.rotation.set(-0.02, -0.08, -0.02);
  camera.add(weaponRig);

  // 1. Rifle (AEGIS-IX)
  const rifleGroup = new THREE.Group();
  box(0.24, 0.22, 0.78, gunDark, 0, 0, 0, rifleGroup);
  box(0.17, 0.11, 0.56, gunLight, 0, 0.14, -0.05, rifleGroup);
  box(0.12, 0.12, 0.48, gunDark, 0, 0.03, -0.56, rifleGroup);
  box(0.18, 0.15, 0.14, gunLight, 0, 0.03, -0.82, rifleGroup);
  box(0.1, 0.3, 0.14, gunDark, 0, -0.23, 0.15, rifleGroup).rotation.x = -0.3;
  box(0.07, 0.07, 0.22, teal, 0.12, 0.02, 0.05, rifleGroup);
  box(0.06, 0.07, 0.13, orange, 0, 0.24, 0.08, rifleGroup);
  weaponRig.add(rifleGroup);

  // 2. Shotgun (HYDRA-12)
  const shotgunGroup = new THREE.Group();
  shotgunGroup.visible = false;
  box(0.28, 0.24, 0.72, gunDark, 0, -0.01, 0.04, shotgunGroup);
  box(0.24, 0.13, 0.64, gunLight, 0, 0.08, -0.38, shotgunGroup);
  box(0.09, 0.09, 0.68, gunDark, -0.06, 0.05, -0.48, shotgunGroup);
  box(0.09, 0.09, 0.68, gunDark, 0.06, 0.05, -0.48, shotgunGroup);
  box(0.26, 0.14, 0.32, trimMat, 0, -0.05, -0.38, shotgunGroup);
  box(0.08, 0.06, 0.26, orange, 0.14, 0.03, 0.02, shotgunGroup);
  weaponRig.add(shotgunGroup);

  // 3. Marksman DMR (VORTEX-SR)
  const dmrGroup = new THREE.Group();
  dmrGroup.visible = false;
  box(0.21, 0.2, 0.86, gunDark, 0, -0.01, 0.02, dmrGroup);
  box(0.09, 0.09, 0.76, gunLight, 0, 0.03, -0.68, dmrGroup);
  box(0.14, 0.12, 0.12, cyanGlow, 0, 0.03, -1.04, dmrGroup);
  // Scope tube
  box(0.11, 0.11, 0.44, gunDark, 0, 0.23, -0.02, dmrGroup);
  box(0.13, 0.13, 0.07, gunLight, 0, 0.23, -0.24, dmrGroup);
  box(0.08, 0.08, 0.03, cyanGlow, 0, 0.23, 0.2, dmrGroup);
  weaponRig.add(dmrGroup);

  const weaponModels: Record<WeaponId, THREE.Group> = {
    rifle: rifleGroup,
    shotgun: shotgunGroup,
    dmr: dmrGroup,
  };

  const muzzle = new THREE.PointLight('#ffcf85', 0, 8.5);
  muzzle.position.set(0, 0.05, -0.98);
  weaponRig.add(muzzle);

  function setActiveWeaponModel(weapon: WeaponId): void {
    rifleGroup.visible = weapon === 'rifle';
    shotgunGroup.visible = weapon === 'shotgun';
    dmrGroup.visible = weapon === 'dmr';
  }

  // Bot pool & archetype styling
  const robotDark = mat('#253533', { metalness: 0.5, roughness: 0.5 });
  const bots: BotActor[] = [];
  const botHitboxMeshes: THREE.Object3D[] = [];

  function tagHitbox(mesh: THREE.Mesh, botIndex: number, zone: HitboxZone): THREE.Mesh {
    mesh.userData.botIndex = botIndex;
    mesh.userData.hitbox = zone;
    botHitboxMeshes.push(mesh);
    return mesh;
  }

  function createBotActor(x: number, z: number, index: number, kind: BotKind = 'striker'): BotActor {
    const spec = BOT_SPECS[kind];
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    scene.add(group);

    const armorMat = mat(spec.armorColor, { metalness: 0.45, roughness: 0.45 });
    const glowMat = mat(spec.glowColor, { emissive: spec.glowColor, emissiveIntensity: 2 });

    const body = tagHitbox(box(0.8, 0.9, 0.42, armorMat, 0, 1.37, 0, group), index, 'body');
    const core = tagHitbox(box(0.24, 0.2, 0.05, glowMat, 0, 1.42, 0.23, group), index, 'body');

    const head = tagHitbox(box(0.55, 0.5, 0.4, robotDark, 0, 2.08, 0, group), index, 'head');
    const visor = tagHitbox(box(0.42, 0.11, 0.04, glowMat, 0, 2.08, 0.22, group), index, 'head');
    const crest = tagHitbox(box(0.68, 0.14, 0.28, glowMat, 0, 2.4, 0, group), index, 'head');
    crest.visible = kind === 'heavy';

    const limbs: THREE.Mesh[] = [];
    const armorMeshes: THREE.Mesh[] = [body];
    for (const s of [-1, 1]) {
      limbs.push(
        tagHitbox(box(0.22, 0.77, 0.25, robotDark, s * 0.55, 1.32, 0, group), index, 'limb'),
      );
      armorMeshes.push(
        tagHitbox(box(0.3, 0.26, 0.34, armorMat, s * 0.55, 1.7, 0, group), index, 'limb'),
      );
      limbs.push(
        tagHitbox(box(0.25, 0.85, 0.3, robotDark, s * 0.22, 0.48, 0, group), index, 'limb'),
      );
      armorMeshes.push(
        tagHitbox(box(0.29, 0.18, 0.39, armorMat, s * 0.22, 0.12, 0.04, group), index, 'limb'),
      );
    }
    void head;

    const actor: BotActor = {
      index,
      kind,
      group,
      body,
      armorMeshes,
      glowMeshes: [core, visor, crest],
      crest,
      limbs,
      health: spec.maxHealth,
      maxHealth: spec.maxHealth,
      speed: spec.speed,
      phase: Math.random() * 7,
      cooldown: 1 + Math.random() * 2.5,
      dead: false,
      hitFlash: 0,
      deathAt: 0,
    };
    configureBotKind(actor, kind);
    bots.push(actor);
    return actor;
  }

  function configureBotKind(bot: BotActor, kind: BotKind): void {
    const spec = BOT_SPECS[kind];
    bot.kind = kind;
    bot.maxHealth = spec.maxHealth;
    bot.speed = spec.speed * (0.92 + (bot.index % 3) * 0.08);
    bot.group.scale.setScalar(spec.scale);
    bot.crest.visible = kind === 'heavy';
    for (const m of bot.armorMeshes) {
      (m.material as THREE.MeshStandardMaterial).color.set(spec.armorColor);
    }
    for (const g of bot.glowMeshes) {
      const gm = g.material as THREE.MeshStandardMaterial;
      gm.color.set(spec.glowColor);
      gm.emissive.set(spec.glowColor);
    }
  }

  // Pre-allocate 8 bot slots (covers 6 standard + dynamic wave surges cleanly)
  for (let i = 0; i < 8; i++) {
    const actor = createBotActor(0, -20, i, 'striker');
    if (i >= 6) {
      actor.dead = true;
      actor.group.visible = false;
    }
  }

  // Tracers & impact spark particles
  const tracers: TracerItem[] = [];
  const sparks: SparkItem[] = [];
  const sparkGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
  disposableGeometries.push(sparkGeo);

  function spawnTracer(from: THREE.Vector3, to: THREE.Vector3, color: string, life = 0.13): void {
    const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    tracers.push({ line, life, maxLife: life });
  }

  function spawnImpact(point: THREE.Vector3, color: string, count = 6): void {
    if (sparks.length > 90) return;
    for (let i = 0; i < count; i++) {
      const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(sparkGeo, material);
      mesh.position.copy(point);
      scene.add(mesh);
      sparks.push({
        mesh,
        vx: (Math.random() - 0.5) * 5.2,
        vy: 1.2 + Math.random() * 4.2,
        vz: (Math.random() - 0.5) * 5.2,
        life: 0.24 + Math.random() * 0.14,
      });
    }
  }

  function updateEffects(dt: number): void {
    for (let i = tracers.length - 1; i >= 0; i--) {
      const item = tracers[i];
      item.life -= dt;
      (item.line.material as THREE.LineBasicMaterial).opacity = Math.max(
        0,
        item.life / item.maxLife,
      );
      if (item.life <= 0) {
        scene.remove(item.line);
        item.line.geometry.dispose();
        (item.line.material as THREE.Material).dispose();
        tracers.splice(i, 1);
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt;
      s.vy -= 14 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, s.life * 3.2);
      if (s.life <= 0) {
        scene.remove(s.mesh);
        (s.mesh.material as THREE.Material).dispose();
        sparks.splice(i, 1);
      }
    }
  }

  // Supply Pickups visuals
  const pickupVisuals = new Map<number, PickupVisual>();

  function syncPickups(items: readonly PickupData[], timeSec: number): void {
    const seen = new Set<number>();
    for (const item of items) {
      seen.add(item.id);
      let vis = pickupVisuals.get(item.id);
      if (!vis) {
        const group = new THREE.Group();
        if (item.kind === 'medkit') {
          box(0.46, 0.28, 0.46, darkMat, 0, 0.35, 0, group);
          box(0.32, 0.08, 0.1, medkitMat, 0, 0.51, 0, group);
          box(0.1, 0.08, 0.32, medkitMat, 0, 0.51, 0, group);
        } else {
          box(0.42, 0.32, 0.32, darkMat, 0, 0.36, 0, group);
          box(0.34, 0.1, 0.24, ammoMat, 0, 0.52, 0, group);
        }
        scene.add(group);
        vis = { id: item.id, kind: item.kind, group };
        pickupVisuals.set(item.id, vis);
      }
      vis.group.position.set(item.x, Math.sin(timeSec * 3.5 + item.id) * 0.09, item.z);
      vis.group.rotation.y = timeSec * 1.8 + item.id;
    }
    for (const [id, vis] of pickupVisuals.entries()) {
      if (!seen.has(id)) {
        scene.remove(vis.group);
        pickupVisuals.delete(id);
      }
    }
  }

  // Remote Co-op Teammates with 3D nametag + HP sprite
  const remotePlayers = new Map<string, RemoteAvatar>();

  function upsertRemotePlayer(
    id: string,
    name: string,
    x: number,
    z: number,
    yaw: number,
    health: number,
    downed: boolean,
  ): RemoteAvatar {
    let avatar = remotePlayers.get(id);
    if (!avatar) {
      const group = new THREE.Group();
      box(0.8, 0.9, 0.42, friendlyMat, 0, 1.37, 0, group);
      box(0.55, 0.5, 0.4, gunDark, 0, 2.08, 0, group);
      box(0.4, 0.1, 0.04, teal, 0, 2.08, 0.22, group);
      for (const side of [-1, 1]) {
        box(0.24, 0.8, 0.25, gunDark, side * 0.55, 1.32, 0, group);
        box(0.25, 0.85, 0.3, gunDark, side * 0.22, 0.48, 0, group);
      }

      const labelCanvas = document.createElement('canvas');
      labelCanvas.width = 320;
      labelCanvas.height = 72;
      const texture = new THREE.CanvasTexture(labelCanvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false,
      });
      const labelSprite = new THREE.Sprite(spriteMat);
      labelSprite.position.set(0, 2.75, 0);
      labelSprite.scale.set(2.1, 0.48, 1);
      group.add(labelSprite);

      group.position.set(x, 0, z);
      scene.add(group);
      avatar = {
        id,
        group,
        labelSprite,
        labelCanvas,
        lastLabelKey: '',
        x,
        z,
        yaw,
        downed,
      };
      remotePlayers.set(id, avatar);
    }

    avatar.x = x;
    avatar.z = z;
    avatar.yaw = yaw;
    avatar.downed = downed;
    avatar.group.visible = health > 0 || downed;
    avatar.group.rotation.z = downed ? 1.15 : 0;

    const key = `${name}|${Math.round(health)}|${downed ? 1 : 0}`;
    if (avatar.lastLabelKey !== key) {
      avatar.lastLabelKey = key;
      drawTeammateBadge(avatar.labelCanvas, name, health, downed);
      const map = (avatar.labelSprite.material as THREE.SpriteMaterial).map;
      if (map) map.needsUpdate = true;
    }
    return avatar;
  }

  function removeRemotePlayer(id: string): void {
    const avatar = remotePlayers.get(id);
    if (!avatar) return;
    scene.remove(avatar.group);
    const matSprite = avatar.labelSprite.material as THREE.SpriteMaterial;
    matSprite.map?.dispose();
    matSprite.dispose();
    remotePlayers.delete(id);
  }

  function clearRemotePlayers(): void {
    for (const id of [...remotePlayers.keys()]) {
      removeRemotePlayer(id);
    }
  }

  function applyQuality(quality: GraphicsQuality): void {
    const high = quality === 'high';
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, high ? 1.5 : 1.0));
    renderer.shadowMap.enabled = high;
    sun.castShadow = high;
    renderer.shadowMap.needsUpdate = true;
  }

  function resize(): void {
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    camera.aspect = mount.clientWidth / mount.clientHeight;
    camera.updateProjectionMatrix();
  }

  function dispose(): void {
    clearRemotePlayers();
    syncPickups([], 0);
    while (tracers.length) {
      const t = tracers.pop()!;
      scene.remove(t.line);
      t.line.geometry.dispose();
      (t.line.material as THREE.Material).dispose();
    }
    while (sparks.length) {
      const s = sparks.pop()!;
      scene.remove(s.mesh);
      (s.mesh.material as THREE.Material).dispose();
    }
    for (const g of disposableGeometries) g.dispose();
    for (const m of disposableMaterials) m.dispose();
    renderer.dispose();
    renderer.domElement.remove();
    void weaponModels;
  }

  return {
    renderer,
    scene,
    camera,
    innerRing,
    weaponRig,
    muzzle,
    obstacleMeshes,
    bots,
    botHitboxMeshes,
    remotePlayers,
    setActiveWeaponModel,
    configureBotKind,
    spawnTracer,
    spawnImpact,
    updateEffects,
    syncPickups,
    upsertRemotePlayer,
    removeRemotePlayer,
    clearRemotePlayers,
    applyQuality,
    resize,
    dispose,
  };
}
