/**
 * Crisp hand-crafted 8px-tall engraved industrial pixel font for the
 * "PROOF SAHIL HAS A HEART" Stark display plaque.
 * Bold 2px stems, symmetric geometry, zero subpixel blur.
 */
export const PLAQUE_FONT_8 = {
  P: [
    '####.',
    '##..#',
    '##..#',
    '####.',
    '##...',
    '##...',
    '##...',
    '##...',
  ],
  R: [
    '####.',
    '##..#',
    '##..#',
    '####.',
    '##.#.',
    '##..#',
    '##..#',
    '##..#',
  ],
  O: [
    '.####.',
    '##..##',
    '##..##',
    '##..##',
    '##..##',
    '##..##',
    '##..##',
    '.####.',
  ],
  F: [
    '#####',
    '##...',
    '##...',
    '####.',
    '##...',
    '##...',
    '##...',
    '##...',
  ],
  S: [
    '.####',
    '##...',
    '##...',
    '.###.',
    '...##',
    '...##',
    '...##',
    '####.',
  ],
  A: [
    '.###.',
    '##.##',
    '##.##',
    '#####',
    '##.##',
    '##.##',
    '##.##',
    '##.##',
  ],
  H: [
    '##.##',
    '##.##',
    '##.##',
    '#####',
    '##.##',
    '##.##',
    '##.##',
    '##.##',
  ],
  I: [
    '####',
    '.##.',
    '.##.',
    '.##.',
    '.##.',
    '.##.',
    '.##.',
    '####',
  ],
  L: [
    '##...',
    '##...',
    '##...',
    '##...',
    '##...',
    '##...',
    '##...',
    '#####',
  ],
  E: [
    '#####',
    '##...',
    '##...',
    '####.',
    '##...',
    '##...',
    '##...',
    '#####',
  ],
  T: [
    '######',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
    '..##..',
  ],
};

export function measurePlaqueText(text, letterGap = 2, wordGap = 5) {
  let width = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === ' ') {
      width += wordGap;
      continue;
    }
    const glyph = PLAQUE_FONT_8[ch];
    if (!glyph) throw new Error(`Missing glyph for '${ch}'`);
    width += glyph[0].length;
    if (i < text.length - 1 && text[i + 1] !== ' ') {
      width += letterGap;
    }
  }
  return width;
}

/**
 * Draw curved engraved pixel text along a gentle cylindrical downward arc.
 */
export function drawCurvedPlaqueText(canvas, text, centerX, baseTopY, options = {}) {
  const {
    letterGap = 2,
    wordGap = 5,
    curveCenter = 239.5,
    curveRadius = 46,
    curveDrop = 2.4,
    inkColor = [10, 14, 22],
    bevelAlpha = 0.22,
  } = options;

  const totalW = measurePlaqueText(text, letterGap, wordGap);
  let cursorX = Math.round(centerX - totalW / 2);

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === ' ') {
      cursorX += wordGap;
      continue;
    }
    const glyph = PLAQUE_FONT_8[ch];
    const gw = glyph[0].length;
    const gh = glyph.length;
    const glyphMidX = cursorX + (gw - 1) / 2;
    const dxNorm = (glyphMidX - curveCenter) / curveRadius;
    const dy = Math.round(curveDrop * (1 - dxNorm * dxNorm));
    const topY = baseTopY + dy;

    // Subtle 1px bottom catchlight beneath engraved strokes
    if (bevelAlpha > 0) {
      for (let gy = 0; gy < gh; gy++) {
        for (let gx = 0; gx < gw; gx++) {
          if (glyph[gy][gx] === '#') {
            const belowEmpty = gy === gh - 1 || glyph[gy + 1][gx] !== '#';
            if (belowEmpty) {
              canvas.blend(cursorX + gx, topY + gy + 1, 240, 248, 255, bevelAlpha);
            }
          }
        }
      }
    }

    // Crisp dark engraved ink pixels
    for (let gy = 0; gy < gh; gy++) {
      for (let gx = 0; gx < gw; gx++) {
        if (glyph[gy][gx] === '#') {
          canvas.set(cursorX + gx, topY + gy, inkColor[0], inkColor[1], inkColor[2], 255);
        }
      }
    }

    cursorX += gw;
    if (i < text.length - 1 && text[i + 1] !== ' ') {
      cursorX += letterGap;
    }
  }
}
