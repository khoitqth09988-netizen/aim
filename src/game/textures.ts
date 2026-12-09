import * as THREE from 'three';
import type { CoverStyle, FloorPattern, LiquidKind } from '../shared/maps.ts';

export type PbrSurfaceSet = {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
};

export type CoverSurfaceSet = {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
};

export type LazyFloorLibrary = {
  get: (pattern: FloorPattern) => PbrSurfaceSet;
  dispose: () => void;
};

export type LazyCoverLibrary = {
  get: (style: CoverStyle) => CoverSurfaceSet;
  dispose: () => void;
};

/**
 * Converts a grayscale height canvas (white = high, black = low) into a true
 * tangent-space RGB normal map so PBR sunlight & IBL reflections catch real 3D bevels.
 */
function heightToNormalTexture(
  heightCanvas: HTMLCanvasElement,
  strength: number,
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number,
): THREE.CanvasTexture {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d')!.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const octx = outCanvas.getContext('2d')!;
  const outImg = octx.createImageData(w, h);
  const dst = outImg.data;
  const maskX = w - 1;
  const maskY = h - 1;
  const inv255 = 1 / 255;

  for (let y = 0; y < h; y++) {
    const rowOff = y * w;
    const rowUp = ((y - 1) & maskY) * w;
    const rowDn = ((y + 1) & maskY) * w;
    for (let x = 0; x < w; x++) {
      const xL = (x - 1) & maskX;
      const xR = (x + 1) & maskX;
      const hL = src[(rowOff + xL) << 2] * inv255;
      const hR = src[(rowOff + xR) << 2] * inv255;
      const hU = src[(rowUp + x) << 2] * inv255;
      const hD = src[(rowDn + x) << 2] * inv255;

      const nx = (hL - hR) * strength;
      const ny = (hU - hD) * strength;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + 1);

      const idx = (rowOff + x) << 2;
      dst[idx] = (nx * invLen * 0.5 + 0.5) * 255;
      dst[idx + 1] = (ny * invLen * 0.5 + 0.5) * 255;
      dst[idx + 2] = (invLen * 0.5 + 0.5) * 255;
      dst[idx + 3] = 255;
    }
  }
  octx.putImageData(outImg, 0, 0);

  const tex = new THREE.CanvasTexture(outCanvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function finalizePbrSet(
  colCanvas: HTMLCanvasElement,
  hgtCanvas: HTMLCanvasElement,
  rghCanvas: HTMLCanvasElement,
  normalStrength: number,
  repeatX: number,
  repeatY: number,
  maxAnisotropy: number,
): PbrSurfaceSet {
  const map = new THREE.CanvasTexture(colCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(rghCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = maxAnisotropy;

  const normalMap = heightToNormalTexture(
    hgtCanvas,
    normalStrength,
    repeatX,
    repeatY,
    maxAnisotropy,
  );

  return { map, normalMap, roughnessMap };
}

function makeTriplet(size = 256) {
  const col = document.createElement('canvas');
  const hgt = document.createElement('canvas');
  const rgh = document.createElement('canvas');
  col.width = hgt.width = rgh.width = size;
  col.height = hgt.height = rgh.height = size;
  return {
    col,
    hgt,
    rgh,
    c: col.getContext('2d')!,
    h: hgt.getContext('2d')!,
    r: rgh.getContext('2d')!,
    s: size,
  };
}

export function createFloorLibrary(maxAnisotropy = 4): LazyFloorLibrary {
  const cache = new Map<FloorPattern, PbrSurfaceSet>();

  // 1. Industrial Diamond-Tread Steel Deck
  const steel = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#c4cecc';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#808080';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#787878';
    r.fillRect(0, 0, s, s);

    // Subtle oil/wear blotches
    for (let i = 0; i < 90; i++) {
      const x = (i * 53) % s;
      const y = (i * 97) % s;
      const rad = 10 + (i % 18);
      c.fillStyle = i % 2 ? 'rgba(20,28,30,0.06)' : 'rgba(255,255,255,0.05)';
      c.beginPath();
      c.arc(x, y, rad, 0, Math.PI * 2);
      c.fill();
      r.fillStyle = i % 2 ? '#505050' : '#969696';
      r.beginPath();
      r.arc(x, y, rad, 0, Math.PI * 2);
      r.fill();
    }

    // Modular 2x2 bolted deck plates with raised diamond tread lugs
    const half = s / 2;
    for (let gx = 0; gx < 2; gx++) {
      for (let gy = 0; gy < 2; gy++) {
        const ox = gx * half;
        const oy = gy * half;
        c.strokeStyle = 'rgba(22, 30, 32, 0.72)';
        c.lineWidth = 4;
        c.strokeRect(ox + 2, oy + 2, half - 4, half - 4);
        h.strokeStyle = '#181818';
        h.lineWidth = 5;
        h.strokeRect(ox + 2, oy + 2, half - 4, half - 4);
        r.strokeStyle = '#dcdcdc';
        r.lineWidth = 5;
        r.strokeRect(ox + 2, oy + 2, half - 4, half - 4);

        // Raised diamond tread pattern
        for (let ty = 18; ty < half - 16; ty += 14) {
          for (let tx = 18; tx < half - 16; tx += 14) {
            const shift = (ty / 14) % 2 === 0 ? 0 : 7;
            c.fillStyle = 'rgba(255,255,255,0.14)';
            c.fillRect(ox + tx + shift, oy + ty, 5, 2);
            h.fillStyle = '#c8c8c8';
            h.fillRect(ox + tx + shift, oy + ty, 5, 2);
            r.fillStyle = '#484848';
            r.fillRect(ox + tx + shift, oy + ty, 5, 2);
          }
        }

        // Corner bolts
        for (const bx of [11, half - 11]) {
          for (const by of [11, half - 11]) {
            c.fillStyle = 'rgba(25,35,38,0.65)';
            c.beginPath();
            c.arc(ox + bx, oy + by, 2.5, 0, Math.PI * 2);
            c.fill();
            h.fillStyle = '#ececec';
            h.beginPath();
            h.arc(ox + bx, oy + by, 2.5, 0, Math.PI * 2);
            h.fill();
          }
        }
      }
    }
    return finalizePbrSet(col, hgt, rgh, 2.6, 14, 14, maxAnisotropy);
  };

  // 2. Rain-Slicked Urban Wet Asphalt (Mirror puddles + rough aggregate!)
  const asphalt = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#70727d';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#828282';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#d4d4d4';
    r.fillRect(0, 0, s, s);

    // Fine stone aggregate grain
    for (let i = 0; i < 3600; i++) {
      const x = (i * 73) % s;
      const y = (i * 139) % s;
      c.fillStyle = i % 2 ? 'rgba(255,255,255,0.09)' : 'rgba(15,16,22,0.14)';
      c.fillRect(x, y, 2, 2);
      h.fillStyle = i % 3 === 0 ? '#a8a8a8' : '#606060';
      h.fillRect(x, y, 2, 2);
    }

    // Glossy rain puddles (smooth flat height + very dark/low roughness = mirror reflection!)
    const puddles = [
      [68, 74, 44, 30],
      [182, 168, 52, 36],
      [195, 58, 28, 22],
      [56, 198, 34, 24],
    ];
    for (const [px, py, rx, ry] of puddles) {
      const g = r.createRadialGradient(px, py, 4, px, py, rx);
      g.addColorStop(0, '#121212');
      g.addColorStop(0.72, '#202020');
      g.addColorStop(1, 'rgba(212,212,212,0)');
      r.fillStyle = g;
      r.save();
      r.translate(px, py);
      r.scale(1, ry / rx);
      r.beginPath();
      r.arc(0, 0, rx, 0, Math.PI * 2);
      r.fill();
      r.restore();

      c.save();
      c.translate(px, py);
      c.scale(1, ry / rx);
      c.fillStyle = 'rgba(22, 26, 38, 0.28)';
      c.beginPath();
      c.arc(0, 0, rx * 0.9, 0, Math.PI * 2);
      c.fill();
      c.restore();

      h.save();
      h.translate(px, py);
      h.scale(1, ry / rx);
      h.fillStyle = '#808080';
      h.beginPath();
      h.arc(0, 0, rx * 0.88, 0, Math.PI * 2);
      h.fill();
      h.restore();
    }

    return finalizePbrSet(col, hgt, rgh, 2.2, 11, 11, maxAnisotropy);
  };

  // 3. Fractured Polar Glacier Ice & Wind-Packed Snow
  const glacier = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    const grad = c.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#dceff7');
    grad.addColorStop(0.5, '#b8d9eb');
    grad.addColorStop(1, '#e4f4fa');
    c.fillStyle = grad;
    c.fillRect(0, 0, s, s);

    h.fillStyle = '#909090';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#2e2e2e'; // Glossy ice base
    r.fillRect(0, 0, s, s);

    // Deep sub-surface cyan ice fissures
    c.strokeStyle = 'rgba(38, 92, 128, 0.48)';
    h.strokeStyle = '#282828';
    for (let i = 0; i < 14; i++) {
      let x = (i * 41) % s;
      let y = (i * 83) % s;
      c.lineWidth = 1.8;
      h.lineWidth = 3;
      c.beginPath();
      h.beginPath();
      c.moveTo(x, y);
      h.moveTo(x, y);
      for (let seg = 0; seg < 4; seg++) {
        x += ((i + seg) % 2 ? 26 : -22);
        y += 28;
        c.lineTo(x, y);
        h.lineTo(x, y);
      }
      c.stroke();
      h.stroke();
    }

    // Wind-blown matte white snow patches
    for (let i = 0; i < 24; i++) {
      const sx = (i * 67) % s;
      const sy = (i * 109) % s;
      const rad = 18 + (i % 24);
      const cg = c.createRadialGradient(sx, sy, 2, sx, sy, rad);
      cg.addColorStop(0, 'rgba(255,255,255,0.68)');
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = cg;
      c.beginPath();
      c.arc(sx, sy, rad, 0, Math.PI * 2);
      c.fill();

      r.fillStyle = 'rgba(235,235,235,0.75)';
      r.beginPath();
      r.arc(sx, sy, rad * 0.8, 0, Math.PI * 2);
      r.fill();

      h.fillStyle = 'rgba(215,215,215,0.45)';
      h.beginPath();
      h.arc(sx, sy, rad * 0.75, 0, Math.PI * 2);
      h.fill();
    }

    return finalizePbrSet(col, hgt, rgh, 2.8, 10, 10, maxAnisotropy);
  };

  // 4. Sun-Baked Desert Sandstone & Wind-Rippled Sand
  const desert = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#dfd0ba';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#888888';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#dcdcdc';
    r.fillRect(0, 0, s, s);

    // Wind-blown sand ripples
    for (let y = 0; y < s; y += 4) {
      const wave = Math.sin(y * 0.14) * 0.5 + 0.5;
      c.fillStyle = `rgba(128, 92, 54, ${(0.04 + wave * 0.08).toFixed(3)})`;
      c.fillRect(0, y, s, 2);
      h.fillStyle = `rgb(${Math.round(112 + wave * 42)}, ${Math.round(112 + wave * 42)}, ${Math.round(112 + wave * 42)})`;
      h.fillRect(0, y, s, 2);
    }

    // Sandstone courtyard slab joints & pebbles
    c.strokeStyle = 'rgba(95, 68, 42, 0.42)';
    c.lineWidth = 3;
    h.strokeStyle = '#383838';
    h.lineWidth = 4;
    for (let row = 0; row < 4; row++) {
      const y = row * 64;
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(s, y);
      c.stroke();
      h.beginPath();
      h.moveTo(0, y);
      h.lineTo(s, y);
      h.stroke();
      const ox = (row % 2) * 64;
      for (const x of [ox, ox + 128]) {
        c.beginPath();
        c.moveTo(x, y);
        c.lineTo(x, y + 64);
        c.stroke();
        h.beginPath();
        h.moveTo(x, y);
        h.lineTo(x, y + 64);
        h.stroke();
      }
    }
    for (let i = 0; i < 600; i++) {
      const px = (i * 89) % s;
      const py = (i * 149) % s;
      c.fillStyle = i % 2 ? 'rgba(85,60,35,0.22)' : 'rgba(255,248,232,0.24)';
      c.fillRect(px, py, 2, 2);
      h.fillStyle = '#c4c4c4';
      h.fillRect(px, py, 2, 2);
    }

    return finalizePbrSet(col, hgt, rgh, 2.5, 11, 11, maxAnisotropy);
  };

  // 5. Spacecraft White-Titanium Hull Deck
  const titanium = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#d6dfeb';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#929292';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#525252';
    r.fillRect(0, 0, s, s);

    // Precision interlocking aerospace hull panels
    for (const [x, y, w, d] of [
      [4, 4, 120, 120],
      [132, 4, 120, 120],
      [4, 132, 120, 120],
      [132, 132, 120, 120],
    ]) {
      c.fillStyle = (x + y) % 256 === 8 ? '#dce5f2' : '#cad4e3';
      c.fillRect(x, y, w, d);
      c.strokeStyle = 'rgba(25, 36, 54, 0.65)';
      c.lineWidth = 3;
      c.strokeRect(x, y, w, d);
      h.strokeStyle = '#202020';
      h.lineWidth = 4;
      h.strokeRect(x, y, w, d);
      r.fillStyle = (x + y) % 256 === 8 ? '#464646' : '#646464';
      r.fillRect(x + 6, y + 6, w - 12, d - 12);
    }

    return finalizePbrSet(col, hgt, rgh, 2.4, 12, 12, maxAnisotropy);
  };

  // 6. Chiseled Volcanic Obsidian & Basalt Flagstones
  const obsidian = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#8b8085';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#929292';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#404040';
    r.fillRect(0, 0, s, s);

    // Stone blocks with glowing warm magma seams
    const step = 64;
    for (let row = 0; row < 4; row++) {
      const y = row * step;
      const off = (row % 2) * 32;
      for (let colIdx = -1; colIdx < 5; colIdx++) {
        const x = colIdx * step + off;
        c.strokeStyle = 'rgba(18, 10, 14, 0.85)';
        c.lineWidth = 4;
        c.strokeRect(x + 2, y + 2, step - 4, step - 4);
        c.strokeStyle = 'rgba(255, 75, 95, 0.28)';
        c.lineWidth = 1.2;
        c.strokeRect(x + 1, y + 1, step - 2, step - 2);

        h.strokeStyle = '#181818';
        h.lineWidth = 5;
        h.strokeRect(x + 2, y + 2, step - 4, step - 4);

        r.strokeStyle = '#d8d8d8';
        r.lineWidth = 5;
        r.strokeRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
    return finalizePbrSet(col, hgt, rgh, 3.0, 12, 12, maxAnisotropy);
  };

  // 7. Ancient Temple Stone Overgrown with Lush Emerald Moss
  const mossy = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#b7beb5';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#909090';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#8a8a8a';
    r.fillRect(0, 0, s, s);

    // Carved stone pavers with rich emerald moss in joints
    const step = 64;
    for (let row = 0; row < 4; row++) {
      const y = row * step;
      const off = (row % 2) * 32;
      for (let colIdx = -1; colIdx < 5; colIdx++) {
        const x = colIdx * step + off;
        c.strokeStyle = '#2d5c34';
        c.lineWidth = 6;
        c.strokeRect(x + 2, y + 2, step - 4, step - 4);
        h.strokeStyle = '#323232';
        h.lineWidth = 6;
        h.strokeRect(x + 2, y + 2, step - 4, step - 4);
        r.strokeStyle = '#e8e8e8';
        r.lineWidth = 7;
        r.strokeRect(x + 2, y + 2, step - 4, step - 4);
      }
    }

    // Organic moss tufts & damp stone sheen
    for (let i = 0; i < 45; i++) {
      const mx = (i * 59) % s;
      const my = (i * 107) % s;
      const rad = 6 + (i % 12);
      c.fillStyle = i % 3 === 0 ? 'rgba(58, 122, 62, 0.42)' : 'rgba(84, 148, 74, 0.28)';
      c.beginPath();
      c.arc(mx, my, rad, 0, Math.PI * 2);
      c.fill();
      r.fillStyle = '#e4e4e4';
      r.beginPath();
      r.arc(mx, my, rad, 0, Math.PI * 2);
      r.fill();
    }

    return finalizePbrSet(col, hgt, rgh, 2.7, 12, 12, maxAnisotropy);
  };

  // 8. Royal Ivory Carrara Marble with Gold Inlay & Veins
  const marble = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#ede8df';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#989898';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#2c2c2c'; // Mirror-polished royal marble!
    r.fillRect(0, 0, s, s);

    // Flowing organic marble veins
    for (let v = 0; v < 12; v++) {
      c.strokeStyle = v % 3 === 0 ? 'rgba(212, 172, 92, 0.28)' : 'rgba(130, 122, 114, 0.22)';
      c.lineWidth = v % 3 === 0 ? 1.6 : 2.2;
      c.beginPath();
      let y = (v * 31) % s;
      c.moveTo(0, y);
      for (let x = 16; x <= s; x += 16) {
        y += Math.sin(x * 0.05 + v) * 8;
        c.lineTo(x, y);
      }
      c.stroke();
    }

    // Large palace tiles with inlaid gold borders
    const half = s / 2;
    for (let gx = 0; gx < 2; gx++) {
      for (let gy = 0; gy < 2; gy++) {
        const ox = gx * half;
        const oy = gy * half;
        c.strokeStyle = 'rgba(85, 72, 58, 0.45)';
        c.lineWidth = 3;
        c.strokeRect(ox + 2, oy + 2, half - 4, half - 4);
        c.strokeStyle = 'rgba(232, 188, 92, 0.55)';
        c.lineWidth = 1.5;
        c.strokeRect(ox + 7, oy + 7, half - 14, half - 14);

        h.strokeStyle = '#383838';
        h.lineWidth = 3;
        h.strokeRect(ox + 2, oy + 2, half - 4, half - 4);
      }
    }

    return finalizePbrSet(col, hgt, rgh, 1.8, 10, 10, maxAnisotropy);
  };

  // 9. Quantum Carbon-Ceramic Esports Deck
  const quantum = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    c.fillStyle = '#aab6db';
    c.fillRect(0, 0, s, s);
    h.fillStyle = '#888888';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#3a3a3a';
    r.fillRect(0, 0, s, s);

    // Carbon micro-weave
    c.fillStyle = 'rgba(16, 22, 48, 0.14)';
    for (let y = 0; y < s; y += 8) {
      for (let x = y % 16 === 0 ? 0 : 4; x < s; x += 8) {
        c.fillRect(x, y, 4, 4);
        r.fillStyle = '#686868';
        r.fillRect(x, y, 4, 4);
      }
    }

    c.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    c.lineWidth = 3;
    c.strokeRect(2, 2, s - 4, s - 4);
    h.strokeStyle = '#c8c8c8';
    h.lineWidth = 3;
    h.strokeRect(2, 2, s - 4, s - 4);

    return finalizePbrSet(col, hgt, rgh, 1.9, 15, 15, maxAnisotropy);
  };

  // 10. Snow-Covered Village Cobblestone (Christmas event)
  const snow = () => {
    const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
    const grad = c.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#eef4fb');
    grad.addColorStop(0.5, '#dfe9f3');
    grad.addColorStop(1, '#e8f1f8');
    c.fillStyle = grad;
    c.fillRect(0, 0, s, s);

    h.fillStyle = '#9a9a9a';
    h.fillRect(0, 0, s, s);
    r.fillStyle = '#3a3a3a';
    r.fillRect(0, 0, s, s);

    // Cobblestone village block pattern under the snow
    const half = s / 4;
    for (let gx = 0; gx < 4; gx++) {
      for (let gy = 0; gy < 4; gy++) {
        const ox = gx * half;
        const oy = gy * half;
        c.strokeStyle = 'rgba(120, 132, 150, 0.5)';
        c.lineWidth = 2.4;
        c.strokeRect(ox + 3, oy + 3, half - 6, half - 6);
        h.strokeStyle = 'rgba(70, 76, 86, 0.7)';
        h.lineWidth = 2.4;
        h.strokeRect(ox + 3, oy + 3, half - 6, half - 6);
      }
    }

    // Flurry of powdery snow drifts layered on top
    for (let i = 0; i < 30; i++) {
      const sx = (i * 71) % s;
      const sy = (i * 113) % s;
      const rad = 14 + (i % 30);
      const cg = c.createRadialGradient(sx, sy, 2, sx, sy, rad);
      cg.addColorStop(0, 'rgba(255,255,255,0.8)');
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = cg;
      c.beginPath();
      c.arc(sx, sy, rad, 0, Math.PI * 2);
      c.fill();

      r.fillStyle = 'rgba(240,245,250,0.7)';
      r.beginPath();
      r.arc(sx, sy, rad * 0.8, 0, Math.PI * 2);
      r.fill();

      h.fillStyle = 'rgba(220,228,236,0.4)';
      h.beginPath();
      h.arc(sx, sy, rad * 0.7, 0, Math.PI * 2);
      h.fill();
    }

    return finalizePbrSet(col, hgt, rgh, 2.4, 10, 10, maxAnisotropy);
  };

  const factories: Record<FloorPattern, () => PbrSurfaceSet> = {
    industrial_steel: steel,
    wet_asphalt: asphalt,
    glacial_ice: glacier,
    desert_sandstone: desert,
    hull_titanium: titanium,
    volcanic_obsidian: obsidian,
    mossy_stone: mossy,
    royal_marble: marble,
    quantum_carbon: quantum,
    snow_village: snow,
  };

  return {
    get(pattern: FloorPattern): PbrSurfaceSet {
      const existing = cache.get(pattern);
      if (existing) return existing;
      const created = (factories[pattern] ?? factories.industrial_steel)();
      cache.set(pattern, created);
      return created;
    },
    dispose(): void {
      for (const s of cache.values()) {
        s.map.dispose();
        s.normalMap.dispose();
        s.roughnessMap.dispose();
      }
      cache.clear();
    },
  };
}

export function createWallTextureSet(maxAnisotropy = 4): PbrSurfaceSet {
  const { col, hgt, rgh, c, h, r, s } = makeTriplet(256);
  // Subtle vertical ambient-occlusion grime gradient near wall base
  const grad = c.createLinearGradient(0, 0, 0, s);
  grad.addColorStop(0, '#d2dbd9');
  grad.addColorStop(0.75, '#c2ccca');
  grad.addColorStop(1, '#8c9694');
  c.fillStyle = grad;
  c.fillRect(0, 0, s, s);

  h.fillStyle = '#888888';
  h.fillRect(0, 0, s, s);
  r.fillStyle = '#929292';
  r.fillRect(0, 0, s, s);

  for (let y = 0; y < s; y += 64) {
    c.fillStyle = 'rgba(18, 26, 28, 0.58)';
    c.fillRect(0, y, s, 4);
    c.fillStyle = 'rgba(255, 255, 255, 0.22)';
    c.fillRect(0, y + 4, s, 2);

    h.fillStyle = '#202020';
    h.fillRect(0, y, s, 4);
    h.fillStyle = '#d0d0d0';
    h.fillRect(0, y + 4, s, 2);
  }

  for (let x = 0; x < s; x += 128) {
    c.fillStyle = 'rgba(18, 26, 28, 0.48)';
    c.fillRect(x, 0, 3, s);
    h.fillStyle = '#282828';
    h.fillRect(x, 0, 3, s);
    // Architectural form-tie bolt holes
    for (let y = 32; y < s; y += 64) {
      c.fillStyle = 'rgba(20,28,30,0.6)';
      c.beginPath();
      c.arc(x + 16, y, 2.5, 0, Math.PI * 2);
      c.arc(x + 112, y, 2.5, 0, Math.PI * 2);
      c.fill();
      h.fillStyle = '#242424';
      h.beginPath();
      h.arc(x + 16, y, 2.5, 0, Math.PI * 2);
      h.arc(x + 112, y, 2.5, 0, Math.PI * 2);
      h.fill();
    }
  }

  return finalizePbrSet(col, hgt, rgh, 2.6, 8, 2, maxAnisotropy);
}

export function createCoverLibrary(maxAnisotropy = 4): LazyCoverLibrary {
  const cache = new Map<CoverStyle, CoverSurfaceSet>();
  const build = (
    draw: (c: CanvasRenderingContext2D, h: CanvasRenderingContext2D, s: number) => void,
    strength = 2.6,
  ): (() => CoverSurfaceSet) => () => {
    const s = 256;
    const col = document.createElement('canvas');
    const hgt = document.createElement('canvas');
    col.width = hgt.width = s;
    col.height = hgt.height = s;
    const c = col.getContext('2d')!;
    const h = hgt.getContext('2d')!;
    h.fillStyle = '#808080';
    h.fillRect(0, 0, s, s);
    draw(c, h, s);

    const map = new THREE.CanvasTexture(col);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = maxAnisotropy;
    const normalMap = heightToNormalTexture(hgt, strength, 1, 1, maxAnisotropy);
    return { map, normalMap };
  };

  const bunker = build((c, h, s) => {
    c.fillStyle = '#ccd6d4';
    c.fillRect(0, 0, s, s);
    c.fillStyle = 'rgba(18, 28, 30, 0.16)';
    for (let y = 0; y < s; y += 8) {
      for (let x = y % 16 === 0 ? 0 : 4; x < s; x += 8) {
        c.fillRect(x, y, 4, 4);
        h.fillStyle = '#9c9c9c';
        h.fillRect(x, y, 4, 4);
      }
    }
    c.strokeStyle = 'rgba(15, 22, 24, 0.72)';
    c.lineWidth = 8;
    c.strokeRect(4, 4, s - 8, s - 8);
    h.strokeStyle = '#202020';
    h.lineWidth = 8;
    h.strokeRect(4, 4, s - 8, s - 8);
  }, 2.4);

  // Authentic deep-ribbed ISO Shipping Container steel
  const crate = build((c, h, s) => {
    c.fillStyle = '#d4dde6';
    c.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 16) {
      c.fillStyle = 'rgba(12, 20, 30, 0.32)';
      c.fillRect(x, 14, 7, s - 28);
      c.fillStyle = 'rgba(255, 255, 255, 0.26)';
      c.fillRect(x + 7, 14, 4, s - 28);

      h.fillStyle = '#242424';
      h.fillRect(x, 14, 7, s - 28);
      h.fillStyle = '#e0e0e0';
      h.fillRect(x + 7, 14, 6, s - 28);
    }
    c.strokeStyle = 'rgba(16, 24, 32, 0.78)';
    c.lineWidth = 10;
    c.strokeRect(5, 5, s - 10, s - 10);
  }, 3.4);

  const crystal = build((c, h, s) => {
    const g = c.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, '#e8f9ff');
    g.addColorStop(0.5, '#bce0ed');
    g.addColorStop(1, '#dcf5ff');
    c.fillStyle = g;
    c.fillRect(0, 0, s, s);
    c.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    c.lineWidth = 3;
    h.strokeStyle = '#e8e8e8';
    h.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      h.beginPath();
      c.moveTo((i * 47) % s, 0);
      c.lineTo(s, (i * 73) % s);
      c.lineTo(s - ((i * 53) % s), s);
      c.closePath();
      c.stroke();
      h.moveTo((i * 47) % s, 0);
      h.lineTo(s, (i * 73) % s);
      h.stroke();
    }
  }, 2.8);

  const marble = build((c, h, s) => {
    c.fillStyle = '#e0dcd4';
    c.fillRect(0, 0, s, s);
    for (let x = 20; x < s - 18; x += 20) {
      c.fillStyle = 'rgba(28, 22, 18, 0.22)';
      c.fillRect(x, 22, 6, s - 44);
      h.fillStyle = '#303030';
      h.fillRect(x, 22, 6, s - 44);
      h.fillStyle = '#d4d4d4';
      h.fillRect(x + 6, 22, 8, s - 44);
    }
    c.strokeStyle = 'rgba(24, 20, 18, 0.65)';
    c.lineWidth = 8;
    c.strokeRect(4, 4, s - 8, s - 8);
    c.strokeStyle = 'rgba(255, 224, 150, 0.48)';
    c.lineWidth = 3;
    c.strokeRect(14, 14, s - 28, s - 28);
  }, 3.0);

  const holo = build((c, h, s) => {
    c.fillStyle = '#cad6ee';
    c.fillRect(0, 0, s, s);
    c.strokeStyle = 'rgba(255, 255, 255, 0.36)';
    c.lineWidth = 2;
    h.strokeStyle = '#c8c8c8';
    h.lineWidth = 3;
    for (let p = 32; p < s; p += 32) {
      c.beginPath();
      c.moveTo(p, 12);
      c.lineTo(p, s - 12);
      c.moveTo(12, p);
      c.lineTo(s - 12, p);
      c.stroke();
      h.beginPath();
      h.moveTo(p, 12);
      h.lineTo(p, s - 12);
      h.moveTo(12, p);
      h.lineTo(s - 12, p);
      h.stroke();
    }
    c.strokeStyle = 'rgba(18, 28, 52, 0.72)';
    c.lineWidth = 8;
    c.strokeRect(4, 4, s - 8, s - 8);
  }, 2.2);

  const factories: Record<CoverStyle, () => CoverSurfaceSet> = {
    bunker,
    crate,
    crystal,
    marble,
    holo,
  };

  return {
    get(style: CoverStyle): CoverSurfaceSet {
      const existing = cache.get(style);
      if (existing) return existing;
      const created = (factories[style] ?? factories.bunker)();
      cache.set(style, created);
      return created;
    },
    dispose(): void {
      for (const c of cache.values()) {
        c.map.dispose();
        c.normalMap.dispose();
      }
      cache.clear();
    },
  };
}

/**
 * High-rise skyscraper window grid texture so distant buildings look like real inhabited towers.
 */
export function createSkyscraperFacadeTexture(): THREE.CanvasTexture {
  const s = 256;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#121822';
  ctx.fillRect(0, 0, s, s);

  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 8; col++) {
      const hash = ((row * 37 + col * 17) * 73) % 100;
      if (hash > 42) {
        const warm = hash > 74;
        ctx.fillStyle = warm
          ? `rgba(255, 224, 168, ${(0.45 + (hash % 40) * 0.012).toFixed(2)})`
          : `rgba(145, 225, 255, ${(0.38 + (hash % 40) * 0.012).toFixed(2)})`;
        ctx.fillRect(col * 32 + 5, row * 16 + 4, 20, 9);
      } else {
        ctx.fillStyle = 'rgba(32, 44, 58, 0.55)';
        ctx.fillRect(col * 32 + 5, row * 16 + 4, 20, 9);
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

/**
 * Glowing Neo-Tokyo / Cyber Billboard CanvasTexture.
 */
export function createNeonSignTexture(
  headline: string,
  subline: string,
  bgHex: string,
  borderHex: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 512);

  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, 232, 488);
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, 208, 464);

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.font = '900 54px "Barlow Condensed", Arial, sans-serif';
  const chars = headline.split('');
  chars.forEach((ch, idx) => {
    ctx.fillText(ch, 128, 96 + idx * 62);
  });

  ctx.fillStyle = borderHex;
  ctx.font = '800 26px "Barlow Condensed", Arial, sans-serif';
  ctx.fillText(subline, 128, 458);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Soft Contact Ambient-Occlusion shadow decal placed beneath cover & props.
 */
export function createSoftAoTexture(): THREE.CanvasTexture {
  const s = 128;
  const canvas = document.createElement('canvas');
  canvas.width = s;
  canvas.height = s;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(s / 2, s / 2, s * 0.12, s / 2, s / 2, s * 0.5);
  g.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  g.addColorStop(0.65, 'rgba(0, 0, 0, 0.32)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Animated Molten Lava / Rippling Sanctuary Water / Neon Puddle ShaderMaterial.
 */
export function createLiquidShaderMaterial(kind: LiquidKind, accentHex: string): THREE.ShaderMaterial {
  const isLava = kind === 'lava';
  return new THREE.ShaderMaterial({
    transparent: !isLava,
    depthWrite: isLava,
    uniforms: {
      uTime: { value: 0 },
      uPrimary: {
        value: new THREE.Color(isLava ? '#ff5500' : kind === 'puddle' ? '#1c1230' : '#1b7a78'),
      },
      uHighlight: {
        value: new THREE.Color(isLava ? '#ffea6b' : accentHex),
      },
      uOpacity: { value: isLava ? 1.0 : kind === 'puddle' ? 0.68 : 0.84 },
    },
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uPrimary;
      uniform vec3 uHighlight;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vWorld;

      void main() {
        vec2 p = vWorld.xz * 0.42;
        float w1 = sin(p.x * 2.4 + uTime * 1.4 + cos(p.y * 1.9 - uTime * 1.1));
        float w2 = cos(p.y * 3.1 - uTime * 1.6 + sin(p.x * 2.7 + uTime * 0.9));
        float ripple = (w1 + w2) * 0.25 + 0.5;
        float caustic = smoothstep(0.62, 0.96, ripple);
        vec3 col = mix(uPrimary, uHighlight, caustic * 0.78);
        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });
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
      uCloudColor: { value: new THREE.Color('#ffe3c2') },
      uStarIntensity: { value: 0.85 },
      uAuroraIntensity: { value: 0.35 },
      uCloudIntensity: { value: 0.3 },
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
      uniform vec3 uCloudColor;
      uniform float uStarIntensity;
      uniform float uAuroraIntensity;
      uniform float uCloudIntensity;
      uniform float uTime;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float amp = 0.5;
        for (int i = 0; i < 4; i++) {
          v += amp * noise(p);
          p *= 2.04;
          amp *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.22 + 0.12, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.64));

        // Atmospheric horizon scatter rim
        float rim = exp(-abs(dir.y) * 8.2);
        col += uAccent * rim * 0.14;

        // Solar / Lunar Celestial Disc + Mie Scattering Corona
        vec3 sDir = normalize(uSunDir);
        float sunDot = max(dot(dir, sDir), 0.0);
        col += uSunColor * pow(sunDot, 14.0) * 0.30;
        col += uSunColor * smoothstep(0.9962, 0.9992, sunDot) * 1.05;

        // Volumetric Drifting Cloud Layer
        if (uCloudIntensity > 0.02 && dir.y > 0.03) {
          vec2 cloudUv = dir.xz / (dir.y + 0.28) * 1.65 + vec2(uTime * 0.012, uTime * 0.006);
          float cVal = fbm(cloudUv);
          float cloudMask = smoothstep(0.46, 0.78, cVal) * smoothstep(0.03, 0.24, dir.y) * smoothstep(0.92, 0.35, dir.y);
          vec3 litCloud = mix(uCloudColor * 0.72, uSunColor, pow(sunDot, 4.0) * 0.55 + 0.25);
          col = mix(col, litCloud, cloudMask * uCloudIntensity * 0.72);
        }

        // Shimmering Aurora / Nebula Energy Curtains
        if (uAuroraIntensity > 0.02 && dir.y > 0.08) {
          float wave = sin(dir.x * 6.5 + uTime * 0.35 + sin(dir.z * 5.0 - uTime * 0.22) * 1.8);
          float band = smoothstep(0.32, 0.98, wave) * smoothstep(0.08, 0.42, dir.y) * smoothstep(0.88, 0.35, dir.y);
          col += uAccent * band * uAuroraIntensity * 0.26;
        }

        // Crisp upper-sky starlight field
        if (uStarIntensity > 0.05 && dir.y > 0.12) {
          vec2 uv = floor(dir.xz / (dir.y + 0.35) * 205.0);
          float s = hash(uv);
          if (s > 0.9962) {
            float twinkle = 0.72 + 0.28 * sin(uTime * 2.4 + s * 400.0);
            col += vec3(0.92) * uStarIntensity * twinkle * smoothstep(0.12, 0.52, dir.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
