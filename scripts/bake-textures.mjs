import path from 'node:path';
import sharp from 'sharp';

const SIZE = 256;

// Periodic fine noise + subtle scattered fiber flecks with no horizontal wave banding
function fineGrain(x, y, seed) {
  const h1 = Math.sin(((x * 127 + y * 311 + seed * 17) % 997) * 0.6180339887);
  const h2 = Math.cos(((x * 269 - y * 193 + seed * 43) % 991) * 0.3819660113);
  const ax = (x / SIZE) * Math.PI * 2;
  const ay = (y / SIZE) * Math.PI * 2;
  const low = Math.sin(ax * 5 + ay * 7 + seed) * Math.cos(ax * 11 - ay * 9 - seed);
  return (h1 * 0.45 + h2 * 0.35 + low * 0.2);
}

function clampByte(n) {
  return Math.max(0, Math.min(255, Math.round(n)));
}

async function generateTexture({ outPath, baseRgb, grainAmp, fleckRgb, fleckThreshold, seed }) {
  const raw = Buffer.alloc(SIZE * SIZE * 4);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const idx = (y * SIZE + x) * 4;
      const g = fineGrain(x, y, seed);
      const grain = g * grainAmp;
      const fleckMix = g > fleckThreshold ? 0.16 : 0;

      raw[idx] = clampByte(baseRgb[0] * (1 - fleckMix) + fleckRgb[0] * fleckMix + grain);
      raw[idx + 1] = clampByte(baseRgb[1] * (1 - fleckMix) + fleckRgb[1] * fleckMix + grain);
      raw[idx + 2] = clampByte(baseRgb[2] * (1 - fleckMix) + fleckRgb[2] * fleckMix + grain);
      raw[idx + 3] = 255;
    }
  }

  await sharp(raw, { raw: { width: SIZE, height: SIZE, channels: 4 } })
    .webp({ quality: 82 })
    .toFile(outPath);
}

const outDir = path.resolve('public/textures');

await generateTexture({
  outPath: path.join(outDir, 'washi-pattern.webp'),
  baseRgb: [224, 219, 206], // #e0dbce
  grainAmp: 5,
  fleckRgb: [201, 193, 175], // #c9c1af
  fleckThreshold: 0.78,
  seed: 11,
});

await generateTexture({
  outPath: path.join(outDir, 'vermilion-grain.webp'),
  baseRgb: [201, 52, 18], // #c93412
  grainAmp: 8,
  fleckRgb: [166, 39, 11], // #a6270b
  fleckThreshold: 0.72,
  seed: 27,
});

console.log('Baked seamless grain washi-pattern.webp and vermilion-grain.webp');
