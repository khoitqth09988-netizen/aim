import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import type { ArenaMapSpec, CoverBlock } from '../shared/maps.ts';
import {
  createLiquidShaderMaterial,
  createNeonSignTexture,
  type LazyCoverLibrary,
  type LazyFloorLibrary,
} from './textures.ts';

export type MapBuildContext = {
  mapGroup: THREE.Group;
  obstacleMeshes: THREE.Mesh[];
  groundMat: THREE.MeshStandardMaterial;
  wallMat: THREE.MeshStandardMaterial;
  coverMat: THREE.MeshStandardMaterial;
  darkMetal: THREE.MeshStandardMaterial;
  brushedTrim: THREE.MeshStandardMaterial;
  accentGlow: THREE.MeshStandardMaterial;
  secondaryGlow: THREE.MeshStandardMaterial;
  aoShadowTex: THREE.CanvasTexture;
  facadeTex: THREE.CanvasTexture;
  coverLib: LazyCoverLibrary;
  floorLib: LazyFloorLibrary;
  /** Christmas event active — adds seasonal decor to every map. */
  christmas: boolean;
};

export type BuiltMapRuntime = {
  outerRing: THREE.Mesh | null;
  innerRing: THREE.Mesh | null;
  spinGroup: THREE.Group | null;
  secondarySpinGroup: THREE.Group | null;
  liquidMat: THREE.ShaderMaterial | null;
  disposeMapResources: () => void;
};

export function buildDetailedArenaMap(
  spec: ArenaMapSpec,
  ctx: MapBuildContext,
): BuiltMapRuntime {
  const {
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
    christmas,
  } = ctx;

  const ownedGeometries = new Set<THREE.BufferGeometry>();
  const geoCache = new Map<string, THREE.BufferGeometry>();
  const mapMaterials: THREE.Material[] = [];
  const mapTextures: THREE.Texture[] = [];

  const getCachedGeo = (
    key: string,
    factory: () => THREE.BufferGeometry,
  ): THREE.BufferGeometry => {
    const hit = geoCache.get(key);
    if (hit) return hit;
    const g = factory();
    geoCache.set(key, g);
    ownedGeometries.add(g);
    return g;
  };

  const localMat = (
    color: string,
    extra: THREE.MeshStandardMaterialParameters = {},
  ): THREE.MeshStandardMaterial => {
    const m = new THREE.MeshStandardMaterial({ color, roughness: 0.65, ...extra });
    mapMaterials.push(m);
    return m;
  };

  const aoMat = new THREE.MeshBasicMaterial({
    map: aoShadowTex,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
  });
  mapMaterials.push(aoMat);

  const glassMat = localMat('#bfefff', {
    metalness: 0.15,
    roughness: 0.1,
    transparent: true,
    opacity: 0.42,
  });

  const hologramShieldMat = new THREE.MeshBasicMaterial({
    color: spec.accentColor,
    transparent: true,
    opacity: 0.24,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  mapMaterials.push(hologramShieldMat);

  const outerRingMat = new THREE.MeshBasicMaterial({
    color: spec.accentColor,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  mapMaterials.push(outerRingMat);

  let liquidMat: THREE.ShaderMaterial | null = null;
  if (spec.liquidKind !== 'none') {
    liquidMat = createLiquidShaderMaterial(spec.liquidKind, spec.accentColor);
    mapMaterials.push(liquidMat);
  }

  const nonShadowMats = new Set<THREE.Material>([
    aoMat,
    glassMat,
    hologramShieldMat,
    outerRingMat,
    accentGlow,
    secondaryGlow,
  ]);
  if (liquidMat) nonShadowMats.add(liquidMat);
  const shadowBound = spec.halfSize + 6;

  function addMesh(
    geo: THREE.BufferGeometry,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = mapGroup,
    isSolidObstacle = false,
    castShadow = true,
  ): THREE.Mesh {
    ownedGeometries.add(geo);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    const inPlayBounds =
      parent !== mapGroup || (Math.abs(x) <= shadowBound && Math.abs(z) <= shadowBound);
    mesh.castShadow = castShadow && inPlayBounds && !nonShadowMats.has(mat);
    mesh.receiveShadow = inPlayBounds && mat !== aoMat && mat !== hologramShieldMat;
    parent.add(mesh);
    if (isSolidObstacle) obstacleMeshes.push(mesh);
    return mesh;
  }

  const box = (
    w: number,
    h: number,
    d: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = mapGroup,
    solid = false,
  ) => {
    const geo = getCachedGeo(
      `b:${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}`,
      () => new THREE.BoxGeometry(w, h, d),
    );
    const cast = w * h * d >= 0.03;
    return addMesh(geo, mat, x, y, z, parent, solid, cast);
  };

  const rbox = (
    w: number,
    h: number,
    d: number,
    rad: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = mapGroup,
    solid = false,
  ) => {
    const geo = getCachedGeo(
      `rb:${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}:${rad.toFixed(3)}`,
      () => new RoundedBoxGeometry(w, h, d, 2, rad),
    );
    return addMesh(geo, mat, x, y, z, parent, solid);
  };

  const cyl = (
    rT: number,
    rB: number,
    h: number,
    segs: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = mapGroup,
    solid = false,
  ) => {
    const geo = getCachedGeo(
      `c:${rT.toFixed(3)}:${rB.toFixed(3)}:${h.toFixed(3)}:${segs}`,
      () => new THREE.CylinderGeometry(rT, rB, h, segs),
    );
    const cast = rB >= 0.08 && h >= 0.25;
    return addMesh(geo, mat, x, y, z, parent, solid, cast);
  };

  const cone = (
    r: number,
    h: number,
    segs: number,
    mat: THREE.Material,
    x: number,
    y: number,
    z: number,
    parent: THREE.Object3D = mapGroup,
  ) => {
    const geo = getCachedGeo(
      `cn:${r.toFixed(3)}:${h.toFixed(3)}:${segs}`,
      () => new THREE.ConeGeometry(r, h, segs),
    );
    return addMesh(geo, mat, x, y, z, parent, false);
  };

  function placeAoShadow(x: number, z: number, w: number, d: number): void {
    const pw = w + 1.5;
    const pd = d + 1.5;
    const geo = getCachedGeo(
      `ao:${pw.toFixed(2)}:${pd.toFixed(2)}`,
      () => new THREE.PlaneGeometry(pw, pd),
    );
    const m = addMesh(geo, aoMat, x, 0.005, z, mapGroup, false, false);
    m.rotation.x = -Math.PI / 2;
  }

  // Helper: Realistic 3D Tree (Sakura / Bio-Tropical / Desert Palm)
  function buildTree(
    x: number,
    z: number,
    style: 'sakura' | 'jungle' | 'palm',
    scale = 1,
  ): void {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    mapGroup.add(g);

    const trunkMat = localMat(style === 'palm' ? '#6e5239' : '#4a3528', { roughness: 0.88 });
    if (style === 'palm') {
      // Segmented curved desert palm trunk + radiating green fronds
      for (let s = 0; s < 6; s++) {
        const seg = cyl(0.22 - s * 0.02, 0.25 - s * 0.02, 1.15, 8, trunkMat, s * 0.12, 0.55 + s * 1.05, 0, g);
        seg.rotation.z = -0.1;
      }
      const frondMat = localMat('#3d7a38', { roughness: 0.7 });
      for (let f = 0; f < 7; f++) {
        const a = (f / 7) * Math.PI * 2;
        const frond = box(0.45, 0.08, 2.8, frondMat, 0.65 + Math.sin(a) * 1.2, 6.7, Math.cos(a) * 1.2, g);
        frond.rotation.y = a;
        frond.rotation.x = 0.36;
      }
    } else {
      const foliageMat = localMat(
        style === 'sakura' ? '#ffb3cf' : '#2f7d44',
        style === 'sakura'
          ? { emissive: '#ff6ea8', emissiveIntensity: 0.22, roughness: 0.65 }
          : { roughness: 0.72 },
      );
      const foliageSub = localMat(style === 'sakura' ? '#ffd9e8' : '#49a35b', { roughness: 0.7 });
      cyl(0.28, 0.44, 3.6, 8, trunkMat, 0, 1.8, 0, g);
      // Branching limbs + layered organic foliage clouds
      for (const [bx, by, bz, r] of [
        [0, 4.3, 0, 1.85],
        [-1.1, 3.7, 0.6, 1.35],
        [1.15, 3.8, -0.5, 1.4],
        [0.3, 4.9, 0.8, 1.25],
        [-0.5, 4.7, -0.9, 1.2],
      ]) {
        addMesh(
          new THREE.IcosahedronGeometry(r, 1),
          r > 1.38 ? foliageMat : foliageSub,
          bx,
          by,
          bz,
          g,
        );
      }
    }
  }

  const wallEdge = spec.halfSize + 1;
  const span = wallEdge * 2 + 2;

  // =========================================================================
  // 1. Detailed Arena Deck, Curbs, Trenches, Liquid Channels & Floor Markings
  // =========================================================================
  box(span, 0.48, span, groundMat, 0, -0.24, 0, mapGroup, true);

  // Perimeter beveled concrete/metal curb APRON along all 4 walls
  const curbMat = localMat(spec.wallBase, { metalness: 0.35, roughness: 0.6 });
  for (const s of [-1, 1]) {
    box(1.3, 0.14, span - 2, curbMat, s * (wallEdge - 0.85), 0.07, 0);
    box(span - 2, 0.14, 1.3, curbMat, 0, 0.07, s * (wallEdge - 0.85));
  }

  // Biome-specific Floor Architecture (Crosswalks, Lava Rivers, Water Basins, Helipad)
  if (spec.id === 'neon_shibuya') {
    // Crisp white Shibuya zebra crosswalk stripes + glossy wet puddle patches
    const stripeMat = localMat('#dce3eb', { roughness: 0.55 });
    for (let i = -5; i <= 5; i++) {
      box(0.55, 0.014, 3.4, stripeMat, i * 1.25, 0.008, -11.5);
      box(0.55, 0.014, 3.4, stripeMat, i * 1.25, 0.008, 13.5);
      box(3.4, 0.014, 0.55, stripeMat, -11.5, 0.008, i * 1.25);
      box(3.4, 0.014, 0.55, stripeMat, 11.5, 0.008, i * 1.25);
    }
    if (liquidMat) {
      for (const [px, pz, pw, pd] of [
        [-4.5, -1.5, 5.5, 4.2],
        [5.2, 3.2, 6.0, 4.0],
        [0, 15.0, 7.0, 3.2],
      ]) {
        const puddle = addMesh(new THREE.PlaneGeometry(pw, pd), liquidMat, px, 0.009, pz, mapGroup, false, false);
        puddle.rotation.x = -Math.PI / 2;
      }
    }
  } else if (spec.id === 'solar_foundry' && liquidMat) {
    // Recessed Molten Lava / Slag Channels with Steel Catwalk Grating Bridges!
    for (const cx of [-14.2, 14.2]) {
      const lava = addMesh(new THREE.PlaneGeometry(2.1, span - 8), liquidMat, cx, 0.012, 0, mapGroup, false, false);
      lava.rotation.x = -Math.PI / 2;
      box(0.18, 0.09, span - 8, darkMetal, cx - 1.1, 0.045, 0);
      box(0.18, 0.09, span - 8, darkMetal, cx + 1.1, 0.045, 0);
      // Steel grating bridge crossbars
      for (let z = -20; z <= 20; z += 4) {
        box(2.3, 0.05, 0.9, brushedTrim, cx, 0.03, z);
      }
    }
  } else if (spec.id === 'desert_outpost') {
    // Painted Military Helipad Circle + 'H' + Sand Drifts at corners
    const markYellow = localMat('#e3ad42', { roughness: 0.72 });
    const heliRing = addMesh(new THREE.RingGeometry(4.9, 5.25, 48), markYellow, 0, 0.011, 0, mapGroup, false, false);
    heliRing.rotation.x = -Math.PI / 2;
    box(0.45, 0.012, 3.4, markYellow, -1.1, 0.011, 0);
    box(0.45, 0.012, 3.4, markYellow, 1.1, 0.011, 0);
    box(2.2, 0.012, 0.45, markYellow, 0, 0.011, 0);
  } else if ((spec.id === 'zenith_temple' || spec.id === 'emerald_jungle') && liquidMat) {
    // Serene Reflecting Sanctuary Water Basins with Stone Curbs & Stepping Bridges
    for (const sx of [-13.2, 13.2]) {
      const pool = addMesh(new THREE.PlaneGeometry(3.2, 14), liquidMat, sx, 0.014, -5, mapGroup, false, false);
      pool.rotation.x = -Math.PI / 2;
      box(3.5, 0.12, 0.22, brushedTrim, sx, 0.06, -12.1);
      box(3.5, 0.12, 0.22, brushedTrim, sx, 0.06, 2.1);
      box(0.22, 0.12, 14.4, brushedTrim, sx - 1.65, 0.06, -5);
      box(0.22, 0.12, 14.4, brushedTrim, sx + 1.65, 0.06, -5);
      // Stone bridge across center of reflecting pool
      box(3.6, 0.1, 2.2, groundMat, sx, 0.05, -5);
    }
  } else if (spec.id === 'crimson_citadel' && liquidMat) {
    // Glowing Molten Magma Veins around central Obsidian Altar
    const moat = addMesh(new THREE.RingGeometry(3.3, 4.45, 48), liquidMat, 0, 0.013, 0, mapGroup, false, false);
    moat.rotation.x = -Math.PI / 2;
  } else {
    // Crisp Glowing Tactical Sector Lane Inlays
    for (const lane of [-spec.halfSize * 0.44, 0, spec.halfSize * 0.44]) {
      box(0.06, 0.014, span - 4, accentGlow, lane, 0.007, 0);
      box(span - 4, 0.014, 0.06, accentGlow, 0, 0.008, lane);
    }
  }

  // =========================================================================
  // 2. Bespoke Perimeter Walls, Gates, Columns & Realistic Architectural Trim
  // =========================================================================
  if (spec.id === 'cargo_dock') {
    // Realistic Harbor Pier Edge: Low heavy concrete sea-curb + steel safety railings + mooring bollards + surrounding Ocean!
    const oceanMat = liquidMat ?? createLiquidShaderMaterial('water', spec.accentColor);
    if (!liquidMat) {
      liquidMat = oceanMat;
      mapMaterials.push(oceanMat);
    }
    const ocean = addMesh(new THREE.PlaneGeometry(240, 240), oceanMat, 0, -0.55, 0, mapGroup, false, false);
    ocean.rotation.x = -Math.PI / 2;

    const hazardYellow = localMat('#ebaa28', { roughness: 0.48 });
    // Invisible full-height collision boundary + visible realistic harbor pier railings & stacked dock walls
    for (const x of [-wallEdge, wallEdge]) {
      box(1.1, 4.2, span, wallMat, x, 2.1, 0, mapGroup, true);
      box(1.35, 0.35, span, hazardYellow, x * 0.98, 0.2, 0);
      for (let z = -spec.halfSize + 2; z <= spec.halfSize - 2; z += 6) {
        // Heavy cast-iron maritime mooring bollards & floodlight masts
        cyl(0.28, 0.34, 0.85, 12, darkMetal, x * 0.92, 0.42, z);
        cyl(0.36, 0.36, 0.16, 12, darkMetal, x * 0.92, 0.86, z);
        if (Math.abs(z) % 12 === 0) {
          cyl(0.22, 0.3, 12.5, 10, darkMetal, x * 1.02, 6.25, z);
          box(1.8, 0.55, 0.45, accentGlow, x * 0.98, 12.4, z);
        }
      }
    }
    for (const z of [-wallEdge, wallEdge]) {
      box(span, 4.2, 1.1, wallMat, 0, 2.1, z, mapGroup, true);
      box(span, 0.35, 1.35, hazardYellow, 0, 0.2, z * 0.98);
    }
  } else if (spec.id === 'zenith_temple') {
    // Palace Courtyard Marble Balustrades + Vermilion Columns + Curved Roof Galleries + Grand Torii Gates!
    const vermilion = localMat('#c92a2a', { roughness: 0.42 });
    const slateRoof = localMat('#262b34', { metalness: 0.28, roughness: 0.52 });
    const goldMat = localMat('#f5c451', { metalness: 0.82, roughness: 0.22 });

    for (const x of [-wallEdge, wallEdge]) {
      box(1.1, 5.2, span, wallMat, x, 2.6, 0, mapGroup, true);
      // Curved oriental gallery roof along east & west walls
      box(2.8, 0.36, span + 1, slateRoof, x, 5.45, 0);
      box(3.1, 0.14, span + 1.4, goldMat, x, 5.24, 0);
      for (let z = -spec.halfSize + 3; z <= spec.halfSize - 3; z += 7) {
        cyl(0.36, 0.4, 5.2, 14, vermilion, x * 0.95, 2.6, z, mapGroup, true);
        cyl(0.46, 0.48, 0.28, 14, brushedTrim, x * 0.95, 0.14, z);
        // Hanging glowing palace lantern
        cyl(0.24, 0.24, 0.52, 10, accentGlow, x * 0.88, 4.45, z);
      }
    }
    for (const z of [-wallEdge, wallEdge]) {
      box(span, 4.2, 1.1, wallMat, 0, 2.1, z, mapGroup, true);
      box(span + 1, 0.34, 2.4, slateRoof, 0, 4.4, z);
      // Grand Monumental Torii Gate on North & South axes
      for (const tx of [-5.2, 5.2]) {
        cyl(0.55, 0.65, 11.5, 16, vermilion, tx, 5.75, z * 0.96);
        cyl(0.75, 0.82, 0.6, 16, darkMetal, tx, 0.3, z * 0.96);
      }
      box(14.8, 0.75, 0.95, vermilion, 0, 11.2, z * 0.96);
      box(15.8, 0.42, 1.25, slateRoof, 0, 11.75, z * 0.96);
      box(12.6, 0.52, 0.7, vermilion, 0, 9.1, z * 0.96);
      box(1.6, 1.5, 0.35, goldMat, 0, 10.15, z * 0.96);
    }
  } else {
    // High-Detail Fortified Architectural Perimeter Walls with Buttresses,Blast Doors & Conduits
    const wallHeight = spec.id === 'desert_outpost' ? 6.8 : 9.4;
    for (const x of [-wallEdge, wallEdge]) {
      box(1.1, wallHeight, span, wallMat, x, wallHeight / 2, 0, mapGroup, true);
      box(0.16, 0.14, span - 3, accentGlow, x * 0.975, 3.1, 0);
      box(0.12, 0.1, span - 3, secondaryGlow, x * 0.975, wallHeight - 1.5, 0);

      // Industrial horizontal pipe conduits on Sector 07 & Solar Foundry walls
      if (spec.id === 'sector07' || spec.id === 'solar_foundry') {
        const pipe = cyl(0.28, 0.28, span - 4, 12, brushedTrim, x * 0.94, 5.4, 0);
        pipe.rotation.x = Math.PI / 2;
      }

      for (let z = -spec.halfSize + 3; z <= spec.halfSize - 3; z += 8.5) {
        rbox(1.75, wallHeight + 1.2, 1.55, 0.12, darkMetal, x * 0.97, (wallHeight + 1.2) / 2, z, mapGroup, true);
        const sign = x > 0 ? -1 : 1;
        if (spec.id === 'neon_shibuya') {
          // Arched Urban Streetlight Poles casting neon glow
          cyl(0.12, 0.16, 7.2, 10, darkMetal, x + sign * 1.15, 3.6, z);
          box(1.9, 0.14, 0.22, darkMetal, x + sign * 2.0, 7.15, z);
          box(0.75, 0.1, 0.28, z % 2 === 0 ? accentGlow : secondaryGlow, x + sign * 2.55, 7.05, z);
        } else if (spec.id === 'crimson_citadel') {
          // Flaming Iron Braziers on Gothic Wall Pedestals
          box(1.1, 2.4, 1.1, darkMetal, x + sign * 1.1, 1.2, z);
          cyl(0.55, 0.3, 0.45, 10, brushedTrim, x + sign * 1.1, 2.6, z);
          cone(0.42, 0.95, 8, accentGlow, x + sign * 1.1, 3.15, z);
        } else {
          const arm = box(2.4, 0.28, 0.42, darkMetal, x + sign * 1.3, wallHeight, z);
          arm.rotation.z = sign * -0.18;
          box(0.62, 0.12, 0.36, accentGlow, x + sign * 2.2, wallHeight - 0.28, z);
        }
      }
    }
    for (const z of [-wallEdge, wallEdge]) {
      box(span, wallHeight, 1.1, wallMat, 0, wallHeight / 2, z, mapGroup, true);
      box(span - 3, 0.14, 0.16, accentGlow, 0, 3.1, z * 0.975);
      // Central Armored Hangar Blast Door detail on North & South walls
      rbox(9.5, 5.6, 0.55, 0.1, darkMetal, 0, 2.8, z * 0.96);
      box(0.18, 5.2, 0.65, secondaryGlow, 0, 2.8, z * 0.955);
      for (let x = -spec.halfSize + 3; x <= spec.halfSize - 3; x += 8.5) {
        rbox(1.55, wallHeight + 1.2, 1.75, 0.12, darkMetal, x, (wallHeight + 1.2) / 2, z * 0.97, mapGroup, true);
      }
    }
  }

  // =========================================================================
  // 3. Multi-Part Realistic Cover Structures (Exact Collision Bounds!)
  // =========================================================================
  const containerPalette = ['#234b6e', '#7d2f29', '#235954', '#8c6520', '#384659'];

  spec.coverBlocks.forEach((c: CoverBlock, idx: number) => {
    placeAoShadow(c.x, c.z, c.w, c.d);
    const isLowCrouch = c.h <= 1.6;

    if (isLowCrouch) {
      // Realistic Low Crouch Cover tailored to each biome!
      if (spec.id === 'desert_outpost') {
        // Tiered Military Sandbag Wall + Camo Supply Crate Core
        box(c.w, c.h, c.d, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
        const bagMat = localMat('#baa27a', { roughness: 0.92 });
        for (let row = 0; row < 3; row++) {
          for (let bx = -c.w / 2 + 0.55; bx <= c.w / 2 - 0.45; bx += 0.95) {
            rbox(0.88, 0.34, 0.52, 0.12, bagMat, c.x + bx, 0.2 + row * 0.34, c.z - c.d / 2 + 0.25);
          }
        }
        box(c.w + 0.1, 0.1, c.d + 0.1, darkMetal, c.x, 0.05, c.z);
      } else if (spec.id === 'orbital_station' || spec.id === 'quantum_grid') {
        // Brushed Titanium Emitter Base + Glowing Hard-Light Forcefield Shield
        rbox(c.w, c.h * 0.48, c.d, 0.08, darkMetal, c.x, c.h * 0.24, c.z, mapGroup, true);
        // Invisible full-height collision box so crouch raycast matches 100%
        const colBox = box(c.w, c.h, c.d, hologramShieldMat, c.x, c.h / 2, c.z, mapGroup, true);
        colBox.castShadow = false;
        box(c.w * 0.92, 0.08, 0.14, accentGlow, c.x, c.h * 0.5, c.z);
        for (const sx of [-1, 1]) {
          rbox(0.22, c.h, 0.32, 0.04, brushedTrim, c.x + sx * (c.w / 2 - 0.14), c.h / 2, c.z);
        }
      } else if (spec.id === 'zenith_temple' || spec.id === 'crimson_citadel') {
        // Ornate Carved Sanctuary Balustrade with Finial Posts
        rbox(c.w, c.h, c.d, 0.08, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
        box(c.w + 0.2, 0.16, c.d + 0.2, brushedTrim, c.x, c.h + 0.02, c.z);
        box(c.w + 0.24, 0.16, c.d + 0.24, darkMetal, c.x, 0.08, c.z);
        for (const sx of [-1, 1]) {
          cyl(0.2, 0.22, 0.36, 10, accentGlow, c.x + sx * (c.w / 2 - 0.25), c.h + 0.24, c.z);
        }
      } else {
        // Heavy Angled Riot / Concrete Jersey Ballistic Barrier with Steel Outriggers
        rbox(c.w, c.h, c.d * 0.78, 0.08, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
        box(c.w + 0.12, 0.22, c.d, darkMetal, c.x, 0.11, c.z, mapGroup, true);
        box(c.w * 0.94, 0.12, c.d * 0.84, brushedTrim, c.x, c.h + 0.02, c.z);
        box(c.w * 0.65, 0.08, c.d * 0.86, secondaryGlow, c.x, c.h * 0.68, c.z);
      }
      return;
    }

    // Full-Height Multi-Part Realistic Structures
    if (spec.id === 'cargo_dock') {
      // Authentic Multi-Color ISO Corrugated Shipping Container with Locking Bars!
      const crateSet = ctx.coverLib.get('crate');
      const cMat = localMat(containerPalette[idx % containerPalette.length], {
        map: crateSet.map,
        normalMap: crateSet.normalMap,
        metalness: 0.38,
        roughness: 0.54,
      });
      box(c.w, c.h, c.d, cMat, c.x, c.h / 2, c.z, mapGroup, true);
      // Top & bottom steel ISO frame rails + corner castings
      box(c.w + 0.08, 0.14, c.d + 0.08, darkMetal, c.x, c.h - 0.07, c.z);
      box(c.w + 0.08, 0.14, c.d + 0.08, darkMetal, c.x, 0.07, c.z);
      // Vertical chrome door locking bars on both ends
      for (const zSide of [-1, 1]) {
        for (const barX of [-0.55, -0.2, 0.2, 0.55]) {
          if (Math.abs(barX) < c.w / 2 - 0.2) {
            cyl(
              0.03,
              0.03,
              c.h * 0.86,
              8,
              brushedTrim,
              c.x + barX,
              c.h / 2,
              c.z + zSide * (c.d / 2 + 0.04),
            );
          }
        }
        box(0.55, 0.32, 0.04, secondaryGlow, c.x, c.h * 0.68, c.z + zSide * (c.d / 2 + 0.03));
      }
    } else if (spec.id === 'neon_shibuya') {
      // Japanese Cyber Street Kiosk / Glowing Vending Machine Bank + Rain Awning!
      rbox(c.w, c.h, c.d, 0.08, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
      box(c.w + 0.24, 0.16, c.d + 0.24, darkMetal, c.x, c.h + 0.04, c.z);
      box(c.w + 0.18, 0.07, c.d + 0.18, idx % 2 === 0 ? accentGlow : secondaryGlow, c.x, c.h - 0.08, c.z);
      // Glowing vending display panels on front/back faces
      for (const zSide of [-1, 1]) {
        box(
          c.w * 0.68,
          c.h * 0.52,
          0.05,
          idx % 2 === 0 ? secondaryGlow : accentGlow,
          c.x,
          c.h * 0.54,
          c.z + zSide * (c.d / 2 + 0.03),
        );
      }
    } else if (spec.id === 'zenith_temple') {
      // Oriental Palace Pavilion Cover with Curved Upturned Pagoda Roof Eaves!
      const vermilion = localMat('#b82828', { roughness: 0.45 });
      const roofDark = localMat('#252a33', { roughness: 0.5 });
      box(c.w, c.h * 0.86, c.d, coverMat, c.x, (c.h * 0.86) / 2, c.z, mapGroup, true);
      // Layered Pagoda Roof within exact height c.h
      box(c.w + 0.36, 0.24, c.d + 0.36, roofDark, c.x, c.h - 0.14, c.z, mapGroup, true);
      box(c.w + 0.44, 0.07, c.d + 0.44, accentGlow, c.x, c.h - 0.28, c.z);
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          cyl(
            0.14,
            0.16,
            c.h * 0.84,
            10,
            vermilion,
            c.x + sx * (c.w / 2 - 0.15),
            (c.h * 0.84) / 2,
            c.z + sz * (c.d / 2 - 0.15),
          );
        }
      }
    } else if (spec.id === 'cryo_glacier') {
      if (idx % 2 === 0) {
        // Insulated Polar Research Shelter Module (White/Slate + Safety Orange Trim)
        const orangeMat = localMat('#e86a24', { roughness: 0.42 });
        rbox(c.w, c.h, c.d, 0.14, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
        box(c.w + 0.08, 0.26, c.d + 0.08, orangeMat, c.x, c.h * 0.76, c.z);
        box(c.w + 0.14, 0.18, c.d + 0.14, darkMetal, c.x, 0.09, c.z);
        // Illuminated porthole window
        for (const zSide of [-1, 1]) {
          cyl(0.32, 0.32, 0.08, 14, accentGlow, c.x, c.h * 0.52, c.z + zSide * (c.d / 2 + 0.02)).rotation.x =
            Math.PI / 2;
        }
      } else {
        // Faceted Glacial Ice & Crystal Formation
        rbox(c.w, c.h * 0.88, c.d, 0.18, coverMat, c.x, (c.h * 0.88) / 2, c.z, mapGroup, true);
        cone(Math.min(c.w, c.d) * 0.38, 0.9, 6, glassMat, c.x - 0.4, c.h + 0.1, c.z);
        cone(Math.min(c.w, c.d) * 0.28, 0.7, 6, accentGlow, c.x + 0.5, c.h, c.z + 0.2);
      }
    } else if (spec.id === 'desert_outpost') {
      // Authentic HESCO Military Gabion Bastion with Galvanized Mesh Cells & Timber Cap
      box(c.w, c.h, c.d, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
      const timberMat = localMat('#694b2c', { roughness: 0.85 });
      box(c.w + 0.14, 0.16, c.d + 0.14, timberMat, c.x, c.h + 0.02, c.z);
      // Vertical steel gabion cell ribs
      for (let gx = -c.w / 2 + 0.9; gx < c.w / 2; gx += 0.95) {
        box(0.08, c.h, c.d + 0.06, brushedTrim, c.x + gx, c.h / 2, c.z);
      }
    } else {
      // Sculpted Sci-Fi / Obsidian / Bio-Stone / Foundry Armored Bunker with Bevels & Louvers
      rbox(c.w, c.h, c.d, 0.12, coverMat, c.x, c.h / 2, c.z, mapGroup, true);
      rbox(c.w + 0.18, 0.16, c.d + 0.18, 0.05, brushedTrim, c.x, c.h + 0.04, c.z);
      box(c.w + 0.16, 0.16, c.d + 0.16, darkMetal, c.x, 0.08, c.z);

      if (spec.id === 'emerald_jungle') {
        // Lush emerald moss cap & glowing bio-crystals on stone ruins
        const mossCap = localMat('#3a7d44', { roughness: 0.88 });
        rbox(c.w * 0.92, 0.18, c.d * 0.92, 0.08, mossCap, c.x, c.h + 0.1, c.z);
      }

      for (const zSide of [-1, 1]) {
        box(
          c.w * 0.58,
          0.09,
          0.05,
          spec.coverStyle === 'holo' ? accentGlow : secondaryGlow,
          c.x,
          c.h * 0.68,
          c.z + zSide * (c.d / 2 + 0.03),
        );
        for (const xSide of [-1, 1]) {
          box(
            0.16,
            c.h * 0.84,
            0.12,
            brushedTrim,
            c.x + xSide * (c.w / 2 - 0.24),
            c.h / 2,
            c.z + zSide * (c.d / 2 + 0.03),
          );
        }
      }
    }
  });

  // =========================================================================
  // 3b. Christmas Event Decor (Seasonal overlay on every map + full village)
  // =========================================================================
  const christmasRed = localMat('#d62828', { roughness: 0.5 });
  const christmasGreen = localMat('#1f7a3a', { roughness: 0.6 });
  const christmasGold = localMat('#f5c451', { metalness: 0.7, roughness: 0.3 });
  const giftMat = localMat('#2e7d52', { roughness: 0.55 });
  const giftRibbonGold = localMat('#f5c451', { metalness: 0.6, roughness: 0.3 });

  // Subtle snow tint overlay tinting the ground a frosty white across all maps.
  if (christmas) {
    const snowTintMat = new THREE.MeshBasicMaterial({
      color: '#eef4fb',
      transparent: true,
      opacity: spec.id === 'noel_village' ? 0.18 : 0.06,
      depthWrite: false,
    });
    mapMaterials.push(snowTintMat);
    const snowTint = addMesh(new THREE.PlaneGeometry(span * 1.2, span * 1.2), snowTintMat, 0, 0.012, 0, mapGroup, false, false);
    snowTint.rotation.x = -Math.PI / 2;
  }

  if (christmas && spec.id !== 'noel_village') {
    // Festive wreaths hanging on perimeter walls + overhead string lights.
    for (const sx of [-1, 1]) {
      for (let z = -spec.halfSize + 4; z <= spec.halfSize - 4; z += 7) {
        addMesh(new THREE.TorusGeometry(0.42, 0.07, 8, 16), christmasGreen, sx * (wallEdge - 0.4), 3.4, z, mapGroup, false, false);
      }
      for (let z = -spec.halfSize + 2; z <= spec.halfSize - 2; z += 3.4) {
        box(0.1, 0.1, 0.1, christmasGold, sx * (wallEdge - 0.6), 7.6, z, mapGroup, false);
      }
    }
    for (const sz of [-1, 1]) {
      for (let x = -spec.halfSize + 4; x <= spec.halfSize - 4; x += 7) {
        addMesh(new THREE.TorusGeometry(0.42, 0.07, 8, 16), christmasGreen, x, 3.4, sz * (wallEdge - 0.4), mapGroup, false, false);
      }
      for (let x = -spec.halfSize + 2; x <= spec.halfSize - 2; x += 3.4) {
        box(0.1, 0.1, 0.1, christmasGold, x, 7.6, sz * (wallEdge - 0.6), mapGroup, false);
      }
    }
  }

  if (spec.id === 'noel_village') {
    // Full Christmas village: toy-shop houses, a giant decorated tree, snowmen & gift boxes.
    const houseMat = localMat('#8a3b3b', { roughness: 0.7 });
    const houseRoofMat = localMat('#5a2a2a', { roughness: 0.65 });
    const houseSpots = [
      [-16, -14], [16, -14], [-16, 13], [16, 13],
      [-20, 0], [20, 0],
    ];
    for (const [hx, hz] of houseSpots) {
      const w = 4.2;
      const d = 4.2;
      const h = 3.0;
      box(w, h, d, houseMat, hx, h / 2, hz, mapGroup, true);
      cone(w * 0.78, 2.0, 4, houseRoofMat, hx, h + 1.0, hz);
      box(0.5, 0.5, 0.1, christmasGold, hx, 1.0, hz + d / 2 + 0.02, mapGroup, false);
      // Lit window
      box(0.7, 0.7, 0.05, accentGlow, hx, 1.7, hz + d / 2 + 0.03, mapGroup, false);
    }
    // Giant decorated Christmas tree at the north end
    const treeTrunk = cyl(0.5, 0.7, 2.4, 8, christmasGreen, 0, 1.2, -spec.halfSize + 4);
    for (let tier = 0; tier < 4; tier++) {
      const r = 2.6 - tier * 0.5;
      const y = 2.6 + tier * 1.7;
      cone(r, 2.2, 9, christmasGreen, 0, y, -spec.halfSize + 4);
      for (let s = 0; s < 6; s++) {
        const a = (s / 6) * Math.PI * 2 + tier;
        addMesh(
          new THREE.SphereGeometry(0.14, 8, 6),
          s % 2 ? christmasGold : accentGlow,
          Math.sin(a) * (r - 0.3),
          y,
          Math.cos(a) * (r - 0.3),
          mapGroup,
          false,
          false,
        );
      }
    }
    addMesh(new THREE.OctahedronGeometry(0.45, 0), christmasGold, 0, 2.6 + 4 * 1.7 + 1.1, -spec.halfSize + 4, mapGroup, false, false);
    // Gift boxes scattered as static decor (visual; gameplay gifts spawn dynamically)
    for (const [gx, gz, s] of [[-5, -5, 0.7], [6, -4, 0.8], [-7, 6, 0.6], [7, 7, 0.75], [0, 12, 0.65]]) {
      rbox(s, s, s, 0.08, giftMat, gx, s / 2, gz, mapGroup, true);
      box(s * 0.18, s, s * 0.18, giftRibbonGold, gx, s / 2, gz, mapGroup, false);
      box(s, s * 0.18, s * 0.18, giftRibbonGold, gx, s / 2, gz, mapGroup, false);
    }
    // Festive wreaths + string lights around the village walls
    for (const sx of [-1, 1]) {
      for (let z = -spec.halfSize + 4; z <= spec.halfSize - 4; z += 5) {
        addMesh(new THREE.TorusGeometry(0.45, 0.08, 8, 16), christmasGreen, sx * (wallEdge - 0.4), 3.0, z, mapGroup, false, false);
      }
    }
  }

  // =========================================================================
  // 4. Spectacular 360° Biome Skylines, Mountains, Cranes, Trees & Landmarks!
  // =========================================================================
  let spinGroup: THREE.Group | null = new THREE.Group();
  spinGroup.position.set(0, 6.6, 0);
  mapGroup.add(spinGroup);

  let secondarySpinGroup: THREE.Group | null = null;

  if (spec.id === 'neon_shibuya') {
    // Skyscrapers with Lit Apartment Windows + Glowing Neon Kanji/Cyber Billboards + Overhead Cables!
    const facadeMat = localMat('#ffffff', {
      map: facadeTex,
      emissiveMap: facadeTex,
      emissive: '#ffd8ff',
      emissiveIntensity: 0.65,
      roughness: 0.4,
    });
    const signConfigs = [
      ['NEOTOKYO', 'SECTOR // 02', '#260838', '#ff5ef7'],
      ['CYBERLAB', 'OPTIC // CORP', '#072436', '#3cf2ff'],
      ['SHIBUYA', 'NIGHT // 2088', '#330a24', '#ff7b47'],
      ['SYNTHAI', 'RAMEN // BAR', '#0a2b2b', '#69f7c6'],
    ];
    const signMats = signConfigs.map(([h, sub, bg, brd]) => {
      const tex = createNeonSignTexture(h, sub, bg, brd);
      mapTextures.push(tex);
      const m = new THREE.MeshBasicMaterial({ map: tex });
      mapMaterials.push(m);
      return m;
    });

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = spec.halfSize + 13 + (i % 3) * 5.5;
      const h = 20 + (i % 5) * 7.5;
      const tx = Math.sin(a) * r;
      const tz = Math.cos(a) * r;
      box(6.8 + (i % 3), h, 6.8, facadeMat, tx, h / 2 - 1, tz);
      // Glowing vertical billboard facing inward toward the arena!
      if (i % 2 === 0) {
        const sign = addMesh(
          new THREE.PlaneGeometry(3.4, 7.6),
          signMats[(i / 2) % signMats.length],
          tx * 0.84,
          9.5 + (i % 3) * 2.5,
          tz * 0.84,
          mapGroup,
          false,
          false,
        );
        sign.lookAt(0, 9.5 + (i % 3) * 2.5, 0);
      }
    }
    // Overhead urban power cables
    for (const z of [-9, 9]) {
      box(span, 0.05, 0.05, darkMetal, 0, 8.9, z);
    }
  } else if (spec.id === 'solar_foundry') {
    // Giant Overhead Bridge Crane + Tipping Molten Crucible Ladle Pouring Liquid Plasma!
    box(span + 6, 1.3, 2.2, darkMetal, 0, 15.2, 0);
    box(span + 6, 0.22, 2.4, accentGlow, 0, 14.45, 0);
    // Crucible Vat & Glowing Molten Pour Stream
    cyl(2.1, 1.65, 3.2, 18, darkMetal, 0, 12.4, 0);
    cyl(1.9, 1.9, 0.35, 18, accentGlow, 0, 13.9, 0);
    // Smokestack Blast Furnaces around perimeter
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = spec.halfSize + 15;
      const h = 18 + (i % 4) * 5;
      cyl(1.8, 2.8, h, 14, i % 2 ? darkMetal : wallMat, Math.sin(a) * r, h / 2, Math.cos(a) * r);
      cyl(1.9, 1.9, 0.6, 14, accentGlow, Math.sin(a) * r, h, Math.cos(a) * r);
    }
  } else if (spec.id === 'cryo_glacier') {
    // Towering 3D Snow-Capped Polar Mountain Range + Cryo Fuel Domes & Weather Radar!
    const rockMountainMat = localMat('#3a4f63', { roughness: 0.86 });
    const snowCapMat = localMat('#eef8ff', { roughness: 0.65 });
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = spec.halfSize + 22 + (i % 3) * 9;
      const h = 22 + (i % 5) * 8;
      const mx = Math.sin(a) * r;
      const mz = Math.cos(a) * r;
      cone(11 + (i % 4) * 2.5, h, 7, rockMountainMat, mx, h / 2 - 2, mz);
      cone((11 + (i % 4) * 2.5) * 0.46, h * 0.44, 7, snowCapMat, mx, h * 0.78 - 2, mz);
    }
    // Exterior Cryo Spherical Storage Tanks
    for (const [tx, tz] of [
      [-36, -18],
      [36, -18],
      [-36, 18],
      [36, 18],
    ]) {
      addMesh(new THREE.SphereGeometry(3.8, 18, 14), brushedTrim, tx, 3.6, tz);
      cyl(3.95, 3.95, 0.25, 18, secondaryGlow, tx, 3.6, tz);
    }
  } else if (spec.id === 'desert_outpost') {
    // 4 Corner Fortified Watchtowers + Sculpted 3D Desert Palm Trees + Red-Rock Canyon Mesas!
    const sandstoneTowerMat = localMat('#8c6d4e', { roughness: 0.85 });
    const mesaMat = localMat('#9c6644', { roughness: 0.9 });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tx = sx * (wallEdge + 1.5);
        const tz = sz * (wallEdge + 1.5);
        box(4.6, 11.5, 4.6, sandstoneTowerMat, tx, 5.75, tz);
        box(5.4, 0.45, 5.4, darkMetal, tx, 11.6, tz);
        // Canopy posts & roof
        for (const px of [-2, 2]) {
          for (const pz of [-2, 2]) {
            cyl(0.12, 0.12, 2.6, 8, darkMetal, tx + px, 12.9, tz + pz);
          }
        }
        cone(4.2, 1.6, 4, sandstoneTowerMat, tx, 14.8, tz).rotation.y = Math.PI / 4;
        box(0.8, 0.45, 0.8, accentGlow, tx, 12.1, tz);
      }
    }
    // Desert Palm Trees around outer oasis perimeter
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.2;
      const r = spec.halfSize + 6.5;
      buildTree(Math.sin(a) * r, Math.cos(a) * r, 'palm', 1.05 + (i % 3) * 0.12);
    }
    // Stepped Desert Canyon Mesas on horizon
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = spec.halfSize + 32 + (i % 3) * 8;
      const h = 14 + (i % 4) * 5;
      cyl(7 + (i % 4) * 2, 12 + (i % 4) * 3, h, 7, mesaMat, Math.sin(a) * r, h / 2 - 1, Math.cos(a) * r);
    }
    // Rotating Parabolic Radar Dish on North Bastion
    secondarySpinGroup = new THREE.Group();
    secondarySpinGroup.position.set(0, 12.2, -wallEdge - 2);
    mapGroup.add(secondarySpinGroup);
    cyl(0.45, 0.7, 3.2, 12, brushedTrim, 0, -1.6, 0, secondarySpinGroup);
    const dish = cyl(2.8, 0.5, 1.1, 18, brushedTrim, 0, 0.6, 0, secondarySpinGroup);
    dish.rotation.x = 0.85;
    box(0.3, 0.3, 1.5, accentGlow, 0, 0.9, 0.7, secondarySpinGroup);
  } else if (spec.id === 'orbital_station') {
    // Realistic 3D Gas Giant Planet + Multi-Band Rings + 2 Moons + Gold Solar Array Wings + Curved Hangar Ribs!
    const planetMat = localMat('#d98a4e', {
      emissive: '#4a210a',
      emissiveIntensity: 0.45,
      roughness: 0.65,
    });
    addMesh(new THREE.SphereGeometry(20, 32, 24), planetMat, -58, 44, -74, mapGroup, false, false);
    const ringBandMat = new THREE.MeshBasicMaterial({
      color: '#a8d4ff',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
    });
    mapMaterials.push(ringBandMat);
    const pRing = addMesh(new THREE.RingGeometry(25, 36, 64), ringBandMat, -58, 44, -74, mapGroup, false, false);
    pRing.rotation.set(1.18, 0.32, -0.38);
    addMesh(new THREE.SphereGeometry(3.2, 16, 14), brushedTrim, -30, 54, -64, mapGroup, false, false);

    // Overhead Curved Spacecraft Hangar Structural Ribs
    for (const z of [-16, -5, 6, 17]) {
      box(span + 4, 0.75, 1.1, brushedTrim, 0, 14.2, z);
      box(span, 0.16, 0.32, accentGlow, 0, 13.75, z);
    }
    // Gold Photovoltaic Solar Wings extending into space
    const goldSolar = localMat('#e0a034', { metalness: 0.85, roughness: 0.22 });
    for (const sx of [-1, 1]) {
      box(26, 0.18, 8.5, goldSolar, sx * (spec.halfSize + 20), 11, -10);
      box(26, 0.18, 8.5, goldSolar, sx * (spec.halfSize + 20), 11, 10);
    }
  } else if (spec.id === 'emerald_jungle') {
    // Towering Geodesic Glass Bio-Dome Cathedral Arches + 14 Lush 3D Tropical Canopy Trees!
    for (let a = 0; a < 4; a++) {
      const archGeo = new THREE.TorusGeometry(spec.halfSize + 3.5, 0.42, 10, 48, Math.PI);
      const arch = addMesh(archGeo, brushedTrim, 0, 4.0, 0, mapGroup, false, false);
      arch.rotation.y = (a * Math.PI) / 4;
    }
    const ringTop = addMesh(new THREE.TorusGeometry(8.5, 0.35, 10, 36), accentGlow, 0, spec.halfSize + 6.5, 0, mapGroup, false, false);
    ringTop.rotation.x = Math.PI / 2;

    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const r = spec.halfSize + 5.2;
      buildTree(Math.sin(a) * r, Math.cos(a) * r, 'jungle', 1.15 + (i % 3) * 0.18);
    }
  } else if (spec.id === 'cargo_dock') {
    // 2 Towering Red-Orange STS Port Container Gantry Cranes + Offshore Cargo Ship + Container Stacks!
    const craneRed = localMat('#d94826', { metalness: 0.45, roughness: 0.48 });
    for (const cz of [-11, 11]) {
      for (const cx of [-wallEdge - 2.5, wallEdge + 2.5]) {
        box(1.4, 19.5, 1.4, craneRed, cx, 9.75, cz - 2.2);
        box(1.4, 19.5, 1.4, craneRed, cx, 9.75, cz + 2.2);
        box(1.2, 0.9, 5.6, craneRed, cx, 14.5, cz);
      }
      // Overhead Horizontal Crane Boom + Spreader Trolley
      box(span + 26, 1.35, 1.8, craneRed, 4, 19.2, cz);
      box(span + 24, 0.2, 0.4, secondaryGlow, 4, 18.4, cz);
      box(4.2, 0.9, 2.6, darkMetal, cz * 0.4, 17.2, cz);
    }
    // Offshore Cargo Vessel Silhouette moored in the harbor
    box(44, 6.5, 11, darkMetal, 0, 2.5, -spec.halfSize - 28);
    box(11, 9.5, 9.5, brushedTrim, 12, 9.5, -spec.halfSize - 28);
    box(9, 1.2, 0.4, accentGlow, 12, 12.8, -spec.halfSize - 23.1);
  } else if (spec.id === 'zenith_temple') {
    // 8 Blooming Pink Sakura Trees + Multi-Tier Pagoda Tower + Billowing Sea of Sunset Clouds!
    const sakuraSpots = [
      [-spec.halfSize + 3.5, -spec.halfSize + 3.5],
      [spec.halfSize - 3.5, -spec.halfSize + 3.5],
      [-spec.halfSize + 3.5, spec.halfSize - 3.5],
      [spec.halfSize - 3.5, spec.halfSize - 3.5],
      [-spec.halfSize - 5, -10],
      [spec.halfSize + 5, -10],
      [-spec.halfSize - 5, 10],
      [spec.halfSize + 5, 10],
    ];
    for (const [sx, sz] of sakuraSpots) {
      buildTree(sx, sz, 'sakura', 1.08);
    }
    // Majestic 5-Tier Oriental Pagoda rising behind North Torii Gate
    const pagodaRed = localMat('#bd2828', { roughness: 0.44 });
    const pagodaRoof = localMat('#232830', { roughness: 0.5 });
    for (let tier = 0; tier < 5; tier++) {
      const w = 11 - tier * 1.6;
      const y = 3.2 + tier * 4.4;
      const pz = -spec.halfSize - 17;
      box(w, 3.4, w, pagodaRed, 0, y, pz);
      box(w + 3.2, 0.55, w + 3.2, pagodaRoof, 0, y + 1.95, pz);
      box(w + 3.4, 0.12, w + 3.4, accentGlow, 0, y + 1.65, pz);
    }
    cyl(0.25, 0.55, 6.5, 10, accentGlow, 0, 27, -spec.halfSize - 17);

    // Billowing 3D Sea of Golden Sunset Clouds around the floating temple peak!
    const cloudPuffMat = localMat('#ffe8cc', {
      emissive: '#f29d52',
      emissiveIntensity: 0.24,
      roughness: 0.95,
    });
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const r = spec.halfSize + 13 + (i % 3) * 6;
      addMesh(
        new THREE.IcosahedronGeometry(5.5 + (i % 4) * 1.8, 1),
        cloudPuffMat,
        Math.sin(a) * r,
        -2.2 + (i % 3) * 0.9,
        Math.cos(a) * r,
        mapGroup,
        false,
        false,
      );
    }
  } else if (spec.id === 'quantum_grid') {
    // Championship Esports Stadium Upper Tiers & 360° Holographic Halo Ring
    for (const tierY of [11.5, 16.5]) {
      const stadiumRing = addMesh(
        new THREE.TorusGeometry(spec.halfSize + 10, 0.55, 10, 64),
        tierY > 14 ? secondaryGlow : accentGlow,
        0,
        tierY,
        0,
        mapGroup,
        false,
        false,
      );
      stadiumRing.rotation.x = Math.PI / 2;
    }
  } else {
    // Sector 07 & Crimson Citadel Detailed Skyline with Lit Windows / Volcanic Spires
    const facadeMat =
      spec.id === 'sector07'
        ? localMat('#ffffff', {
            map: facadeTex,
            emissiveMap: facadeTex,
            emissive: '#9efce0',
            emissiveIntensity: 0.55,
            roughness: 0.45,
          })
        : wallMat;
    for (let i = 0; i < 22; i++) {
      const a = (i / 22) * Math.PI * 2;
      const r = spec.halfSize + 15 + (i % 4) * 5.5;
      const h = 16 + (i % 5) * 6.5;
      const tx = Math.sin(a) * r;
      const tz = Math.cos(a) * r;
      if (spec.id === 'crimson_citadel') {
        cone(4.8 + (i % 3), h * 1.25, 6, darkMetal, tx, h / 2 - 1, tz);
        box(0.35, h * 0.7, 0.35, accentGlow, tx * 0.9, h * 0.5, tz * 0.9);
      } else {
        box(6.2 + (i % 3), h, 6.2, i % 2 ? facadeMat : darkMetal, tx, h / 2 - 1, tz);
        box(0.3, h * 0.6, 0.3, i % 3 === 0 ? secondaryGlow : accentGlow, tx * 0.92, h * 0.6, tz * 0.92);
      }
    }
  }

  // =========================================================================
  // 5. Central Tactical Pad & Elevated Animated 3D Hologram Landmark
  // =========================================================================
  const outerRingGeo = new THREE.RingGeometry(4.55, 4.78, 64);
  const outerRing = addMesh(outerRingGeo, outerRingMat, 0, 0.015, 0, mapGroup, false, false);
  outerRing.rotation.x = -Math.PI / 2;

  const innerRingGeo = new THREE.RingGeometry(2.85, 3.06, 48);
  const innerRing = addMesh(innerRingGeo, outerRingMat, 0, 0.018, 0, mapGroup, false, false);
  innerRing.rotation.x = -Math.PI / 2;

  cyl(1.25, 1.45, 0.08, 32, darkMetal, 0, 0.022, 0);
  cyl(0.74, 0.74, 0.09, 24, accentGlow, 0, 0.028, 0);

  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const mark = box(0.14, 0.02, 0.95, secondaryGlow, Math.sin(a) * 4.0, 0.014, Math.cos(a) * 4.0);
    mark.rotation.y = a;
  }

  if (spec.landmark === 'quantum_cube' || spec.landmark === 'neon_spire') {
    const holoCube = rbox(1.55, 1.55, 1.55, 0.14, accentGlow, 0, 0, 0, spinGroup);
    holoCube.rotation.set(0.6, 0.6, 0);
    const orbit = addMesh(new THREE.TorusGeometry(2.35, 0.07, 12, 42), secondaryGlow, 0, 0, 0, spinGroup, false, false);
    orbit.rotation.x = 1.1;
  } else if (spec.landmark === 'ice_obelisk' || spec.landmark === 'bio_tree') {
    cyl(0.08, 0.9, 2.5, 6, accentGlow, 0, 0.65, 0, spinGroup);
    cyl(0.9, 0.08, 1.5, 6, secondaryGlow, 0, -1.25, 0, spinGroup);
  } else if (spec.landmark === 'warp_core' || spec.landmark === 'zen_pagoda') {
    addMesh(new THREE.TorusGeometry(1.75, 0.09, 12, 48), accentGlow, 0, 0, 0, spinGroup, false, false);
    const t2 = addMesh(new THREE.TorusGeometry(1.2, 0.07, 12, 36), secondaryGlow, 0, 0, 0, spinGroup, false, false);
    t2.rotation.x = Math.PI / 2;
  } else if (spec.landmark === 'noel_tree') {
    // Glowing snowflake ornament above the central Noel pad
    addMesh(new THREE.TorusGeometry(1.5, 0.08, 12, 42), christmasGreen, 0, 0, 0, spinGroup, false, false).rotation.x = Math.PI / 2;
    addMesh(new THREE.OctahedronGeometry(0.5, 0), christmasGold, 0, 0.1, 0, spinGroup, false, false);
    for (let s = 0; s < 6; s++) {
      const a = (s / 6) * Math.PI * 2;
      addMesh(new THREE.OctahedronGeometry(0.12, 0), accentGlow, Math.sin(a) * 1.0, 0, Math.cos(a) * 1.0, spinGroup, false, false);
    }
  } else {
    const hMesh = addMesh(new THREE.TorusGeometry(1.5, 0.08, 12, 42), accentGlow, 0, 0, 0, spinGroup, false, false);
    hMesh.rotation.x = Math.PI / 2;
  }

  // Freeze world matrices on all static map meshes so Three.js skips ~320 matrix updates/frame!
  mapGroup.updateMatrixWorld(true);
  const dynamicRoots = new Set<THREE.Object3D | null>([
    outerRing,
    innerRing,
    spinGroup,
    secondarySpinGroup,
  ]);
  const freezeStatic = (node: THREE.Object3D): void => {
    if (dynamicRoots.has(node)) return;
    if (node !== mapGroup) {
      node.updateMatrix();
      node.matrixAutoUpdate = false;
    }
    for (const child of node.children) {
      freezeStatic(child);
    }
  };
  freezeStatic(mapGroup);
  mapGroup.updateMatrixWorld(true);

  return {
    outerRing,
    innerRing,
    spinGroup,
    secondarySpinGroup,
    liquidMat,
    disposeMapResources() {
      for (const g of ownedGeometries) g.dispose();
      ownedGeometries.clear();
      geoCache.clear();
      for (const m of mapMaterials) m.dispose();
      for (const t of mapTextures) t.dispose();
    },
  };
}
