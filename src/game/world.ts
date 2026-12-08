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
  type AgentSkinId,
  type ArenaTheme,
  type BotKind,
  type PickupData,
} from '../shared/bots.ts';
import { ARENA_MAPS, type ArenaMapSpec, type MapId } from '../shared/maps.ts';
import type { HitboxZone, WeaponId } from '../shared/weapons.ts';
import type { GraphicsQuality } from '../lib/settings.ts';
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
  group: THREE.Group;
  torsoGroup: THREE.Group;
  body: THREE.Mesh;
  hitboxMeshes: THREE.Mesh[];
  armorMeshes: THREE.Mesh[];
  secondaryMeshes: THREE.Mesh[];
  glowMeshes: THREE.Mesh[];
  strikerGear: THREE.Object3D[];
  rusherGear: THREE.Object3D[];
  phantomGear: THREE.Object3D[];
  wardenGear: THREE.Object3D[];
  heavyGear: THREE.Object3D[];
  limbs: THREE.Object3D[];
  hpSprite: THREE.Sprite;
  hpCanvas: HTMLCanvasElement;
  lastHpRatio: number;
  health: number;
  maxHealth: number;
  speed: number;
  phase: number;
  cooldown: number;
  dead: boolean;
  hitFlash: number;
  wasFlashing: boolean;
  deathAt: number;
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

type PickupVisual = { id: number; kind: 'medkit' | 'ammo'; group: THREE.Group };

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

  ctx.font = 'bold 18px Barlow, Arial, sans-serif';
  ctx.fillStyle = '#f4fbf8';
  ctx.textAlign = 'left';
  ctx.fillText(label, 16, 28);

  ctx.textAlign = 'right';
  ctx.fillStyle = glowColor;
  ctx.fillText(`${Math.max(1, Math.round(ratio * 100))}%`, w - 16, 28);

  const bx = 16;
  const by = 36;
  const bw = w - 32;
  const bh = 10;
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fillRect(bx, by, bw, bh);

  ctx.fillStyle = ratio > 0.42 ? glowColor : '#ff4f4f';
  ctx.fillRect(bx, by, Math.max(3, Math.round(bw * Math.max(0, Math.min(1, ratio)))), bh);
}

export function createArenaWorld(mount: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(mount.clientWidth, mount.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  let activeMapSpec: ArenaMapSpec = ARENA_MAPS.sector07;
  let enemyHighlightEnabled = true;

  const fog = new THREE.FogExp2(activeMapSpec.fogColor, activeMapSpec.fogDensity);
  scene.fog = fog;

  // PBR Image-Based Lighting environment
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRoom = new RoomEnvironment();
  const envRT = pmrem.fromScene(envRoom, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.86;
  envRoom.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(
    76,
    mount.clientWidth / mount.clientHeight,
    0.06,
    220,
  );
  camera.position.set(0, 1.7, 22.5);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  // Half-resolution mipmap HDR Bloom pipeline (~60% faster GPU fill-rate, silky cinematic glow!)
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
  composer.setSize(mount.clientWidth, mount.clientHeight);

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

  // Customizable First-Person Player Agent Suit Materials
  const initSkin = AGENT_SKINS.cyber_emerald;
  const gloveSuit = permMat(initSkin.suitColor, { metalness: 0.26, roughness: 0.64 });
  const gloveArmor = permMat(initSkin.armorColor, { metalness: 0.64, roughness: 0.3 });
  const gloveTrim = permMat(initSkin.trimColor, { metalness: 0.82, roughness: 0.22 });
  const gloveGlow = permMat(initSkin.glowColor, {
    emissive: initSkin.glowColor,
    emissiveIntensity: 2.4,
    roughness: 0.2,
  });

  const brassMat = permMat('#f7cb6b', {
    metalness: 0.9,
    roughness: 0.18,
    emissive: '#593b08',
    emissiveIntensity: 0.25,
  });
  const medkitGlow = permMat('#7effbf', { emissive: '#1ee682', emissiveIntensity: 2.2 });
  const ammoGlow = permMat('#7ce2ff', { emissive: '#22a8ff', emissiveIntensity: 2.2 });

  function applyAgentSkin(skinId: AgentSkinId): void {
    const skin = AGENT_SKINS[skinId] ?? AGENT_SKINS.cyber_emerald;
    gloveSuit.color.set(skin.suitColor);
    gloveArmor.color.set(skin.armorColor);
    gloveTrim.color.set(skin.trimColor);
    gloveGlow.color.set(skin.glowColor);
    gloveGlow.emissive.set(skin.glowColor);
  }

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
    });

    return spec;
  }

  loadMap('sector07');

  // =========================================================================
  // Remade First-Person Tactical Cybernetic Gauntlets + 7 Sculpted 3D Weapons
  // =========================================================================
  const weaponRig = new THREE.Group();
  weaponRig.position.set(0.36, -0.38, -0.76);
  weaponRig.rotation.set(-0.02, -0.05, -0.02);
  camera.add(weaponRig);

  const handsGroup = new THREE.Group();
  // Right Cybernetic Forearm + Armored Gauntlet + Knuckle Trim
  const rightSleeve = permRBox(0.125, 0.12, 0.52, 0.036, gloveSuit, 0.06, -0.25, 0.42, handsGroup);
  rightSleeve.rotation.set(0.26, -0.08, 0);
  const rightPlate = permRBox(0.135, 0.055, 0.34, 0.018, gloveArmor, 0.05, -0.2, 0.32, handsGroup);
  rightPlate.rotation.set(0.26, -0.08, 0);
  const rightVein = permBox(0.02, 0.015, 0.28, gloveGlow, 0.09, -0.18, 0.32, handsGroup);
  rightVein.rotation.set(0.26, -0.08, 0);
  permRBox(0.138, 0.132, 0.15, 0.03, gloveArmor, 0.02, -0.18, 0.14, handsGroup);
  permBox(0.12, 0.025, 0.05, gloveTrim, 0.02, -0.115, 0.11, handsGroup);

  // Left Cybernetic Forearm + Glowing Tactical Holo-Watch + Grip Hand
  const leftSleeve = permRBox(0.118, 0.115, 0.56, 0.036, gloveSuit, -0.18, -0.21, -0.12, handsGroup);
  leftSleeve.rotation.set(0.18, 0.34, 0.12);
  const leftPlate = permRBox(0.126, 0.05, 0.34, 0.018, gloveArmor, -0.14, -0.16, -0.18, handsGroup);
  leftPlate.rotation.set(0.18, 0.34, 0.12);
  // Left-Wrist Tactical Holo Chronometer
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

  // Shared Open-Window Holo Optic (Centered strictly at y = +0.242 for 100% unobstructed ADS!)
  function buildOpenReflexOptic(parent: THREE.Group, zPos: number, glowMat = accentGlow): void {
    permBox(0.165, 0.018, 0.14, gunChassis, 0, 0.154, zPos, parent);
    permBox(0.011, 0.168, 0.11, gunChassis, -0.088, 0.242, zPos, parent);
    permBox(0.011, 0.168, 0.11, gunChassis, 0.088, 0.242, zPos, parent);
    permBox(0.186, 0.011, 0.11, gunChassis, 0, 0.328, zPos, parent);
    permBox(0.12, 0.006, 0.04, glowMat, 0, 0.335, zPos, parent);
    const dot = permBox(0.009, 0.009, 0.006, reticleMat, 0, 0.242, zPos, parent);
    hipSightDots.push(dot);
  }

  // 1. AEGIS-IX Assault Rifle (Fluted Barrel + Reciprocating Bolt + Angled Foregrip)
  const rifleGroup = new THREE.Group();
  permRBox(0.178, 0.178, 0.78, 0.03, gunChassis, 0, -0.01, 0, rifleGroup);
  permRBox(0.15, 0.062, 0.62, 0.018, gunAlloy, 0, 0.108, -0.08, rifleGroup);
  // Picatinny top rail ribs
  for (let r = 0; r < 6; r++) {
    permBox(0.11, 0.014, 0.024, brushedTrim, 0, 0.142, -0.18 - r * 0.06, rifleGroup);
  }
  const rifleBarrel = permCyl(0.028, 0.032, 0.6, 12, gunChrome, 0, 0.02, -0.64, rifleGroup);
  rifleBarrel.rotation.x = Math.PI / 2;
  permRBox(0.138, 0.132, 0.38, 0.022, gunChassis, 0, 0.01, -0.52, rifleGroup);
  permBox(0.144, 0.018, 0.3, accentGlow, 0, 0.02, -0.52, rifleGroup);
  // Angled Foregrip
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

  // 2. SPECTRE-MP9 Tactical SMG (Carbon Suppressor + Twin Drum Mag + Laser Module)
  const smgGroup = new THREE.Group();
  smgGroup.visible = false;
  permRBox(0.165, 0.168, 0.56, 0.03, gunChassis, 0, -0.01, 0.06, smgGroup);
  permRBox(0.14, 0.055, 0.48, 0.016, gunAlloy, 0, 0.098, 0.02, smgGroup);
  // Cylindrical Matte Suppressor with Heat Rings
  const suppressor = permCyl(0.044, 0.044, 0.42, 14, darkMetal, 0, 0.018, -0.44, smgGroup);
  suppressor.rotation.x = Math.PI / 2;
  for (const rz of [-0.32, -0.44, -0.56]) {
    const ring = permCyl(0.047, 0.047, 0.018, 14, smgVioletGlow, 0, 0.018, rz, smgGroup);
    ring.rotation.x = Math.PI / 2;
  }
  // Twin-Drum 42-Round Magazine
  for (const side of [-1, 1]) {
    const drum = permCyl(0.082, 0.082, 0.11, 14, gunAlloy, side * 0.072, -0.17, -0.04, smgGroup);
    drum.rotation.x = Math.PI / 2;
    const cap = permCyl(0.045, 0.045, 0.116, 10, smgVioletGlow, side * 0.072, -0.17, -0.04, smgGroup);
    cap.rotation.x = Math.PI / 2;
  }
  // Side Tactical Laser Box
  permRBox(0.045, 0.05, 0.14, 0.01, brushedTrim, 0.1, 0.02, -0.16, smgGroup);
  permBox(0.018, 0.018, 0.02, smgVioletGlow, 0.1, 0.02, -0.235, smgGroup);
  permRBox(0.084, 0.23, 0.11, 0.02, gunGripMat, 0, -0.19, 0.2, smgGroup).rotation.x = -0.24;
  const smgBolt = permBox(0.03, 0.024, 0.1, gunChrome, -0.085, 0.06, -0.06, smgGroup);
  buildOpenReflexOptic(smgGroup, 0.06, smgVioletGlow);
  ammoBars.push(permBox(0.02, 0.034, 0.2, ammoBarMat, -0.09, 0.02, 0.1, smgGroup));
  weaponRig.add(smgGroup);

  // 3. HYDRA-12 Thermobaric Shotgun (Twin Barrels + Sliding Pump + Glowing Shell Saddle)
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

  // 4. VORTEX-SR Rail Marksman Rifle (Electromagnetic Coils + Bipod + 2.2x Scope)
  const dmrGroup = new THREE.Group();
  dmrGroup.visible = false;
  permRBox(0.175, 0.18, 0.86, 0.03, gunChassis, 0, -0.02, 0.02, dmrGroup);
  const dmrBarrel = permCyl(0.026, 0.034, 0.96, 12, gunChrome, 0, 0.02, -0.72, dmrGroup);
  dmrBarrel.rotation.x = Math.PI / 2;
  permRBox(0.138, 0.12, 0.58, 0.02, gunAlloy, 0, 0.02, -0.54, dmrGroup);
  permBox(0.148, 0.028, 0.5, accentGlow, 0, 0.02, -0.54, dmrGroup);
  // 4 Electromagnetic Rail Accelerator Rings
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

  // 5. JUDGE-500 Heavy .500 Magnum Revolver (Chrome Bull-Barrel + Revolving 6-Shot Cylinder!)
  const revolverGroup = new THREE.Group();
  revolverGroup.visible = false;
  permRBox(0.13, 0.16, 0.36, 0.026, gunChassis, 0, -0.01, 0.08, revolverGroup);
  // Heavy Chrome Bull Barrel + Gold Vent Rib + Full Underlug
  permRBox(0.092, 0.125, 0.56, 0.02, gunChrome, 0, 0.035, -0.34, revolverGroup);
  permBox(0.06, 0.022, 0.52, gunGold, 0, 0.105, -0.34, revolverGroup);
  const revMuzzle = permCyl(0.03, 0.03, 0.58, 12, darkMetal, 0, 0.05, -0.35, revolverGroup);
  revMuzzle.rotation.x = Math.PI / 2;
  // Revolving 6-Chamber Fluted Cylinder!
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

  // 6. HELIOS-PLASMA Thermonuclear Caster (Split Magnetic Prongs + Floating Spinning Rings!)
  const plasmaGroup = new THREE.Group();
  plasmaGroup.visible = false;
  permRBox(0.2, 0.19, 0.64, 0.034, gunChassis, 0, -0.02, 0.06, plasmaGroup);
  permRBox(0.165, 0.068, 0.48, 0.02, gunAlloy, 0, 0.1, 0.02, plasmaGroup);
  // Split Upper & Lower Magnetic Emitter Prongs
  for (const py of [0.075, -0.055]) {
    permRBox(0.13, 0.036, 0.52, 0.012, gunChrome, 0, py, -0.46, plasmaGroup);
    permBox(0.09, 0.014, 0.46, plasmaCyanGlow, 0, py + (py > 0 ? -0.022 : 0.022), -0.46, plasmaGroup);
  }
  // Suspended Glowing Plasma Core + Dual Counter-Rotating Containment Rings!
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

  // 7. VULCAN-X6 — 6-Barrel Rotary Lifesteal Minigun (Secret Passcode 123)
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

  // Enhanced Multi-Ray Muzzle Starburst + Muzzle Shock Ring
  const muzzle = new THREE.PointLight('#ffd584', 0, 11.5);
  muzzle.position.set(0, 0.02, -1.04);
  weaponRig.add(muzzle);

  const flashMat = new THREE.MeshBasicMaterial({
    color: '#ffe89e',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  permanentMaterials.push(flashMat);
  const muzzleFlash = new THREE.Group();
  muzzleFlash.position.set(0, 0.01, -1.02);
  permBox(0.3, 0.05, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  permBox(0.05, 0.3, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  const diagFlash = permBox(0.22, 0.04, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  diagFlash.rotation.z = Math.PI / 4;
  permBox(0.048, 0.048, 0.26, flashMat, 0, 0, -0.09, muzzleFlash);
  addPermMesh(new THREE.RingGeometry(0.06, 0.11, 16), flashMat, 0, 0, -0.02, muzzleFlash);
  weaponRig.add(muzzleFlash);
  let flashTimer = 0;

  function triggerMuzzleFlash(colorHex: string, isAds = false): void {
    flashMat.color.set(colorHex);
    flashMat.opacity = isAds ? 0.28 : 0.92;
    muzzle.color.set(colorHex);
    muzzle.intensity = isAds ? 4.5 : 9.0;
    muzzleFlash.rotation.z = Math.random() * Math.PI;
    const scale = isAds ? 0.34 : 0.84 + Math.random() * 0.42;
    muzzleFlash.scale.setScalar(scale);
    flashTimer = isAds ? 0.035 : 0.054;
  }

  function setActiveWeaponModel(weapon: WeaponId): void {
    rifleGroup.visible = weapon === 'rifle';
    smgGroup.visible = weapon === 'smg';
    shotgunGroup.visible = weapon === 'shotgun';
    dmrGroup.visible = weapon === 'dmr';
    revolverGroup.visible = weapon === 'revolver';
    plasmaGroup.visible = weapon === 'plasma';
    minigunGroup.visible = weapon === 'minigun';
  }

  function syncAdsVisuals(isAds: boolean, weapon: WeaponId, inPlay: boolean): void {
    for (let i = 0; i < hipSightDots.length; i++) {
      hipSightDots[i].visible = !isAds;
    }
    if (!inPlay) return;
    weaponRig.visible = !(isAds && weapon === 'dmr');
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
  // Remade Sculpted Combat Android Characters (Shared Geometry Blueprint!)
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
    // Class-specific Silhouette & Weapon Geometries
    carbine: new RoundedBoxGeometry(0.12, 0.15, 0.54, 2, 0.025),
    muzzleTip: new THREE.BoxGeometry(0.065, 0.065, 0.06),
    sniperRifle: new RoundedBoxGeometry(0.1, 0.14, 0.92, 2, 0.02),
    energyBlade: new THREE.BoxGeometry(0.035, 0.11, 0.64),
    thrusterWing: new THREE.BoxGeometry(0.055, 0.56, 0.42),
    cloakFin: new THREE.BoxGeometry(0.04, 0.72, 0.3),
    riotShield: new RoundedBoxGeometry(0.66, 1.18, 0.05, 2, 0.04),
    shieldFrame: new THREE.BoxGeometry(0.7, 0.06, 0.07),
    titanCrest: new RoundedBoxGeometry(0.72, 0.14, 0.3, 2, 0.03),
    titanPod: new RoundedBoxGeometry(0.28, 0.36, 0.4, 2, 0.04),
    titanCannon: new THREE.CylinderGeometry(0.065, 0.075, 0.72, 10),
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

    // Sculpted Anatomical Torso (Chest + Abs + Pelvis + Backpack + Arc Core)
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

    // Sculpted Helmet, Angled Brow, Ear Comms & Panoramic Visor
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

    // Class-Specific Backpacks / Silhouettes
    // Heavy Titan: Centurion Crest + Dual Shoulder Missile Pods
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

    // Phantom: Recon Stealth Cloak Stabilizers
    const cloakL = addBotPart(sharedBotGeo.cloakFin, secMat, -0.32, 1.32, -0.28, torsoGroup);
    cloakL.rotation.set(0.18, 0, 0.14);
    const cloakR = addBotPart(sharedBotGeo.cloakFin, secMat, 0.32, 1.32, -0.28, torsoGroup);
    cloakR.rotation.set(0.18, 0, -0.14);

    const strikerGear: THREE.Object3D[] = [];
    const rusherGear: THREE.Object3D[] = [wingL, wingR];
    const phantomGear: THREE.Object3D[] = [cloakL, cloakR];
    const wardenGear: THREE.Object3D[] = [];
    const heavyGear: THREE.Object3D[] = [crest, podLeft, podRight];

    const limbs: THREE.Object3D[] = [];
    const armorMeshes: THREE.Mesh[] = [body, pelvis, coreRing, head, podLeft, podRight];
    const secondaryMeshes: THREE.Mesh[] = [abs, chestPlate, backpack, brow, cloakL, cloakR];
    const glowMeshes: THREE.Mesh[] = [core, visor, headBeacon, crest, wingL, wingR];

    // Articulated Arms + Handheld Class Weapons/Shields + Articulated Legs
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

      // Rusher Dual Wrist Energy Blades (both arms!)
      const blade = addBotPart(sharedBotGeo.energyBlade, glowMat, s * 0.06, -0.58, 0.34, armPivot);
      glowMeshes.push(blade);
      rusherGear.push(blade);

      if (s === -1) {
        // Warden Front Ballistic Energy Riot-Shield on Left Arm!
        const shieldGroup = new THREE.Group();
        shieldGroup.position.set(0.18, -0.32, 0.38);
        addBotPart(sharedBotGeo.riotShield, wardenShieldGlassMat, 0, 0, 0, shieldGroup);
        const sTop = addBotPart(sharedBotGeo.shieldFrame, glowMat, 0, 0.58, 0, shieldGroup);
        const sBot = addBotPart(sharedBotGeo.shieldFrame, glowMat, 0, -0.58, 0, shieldGroup);
        glowMeshes.push(sTop, sBot);
        armPivot.add(shieldGroup);
        wardenGear.push(shieldGroup);
      } else {
        // Right-Hand Weapons per Class!
        const carbine = addBotPart(sharedBotGeo.carbine, gunChassis, 0, -0.58, 0.24, armPivot);
        const cTip = addBotPart(sharedBotGeo.muzzleTip, glowMat, 0, -0.58, 0.52, armPivot);
        glowMeshes.push(cTip);
        strikerGear.push(carbine, cTip);

        const wGun = addBotPart(sharedBotGeo.carbine, gunChassis, 0, -0.58, 0.24, armPivot);
        wardenGear.push(wGun);

        const sniper = addBotPart(sharedBotGeo.sniperRifle, gunChassis, 0, -0.56, 0.4, armPivot);
        const sTip = addBotPart(sharedBotGeo.muzzleTip, glowMat, 0, -0.56, 0.87, armPivot);
        glowMeshes.push(sTip);
        phantomGear.push(sniper, sTip);

        const cannon = addBotPart(sharedBotGeo.titanCannon, gunChassis, 0, -0.58, 0.32, armPivot);
        cannon.rotation.x = Math.PI / 2;
        const tTip = addBotPart(sharedBotGeo.muzzleTip, glowMat, 0, -0.58, 0.69, armPivot);
        glowMeshes.push(tTip);
        heavyGear.push(cannon, tTip);
      }
      limbs.push(armPivot);

      // Articulated Two-Part Leg (Thigh + Glowing Knee + Tapered Shin + Combat Boot)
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
    hpCanvas.width = 240;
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
    hpSprite.scale.set(1.6, 0.4, 1);
    hpSprite.visible = false;
    group.add(hpSprite);

    const actor: BotActor = {
      index,
      kind,
      group,
      torsoGroup,
      body,
      hitboxMeshes,
      armorMeshes,
      secondaryMeshes,
      glowMeshes,
      strikerGear,
      rusherGear,
      phantomGear,
      wardenGear,
      heavyGear,
      limbs,
      hpSprite,
      hpCanvas,
      lastHpRatio: -1,
      health: spec.maxHealth,
      maxHealth: spec.maxHealth,
      speed: spec.speed,
      phase: Math.random() * 7,
      cooldown: 1 + Math.random() * 2.4,
      dead: false,
      hitFlash: 0,
      wasFlashing: false,
      deathAt: 0,
    };
    configureBotKind(actor, kind);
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
      drawBotHpBar(bot.hpCanvas, spec.label, ratio, spec.glowColor);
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

  function configureBotKind(bot: BotActor, kind: BotKind): void {
    const spec = BOT_SPECS[kind];
    bot.kind = kind;
    bot.maxHealth = spec.maxHealth;
    bot.speed = spec.speed * (0.93 + (bot.index % 3) * 0.07);
    bot.group.scale.setScalar(spec.scale);
    // Rusher leans aggressively forward when sprinting!
    bot.torsoGroup.rotation.x = kind === 'rusher' ? 0.14 : 0;
    for (const o of bot.strikerGear) o.visible = kind === 'striker';
    for (const o of bot.rusherGear) o.visible = kind === 'rusher';
    for (const o of bot.phantomGear) o.visible = kind === 'phantom';
    for (const o of bot.wardenGear) o.visible = kind === 'warden';
    for (const o of bot.heavyGear) o.visible = kind === 'heavy';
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
  // Extreme GPU Optimization: Single-Draw-Call InstancedMesh VFX Pools!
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
  const TRACER_POOL_SIZE = 34;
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

  // 2. Single-Draw-Call Instanced Sparks (160 particles = 1 draw call!)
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

  // 3. Single-Draw-Call Instanced Brass Shells (32 shells = 1 draw call!)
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

  // 4. Single-Draw-Call Instanced Surface Impact Decals/Rings (36 marks = 1 draw call!)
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

  // 5. Pooled Shockwave Rings & Plasma AoE Spheres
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

  // 6. Pooled 3D Damage Popups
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

    // Leave glowing bullet scorch ring on surface!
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
    // Find one of the 4 sphere slots (indices 10..13)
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

  function spawnShellCasing(): void {
    if (currentQuality === 'low') return;
    _shellLocal.set(0.12, 0.04, -0.05);
    weaponRig.localToWorld(_shellLocal);
    _shellDir.set(1, 0.42, -0.15).applyQuaternion(camera.quaternion).normalize();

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
    // Spawn dual concentric ground shockwaves (slots 0..9)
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

    if (flashTimer > 0) {
      flashTimer -= dt;
      if (flashTimer <= 0) {
        flashMat.opacity = 0;
      }
    }
    muzzle.intensity = Math.max(0, muzzle.intensity - dt * 75);

    // Animated Moving Weapon Parts!
    if (minigunSpinVel > 0.001) {
      minigunBarrels.rotation.z += minigunSpinVel * dt;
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

    // Biome-aware weather particles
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

    // Update Instanced Sparks in 1 batch!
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

    // Update Instanced Brass Shells in 1 batch!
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

    // Update Instanced Surface Impact Decals in 1 batch!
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
        const glowM = item.kind === 'medkit' ? medkitGlow : ammoGlow;
        permCyl(0.42, 0.46, 0.04, 16, glowM, 0, 0.03, 0, group);
        if (item.kind === 'medkit') {
          permRBox(0.46, 0.28, 0.46, 0.05, darkMetal, 0, 0.38, 0, group);
          permBox(0.32, 0.09, 0.1, medkitGlow, 0, 0.54, 0, group);
          permBox(0.1, 0.09, 0.32, medkitGlow, 0, 0.54, 0, group);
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
    obstacleMeshes,
    bots,
    botHitboxMeshes,
    loadMap,
    applyAgentSkin,
    setEnemyHighlight,
    setActiveWeaponModel,
    syncAdsVisuals,
    updateWeaponAmmoBar,
    triggerMuzzleFlash,
    triggerWeaponAction,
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
    renderFrame,
    resize,
    dispose,
  };
}
