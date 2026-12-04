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
  deathAt: number;
};

type TracerItem = { line: THREE.Line; life: number; maxLife: number };
type SparkItem = { mesh: THREE.Mesh; vx: number; vy: number; vz: number; life: number };
type ShellItem = {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  rz: number;
  life: number;
};
type ShockwaveItem = { mesh: THREE.Mesh; life: number; maxLife: number; maxScale: number };
type DamagePopupItem = {
  sprite: THREE.Sprite;
  texture: THREE.CanvasTexture;
  vy: number;
  life: number;
  maxLife: number;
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

  // PBR Image-Based Lighting environment for realistic specular reflections on wet asphalt, marble & steel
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

  // Atmospheric Sky Dome with Volumetric Clouds, Sun Corona, Aurora & Stars
  const skyGeo = new THREE.SphereGeometry(165, 36, 24);
  const skyMat = createSkyDomeMaterial(
    activeMapSpec.skyTop,
    activeMapSpec.skyHorizon,
    activeMapSpec.accentColor,
  );
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyDome);

  // Multi-source PBR Lighting: Sky/Ground Hemisphere + Soft-Shadow Sun + Rim Fill + Core PointLight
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

  for (const surf of Object.values(floorLib)) {
    permanentTextures.push(surf.map, surf.normalMap, surf.roughnessMap);
  }
  permanentTextures.push(
    wallTex.map,
    wallTex.normalMap,
    wallTex.roughnessMap,
    aoShadowTex,
    facadeTex,
  );
  for (const cov of Object.values(coverLib)) {
    permanentTextures.push(cov.map, cov.normalMap);
  }

  const permMat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.7, ...extra });
    permanentMaterials.push(m);
    return m;
  };

  const groundMat = permMat(activeMapSpec.floorBase, {
    map: floorLib.industrial_steel.map,
    normalMap: floorLib.industrial_steel.normalMap,
    roughnessMap: floorLib.industrial_steel.roughnessMap,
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
    map: coverLib.bunker.map,
    normalMap: coverLib.bunker.normalMap,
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
  ): THREE.Mesh {
    permanentGeometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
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
  ): THREE.Mesh {
    return addPermMesh(new THREE.BoxGeometry(w, h, d), material, x, y, z, parent);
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
  ): THREE.Mesh {
    return addPermMesh(new RoundedBoxGeometry(w, h, d, 3, radius), material, x, y, z, parent);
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
  ): THREE.Mesh {
    return addPermMesh(
      new THREE.CylinderGeometry(rTop, rBot, height, segs),
      material,
      x,
      y,
      z,
      parent,
    );
  }

  // =========================================================================
  // Dynamic Detailed 11-Map Loader & Biome Weather Particles
  // =========================================================================
  const obstacleMeshes: THREE.Mesh[] = [];
  const mapGroup = new THREE.Group();
  scene.add(mapGroup);
  let builtMap: BuiltMapRuntime | null = null;

  const moteCount = 190;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 60;
    motePositions[i * 3 + 1] = 0.35 + Math.random() * 10.5;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 60;
  }
  const moteGeo = new THREE.BufferGeometry();
  const moteAttr = new THREE.BufferAttribute(motePositions, 3);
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

    const fSet = floorLib[spec.floorPattern];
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
    groundMat.roughness = 0.95; // Driven per-pixel by roughnessMap!
    groundMat.needsUpdate = true;

    wallMat.color.set(spec.wallBase);
    const cSet = coverLib[spec.coverStyle];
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

  function buildOpenReflexOptic(parent: THREE.Group, zPos: number): void {
    permBox(0.165, 0.018, 0.14, gunChassis, 0, 0.154, zPos, parent);
    permBox(0.011, 0.168, 0.11, gunChassis, -0.088, 0.242, zPos, parent);
    permBox(0.011, 0.168, 0.11, gunChassis, 0.088, 0.242, zPos, parent);
    permBox(0.186, 0.011, 0.11, gunChassis, 0, 0.328, zPos, parent);
    permBox(0.12, 0.006, 0.04, accentGlow, 0, 0.335, zPos, parent);
    const dot = permBox(0.009, 0.009, 0.006, reticleMat, 0, 0.242, zPos, parent);
    dot.castShadow = false;
    hipSightDots.push(dot);
  }

  // 1. AEGIS-IX Assault Rifle
  const rifleGroup = new THREE.Group();
  permRBox(0.18, 0.18, 0.78, 0.032, gunChassis, 0, -0.01, 0, rifleGroup);
  permRBox(0.15, 0.065, 0.58, 0.018, gunAlloy, 0, 0.11, -0.06, rifleGroup);
  const rifleBarrel = permCyl(0.03, 0.034, 0.56, 14, gunChrome, 0, 0.02, -0.62, rifleGroup);
  rifleBarrel.rotation.x = Math.PI / 2;
  permRBox(0.135, 0.13, 0.34, 0.022, gunChassis, 0, 0.01, -0.5, rifleGroup);
  const rifleBrake = permCyl(0.044, 0.04, 0.12, 12, gunAlloy, 0, 0.02, -0.9, rifleGroup);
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
    const sb = permCyl(0.036, 0.038, 0.74, 14, gunChrome, sx, 0.035, -0.48, shotgunGroup);
    sb.rotation.x = Math.PI / 2;
  }
  const underTube = permCyl(0.034, 0.034, 0.64, 12, gunChassis, 0, -0.04, -0.42, shotgunGroup);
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
  const dmrBarrel = permCyl(0.028, 0.034, 0.9, 14, gunChrome, 0, 0.02, -0.68, dmrGroup);
  dmrBarrel.rotation.x = Math.PI / 2;
  permRBox(0.135, 0.12, 0.56, 0.02, gunAlloy, 0, 0.02, -0.52, dmrGroup);
  permBox(0.145, 0.032, 0.48, accentGlow, 0, 0.02, -0.52, dmrGroup);
  const scopeTube = permCyl(0.048, 0.044, 0.42, 16, gunChassis, 0, 0.2, -0.02, dmrGroup);
  scopeTube.rotation.x = Math.PI / 2;
  const scopeFront = permCyl(0.054, 0.054, 0.06, 16, gunAlloy, 0, 0.2, -0.24, dmrGroup);
  scopeFront.rotation.x = Math.PI / 2;
  ammoBars.push(permBox(0.02, 0.036, 0.24, ammoBarMat, -0.092, 0.04, 0.05, dmrGroup));
  weaponRig.add(dmrGroup);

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
  muzzleFlash.position.set(0, 0.01, -1.0);
  const f1 = permBox(0.28, 0.055, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  const f2 = permBox(0.055, 0.28, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  const f3 = permBox(0.05, 0.05, 0.24, flashMat, 0, 0, -0.08, muzzleFlash);
  f1.castShadow = false;
  f2.castShadow = false;
  f3.castShadow = false;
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
  }

  function syncAdsVisuals(isAds: boolean, weapon: WeaponId, inPlay: boolean): void {
    for (const d of hipSightDots) {
      d.visible = !isAds;
    }
    if (!inPlay) return;
    weaponRig.visible = !(isAds && weapon === 'dmr');
  }

  function updateWeaponAmmoBar(current: number, max: number): void {
    const ratio = Math.max(0.04, Math.min(1, current / Math.max(1, max)));
    const hex = ratio > 0.4 ? '#69f7c6' : ratio > 0.2 ? '#ffbe55' : '#ff5353';
    ammoBarMat.color.set(hex);
    ammoBarMat.emissive.set(hex);
    for (const bar of ammoBars) {
      bar.scale.z = ratio;
    }
  }

  // =========================================================================
  // High-Visibility Articulated Combat Androids (Bots) + World-Space HP Bar
  // =========================================================================
  const bots: BotActor[] = [];
  const botHitboxMeshes: THREE.Object3D[] = [];

  function tagHitbox(mesh: THREE.Mesh, botIndex: number, zone: HitboxZone): THREE.Mesh {
    mesh.userData.botIndex = botIndex;
    mesh.userData.hitbox = zone;
    botHitboxMeshes.push(mesh);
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

    const armorMat = permMat(spec.armorColor, { metalness: 0.42, roughness: 0.34 });
    const secMat = permMat(spec.secondaryColor, { metalness: 0.52, roughness: 0.4 });
    const glowMat = permMat(spec.glowColor, {
      emissive: spec.glowColor,
      emissiveIntensity: 2.8,
      roughness: 0.18,
    });

    const body = tagHitbox(
      permRBox(0.78, 0.84, 0.44, 0.08, armorMat, 0, 1.38, 0, group),
      index,
      'body',
    );
    const pelvis = tagHitbox(
      permRBox(0.58, 0.22, 0.36, 0.05, secMat, 0, 0.88, 0, group),
      index,
      'body',
    );
    const chestPlate = tagHitbox(
      permRBox(0.62, 0.46, 0.12, 0.04, secMat, 0, 1.48, 0.2, group),
      index,
      'body',
    );
    const core = tagHitbox(
      permCyl(0.12, 0.12, 0.07, 16, glowMat, 0, 1.48, 0.25, group),
      index,
      'body',
    );
    core.rotation.x = Math.PI / 2;

    tagHitbox(permCyl(0.12, 0.15, 0.18, 12, secMat, 0, 1.86, 0, group), index, 'head');
    const head = tagHitbox(
      permRBox(0.52, 0.46, 0.44, 0.09, armorMat, 0, 2.1, 0, group),
      index,
      'head',
    );
    const visor = tagHitbox(
      permRBox(0.46, 0.15, 0.1, 0.03, glowMat, 0, 2.11, 0.21, group),
      index,
      'head',
    );
    const headBeacon = tagHitbox(
      permBox(0.32, 0.05, 0.28, glowMat, 0, 2.34, 0, group),
      index,
      'head',
    );

    const crest = tagHitbox(
      permRBox(0.7, 0.14, 0.3, 0.03, glowMat, 0, 2.42, -0.02, group),
      index,
      'head',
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
        permRBox(0.24, 0.72, 0.28, 0.05, secMat, 0, -0.36, 0, legPivot),
        index,
        'limb',
      );
      const knee = tagHitbox(
        permRBox(0.26, 0.2, 0.12, 0.04, armorMat, 0, -0.36, 0.14, legPivot),
        index,
        'limb',
      );
      const shinBeacon = permBox(0.14, 0.18, 0.04, glowMat, 0, -0.56, 0.15, legPivot);
      const boot = tagHitbox(
        permRBox(0.28, 0.18, 0.4, 0.04, armorMat, 0, -0.74, 0.05, legPivot),
        index,
        'limb',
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
      if (m !== bot.body) {
        matStd.emissive.set(enemyHighlightEnabled ? spec.glowColor : '#000000');
        matStd.emissiveIntensity = enemyHighlightEnabled ? 0.16 : 0;
      }
    }
    for (const g of bot.glowMeshes) {
      const gm = g.material as THREE.MeshStandardMaterial;
      gm.color.set(spec.glowColor);
      gm.emissive.set(spec.glowColor);
      gm.emissiveIntensity = enemyHighlightEnabled ? 2.9 : 1.7;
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
  // Tracers, Sparks, Brass Shells, Death Shockwaves & 3D Damage Popups
  // =========================================================================
  const tracers: TracerItem[] = [];
  const sparks: SparkItem[] = [];
  const shells: ShellItem[] = [];
  const shockwaves: ShockwaveItem[] = [];
  const popups: DamagePopupItem[] = [];

  const sparkGeo = new THREE.BoxGeometry(0.075, 0.075, 0.075);
  const shellGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.055, 8);
  const shockGeo = new THREE.RingGeometry(0.25, 0.44, 32);
  permanentGeometries.push(sparkGeo, shellGeo, shockGeo);

  function spawnTracer(from: THREE.Vector3, to: THREE.Vector3, color: string, life = 0.13): void {
    const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    tracers.push({ line, life, maxLife: life });
  }

  function spawnImpact(point: THREE.Vector3, color: string, count = 7): void {
    const scaledCount = currentQuality === 'low' ? Math.ceil(count * 0.4) : count;
    if (sparks.length > 130) return;
    for (let i = 0; i < scaledCount; i++) {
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
        vx: (Math.random() - 0.5) * 6.2,
        vy: 1.4 + Math.random() * 4.8,
        vz: (Math.random() - 0.5) * 6.2,
        life: 0.25 + Math.random() * 0.16,
      });
    }
  }

  function spawnShellCasing(): void {
    if (currentQuality === 'low' || shells.length > 24) return;
    const worldPos = weaponRig.localToWorld(new THREE.Vector3(0.12, 0.04, -0.05));
    const rightDir = new THREE.Vector3(1, 0.42, -0.15)
      .applyQuaternion(camera.quaternion)
      .normalize();
    const mesh = new THREE.Mesh(shellGeo, brassMat);
    mesh.position.copy(worldPos);
    mesh.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    scene.add(mesh);
    const speed = 2.2 + Math.random() * 1.1;
    shells.push({
      mesh,
      vx: rightDir.x * speed,
      vy: rightDir.y * speed + 1.1,
      vz: rightDir.z * speed,
      rx: 10 + Math.random() * 12,
      rz: 8 + Math.random() * 12,
      life: 1.15,
    });
  }

  function spawnDeathBurst(x: number, z: number, colorHex: string): void {
    spawnImpact(new THREE.Vector3(x, 1.35, z), colorHex, 16);
    const matRing = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(shockGeo, matRing);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.04, z);
    scene.add(mesh);
    shockwaves.push({ mesh, life: 0.44, maxLife: 0.44, maxScale: 5.0 });
  }

  function spawnDamagePopup(point: THREE.Vector3, damage: number, headshot: boolean): void {
    if (popups.length > 18) return;
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.font = headshot
      ? '900 38px "Barlow Condensed", Arial'
      : '800 30px "Barlow Condensed", Arial';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.88)';
    ctx.lineWidth = 5;
    const text = headshot ? `⚡ ${damage}` : `${damage}`;
    ctx.strokeText(text, 90, 44);
    ctx.fillStyle = headshot ? '#ffe46b' : '#ffffff';
    ctx.fillText(text, 90, 44);

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const spriteMat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthTest: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.position.copy(point).add(new THREE.Vector3((Math.random() - 0.5) * 0.25, 0.24, 0));
    const scale = headshot ? 1.05 : 0.78;
    sprite.scale.set(scale * 1.6, scale * 0.58, 1);
    scene.add(sprite);
    popups.push({ sprite, texture, vy: 1.55, life: 0.62, maxLife: 0.62 });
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

    // Biome-aware weather particles (Snowfall, Rising Furnace Embers, Sakura Breeze, Fireflies)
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
      s.vy -= 15 * dt;
      s.mesh.position.x += s.vx * dt;
      s.mesh.position.y += s.vy * dt;
      s.mesh.position.z += s.vz * dt;
      if (s.mesh.position.y < 0.03) {
        s.mesh.position.y = 0.03;
        s.vy *= -0.35;
      }
      (s.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, s.life * 3.2);
      if (s.life <= 0) {
        scene.remove(s.mesh);
        (s.mesh.material as THREE.Material).dispose();
        sparks.splice(i, 1);
      }
    }

    for (let i = shells.length - 1; i >= 0; i--) {
      const c = shells[i];
      c.life -= dt;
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
      if (c.life <= 0) {
        scene.remove(c.mesh);
        shells.splice(i, 1);
      }
    }

    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      const progress = 1 - Math.max(0, sw.life / sw.maxLife);
      sw.mesh.scale.setScalar(1 + progress * sw.maxScale);
      (sw.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - progress) * 0.85;
      if (sw.life <= 0) {
        scene.remove(sw.mesh);
        (sw.mesh.material as THREE.Material).dispose();
        shockwaves.splice(i, 1);
      }
    }

    for (let i = popups.length - 1; i >= 0; i--) {
      const p = popups[i];
      p.life -= dt;
      p.sprite.position.y += p.vy * dt;
      p.vy *= 0.94;
      (p.sprite.material as THREE.SpriteMaterial).opacity = Math.max(0, p.life / p.maxLife);
      if (p.life <= 0) {
        scene.remove(p.sprite);
        p.texture.dispose();
        (p.sprite.material as THREE.Material).dispose();
        popups.splice(i, 1);
      }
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
        permCyl(0.42, 0.46, 0.04, 20, glowM, 0, 0.03, 0, group);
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
    for (const [id, vis] of pickupVisuals.entries()) {
      if (!seen.has(id)) {
        scene.remove(vis.group);
        pickupVisuals.delete(id);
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
    clearMapGeometry();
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
    while (shells.length) {
      const c = shells.pop()!;
      scene.remove(c.mesh);
    }
    while (shockwaves.length) {
      const sw = shockwaves.pop()!;
      scene.remove(sw.mesh);
      (sw.mesh.material as THREE.Material).dispose();
    }
    while (popups.length) {
      const p = popups.pop()!;
      scene.remove(p.sprite);
      p.texture.dispose();
      (p.sprite.material as THREE.Material).dispose();
    }
    composer.dispose();
    envRT.dispose();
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
    configureBotKind,
    updateBotHealthBar,
    spawnTracer,
    spawnImpact,
    spawnShellCasing,
    spawnDeathBurst,
    spawnDamagePopup,
    updateEffects,
    syncPickups,
    applyTheme,
    applyQuality,
    renderFrame,
    resize,
    dispose,
  };
}
