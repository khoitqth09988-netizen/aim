// Produces a self-contained GitHub Pages build at the repository root.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

function generateCrosshairFaviconIco() {
  const size = 32;
  const xorBytes = size * size * 4;
  const andBytes = size * 4; // 32 bits (4 bytes) per row
  const bmpBytes = 40 + xorBytes + andBytes;
  const totalBytes = 6 + 16 + bmpBytes;
  const buf = Buffer.alloc(totalBytes);

  // ICONDIR
  buf.writeUInt16LE(0, 0);
  buf.writeUInt16LE(1, 2); // ICO
  buf.writeUInt16LE(1, 4); // 1 image

  // ICONDIRENTRY
  buf.writeUInt8(size, 6);
  buf.writeUInt8(size, 7);
  buf.writeUInt8(0, 8);
  buf.writeUInt8(0, 9);
  buf.writeUInt16LE(1, 10);
  buf.writeUInt16LE(32, 12);
  buf.writeUInt32LE(bmpBytes, 14);
  buf.writeUInt32LE(22, 18);

  // BITMAPINFOHEADER
  buf.writeUInt32LE(40, 22);
  buf.writeInt32LE(size, 26);
  buf.writeInt32LE(size * 2, 30); // XOR + AND height
  buf.writeUInt16LE(1, 34);
  buf.writeUInt16LE(32, 36);
  buf.writeUInt32LE(0, 38);
  buf.writeUInt32LE(xorBytes, 42);

  // Render crisp 32x32 cyber crosshair (bottom-up BGRA)
  const cx = 15.5;
  const cy = 15.5;
  let offset = 62;
  for (let y = size - 1; y >= 0; y--) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);

      // Rounded badge bounds
      const maxAxis = Math.max(Math.abs(dx), Math.abs(dy));
      if (maxAxis > 14.8) {
        buf.writeUInt32LE(0x00000000, offset);
        offset += 4;
        continue;
      }

      // Base dark obsidian background (#08161a)
      let r = 8;
      let g = 24;
      let b = 28;
      const a = 255;

      // Outer border, reticle ring, or 4 crosshair ticks (#69f7c6)
      const isBorder = maxAxis > 13.3;
      const isRing = Math.abs(dist - 8.2) < 1.15;
      const isTick =
        (Math.abs(dx) < 1.15 && Math.abs(dy) >= 4.2 && Math.abs(dy) <= 11.8) ||
        (Math.abs(dy) < 1.15 && Math.abs(dx) >= 4.2 && Math.abs(dx) <= 11.8);

      if (dist < 2.2) {
        // Golden center dot (#ffe066)
        r = 255;
        g = 224;
        b = 102;
      } else if (isBorder || isRing || isTick) {
        r = 105;
        g = 247;
        b = 198;
      }

      buf[offset] = b;
      buf[offset + 1] = g;
      buf[offset + 2] = r;
      buf[offset + 3] = a;
      offset += 4;
    }
  }

  return buf;
}

await mkdir('assets', { recursive: true });
await build({
  entryPoints: ['scripts/static-entry.tsx'],
  outfile: 'assets/game.js',
  bundle: true,
  minify: true,
  target: ['es2020'],
  format: 'iife',
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
    'process.env.NEXT_PUBLIC_STATIC_PAGES': '"true"',
  },
});

const css = (await readFile('src/app/globals.css', 'utf8')).replaceAll(
  "url('/fonts/",
  "url('../public/fonts/",
);
await writeFile('assets/game.css', css);

const iconSvg = await readFile('public/icon.svg');
await writeFile('assets/icon.svg', iconSvg);

const icoBuf = generateCrosshairFaviconIco();
await writeFile('favicon.ico', icoBuf);
await writeFile('public/favicon.ico', icoBuf);

const js = await readFile('assets/game.js');
const version = createHash('sha256').update(js).update(css).update(iconSvg).digest('hex').slice(0, 12);
const sw = (await readFile('public/sw.js', 'utf8')).replace(
  /const CACHE_VERSION = '[^']+';/,
  `const CACHE_VERSION = '${version}';`,
);
await writeFile('sw.js', sw);
await writeFile('.nojekyll', '');
await writeFile(
  'index.html',
  `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#080e12">
  <meta name="description" content="AimForge 7.0 — Đấu súng đa góc nhìn 3D Offline với kho súng 7 vũ khí, 6 chủng địch 3D (kiếm khách + 6 loại súng), âm thanh 3D Spatial và 11 bản đồ PBR.">
  <title>AIMFORGE 7.0 — Đấu trường chiến thuật 3D đa góc nhìn</title>
  <link rel="icon" type="image/svg+xml" href="./assets/icon.svg?v=${version}">
  <link rel="shortcut icon" href="./favicon.ico?v=${version}">
  <link rel="stylesheet" href="./assets/game.css?v=${version}">
</head>
<body>
  <div id="root"></div>
  <script src="./assets/game.js?v=${version}" defer></script>
</body>
</html>
`,
);
console.log(`GitHub Pages build ready (version ${version}).`);
