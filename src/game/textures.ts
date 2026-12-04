import * as THREE from 'three';

export function createFloorTextureSet(maxAnisotropy = 4): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d')!;

  // Base metallic plate gradient
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#cfd8d6');
  grad.addColorStop(0.5, '#b8c3c1');
  grad.addColorStop(1, '#c7d1cf');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle brushed micro-texture
  for (let i = 0; i < 1800; i++) {
    const x = (i * 73) % size;
    const y = (i * 137) % size;
    const alpha = (i % 5) * 0.012;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x, y, 14, 2);
  }

  // Modular 2x2 floor tiles with recessed grooves and corner rivets
  const half = size / 2;
  ctx.strokeStyle = 'rgba(28, 38, 38, 0.65)';
  ctx.lineWidth = 5;
  bctx.strokeStyle = '#262626';
  bctx.lineWidth = 6;

  for (let gx = 0; gx < 2; gx++) {
    for (let gy = 0; gy < 2; gy++) {
      const ox = gx * half;
      const oy = gy * half;
      ctx.strokeRect(ox + 3, oy + 3, half - 6, half - 6);
      bctx.strokeRect(ox + 3, oy + 3, half - 6, half - 6);

      // Inner bevel highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 2;
      ctx.strokeRect(ox + 8, oy + 8, half - 16, half - 16);

      bctx.strokeStyle = '#b8b8b8';
      bctx.lineWidth = 2;
      bctx.strokeRect(ox + 9, oy + 9, half - 18, half - 18);

      // Tactical grip grooves inside plate
      ctx.fillStyle = 'rgba(35, 48, 48, 0.2)';
      bctx.fillStyle = '#585858';
      for (let s = 36; s < half - 36; s += 22) {
        ctx.fillRect(ox + 34, oy + s, half - 68, 3);
        bctx.fillRect(ox + 34, oy + s, half - 68, 3);
      }

      // Corner bolts
      for (const bx of [20, half - 20]) {
        for (const by of [20, half - 20]) {
          ctx.beginPath();
          ctx.arc(ox + bx, oy + by, 4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(30, 42, 42, 0.55)';
          ctx.fill();

          bctx.beginPath();
          bctx.arc(ox + bx, oy + by, 4, 0, Math.PI * 2);
          bctx.fillStyle = '#d0d0d0';
          bctx.fill();
        }
      }

      ctx.strokeStyle = 'rgba(28, 38, 38, 0.65)';
      ctx.lineWidth = 5;
      bctx.strokeStyle = '#262626';
      bctx.lineWidth = 6;
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(14, 14);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(14, 14);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

export function createWallTextureSet(maxAnisotropy = 4): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const bump = document.createElement('canvas');
  bump.width = size;
  bump.height = size;
  const bctx = bump.getContext('2d')!;

  ctx.fillStyle = '#c4cecc';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Horizontal armor rib seams
  for (let y = 0; y < size; y += 128) {
    ctx.fillStyle = 'rgba(20, 30, 30, 0.55)';
    ctx.fillRect(0, y, size, 6);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.fillRect(0, y + 6, size, 3);

    bctx.fillStyle = '#252525';
    bctx.fillRect(0, y, size, 6);
    bctx.fillStyle = '#bababa';
    bctx.fillRect(0, y + 6, size, 3);
  }

  // Vertical expansion joints
  for (let x = 0; x < size; x += 256) {
    ctx.fillStyle = 'rgba(20, 30, 30, 0.45)';
    ctx.fillRect(x, 0, 5, size);
    bctx.fillStyle = '#303030';
    bctx.fillRect(x, 0, 5, size);
  }

  // Hazard stripe band near base
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, size - 54, size, 32);
  ctx.clip();
  ctx.fillStyle = 'rgba(30, 36, 36, 0.45)';
  ctx.fillRect(0, size - 54, size, 32);
  ctx.fillStyle = 'rgba(235, 195, 110, 0.42)';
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

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(8, 2);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bump);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(8, 2);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

export function createCoverTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#c8d2d0';
  ctx.fillRect(0, 0, size, size);

  // Carbon weave pattern
  ctx.fillStyle = 'rgba(20, 30, 32, 0.14)';
  for (let y = 0; y < size; y += 8) {
    for (let x = (y % 16 === 0 ? 0 : 4); x < size; x += 8) {
      ctx.fillRect(x, y, 4, 4);
    }
  }

  // Outer panel frame
  ctx.strokeStyle = 'rgba(15, 22, 24, 0.65)';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, size - 8, size - 8);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, size - 24, size - 24);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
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
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.25 + 0.12, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.68));

        // Subtle horizon atmospheric rim glow
        float rim = exp(-abs(dir.y) * 9.0);
        col += uAccent * rim * 0.14;

        // Crisp upper-sky starlight speckles
        if (dir.y > 0.15) {
          vec2 uv = floor(dir.xz / (dir.y + 0.35) * 190.0);
          float s = hash(uv);
          if (s > 0.9965) {
            col += vec3(0.75) * smoothstep(0.15, 0.55, dir.y);
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}
