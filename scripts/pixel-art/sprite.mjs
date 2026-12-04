import { PixelCanvas, lerpColor } from './png.mjs';

/**
 * Hand-crafted procedural 32x32 Mark I Arc Reactor pixel sprite
 * with symmetrical 8-coil copper/silver geometry, crisp 1px dark outline,
 * and glowing cyan plasma core.
 */
export function renderArcReactorSprite32() {
  const size = 32;
  const canvas = new PixelCanvas(size, size, [0, 0, 0, 0]);
  const cx = 15.5;
  const cy = 15.5;

  const outline = [9, 13, 22];
  const silverLight = [218, 232, 244];
  const silverMid = [152, 174, 196];
  const silverDark = [88, 108, 130];

  const copperHot = [248, 184, 112];
  const copperMid = [204, 114, 56];
  const copperDark = [128, 60, 28];

  const steelRing = [46, 62, 82];
  const steelDark = [26, 36, 52];

  const cyanWhite = [240, 255, 255];
  const cyanBright = [110, 246, 255];
  const cyanMid = [22, 196, 248];
  const cyanDeep = [10, 120, 186];

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx); // [-PI, PI]
      const light = (-dx * 0.55 - dy * 0.75) / 14;

      if (r > 14.15) continue;

      // Crisp 1px outer silhouette border
      if (r > 13.0) {
        canvas.set(x, y, outline[0], outline[1], outline[2], 255);
        continue;
      }

      // Outer segmented coil + palladium ring (r = 9.0 .. 13.3)
      if (r > 9.0) {
        // Align 8 coils cleanly on N, NE, E, SE, S, SW, W, NW
        const sectorPos = ((angle + Math.PI) / (Math.PI / 4)) + 0.5;
        const distFromCoilCenter = Math.abs((sectorPos % 1) - 0.5) * 2; // 0 at coil center, 1 at silver midpoint
        const isCoil = distFromCoilCenter < 0.43;

        if (isCoil) {
          // Radial copper wire bands + ridge sheen on every coil
          const band = Math.round((r - 9.0) * 1.35) % 2 === 0;
          const centerRidge = distFromCoilCenter < 0.19;
          let col;
          if (centerRidge) {
            col = band ? copperHot : copperMid;
          } else {
            col = band ? copperMid : copperDark;
          }
          if (light < -0.25 && !centerRidge) {
            col = lerpColor(col, copperDark, 0.45);
          } else if (light > 0.2 && centerRidge) {
            col = lerpColor(col, copperHot, 0.35);
          }
          if (r > 12.7) col = lerpColor(col, outline, 0.3);
          canvas.set(x, y, col[0], col[1], col[2], 255);
        } else {
          let col = silverMid;
          if (light > 0.05) col = silverLight;
          else if (light < -0.35 || r > 12.7) col = silverDark;

          // Subtle cyan plasma reflection on inner edge between coils
          if (r < 9.75 && distFromCoilCenter < 0.58) {
            col = cyanBright;
          }
          canvas.set(x, y, col[0], col[1], col[2], 255);
        }
        continue;
      }

      // 3 iconic Mark I Y-armature struts (12 o'clock, 4 o'clock, 8 o'clock)
      const strutAngles = [
        -Math.PI / 2,        // 12 o'clock
        Math.PI / 6,         // 4 o'clock
        (5 * Math.PI) / 6,   // 8 o'clock
      ];
      let onStrut = false;
      if (r >= 3.8 && r <= 8.8) {
        for (const sa of strutAngles) {
          const rx = Math.cos(sa);
          const ry = Math.sin(sa);
          const proj = dx * rx + dy * ry;
          if (proj > 0) {
            const perp = Math.abs(dx * -ry + dy * rx);
            if (perp <= 1.05) {
              onStrut = true;
              break;
            }
          }
        }
      }

      if (onStrut) {
        const col = r > 6.8 ? steelDark : steelRing;
        canvas.set(x, y, col[0], col[1], col[2], 255);
        continue;
      }

      // Inner dark steel bezel with micro-rivets (r = 7.4 .. 9.0)
      if (r > 7.4) {
        const rivet = Math.abs(Math.sin(angle * 8)) > 0.9;
        const col = rivet ? silverMid : (light > 0 ? steelRing : steelDark);
        canvas.set(x, y, col[0], col[1], col[2], 255);
        continue;
      }

      // Concentric glowing cyan plasma core
      if (r > 6.2) {
        canvas.set(x, y, cyanDeep[0], cyanDeep[1], cyanDeep[2], 255);
      } else if (r > 4.6) {
        canvas.set(x, y, cyanMid[0], cyanMid[1], cyanMid[2], 255);
      } else if (r > 3.5) {
        canvas.set(x, y, cyanBright[0], cyanBright[1], cyanBright[2], 255);
      } else if (r > 2.3) {
        canvas.set(x, y, cyanMid[0], cyanMid[1], cyanMid[2], 255);
      } else {
        canvas.set(x, y, cyanWhite[0], cyanWhite[1], cyanWhite[2], 255);
      }
    }
  }

  return canvas;
}
