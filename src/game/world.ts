import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { COVER_BLOCKS } from '../shared/arena.ts';
import {
  ARENA_THEMES,
  BOT_SPECS,
  type ArenaTheme,
  type BotKind,
  type PickupData,
} from '../shared/bots.ts';
import type { HitboxZone, WeaponId } from '../shared/weapons.ts';
import type { GraphicsQuality } from '../lib/settings.ts';
import {
  createCoverTexture,
  createFloorTextureSet,
  createSkyDomeMaterial,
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

  ctx.fillStyle = 'rgba(8, 15, 18, 0.85)';
  ctx.strokeStyle = glowColor;
  ctx.lineWidth = 2.5;
  ctx.fillRect(6, 8, w - 12, h - 16);
  ctx.strokeRect(6, 8, w - 12, h - 16);

  ctx.font = 'bold 18px Barlow, Arial, sans-serif';
  ctx.fillStyle = '#edf8f4';
  ctx.textAlign = 'left';
  ctx.fillText(label, 16, 28);

  ctx.textAlign = 'right';
  ctx.fillStyle = glowColor;
  ctx.fillText(`${Math.max(1, Math.round(ratio * 100))}%`, w - 16, 28);

  const bx = 16;
  const by = 36;
  const bw = w - 32;
  const bh = 10;
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(bx, by, bw, bh);

  ctx.fillStyle = ratio > 0.45 ? glowColor : '#ff5252';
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
  renderer.toneMappingExposure = 1.12;
  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const initialTheme = ARENA_THEMES.cyber;
  const fog = new THREE.FogExp2(initialTheme.fogColor, initialTheme.fogDensity);
  scene.fog = fog;

  // PBR Image-Based Lighting environment for realistic metallic weapons & armor
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRoom = new RoomEnvironment();
  const envRT = pmrem.fromScene(envRoom, 0.04);
  scene.environment = envRT.texture;
  scene.environmentIntensity = 0.68;
  envRoom.dispose();
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(
    74,
    mount.clientWidth / mount.clientHeight,
    0.08,
    150,
  );
  camera.position.set(0, 1.7, 22);
  camera.rotation.order = 'YXZ';
  scene.add(camera);

  // Post-processing HDR Bloom pipeline (active on 'ultra' preset)
  const composer = new EffectComposer(renderer);
  const renderPass = new RenderPass(scene, camera);
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(mount.clientWidth, mount.clientHeight),
    0.38,
    0.34,
    0.84,
  );
  const outputPass = new OutputPass();
  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(outputPass);
  composer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  composer.setSize(mount.clientWidth, mount.clientHeight);

  let currentQuality: GraphicsQuality = 'ultra';

  // Atmospheric Sky Dome
  const skyGeo = new THREE.SphereGeometry(118, 32, 20);
  const skyMat = createSkyDomeMaterial(
    initialTheme.skyTop,
    initialTheme.skyHorizon,
    initialTheme.accentColor,
  );
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyDome);

  // Scene Lighting
  const hemi = new THREE.HemisphereLight(initialTheme.hemiSky, initialTheme.hemiGround, 1.85);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(initialTheme.sunColor, initialTheme.sunIntensity);
  sun.position.set(-18, 38, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -35;
  sun.shadow.camera.right = 35;
  sun.shadow.camera.top = 35;
  sun.shadow.camera.bottom = -35;
  sun.shadow.camera.near = 4;
  sun.shadow.camera.far = 95;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);

  const centerLight = new THREE.PointLight(initialTheme.accentColor, 2.2, 22);
  centerLight.position.set(0, 2.2, 0);
  scene.add(centerLight);

  const disposableMaterials: THREE.Material[] = [skyMat];
  const disposableGeometries: THREE.BufferGeometry[] = [skyGeo];
  const disposableTextures: THREE.Texture[] = [envRT.texture];

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const floorTex = createFloorTextureSet(maxAniso);
  const wallTex = createWallTextureSet(maxAniso);
  const coverTex = createCoverTexture(maxAniso);
  disposableTextures.push(
    floorTex.map,
    floorTex.bumpMap,
    wallTex.map,
    wallTex.bumpMap,
    coverTex,
  );

  const mat = (color: string, extra: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.72, ...extra });
    disposableMaterials.push(m);
    return m;
  };

  const groundMat = mat(initialTheme.floorBase, {
    map: floorTex.map,
    bumpMap: floorTex.bumpMap,
    bumpScale: 0.035,
    metalness: 0.38,
    roughness: 0.58,
  });
  const wallMat = mat(initialTheme.wallBase, {
    map: wallTex.map,
    bumpMap: wallTex.bumpMap,
    bumpScale: 0.04,
    metalness: 0.32,
    roughness: 0.65,
  });
  const coverMat = mat(initialTheme.coverBase, {
    map: coverTex,
    metalness: 0.42,
    roughness: 0.52,
  });
  const darkMetal = mat('#182224', { metalness: 0.62, roughness: 0.38 });
  const brushedTrim = mat('#8da39b', { metalness: 0.68, roughness: 0.32 });
  const accentGlow = mat(initialTheme.accentColor, {
    emissive: initialTheme.accentColor,
    emissiveIntensity: 2.4,
    roughness: 0.2,
  });
  const secondaryGlow = mat(initialTheme.secondaryAccent, {
    emissive: initialTheme.secondaryAccent,
    emissiveIntensity: 1.6,
    roughness: 0.25,
  });

  const gunChassis = mat('#151e20', { metalness: 0.78, roughness: 0.28 });
  const gunAlloy = mat('#5c706b', { metalness: 0.75, roughness: 0.26 });
  const gunChrome = mat('#b4c6c2', { metalness: 0.92, roughness: 0.16 });
  const gloveSuit = mat('#1d2a2d', { metalness: 0.25, roughness: 0.68 });
  const gloveArmor = mat('#36494c', { metalness: 0.58, roughness: 0.35 });
  const brassMat = mat('#f5c869', {
    metalness: 0.88,
    roughness: 0.2,
    emissive: '#593b08',
    emissiveIntensity: 0.25,
  });
  const medkitGlow = mat('#7effbf', { emissive: '#1ee682', emissiveIntensity: 2.1 });
  const ammoGlow = mat('#7ce2ff', { emissive: '#22a8ff', emissiveIntensity: 2.1 });

  const obstacleMeshes: THREE.Mesh[] = [];

  function addMesh(
    geometry: THREE.BufferGeometry,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = scene,
    isSolidObstacle = false,
  ): THREE.Mesh {
    disposableGeometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    if (isSolidObstacle) obstacleMeshes.push(mesh);
    return mesh;
  }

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
    return addMesh(new THREE.BoxGeometry(w, h, d), material, x, y, z, parent, isSolidObstacle);
  }

  function rbox(
    w: number,
    h: number,
    d: number,
    radius: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = scene,
    isSolidObstacle = false,
  ): THREE.Mesh {
    return addMesh(
      new RoundedBoxGeometry(w, h, d, 3, radius),
      material,
      x,
      y,
      z,
      parent,
      isSolidObstacle,
    );
  }

  function cyl(
    rTop: number,
    rBot: number,
    height: number,
    segs: number,
    material: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = scene,
  ): THREE.Mesh {
    return addMesh(
      new THREE.CylinderGeometry(rTop, rBot, height, segs),
      material,
      x,
      y,
      z,
      parent,
    );
  }

  // Arena Deck Floor & Glowing Tactical Grid
  box(58, 0.4, 58, groundMat, 0, -0.22, 0, scene, true);
  for (const pos of [-12, 0, 12]) {
    box(0.05, 0.015, 54, accentGlow, pos, -0.012, 0);
    box(54, 0.015, 0.05, accentGlow, 0, -0.011, pos);
  }

  // Perimeter Armored Walls, Buttresses & Overhead Light Gantries
  for (const x of [-28, 28]) {
    box(1.1, 9.5, 58, wallMat, x, 4.75, 0, scene, true);
    box(0.14, 0.14, 55, accentGlow, x * 0.978, 3.3, 0);
    box(0.1, 0.08, 55, secondaryGlow, x * 0.978, 7.6, 0);
    for (let z = -24; z <= 24; z += 8) {
      rbox(1.7, 10.6, 1.5, 0.12, darkMetal, x * 0.97, 5.3, z, scene, true);
      // Cantilevered floodlight arm
      const sign = x > 0 ? -1 : 1;
      const arm = box(2.4, 0.28, 0.42, darkMetal, x + sign * 1.3, 9.5, z);
      arm.rotation.z = sign * -0.18;
      box(0.55, 0.12, 0.34, accentGlow, x + sign * 2.2, 9.22, z);
    }
  }
  for (const z of [-28, 28]) {
    box(58, 9.5, 1.1, wallMat, 0, 4.75, z, scene, true);
    box(55, 0.14, 0.14, accentGlow, 0, 3.3, z * 0.978);
    box(55, 0.08, 0.1, secondaryGlow, 0, 7.6, z * 0.978);
    for (let x = -24; x <= 24; x += 8) {
      rbox(1.5, 10.6, 1.7, 0.12, darkMetal, x, 5.3, z * 0.97, scene, true);
    }
  }

  // Megastructure Skyline Silhouette with Beacon Windows
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const r = 40 + (i % 4) * 5.5;
    const height = 14 + (i % 5) * 5.5;
    const tx = Math.sin(a) * r;
    const tz = Math.cos(a) * r;
    box(5.5 + (i % 3), height, 5.5, i % 2 ? darkMetal : wallMat, tx, height / 2 - 1, tz);
    box(0.24, height * 0.55, 0.24, i % 3 === 0 ? secondaryGlow : accentGlow, tx * 0.93, height * 0.62, tz * 0.93);
  }

  // Sculpted Ballistic Cover Bunkers
  for (const c of COVER_BLOCKS) {
    rbox(c.w, c.h, c.d, 0.1, coverMat, c.x, c.h / 2, c.z, scene, true);
    rbox(c.w + 0.18, 0.16, c.d + 0.18, 0.05, brushedTrim, c.x, c.h + 0.04, c.z);
    box(c.w + 0.14, 0.14, c.d + 0.14, darkMetal, c.x, 0.07, c.z);
    for (const zSide of [-1, 1]) {
      box(
        c.w * 0.58,
        0.09,
        0.05,
        secondaryGlow,
        c.x,
        c.h * 0.68,
        c.z + zSide * (c.d / 2 + 0.03),
      );
      for (const xSide of [-1, 1]) {
        box(
          0.14,
          c.h * 0.84,
          0.1,
          brushedTrim,
          c.x + xSide * (c.w / 2 - 0.24),
          c.h / 2,
          c.z + zSide * (c.d / 2 + 0.03),
        );
      }
    }
  }

  // Central Holographic Reactor Core Pad
  const outerRingGeo = new THREE.RingGeometry(4.55, 4.72, 64);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: initialTheme.accentColor,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.78,
  });
  disposableGeometries.push(outerRingGeo);
  disposableMaterials.push(outerRingMat);
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.01;
  scene.add(outerRing);

  const innerRingGeo = new THREE.RingGeometry(2.9, 3.08, 48);
  disposableGeometries.push(innerRingGeo);
  const innerRing = new THREE.Mesh(innerRingGeo, outerRingMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.015;
  scene.add(innerRing);

  cyl(1.15, 1.35, 0.08, 32, darkMetal, 0, 0.02, 0);
  cyl(0.68, 0.68, 0.09, 24, accentGlow, 0, 0.025, 0);

  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const mark = box(0.14, 0.02, 0.9, secondaryGlow, Math.sin(a) * 4.0, 0.01, Math.cos(a) * 4.0);
    mark.rotation.y = a;
  }

  // Floating Ambient Arena Dust / Energy Motes
  const moteCount = 140;
  const motePositions = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 52;
    motePositions[i * 3 + 1] = 0.4 + Math.random() * 7.5;
    motePositions[i * 3 + 2] = (Math.random() - 0.5) * 52;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    color: initialTheme.accentColor,
    size: 0.09,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  disposableGeometries.push(moteGeo);
  disposableMaterials.push(moteMat);
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // =========================================================================
  // Sculpted First-Person Weapon Viewmodels + Cybernetic Tactical Hands
  // =========================================================================
  const weaponRig = new THREE.Group();
  weaponRig.position.set(0.38, -0.39, -0.78);
  weaponRig.rotation.set(-0.02, -0.06, -0.02);
  camera.add(weaponRig);

  // Shared Tactical Forearms / Gloves
  const handsGroup = new THREE.Group();
  const rightArm = rbox(0.13, 0.13, 0.56, 0.035, gloveSuit, 0.06, -0.24, 0.42, handsGroup);
  rightArm.rotation.set(0.26, -0.08, 0);
  rbox(0.14, 0.14, 0.16, 0.03, gloveArmor, 0.02, -0.17, 0.14, handsGroup);
  const leftArm = rbox(0.12, 0.12, 0.58, 0.035, gloveSuit, -0.18, -0.2, -0.12, handsGroup);
  leftArm.rotation.set(0.18, 0.34, 0.12);
  rbox(0.135, 0.13, 0.16, 0.03, gloveArmor, -0.05, -0.12, -0.36, handsGroup);
  weaponRig.add(handsGroup);

  const ammoBarMat = mat('#69f7c6', {
    emissive: '#69f7c6',
    emissiveIntensity: 2.6,
    roughness: 0.2,
  });
  const ammoBars: THREE.Mesh[] = [];

  const lensMat = new THREE.MeshBasicMaterial({
    color: '#79ffd6',
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  const reticleMat = new THREE.MeshBasicMaterial({ color: '#ffea75' });
  disposableMaterials.push(lensMat, reticleMat);

  // 1. AEGIS-IX Assault Rifle
  const rifleGroup = new THREE.Group();
  rbox(0.19, 0.2, 0.78, 0.035, gunChassis, 0, 0, 0, rifleGroup);
  rbox(0.16, 0.09, 0.58, 0.02, gunAlloy, 0, 0.13, -0.06, rifleGroup);
  const rifleBarrel = cyl(0.034, 0.038, 0.56, 14, gunChrome, 0, 0.03, -0.62, rifleGroup);
  rifleBarrel.rotation.x = Math.PI / 2;
  rbox(0.14, 0.14, 0.34, 0.025, gunChassis, 0, 0.02, -0.5, rifleGroup);
  const rifleBrake = cyl(0.048, 0.045, 0.12, 12, gunAlloy, 0, 0.03, -0.9, rifleGroup);
  rifleBrake.rotation.x = Math.PI / 2;
  const rifleMag = rbox(0.09, 0.3, 0.14, 0.02, gunAlloy, 0, -0.22, -0.08, rifleGroup);
  rifleMag.rotation.x = 0.24;
  rbox(0.095, 0.26, 0.12, 0.02, gunChassis, 0, -0.2, 0.2, rifleGroup).rotation.x = -0.28;
  // Holo reflex sight housing + glowing reticle
  rbox(0.11, 0.11, 0.16, 0.015, gunChassis, 0, 0.22, 0.05, rifleGroup);
  box(0.082, 0.075, 0.008, lensMat, 0, 0.225, 0.05, rifleGroup);
  box(0.012, 0.012, 0.01, reticleMat, 0, 0.225, 0.048, rifleGroup);
  ammoBars.push(box(0.02, 0.038, 0.24, ammoBarMat, -0.1, 0.05, 0.04, rifleGroup));
  weaponRig.add(rifleGroup);

  // 2. HYDRA-12 Tactical Shotgun
  const shotgunGroup = new THREE.Group();
  shotgunGroup.visible = false;
  rbox(0.23, 0.22, 0.72, 0.04, gunChassis, 0, -0.01, 0.04, shotgunGroup);
  rbox(0.2, 0.1, 0.62, 0.025, gunAlloy, 0, 0.1, -0.32, shotgunGroup);
  for (const sx of [-0.048, 0.048]) {
    const sb = cyl(0.038, 0.04, 0.74, 14, gunChrome, sx, 0.05, -0.48, shotgunGroup);
    sb.rotation.x = Math.PI / 2;
  }
  const underTube = cyl(0.036, 0.036, 0.64, 12, gunChassis, 0, -0.03, -0.42, shotgunGroup);
  underTube.rotation.x = Math.PI / 2;
  rbox(0.22, 0.13, 0.3, 0.03, brushedTrim, 0, -0.04, -0.38, shotgunGroup);
  // Side shell saddle
  for (let s = 0; s < 4; s++) {
    const sh = cyl(0.016, 0.016, 0.07, 8, secondaryGlow, -0.125, 0.02, -0.06 + s * 0.06, shotgunGroup);
    sh.rotation.z = 0.15;
  }
  ammoBars.push(box(0.02, 0.04, 0.22, ammoBarMat, -0.12, 0.08, 0.06, shotgunGroup));
  weaponRig.add(shotgunGroup);

  // 3. VORTEX-SR Rail Marksman Rifle
  const dmrGroup = new THREE.Group();
  dmrGroup.visible = false;
  rbox(0.18, 0.19, 0.86, 0.03, gunChassis, 0, -0.01, 0.02, dmrGroup);
  const dmrBarrel = cyl(0.03, 0.036, 0.9, 14, gunChrome, 0, 0.03, -0.68, dmrGroup);
  dmrBarrel.rotation.x = Math.PI / 2;
  // Railgun energy shroud
  rbox(0.14, 0.13, 0.56, 0.02, gunAlloy, 0, 0.03, -0.52, dmrGroup);
  box(0.15, 0.035, 0.48, accentGlow, 0, 0.03, -0.52, dmrGroup);
  // Illuminated sniper optic scope
  const scopeTube = cyl(0.052, 0.046, 0.44, 16, gunChassis, 0, 0.22, -0.02, dmrGroup);
  scopeTube.rotation.x = Math.PI / 2;
  const scopeFront = cyl(0.058, 0.058, 0.06, 16, gunAlloy, 0, 0.22, -0.24, dmrGroup);
  scopeFront.rotation.x = Math.PI / 2;
  const scopeLens = cyl(0.045, 0.045, 0.01, 16, lensMat, 0, 0.22, 0.2, dmrGroup);
  scopeLens.rotation.x = Math.PI / 2;
  box(0.01, 0.01, 0.012, reticleMat, 0, 0.22, 0.202, dmrGroup);
  ammoBars.push(box(0.02, 0.038, 0.24, ammoBarMat, -0.095, 0.05, 0.05, dmrGroup));
  weaponRig.add(dmrGroup);

  // 3D Star Muzzle Flash + Dynamic PointLight
  const muzzle = new THREE.PointLight('#ffd584', 0, 11);
  muzzle.position.set(0, 0.05, -1.04);
  weaponRig.add(muzzle);

  const flashMat = new THREE.MeshBasicMaterial({
    color: '#ffe89e',
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  disposableMaterials.push(flashMat);
  const muzzleFlash = new THREE.Group();
  muzzleFlash.position.set(0, 0.04, -1.0);
  const f1 = box(0.32, 0.07, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  const f2 = box(0.07, 0.32, 0.01, flashMat, 0, 0, 0, muzzleFlash);
  const f3 = box(0.06, 0.06, 0.28, flashMat, 0, 0, -0.1, muzzleFlash);
  f1.castShadow = false;
  f2.castShadow = false;
  f3.castShadow = false;
  weaponRig.add(muzzleFlash);
  let flashTimer = 0;

  function triggerMuzzleFlash(colorHex: string): void {
    flashMat.color.set(colorHex);
    flashMat.opacity = 0.92;
    muzzle.color.set(colorHex);
    muzzle.intensity = 9.0;
    muzzleFlash.rotation.z = Math.random() * Math.PI;
    const scale = 0.85 + Math.random() * 0.45;
    muzzleFlash.scale.setScalar(scale);
    flashTimer = 0.055;
  }

  function setActiveWeaponModel(weapon: WeaponId): void {
    rifleGroup.visible = weapon === 'rifle';
    shotgunGroup.visible = weapon === 'shotgun';
    dmrGroup.visible = weapon === 'dmr';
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
  // Articulated Combat Androids (Bots) + World-Space HP Bar
  // =========================================================================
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

    const armorMat = mat(spec.armorColor, { metalness: 0.58, roughness: 0.36 });
    const secMat = mat(spec.secondaryColor, { metalness: 0.65, roughness: 0.42 });
    const glowMat = mat(spec.glowColor, {
      emissive: spec.glowColor,
      emissiveIntensity: 2.5,
      roughness: 0.2,
    });

    // Sculpted Torso & Reactor Core
    const body = tagHitbox(
      rbox(0.78, 0.84, 0.44, 0.08, armorMat, 0, 1.38, 0, group),
      index,
      'body',
    );
    const pelvis = tagHitbox(
      rbox(0.58, 0.22, 0.36, 0.05, secMat, 0, 0.88, 0, group),
      index,
      'body',
    );
    const chestPlate = tagHitbox(
      rbox(0.62, 0.46, 0.12, 0.04, secMat, 0, 1.48, 0.2, group),
      index,
      'body',
    );
    const core = tagHitbox(
      cyl(0.11, 0.11, 0.06, 16, glowMat, 0, 1.48, 0.25, group),
      index,
      'body',
    );
    core.rotation.x = Math.PI / 2;

    // Neck & Cybernetic Helmet
    tagHitbox(cyl(0.12, 0.15, 0.18, 12, secMat, 0, 1.86, 0, group), index, 'head');
    const head = tagHitbox(
      rbox(0.52, 0.46, 0.44, 0.09, secMat, 0, 2.1, 0, group),
      index,
      'head',
    );
    const visor = tagHitbox(
      rbox(0.44, 0.13, 0.08, 0.03, glowMat, 0, 2.11, 0.2, group),
      index,
      'head',
    );

    // Heavy Titan Shoulder Pods + Crest
    const crest = tagHitbox(
      rbox(0.68, 0.14, 0.3, 0.03, glowMat, 0, 2.4, -0.02, group),
      index,
      'head',
    );
    const podLeft = rbox(0.28, 0.34, 0.38, 0.04, armorMat, -0.52, 1.92, -0.08, group);
    const podRight = rbox(0.28, 0.34, 0.38, 0.04, armorMat, 0.52, 1.92, -0.08, group);
    const heavyAttachments: THREE.Object3D[] = [crest, podLeft, podRight];

    // Rusher Aerodynamic Speed Fins
    const finLeft = box(0.06, 0.46, 0.38, glowMat, -0.34, 1.66, -0.28, group);
    finLeft.rotation.x = -0.38;
    const finRight = box(0.06, 0.46, 0.38, glowMat, 0.34, 1.66, -0.28, group);
    finRight.rotation.x = -0.38;
    const rusherFins: THREE.Object3D[] = [finLeft, finRight];

    const limbs: THREE.Object3D[] = [];
    const armorMeshes: THREE.Mesh[] = [body, podLeft, podRight];
    const secondaryMeshes: THREE.Mesh[] = [pelvis, chestPlate, head];

    for (const s of [-1, 1]) {
      // Shoulder pauldron + articulated arm pivot
      const shoulder = tagHitbox(
        rbox(0.3, 0.28, 0.34, 0.06, armorMat, s * 0.56, 1.68, 0, group),
        index,
        'limb',
      );
      armorMeshes.push(shoulder);

      const armPivot = new THREE.Group();
      armPivot.position.set(s * 0.56, 1.56, 0);
      group.add(armPivot);
      const upperArm = tagHitbox(
        rbox(0.2, 0.68, 0.22, 0.05, secMat, 0, -0.32, 0, armPivot),
        index,
        'limb',
      );
      secondaryMeshes.push(upperArm);
      if (s === 1) {
        // Integrated arm blaster on right arm
        const blaster = rbox(0.14, 0.15, 0.44, 0.03, gunChassis, 0, -0.58, 0.18, armPivot);
        const tip = box(0.07, 0.07, 0.06, glowMat, 0, -0.58, 0.41, armPivot);
        void blaster;
        void tip;
      }
      limbs.push(armPivot);

      // Leg pivot + knee armor + armored boot
      const legPivot = new THREE.Group();
      legPivot.position.set(s * 0.23, 0.84, 0);
      group.add(legPivot);
      const thigh = tagHitbox(
        rbox(0.24, 0.72, 0.28, 0.05, secMat, 0, -0.36, 0, legPivot),
        index,
        'limb',
      );
      const knee = tagHitbox(
        rbox(0.26, 0.2, 0.12, 0.04, armorMat, 0, -0.36, 0.14, legPivot),
        index,
        'limb',
      );
      const boot = tagHitbox(
        rbox(0.28, 0.18, 0.4, 0.04, armorMat, 0, -0.74, 0.05, legPivot),
        index,
        'limb',
      );
      secondaryMeshes.push(thigh);
      armorMeshes.push(knee, boot);
      limbs.push(legPivot);
    }

    // Floating World-Space Health Bar Sprite above bot
    const hpCanvas = document.createElement('canvas');
    hpCanvas.width = 240;
    hpCanvas.height = 58;
    const hpTex = new THREE.CanvasTexture(hpCanvas);
    hpTex.colorSpace = THREE.SRGBColorSpace;
    disposableTextures.push(hpTex);
    const hpMat = new THREE.SpriteMaterial({
      map: hpTex,
      transparent: true,
      depthTest: false,
    });
    disposableMaterials.push(hpMat);
    const hpSprite = new THREE.Sprite(hpMat);
    hpSprite.position.set(0, 2.72, 0);
    hpSprite.scale.set(1.55, 0.38, 1);
    hpSprite.visible = false;
    group.add(hpSprite);

    const actor: BotActor = {
      index,
      kind,
      group,
      body,
      armorMeshes,
      secondaryMeshes,
      glowMeshes: [core, visor, crest, finLeft, finRight],
      heavyAttachments,
      rusherFins,
      limbs,
      hpSprite,
      hpCanvas,
      lastHpRatio: 1,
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

  function updateBotHealthBar(bot: BotActor): void {
    if (bot.dead || bot.health >= bot.maxHealth || bot.health <= 0) {
      bot.hpSprite.visible = false;
      bot.lastHpRatio = 1;
      return;
    }
    bot.hpSprite.visible = true;
    const ratio = Math.max(0, bot.health / bot.maxHealth);
    if (Math.abs(ratio - bot.lastHpRatio) > 0.008) {
      bot.lastHpRatio = ratio;
      const spec = BOT_SPECS[bot.kind];
      drawBotHpBar(bot.hpCanvas, spec.label, ratio, spec.glowColor);
      const map = (bot.hpSprite.material as THREE.SpriteMaterial).map;
      if (map) map.needsUpdate = true;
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
    for (const m of bot.armorMeshes) {
      (m.material as THREE.MeshStandardMaterial).color.set(spec.armorColor);
    }
    for (const s of bot.secondaryMeshes) {
      (s.material as THREE.MeshStandardMaterial).color.set(spec.secondaryColor);
    }
    for (const g of bot.glowMeshes) {
      const gm = g.material as THREE.MeshStandardMaterial;
      gm.color.set(spec.glowColor);
      gm.emissive.set(spec.glowColor);
    }
    bot.hpSprite.visible = false;
    bot.lastHpRatio = 1;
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
  const shockGeo = new THREE.RingGeometry(0.25, 0.42, 32);
  disposableGeometries.push(sparkGeo, shellGeo, shockGeo);

  function spawnTracer(from: THREE.Vector3, to: THREE.Vector3, color: string, life = 0.14): void {
    const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const line = new THREE.Line(geometry, material);
    scene.add(line);
    tracers.push({ line, life, maxLife: life });
  }

  function spawnImpact(point: THREE.Vector3, color: string, count = 7): void {
    const scaledCount = currentQuality === 'low' ? Math.ceil(count * 0.4) : count;
    if (sparks.length > 120) return;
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
        vx: (Math.random() - 0.5) * 6.0,
        vy: 1.4 + Math.random() * 4.8,
        vz: (Math.random() - 0.5) * 6.0,
        life: 0.25 + Math.random() * 0.16,
      });
    }
  }

  function spawnShellCasing(): void {
    if (currentQuality === 'low' || shells.length > 24) return;
    const worldPos = weaponRig.localToWorld(new THREE.Vector3(0.12, 0.06, -0.05));
    const rightDir = new THREE.Vector3(1, 0.45, -0.15)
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
      vy: rightDir.y * speed + 1.2,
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
      opacity: 0.9,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(shockGeo, matRing);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.04, z);
    scene.add(mesh);
    shockwaves.push({ mesh, life: 0.42, maxLife: 0.42, maxScale: 4.8 });
  }

  function spawnDamagePopup(point: THREE.Vector3, damage: number, headshot: boolean): void {
    if (popups.length > 18) return;
    const canvas = document.createElement('canvas');
    canvas.width = 180;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.font = headshot ? '900 38px "Barlow Condensed", Arial' : '800 30px "Barlow Condensed", Arial';
    ctx.textAlign = 'center';
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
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
    // Muzzle flash decay
    if (flashTimer > 0) {
      flashTimer -= dt;
      if (flashTimer <= 0) {
        flashMat.opacity = 0;
      }
    }
    muzzle.intensity = Math.max(0, muzzle.intensity - dt * 70);

    // Subtle Reactor Rings & Ambient Motes Drift
    outerRing.rotation.z = elapsedSec * 0.12;
    innerRing.rotation.z = -elapsedSec * 0.22;
    motes.rotation.y = elapsedSec * 0.018;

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
  // 3D Supply Pickups with Holographic Base Ring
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
        cyl(0.42, 0.46, 0.04, 20, glowM, 0, 0.03, 0, group);
        if (item.kind === 'medkit') {
          rbox(0.46, 0.28, 0.46, 0.05, darkMetal, 0, 0.38, 0, group);
          box(0.32, 0.09, 0.1, medkitGlow, 0, 0.54, 0, group);
          box(0.1, 0.09, 0.32, medkitGlow, 0, 0.54, 0, group);
        } else {
          rbox(0.44, 0.32, 0.34, 0.05, darkMetal, 0, 0.4, 0, group);
          box(0.34, 0.1, 0.24, ammoGlow, 0, 0.56, 0, group);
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

  // =========================================================================
  // Theme, Quality, Render & Resize Controls
  // =========================================================================
  function applyTheme(themeId: ArenaTheme): void {
    const t = ARENA_THEMES[themeId];
    skyMat.uniforms.uTop.value.set(t.skyTop);
    skyMat.uniforms.uHorizon.value.set(t.skyHorizon);
    skyMat.uniforms.uAccent.value.set(t.accentColor);
    fog.color.set(t.fogColor);
    fog.density = t.fogDensity;
    hemi.color.set(t.hemiSky);
    hemi.groundColor.set(t.hemiGround);
    sun.color.set(t.sunColor);
    sun.intensity = t.sunIntensity;
    centerLight.color.set(t.accentColor);
    groundMat.color.set(t.floorBase);
    wallMat.color.set(t.wallBase);
    coverMat.color.set(t.coverBase);
    accentGlow.color.set(t.accentColor);
    accentGlow.emissive.set(t.accentColor);
    secondaryGlow.color.set(t.secondaryAccent);
    secondaryGlow.emissive.set(t.secondaryAccent);
    outerRingMat.color.set(t.accentColor);
    moteMat.color.set(t.accentColor);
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
    for (const tex of disposableTextures) tex.dispose();
    for (const g of disposableGeometries) g.dispose();
    for (const m of disposableMaterials) m.dispose();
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
    setActiveWeaponModel,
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
