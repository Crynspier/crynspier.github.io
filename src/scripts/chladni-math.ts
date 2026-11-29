/**
 * Mathematical Chladni nodal contour generator for a square plate mapped to u, v in [0, 1].
 * Symmetric standing-wave equation: Z(u, v) = cos(n * pi * u) * cos(m * pi * v) + cos(m * pi * u) * cos(n * pi * v) = 0.
 * Mapping [-1, 1] -> [0, 1] preserves true (m, n) spatial frequency and yields curved, legible acoustic figures.
 */

export function chladniValue(x: number, y: number, m: number, n: number): number {
  const u = (x + 1) * 0.5;
  const v = (y + 1) * 0.5;
  const pu = Math.PI * u;
  const pv = Math.PI * v;
  return Math.cos(n * pu) * Math.cos(m * pv) + Math.cos(m * pu) * Math.cos(n * pv);
}

export function generateChladniSvgPath(
  m: number,
  n: number,
  size = 100,
  padding = 8,
  resolution = 44
): string {
  const usable = size - padding * 2;
  const grid: number[][] = Array.from({ length: resolution + 1 }, (_, iy) => {
    // Map SVG top (iy = 0) to plate y = +1 so contours match Three.js (+Y up) 1:1
    const y = 1 - (2 * iy) / resolution;
    return Array.from({ length: resolution + 1 }, (_, ix) => {
      const x = -1 + (2 * ix) / resolution;
      return chladniValue(x, y, m, n);
    });
  });

  const segments: string[] = [];

  const toScreen = (gx: number, gy: number): [number, number] => [
    padding + (gx / resolution) * usable,
    padding + (gy / resolution) * usable,
  ];

  const interp = (v0: number, v1: number): number => {
    const d = v1 - v0;
    if (Math.abs(d) < 1e-8) return 0.5;
    return Math.max(0, Math.min(1, -v0 / d));
  };

  for (let iy = 0; iy < resolution; iy++) {
    for (let ix = 0; ix < resolution; ix++) {
      const v00 = grid[iy][ix];
      const v10 = grid[iy][ix + 1];
      const v11 = grid[iy + 1][ix + 1];
      const v01 = grid[iy + 1][ix];

      const pts: [number, number][] = [];

      if ((v00 <= 0 && v10 > 0) || (v00 > 0 && v10 <= 0)) {
        pts.push(toScreen(ix + interp(v00, v10), iy));
      }
      if ((v10 <= 0 && v11 > 0) || (v10 > 0 && v11 <= 0)) {
        pts.push(toScreen(ix + 1, iy + interp(v10, v11)));
      }
      if ((v01 <= 0 && v11 > 0) || (v01 > 0 && v11 <= 0)) {
        pts.push(toScreen(ix + interp(v01, v11), iy + 1));
      }
      if ((v00 <= 0 && v01 > 0) || (v00 > 0 && v01 <= 0)) {
        pts.push(toScreen(ix, iy + interp(v00, v01)));
      }

      if (pts.length === 2) {
        segments.push(
          `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`
        );
      } else if (pts.length === 4) {
        const center = chladniValue(
          -1 + (2 * (ix + 0.5)) / resolution,
          1 - (2 * (iy + 0.5)) / resolution,
          m,
          n
        );
        const sameAsTopLeft = (center > 0) === (v00 > 0);
        if (sameAsTopLeft) {
          segments.push(
            `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}`
          );
          segments.push(
            `M${pts[2][0].toFixed(1)} ${pts[2][1].toFixed(1)}L${pts[3][0].toFixed(1)} ${pts[3][1].toFixed(1)}`
          );
        } else {
          segments.push(
            `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}L${pts[3][0].toFixed(1)} ${pts[3][1].toFixed(1)}`
          );
          segments.push(
            `M${pts[1][0].toFixed(1)} ${pts[1][1].toFixed(1)}L${pts[2][0].toFixed(1)} ${pts[2][1].toFixed(1)}`
          );
        }
      }
    }
  }

  return segments.join('');
}
