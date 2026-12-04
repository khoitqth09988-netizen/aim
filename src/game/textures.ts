import * as THREE from 'three';
import type { CoverStyle, FloorPattern } from '../shared/maps.ts';

export type TexturePair = {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
};

function finalizePair(
  colorCanvas: HTMLCanvasElement,
  bumpCanvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number,
): TexturePair {
  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

export function createFloorLibrary(maxAnisotropy = 4): Record<FloorPattern, TexturePair> {
  // 1. Metal Deck
  const mCol = document.createElement('canvas');
  const mBump = document.createElement('canvas');
  mCol.width = mBump.width = 512;
  mCol.height = mBump.height = 512;
  {
    const ctx = mCol.getContext('2d')!;
    const bctx = mBump.getContext('2d')!;
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#d2dcda');
    grad.addColorStop(0.5, '#bbc6c4');
    grad.addColorStop(1, '#ccd6d4');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 1600; i++) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      const a = (i % 5) * 0.011;
      ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`;
      ctx.fillRect(x, y, 14, 2);
    }

    const half = 256;
    for (let gx = 0; gx < 2; gx++) {
      for (let gy = 0; gy < 2; gy++) {
        const ox = gx * half;
        const oy = gy * half;
        ctx.strokeStyle = 'rgba(24, 34, 36, 0.65)';
        ctx.lineWidth = 5;
        ctx.strokeRect(ox + 3, oy + 3, half - 6, half - 6);
        bctx.strokeStyle = '#242424';
        bctx.lineWidth = 6;
        bctx.strokeRect(ox + 3, oy + 3, half - 6, half - 6);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 2;
        ctx.strokeRect(ox + 9, oy + 9, half - 18, half - 18);
        bctx.strokeStyle = '#bdbdbd';
        bctx.lineWidth = 2;
        bctx.strokeRect(ox + 9, oy + 9, half - 18, half - 18);

        ctx.fillStyle = 'rgba(30, 44, 46, 0.18)';
        bctx.fillStyle = '#5c5c5c';
        for (let s = 38; s < half - 38; s += 22) {
          ctx.fillRect(ox + 36, oy + s, half - 72, 3);
          bctx.fillRect(ox + 36, oy + s, half - 72, 3);
        }

        for (const bx of [20, half - 20]) {
          for (const by of [20, half - 20]) {
            ctx.beginPath();
            ctx.arc(ox + bx, oy + by, 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(25, 36, 38, 0.55)';
            ctx.fill();
            bctx.beginPath();
            bctx.arc(ox + bx, oy + by, 4, 0, Math.PI * 2);
            bctx.fillStyle = '#d8d8d8';
            bctx.fill();
          }
        }
      }
    }
  }

  // 2. Monumental Stone / Marble Slabs
  const sCol = document.createElement('canvas');
  const sBump = document.createElement('canvas');
  sCol.width = sBump.width = 512;
  sCol.height = sBump.height = 512;
  {
    const ctx = sCol.getContext('2d')!;
    const bctx = sBump.getContext('2d')!;
    ctx.fillStyle = '#d4d6d8';
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = '#848484';
    bctx.fillRect(0, 0, 512, 512);

    // Subtle stone grain speckles & veins
    for (let i = 0; i < 2400; i++) {
      const x = (i * 97) % 512;
      const y = (i * 193) % 512;
      const sz = 2 + (i % 5);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(20,24,28,0.05)';
      ctx.fillRect(x, y, sz, sz);
      bctx.fillStyle = i % 2 === 0 ? '#8f8f8f' : '#747474';
      bctx.fillRect(x, y, sz, sz);
    }

    // Ashlar offset stone tile grid
    const rowH = 128;
    for (let row = 0; row < 4; row++) {
      const y = row * rowH;
      ctx.fillStyle = 'rgba(18, 22, 26, 0.55)';
      ctx.fillRect(0, y, 512, 4);
      bctx.fillStyle = '#2c2c2c';
      bctx.fillRect(0, y, 512, 5);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.fillRect(0, y + 4, 512, 2);

      const offset = (row % 2) * 128;
      for (const colX of [offset, offset + 256]) {
        const x = colX % 512;
        ctx.fillStyle = 'rgba(18, 22, 26, 0.5)';
        ctx.fillRect(x, y, 4, rowH);
        bctx.fillStyle = '#2c2c2c';
        bctx.fillRect(x, y, 5, rowH);
      }
    }
  }

  // 3. Compacted Sandstone / Tactical Desert Compound
  const dCol = document.createElement('canvas');
  const dBump = document.createElement('canvas');
  dCol.width = dBump.width = 512;
  dCol.height = dBump.height = 512;
  {
    const ctx = dCol.getContext('2d')!;
    const bctx = dBump.getContext('2d')!;
    ctx.fillStyle = '#ddd2c2';
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);

    // Wind-rippled sand & grit
    for (let y = 0; y < 512; y += 6) {
      const wave = Math.sin(y * 0.08) * 0.04 + 0.04;
      ctx.fillStyle = `rgba(90, 65, 40, ${wave.toFixed(3)})`;
      ctx.fillRect(0, y, 512, 3);
      bctx.fillStyle = y % 12 === 0 ? '#929292' : '#6e6e6e';
      bctx.fillRect(0, y, 512, 3);
    }
    for (let i = 0; i < 2600; i++) {
      const x = (i * 61) % 512;
      const y = (i * 151) % 512;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,248,230,0.08)' : 'rgba(65,45,25,0.07)';
      ctx.fillRect(x, y, 3, 3);
    }
    // Tactical tarmac expansion seams
    ctx.strokeStyle = 'rgba(55, 40, 26, 0.35)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 508);
    bctx.strokeStyle = '#404040';
    bctx.lineWidth = 4;
    bctx.strokeRect(2, 2, 508, 508);
  }

  // 4. Precision Esports Quantum Holo-Grid
  const gCol = document.createElement('canvas');
  const gBump = document.createElement('canvas');
  gCol.width = gBump.width = 512;
  gCol.height = gBump.height = 512;
  {
    const ctx = gCol.getContext('2d')!;
    const bctx = gBump.getContext('2d')!;
    ctx.fillStyle = '#b8c4e0';
    ctx.fillRect(0, 0, 512, 512);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 2;
    for (let p = 0; p <= 512; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 508);
    bctx.strokeStyle = '#b5b5b5';
    bctx.lineWidth = 4;
    bctx.strokeRect(2, 2, 508, 508);
  }

  return {
    metal: finalizePair(mCol, mBump, 14, 14, maxAnisotropy),
    stone: finalizePair(sCol, sBump, 12, 12, maxAnisotropy),
    sand: finalizePair(dCol, dBump, 10, 10, maxAnisotropy),
    grid: finalizePair(gCol, gBump, 15, 15, maxAnisotropy),
  };
}

export function createWallTextureSet(maxAnisotropy = 4): TexturePair {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bctx = bump.getContext('2d')!;

  ctx.fillStyle = '#c8d2d0';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 128) {
    ctx.fillStyle = 'rgba(18, 28, 30, 0.55)';
    ctx.fillRect(0, y, size, 6);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(0, y + 6, size, 3);

    bctx.fillStyle = '#252525';
    bctx.fillRect(0, y, size, 6);
    bctx.fillStyle = '#bcbcbc';
    bctx.fillRect(0, y + 6, size, 3);
  }

  for (let x = 0; x < size; x += 256) {
    ctx.fillStyle = 'rgba(18, 28, 30, 0.45)';
    ctx.fillRect(x, 0, 5, size);
    bctx.fillStyle = '#303030';
    bctx.fillRect(x, 0, 5, size);
  }

  ctx.save();
  ctx.beginPath();
  ctx.rect(0, size - 54, size, 32);
  ctx.clip();
  ctx.fillStyle = 'rgba(26, 32, 34, 0.45)';
  ctx.fillRect(0, size - 54, size, 32);
  ctx.fillStyle = 'rgba(240, 200, 115, 0.44)';
  for (let i = -size; i < size * 2; i += 36) {
    ctx.beginPath();
    ctx.moveTo(i, size - 54);
    ctx.lineTo(i + 18, size - 54);
    ctx.lineTo(i - 6, size - 22);
    ctx.lineTo(i - 24, size - 22);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  return finalizePair(canvas, bump, 8, 2, maxAnisotropy);
}

export function createCoverLibrary(maxAnisotropy = 4): Record<CoverStyle, THREE.CanvasTexture> {
  const makeTex = (draw: (ctx: CanvasRenderingContext2D, s: number) => void) => {
    const s = 256;
    const canvas = document.createElement('canvas');
    canvas.width = s;
    canvas.height = s;
    const ctx = canvas.getContext('2d')!;
    draw(ctx, s);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = maxAnisotropy;
    return tex;
  };

  // Bunker carbon weave
  const bunker = makeTex((ctx, s) => {
    ctx.fillStyle = '#cad4d2';
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = 'rgba(18, 28, 30, 0.15)';
    for (let y = 0; y < s; y += 8) {
      for (let x = y % 16 === 0 ? 0 : 4; x < s; x += 8) {
        ctx.fillRect(x, y, 4, 4);
      }
    }
    ctx.strokeStyle = 'rgba(15, 22, 24, 0.65)';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, s - 8, s - 8);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, s - 24, s - 24);
  });

  // Corrugated steel shipping container
  const crate = makeTex((ctx, s) => {
    ctx.fillStyle = '#cdd6de';
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 16) {
      ctx.fillStyle = 'rgba(15, 24, 34, 0.26)';
      ctx.fillRect(x, 14, 7, s - 28);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(x + 7, 14, 4, s - 28);
    }
    ctx.strokeStyle = 'rgba(16, 24, 32, 0.72)';
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, s - 10, s - 10);
  });

  // Faceted glacier / bio crystal
  const crystal = makeTex((ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, '#e4f7ff');
    g.addColorStop(0.5, '#b8dce8');
    g.addColorStop(1, '#d5f2ff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 60);
    ctx.lineTo(120, 0);
    ctx.lineTo(s, 140);
    ctx.lineTo(140, s);
    ctx.closePath();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(20, 48, 64, 0.4)';
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, s - 6, s - 6);
  });

  // Carved marble / obsidian monument
  const marble = makeTex((ctx, s) => {
    ctx.fillStyle = '#d8d5d0';
    ctx.fillRect(0, 0, s, s);
    for (let x = 24; x < s - 20; x += 24) {
      ctx.fillStyle = 'rgba(25, 20, 18, 0.2)';
      ctx.fillRect(x, 24, 6, s - 48);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.fillRect(x + 6, 24, 3, s - 48);
    }
    ctx.strokeStyle = 'rgba(24, 20, 18, 0.62)';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, s - 8, s - 8);
    ctx.strokeStyle = 'rgba(255, 232, 175, 0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, s - 28, s - 28);
  });

  // Quantum / Orbital Holo-Composite
  const holo = makeTex((ctx, s) => {
    ctx.fillStyle = '#c5d2eb';
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.lineWidth = 2;
    for (let p = 32; p < s; p += 32) {
      ctx.beginPath();
      ctx.moveTo(p, 12);
      ctx.lineTo(p, s - 12);
      ctx.moveTo(12, p);
      ctx.lineTo(s - 12, p);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(18, 28, 52, 0.7)';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, s - 8, s - 8);
  });

  return { bunker, crate, crystal, marble, holo };
}

export function createSkyDomeMaterial(
  topHex: string,
  horizonHex: string,
  accentHex: string,
): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(topHex) },
      uHorizon: { value: new THREE.Color(horizonHex) },
      uAccent: { value: new THREE.Color(accentHex) },
      uSunDir: { value: new THREE.Vector3(-0.4, 0.65, 0.35).normalize() },
      uSunColor: { value: new THREE.Color('#fff5e0') },
      uStarIntensity: { value: 0.85 },
      uAuroraIntensity: { value: 0.35 },
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vWorldPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uHorizon;
      uniform vec3 uAccent;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uStarIntensity;
      uniform float uAuroraIntensity;
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.22 + 0.12, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.66));

        // Atmospheric horizon rim glow
        float rim = exp(-abs(dir.y) * 8.5);
        col += uAccent * rim * 0.16;

        // Solar / Lunar Celestial Disc + Mie Scattering Corona
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        col += uSunColor * pow(sunDot, 16.0) * 0.26;
        col += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 0.95;

        // Shimmering Aurora / Nebula Energy Ribbon
        if (uAuroraIntensity > 0.02 && dir.y > 0.08) {
          float wave = sin(dir.x * 6.5 + uTime * 0.35 + sin(dir.z * 5.0 - uTime * 0.22) * 1.8);
          float band = smoothstep(0.35, 0.98, wave) * smoothstep(0.08, 0.42, dir.y) * smoothstep(0.88, 0.35, dir.y);
          col += uAccent * band * uAuroraIntensity * 0.24;
        }

        // Crisp upper-sky starlight field
        if (uStarIntensity > 0.05 && dir.y > 0.12) {
          vec2 uv = floor(dir.xz / (dir.y + 0.35) * 205.0);
          float s = hash(uv);
          if (s > 0.9962) {
            float twinkle = 0.72 + 0.28 * sin(uTime * 2.4 + s * 400.0);
            col += vec3(0.88) * uStarIntensity * twinkle * smoothstep(0.12, 0.52, dir.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
