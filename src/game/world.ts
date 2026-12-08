import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {
  ARENA_THEMES,
  BOT_SPECS,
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
  body: THREE.Mesh;
  hitboxMeshes: THREE.Mesh[];
  armorMeshes: THREE.Mesh[];
  secondaryMeshes: THREE.Mesh[];
  glowMeshes: THREE.Mesh[];
  heavyAttachments: THREE.Object3D[];
  rusherFins: THREE.Object3D[];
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

type PooledSpark = {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  active: boolean;
};

type PooledShell = {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  rz: number;
  life: number;
  active: boolean;
};

type PooledShockwave = {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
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

  ctx.fillStyle = 'rgba(7, 14, 18, 0.88)';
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

  ctx.fillStyle = ratio > 0.45 ? glowColor : '#ff4f4f';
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
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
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
  scene.environmentIntensity = 0.85;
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

  // Post-processing HDR Bloom pipeline (active on 'ultra' preset)
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(mount.clientWidth, mount.clientHeight),
    0.33,
    0.32,
    0.86,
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
  sun.shadow.camera.left = -40;
  sun.shadow.camera.right = 40;
  sun.shadow.camera.top = 40;
  sun.shadow.camera.bottom = -40;
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 120;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);

  const rimLight = new THREE.DirectionalLight('#d8f3ff', 1.15);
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

  const gunChassis = permMat('#151f22', { metalness: 0.78, roughness: 0.28 });
  const gunAlloy = permMat('#607570', { metalness: 0.76, roughness: 0.25 });
  const gunChrome = permMat('#bfd1cd', { metalness: 0.92, roughness: 0.15 });
  const vampireGlow = permMat('#ff3b6b', {
    emissive: '#ff245c',
    emissiveIntensity: 2.6,
    roughness: 0.2,
  });
  const gloveSuit = permMat('#1d2a2e', { metalness: 0.24, roughness: 0.68 });
  const gloveArmor = permMat('#394d52', { metalness: 0.58, roughness: 0.34 });
  const brassMat = permMat('#f7cb6b', {
    metalness: 0.88,
    roughness: 0.2,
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

  const moteCount = 160;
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
  // Sculpted First-Person Weapon Viewmodels with TRUE OPEN-WINDOW ADS OPTICS
  // =========================================================================
  const weaponRig = new THREE.Group();
  weaponRig.position.set(0.36, -0.38, -0.76);
  weaponRig.rotation.set(-0.02, -0.05, -0.02);
  camera.add(weaponRig);

  const handsGroup = new THREE.Group();
  const rightArm = permRBox(0.13, 0.13, 0.56, 0.035, gloveSuit, 0.06, -0.25, 0.42, handsGroup);
  rightArm.rotation.set(0.26, -0.08, 0);
  permRBox(0.14, 0.14, 0.16, 0.03, gloveArmor, 0.02, -0.18, 0.14, handsGroup);
  const leftArm = permRBox(0.12, 0.12, 0.58, 0.035, gloveSuit, -0.18, -0.21, -0.12, handsGroup);
  leftArm.rotation.set(0.18, 0.34, 0.12);
  permRBox(0.135, 0.13, 0.16, 0.03, gloveArmor, -0.05, -0.13, -0.36, handsGroup);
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
  permRBox(0.18, 0.18, 0.78, 0.032, gunChassis, 0, -0.01, 0, rifleGroup);
  permRBox(0.15, 0.065, 0.58, 0.018, gunAlloy, 0, 0.11, -0.06, rifleGroup);
  const rifleBarrel = permCyl(0.03, 0.034, 0.56, 12, gunChrome, 0, 0.02, -0.62, rifleGroup);
  rifleBarrel.rotation.x = Math.PI / 2;
  permRBox(0.135, 0.13, 0.34, 0.022, gunChassis, 0, 0.01, -0.5, rifleGroup);
  const rifleBrake = permCyl(0.044, 0.04, 0.12, 10, gunAlloy, 0, 0.02, -0.9, rifleGroup);
  rifleBrake.rotation.x = Math.PI / 2;
  const rifleMag = permRBox(0.088, 0.3, 0.14, 0.02, gunAlloy, 0, -0.22, -0.08, rifleGroup);
  rifleMag.rotation.x = 0.24;
  permRBox(0.092, 0.25, 0.12, 0.02, gunChassis, 0, -0.2, 0.2, rifleGroup).rotation.x = -0.28;
  buildOpenReflexOptic(rifleGroup, 0.04);
  ammoBars.push(permBox(0.02, 0.036, 0.24, ammoBarMat, -0.096, 0.04, 0.04, rifleGroup));
  weaponRig.add(rifleGroup);

  // 2. HYDRA-12 Tactical Shotgun
  const shotgunGroup = new THREE.Group();
  shotgunGroup.visible = false;
  permRBox(0.22, 0.2, 0.72, 0.036, gunChassis, 0, -0.02, 0.04, shotgunGroup);
  permRBox(0.18, 0.075, 0.62, 0.022, gunAlloy, 0, 0.095, -0.32, shotgunGroup);
  for (const sx of [-0.046, 0.046]) {
    const sb = permCyl(0.036, 0.038, 0.74, 12, gunChrome, sx, 0.035, -0.48, shotgunGroup);
    sb.rotation.x = Math.PI / 2;
  }
  const underTube = permCyl(0.034, 0.034, 0.64, 10, gunChassis, 0, -0.04, -0.42, shotgunGroup);
  underTube.rotation.x = Math.PI / 2;
  permRBox(0.21, 0.12, 0.3, 0.028, brushedTrim, 0, -0.05, -0.38, shotgunGroup);
  for (let s = 0; s < 4; s++) {
    const sh = permCyl(
      0.015,
      0.015,
      0.07,
      8,
      secondaryGlow,
      -0.12,
      0.01,
      -0.06 + s * 0.06,
      shotgunGroup,
    );
    sh.rotation.z = 0.15;
  }
  buildOpenReflexOptic(shotgunGroup, 0.02);
  ammoBars.push(permBox(0.02, 0.038, 0.22, ammoBarMat, -0.115, 0.06, 0.06, shotgunGroup));
  weaponRig.add(shotgunGroup);

  // 3. VORTEX-SR Rail Marksman Rifle
  const dmrGroup = new THREE.Group();
  dmrGroup.visible = false;
  permRBox(0.175, 0.18, 0.86, 0.03, gunChassis, 0, -0.02, 0.02, dmrGroup);
  const dmrBarrel = permCyl(0.028, 0.034, 0.9, 12, gunChrome, 0, 0.02, -0.68, dmrGroup);
  dmrBarrel.rotation.x = Math.PI / 2;
  permRBox(0.135, 0.12, 0.56, 0.02, gunAlloy, 0, 0.02, -0.52, dmrGroup);
  permBox(0.145, 0.032, 0.48, accentGlow, 0, 0.02, -0.52, dmrGroup);
  const scopeTube = permCyl(0.048, 0.044, 0.42, 14, gunChassis, 0, 0.2, -0.02, dmrGroup);
  scopeTube.rotation.x = Math.PI / 2;
  const scopeFront = permCyl(0.054, 0.054, 0.06, 14, gunAlloy, 0, 0.2, -0.24, dmrGroup);
  scopeFront.rotation.x = Math.PI / 2;
  ammoBars.push(permBox(0.02, 0.036, 0.24, ammoBarMat, -0.092, 0.04, 0.05, dmrGroup));
  weaponRig.add(dmrGroup);

  // 4. VULCAN-X6 — 6-Barrel Rotary Lifesteal Minigun (Secret Passcode 123)
  const minigunGroup = new THREE.Group();
  minigunGroup.visible = false;
  // Armored rotary motor receiver + side crimson blood-siphon cores
  permRBox(0.24, 0.22, 0.62, 0.04, gunChassis, 0, -0.03, 0.08, minigunGroup);
  permRBox(0.19, 0.075, 0.52, 0.02, gunAlloy, 0, 0.105, 0.04, minigunGroup);
  const motorDrum = permCyl(0.115, 0.115, 0.36, 16, gunAlloy, 0, -0.01, -0.14, minigunGroup);
  motorDrum.rotation.x = Math.PI / 2;
  // Dual Crimson Lifesteal Plasma Cells
  for (const side of [-1, 1]) {
    const cell = permCyl(0.032, 0.032, 0.34, 10, vampireGlow, side * 0.13, -0.03, 0.06, minigunGroup);
    cell.rotation.x = Math.PI / 2;
  }
  // Top carry stabilizer bar (below sight window so ADS stays 100% unobstructed!)
  permBox(0.22, 0.024, 0.05, brushedTrim, 0, 0.125, -0.24, minigunGroup);

  // Rotating 6-Barrel Gatling Cluster!
  const minigunBarrels = new THREE.Group();
  minigunBarrels.position.set(0, 0.005, -0.58);
  // Central glowing siphon spindle
  const spindle = permCyl(0.022, 0.022, 0.78, 10, vampireGlow, 0, 0, 0, minigunBarrels);
  spindle.rotation.x = Math.PI / 2;
  // 6 Individual Chrome Barrels in a 60° Hexagonal Ring
  for (let bIdx = 0; bIdx < 6; bIdx++) {
    const angle = (bIdx / 6) * Math.PI * 2;
    const bx = Math.cos(angle) * 0.062;
    const by = Math.sin(angle) * 0.062;
    const brl = permCyl(0.0165, 0.018, 0.82, 10, gunChrome, bx, by, 0, minigunBarrels);
    brl.rotation.x = Math.PI / 2;
    const tip = permCyl(0.02, 0.02, 0.05, 8, gunChassis, bx, by, -0.4, minigunBarrels);
    tip.rotation.x = Math.PI / 2;
  }
  // Mid & Front Rotary Barrel Clamps (spin together with the 6 barrels!)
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

  function boostMinigunSpin(): void {
    minigunSpinVel = Math.min(42, Math.max(22, minigunSpinVel + 14));
  }

  // Muzzle Flash + Dynamic PointLight
  const muzzle = new THREE.PointLight('#ffd584', 0, 11);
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
  permBox(0.28, 0.055, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  permBox(0.055, 0.28, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  permBox(0.05, 0.05, 0.24, flashMat, 0, 0, -0.08, muzzleFlash);
  weaponRig.add(muzzleFlash);
  let flashTimer = 0;

  function triggerMuzzleFlash(colorHex: string, isAds = false): void {
    flashMat.color.set(colorHex);
    flashMat.opacity = isAds ? 0.26 : 0.88;
    muzzle.color.set(colorHex);
    muzzle.intensity = isAds ? 4.5 : 8.5;
    muzzleFlash.rotation.z = Math.random() * Math.PI;
    const scale = isAds ? 0.34 : 0.82 + Math.random() * 0.4;
    muzzleFlash.scale.setScalar(scale);
    flashTimer = isAds ? 0.035 : 0.052;
  }

  function setActiveWeaponModel(weapon: WeaponId): void {
    rifleGroup.visible = weapon === 'rifle';
    shotgunGroup.visible = weapon === 'shotgun';
    dmrGroup.visible = weapon === 'dmr';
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
  // High-Visibility Articulated Combat Androids (Bots) + World-Space HP Bar
  // =========================================================================
  const bots: BotActor[] = [];
  const botHitboxMeshes: THREE.Object3D[] = [];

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

    const hitboxMeshes: THREE.Mesh[] = [];
    const armorMat = permMat(spec.armorColor, { metalness: 0.42, roughness: 0.34 });
    const secMat = permMat(spec.secondaryColor, { metalness: 0.52, roughness: 0.4 });
    const glowMat = permMat(spec.glowColor, {
      emissive: spec.glowColor,
      emissiveIntensity: 2.8,
      roughness: 0.18,
    });

    const body = tagHitbox(
      permRBox(0.78, 0.84, 0.44, 0.08, armorMat, 0, 1.38, 0, group, true),
      index,
      'body',
      hitboxMeshes,
    );
    const pelvis = tagHitbox(
      permRBox(0.58, 0.22, 0.36, 0.05, secMat, 0, 0.88, 0, group, true),
      index,
      'body',
      hitboxMeshes,
    );
    const chestPlate = tagHitbox(
      permRBox(0.62, 0.46, 0.12, 0.04, secMat, 0, 1.48, 0.2, group),
      index,
      'body',
      hitboxMeshes,
    );
    const core = tagHitbox(
      permCyl(0.12, 0.12, 0.07, 12, glowMat, 0, 1.48, 0.25, group),
      index,
      'body',
      hitboxMeshes,
    );
    core.rotation.x = Math.PI / 2;

    tagHitbox(
      permCyl(0.12, 0.15, 0.18, 10, secMat, 0, 1.86, 0, group),
      index,
      'head',
      hitboxMeshes,
    );
    const head = tagHitbox(
      permRBox(0.52, 0.46, 0.44, 0.09, armorMat, 0, 2.1, 0, group, true),
      index,
      'head',
      hitboxMeshes,
    );
    const visor = tagHitbox(
      permRBox(0.46, 0.15, 0.1, 0.03, glowMat, 0, 2.11, 0.21, group),
      index,
      'head',
      hitboxMeshes,
    );
    const headBeacon = tagHitbox(
      permBox(0.32, 0.05, 0.28, glowMat, 0, 2.34, 0, group),
      index,
      'head',
      hitboxMeshes,
    );

    const crest = tagHitbox(
      permRBox(0.7, 0.14, 0.3, 0.03, glowMat, 0, 2.42, -0.02, group),
      index,
      'head',
      hitboxMeshes,
    );
    const podLeft = permRBox(0.28, 0.34, 0.38, 0.04, armorMat, -0.52, 1.92, -0.08, group);
    const podRight = permRBox(0.28, 0.34, 0.38, 0.04, armorMat, 0.52, 1.92, -0.08, group);
    const heavyAttachments: THREE.Object3D[] = [crest, podLeft, podRight];

    const finLeft = permBox(0.06, 0.46, 0.38, glowMat, -0.34, 1.66, -0.28, group);
    finLeft.rotation.x = -0.38;
    const finRight = permBox(0.06, 0.46, 0.38, glowMat, 0.34, 1.66, -0.28, group);
    finRight.rotation.x = -0.38;
    const rusherFins: THREE.Object3D[] = [finLeft, finRight];

    const limbs: THREE.Object3D[] = [];
    const armorMeshes: THREE.Mesh[] = [body, head, podLeft, podRight];
    const secondaryMeshes: THREE.Mesh[] = [pelvis, chestPlate];
    const glowMeshes: THREE.Mesh[] = [core, visor, headBeacon, crest, finLeft, finRight];

    for (const s of [-1, 1]) {
      const shoulder = tagHitbox(
        permRBox(0.3, 0.28, 0.34, 0.06, armorMat, s * 0.56, 1.68, 0, group),
        index,
        'limb',
        hitboxMeshes,
      );
      const shoulderStrip = permBox(0.06, 0.2, 0.26, glowMat, s * 0.71, 1.68, 0, group);
      armorMeshes.push(shoulder);
      glowMeshes.push(shoulderStrip);

      const armPivot = new THREE.Group();
      armPivot.position.set(s * 0.56, 1.56, 0);
      group.add(armPivot);
      const upperArm = tagHitbox(
        permRBox(0.2, 0.68, 0.22, 0.05, secMat, 0, -0.32, 0, armPivot),
        index,
        'limb',
        hitboxMeshes,
      );
      secondaryMeshes.push(upperArm);
      if (s === 1) {
        permRBox(0.14, 0.15, 0.44, 0.03, gunChassis, 0, -0.58, 0.18, armPivot);
        const tip = permBox(0.075, 0.075, 0.06, glowMat, 0, -0.58, 0.41, armPivot);
        glowMeshes.push(tip);
      }
      limbs.push(armPivot);

      const legPivot = new THREE.Group();
      legPivot.position.set(s * 0.23, 0.84, 0);
      group.add(legPivot);
      const thigh = tagHitbox(
        permRBox(0.24, 0.72, 0.28, 0.05, secMat, 0, -0.36, 0, legPivot, true),
        index,
        'limb',
        hitboxMeshes,
      );
      const knee = tagHitbox(
        permRBox(0.26, 0.2, 0.12, 0.04, armorMat, 0, -0.36, 0.14, legPivot),
        index,
        'limb',
        hitboxMeshes,
      );
      const shinBeacon = permBox(0.14, 0.18, 0.04, glowMat, 0, -0.56, 0.15, legPivot);
      const boot = tagHitbox(
        permRBox(0.28, 0.18, 0.4, 0.04, armorMat, 0, -0.74, 0.05, legPivot, true),
        index,
        'limb',
        hitboxMeshes,
      );
      secondaryMeshes.push(thigh);
      armorMeshes.push(knee, boot);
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
    hpSprite.position.set(0, 2.74, 0);
    hpSprite.scale.set(1.6, 0.4, 1);
    hpSprite.visible = false;
    group.add(hpSprite);

    const actor: BotActor = {
      index,
      kind,
      group,
      body,
      hitboxMeshes,
      armorMeshes,
      secondaryMeshes,
      glowMeshes,
      heavyAttachments,
      rusherFins,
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
      matStd.emissiveIntensity = 1.1;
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
    for (const h of bot.heavyAttachments) h.visible = kind === 'heavy';
    for (const f of bot.rusherFins) f.visible = kind === 'rusher';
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
  // Zero-Allocation Object Pools: Tracers, Sparks, Shells, Shockwaves & Popups
  // =========================================================================
  const sparkGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
  const shellGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.055, 8);
  const shockGeo = new THREE.RingGeometry(0.25, 0.44, 28);
  permanentGeometries.push(sparkGeo, shellGeo, shockGeo);

  const TRACER_POOL_SIZE = 32;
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
      opacity: 0.92,
      depthWrite: false,
    });
    permanentMaterials.push(mat);
    const line = new THREE.Line(geo, mat);
    line.visible = false;
    line.frustumCulled = false;
    scene.add(line);
    tracerPool.push({ line, posAttr, mat, life: 0, maxLife: 0.13, active: false });
  }

  const SPARK_POOL_SIZE = 144;
  const sparkPool: PooledSpark[] = [];
  let sparkCursor = 0;
  for (let i = 0; i < SPARK_POOL_SIZE; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#ff8a59',
      transparent: true,
      opacity: 1,
    });
    permanentMaterials.push(mat);
    const mesh = new THREE.Mesh(sparkGeo, mat);
    mesh.visible = false;
    scene.add(mesh);
    sparkPool.push({ mesh, mat, vx: 0, vy: 0, vz: 0, life: 0, active: false });
  }

  const SHELL_POOL_SIZE = 28;
  const shellPool: PooledShell[] = [];
  let shellCursor = 0;
  for (let i = 0; i < SHELL_POOL_SIZE; i++) {
    const mesh = new THREE.Mesh(shellGeo, brassMat);
    mesh.visible = false;
    scene.add(mesh);
    shellPool.push({ mesh, vx: 0, vy: 0, vz: 0, rx: 0, rz: 0, life: 0, active: false });
  }

  const SHOCK_POOL_SIZE = 10;
  const shockPool: PooledShockwave[] = [];
  let shockCursor = 0;
  for (let i = 0; i < SHOCK_POOL_SIZE; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: '#ff6b35',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    permanentMaterials.push(mat);
    const mesh = new THREE.Mesh(shockGeo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;
    scene.add(mesh);
    shockPool.push({ mesh, mat, life: 0, maxLife: 0.44, maxScale: 5.0, active: false });
  }

  const POPUP_POOL_SIZE = 20;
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
    item.mat.opacity = 0.92;
    item.life = life;
    item.maxLife = life;
    item.active = true;
    item.line.visible = true;
  }

  function spawnImpact(point: THREE.Vector3, color: string, count = 6): void {
    const scaledCount = currentQuality === 'low' ? Math.ceil(count * 0.4) : count;
    for (let i = 0; i < scaledCount; i++) {
      const s = sparkPool[sparkCursor];
      sparkCursor = (sparkCursor + 1) % SPARK_POOL_SIZE;
      s.mat.color.set(color);
      s.mat.opacity = 1;
      s.mesh.position.copy(point);
      s.vx = (Math.random() - 0.5) * 6.2;
      s.vy = 1.4 + Math.random() * 4.8;
      s.vz = (Math.random() - 0.5) * 6.2;
      s.life = 0.24 + Math.random() * 0.14;
      s.active = true;
      s.mesh.visible = true;
    }
  }

  function spawnShellCasing(): void {
    if (currentQuality === 'low') return;
    _shellLocal.set(0.12, 0.04, -0.05);
    weaponRig.localToWorld(_shellLocal);
    _shellDir.set(1, 0.42, -0.15).applyQuaternion(camera.quaternion).normalize();

    const c = shellPool[shellCursor];
    shellCursor = (shellCursor + 1) % SHELL_POOL_SIZE;
    c.mesh.position.copy(_shellLocal);
    c.mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    const speed = 2.2 + Math.random() * 1.1;
    c.vx = _shellDir.x * speed;
    c.vy = _shellDir.y * speed + 1.1;
    c.vz = _shellDir.z * speed;
    c.rx = 10 + Math.random() * 12;
    c.rz = 8 + Math.random() * 12;
    c.life = 0.95;
    c.active = true;
    c.mesh.visible = true;
  }

  const _deathPoint = new THREE.Vector3();

  function spawnDeathBurst(x: number, z: number, colorHex: string): void {
    _deathPoint.set(x, 1.35, z);
    spawnImpact(_deathPoint, colorHex, 14);
    const sw = shockPool[shockCursor];
    shockCursor = (shockCursor + 1) % SHOCK_POOL_SIZE;
    sw.mat.color.set(colorHex);
    sw.mat.opacity = 0.92;
    sw.mesh.position.set(x, 0.04, z);
    sw.mesh.scale.setScalar(1);
    sw.life = 0.44;
    sw.maxLife = 0.44;
    sw.maxScale = 5.0;
    sw.active = true;
    sw.mesh.visible = true;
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
      sparkPool[i].active = false;
      sparkPool[i].mesh.visible = false;
    }
    for (let i = 0; i < SHELL_POOL_SIZE; i++) {
      shellPool[i].active = false;
      shellPool[i].mesh.visible = false;
    }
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

    // 6-Barrel Rotary Gatling spin physics
    if (minigunSpinVel > 0.001) {
      minigunBarrels.rotation.z += minigunSpinVel * dt;
      minigunSpinVel = Math.max(0, minigunSpinVel - dt * 24);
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

    for (let i = 0; i < SPARK_POOL_SIZE; i++) {
      const s = sparkPool[i];
      if (!s.active) continue;
      s.life -= dt;
      if (s.life <= 0) {
        s.active = false;
        s.mesh.visible = false;
        continue;
      }
      s.vy -= 15 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      if (s.mesh.position.y < 0.03) {
        s.mesh.position.y = 0.03;
        s.vy *= -0.35;
      }
      s.mat.opacity = Math.min(1, s.life * 3.2);
    }

    for (let i = 0; i < SHELL_POOL_SIZE; i++) {
      const c = shellPool[i];
      if (!c.active) continue;
      c.life -= dt;
      if (c.life <= 0) {
        c.active = false;
        c.mesh.visible = false;
        continue;
      }
      c.vy -= 16.5 * dt;
      c.mesh.position.x += c.vx * dt;
      c.mesh.position.y += c.vy * dt;
      c.mesh.position.z += c.vz * dt;
      c.mesh.rotation.x += c.rx * dt;
      c.mesh.rotation.z += c.rz * dt;
      if (c.mesh.position.y < 0.025) {
        c.mesh.position.y = 0.025;
        c.vy = Math.abs(c.vy) * 0.38;
        c.vx *= 0.65;
        c.vz *= 0.65;
      }
    }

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
      sw.mesh.scale.setScalar(1 + progress * sw.maxScale);
      sw.mat.opacity = (1 - progress) * 0.85;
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
    bloomPass.resolution.set(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function dispose(): void {
    syncPickups([], 0);
    clearActiveEffects();
    clearMapGeometry();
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
    setEnemyHighlight,
    setActiveWeaponModel,
    syncAdsVisuals,
    updateWeaponAmmoBar,
    triggerMuzzleFlash,
    boostMinigunSpin,
    configureBotKind,
    setBotHitFlashVisual,
    updateBotHealthBar,
    spawnTracer,
    spawnImpact,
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
