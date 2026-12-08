/**
 * Mathematical Chladni nodal contour generator for a square plate mapped to u, v in [0, 1].
 * Symmetric standing-wave equation: Z(u, v) = cos(n * pi * u) * cos(m * pi * v) + cos(m * pi * u) * cos(n * pi * v) = 0.
 * Chains adjacent marching-squares segments into compact polylines to keep inline SVG payloads small.
 */

export function chladniValue(x: number, y: number, m: number, n: number): number {
  const u = (x + 1) * 0.5;
  const v = (y + 1) * 0.5;
  const pu = Math.PI * u;
  const pv = Math.PI * v;
  return Math.cos(n * pu) * Math.cos(m * pv) + Math.cos(m * pu) * Math.cos(n * pv);
}

type Point = [number, number];

const fmt = (n: number): string => {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
};

const ptKey = (p: Point): string => `${Math.round(p[0] * 10)},${Math.round(p[1] * 10)}`;

export function generateChladniSvgPath(
  m: number,
  n: number,
  size = 100,
  padding = 8,
  resolution = 44
): string {
  const usable = size - padding * 2;
  const grid: number[][] = Array.from({ length: resolution + 1 }, (_, iy) => {
    // Map SVG top (iy = 0) to plate y = +1 so contours match WebGL (+Y up) 1:1
    const y = 1 - (2 * iy) / resolution;
    return Array.from({ length: resolution + 1 }, (_, ix) => {
      const x = -1 + (2 * ix) / resolution;
      return chladniValue(x, y, m, n);
    });
  });

  const rawSegments: [Point, Point][] = [];

  const toScreen = (gx: number, gy: number): Point => [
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

      const pts: Point[] = [];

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
        rawSegments.push([pts[0], pts[1]]);
      } else if (pts.length === 4) {
        const center = chladniValue(
          -1 + (2 * (ix + 0.5)) / resolution,
          1 - (2 * (iy + 0.5)) / resolution,
          m,
          n
        );
        const sameAsTopLeft = (center > 0) === (v00 > 0);
        if (sameAsTopLeft) {
          rawSegments.push([pts[0], pts[1]], [pts[2], pts[3]]);
        } else {
          rawSegments.push([pts[0], pts[3]], [pts[1], pts[2]]);
        }
      }
    }
  }

  // Chain segments sharing endpoints into polylines to cut SVG path bytes dramatically
  const adj = new Map<string, number[]>();
  const addAdj = (key: string, segIdx: number) => {
    const list = adj.get(key);
    if (list) list.push(segIdx);
    else adj.set(key, [segIdx]);
  };

  for (let i = 0; i < rawSegments.length; i++) {
    addAdj(ptKey(rawSegments[i][0]), i);
    addAdj(ptKey(rawSegments[i][1]), i);
  }

  const used = new Uint8Array(rawSegments.length);
  const paths: string[] = [];

  const extend = (chain: Point[], fromEnd: boolean) => {
    while (true) {
      const tip = fromEnd ? chain[chain.length - 1] : chain[0];
      const tipKey = ptKey(tip);
      const candidates = adj.get(tipKey);
      if (!candidates) break;
      let nextSeg = -1;
      for (let i = 0; i < candidates.length; i++) {
        if (!used[candidates[i]]) {
          nextSeg = candidates[i];
          break;
        }
      }
      if (nextSeg === -1) break;
      used[nextSeg] = 1;
      const [a, b] = rawSegments[nextSeg];
      const nextPt = ptKey(a) === tipKey ? b : a;
      if (fromEnd) chain.push(nextPt);
      else chain.unshift(nextPt);
    }
  };

  for (let i = 0; i < rawSegments.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const chain: Point[] = [rawSegments[i][0], rawSegments[i][1]];
    extend(chain, true);
    extend(chain, false);

    let d = `M${fmt(chain[0][0])} ${fmt(chain[0][1])}`;
    for (let j = 1; j < chain.length; j++) {
      d += `L${fmt(chain[j][0])} ${fmt(chain[j][1])}`;
    }
    paths.push(d);
  }

  return paths.join('');
}
