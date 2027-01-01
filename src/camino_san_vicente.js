import { sampleCatmullRom } from './river_course.js';

/**
 * Shared Camino de San Vicente centerline waypoints [x, z, hwL, hwR]
 * (entrance between C-26 wallRight & C-24 North facade -> eastern open mouth).
 */
export const CAMINO_SAN_VICENTE_WAYPOINTS = [
  // Entrance between C-26 wallRight & C-24 North facade (flush to walls)
  [59.8, -65.5, 2.5, 3.0],
  [63.8, -65.8, 2.3, 2.2],
  [68.0, -65.5, 2.4, 2.4],
  [72.5, -65.1, 3.1, 3.1],
  // Funneling ~30% narrower right past C-26 & C-24 into the walled country lane
  [76.8, -65.0, 2.15, 2.15],
  [81.5, -64.5, 1.50, 1.50],
  [86.5, -63.6, 1.45, 1.45],
  [91.8, -62.5, 1.45, 1.45],
  // Extended lane along blue route past P21_EastPasture NW corner & along the tan + green fields
  [102.0, -60.2, 1.45, 1.45],
  [113.0, -58.5, 1.45, 1.45],
  [124.0, -59.2, 1.45, 1.45],
  [134.0, -61.8, 1.45, 1.45],
  [146.0, -68.2, 1.45, 1.45],
  [158.0, -74.5, 1.45, 1.45],
  [170.0, -80.2, 1.45, 1.45],
  [182.0, -85.4, 1.45, 1.45],
  [187.5, -86.2, 1.45, 1.45],
  [198.0, -80.2, 1.45, 1.45],
  [211.0, -74.2, 1.45, 1.45],
  [224.0, -73.0, 1.45, 1.45],
  [237.0, -71.0, 1.45, 1.45],
  [248.0, -67.2, 1.45, 1.45],
  [256.0, -62.5, 1.40, 1.40],
  [262.5, -58.2, 1.15, 1.15],
];

const sampleCache = new Map();

export function getCaminoSanVicenteSamples(spacing = 1.0) {
  if (!sampleCache.has(spacing)) {
    sampleCache.set(spacing, sampleCatmullRom(CAMINO_SAN_VICENTE_WAYPOINTS, spacing));
  }
  return sampleCache.get(spacing);
}

/**
 * Returns { dist, side, hwL, hwR, hw, arcLen, segIdx, t } for the nearest
 * Camino de San Vicente segment inside its bounding box, or null.
 * `side > 0` is left/North; `side < 0` is right/South.
 */
export function queryCaminoSanVicente(x, z) {
  if (x < 50.0 || x > 275.0 || z < -98.0 || z > -46.0) return null;
  const samples = getCaminoSanVicenteSamples(1.0);

  let bestD2 = Infinity;
  let bestSegIdx = 0;
  let bestT = 0;
  let bestSide = 0;

  for (let i = 0; i < samples.length - 1; i++) {
    const a = samples[i].vals;
    const b = samples[i + 1].vals;
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const l2 = dx * dx + dz * dz || 1.0;
    const t = Math.max(0.0, Math.min(1.0, ((x - a[0]) * dx + (z - a[1]) * dz) / l2));
    const px = a[0] + t * dx;
    const pz = a[1] + t * dz;
    const ddx = x - px;
    const ddz = z - pz;
    const d2 = ddx * ddx + ddz * ddz;
    if (d2 < bestD2) {
      bestD2 = d2;
      bestSegIdx = i;
      bestT = t;
      const segLen = Math.sqrt(l2);
      bestSide = ddx * (dz / segLen) + ddz * (-dx / segLen);
    }
  }

  const a = samples[bestSegIdx].vals;
  const b = samples[bestSegIdx + 1].vals;
  const hwL = a[2] + bestT * (b[2] - a[2]);
  const hwR = a[3] + bestT * (b[3] - a[3]);
  const hw = bestSide >= 0 ? hwL : hwR;
  const arcLen = samples[bestSegIdx].arcLen + bestT * (samples[bestSegIdx + 1].arcLen - samples[bestSegIdx].arcLen);

  return {
    dist: Math.sqrt(bestD2),
    side: bestSide,
    hwL,
    hwR,
    hw,
    arcLen,
    segIdx: bestSegIdx,
    t: bestT,
  };
}

export function isOnCaminoSanVicente(x, z, margin = 0) {
  const q = queryCaminoSanVicente(x, z);
  return Boolean(q && q.dist < q.hw + margin);
}
