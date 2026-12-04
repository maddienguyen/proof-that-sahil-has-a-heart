import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodePng, savePng, upscaleNearest, PixelCanvas, clampByte } from './png.mjs';
import { drawCurvedPlaqueText } from './font.mjs';
import { renderArcReactorSprite32 } from './sprite.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const publicDir = path.join(repoRoot, 'public');
const basePath = path.join(__dirname, 'base_480x270.png');

/**
 * Smoothly reconstruct the brushed-steel curved plaque interior before
 * stamping razor-sharp engraved pixel typography.
 */
function cleanPlaqueInterior(canvas) {
  function curveDy(x) {
    const n = (x - 239.5) / 44;
    return 2.5 * (1 - n * n);
  }

  const midRowColor = (x) => {
    const y = Math.round(215 + curveDy(x) - curveDy(198));
    return canvas.get(x, y);
  };

  function getCleanColColor(isLeft, yCurve) {
    const xs = isLeft ? [196, 197, 198, 199] : [280, 281, 282, 283];
    let r = 0;
    let g = 0;
    let b = 0;
    for (const x of xs) {
      const sy = Math.round(yCurve + curveDy(x) - curveDy(198));
      const c = canvas.get(x, sy);
      r += c[0];
      g += c[1];
      b += c[2];
    }
    return [r / xs.length, g / xs.length, b / xs.length];
  }

  const leftMid = getCleanColColor(true, 215);
  const rightMid = getCleanColColor(false, 215);

  for (let x = 200; x <= 278; x++) {
    const t = (x - 198) / (280 - 198);
    const dyX = curveDy(x) - curveDy(198);
    const midC = midRowColor(x);
    const baseMid = [
      leftMid[0] * (1 - t) + rightMid[0] * t,
      leftMid[1] * (1 - t) + rightMid[1] * t,
      leftMid[2] * (1 - t) + rightMid[2] * t,
    ];
    const gainR = midC[0] / Math.max(1, baseMid[0]);
    const gainG = midC[1] / Math.max(1, baseMid[1]);
    const gainB = midC[2] / Math.max(1, baseMid[2]);

    // Leave top white specular rim (yRel <= 204) and bottom shadow border (yRel >= 226) untouched
    for (let yRel = 205; yRel <= 225; yRel++) {
      const y = Math.round(yRel + dyX);
      const cL = getCleanColColor(true, yRel);
      const cR = getCleanColColor(false, yRel);
      const base = [
        cL[0] * (1 - t) + cR[0] * t,
        cL[1] * (1 - t) + cR[1] * t,
        cL[2] * (1 - t) + cR[2] * t,
      ];
      const r = clampByte(base[0] * (0.35 + 0.65 * gainR));
      const g = clampByte(base[1] * (0.35 + 0.65 * gainG));
      const b = clampByte(base[2] * (0.35 + 0.65 * gainB));
      canvas.set(x, y, r, g, b, 255);
    }
  }
}

function buildBackground() {
  if (!fs.existsSync(basePath)) {
    throw new Error(`Missing base image at ${basePath}`);
  }
  const { width, height, data } = decodePng(fs.readFileSync(basePath));
  const canvas = new PixelCanvas(width, height);
  canvas.data.set(data);

  cleanPlaqueInterior(canvas);

  drawCurvedPlaqueText(canvas, 'PROOF SAHIL', 240, 205, {
    letterGap: 2,
    wordGap: 5,
    curveCenter: 239.5,
    curveRadius: 44,
    curveDrop: 2.3,
    inkColor: [10, 14, 22],
    bevelAlpha: 0.18,
  });

  drawCurvedPlaqueText(canvas, 'HAS A HEART', 240, 215, {
    letterGap: 2,
    wordGap: 5,
    curveCenter: 239.5,
    curveRadius: 44,
    curveDrop: 2.3,
    inkColor: [10, 14, 22],
    bevelAlpha: 0.18,
  });

  const up = upscaleNearest(canvas.data, width, height, 4);
  const outBg = path.join(publicDir, 'proof-sahil-heart-bg.png');
  savePng(outBg, up.width, up.height, up.data);
  console.log(`Generated ${outBg} (${up.width}x${up.height})`);
}

function buildSprites() {
  const sprite32 = renderArcReactorSprite32();

  const sprite128 = upscaleNearest(sprite32.data, 32, 32, 4);
  const outSprite = path.join(publicDir, 'arc-reactor-sprite.png');
  savePng(outSprite, sprite128.width, sprite128.height, sprite128.data);
  console.log(`Generated ${outSprite} (${sprite128.width}x${sprite128.height})`);

  const favicon64 = upscaleNearest(sprite32.data, 32, 32, 2);
  const outFavicon = path.join(publicDir, 'favicon.png');
  savePng(outFavicon, favicon64.width, favicon64.height, favicon64.data);
  console.log(`Generated ${outFavicon} (${favicon64.width}x${favicon64.height})`);
}

buildBackground();
buildSprites();
