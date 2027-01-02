import { sampleCatmullRom } from './river_course.js';

/**
 * Wide, well-graded car-width compacted dirt road branching West from the South
 * end of stone street 2D ([-34.5, 92.8]), passing between C-25's lawn and C-33's
 * walnut tree, clearing C-32's terrace on the South, and climbing WNW ~434 m.
 * Each waypoint is [x, z, hwL, hwR].
 */
export const WEST_DIRT_TRACK_WAYPOINTS = [
  [-32.4, 91.6, 2.05, 2.05],
  [-35.2, 92.8, 2.05, 2.15],
  [-41.8, 92.3, 1.95, 1.95],
  [-49.5, 90.4, 1.90, 1.90],
  [-58.0, 90.8, 1.90, 1.90],
  [-66.5, 89.6, 1.85, 1.85],
  [-75.5, 86.5, 1.85, 1.85],
  [-85.0, 81.5, 1.85, 1.85],
  [-95.0, 76.2, 1.85, 1.85],
  [-105.0, 72.8, 1.85, 1.85],
  [-116.0, 72.0, 1.85, 1.85],
  [-128.0, 72.4, 1.85, 1.85],
  [-142.0, 71.8, 1.85, 1.85],
  [-158.0, 67.2, 1.85, 1.85],
  [-176.0, 61.2, 1.85, 1.85],
  [-196.0, 53.0, 1.85, 1.85],
  [-218.0, 43.2, 1.85, 1.85],
  [-242.0, 34.5, 1.85, 1.85],
  [-268.0, 24.5, 1.85, 1.85],
  [-296.0, 13.0, 1.85, 1.85],
  [-324.0, 1.5, 1.85, 1.85],
  [-348.0, -11.5, 1.85, 1.85],
  [-374.0, -19.5, 1.85, 1.85],
  [-404.0, -31.5, 1.80, 1.80],
  [-438.0, -47.0, 1.65, 1.65],
];

/**
 * Narrow pedestrian-only dirt footpath (~1.36 m wide) continuing South from
 * the fork mouth at [-34.4, 92.4] ~434 m along the PNOA mountain trail.
 * Each waypoint is [x, z, hwL, hwR].
 */
export const SOUTH_FOOTPATH_WAYPOINTS = [
  [-34.4, 92.4, 0.88, 0.88],
  [-34.8, 95.8, 0.72, 0.72],
  [-35.2, 101.5, 0.68, 0.68],
  [-35.2, 109.0, 0.68, 0.68],
  [-35.0, 117.5, 0.68, 0.68],
  [-35.6, 126.0, 0.68, 0.68],
  [-39.2, 134.5, 0.68, 0.68],
  [-43.5, 144.0, 0.68, 0.68],
  [-46.2, 154.0, 0.68, 0.68],
  [-49.5, 165.0, 0.68, 0.68],
  [-53.0, 177.5, 0.68, 0.68],
  [-56.2, 190.0, 0.68, 0.68],
  [-60.5, 203.0, 0.68, 0.68],
  [-66.5, 215.0, 0.68, 0.68],
  [-77.0, 227.0, 0.68, 0.68],
  [-85.0, 240.0, 0.68, 0.68],
  [-84.5, 255.0, 0.68, 0.68],
  [-91.0, 269.0, 0.68, 0.68],
  [-101.0, 281.0, 0.68, 0.68],
  [-118.0, 286.5, 0.68, 0.68],
  [-134.0, 290.5, 0.68, 0.68],
  [-141.0, 305.0, 0.68, 0.68],
  [-144.5, 326.0, 0.68, 0.68],
  [-148.0, 344.0, 0.68, 0.68],
  [-152.5, 355.0, 0.68, 0.68],
  [-157.0, 367.0, 0.68, 0.68],
  [-161.5, 376.5, 0.68, 0.68],
  [-168.5, 381.5, 0.68, 0.68],
  [-177.5, 387.5, 0.68, 0.68],
  [-183.5, 394.5, 0.68, 0.68],
  [-187.0, 405.0, 0.68, 0.68],
  [-189.0, 417.5, 0.68, 0.68],
  [-192.5, 430.5, 0.68, 0.68],
  [-196.0, 444.0, 0.68, 0.68],
  [-197.5, 456.0, 0.68, 0.68],
  [-201.0, 465.5, 0.68, 0.68],
  [-208.0, 474.0, 0.68, 0.68],
  [-217.5, 481.0, 0.68, 0.68],
  [-228.0, 487.5, 0.68, 0.68],
  [-238.5, 494.5, 0.68, 0.68],
  [-246.0, 499.5, 0.68, 0.68],
];

const CELL_SIZE = 20.0;

function createPathQuery(waypoints, bbox) {
  const sampleCache = new Map();
  let buckets = null;
  let indexedSamples = null;
  let totalLen = 0;

  function getSamples(spacing = 1.0) {
    if (!sampleCache.has(spacing)) {
      sampleCache.set(spacing, sampleCatmullRom(waypoints, spacing));
    }
    return sampleCache.get(spacing);
  }

  function ensureIndex() {
    if (buckets) return;
    indexedSamples = getSamples(1.0);
    totalLen = indexedSamples[indexedSamples.length - 1].arcLen;
    buckets = new Map();
    const pad = 12.0;
    for (let i = 0; i < indexedSamples.length - 1; i++) {
      const a = indexedSamples[i].vals;
      const b = indexedSamples[i + 1].vals;
      const minX = Math.floor((Math.min(a[0], b[0]) - pad) / CELL_SIZE);
      const maxX = Math.floor((Math.max(a[0], b[0]) + pad) / CELL_SIZE);
      const minZ = Math.floor((Math.min(a[1], b[1]) - pad) / CELL_SIZE);
      const maxZ = Math.floor((Math.max(a[1], b[1]) + pad) / CELL_SIZE);
      for (let gx = minX; gx <= maxX; gx++) {
        for (let gz = minZ; gz <= maxZ; gz++) {
          const key = `${gx},${gz}`;
          let list = buckets.get(key);
          if (!list) {
            list = [];
            buckets.set(key, list);
          }
          list.push(i);
        }
      }
    }
  }

  function query(x, z) {
    if (x < bbox.minX || x > bbox.maxX || z < bbox.minZ || z > bbox.maxZ) return null;
    ensureIndex();
    const key = `${Math.floor(x / CELL_SIZE)},${Math.floor(z / CELL_SIZE)}`;
    const segs = buckets.get(key);
    if (!segs) return null;

    let bestD2 = Infinity;
    let bestSegIdx = 0;
    let bestT = 0;
    let bestSide = 0;

    for (let k = 0; k < segs.length; k++) {
      const i = segs[k];
      const a = indexedSamples[i].vals;
      const b = indexedSamples[i + 1].vals;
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

    const a = indexedSamples[bestSegIdx].vals;
    const b = indexedSamples[bestSegIdx + 1].vals;
    const hwL = a[2] + bestT * (b[2] - a[2]);
    const hwR = a[3] + bestT * (b[3] - a[3]);
    const hw = bestSide >= 0 ? hwL : hwR;
    const arcLen =
      indexedSamples[bestSegIdx].arcLen +
      bestT * (indexedSamples[bestSegIdx + 1].arcLen - indexedSamples[bestSegIdx].arcLen);

    return {
      dist: Math.sqrt(bestD2),
      side: bestSide,
      hwL,
      hwR,
      hw,
      arcLen,
      totalLen,
      segIdx: bestSegIdx,
      t: bestT,
    };
  }

  return { getSamples, query };
}

const westPath = createPathQuery(WEST_DIRT_TRACK_WAYPOINTS, {
  minX: -452.0,
  maxX: -24.0,
  minZ: -60.0,
  maxZ: 106.0,
});

const southPath = createPathQuery(SOUTH_FOOTPATH_WAYPOINTS, {
  minX: -260.0,
  maxX: -24.0,
  minZ: 86.0,
  maxZ: 506.0,
});

export function getWestDirtTrackSamples(spacing = 1.0) {
  return westPath.getSamples(spacing);
}

export function getSouthFootpathSamples(spacing = 1.0) {
  return southPath.getSamples(spacing);
}

export function queryWestDirtTrack(x, z) {
  return westPath.query(x, z);
}

export function querySouthFootpath(x, z) {
  return southPath.query(x, z);
}

export function isOnWestDirtTrack(x, z, margin = 0) {
  const q = queryWestDirtTrack(x, z);
  return Boolean(q && q.dist < q.hw + margin);
}

export function isOnSouthFootpath(x, z, margin = 0) {
  const q = querySouthFootpath(x, z);
  return Boolean(q && q.dist < q.hw + margin);
}

export function isOnSouthPaths(x, z, westMargin = 2.4, southMargin = 1.8) {
  return isOnWestDirtTrack(x, z, westMargin) || isOnSouthFootpath(x, z, southMargin);
}
