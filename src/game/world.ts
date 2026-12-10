import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  AGENT_SKINS,
  ARENA_THEMES,
  BOT_SPECS,
  BOT_WEAPON_TUNING,
  pickBotLoadout,
  type AgentSkinId,
  type ArenaTheme,
  type BotKind,
  type BotLoadoutId,
  type PickupData,
  type PickupKind,
} from '../shared/bots.ts';
import {
  ARENA_MAPS,
  type ArenaMapSpec,
  type MapId,
  type MapMechanic,
  type MechanicZone,
  type MechanicZoneKind,
} from '../shared/maps.ts';
import type { HitboxZone, WeaponId } from '../shared/weapons.ts';
import type { CameraPerspective, GraphicsQuality } from '../lib/settings.ts';
import { buildDetailedArenaMap, type BuiltMapRuntime } from './mapBuilder.ts';
import {
  createCoverLibrary,
  createFloorLibrary,
  createSkyDomeMaterial,
  createSkyscraperFacadeTexture,
  createSoftAoTexture,
  createWallTextureSet,
} from './textures.ts';

export type BotActor = {
  index: number;
  kind: BotKind;
  loadout: BotLoadoutId;
  group: THREE.Group;
  torsoGroup: THREE.Group;
  rightArmPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  body: THREE.Mesh;
  hitboxMeshes: THREE.Mesh[];
  armorMeshes: THREE.Mesh[];
  secondaryMeshes: THREE.Mesh[];
  glowMeshes: THREE.Mesh[];
  rusherGear: THREE.Object3D[];
  roninGear: THREE.Object3D[];
  phantomGear: THREE.Object3D[];
  wardenGear: THREE.Object3D[];
  heavyGear: THREE.Object3D[];
  loadoutGroups: Record<BotLoadoutId, THREE.Group>;
  limbs: THREE.Object3D[];
  hpSprite: THREE.Sprite;
  hpCanvas: HTMLCanvasElement;
  lastHpRatio: number;
  health: number;
  maxHealth: number;
  speed: number;
  phase: number;
  cooldown: number;
  slashAnim: number;
  dead: boolean;
  hitFlash: number;
  wasFlashing: boolean;
  deathAt: number;
};

export type PlayerAvatarPoseInput = {
  x: number;
  footY: number;
  z: number;
  yaw: number;
  pitch: number;
  moveForward: number;
  moveStrafe: number;
  sprinting: boolean;
  crouching: boolean;
  airborne: boolean;
  ads: boolean;
  reloading: boolean;
  recoil: number;
  inspectWave: number;
  cameraMode: CameraPerspective;
  inLobbyShowcase: boolean;
  elapsedSec: number;
  dt: number;
};

type PooledTracer = {
  line: THREE.Line;
  posAttr: THREE.BufferAttribute;
  mat: THREE.LineBasicMaterial;
  life: number;
  maxLife: number;
  active: boolean;
};

type SparkState = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  active: boolean;
};

type ShellState = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vrz: number;
  life: number;
  active: boolean;
};

type ImpactRingState = {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
  life: number;
  maxLife: number;
  active: boolean;
};

type PooledShockwave = {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  isSphere: boolean;
  life: number;
  maxLife: number;
  maxScale: number;
  active: boolean;
};

type PooledSlashArc = {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  life: number;
  maxLife: number;
  active: boolean;
};

type PooledPopup = {
  sprite: THREE.Sprite;
  mat: THREE.SpriteMaterial;
  texture: THREE.CanvasTexture;
  ctx: CanvasRenderingContext2D;
  vy: number;
  life: number;
  maxLife: number;
  active: boolean;
};

type PickupVisual = { id: number; kind: PickupKind; group: THREE.Group };

function drawBotHpBar(
  canvas: HTMLCanvasElement,
  label: string,
  ratio: number,
  glowColor: string,
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(7, 14, 18, 0.9)';
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = 2.6;
  ctx.fillRect(6, 8, w - 12, h - 16);
  ctx.strokeRect(6, 8, w - 12, h - 16);

  ctx.font = 'bold 15px Barlow, Arial, sans-serif';
  ctx.fillStyle = '#f4fbf8';
  ctx.textAlign = 'left';
  ctx.fillText(label, 14, 28);

  ctx.textAlign = 'right';
  ctx.fillStyle = glowColor;
  ctx.fillText(`${Math.max(1, Math.round(ratio * 100))}%`, w - 14, 28);

  const bx = 14;
  const by = 36;
  const bw = w - 28;
  const bh = 10;
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(bx, by, bw, bh);

  ctx.fillStyle = ratio > 0.42 ? glowColor : '#ff4f4f';
  ctx.fillRect(bx, by, Math.max(3, Math.round(bw * Math.max(0, Math.min(1, ratio)))), bh);
}

/** Soft round snowflake sprite texture for the Christmas snow particle system. */
function createSnowflakeTexture(): THREE.Texture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Active gameplay-affecting state for the current map's distinct mechanic. */
export type MechanicPlayerBuff = {
  damageMult: number;
  fireRateMult: number;
  duration: number;
};

export type ActiveMechanicZone = {
  x: number;
  z: number;
  r: number;
  kind: MechanicZoneKind;
};

export type MechanicState = {
  mechanic: MapMechanic;
  zones: ActiveMechanicZone[];
  gravityMult: number;
  slowFactor: number;
  hazardDamagePerSec: number;
  playerBuff: MechanicPlayerBuff | null;
  overdrive: boolean;
  sanctuary: boolean;
  botEngageMult: number;
  reconHighlight: boolean;
  buffChargeProgress: number;
  bellRinging: boolean;
  blizzardActive: boolean;
};

/**
 * Classifies the WebGL capability of the current browser.
 *
 * three.js r150+ (this project pins 0.187) requires a **WebGL2** context —
 * WebGL1 support was removed. The WebGLRenderer constructor only ever tries
 * `getContext('webgl2')` and throws "Error creating WebGL context." when it
 * returns null. The previous pre-check incorrectly accepted a WebGL1-only
 * browser (it probed `webgl` too), so it passed the gate, then the renderer
 * constructor threw — surfacing a misleading "không thể chạy webgl". We now
 * detect the real capability so the failure is caught early with an accurate,
 * actionable message instead of a generic WebGL error.
 */
type WebGLCapability = 'webgl2' | 'webgl1' | 'none';

export function detectWebGL(): WebGLCapability {
  try {
    const c = document.createElement('canvas');
    if (c.getContext('webgl2')) return 'webgl2';
    if (c.getContext('webgl') || c.getContext('experimental-webgl')) return 'webgl1';
    return 'none';
  } catch {
    return 'none';
  }
}

/** True only when the browser can actually drive this three.js version (WebGL2). */
export function webglSupported(): boolean {
  return detectWebGL() === 'webgl2';
}

/**
 * Creates a WebGLRenderer, retrying with increasingly permissive configs.
 *
 * Besides the constructor throwing on context failure, three.js can in rare
 * cases finish construction with a null/lost context — so we verify
 * `renderer.getContext()` is non-null and dispose the broken renderer before
 * retrying. This ensures we only ever return a renderer with a live context.
 */
function createWebGLRenderer(): THREE.WebGLRenderer {
  const rendererConfigs: THREE.WebGLRendererParameters[] = [
    { antialias: true, powerPreference: 'high-performance' },
    { antialias: true, powerPreference: 'default' },
    { antialias: false, powerPreference: 'default' },
  ];
  let lastErr: unknown = null;
  for (const cfg of rendererConfigs) {
    try {
      const renderer = new THREE.WebGLRenderer(cfg);
      if (renderer.getContext() != null) return renderer;
      renderer.dispose();
      lastErr = new Error('WebGL context bị null sau khi tạo renderer.');
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr instanceof Error
    ? lastErr
    : new Error('Không thể tạo context WebGL trên trình duyệt này.');
}

export function createArenaWorld(mount: HTMLElement) {
  const capability = detectWebGL();
  if (capability === 'none') {
    throw new Error(
      'Trình duyệt không hỗ trợ WebGL (không tìm thấy context WebGL nào).',
    );
  }
  if (capability === 'webgl1') {
    throw new Error(
      'Trình duyệt chỉ hỗ trợ WebGL1, nhưng trò chơi yêu cầu WebGL2. ' +
        'Hãy cập nhật trình duyệt hoặc bật tăng tốc phần cứng để hỗ trợ WebGL2.',
    );
  }

  const renderer = createWebGLRenderer();
  // Recover gracefully from a transient context loss (e.g. GPU reset) instead
  // of leaving a black screen forever. Preventing default lets the browser
  // restore the context; on restore three.js re-uploads GL resources on the
  // next render, so the rAF loop picks it back up.
  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });
  renderer.domElement.addEventListener('webglcontextrestored', () => {
    // Force re-upload of cached GL state/materials after a restore.
    renderer.shadowMap.needsUpdate = true;
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const initW = mount.clientWidth > 0 ? mount.clientWidth : 1;
  const initH = mount.clientHeight > 0 ? mount.clientHeight : 1;
  renderer.setSize(initW, initH);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  let activeMapSpec: ArenaMapSpec = ARENA_MAPS.sector07;
  let enemyHighlightEnabled = true;
  let christmasEnabled = true;

  const fog = new THREE.FogExp2(activeMapSpec.fogColor, activeMapSpec.fogDensity);
  scene.fog = fog;

  // PBR Image-Based Lighting environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRoom = new RoomEnvironment();
  const envRT = pmrem.fromScene(envRoom, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.88;
  envRoom.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(
    76,
    initW / initH,
    0.06,
    220,
  );
  camera.position.set(0, 1.7, 22.5);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  // Half-resolution mipmap HDR Bloom pipeline
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(Math.max(1, mount.clientWidth >> 1), Math.max(1, mount.clientHeight >> 1)),
    0.34,
    0.34,
    0.85,
  );
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  composer.setSize(initW, initH);

  let currentQuality: GraphicsQuality = 'ultra';

  // Atmospheric Sky Dome
  const skyGeo = new THREE.SphereGeometry(165, 32, 20);
  const skyMat = createSkyDomeMaterial(
    activeMapSpec.skyTop,
    activeMapSpec.skyHorizon,
    activeMapSpec.accentColor,
  );
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyDome.matrixAutoUpdate = false;
  scene.add(skyDome);

  // Multi-source PBR Lighting
  const hemi = new THREE.HemisphereLight(
    activeMapSpec.hemiSky,
    activeMapSpec.hemiGround,
    1.95,
  );
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(activeMapSpec.sunColor, activeMapSpec.sunIntensity);
  sun.position.set(...activeMapSpec.sunPos);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 2;
  sun.shadow.camera.left = -40;
  sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 40;
  sun.shadow.camera.bottom = -40;
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 120;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);

  const rimLight = new THREE.DirectionalLight('#d8f3ff', 1.18);
  rimLight.position.set(18, 16, -24);
  scene.add(rimLight);

  const centerLight = new THREE.PointLight(activeMapSpec.accentColor, 2.4, 28);
  centerLight.position.set(0, 2.5, 0);
  scene.add(centerLight);

  const permanentMaterials: THREE.Material[] = [skyMat];
  const permanentGeometries: THREE.BufferGeometry[] = [skyGeo];
  const permanentTextures: THREE.Texture[] = [envRT.texture];

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const floorLib = createFloorLibrary(maxAniso);
  const wallTex = createWallTextureSet(maxAniso);
  const coverLib = createCoverLibrary(maxAniso);
  const aoShadowTex = createSoftAoTexture();
  const facadeTex = createSkyscraperFacadeTexture();

  permanentTextures.push(
    wallTex.map,
    wallTex.normalMap,
    wallTex.roughnessMap,
    aoShadowTex,
    facadeTex,
  );

  const permMat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...extra });
    permanentMaterials.push(m);
    return m;
  };

  const initFloor = floorLib.get(activeMapSpec.floorPattern);
  const initCover = coverLib.get(activeMapSpec.coverStyle);

  const groundMat = permMat(activeMapSpec.floorBase, {
    map: initFloor.map,
    normalMap: initFloor.normalMap,
    roughnessMap: initFloor.roughnessMap,
    normalScale: new THREE.Vector2(0.85, 0.85),
    metalness: 0.35,
    roughness: 0.9,
  });
  const wallMat = permMat(activeMapSpec.wallBase, {
    map: wallTex.map,
    normalMap: wallTex.normalMap,
    roughnessMap: wallTex.roughnessMap,
    normalScale: new THREE.Vector2(0.75, 0.75),
    metalness: 0.28,
    roughness: 0.85,
  });
  const coverMat = permMat(activeMapSpec.coverBase, {
    map: initCover.map,
    normalMap: initCover.normalMap,
    normalScale: new THREE.Vector2(0.8, 0.8),
    metalness: 0.36,
    roughness: 0.52,
  });
  const darkMetal = permMat('#182226', { metalness: 0.68, roughness: 0.34 });
  const brushedTrim = permMat('#a6bab4', { metalness: 0.74, roughness: 0.28 });
  const accentGlow = permMat(activeMapSpec.accentColor, {
    emissive: activeMapSpec.accentColor,
    emissiveIntensity: 2.3,
    roughness: 0.2,
  });
  const secondaryGlow = permMat(activeMapSpec.secondaryAccent, {
    emissive: activeMapSpec.secondaryAccent,
    emissiveIntensity: 1.75,
    roughness: 0.24,
  });

  // Weapon & Character Shared PBR Materials
  const gunChassis = permMat('#131b1f', { metalness: 0.8, roughness: 0.27 });
  const gunAlloy = permMat('#586c68', { metalness: 0.78, roughness: 0.24 });
  const gunChrome = permMat('#d0dfdc', { metalness: 0.95, roughness: 0.12 });
  const gunGold = permMat('#e0b84c', { metalness: 0.9, roughness: 0.18 });
  const gunGripMat = permMat('#1b1a1d', { metalness: 0.18, roughness: 0.82 });
  const smgVioletGlow = permMat('#b392ff', {
    emissive: '#9466ff',
    emissiveIntensity: 2.5,
    roughness: 0.2,
  });
  const shotgunAmberGlow = permMat('#ffb357', {
    emissive: '#ff9630',
    emissiveIntensity: 2.4,
    roughness: 0.2,
  });
  const dmrIceGlow = permMat('#56dcff', {
    emissive: '#2ecaff',
    emissiveIntensity: 2.5,
    roughness: 0.2,
  });
  const plasmaCyanGlow = permMat('#2af5d6', {
    emissive: '#18f0cf',
    emissiveIntensity: 2.8,
    roughness: 0.16,
  });
  const vampireGlow = permMat('#ff3b6b', {
    emissive: '#ff245c',
    emissiveIntensity: 2.7,
    roughness: 0.18,
  });
  const katanaBladeGlow = permMat('#ff3864', {
    emissive: '#ff1f52',
    emissiveIntensity: 3.1,
    roughness: 0.14,
  });

  // Customizable Player Agent Suit Materials (Shared by 1st-Person Hands & Full-Body 3D Hero!)
  const initSkin = AGENT_SKINS.cyber_emerald;
  const gloveSuit = permMat(initSkin.suitColor, { metalness: 0.28, roughness: 0.58 });
  const gloveArmor = permMat(initSkin.armorColor, { metalness: 0.68, roughness: 0.26 });
  const gloveTrim = permMat(initSkin.trimColor, { metalness: 0.86, roughness: 0.18 });
  const gloveGlow = permMat(initSkin.glowColor, {
    emissive: initSkin.glowColor,
    emissiveIntensity: 2.6,
    roughness: 0.16,
  });

  const brassMat = permMat('#f7cb6b', {
    metalness: 0.9,
    roughness: 0.18,
    emissive: '#593b08',
    emissiveIntensity: 0.25,
  });
  const medkitGlow = permMat('#7effbf', { emissive: '#1ee682', emissiveIntensity: 2.2 });
  const ammoGlow = permMat('#7ce2ff', { emissive: '#22a8ff', emissiveIntensity: 2.2 });

  function addPermMesh(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D,
    castShadow = false,
  ): THREE.Mesh {
    permanentGeometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = castShadow;
    mesh.receiveShadow = castShadow;
    parent.add(mesh);
    return mesh;
  }

  function permBox(
    w: number,
    h: number,
    d: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D,
    castShadow = false,
  ): THREE.Mesh {
    return addPermMesh(new THREE.BoxGeometry(w, h, d), material, x, y, z, parent, castShadow);
  }

  function permRBox(
    w: number,
    h: number,
    d: number,
    radius: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D,
    castShadow = false,
  ): THREE.Mesh {
    return addPermMesh(
      new RoundedBoxGeometry(w, h, d, 2, radius),
      material,
      x,
      y,
      z,
      parent,
      castShadow,
    );
  }

  function permCyl(
    rTop: number,
    rBot: number,
    height: number,
    segs: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D,
    castShadow = false,
  ): THREE.Mesh {
    return addPermMesh(
      new THREE.CylinderGeometry(rTop, rBot, height, segs),
      material,
      x,
      y,
      z,
      parent,
      castShadow,
    );
  }

  // =========================================================================
  // Dynamic Detailed 11-Map Loader & Biome Weather Particles
  // =========================================================================
  const obstacleMeshes: THREE.Mesh[] = [];
  const mapGroup = new THREE.Group();
  scene.add(mapGroup);
  let builtMap: BuiltMapRuntime | null = null;

  const moteCount = 150;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 60;
    motePositions[i * 3 + 1] = 0.35 + Math.random() * 10.5;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  const moteGeo = new THREE.BufferGeometry();
  const moteAttr = new THREE.BufferAttribute(motePositions, 3);
  moteAttr.setUsage(THREE.DynamicDrawUsage);
  moteGeo.setAttribute('position', moteAttr);
  const moteMat = new THREE.PointsMaterial({
    color: activeMapSpec.particleColor,
    size: 0.11,
    transparent: true,
    opacity: 0.64,
    depthWrite: false,
  });
  permanentGeometries.push(moteGeo);
  permanentMaterials.push(moteMat);
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // Christmas Event: dedicated falling-snow particle system (toggled by event).
  const snowCount = 220;
  const snowPositions = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 70;
    snowPositions[i * 3 + 1] = Math.random() * 16;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 70;
  }
  const snowGeo = new THREE.BufferGeometry();
  const snowAttr = new THREE.BufferAttribute(snowPositions, 3);
  snowAttr.setUsage(THREE.DynamicDrawUsage);
  snowGeo.setAttribute('position', snowAttr);
  const snowMat = new THREE.PointsMaterial({
    color: '#ffffff',
    size: 0.16,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    map: createSnowflakeTexture(),
  });
  permanentGeometries.push(snowGeo);
  permanentMaterials.push(snowMat);
  const snow = new THREE.Points(snowGeo, snowMat);
  snow.visible = false;
  scene.add(snow);

  function clearMapGeometry(): void {
    obstacleMeshes.length = 0;
    while (mapGroup.children.length > 0) {
      mapGroup.remove(mapGroup.children[0]);
    }
    if (builtMap) {
      builtMap.disposeMapResources();
      builtMap = null;
    }
  }

  function syncLightingAndMaterialsToSpec(spec: ArenaMapSpec): void {
    skyMat.uniforms.uTop.value.set(spec.skyTop);
    skyMat.uniforms.uHorizon.value.set(spec.skyHorizon);
    skyMat.uniforms.uAccent.value.set(spec.accentColor);
    skyMat.uniforms.uSunDir.value.set(spec.sunPos[0], spec.sunPos[1], spec.sunPos[2]).normalize();
    skyMat.uniforms.uSunColor.value.set(spec.sunColor);
    skyMat.uniforms.uCloudColor.value.set(spec.cloudColor);
    skyMat.uniforms.uStarIntensity.value = spec.starIntensity;
    skyMat.uniforms.uAuroraIntensity.value = spec.auroraIntensity;
    skyMat.uniforms.uCloudIntensity.value = spec.cloudIntensity;

    fog.color.set(spec.fogColor);
    fog.density = spec.fogDensity;
    hemi.color.set(spec.hemiSky);
    hemi.groundColor.set(spec.hemiGround);
    sun.color.set(spec.sunColor);
    sun.intensity = spec.sunIntensity;
    sun.position.set(spec.sunPos[0], spec.sunPos[1], spec.sunPos[2]);
    const frustum = spec.halfSize + 10;
    sun.shadow.camera.left = -frustum;
    sun.shadow.camera.right = frustum;
    sun.shadow.camera.top = frustum;
    sun.shadow.camera.bottom = -frustum;
    sun.shadow.camera.updateProjectionMatrix();

    rimLight.position.set(-spec.sunPos[0] * 0.75, 16, -spec.sunPos[2] * 0.75);
    centerLight.color.set(spec.accentColor);

    const fSet = floorLib.get(spec.floorPattern);
    groundMat.map = fSet.map;
    groundMat.normalMap = fSet.normalMap;
    groundMat.roughnessMap = fSet.roughnessMap;
    groundMat.color.set(spec.floorBase);
    groundMat.metalness =
      spec.floorPattern === 'industrial_steel' || spec.floorPattern === 'hull_titanium'
        ? 0.42
        : spec.floorPattern === 'quantum_carbon'
          ? 0.35
          : 0.08;
    groundMat.roughness = 0.95;
    groundMat.needsUpdate = true;

    wallMat.color.set(spec.wallBase);
    const cSet = coverLib.get(spec.coverStyle);
    coverMat.map = cSet.map;
    coverMat.normalMap = cSet.normalMap;
    coverMat.color.set(spec.coverBase);
    coverMat.metalness =
      spec.coverStyle === 'crystal' ? 0.22 : spec.coverStyle === 'marble' ? 0.16 : 0.4;
    coverMat.roughness = spec.coverStyle === 'crystal' ? 0.25 : 0.5;
    coverMat.needsUpdate = true;

    accentGlow.color.set(spec.accentColor);
    accentGlow.emissive.set(spec.accentColor);
    secondaryGlow.color.set(spec.secondaryAccent);
    secondaryGlow.emissive.set(spec.secondaryAccent);
    moteMat.color.set(spec.particleColor);
    moteMat.size = spec.id === 'cryo_glacier' || spec.id === 'zenith_temple' ? 0.14 : 0.1;
  }

  function loadMap(mapId: MapId): ArenaMapSpec {
    const spec = ARENA_MAPS[mapId] ?? ARENA_MAPS.sector07;
    activeMapSpec = spec;
    clearMapGeometry();
    syncLightingAndMaterialsToSpec(spec);
    initMechanicRuntime(spec);

    builtMap = buildDetailedArenaMap(spec, {
      mapGroup,
      obstacleMeshes,
      groundMat,
      wallMat,
      coverMat,
      darkMetal,
      brushedTrim,
      accentGlow,
      secondaryGlow,
      aoShadowTex,
      facadeTex,
      coverLib,
      floorLib,
      christmas: christmasEnabled,
    });

    return spec;
  }

  loadMap('sector07');

  // =========================================================================
  // Per-Map Distinct Mechanic Runtime (hazards, buffs, environmental effects)
  // =========================================================================
  type MechanicRuntime = {
    mechanic: MapMechanic;
    zones: readonly MechanicZone[];
    clock: number;
    // power_core
    charge: number;
    dischargeActive: boolean;
    dischargeTimer: number;
    // bell_blessing
    bellTimer: number;
    bellRinging: boolean;
    bellHold: number;
    // snow_blizzard
    blizzardTimer: number;
    blizzardActive: boolean;
    presentTimer: number;
    presentSpawnRequested: boolean;
    // recon_glow
    reconTimer: number;
    reconActive: boolean;
  };

  let mechanicRuntime: MechanicRuntime = {
    mechanic: 'power_core',
    zones: [],
    clock: 0,
    charge: 0,
    dischargeActive: false,
    dischargeTimer: 0,
    bellTimer: 0,
    bellRinging: false,
    bellHold: 0,
    blizzardTimer: 0,
    blizzardActive: false,
    presentTimer: 0,
    presentSpawnRequested: false,
    reconTimer: 0,
    reconActive: false,
  };

  function initMechanicRuntime(spec: ArenaMapSpec): void {
    mechanicRuntime = {
      mechanic: spec.mechanic,
      zones: spec.mechanicZones,
      clock: 0,
      charge: 0,
      dischargeActive: false,
      dischargeTimer: 0,
      bellTimer: 6,
      bellRinging: false,
      bellHold: 0,
      blizzardTimer: 8,
      blizzardActive: false,
      presentTimer: 10,
      presentSpawnRequested: false,
      reconTimer: 5,
      reconActive: false,
    };
  }
  initMechanicRuntime(activeMapSpec);

  function updateMechanic(dt: number): void {
    const r = mechanicRuntime;
    r.clock += dt;

    if (r.mechanic === 'power_core') {
      if (!r.dischargeActive) {
        r.charge = Math.min(1, r.charge + dt / 7.5);
        if (r.charge >= 1) {
          r.dischargeActive = true;
          r.dischargeTimer = 4.5;
        }
      } else {
        r.dischargeTimer -= dt;
        if (r.dischargeTimer <= 0) {
          r.dischargeActive = false;
          r.charge = 0;
        }
      }
    } else if (r.mechanic === 'bell_blessing') {
      r.bellTimer -= dt;
      if (r.bellTimer <= 0 && !r.bellRinging) {
        r.bellRinging = true;
        r.bellHold = 0;
        r.bellTimer = 12;
      }
      if (r.bellRinging) {
        r.bellHold += dt;
        if (r.bellHold > 2.5) {
          r.bellRinging = false;
        }
      }
    } else if (r.mechanic === 'snow_blizzard') {
      r.blizzardTimer -= dt;
      if (r.blizzardTimer <= 0) {
        r.blizzardActive = !r.blizzardActive;
        r.blizzardTimer = r.blizzardActive ? 7 : 9;
      }
      r.presentTimer -= dt;
      if (r.presentTimer <= 0) {
        r.presentSpawnRequested = true;
        r.presentTimer = 16;
      }
    } else if (r.mechanic === 'recon_glow') {
      r.reconTimer -= dt;
      if (r.reconTimer <= 0) {
        r.reconActive = !r.reconActive;
        r.reconTimer = r.reconActive ? 5 : 7;
      }
    }
  }

  function playerInZone(px: number, pz: number, zone: MechanicZone): boolean {
    const dx = px - zone.x;
    const dz = pz - zone.z;
    return dx * dx + dz * dz <= zone.r * zone.r;
  }

  function getMechanicState(px: number, pz: number): MechanicState {
    const r = mechanicRuntime;
    const activeZones: ActiveMechanicZone[] = [];
    let gravityMult = 1;
    let slowFactor = 1;
    let hazardDamagePerSec = 0;
    let playerBuff: MechanicPlayerBuff | null = null;
    let overdrive = false;
    let sanctuary = false;
    let botEngageMult = 1;
    let reconHighlight = false;
    let buffChargeProgress = 0;

    if (r.mechanic === 'low_gravity') gravityMult = 0.42;

    // Environmental visibility / engagement modifiers
    if (r.mechanic === 'neon_fog') {
      botEngageMult = 0.55;
      slowFactor *= 1;
    }
    if (r.mechanic === 'sandstorm') {
      botEngageMult *= 0.7;
      slowFactor *= 0.82;
    }
    if (r.mechanic === 'snow_blizzard' && r.blizzardActive) {
      botEngageMult *= 0.6;
      slowFactor *= 0.78;
      hazardDamagePerSec = 0; // blizzard is a visibility/slow effect, not damage
    }

    for (const zone of r.zones) {
      if (!playerInZone(px, pz, zone)) continue;
      activeZones.push({ x: zone.x, z: zone.z, r: zone.r, kind: zone.kind });
      if (zone.kind === 'hazard') {
        if (r.mechanic === 'lava_eruption' && !r.dischargeActive) {
          // Lava only erupts during the discharge window
          hazardDamagePerSec = 14;
        } else if (r.mechanic === 'lava_moat') {
          hazardDamagePerSec = 10;
        }
      } else if (zone.kind === 'slow') {
        slowFactor *= 0.55;
      } else if (zone.kind === 'overdrive') {
        overdrive = true;
      } else if (zone.kind === 'buff') {
        if (r.mechanic === 'power_core' && r.dischargeActive) {
          playerBuff = { damageMult: 1.4, fireRateMult: 1.3, duration: r.dischargeTimer };
        }
      } else if (zone.kind === 'sanctuary') {
        sanctuary = r.bellRinging;
        if (r.bellRinging) {
          playerBuff = { damageMult: 1.15, fireRateMult: 1.05, duration: 2.5 };
        }
      }
    }

    if (r.mechanic === 'power_core') buffChargeProgress = r.charge;
    if (r.mechanic === 'recon_glow') reconHighlight = r.reconActive;

    // Overdrive gives a strong speed boost; stack with slow separately.
    if (overdrive) slowFactor = Math.max(slowFactor, 1.0) * 0.45;

    return {
      mechanic: r.mechanic,
      zones: activeZones,
      gravityMult,
      slowFactor,
      hazardDamagePerSec,
      playerBuff,
      overdrive,
      sanctuary,
      botEngageMult,
      reconHighlight,
      buffChargeProgress,
      bellRinging: r.bellRinging,
      blizzardActive: r.blizzardActive,
    };
  }

  function consumePresentSpawn(): boolean {
    const req = mechanicRuntime.presentSpawnRequested;
    mechanicRuntime.presentSpawnRequested = false;
    return req;
  }

  function setChristmasEvent(enabled: boolean): void {
    christmasEnabled = enabled;
    snow.visible = enabled;
    // Rebuild the current map so seasonal decor appears/disappears immediately.
    loadMap(activeMapSpec.id);
  }

  // =========================================================================
  // First-Person Tactical Cybernetic Gauntlets + 7 Sculpted 3D Weapons
  // =========================================================================
  const weaponRig = new THREE.Group();
  weaponRig.position.set(0.36, -0.38, -0.76);
  weaponRig.rotation.set(-0.02, -0.05, -0.02);
  camera.add(weaponRig);

  const handsGroup = new THREE.Group();
  const rightSleeve = permRBox(0.125, 0.12, 0.52, 0.036, gloveSuit, 0.06, -0.25, 0.42, handsGroup);
  rightSleeve.rotation.set(0.26, -0.08, 0);
  const rightPlate = permRBox(0.135, 0.055, 0.34, 0.018, gloveArmor, 0.05, -0.2, 0.32, handsGroup);
  rightPlate.rotation.set(0.26, -0.08, 0);
  const rightVein = permBox(0.02, 0.015, 0.28, gloveGlow, 0.09, -0.18, 0.32, handsGroup);
  rightVein.rotation.set(0.26, -0.08, 0);
  permRBox(0.138, 0.132, 0.15, 0.03, gloveArmor, 0.02, -0.18, 0.14, handsGroup);
  permBox(0.12, 0.025, 0.05, gloveTrim, 0.02, -0.115, 0.11, handsGroup);

  const leftSleeve = permRBox(0.118, 0.115, 0.56, 0.036, gloveSuit, -0.18, -0.21, -0.12, handsGroup);
  leftSleeve.rotation.set(0.18, 0.34, 0.12);
  const leftPlate = permRBox(0.126, 0.05, 0.34, 0.018, gloveArmor, -0.14, -0.16, -0.18, handsGroup);
  leftPlate.rotation.set(0.18, 0.34, 0.12);
  const holoWatchBase = permCyl(0.036, 0.036, 0.022, 12, gunChassis, -0.09, -0.11, -0.28, handsGroup);
  holoWatchBase.rotation.z = 0.25;
  const holoWatchDial = permCyl(0.028, 0.028, 0.026, 12, gloveGlow, -0.09, -0.105, -0.28, handsGroup);
  holoWatchDial.rotation.z = 0.25;
  permRBox(0.132, 0.125, 0.15, 0.03, gloveArmor, -0.05, -0.13, -0.36, handsGroup);
  permBox(0.11, 0.022, 0.05, gloveTrim, -0.05, -0.068, -0.38, handsGroup);
  weaponRig.add(handsGroup);

  const ammoBarMat = permMat('#69f7c6', {
    emissive: '#69f7c6',
    emissiveIntensity: 2.6,
    roughness: 0.2,
  });
  const ammoBars: THREE.Mesh[] = [];
  const hipSightDots: THREE.Mesh[] = [];

  const reticleMat = new THREE.MeshBasicMaterial({ color: '#ffea75' });
  permanentMaterials.push(reticleMat);

  function buildOpenReflexOptic(parent: THREE.Group, zPos: number, glowMat = accentGlow): void {
    permBox(0.165, 0.018, 0.14, gunChassis, 0, 0.154, zPos, parent);
    permBox(0.011, 0.168, 0.11, gunChassis, -0.088, 0.242, zPos, parent);
    permBox(0.011, 0.168, 0.11, gunChassis, 0.088, 0.242, zPos, parent);
    permBox(0.186, 0.011, 0.11, gunChassis, 0, 0.328, zPos, parent);
    permBox(0.12, 0.006, 0.04, glowMat, 0, 0.335, zPos, parent);
    const dot = permBox(0.009, 0.009, 0.006, reticleMat, 0, 0.242, zPos, parent);
    hipSightDots.push(dot);
  }

  // 1. AEGIS-IX Assault Rifle
  const rifleGroup = new THREE.Group();
  permRBox(0.178, 0.178, 0.78, 0.03, gunChassis, 0, -0.01, 0, rifleGroup);
  permRBox(0.15, 0.062, 0.62, 0.018, gunAlloy, 0, 0.108, -0.08, rifleGroup);
  for (let r = 0; r < 6; r++) {
    permBox(0.11, 0.014, 0.024, brushedTrim, 0, 0.142, -0.18 - r * 0.06, rifleGroup);
  }
  const rifleBarrel = permCyl(0.028, 0.032, 0.6, 12, gunChrome, 0, 0.02, -0.64, rifleGroup);
  rifleBarrel.rotation.x = Math.PI / 2;
  permRBox(0.138, 0.132, 0.38, 0.022, gunChassis, 0, 0.01, -0.52, rifleGroup);
  permBox(0.144, 0.018, 0.3, accentGlow, 0, 0.02, -0.52, rifleGroup);
  const foregrip = permRBox(0.065, 0.11, 0.12, 0.015, gunGripMat, 0, -0.09, -0.46, rifleGroup);
  foregrip.rotation.x = 0.35;
  const rifleBrake = permCyl(0.042, 0.038, 0.12, 10, gunAlloy, 0, 0.02, -0.94, rifleGroup);
  rifleBrake.rotation.x = Math.PI / 2;
  const rifleBolt = permBox(0.022, 0.038, 0.13, gunChrome, 0.088, 0.055, -0.02, rifleGroup);
  const rifleMag = permRBox(0.086, 0.3, 0.14, 0.02, gunAlloy, 0, -0.22, -0.08, rifleGroup);
  rifleMag.rotation.x = 0.24;
  permRBox(0.09, 0.25, 0.115, 0.02, gunGripMat, 0, -0.2, 0.2, rifleGroup).rotation.x = -0.28;
  buildOpenReflexOptic(rifleGroup, 0.04);
  ammoBars.push(permBox(0.02, 0.036, 0.24, ammoBarMat, -0.095, 0.04, 0.04, rifleGroup));
  weaponRig.add(rifleGroup);

  // 2. SPECTRE-MP9 Tactical SMG
  const smgGroup = new THREE.Group();
  smgGroup.visible = false;
  permRBox(0.165, 0.168, 0.56, 0.03, gunChassis, 0, -0.01, 0.06, smgGroup);
  permRBox(0.14, 0.055, 0.48, 0.016, gunAlloy, 0, 0.098, 0.02, smgGroup);
  const suppressor = permCyl(0.044, 0.044, 0.42, 14, darkMetal, 0, 0.018, -0.44, smgGroup);
  suppressor.rotation.x = Math.PI / 2;
  for (const rz of [-0.32, -0.44, -0.56]) {
    const ring = permCyl(0.047, 0.047, 0.018, 14, smgVioletGlow, 0, 0.018, rz, smgGroup);
    ring.rotation.x = Math.PI / 2;
  }
  for (const side of [-1, 1]) {
    const drum = permCyl(0.082, 0.082, 0.11, 14, gunAlloy, side * 0.072, -0.17, -0.04, smgGroup);
    drum.rotation.x = Math.PI / 2;
    const cap = permCyl(0.045, 0.045, 0.116, 10, smgVioletGlow, side * 0.072, -0.17, -0.04, smgGroup);
    cap.rotation.x = Math.PI / 2;
  }
  permRBox(0.045, 0.05, 0.14, 0.01, brushedTrim, 0.1, 0.02, -0.16, smgGroup);
  permBox(0.018, 0.018, 0.02, smgVioletGlow, 0.1, 0.02, -0.235, smgGroup);
  permRBox(0.084, 0.23, 0.11, 0.02, gunGripMat, 0, -0.19, 0.2, smgGroup).rotation.x = -0.24;
  const smgBolt = permBox(0.03, 0.024, 0.1, gunChrome, -0.085, 0.06, -0.06, smgGroup);
  buildOpenReflexOptic(smgGroup, 0.06, smgVioletGlow);
  ammoBars.push(permBox(0.02, 0.034, 0.2, ammoBarMat, -0.09, 0.02, 0.1, smgGroup));
  weaponRig.add(smgGroup);

  // 3. HYDRA-12 Thermobaric Shotgun
  const shotgunGroup = new THREE.Group();
  shotgunGroup.visible = false;
  permRBox(0.22, 0.2, 0.72, 0.036, gunChassis, 0, -0.02, 0.04, shotgunGroup);
  permRBox(0.18, 0.072, 0.64, 0.02, gunAlloy, 0, 0.095, -0.32, shotgunGroup);
  for (const sx of [-0.046, 0.046]) {
    const sb = permCyl(0.036, 0.038, 0.76, 12, gunChrome, sx, 0.035, -0.49, shotgunGroup);
    sb.rotation.x = Math.PI / 2;
  }
  const underTube = permCyl(0.034, 0.034, 0.66, 10, gunChassis, 0, -0.04, -0.43, shotgunGroup);
  underTube.rotation.x = Math.PI / 2;
  const shotgunPump = permRBox(0.215, 0.125, 0.3, 0.028, brushedTrim, 0, -0.05, -0.38, shotgunGroup);
  for (let s = 0; s < 5; s++) {
    const sh = permCyl(
      0.015,
      0.015,
      0.072,
      8,
      secondaryGlow,
      -0.12,
      0.01,
      -0.09 + s * 0.055,
      shotgunGroup,
    );
    sh.rotation.z = 0.15;
  }
  buildOpenReflexOptic(shotgunGroup, 0.02, secondaryGlow);
  ammoBars.push(permBox(0.02, 0.038, 0.22, ammoBarMat, -0.115, 0.06, 0.06, shotgunGroup));
  weaponRig.add(shotgunGroup);

  // 4. VORTEX-SR Rail Marksman Rifle
  const dmrGroup = new THREE.Group();
  dmrGroup.visible = false;
  permRBox(0.175, 0.18, 0.86, 0.03, gunChassis, 0, -0.02, 0.02, dmrGroup);
  const dmrBarrel = permCyl(0.026, 0.034, 0.96, 12, gunChrome, 0, 0.02, -0.72, dmrGroup);
  dmrBarrel.rotation.x = Math.PI / 2;
  permRBox(0.138, 0.12, 0.58, 0.02, gunAlloy, 0, 0.02, -0.54, dmrGroup);
  permBox(0.148, 0.028, 0.5, accentGlow, 0, 0.02, -0.54, dmrGroup);
  for (const cz of [-0.42, -0.58, -0.74, -0.9]) {
    const coil = permCyl(0.052, 0.052, 0.024, 12, accentGlow, 0, 0.02, cz, dmrGroup);
    coil.rotation.x = Math.PI / 2;
  }
  const scopeTube = permCyl(0.048, 0.044, 0.44, 14, gunChassis, 0, 0.2, -0.02, dmrGroup);
  scopeTube.rotation.x = Math.PI / 2;
  const scopeFront = permCyl(0.056, 0.056, 0.065, 14, gunAlloy, 0, 0.2, -0.25, dmrGroup);
  scopeFront.rotation.x = Math.PI / 2;
  ammoBars.push(permBox(0.02, 0.036, 0.24, ammoBarMat, -0.092, 0.04, 0.05, dmrGroup));
  weaponRig.add(dmrGroup);

  // 5. JUDGE-500 Heavy .500 Magnum Revolver
  const revolverGroup = new THREE.Group();
  revolverGroup.visible = false;
  permRBox(0.13, 0.16, 0.36, 0.026, gunChassis, 0, -0.01, 0.08, revolverGroup);
  permRBox(0.092, 0.125, 0.56, 0.02, gunChrome, 0, 0.035, -0.34, revolverGroup);
  permBox(0.06, 0.022, 0.52, gunGold, 0, 0.105, -0.34, revolverGroup);
  const revMuzzle = permCyl(0.03, 0.03, 0.58, 12, darkMetal, 0, 0.05, -0.35, revolverGroup);
  revMuzzle.rotation.x = Math.PI / 2;
  const revolverCylinder = new THREE.Group();
  revolverCylinder.position.set(0, 0.028, 0.01);
  const mainCyl = permCyl(0.082, 0.082, 0.16, 14, gunChrome, 0, 0, 0, revolverCylinder);
  mainCyl.rotation.x = Math.PI / 2;
  for (let c = 0; c < 6; c++) {
    const a = (c / 6) * Math.PI * 2;
    const ch = permCyl(
      0.018,
      0.018,
      0.166,
      8,
      gunGold,
      Math.cos(a) * 0.048,
      Math.sin(a) * 0.048,
      0,
      revolverCylinder,
    );
    ch.rotation.x = Math.PI / 2;
  }
  revolverGroup.add(revolverCylinder);
  permRBox(0.088, 0.26, 0.125, 0.024, gunGripMat, 0, -0.19, 0.21, revolverGroup).rotation.x =
    -0.32;
  buildOpenReflexOptic(revolverGroup, 0.06);
  ammoBars.push(permBox(0.018, 0.032, 0.16, ammoBarMat, -0.072, 0.02, 0.1, revolverGroup));
  weaponRig.add(revolverGroup);

  // 6. HELIOS-PLASMA Thermonuclear Caster
  const plasmaGroup = new THREE.Group();
  plasmaGroup.visible = false;
  permRBox(0.2, 0.19, 0.64, 0.034, gunChassis, 0, -0.02, 0.06, plasmaGroup);
  permRBox(0.165, 0.068, 0.48, 0.02, gunAlloy, 0, 0.1, 0.02, plasmaGroup);
  for (const py of [0.075, -0.055]) {
    permRBox(0.13, 0.036, 0.52, 0.012, gunChrome, 0, py, -0.46, plasmaGroup);
    permBox(0.09, 0.014, 0.46, plasmaCyanGlow, 0, py + (py > 0 ? -0.022 : 0.022), -0.46, plasmaGroup);
  }
  const plasmaCoreGroup = new THREE.Group();
  plasmaCoreGroup.position.set(0, 0.01, -0.42);
  addPermMesh(new THREE.SphereGeometry(0.052, 14, 12), plasmaCyanGlow, 0, 0, 0, plasmaCoreGroup);
  const plasmaRingA = addPermMesh(
    new THREE.TorusGeometry(0.082, 0.009, 8, 24),
    gunChrome,
    0,
    0,
    0,
    plasmaCoreGroup,
  );
  const plasmaRingB = addPermMesh(
    new THREE.TorusGeometry(0.068, 0.008, 8, 24),
    plasmaCyanGlow,
    0,
    0,
    0,
    plasmaCoreGroup,
  );
  plasmaRingB.rotation.x = Math.PI / 2;
  plasmaGroup.add(plasmaCoreGroup);
  permRBox(0.09, 0.24, 0.12, 0.02, gunGripMat, 0, -0.2, 0.2, plasmaGroup).rotation.x = -0.26;
  buildOpenReflexOptic(plasmaGroup, 0.05, plasmaCyanGlow);
  ammoBars.push(permBox(0.02, 0.038, 0.24, ammoBarMat, -0.106, 0.03, 0.08, plasmaGroup));
  weaponRig.add(plasmaGroup);

  // 7. VULCAN-X6 — 6-Barrel Rotary Lifesteal Minigun
  const minigunGroup = new THREE.Group();
  minigunGroup.visible = false;
  permRBox(0.24, 0.22, 0.62, 0.04, gunChassis, 0, -0.03, 0.08, minigunGroup);
  permRBox(0.19, 0.075, 0.52, 0.02, gunAlloy, 0, 0.105, 0.04, minigunGroup);
  const motorDrum = permCyl(0.115, 0.115, 0.36, 16, gunAlloy, 0, -0.01, -0.14, minigunGroup);
  motorDrum.rotation.x = Math.PI / 2;
  for (const side of [-1, 1]) {
    const cell = permCyl(
      0.032,
      0.032,
      0.34,
      10,
      vampireGlow,
      side * 0.13,
      -0.03,
      0.06,
      minigunGroup,
    );
    cell.rotation.x = Math.PI / 2;
  }
  permBox(0.22, 0.024, 0.05, brushedTrim, 0, 0.125, -0.24, minigunGroup);

  const minigunBarrels = new THREE.Group();
  minigunBarrels.position.set(0, 0.005, -0.58);
  const spindle = permCyl(0.022, 0.022, 0.78, 10, vampireGlow, 0, 0, 0, minigunBarrels);
  spindle.rotation.x = Math.PI / 2;
  for (let bIdx = 0; bIdx < 6; bIdx++) {
    const angle = (bIdx / 6) * Math.PI * 2;
    const bx = Math.cos(angle) * 0.062;
    const by = Math.sin(angle) * 0.062;
    const brl = permCyl(0.0165, 0.018, 0.82, 10, gunChrome, bx, by, 0, minigunBarrels);
    brl.rotation.x = Math.PI / 2;
    const tip = permCyl(0.02, 0.02, 0.05, 8, gunChassis, bx, by, -0.4, minigunBarrels);
    tip.rotation.x = Math.PI / 2;
  }
  const midClamp = permCyl(0.092, 0.092, 0.045, 16, brushedTrim, 0, 0, -0.08, minigunBarrels);
  midClamp.rotation.x = Math.PI / 2;
  const frontClamp = permCyl(0.094, 0.094, 0.055, 16, gunChassis, 0, 0, -0.33, minigunBarrels);
  frontClamp.rotation.x = Math.PI / 2;
  const frontGlowRing = permCyl(0.096, 0.096, 0.016, 16, vampireGlow, 0, 0, -0.36, minigunBarrels);
  frontGlowRing.rotation.x = Math.PI / 2;
  minigunGroup.add(minigunBarrels);

  buildOpenReflexOptic(minigunGroup, 0.04, vampireGlow);
  ammoBars.push(permBox(0.022, 0.04, 0.26, ammoBarMat, -0.128, 0.04, 0.08, minigunGroup));
  weaponRig.add(minigunGroup);

  // =========================================================================
  // Ultra-Detailed Full-Body 3D Player Character Avatar (Multi-Perspective!)
  // =========================================================================
  // Local Axes: -Z = Forward, +X = Right, -X = Left, +Y = Up (matches camera yaw!)
  const playerAvatarGroup = new THREE.Group();
  playerAvatarGroup.visible = false;
  scene.add(playerAvatarGroup);

  // Lobby Hero Holographic Pedestal Ring (visible in Lobby Showcase)
  const heroStageGroup = new THREE.Group();
  heroStageGroup.visible = false;
  const stageOuterRing = addPermMesh(
    new THREE.RingGeometry(0.95, 1.12, 36),
    gloveGlow,
    0,
    0.02,
    0,
    heroStageGroup,
  );
  stageOuterRing.rotation.x = -Math.PI / 2;
  const stageInnerDisc = permCyl(0.88, 0.92, 0.03, 28, darkMetal, 0, 0.015, 0, heroStageGroup);
  stageInnerDisc.receiveShadow = true;
  playerAvatarGroup.add(heroStageGroup);

  // Dynamic Hero Rim Fill Light so character armor shines gorgeously in 3rd-person
  const playerHeroLight = new THREE.PointLight(initSkin.glowColor, 1.35, 6.5);
  playerHeroLight.position.set(0, 2.25, -0.8);
  playerAvatarGroup.add(playerHeroLight);

  // Pelvis & Tactical Utility Belt
  const avatarBodyRoot = new THREE.Group();
  playerAvatarGroup.add(avatarBodyRoot);

  permRBox(0.44, 0.2, 0.28, 0.05, gloveSuit, 0, 0.92, 0, avatarBodyRoot, true);
  permRBox(0.47, 0.08, 0.31, 0.025, gloveArmor, 0, 0.98, 0, avatarBodyRoot, true);
  permBox(0.12, 0.09, 0.04, gloveTrim, 0, 0.98, -0.16, avatarBodyRoot);
  permBox(0.07, 0.04, 0.05, gloveGlow, 0, 0.98, -0.17, avatarBodyRoot);
  // Hip Tactical Pouches & Combat Blade Sheath
  permRBox(0.08, 0.16, 0.14, 0.02, gunChassis, 0.26, 0.9, 0.02, avatarBodyRoot);
  permRBox(0.08, 0.14, 0.12, 0.02, medkitGlow, -0.26, 0.92, 0.04, avatarBodyRoot);
  const hipSheath = permBox(0.035, 0.06, 0.46, gloveTrim, -0.25, 0.88, 0.14, avatarBodyRoot);
  hipSheath.rotation.x = -0.45;

  // Articulated Two-Joint Legs (Hip Pivot + Knee Pivot!)
  const avatarLegPivots: { hip: THREE.Group; knee: THREE.Group }[] = [];
  for (const side of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.155, 0.88, 0);
    avatarBodyRoot.add(hip);

    permRBox(0.185, 0.42, 0.21, 0.05, gloveSuit, 0, -0.2, 0, hip, true);
    permRBox(0.195, 0.3, 0.12, 0.035, gloveArmor, 0, -0.19, -0.06, hip, true);
    permBox(0.03, 0.24, 0.22, gloveTrim, side * 0.092, -0.19, 0, hip);

    const knee = new THREE.Group();
    knee.position.set(0, -0.41, 0);
    hip.add(knee);

    permRBox(0.195, 0.15, 0.12, 0.04, gloveArmor, 0, 0.01, -0.09, knee, true);
    permBox(0.09, 0.035, 0.04, gloveGlow, 0, 0.01, -0.15, knee);
    permRBox(0.165, 0.4, 0.19, 0.04, gloveArmor, 0, -0.21, 0.01, knee, true);
    permBox(0.055, 0.2, 0.03, gloveGlow, 0, -0.2, 0.1, knee);
    // Multi-plate Combat Boot
    permRBox(0.19, 0.13, 0.32, 0.04, gloveSuit, 0, -0.41, -0.04, knee, true);
    permRBox(0.196, 0.06, 0.34, 0.02, gloveTrim, 0, -0.45, -0.04, knee, true);

    avatarLegPivots.push({ hip, knee });
  }

  // Articulated Upper Spine & Sculpted V-Taper Chest + Jetpack
  const avatarSpine = new THREE.Group();
  avatarSpine.position.set(0, 1.02, 0);
  avatarBodyRoot.add(avatarSpine);

  permRBox(0.41, 0.26, 0.25, 0.05, gloveSuit, 0, 0.13, 0, avatarSpine, true);
  permRBox(0.52, 0.38, 0.31, 0.07, gloveArmor, 0, 0.41, 0, avatarSpine, true);
  // Sculpted Pectoral Armor Plates & Front Hex Arc-Reactor (gorgeous in Front Hero cam!)
  const pecL = permRBox(0.22, 0.24, 0.08, 0.03, gloveArmor, -0.13, 0.43, -0.15, avatarSpine, true);
  pecL.rotation.y = 0.12;
  const pecR = permRBox(0.22, 0.24, 0.08, 0.03, gloveArmor, 0.13, 0.43, -0.15, avatarSpine, true);
  pecR.rotation.y = -0.12;
  const chestCoreRing = addPermMesh(
    new THREE.TorusGeometry(0.072, 0.016, 8, 18),
    gloveTrim,
    0,
    0.44,
    -0.19,
    avatarSpine,
  );
  const chestCoreLens = permCyl(0.06, 0.06, 0.03, 12, gloveGlow, 0, 0.44, -0.19, avatarSpine);
  chestCoreLens.rotation.x = Math.PI / 2;
  void chestCoreRing;

  // Back Exoskeleton Spine + Dual Vector Jetpack Thrusters
  permRBox(0.34, 0.4, 0.16, 0.045, gloveSuit, 0, 0.39, 0.19, avatarSpine, true);
  for (let v = 0; v < 5; v++) {
    permBox(0.08, 0.028, 0.04, gloveGlow, 0, 0.21 + v * 0.075, 0.275, avatarSpine);
  }
  const avatarPlumes: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const pod = permRBox(0.11, 0.34, 0.14, 0.035, gloveArmor, side * 0.14, 0.4, 0.22, avatarSpine, true);
    pod.rotation.z = side * -0.08;
    const nozzle = permCyl(0.04, 0.052, 0.09, 10, gunChrome, side * 0.15, 0.2, 0.23, avatarSpine);
    nozzle.rotation.x = 0.22;
    const plume = permCyl(0.036, 0.006, 0.28, 10, gloveGlow, side * 0.15, 0.06, 0.26, avatarSpine);
    plume.rotation.x = 0.22;
    avatarPlumes.push(plume);
  }

  // Articulated Neck & Sculpted Spec-Ops Cyber Helmet
  const avatarHead = new THREE.Group();
  avatarHead.position.set(0, 0.64, 0);
  avatarSpine.add(avatarHead);

  permCyl(0.085, 0.105, 0.14, 10, gloveSuit, 0, 0.05, 0, avatarHead);
  permRBox(0.34, 0.35, 0.37, 0.09, gloveArmor, 0, 0.23, -0.01, avatarHead, true);
  const avatarBrow = permBox(0.35, 0.055, 0.14, gloveTrim, 0, 0.31, -0.15, avatarHead);
  avatarBrow.rotation.x = -0.2;
  // Panoramic Glowing Cyber Visor + Chin Guard
  permRBox(0.31, 0.11, 0.09, 0.03, gloveGlow, 0, 0.23, -0.175, avatarHead);
  permRBox(0.24, 0.09, 0.14, 0.03, gloveSuit, 0, 0.12, -0.14, avatarHead);
  for (const side of [-1, 1]) {
    const ear = permCyl(0.055, 0.055, 0.045, 10, gloveTrim, side * 0.185, 0.23, 0, avatarHead);
    ear.rotation.z = Math.PI / 2;
  }

  // Skin-Exclusive 3D Signature Ornaments (Antennas / Vampire Wings / Gold Halo / Aurora Fins!)
  const skinOrnaments: Record<AgentSkinId, THREE.Object3D[]> = {
    cyber_emerald: [],
    crimson_vampire: [],
    royal_aurum: [],
    arctic_phantom: [],
    noel_santa: [],
  };
  for (const side of [-1, 1]) {
    // 1. Cyber Emerald: Swept Valkyrie Comms Antennas + Aero Jetpack Winglets
    const ant = permBox(0.026, 0.24, 0.07, gloveGlow, side * 0.15, 0.42, 0.06, avatarHead);
    ant.rotation.set(-0.42, 0, side * -0.22);
    const aeroFin = permBox(0.028, 0.42, 0.28, gloveArmor, side * 0.25, 0.46, 0.3, avatarSpine);
    aeroFin.rotation.set(0.28, side * 0.25, side * -0.32);
    const aeroEdge = permBox(0.032, 0.38, 0.05, gloveGlow, side * 0.26, 0.46, 0.42, avatarSpine);
    aeroEdge.rotation.copy(aeroFin.rotation);
    skinOrnaments.cyber_emerald.push(ant, aeroFin, aeroEdge);

    // 2. Crimson Vampire: Demon-Lord Curved Horns + Swept Bat-Wing Thruster Mantle
    const horn = permCyl(0.008, 0.038, 0.24, 8, gloveGlow, side * 0.13, 0.43, -0.06, avatarHead);
    horn.rotation.set(0.32, 0, side * -0.35);
    const vampWing = permBox(0.03, 0.56, 0.34, gloveArmor, side * 0.32, 0.44, 0.28, avatarSpine);
    vampWing.rotation.set(0.2, side * 0.38, side * -0.52);
    const vampVein = permBox(0.035, 0.52, 0.06, gloveGlow, side * 0.33, 0.44, 0.41, avatarSpine);
    vampVein.rotation.copy(vampWing.rotation);
    skinOrnaments.crimson_vampire.push(horn, vampWing, vampVein);

    // 3. Royal Aurum: Seraphim Solar Wing Plates
    const goldWing = permBox(0.032, 0.6, 0.22, gloveTrim, side * 0.3, 0.5, 0.28, avatarSpine);
    goldWing.rotation.set(0.15, side * 0.28, side * -0.44);
    const goldFeather = permBox(0.026, 0.48, 0.09, gloveGlow, side * 0.38, 0.38, 0.32, avatarSpine);
    goldFeather.rotation.set(0.22, side * 0.32, side * -0.68);
    skinOrnaments.royal_aurum.push(goldWing, goldFeather);

    // 4. Arctic Phantom: Aurora Recon Stabilizer Ribbons
    const cryoRibbon = permBox(0.022, 0.64, 0.16, gloveGlow, side * 0.2, 0.22, 0.31, avatarSpine);
    cryoRibbon.rotation.set(0.24, side * 0.15, side * -0.18);
    skinOrnaments.arctic_phantom.push(cryoRibbon);
  }
  const aurumHalo = addPermMesh(
    new THREE.TorusGeometry(0.21, 0.016, 8, 28),
    gloveGlow,
    0,
    0.46,
    0.08,
    avatarHead,
  );
  aurumHalo.rotation.x = 0.35;
  skinOrnaments.royal_aurum.push(aurumHalo);
  const arcticCrest = permBox(0.04, 0.14, 0.36, gloveGlow, 0, 0.41, 0.02, avatarHead);
  skinOrnaments.arctic_phantom.push(arcticCrest);

  // 5. Noel Santa: Red Santa Hat + White Beard + Gold Bell
  const santaHat = permCyl(0.0, 0.2, 0.26, 10, gloveGlow, 0, 0.44, -0.02, avatarHead);
  santaHat.rotation.x = -0.32;
  const santaHatTip = permBox(0.04, 0.1, 0.12, gloveGlow, 0, 0.5, 0.06, avatarHead);
  santaHatTip.rotation.set(-0.32, 0, 0);
  const santaBell = permCyl(0.03, 0.03, 0.05, 10, gloveTrim, 0, 0.4, 0.0, avatarHead);
  const santaBeard = permRBox(0.2, 0.16, 0.14, 0.04, gloveSuit, 0, 0.12, -0.1, avatarHead);
  skinOrnaments.noel_santa.push(santaHat, santaHatTip, santaBell, santaBeard);

  // Articulated Arms & 3rd-Person 7-Weapon Mount
  for (const side of [-1, 1]) {
    permRBox(0.21, 0.19, 0.25, 0.05, gloveArmor, side * 0.35, 0.53, 0, avatarSpine, true);
    permBox(0.035, 0.13, 0.19, gloveGlow, side * 0.455, 0.53, 0, avatarSpine);
  }

  const avatarRightArm = new THREE.Group();
  avatarRightArm.position.set(0.35, 0.48, 0);
  avatarSpine.add(avatarRightArm);
  permRBox(0.135, 0.3, 0.15, 0.04, gloveSuit, 0, -0.14, 0, avatarRightArm, true);
  const avatarRightForearm = permRBox(
    0.14,
    0.3,
    0.16,
    0.04,
    gloveArmor,
    -0.04,
    -0.32,
    -0.14,
    avatarRightArm,
    true,
  );
  avatarRightForearm.rotation.x = 1.15;

  const avatarLeftArm = new THREE.Group();
  avatarLeftArm.position.set(-0.35, 0.48, 0);
  avatarSpine.add(avatarLeftArm);
  permRBox(0.13, 0.3, 0.15, 0.04, gloveSuit, 0, -0.14, 0, avatarLeftArm, true);
  const avatarLeftForearm = permRBox(
    0.135,
    0.32,
    0.15,
    0.04,
    gloveArmor,
    0.14,
    -0.28,
    -0.22,
    avatarLeftArm,
    true,
  );
  avatarLeftForearm.rotation.set(1.22, -0.48, 0);

  // 3rd-Person 7-Weapon Mount (Aligned with Right Hand & Chest Aim Line, -Z Forward!)
  const tpWeaponMount = new THREE.Group();
  tpWeaponMount.position.set(0.2, 0.34, -0.36);
  avatarSpine.add(tpWeaponMount);

  function buildCompact3pWeapons(mountParent: THREE.Group) {
    const groups = {} as Record<WeaponId, THREE.Group>;

    // 1. Rifle
    const gRifle = new THREE.Group();
    permRBox(0.09, 0.12, 0.58, 0.02, gunChassis, 0, 0, 0, gRifle, true);
    const rb = permCyl(0.02, 0.022, 0.44, 10, gunChrome, 0, 0.02, -0.44, gRifle);
    rb.rotation.x = Math.PI / 2;
    permBox(0.096, 0.02, 0.28, accentGlow, 0, 0.02, -0.24, gRifle);
    permRBox(0.06, 0.2, 0.1, 0.015, gunAlloy, 0, -0.14, -0.06, gRifle).rotation.x = 0.22;
    mountParent.add(gRifle);
    groups.rifle = gRifle;

    // 2. SMG
    const gSmg = new THREE.Group();
    gSmg.visible = false;
    permRBox(0.088, 0.11, 0.42, 0.02, gunChassis, 0, 0, 0.04, gSmg, true);
    const sup = permCyl(0.032, 0.032, 0.34, 12, darkMetal, 0, 0.015, -0.32, gSmg);
    sup.rotation.x = Math.PI / 2;
    const sRing = permCyl(0.035, 0.035, 0.03, 12, smgVioletGlow, 0, 0.015, -0.36, gSmg);
    sRing.rotation.x = Math.PI / 2;
    for (const s of [-1, 1]) {
      const dr = permCyl(0.06, 0.06, 0.09, 12, smgVioletGlow, s * 0.055, -0.11, -0.02, gSmg);
      dr.rotation.x = Math.PI / 2;
    }
    mountParent.add(gSmg);
    groups.smg = gSmg;

    // 3. Shotgun
    const gShot = new THREE.Group();
    gShot.visible = false;
    permRBox(0.11, 0.13, 0.54, 0.025, gunChassis, 0, 0, 0.02, gShot, true);
    for (const sx of [-0.028, 0.028]) {
      const sb = permCyl(0.024, 0.026, 0.56, 10, gunChrome, sx, 0.03, -0.38, gShot);
      sb.rotation.x = Math.PI / 2;
    }
    permRBox(0.12, 0.08, 0.22, 0.02, shotgunAmberGlow, 0, -0.04, -0.28, gShot);
    mountParent.add(gShot);
    groups.shotgun = gShot;

    // 4. DMR Sniper
    const gDmr = new THREE.Group();
    gDmr.visible = false;
    permRBox(0.09, 0.12, 0.64, 0.02, gunChassis, 0, 0, 0.04, gDmr, true);
    const db = permCyl(0.02, 0.025, 0.78, 10, gunChrome, 0, 0.02, -0.56, gDmr);
    db.rotation.x = Math.PI / 2;
    permBox(0.1, 0.024, 0.42, dmrIceGlow, 0, 0.02, -0.38, gDmr);
    const sc = permCyl(0.034, 0.032, 0.32, 12, gunAlloy, 0, 0.12, -0.02, gDmr);
    sc.rotation.x = Math.PI / 2;
    mountParent.add(gDmr);
    groups.dmr = gDmr;

    // 5. Revolver
    const gRev = new THREE.Group();
    gRev.visible = false;
    permRBox(0.075, 0.11, 0.26, 0.02, gunChassis, 0, 0, 0.06, gRev, true);
    permRBox(0.065, 0.09, 0.42, 0.015, gunChrome, 0, 0.025, -0.24, gRev, true);
    permBox(0.045, 0.018, 0.38, gunGold, 0, 0.075, -0.24, gRev);
    const rc = permCyl(0.056, 0.056, 0.12, 12, gunGold, 0, 0.02, 0.02, gRev);
    rc.rotation.x = Math.PI / 2;
    mountParent.add(gRev);
    groups.revolver = gRev;

    // 6. Plasma Caster
    const gPlasma = new THREE.Group();
    gPlasma.visible = false;
    permRBox(0.115, 0.13, 0.48, 0.025, gunChassis, 0, 0, 0.04, gPlasma, true);
    for (const py of [0.05, -0.04]) {
      permRBox(0.09, 0.026, 0.4, 0.01, gunChrome, 0, py, -0.34, gPlasma);
    }
    addPermMesh(new THREE.SphereGeometry(0.042, 12, 10), plasmaCyanGlow, 0, 0.005, -0.32, gPlasma);
    mountParent.add(gPlasma);
    groups.plasma = gPlasma;

    // 7. VULCAN-X6 6-Barrel Rotary Minigun (Player Exclusive!)
    const gMini = new THREE.Group();
    gMini.visible = false;
    permRBox(0.16, 0.16, 0.46, 0.03, gunChassis, 0, -0.02, 0.06, gMini, true);
    const mDrum = permCyl(0.088, 0.088, 0.28, 14, gunAlloy, 0, -0.01, -0.1, gMini);
    mDrum.rotation.x = Math.PI / 2;
    const tpBarrels = new THREE.Group();
    tpBarrels.position.set(0, 0, -0.44);
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      const brl = permCyl(
        0.013,
        0.014,
        0.64,
        8,
        gunChrome,
        Math.cos(a) * 0.046,
        Math.sin(a) * 0.046,
        0,
        tpBarrels,
      );
      brl.rotation.x = Math.PI / 2;
    }
    const clampRing = permCyl(0.072, 0.072, 0.038, 14, vampireGlow, 0, 0, -0.24, tpBarrels);
    clampRing.rotation.x = Math.PI / 2;
    gMini.add(tpBarrels);
    mountParent.add(gMini);
    groups.minigun = gMini;

    return { groups, tpBarrels };
  }

  const { groups: tpWeaponGroups, tpBarrels: tpMinigunBarrels } =
    buildCompact3pWeapons(tpWeaponMount);

  function applyAgentSkin(skinId: AgentSkinId): void {
    const skin = AGENT_SKINS[skinId] ?? AGENT_SKINS.cyber_emerald;
    gloveSuit.color.set(skin.suitColor);
    gloveArmor.color.set(skin.armorColor);
    gloveTrim.color.set(skin.trimColor);
    gloveGlow.color.set(skin.glowColor);
    gloveGlow.emissive.set(skin.glowColor);
    playerHeroLight.color.set(skin.glowColor);
    for (const [id, list] of Object.entries(skinOrnaments) as [AgentSkinId, THREE.Object3D[]][]) {
      const show = id === skin.id;
      for (const obj of list) obj.visible = show;
    }
  }
  applyAgentSkin('cyber_emerald');

  let minigunSpinVel = 0;
  let boltKick = 0;
  let pumpAnim = 0;
  let revolverTargetAngle = 0;

  function triggerWeaponAction(weapon: WeaponId): void {
    boltKick = 1.0;
    if (weapon === 'minigun') {
      minigunSpinVel = Math.min(44, Math.max(24, minigunSpinVel + 15));
    } else if (weapon === 'revolver') {
      revolverTargetAngle += Math.PI / 3;
    } else if (weapon === 'shotgun') {
      pumpAnim = 1.0;
    }
  }

  // Enhanced Multi-Ray Muzzle Starburst (1st-Person & 3rd-Person!)
  const muzzle = new THREE.PointLight('#ffd584', 0, 11.5);
  muzzle.position.set(0, 0.02, -1.04);
  weaponRig.add(muzzle);

  const tpMuzzleLight = new THREE.PointLight('#ffd584', 0, 9.5);
  tpMuzzleLight.position.set(0, 0.02, -0.82);
  tpWeaponMount.add(tpMuzzleLight);

  const flashMat = new THREE.MeshBasicMaterial({
    color: '#ffe89e',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  permanentMaterials.push(flashMat);

  function buildMuzzleStarburst(parent: THREE.Object3D, zOffset: number): THREE.Group {
    const g = new THREE.Group();
    g.position.set(0, 0.015, zOffset);
    permBox(0.3, 0.05, 0.01, flashMat, 0, 0, 0, g);
    permBox(0.05, 0.3, 0.01, flashMat, 0, 0, 0, g);
    const diag = permBox(0.22, 0.04, 0.01, flashMat, 0, 0, 0, g);
    diag.rotation.z = Math.PI / 4;
    permBox(0.048, 0.048, 0.26, flashMat, 0, 0, -0.09, g);
    addPermMesh(new THREE.RingGeometry(0.06, 0.11, 16), flashMat, 0, 0, -0.02, g);
    parent.add(g);
    return g;
  }

  const muzzleFlash = buildMuzzleStarburst(weaponRig, -1.02);
  const tpMuzzleFlash = buildMuzzleStarburst(tpWeaponMount, -0.82);
  let flashTimer = 0;

  function triggerMuzzleFlash(colorHex: string, isAds = false): void {
    flashMat.color.set(colorHex);
    flashMat.opacity = isAds ? 0.32 : 0.92;
    muzzle.color.set(colorHex);
    muzzle.intensity = isAds ? 4.5 : 9.0;
    tpMuzzleLight.color.set(colorHex);
    tpMuzzleLight.intensity = 7.5;
    const rot = Math.random() * Math.PI;
    muzzleFlash.rotation.z = rot;
    tpMuzzleFlash.rotation.z = rot;
    const scale = isAds ? 0.36 : 0.84 + Math.random() * 0.42;
    muzzleFlash.scale.setScalar(scale);
    tpMuzzleFlash.scale.setScalar(0.75 + Math.random() * 0.35);
    flashTimer = isAds ? 0.038 : 0.056;
  }

  function getThirdPersonMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3 {
    out.set(0, 0.02, -0.82);
    return tpWeaponMount.localToWorld(out);
  }

  let activeWeaponId: WeaponId = 'rifle';

  function setActiveWeaponModel(weapon: WeaponId): void {
    activeWeaponId = weapon;
    rifleGroup.visible = weapon === 'rifle';
    smgGroup.visible = weapon === 'smg';
    shotgunGroup.visible = weapon === 'shotgun';
    dmrGroup.visible = weapon === 'dmr';
    revolverGroup.visible = weapon === 'revolver';
    plasmaGroup.visible = weapon === 'plasma';
    minigunGroup.visible = weapon === 'minigun';
    for (const [id, grp] of Object.entries(tpWeaponGroups) as [WeaponId, THREE.Group][]) {
      grp.visible = id === weapon;
    }
  }

  function syncAdsVisuals(
    isAds: boolean,
    weapon: WeaponId,
    inPlay: boolean,
    cameraMode: CameraPerspective = 'fps',
  ): void {
    for (let i = 0; i < hipSightDots.length; i++) {
      hipSightDots[i].visible = !isAds;
    }
    if (!inPlay) return;
    if (cameraMode !== 'fps') {
      weaponRig.visible = false;
      playerAvatarGroup.visible = !(isAds && weapon === 'dmr');
    } else {
      playerAvatarGroup.visible = false;
      weaponRig.visible = !(isAds && weapon === 'dmr');
    }
  }

  function updatePlayerAvatar(pose: PlayerAvatarPoseInput): void {
    const isThirdPerson = pose.inLobbyShowcase || pose.cameraMode !== 'fps';
    if (!isThirdPerson) {
      playerAvatarGroup.visible = false;
      heroStageGroup.visible = false;
      return;
    }
    if (!pose.inLobbyShowcase && pose.ads && activeWeaponId === 'dmr') {
      playerAvatarGroup.visible = false;
      return;
    }

    playerAvatarGroup.visible = true;
    heroStageGroup.visible = pose.inLobbyShowcase;
    if (pose.inLobbyShowcase) {
      stageOuterRing.rotation.z = pose.elapsedSec * 0.55;
    }

    const crouchDrop = pose.crouching ? 0.38 : 0;
    playerAvatarGroup.position.set(pose.x, pose.footY, pose.z);
    playerAvatarGroup.rotation.y = pose.yaw;

    avatarBodyRoot.position.y = THREE.MathUtils.lerp(
      avatarBodyRoot.position.y,
      -crouchDrop,
      Math.min(1, pose.dt * 14),
    );

    const speedMag = Math.min(1, Math.hypot(pose.moveForward, pose.moveStrafe));
    const cycleFreq = pose.sprinting ? 13.5 : 9.6;
    const phase = pose.elapsedSec * cycleFreq;

    // Two-Joint Articulated Leg Cycle (Run, Strafe, Crouch, Airborne!)
    for (let idx = 0; idx < 2; idx++) {
      const leg = avatarLegPivots[idx];
      const legSign = idx === 0 ? 1 : -1;
      let targetHipX = 0;
      let targetHipZ = 0;
      let targetKneeX = 0;

      if (pose.airborne) {
        targetHipX = idx === 0 ? 0.58 : -0.18;
        targetKneeX = idx === 0 ? -0.95 : -0.35;
      } else if (pose.crouching) {
        const walkSwing = speedMag > 0.08 ? Math.sin(phase + (idx ? Math.PI : 0)) * 0.32 : 0;
        targetHipX = 0.72 + walkSwing;
        targetKneeX = -1.22;
      } else if (speedMag > 0.06) {
        const stride = Math.sin(phase + (idx ? Math.PI : 0));
        const lift = Math.max(0, Math.cos(phase + (idx ? Math.PI : 0)));
        targetHipX = stride * (pose.sprinting ? 0.68 : 0.48) * speedMag;
        targetHipZ = pose.moveStrafe * 0.22 * legSign;
        targetKneeX = -lift * (pose.sprinting ? 0.88 : 0.58) * speedMag;
      } else {
        targetHipZ = idx === 0 ? -0.04 : 0.04;
        targetKneeX = -0.05;
      }

      leg.hip.rotation.x = THREE.MathUtils.lerp(
        leg.hip.rotation.x,
        targetHipX,
        Math.min(1, pose.dt * 16),
      );
      leg.hip.rotation.z = THREE.MathUtils.lerp(
        leg.hip.rotation.z,
        targetHipZ,
        Math.min(1, pose.dt * 14),
      );
      leg.knee.rotation.x = THREE.MathUtils.lerp(
        leg.knee.rotation.x,
        targetKneeX,
        Math.min(1, pose.dt * 16),
      );
    }

    // Spine Pitch, Sprint Forward Lean, Breath & Head Tracking
    const breath = Math.sin(pose.elapsedSec * 2.4) * 0.018;
    const sprintLean = pose.sprinting && speedMag > 0.2 ? -0.14 : 0;
    const targetSpinePitch = THREE.MathUtils.clamp(
      pose.pitch * 0.55 + sprintLean + breath + pose.recoil * 0.06,
      -0.75,
      0.75,
    );
    avatarSpine.rotation.x = THREE.MathUtils.lerp(
      avatarSpine.rotation.x,
      targetSpinePitch,
      Math.min(1, pose.dt * 16),
    );
    avatarSpine.rotation.z = THREE.MathUtils.lerp(
      avatarSpine.rotation.z,
      -pose.moveStrafe * 0.08,
      Math.min(1, pose.dt * 12),
    );
    avatarHead.rotation.x = THREE.MathUtils.lerp(
      avatarHead.rotation.x,
      THREE.MathUtils.clamp(pose.pitch * 0.38, -0.5, 0.5),
      Math.min(1, pose.dt * 16),
    );
    avatarHead.rotation.y = pose.inLobbyShowcase ? Math.sin(pose.elapsedSec * 0.8) * 0.16 : 0;

    // Thruster Plume Intensity (flares during Sprint or Jump!)
    const plumeScale = pose.airborne
      ? 1.55 + Math.sin(pose.elapsedSec * 38) * 0.25
      : pose.sprinting && speedMag > 0.2
        ? 1.25 + Math.sin(pose.elapsedSec * 32) * 0.2
        : 0.42 + Math.sin(pose.elapsedSec * 8) * 0.08;
    for (const pl of avatarPlumes) {
      pl.scale.set(1, plumeScale, 1);
    }

    // 3rd-Person Weapon Recoil, Reload Tilt & [F] Flourish
    tpWeaponMount.position.z =
      -0.36 + pose.recoil * 0.075 + (pose.ads ? 0.04 : 0);
    tpWeaponMount.position.y = 0.34 - (pose.reloading ? 0.09 : 0) + pose.inspectWave * 0.06;
    tpWeaponMount.rotation.x = pose.reloading
      ? -0.45
      : pose.recoil * 0.08 + pose.inspectWave * 0.28;
    tpWeaponMount.rotation.z = pose.reloading ? -0.52 : pose.inspectWave * 0.45;
  }

  function updateWeaponAmmoBar(current: number, max: number, infinite = false): void {
    if (infinite) {
      ammoBarMat.color.set('#ff4d79');
      ammoBarMat.emissive.set('#ff4d79');
      for (let i = 0; i < ammoBars.length; i++) {
        ammoBars[i].scale.z = 1;
      }
      return;
    }
    const ratio = Math.max(0.04, Math.min(1, current / Math.max(1, max)));
    const hex = ratio > 0.4 ? '#69f7c6' : ratio > 0.2 ? '#ffbe55' : '#ff5353';
    ammoBarMat.color.set(hex);
    ammoBarMat.emissive.set(hex);
    for (let i = 0; i < ammoBars.length; i++) {
      ammoBars[i].scale.z = ratio;
    }
  }

  // =========================================================================
  // Sculpted 6-Class Enemy Androids (Ronin Katana Melee + All 6 Non-Minigun Guns!)
  // =========================================================================
  const sharedBotGeo = {
    chest: new RoundedBoxGeometry(0.74, 0.54, 0.42, 2, 0.08),
    abs: new RoundedBoxGeometry(0.56, 0.34, 0.34, 2, 0.05),
    pelvis: new RoundedBoxGeometry(0.6, 0.22, 0.36, 2, 0.05),
    pectoral: new RoundedBoxGeometry(0.64, 0.34, 0.12, 2, 0.04),
    backpack: new RoundedBoxGeometry(0.46, 0.5, 0.22, 2, 0.05),
    coreRing: new THREE.TorusGeometry(0.11, 0.022, 8, 18),
    coreLens: new THREE.CylinderGeometry(0.095, 0.095, 0.06, 12),
    neck: new THREE.CylinderGeometry(0.11, 0.14, 0.18, 10),
    helmet: new RoundedBoxGeometry(0.48, 0.44, 0.46, 2, 0.1),
    brow: new THREE.BoxGeometry(0.5, 0.07, 0.14),
    visor: new RoundedBoxGeometry(0.44, 0.14, 0.1, 2, 0.03),
    earPod: new THREE.CylinderGeometry(0.075, 0.075, 0.06, 10),
    headBeacon: new THREE.BoxGeometry(0.28, 0.045, 0.26),
    pauldron: new RoundedBoxGeometry(0.3, 0.28, 0.34, 2, 0.07),
    pauldronTrim: new THREE.BoxGeometry(0.05, 0.18, 0.26),
    bicep: new RoundedBoxGeometry(0.18, 0.36, 0.2, 2, 0.05),
    forearm: new RoundedBoxGeometry(0.19, 0.36, 0.22, 2, 0.05),
    thigh: new RoundedBoxGeometry(0.24, 0.42, 0.26, 2, 0.05),
    knee: new RoundedBoxGeometry(0.25, 0.16, 0.12, 2, 0.04),
    shin: new RoundedBoxGeometry(0.21, 0.42, 0.24, 2, 0.04),
    shinGlow: new THREE.BoxGeometry(0.12, 0.18, 0.04),
    boot: new RoundedBoxGeometry(0.27, 0.17, 0.4, 2, 0.04),
    // Class Silhouettes
    thrusterWing: new THREE.BoxGeometry(0.055, 0.56, 0.42),
    cloakFin: new THREE.BoxGeometry(0.04, 0.72, 0.3),
    riotShield: new RoundedBoxGeometry(0.66, 1.18, 0.05, 2, 0.04),
    shieldFrame: new THREE.BoxGeometry(0.7, 0.06, 0.07),
    titanCrest: new RoundedBoxGeometry(0.72, 0.14, 0.3, 2, 0.03),
    titanPod: new RoundedBoxGeometry(0.28, 0.36, 0.4, 2, 0.04),
    roninHorn: new THREE.ConeGeometry(0.045, 0.32, 6),
    roninSaya: new THREE.BoxGeometry(0.045, 0.07, 1.08),
    // Bot Loadout Weapons (Katana + 6 Ranged Guns — ZERO Minigun!)
    katanaHilt: new THREE.CylinderGeometry(0.024, 0.024, 0.28, 8),
    katanaTsuba: new THREE.CylinderGeometry(0.075, 0.075, 0.02, 12),
    katanaSpine: new THREE.BoxGeometry(0.022, 0.05, 1.12),
    katanaEdge: new THREE.BoxGeometry(0.016, 0.032, 1.16),
    botRifleBody: new RoundedBoxGeometry(0.11, 0.15, 0.58, 2, 0.02),
    botBarrel: new THREE.CylinderGeometry(0.022, 0.025, 0.46, 8),
    botSmgBody: new RoundedBoxGeometry(0.105, 0.13, 0.42, 2, 0.02),
    botDrum: new THREE.CylinderGeometry(0.075, 0.075, 0.12, 10),
    botShotgunBody: new RoundedBoxGeometry(0.13, 0.15, 0.62, 2, 0.025),
    botSniperBody: new RoundedBoxGeometry(0.1, 0.14, 0.94, 2, 0.02),
    botScope: new THREE.CylinderGeometry(0.035, 0.035, 0.32, 10),
    botRevolverBody: new RoundedBoxGeometry(0.09, 0.13, 0.46, 2, 0.02),
    botPlasmaBody: new RoundedBoxGeometry(0.13, 0.16, 0.56, 2, 0.025),
    botPlasmaCore: new THREE.SphereGeometry(0.05, 10, 8),
    muzzleTip: new THREE.BoxGeometry(0.06, 0.06, 0.06),
  };
  for (const g of Object.values(sharedBotGeo)) {
    permanentGeometries.push(g);
  }

  const wardenShieldGlassMat = new THREE.MeshBasicMaterial({
    color: '#4dff9b',
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  permanentMaterials.push(wardenShieldGlassMat);

  const bots: BotActor[] = [];
  const botHitboxMeshes: THREE.Object3D[] = [];

  function addBotPart(
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D,
    castShadow = false,
  ): THREE.Mesh {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = castShadow;
    m.receiveShadow = castShadow;
    parent.add(m);
    return m;
  }

  function tagHitbox(
    mesh: THREE.Mesh,
    botIndex: number,
    zone: HitboxZone,
    localList: THREE.Mesh[],
  ): THREE.Mesh {
    mesh.userData.botIndex = botIndex;
    mesh.userData.hitbox = zone;
    botHitboxMeshes.push(mesh);
    localList.push(mesh);
    return mesh;
  }

  function buildBotLoadoutModels(
    armPivot: THREE.Group,
    glowMat: THREE.MeshStandardMaterial,
    glowMeshes: THREE.Mesh[],
  ): Record<BotLoadoutId, THREE.Group> {
    // Note: Bot faces +Z in local space; right arm is s = +1 (or -1), forward is +Z!
    const katana = new THREE.Group();
    const hilt = addBotPart(sharedBotGeo.katanaHilt, gunGripMat, 0, -0.58, 0.16, katana);
    hilt.rotation.x = Math.PI / 2 - 0.38;
    const tsuba = addBotPart(sharedBotGeo.katanaTsuba, gunGold, 0, -0.53, 0.29, katana);
    tsuba.rotation.x = Math.PI / 2 - 0.38;
    const bladeHolder = new THREE.Group();
    bladeHolder.position.set(0, -0.53, 0.3);
    bladeHolder.rotation.x = -0.38;
    addBotPart(sharedBotGeo.katanaSpine, gunChrome, 0, 0.012, 0.56, bladeHolder, true);
    const kEdge = addBotPart(sharedBotGeo.katanaEdge, katanaBladeGlow, 0, -0.015, 0.58, bladeHolder);
    void kEdge;
    katana.add(bladeHolder);
    armPivot.add(katana);

    const rifle = new THREE.Group();
    addBotPart(sharedBotGeo.botRifleBody, gunChassis, 0, -0.56, 0.28, rifle, true);
    const rBrl = addBotPart(sharedBotGeo.botBarrel, gunChrome, 0, -0.54, 0.68, rifle);
    rBrl.rotation.x = Math.PI / 2;
    const rTip = addBotPart(sharedBotGeo.muzzleTip, glowMat, 0, -0.54, 0.9, rifle);
    glowMeshes.push(rTip);
    armPivot.add(rifle);

    const smg = new THREE.Group();
    addBotPart(sharedBotGeo.botSmgBody, gunChassis, 0, -0.56, 0.24, smg, true);
    const sSup = addBotPart(sharedBotGeo.botBarrel, darkMetal, 0, -0.55, 0.56, smg);
    sSup.rotation.x = Math.PI / 2;
    const sDrum = addBotPart(sharedBotGeo.botDrum, smgVioletGlow, 0, -0.66, 0.26, smg);
    sDrum.rotation.z = Math.PI / 2;
    armPivot.add(smg);

    const shotgun = new THREE.Group();
    addBotPart(sharedBotGeo.botShotgunBody, gunChassis, 0, -0.56, 0.3, shotgun, true);
    for (const bx of [-0.03, 0.03]) {
      const sb = addBotPart(sharedBotGeo.botBarrel, gunChrome, bx, -0.53, 0.72, shotgun);
      sb.rotation.x = Math.PI / 2;
    }
    addBotPart(sharedBotGeo.muzzleTip, shotgunAmberGlow, 0, -0.59, 0.52, shotgun);
    armPivot.add(shotgun);

    const dmr = new THREE.Group();
    addBotPart(sharedBotGeo.botSniperBody, gunChassis, 0, -0.55, 0.44, dmr, true);
    const dScope = addBotPart(sharedBotGeo.botScope, gunAlloy, 0, -0.44, 0.36, dmr);
    dScope.rotation.x = Math.PI / 2;
    addBotPart(sharedBotGeo.muzzleTip, dmrIceGlow, 0, -0.55, 0.93, dmr);
    armPivot.add(dmr);

    const revolver = new THREE.Group();
    addBotPart(sharedBotGeo.botRevolverBody, gunChrome, 0, -0.55, 0.28, revolver, true);
    addBotPart(sharedBotGeo.muzzleTip, gunGold, 0, -0.51, 0.38, revolver);
    armPivot.add(revolver);

    const plasma = new THREE.Group();
    addBotPart(sharedBotGeo.botPlasmaBody, gunChassis, 0, -0.56, 0.28, plasma, true);
    addBotPart(sharedBotGeo.botPlasmaCore, plasmaCyanGlow, 0, -0.55, 0.62, plasma);
    armPivot.add(plasma);

    return { katana, rifle, smg, shotgun, dmr, revolver, plasma };
  }

  function createBotActor(
    x: number,
    z: number,
    index: number,
    kind: BotKind = 'striker',
  ): BotActor {
    const spec = BOT_SPECS[kind];
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    scene.add(group);

    const torsoGroup = new THREE.Group();
    group.add(torsoGroup);

    const hitboxMeshes: THREE.Mesh[] = [];
    const armorMat = permMat(spec.armorColor, { metalness: 0.46, roughness: 0.32 });
    const secMat = permMat(spec.secondaryColor, { metalness: 0.54, roughness: 0.38 });
    const glowMat = permMat(spec.glowColor, {
      emissive: spec.glowColor,
      emissiveIntensity: 2.8,
      roughness: 0.18,
    });

    const body = tagHitbox(
      addBotPart(sharedBotGeo.chest, armorMat, 0, 1.5, 0, torsoGroup, true),
      index,
      'body',
      hitboxMeshes,
    );
    const abs = tagHitbox(
      addBotPart(sharedBotGeo.abs, secMat, 0, 1.14, 0, torsoGroup, true),
      index,
      'body',
      hitboxMeshes,
    );
    const pelvis = tagHitbox(
      addBotPart(sharedBotGeo.pelvis, armorMat, 0, 0.89, 0, group, true),
      index,
      'body',
      hitboxMeshes,
    );
    const chestPlate = tagHitbox(
      addBotPart(sharedBotGeo.pectoral, secMat, 0, 1.52, 0.2, torsoGroup),
      index,
      'body',
      hitboxMeshes,
    );
    const backpack = addBotPart(sharedBotGeo.backpack, secMat, 0, 1.48, -0.26, torsoGroup, true);
    const coreRing = addBotPart(sharedBotGeo.coreRing, armorMat, 0, 1.52, 0.25, torsoGroup);
    const core = tagHitbox(
      addBotPart(sharedBotGeo.coreLens, glowMat, 0, 1.52, 0.25, torsoGroup),
      index,
      'body',
      hitboxMeshes,
    );
    core.rotation.x = Math.PI / 2;

    tagHitbox(
      addBotPart(sharedBotGeo.neck, secMat, 0, 1.86, 0, torsoGroup),
      index,
      'head',
      hitboxMeshes,
    );
    const head = tagHitbox(
      addBotPart(sharedBotGeo.helmet, armorMat, 0, 2.1, 0, torsoGroup, true),
      index,
      'head',
      hitboxMeshes,
    );
    const brow = addBotPart(sharedBotGeo.brow, secMat, 0, 2.22, 0.21, torsoGroup);
    brow.rotation.x = 0.22;
    const visor = tagHitbox(
      addBotPart(sharedBotGeo.visor, glowMat, 0, 2.1, 0.22, torsoGroup),
      index,
      'head',
      hitboxMeshes,
    );
    for (const side of [-1, 1]) {
      const ear = addBotPart(sharedBotGeo.earPod, secMat, side * 0.26, 2.1, 0, torsoGroup);
      ear.rotation.z = Math.PI / 2;
    }
    const headBeacon = tagHitbox(
      addBotPart(sharedBotGeo.headBeacon, glowMat, 0, 2.34, 0, torsoGroup),
      index,
      'head',
      hitboxMeshes,
    );

    // Heavy Titan: Centurion Crest + Dual Shoulder Armor Pods
    const crest = tagHitbox(
      addBotPart(sharedBotGeo.titanCrest, glowMat, 0, 2.42, -0.02, torsoGroup),
      index,
      'head',
      hitboxMeshes,
    );
    const podLeft = addBotPart(sharedBotGeo.titanPod, armorMat, -0.52, 1.94, -0.1, torsoGroup);
    const podRight = addBotPart(sharedBotGeo.titanPod, armorMat, 0.52, 1.94, -0.1, torsoGroup);

    // Rusher: Swept Dual Valkyrie Thruster Wings
    const wingL = addBotPart(sharedBotGeo.thrusterWing, glowMat, -0.34, 1.66, -0.32, torsoGroup);
    wingL.rotation.set(-0.42, -0.22, 0.18);
    const wingR = addBotPart(sharedBotGeo.thrusterWing, glowMat, 0.34, 1.66, -0.32, torsoGroup);
    wingR.rotation.set(-0.42, 0.22, -0.18);

    // Ronin Melee Sword Assassin: Samurai Kabuto Crescent Horns + Back Katana Saya Scabbard!
    const roninHornL = addBotPart(sharedBotGeo.roninHorn, glowMat, -0.18, 2.42, 0.14, torsoGroup);
    roninHornL.rotation.set(-0.22, 0, 0.42);
    const roninHornR = addBotPart(sharedBotGeo.roninHorn, glowMat, 0.18, 2.42, 0.14, torsoGroup);
    roninHornR.rotation.set(-0.22, 0, -0.42);
    const roninSaya = addBotPart(sharedBotGeo.roninSaya, secMat, -0.12, 1.42, -0.34, torsoGroup);
    roninSaya.rotation.set(0.35, 0, 0.65);

    // Phantom: Recon Stealth Cloak Stabilizers
    const cloakL = addBotPart(sharedBotGeo.cloakFin, secMat, -0.32, 1.32, -0.28, torsoGroup);
    cloakL.rotation.set(0.18, 0, 0.14);
    const cloakR = addBotPart(sharedBotGeo.cloakFin, secMat, 0.32, 1.32, -0.28, torsoGroup);
    cloakR.rotation.set(0.18, 0, -0.14);

    const rusherGear: THREE.Object3D[] = [wingL, wingR];
    const roninGear: THREE.Object3D[] = [roninHornL, roninHornR, roninSaya];
    const phantomGear: THREE.Object3D[] = [cloakL, cloakR];
    const wardenGear: THREE.Object3D[] = [];
    const heavyGear: THREE.Object3D[] = [crest, podLeft, podRight];

    const limbs: THREE.Object3D[] = [];
    const armorMeshes: THREE.Mesh[] = [body, pelvis, coreRing, head, podLeft, podRight];
    const secondaryMeshes: THREE.Mesh[] = [
      abs,
      chestPlate,
      backpack,
      brow,
      cloakL,
      cloakR,
      roninSaya,
    ];
    const glowMeshes: THREE.Mesh[] = [
      core,
      visor,
      headBeacon,
      crest,
      wingL,
      wingR,
      roninHornL,
      roninHornR,
    ];

    let leftArmPivot!: THREE.Group;
    let rightArmPivot!: THREE.Group;
    let loadoutGroups!: Record<BotLoadoutId, THREE.Group>;

    for (const s of [-1, 1]) {
      const shoulder = tagHitbox(
        addBotPart(sharedBotGeo.pauldron, armorMat, s * 0.54, 1.68, 0, torsoGroup, true),
        index,
        'limb',
        hitboxMeshes,
      );
      const shoulderStrip = addBotPart(
        sharedBotGeo.pauldronTrim,
        glowMat,
        s * 0.69,
        1.68,
        0,
        torsoGroup,
      );
      armorMeshes.push(shoulder);
      glowMeshes.push(shoulderStrip);

      const armPivot = new THREE.Group();
      armPivot.position.set(s * 0.54, 1.56, 0);
      torsoGroup.add(armPivot);
      const bicep = tagHitbox(
        addBotPart(sharedBotGeo.bicep, secMat, 0, -0.18, 0, armPivot),
        index,
        'limb',
        hitboxMeshes,
      );
      const forearm = tagHitbox(
        addBotPart(sharedBotGeo.forearm, armorMat, 0, -0.48, 0.06, armPivot, true),
        index,
        'limb',
        hitboxMeshes,
      );
      forearm.rotation.x = -0.28;
      secondaryMeshes.push(bicep);
      armorMeshes.push(forearm);

      if (s === -1) {
        leftArmPivot = armPivot;
        const shieldGroup = new THREE.Group();
        shieldGroup.position.set(0.18, -0.32, 0.38);
        addBotPart(sharedBotGeo.riotShield, wardenShieldGlassMat, 0, 0, 0, shieldGroup);
        const sTop = addBotPart(sharedBotGeo.shieldFrame, glowMat, 0, 0.58, 0, shieldGroup);
        const sBot = addBotPart(sharedBotGeo.shieldFrame, glowMat, 0, -0.58, 0, shieldGroup);
        glowMeshes.push(sTop, sBot);
        armPivot.add(shieldGroup);
        wardenGear.push(shieldGroup);
      } else {
        rightArmPivot = armPivot;
        loadoutGroups = buildBotLoadoutModels(armPivot, glowMat, glowMeshes);
      }
      limbs.push(armPivot);

      const legPivot = new THREE.Group();
      legPivot.position.set(s * 0.23, 0.84, 0);
      group.add(legPivot);
      const thigh = tagHitbox(
        addBotPart(sharedBotGeo.thigh, secMat, 0, -0.21, 0, legPivot, true),
        index,
        'limb',
        hitboxMeshes,
      );
      const knee = tagHitbox(
        addBotPart(sharedBotGeo.knee, armorMat, 0, -0.4, 0.13, legPivot),
        index,
        'limb',
        hitboxMeshes,
      );
      const shin = tagHitbox(
        addBotPart(sharedBotGeo.shin, armorMat, 0, -0.58, -0.01, legPivot, true),
        index,
        'limb',
        hitboxMeshes,
      );
      const shinBeacon = addBotPart(sharedBotGeo.shinGlow, glowMat, 0, -0.56, 0.12, legPivot);
      const boot = tagHitbox(
        addBotPart(sharedBotGeo.boot, secMat, 0, -0.76, 0.06, legPivot, true),
        index,
        'limb',
        hitboxMeshes,
      );
      secondaryMeshes.push(thigh, boot);
      armorMeshes.push(knee, shin);
      glowMeshes.push(shinBeacon);
      limbs.push(legPivot);
    }

    const hpCanvas = document.createElement('canvas');
    hpCanvas.width = 256;
    hpCanvas.height = 58;
    const hpTex = new THREE.CanvasTexture(hpCanvas);
    hpTex.colorSpace = THREE.SRGBColorSpace;
    permanentTextures.push(hpTex);
    const hpMat = new THREE.SpriteMaterial({
      map: hpTex,
      transparent: true,
      depthTest: false,
    });
    permanentMaterials.push(hpMat);
    const hpSprite = new THREE.Sprite(hpMat);
    hpSprite.position.set(0, 2.78, 0);
    hpSprite.scale.set(1.72, 0.4, 1);
    hpSprite.visible = false;
    group.add(hpSprite);

    const actor: BotActor = {
      index,
      kind,
      loadout: 'rifle',
      group,
      torsoGroup,
      rightArmPivot,
      leftArmPivot,
      body,
      hitboxMeshes,
      armorMeshes,
      secondaryMeshes,
      glowMeshes,
      rusherGear,
      roninGear,
      phantomGear,
      wardenGear,
      heavyGear,
      loadoutGroups,
      limbs,
      hpSprite,
      hpCanvas,
      lastHpRatio: -1,
      health: spec.maxHealth,
      maxHealth: spec.maxHealth,
      speed: spec.speed,
      phase: Math.random() * 7,
      cooldown: 1 + Math.random() * 2.4,
      slashAnim: 0,
      dead: false,
      hitFlash: 0,
      wasFlashing: false,
      deathAt: 0,
    };
    configureBotKind(actor, kind, index);
    bots.push(actor);
    return actor;
  }

  function updateBotHealthBar(bot: BotActor, forceVisible = false): void {
    if (bot.dead || bot.health <= 0 || (!forceVisible && bot.health >= bot.maxHealth)) {
      bot.hpSprite.visible = false;
      if (bot.health >= bot.maxHealth) bot.lastHpRatio = -1;
      return;
    }
    bot.hpSprite.visible = true;
    const ratio = Math.max(0, bot.health / bot.maxHealth);
    if (Math.abs(ratio - bot.lastHpRatio) > 0.006) {
      bot.lastHpRatio = ratio;
      const spec = BOT_SPECS[bot.kind];
      const wepShort = BOT_WEAPON_TUNING[bot.loadout].code.split('-')[0];
      drawBotHpBar(bot.hpCanvas, `${spec.label} · ${wepShort}`, ratio, spec.glowColor);
      const map = (bot.hpSprite.material as THREE.SpriteMaterial).map;
      if (map) map.needsUpdate = true;
    }
  }

  function syncBotHighlightMaterial(bot: BotActor): void {
    const spec = BOT_SPECS[bot.kind];
    for (const m of bot.armorMeshes) {
      const matStd = m.material as THREE.MeshStandardMaterial;
      matStd.color.set(spec.armorColor);
      matStd.emissive.set(enemyHighlightEnabled ? spec.glowColor : '#000000');
      matStd.emissiveIntensity = enemyHighlightEnabled ? 0.16 : 0;
    }
    for (const g of bot.glowMeshes) {
      const gm = g.material as THREE.MeshStandardMaterial;
      gm.color.set(spec.glowColor);
      gm.emissive.set(spec.glowColor);
      gm.emissiveIntensity = enemyHighlightEnabled ? 2.9 : 1.7;
    }
    bot.wasFlashing = false;
  }

  function setBotHitFlashVisual(bot: BotActor, flashing: boolean): void {
    if (bot.wasFlashing === flashing) return;
    bot.wasFlashing = flashing;
    const matStd = bot.body.material as THREE.MeshStandardMaterial;
    if (flashing) {
      matStd.emissive.setHex(0xff6644);
      matStd.emissiveIntensity = 1.15;
    } else {
      const spec = BOT_SPECS[bot.kind];
      matStd.emissive.set(enemyHighlightEnabled ? spec.glowColor : '#000000');
      matStd.emissiveIntensity = enemyHighlightEnabled ? 0.16 : 0;
    }
  }

  function configureBotKind(bot: BotActor, kind: BotKind, weaponSeed = bot.index): void {
    const spec = BOT_SPECS[kind];
    const loadout = pickBotLoadout(kind, weaponSeed);
    bot.kind = kind;
    bot.loadout = loadout;
    bot.slashAnim = 0;
    bot.maxHealth = spec.maxHealth;
    bot.speed = spec.speed * (0.94 + (bot.index % 3) * 0.06);
    bot.group.scale.setScalar(spec.scale);
    bot.torsoGroup.rotation.set(kind === 'ronin' ? 0.18 : kind === 'rusher' ? 0.12 : 0, 0, 0);
    bot.rightArmPivot.rotation.set(0, 0, 0);

    for (const o of bot.rusherGear) o.visible = kind === 'rusher';
    for (const o of bot.roninGear) o.visible = kind === 'ronin';
    for (const o of bot.phantomGear) o.visible = kind === 'phantom';
    for (const o of bot.wardenGear) o.visible = kind === 'warden';
    for (const o of bot.heavyGear) o.visible = kind === 'heavy';

    for (const [id, grp] of Object.entries(bot.loadoutGroups) as [BotLoadoutId, THREE.Group][]) {
      grp.visible = id === loadout;
    }

    for (const s of bot.secondaryMeshes) {
      (s.material as THREE.MeshStandardMaterial).color.set(spec.secondaryColor);
    }
    syncBotHighlightMaterial(bot);
    bot.hpSprite.visible = false;
    bot.lastHpRatio = -1;
  }

  function setEnemyHighlight(enabled: boolean): void {
    enemyHighlightEnabled = enabled;
    for (const bot of bots) {
      syncBotHighlightMaterial(bot);
    }
  }

  for (let i = 0; i < 8; i++) {
    const actor = createBotActor(0, -20, i, 'striker');
    if (i >= 6) {
      actor.dead = true;
      actor.group.visible = false;
    }
  }

  // =========================================================================
  // Single-Draw-Call InstancedMesh VFX Pools + Cyber-Katana Slash Arcs!
  // =========================================================================
  const _zeroMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
  const _instMat4 = new THREE.Matrix4();
  const _instPos = new THREE.Vector3();
  const _instQuat = new THREE.Quaternion();
  const _instEuler = new THREE.Euler();
  const _instScale = new THREE.Vector3();
  const _instColor = new THREE.Color();
  const _zAxis = new THREE.Vector3(0, 0, 1);

  // 1. Pooled Tracers
  const TRACER_POOL_SIZE = 42;
  const tracerPool: PooledTracer[] = [];
  let tracerCursor = 0;
  for (let i = 0; i < TRACER_POOL_SIZE; i++) {
    const arr = new Float32Array(6);
    const posAttr = new THREE.BufferAttribute(arr, 3);
    posAttr.setUsage(THREE.DynamicDrawUsage);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', posAttr);
    permanentGeometries.push(geo);
    const mat = new THREE.LineBasicMaterial({
      color: '#8effd8',
      transparent: true,
      opacity: 0.94,
      depthWrite: false,
    });
    permanentMaterials.push(mat);
    const line = new THREE.Line(geo, mat);
    line.visible = false;
    line.frustumCulled = false;
    scene.add(line);
    tracerPool.push({ line, posAttr, mat, life: 0, maxLife: 0.13, active: false });
  }

  // 2. Pooled 3D Cyber-Katana Crescent Slash Arcs!
  const slashGeo = new THREE.RingGeometry(0.68, 1.38, 22, 1, -1.1, 2.2);
  permanentGeometries.push(slashGeo);
  const SLASH_POOL_SIZE = 6;
  const slashPool: PooledSlashArc[] = [];
  let slashCursor = 0;
  for (let i = 0; i < SLASH_POOL_SIZE; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#ff3864',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    permanentMaterials.push(mat);
    const mesh = new THREE.Mesh(slashGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    slashPool.push({ mesh, mat, life: 0, maxLife: 0.24, active: false });
  }

  // 3. Instanced Sparks
  const SPARK_POOL_SIZE = 160;
  const sparkGeo = new THREE.BoxGeometry(0.08, 0.08, 0.14);
  const sparkMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  permanentGeometries.push(sparkGeo);
  permanentMaterials.push(sparkMat);
  const sparkInstanced = new THREE.InstancedMesh(sparkGeo, sparkMat, SPARK_POOL_SIZE);
  sparkInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  sparkInstanced.frustumCulled = false;
  const sparkStates: SparkState[] = [];
  for (let i = 0; i < SPARK_POOL_SIZE; i++) {
    sparkInstanced.setMatrixAt(i, _zeroMatrix);
    sparkInstanced.setColorAt(i, _instColor.setHex(0xff8a59));
    sparkStates.push({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
      maxLife: 0.28,
      active: false,
    });
  }
  scene.add(sparkInstanced);
  let sparkCursor = 0;

  // 4. Instanced Brass Shells
  const SHELL_POOL_SIZE = 32;
  const shellGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.056, 8);
  permanentGeometries.push(shellGeo);
  const shellInstanced = new THREE.InstancedMesh(shellGeo, brassMat, SHELL_POOL_SIZE);
  shellInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  shellInstanced.frustumCulled = false;
  const shellStates: ShellState[] = [];
  for (let i = 0; i < SHELL_POOL_SIZE; i++) {
    shellInstanced.setMatrixAt(i, _zeroMatrix);
    shellStates.push({
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      rx: 0,
      ry: 0,
      rz: 0,
      vrx: 0,
      vrz: 0,
      life: 0,
      active: false,
    });
  }
  scene.add(shellInstanced);
  let shellCursor = 0;

  // 5. Instanced Surface Impact Decals
  const DECAL_POOL_SIZE = 36;
  const decalGeo = new THREE.RingGeometry(0.04, 0.13, 14);
  const decalMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  permanentGeometries.push(decalGeo);
  permanentMaterials.push(decalMat);
  const decalInstanced = new THREE.InstancedMesh(decalGeo, decalMat, DECAL_POOL_SIZE);
  decalInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  decalInstanced.frustumCulled = false;
  const decalStates: ImpactRingState[] = [];
  for (let i = 0; i < DECAL_POOL_SIZE; i++) {
    decalInstanced.setMatrixAt(i, _zeroMatrix);
    decalInstanced.setColorAt(i, _instColor.setHex(0x8effd8));
    decalStates.push({
      pos: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      life: 0,
      maxLife: 2.2,
      active: false,
    });
  }
  scene.add(decalInstanced);
  let decalCursor = 0;

  // 6. Pooled Shockwave Rings & Plasma AoE Spheres
  const shockGeo = new THREE.RingGeometry(0.25, 0.46, 28);
  const blastSphereGeo = new THREE.SphereGeometry(1, 18, 14);
  permanentGeometries.push(shockGeo, blastSphereGeo);

  const SHOCK_POOL_SIZE = 14;
  const shockPool: PooledShockwave[] = [];
  let shockCursor = 0;
  for (let i = 0; i < SHOCK_POOL_SIZE; i++) {
    const isSphere = i >= 10;
    const mat = new THREE.MeshBasicMaterial({
      color: '#ff6b35',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    permanentMaterials.push(mat);
    const mesh = new THREE.Mesh(isSphere ? blastSphereGeo : shockGeo, mat);
    if (!isSphere) mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    shockPool.push({ mesh, mat, isSphere, life: 0, maxLife: 0.44, maxScale: 5.0, active: false });
  }

  // 7. Pooled 3D Damage Popups
  const POPUP_POOL_SIZE = 22;
  const popupPool: PooledPopup[] = [];
  let popupCursor = 0;
  for (let i = 0; i < POPUP_POOL_SIZE; i++) {
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    permanentTextures.push(texture);
    const mat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
    });
    permanentMaterials.push(mat);
    const sprite = new THREE.Sprite(mat);
    sprite.visible = false;
    scene.add(sprite);
    popupPool.push({ sprite, mat, texture, ctx, vy: 1.55, life: 0, maxLife: 0.62, active: false });
  }

  const _shellLocal = new THREE.Vector3();
  const _shellDir = new THREE.Vector3();
  const _deathPoint = new THREE.Vector3();
  const _slashSparkPoint = new THREE.Vector3();

  function spawnTracer(from: THREE.Vector3, to: THREE.Vector3, color: string, life = 0.12): void {
    const item = tracerPool[tracerCursor];
    tracerCursor = (tracerCursor + 1) % TRACER_POOL_SIZE;
    const arr = item.posAttr.array as Float32Array;
    arr[0] = from.x;
    arr[1] = from.y;
    arr[2] = from.z;
    arr[3] = to.x;
    arr[4] = to.y;
    arr[5] = to.z;
    item.posAttr.needsUpdate = true;
    item.mat.color.set(color);
    item.mat.opacity = 0.94;
    item.life = life;
    item.maxLife = life;
    item.active = true;
    item.line.visible = true;
  }

  function triggerBotSlash(bot: BotActor): void {
    bot.slashAnim = 1.0;
    const arc = slashPool[slashCursor];
    slashCursor = (slashCursor + 1) % SLASH_POOL_SIZE;
    const yaw = bot.group.rotation.y;
    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    arc.mesh.position.set(
      bot.group.position.x + fwdX * 0.95,
      bot.group.position.y + 1.38,
      bot.group.position.z + fwdZ * 0.95,
    );
    arc.mesh.rotation.set(Math.PI * 0.35, yaw, (bot.index % 2 === 0 ? 1 : -1) * 0.58);
    arc.mesh.scale.setScalar(0.72);
    arc.mat.color.set('#ff3864');
    arc.mat.opacity = 0.95;
    arc.life = 0.24;
    arc.maxLife = 0.24;
    arc.active = true;
    arc.mesh.visible = true;

    _slashSparkPoint.copy(arc.mesh.position);
    spawnImpact(_slashSparkPoint, '#ff6b8b', 8);
  }

  function spawnImpact(
    point: THREE.Vector3,
    color: string,
    count = 6,
    surfaceNormal?: THREE.Vector3,
  ): void {
    const scaledCount = currentQuality === 'low' ? Math.ceil(count * 0.4) : count;
    _instColor.set(color);
    for (let i = 0; i < scaledCount; i++) {
      const idx = sparkCursor;
      sparkCursor = (sparkCursor + 1) % SPARK_POOL_SIZE;
      const s = sparkStates[idx];
      s.x = point.x;
      s.y = point.y;
      s.z = point.z;
      s.vx = (Math.random() - 0.5) * 6.8 + (surfaceNormal ? surfaceNormal.x * 2.5 : 0);
      s.vy = 1.5 + Math.random() * 4.8 + (surfaceNormal ? surfaceNormal.y * 2.5 : 0);
      s.vz = (Math.random() - 0.5) * 6.8 + (surfaceNormal ? surfaceNormal.z * 2.5 : 0);
      s.maxLife = 0.24 + Math.random() * 0.15;
      s.life = s.maxLife;
      s.active = true;
      sparkInstanced.setColorAt(idx, _instColor);
    }
    if (sparkInstanced.instanceColor) sparkInstanced.instanceColor.needsUpdate = true;

    if (surfaceNormal && currentQuality !== 'low') {
      const dIdx = decalCursor;
      decalCursor = (decalCursor + 1) % DECAL_POOL_SIZE;
      const d = decalStates[dIdx];
      d.pos.copy(point).addScaledVector(surfaceNormal, 0.015);
      d.quat.setFromUnitVectors(_zAxis, surfaceNormal);
      d.maxLife = 2.0;
      d.life = 2.0;
      d.active = true;
      decalInstanced.setColorAt(dIdx, _instColor);
      if (decalInstanced.instanceColor) decalInstanced.instanceColor.needsUpdate = true;
    }
  }

  function spawnPlasmaBlast(point: THREE.Vector3, radius: number, colorHex: string): void {
    spawnImpact(point, colorHex, 14);
    const sphereIdx = 10 + (shockCursor % 4);
    shockCursor++;
    const sw = shockPool[sphereIdx];
    sw.mat.color.set(colorHex);
    sw.mat.opacity = 0.58;
    sw.mesh.position.copy(point);
    sw.mesh.scale.setScalar(0.25);
    sw.life = 0.28;
    sw.maxLife = 0.28;
    sw.maxScale = radius;
    sw.active = true;
    sw.mesh.visible = true;
  }

  function spawnShellCasing(thirdPerson = false, playerYaw = 0): void {
    if (currentQuality === 'low') return;
    if (thirdPerson) {
      _shellLocal.set(0.08, 0.04, -0.1);
      tpWeaponMount.localToWorld(_shellLocal);
      _shellDir.set(Math.cos(playerYaw), 0.45, -Math.sin(playerYaw)).normalize();
    } else {
      _shellLocal.set(0.12, 0.04, -0.05);
      weaponRig.localToWorld(_shellLocal);
      _shellDir.set(1, 0.42, -0.15).applyQuaternion(camera.quaternion).normalize();
    }

    const idx = shellCursor;
    shellCursor = (shellCursor + 1) % SHELL_POOL_SIZE;
    const c = shellStates[idx];
    c.x = _shellLocal.x;
    c.y = _shellLocal.y;
    c.z = _shellLocal.z;
    c.rx = Math.random() * 3;
    c.ry = Math.random() * 3;
    c.rz = Math.random() * 3;
    const speed = 2.2 + Math.random() * 1.1;
    c.vx = _shellDir.x * speed;
    c.vy = _shellDir.y * speed + 1.1;
    c.vz = _shellDir.z * speed;
    c.vrx = 10 + Math.random() * 12;
    c.vrz = 8 + Math.random() * 12;
    c.life = 0.95;
    c.active = true;
  }

  function spawnDeathBurst(x: number, z: number, colorHex: string): void {
    _deathPoint.set(x, 1.38, z);
    spawnImpact(_deathPoint, colorHex, 18);
    for (let w = 0; w < 2; w++) {
      const slot = (shockCursor + w) % 10;
      const sw = shockPool[slot];
      sw.mat.color.set(w === 0 ? colorHex : '#ffffff');
      sw.mat.opacity = w === 0 ? 0.92 : 0.65;
      sw.mesh.position.set(x, 0.04 + w * 0.35, z);
      sw.mesh.scale.setScalar(0.8);
      sw.life = 0.44 - w * 0.1;
      sw.maxLife = sw.life;
      sw.maxScale = w === 0 ? 5.2 : 3.4;
      sw.active = true;
      sw.mesh.visible = true;
    }
    shockCursor += 2;
  }

  function spawnDamagePopup(
    point: THREE.Vector3,
    damage: number,
    headshot: boolean,
    lifesteal = false,
  ): void {
    const p = popupPool[popupCursor];
    popupCursor = (popupCursor + 1) % POPUP_POOL_SIZE;
    const ctx = p.ctx;
    ctx.clearRect(0, 0, 180, 64);
    ctx.font = headshot
      ? '900 38px "Barlow Condensed", Arial'
      : '800 30px "Barlow Condensed", Arial';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.88)';
    ctx.lineWidth = 5;
    const text = headshot ? `⚡ ${damage}` : `${damage}`;
    ctx.strokeText(text, 90, 44);
    ctx.fillStyle = headshot ? '#ffe46b' : lifesteal ? '#ff7ea2' : '#ffffff';
    ctx.fillText(text, 90, 44);

    p.texture.needsUpdate = true;
    p.mat.opacity = 1;
    p.sprite.position.set(
      point.x + (Math.random() - 0.5) * 0.25,
      point.y + 0.24,
      point.z,
    );
    const scale = headshot ? 1.05 : 0.78;
    p.sprite.scale.set(scale * 1.6, scale * 0.58, 1);
    p.vy = 1.55;
    p.life = 0.58;
    p.maxLife = 0.58;
    p.active = true;
    p.sprite.visible = true;
  }

  function clearActiveEffects(): void {
    for (let i = 0; i < TRACER_POOL_SIZE; i++) {
      tracerPool[i].active = false;
      tracerPool[i].line.visible = false;
    }
    for (let i = 0; i < SLASH_POOL_SIZE; i++) {
      slashPool[i].active = false;
      slashPool[i].mesh.visible = false;
    }
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      sparkStates[i].active = false;
      sparkInstanced.setMatrixAt(i, _zeroMatrix);
    }
    sparkInstanced.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < SHELL_POOL_SIZE; i++) {
      shellStates[i].active = false;
      shellInstanced.setMatrixAt(i, _zeroMatrix);
    }
    shellInstanced.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < DECAL_POOL_SIZE; i++) {
      decalStates[i].active = false;
      decalInstanced.setMatrixAt(i, _zeroMatrix);
    }
    decalInstanced.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < SHOCK_POOL_SIZE; i++) {
      shockPool[i].active = false;
      shockPool[i].mesh.visible = false;
    }
    for (let i = 0; i < POPUP_POOL_SIZE; i++) {
      popupPool[i].active = false;
      popupPool[i].sprite.visible = false;
    }
  }

  function updateEffects(dt: number, elapsedSec: number): void {
    skyMat.uniforms.uTime.value = elapsedSec;

    updateMechanic(dt);

    // Animate falling snow (Christmas event)
    if (snow.visible) {
      for (let i = 0; i < snowCount; i++) {
        let py = snowPositions[i * 3 + 1] - dt * 1.8;
        let px = snowPositions[i * 3] + Math.sin(elapsedSec * 0.8 + i) * dt * 0.4;
        if (py < 0) {
          py = 16;
          px = (Math.random() - 0.5) * 70;
          snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 70;
        }
        snowPositions[i * 3] = px;
        snowPositions[i * 3 + 1] = py;
      }
      snowAttr.needsUpdate = true;
    }

    if (flashTimer > 0) {
      flashTimer -= dt;
      if (flashTimer <= 0) {
        flashMat.opacity = 0;
      }
    }
    muzzle.intensity = Math.max(0, muzzle.intensity - dt * 75);
    tpMuzzleLight.intensity = Math.max(0, tpMuzzleLight.intensity - dt * 75);

    // Animated Moving Weapon Parts (1st-Person & 3rd-Person!)
    if (minigunSpinVel > 0.001) {
      const spinStep = minigunSpinVel * dt;
      minigunBarrels.rotation.z += spinStep;
      tpMinigunBarrels.rotation.z += spinStep;
      minigunSpinVel = Math.max(0, minigunSpinVel - dt * 24);
    }
    if (boltKick > 0.001) {
      boltKick = Math.max(0, boltKick - dt * 14);
      rifleBolt.position.z = -0.02 + boltKick * 0.09;
      smgBolt.position.z = -0.06 + boltKick * 0.08;
    }
    if (pumpAnim > 0.001) {
      pumpAnim = Math.max(0, pumpAnim - dt * 3.8);
      shotgunPump.position.z = -0.38 + Math.sin(pumpAnim * Math.PI) * 0.11;
    }
    revolverCylinder.rotation.z = THREE.MathUtils.lerp(
      revolverCylinder.rotation.z,
      revolverTargetAngle,
      Math.min(1, dt * 18),
    );
    if (plasmaGroup.visible) {
      plasmaRingA.rotation.z = elapsedSec * 3.2;
      plasmaRingA.rotation.x = Math.sin(elapsedSec * 1.8) * 0.45;
      plasmaRingB.rotation.y = -elapsedSec * 4.1;
    }

    if (builtMap) {
      if (builtMap.outerRing) builtMap.outerRing.rotation.z = elapsedSec * 0.14;
      if (builtMap.innerRing) builtMap.innerRing.rotation.z = -elapsedSec * 0.24;
      if (builtMap.spinGroup) {
        builtMap.spinGroup.rotation.y = elapsedSec * 0.45;
        builtMap.spinGroup.position.y = 6.6 + Math.sin(elapsedSec * 1.6) * 0.28;
      }
      if (builtMap.secondarySpinGroup) {
        builtMap.secondarySpinGroup.rotation.y = elapsedSec * 0.65;
      }
      if (builtMap.liquidMat) {
        builtMap.liquidMat.uniforms.uTime.value = elapsedSec;
      }
    }

    if (currentQuality !== 'low') {
      const verticalVel =
        activeMapSpec.id === 'cryo_glacier'
          ? -1.45
          : activeMapSpec.id === 'solar_foundry' || activeMapSpec.id === 'crimson_citadel'
            ? 1.55
            : activeMapSpec.id === 'zenith_temple'
              ? -0.55
              : 0.18;
      for (let i = 0; i < moteCount; i++) {
        let py = motePositions[i * 3 + 1] + verticalVel * dt;
        if (py < 0.25) py = 10.8;
        else if (py > 10.8) py = 0.25;
        motePositions[i * 3 + 1] = py;
      }
      moteAttr.needsUpdate = true;
      motes.rotation.y = elapsedSec * 0.025;
    }

    for (let i = 0; i < TRACER_POOL_SIZE; i++) {
      const item = tracerPool[i];
      if (!item.active) continue;
      item.life -= dt;
      if (item.life <= 0) {
        item.active = false;
        item.line.visible = false;
      } else {
        item.mat.opacity = item.life / item.maxLife;
      }
    }

    for (let i = 0; i < SLASH_POOL_SIZE; i++) {
      const arc = slashPool[i];
      if (!arc.active) continue;
      arc.life -= dt;
      if (arc.life <= 0) {
        arc.active = false;
        arc.mesh.visible = false;
      } else {
        const p = 1 - arc.life / arc.maxLife;
        arc.mesh.scale.setScalar(0.72 + p * 0.85);
        arc.mat.opacity = (1 - p) * 0.92;
      }
    }

    let sparksDirty = false;
    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const s = sparkStates[i];
      if (!s.active) continue;
      sparksDirty = true;
      s.life -= dt;
      if (s.life <= 0) {
        s.active = false;
        sparkInstanced.setMatrixAt(i, _zeroMatrix);
        continue;
      }
      s.vy -= 15 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.z += s.vz * dt;
      if (s.y < 0.03) {
        s.y = 0.03;
        s.vy *= -0.35;
      }
      const sc = Math.max(0.05, s.life / s.maxLife);
      _instPos.set(s.x, s.y, s.z);
      _instScale.setScalar(sc);
      _instMat4.compose(_instPos, _instQuat.identity(), _instScale);
      sparkInstanced.setMatrixAt(i, _instMat4);
    }
    if (sparksDirty) sparkInstanced.instanceMatrix.needsUpdate = true;

    let shellsDirty = false;
    for (let i = 0; i < SHELL_POOL_SIZE; i++) {
      const c = shellStates[i];
      if (!c.active) continue;
      shellsDirty = true;
      c.life -= dt;
      if (c.life <= 0) {
        c.active = false;
        shellInstanced.setMatrixAt(i, _zeroMatrix);
        continue;
      }
      c.vy -= 16.5 * dt;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.z += c.vz * dt;
      c.rx += c.vrx * dt;
      c.rz += c.vrz * dt;
      if (c.y < 0.025) {
        c.y = 0.025;
        c.vy = Math.abs(c.vy) * 0.38;
        c.vx *= 0.65;
        c.vz *= 0.65;
      }
      _instPos.set(c.x, c.y, c.z);
      _instEuler.set(c.rx, c.ry, c.rz);
      _instQuat.setFromEuler(_instEuler);
      _instScale.setScalar(1);
      _instMat4.compose(_instPos, _instQuat, _instScale);
      shellInstanced.setMatrixAt(i, _instMat4);
    }
    if (shellsDirty) shellInstanced.instanceMatrix.needsUpdate = true;

    let decalsDirty = false;
    for (let i = 0; i < DECAL_POOL_SIZE; i++) {
      const d = decalStates[i];
      if (!d.active) continue;
      decalsDirty = true;
      d.life -= dt;
      if (d.life <= 0) {
        d.active = false;
        decalInstanced.setMatrixAt(i, _zeroMatrix);
        continue;
      }
      const sc = Math.min(1, d.life * 1.4);
      _instScale.setScalar(sc);
      _instMat4.compose(d.pos, d.quat, _instScale);
      decalInstanced.setMatrixAt(i, _instMat4);
    }
    if (decalsDirty) decalInstanced.instanceMatrix.needsUpdate = true;

    for (let i = 0; i < SHOCK_POOL_SIZE; i++) {
      const sw = shockPool[i];
      if (!sw.active) continue;
      sw.life -= dt;
      if (sw.life <= 0) {
        sw.active = false;
        sw.mesh.visible = false;
        continue;
      }
      const progress = 1 - sw.life / sw.maxLife;
      const sc = sw.isSphere ? progress * sw.maxScale : 1 + progress * sw.maxScale;
      sw.mesh.scale.setScalar(Math.max(0.1, sc));
      sw.mat.opacity = (1 - progress) * (sw.isSphere ? 0.52 : 0.88);
    }

    for (let i = 0; i < POPUP_POOL_SIZE; i++) {
      const p = popupPool[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.sprite.visible = false;
        continue;
      }
      p.sprite.position.y += p.vy * dt;
      p.vy *= 0.94;
      p.mat.opacity = p.life / p.maxLife;
    }
  }

  // =========================================================================
  // 3D Supply Pickups
  // =========================================================================
  const pickupVisuals = new Map<number, PickupVisual>();

  function syncPickups(items: readonly PickupData[], timeSec: number): void {
    const seen = new Set<number>();
    for (const item of items) {
      seen.add(item.id);
      let vis = pickupVisuals.get(item.id);
      if (!vis) {
        const group = new THREE.Group();
        const isMedkit = item.kind === 'medkit';
        const isPresent = item.kind === 'present';
        const glowM = isMedkit ? medkitGlow : isPresent ? accentGlow : ammoGlow;
        permCyl(0.42, 0.46, 0.04, 16, glowM, 0, 0.03, 0, group);
        if (isMedkit) {
          permRBox(0.46, 0.28, 0.46, 0.05, darkMetal, 0, 0.38, 0, group);
          permBox(0.32, 0.09, 0.1, medkitGlow, 0, 0.54, 0, group);
          permBox(0.1, 0.09, 0.32, medkitGlow, 0, 0.54, 0, group);
        } else if (isPresent) {
          // Christmas gift box
          permRBox(0.4, 0.34, 0.4, 0.05, darkMetal, 0, 0.4, 0, group);
          permBox(0.42, 0.08, 0.42, accentGlow, 0, 0.5, 0, group);
          permBox(0.08, 0.34, 0.42, secondaryGlow, 0, 0.4, 0, group);
          permBox(0.42, 0.34, 0.08, secondaryGlow, 0, 0.4, 0, group);
        } else {
          permRBox(0.44, 0.32, 0.34, 0.05, darkMetal, 0, 0.4, 0, group);
          permBox(0.34, 0.1, 0.24, ammoGlow, 0, 0.56, 0, group);
        }
        scene.add(group);
        vis = { id: item.id, kind: item.kind, group };
        pickupVisuals.set(item.id, vis);
      }
      vis.group.position.set(item.x, Math.sin(timeSec * 3.4 + item.id) * 0.09, item.z);
      vis.group.rotation.y = timeSec * 1.85 + item.id;
    }
    if (pickupVisuals.size > items.length) {
      for (const [id, vis] of pickupVisuals.entries()) {
        if (!seen.has(id)) {
          scene.remove(vis.group);
          pickupVisuals.delete(id);
        }
      }
    }
  }

  function applyTheme(themeId: ArenaTheme): void {
    void ARENA_THEMES[themeId];
    syncLightingAndMaterialsToSpec(activeMapSpec);
  }

  function applyQuality(quality: GraphicsQuality): void {
    currentQuality = quality;
    const dpr = Math.min(window.devicePixelRatio, quality === 'low' ? 1.0 : 1.5);
    renderer.setPixelRatio(dpr);
    composer.setPixelRatio(dpr);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    composer.setSize(mount.clientWidth, mount.clientHeight);
    bloomPass.resolution.set(
      Math.max(1, mount.clientWidth >> 1),
      Math.max(1, mount.clientHeight >> 1),
    );

    const shadows = quality !== 'low';
    renderer.shadowMap.enabled = shadows;
    sun.castShadow = shadows;
    const mapRes = quality === 'ultra' ? 2048 : 1024;
    if (sun.shadow.mapSize.width !== mapRes) {
      sun.shadow.mapSize.set(mapRes, mapRes);
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
    }
    renderer.shadowMap.needsUpdate = true;
    motes.visible = quality !== 'low';
    playerHeroLight.visible = quality !== 'low';
  }

  function renderFrame(): void {
    if (currentQuality === 'ultra') {
      composer.render();
    } else {
      renderer.render(scene, camera);
    }
  }

  function resize(): void {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    renderer.setSize(w, h);
    composer.setSize(w, h);
    bloomPass.resolution.set(Math.max(1, w >> 1), Math.max(1, h >> 1));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function dispose(): void {
    syncPickups([], 0);
    clearActiveEffects();
    clearMapGeometry();
    sparkInstanced.dispose();
    shellInstanced.dispose();
    decalInstanced.dispose();
    composer.dispose();
    envRT.dispose();
    floorLib.dispose();
    coverLib.dispose();
    for (const tex of permanentTextures) tex.dispose();
    for (const g of permanentGeometries) g.dispose();
    for (const m of permanentMaterials) m.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  }

  return {
    renderer,
    scene,
    camera,
    weaponRig,
    playerAvatarGroup,
    obstacleMeshes,
    bots,
    botHitboxMeshes,
    loadMap,
    applyAgentSkin,
    setEnemyHighlight,
    setActiveWeaponModel,
    syncAdsVisuals,
    updatePlayerAvatar,
    getThirdPersonMuzzleWorldPos,
    updateWeaponAmmoBar,
    triggerMuzzleFlash,
    triggerWeaponAction,
    triggerBotSlash,
    configureBotKind,
    setBotHitFlashVisual,
    updateBotHealthBar,
    spawnTracer,
    spawnImpact,
    spawnPlasmaBlast,
    spawnShellCasing,
    spawnDeathBurst,
    spawnDamagePopup,
    clearActiveEffects,
    updateEffects,
    syncPickups,
    applyTheme,
    applyQuality,
    setChristmasEvent,
    getMechanicState,
    consumePresentSpawn,
    renderFrame,
    resize,
    dispose,
  };
}
