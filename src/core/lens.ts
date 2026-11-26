import { assertCondition } from './assert';

export interface LensMapOptions {
  readonly width: number;
  readonly height: number;
  readonly cornerRadius: number;
  readonly bezel: number;
}

function roundedBoxDistance(
  px: number,
  py: number,
  halfW: number,
  halfH: number,
  radius: number,
): { dist: number; nx: number; ny: number } {
  const innerW = Math.max(0, halfW - radius);
  const innerH = Math.max(0, halfH - radius);
  const qx = Math.abs(px) - innerW;
  const qy = Math.abs(py) - innerH;

  if (qx > 0 && qy > 0) {
    const cornerLen = Math.hypot(qx, qy);
    if (cornerLen === 0) {
      return { dist: radius, nx: 0, ny: 0 };
    }
    return {
      dist: radius - cornerLen,
      nx: (Math.sign(px) * qx) / cornerLen,
      ny: (Math.sign(py) * qy) / cornerLen,
    };
  }

  const edgeDist = Math.max(qx, qy);
  const dist = radius - edgeDist;
  if (qx >= qy) {
    return { dist, nx: px >= 0 ? 1 : -1, ny: 0 };
  }
  return { dist, nx: 0, ny: py >= 0 ? 1 : -1 };
}

function encodePixelNormal(
  data: Uint8ClampedArray,
  offset: number,
  dist: number,
  bezel: number,
  nx: number,
  ny: number,
): void {
  if (dist <= 0 || dist >= bezel) {
    data[offset] = 128;
    data[offset + 1] = 128;
    data[offset + 2] = 128;
    data[offset + 3] = 255;
    return;
  }

  const t = 1 - dist / bezel;
  const curve = Math.pow(Math.sin((t * Math.PI) / 2), 1.25);
  data[offset] = Math.round(128 - nx * curve * 120);
  data[offset + 1] = Math.round(128 - ny * curve * 120);
  data[offset + 2] = 128;
  data[offset + 3] = 255;
}

/**
 * Generates an optical rounded-rectangle / capsule normal-map PNG data URL.
 */
export function generateRoundedLensMap(options: LensMapOptions): string {
  if (typeof document === 'undefined') {
    return '';
  }

  const { width, height, cornerRadius, bezel } = options;
  assertCondition(width > 0 && height > 0, 'Lens dimensions must be positive');
  assertCondition(bezel > 0, 'Bezel width must be positive');

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (ctx === null) {
    return '';
  }

  const image = ctx.createImageData(width, height);
  const halfW = width / 2;
  const halfH = height / 2;
  const clampedRadius = Math.min(cornerRadius, halfW, halfH);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const { dist, nx, ny } = roundedBoxDistance(
        x + 0.5 - halfW,
        y + 0.5 - halfH,
        halfW,
        halfH,
        clampedRadius,
      );
      encodePixelNormal(image.data, (y * width + x) * 4, dist, bezel, nx, ny);
    }
  }

  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL('image/png');
}
