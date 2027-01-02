import * as THREE from 'three';
import { registerCollisionPoly } from './houses/helpers.js';
import { sampleCatmullRom } from './river_course.js';
import { querySouthFootpath, isOnSouthPaths } from './south_paths.js';

/**
 * Shallow rocky Pyrenean ravine ("barranco con muy poca agua, agua entre piedras")
 * fed by a near-vertical waterfall plunging into a rocky pool behind the South village
 * edge ([-16.5, 107.6]), following the deepest DEM valley floor East between the
 * agricultural fields, passing beneath 1A-Riverbank-East through a masonry culvert,
 * and draining into Río Ara.
 *
 * Waypoints ordered upstream (SW) -> downstream (NE -> Río Ara):
 * [x, z, halfBedW, halfWaterW]
 */
export const BARRANCO_WAYPOINTS = [
  [-16.5, 107.6, 2.05, 1.20],
  [-15.6, 104.2, 1.78, 0.78],
  [-13.8, 100.6, 1.68, 0.64],
  [-10.0,  98.2, 1.68, 0.62],
  [ -2.0,  97.5, 1.70, 0.64],
  [  7.0,  96.8, 1.72, 0.65],
  [ 16.5,  94.8, 1.75, 0.66],
  [ 26.5,  92.5, 1.78, 0.68],
  [ 36.5,  89.6, 1.80, 0.69],
  [ 46.5,  87.4, 1.82, 0.70],
  [ 56.5,  85.8, 1.82, 0.70],
  [ 66.5,  87.4, 1.84, 0.71],
  [ 78.0,  88.0, 1.85, 0.72],
  [ 90.0,  88.0, 1.85, 0.72],
  [102.5,  87.6, 1.86, 0.73],
  [115.5,  87.8, 1.88, 0.74],
  [128.5,  83.5, 1.95, 0.78],
  [138.0,  75.0, 2.05, 0.84],
  [143.5,  65.0, 2.15, 0.88],
  [146.5,  55.0, 2.15, 0.90],
  [149.0,  45.0, 2.15, 0.90],
  [151.5,  36.0, 2.10, 0.88],
  [156.5,  27.5, 2.15, 0.90],
  [166.5,  21.5, 2.25, 0.95],
  [179.0,  17.0, 2.30, 0.98],
  [194.0,  12.5, 2.25, 0.96],
  [210.0,   9.5, 2.30, 1.00],
  [225.0,   7.5, 2.35, 1.02],
  [238.5,   5.5, 2.40, 1.05],
  [245.5,   0.0, 2.35, 1.02],
  [249.5,  -9.0, 2.35, 1.02],
  [254.0, -18.5, 2.35, 1.02],
  [259.0, -27.5, 2.35, 1.02],
  [266.0, -35.5, 2.35, 1.00],
  [275.0, -43.5, 2.30, 0.98],
  [284.5, -50.5, 2.25, 0.96],
  [292.5, -58.5, 2.10, 0.92],
  [301.65, -60.5, 1.55, 0.82],
  [310.5, -62.0, 2.15, 0.95],
  [322.0, -64.5, 2.35, 1.04],
  [336.0, -66.0, 2.45, 1.08],
  [352.0, -68.0, 2.50, 1.10],
  [370.0, -70.0, 2.55, 1.12],
  [388.0, -72.0, 2.65, 1.18],
  [400.0, -73.5, 2.80, 1.25],
];

/**
 * Upstream continuation of the rocky barranco South of BARRANCO_WATERFALL along
 * the deepest IGN DEM thalweg, staying clear of the South pedestrian footpath.
 *
 * Waypoints ordered upstream (South) -> downstream (waterfall feeder mouth):
 * [x, z, halfBedW, halfWaterW]
 */
export const UPPER_BARRANCO_WAYPOINTS = [
  [-176.5, 492.0, 1.42, 0.50],
  [-178.5, 480.0, 1.45, 0.52],
  [-173.0, 469.0, 1.48, 0.54],
  [-164.5, 458.0, 1.50, 0.55],
  [-162.5, 445.0, 1.52, 0.56],
  [-158.5, 432.0, 1.55, 0.57],
  [-158.0, 419.0, 1.55, 0.57],
  [-156.0, 407.0, 1.58, 0.58],
  [-146.5, 402.0, 1.60, 0.59],
  [-134.0, 402.5, 1.60, 0.59],
  [-120.5, 399.5, 1.62, 0.60],
  [-108.5, 394.0, 1.62, 0.60],
  [-99.0,  386.0, 1.65, 0.61],
  [-93.2,  376.0, 1.65, 0.61],
  [-93.0,  364.0, 1.65, 0.61],
  [-98.0,  353.0, 1.66, 0.62],
  [-102.5, 341.0, 1.68, 0.62],
  [-100.5, 330.0, 1.68, 0.62],
  [-98.0,  317.0, 1.68, 0.63],
  [-96.5,  304.0, 1.70, 0.63],
  [-89.5,  292.0, 1.70, 0.64],
  [-83.0,  281.0, 1.72, 0.64],
  [-75.5,  270.0, 1.72, 0.64],
  [-70.0,  259.0, 1.72, 0.64],
  [-73.5,  248.0, 1.70, 0.63],
  [-75.8,  237.5, 1.60, 0.59],
  [-69.8,  228.5, 1.56, 0.57],
  [-62.8,  218.5, 1.64, 0.61],
  [-55.0,  209.0, 1.68, 0.63],
  [-52.0,  198.0, 1.70, 0.64],
  [-48.0,  186.0, 1.70, 0.64],
  [-46.2,  175.0, 1.60, 0.59],
  [-43.8,  164.0, 1.60, 0.59],
  [-39.5,  154.0, 1.66, 0.62],
  [-31.0,  146.0, 1.70, 0.64],
  [-22.5,  138.0, 1.72, 0.65],
  [-17.6,  129.0, 1.70, 0.64],
  [-17.4,  120.5, 1.64, 0.61],
  [-17.1,  113.8, 1.55, 0.63],
];

export const BARRANCO_CULVERT = {
  x: 301.65,
  z: -60.50,
  roadTanX: 0.138,
  roadTanZ: 0.990,
  crossX: 0.990,
  crossZ: -0.138,
  roadHalfW: 2.15,
  headwallOffset: 2.46,
  floorY: -10.15,
};

export const BARRANCO_WATERFALL = {
  centerX: -16.6,
  baseZ: 108.0,
  lipZ: 109.15,
  backZ: 114.6,
  poolX: -16.5,
  poolZ: 106.8,
  poolWaterY: 8.96,
  lipY: 15.55,
  crestY: 16.45,
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

const sampleCache = new Map();

export function getBarrancoSamples(spacing = 1.5) {
  if (!sampleCache.has(spacing)) {
    sampleCache.set(spacing, sampleCatmullRom(BARRANCO_WAYPOINTS, spacing));
  }
  return sampleCache.get(spacing);
}

const CELL_SIZE = 16.0;
let spatialBuckets = null;
let spatialSamples = null;
let spatialTotalLen = 0;

function ensureSpatialIndex() {
  if (spatialBuckets) return;
  spatialSamples = getBarrancoSamples(1.5);
  spatialTotalLen = spatialSamples[spatialSamples.length - 1].arcLen;
  spatialBuckets = new Map();
  for (let i = 0; i < spatialSamples.length - 1; i++) {
    const a = spatialSamples[i].vals;
    const b = spatialSamples[i + 1].vals;
    const minCx = Math.floor(Math.min(a[0], b[0]) / CELL_SIZE) - 1;
    const maxCx = Math.floor(Math.max(a[0], b[0]) / CELL_SIZE) + 1;
    const minCz = Math.floor(Math.min(a[1], b[1]) / CELL_SIZE) - 1;
    const maxCz = Math.floor(Math.max(a[1], b[1]) / CELL_SIZE) + 1;
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = `${cx},${cz}`;
        let list = spatialBuckets.get(key);
        if (!list) {
          list = [];
          spatialBuckets.set(key, list);
        }
        list.push(i);
      }
    }
  }
}

/**
 * Fast spatial-bucketed lookup returning distance, signed lateral offset,
 * channel widths, arc length, segment index/t, tangent, and total length, or null.
 */
export function queryBarranco(x, z) {
  if (x < -30.0 || x > 412.0 || z < -84.0 || z > 128.0) return null;
  ensureSpatialIndex();
  const cx = Math.floor(x / CELL_SIZE);
  const cz = Math.floor(z / CELL_SIZE);
  const idxs = spatialBuckets.get(`${cx},${cz}`);
  if (!idxs) return null;

  let bestD2 = Infinity;
  let bestSigned = 0;
  let bestBedHw = 2.0;
  let bestWaterHw = 0.9;
  let bestArcLen = 0;
  let bestSegIdx = 0;
  let bestT = 0;
  let bestTx = 1;
  let bestTz = 0;

  for (let k = 0; k < idxs.length; k++) {
    const i = idxs[k];
    const sA = spatialSamples[i];
    const sB = spatialSamples[i + 1];
    const a = sA.vals;
    const b = sB.vals;
    const abx = b[0] - a[0];
    const abz = b[1] - a[1];
    const l2 = abx * abx + abz * abz || 1.0;
    const t = Math.max(0.0, Math.min(1.0, ((x - a[0]) * abx + (z - a[1]) * abz) / l2));
    const px = a[0] + t * abx;
    const pz = a[1] + t * abz;
    const dx = x - px;
    const dz = z - pz;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestD2) {
      const segLen = Math.sqrt(l2);
      const tx = abx / segLen;
      const tz = abz / segLen;
      // Right-hand perpendicular in XZ (+X East, +Z South): (-tz, tx)
      const signed = dx * -tz + dz * tx;
      bestD2 = d2;
      bestSigned = signed;
      bestBedHw = a[2] + t * (b[2] - a[2]);
      bestWaterHw = a[3] + t * (b[3] - a[3]);
      bestArcLen = sA.arcLen + t * (sB.arcLen - sA.arcLen);
      bestSegIdx = i;
      bestT = t;
      bestTx = tx;
      bestTz = tz;
    }
  }

  return {
    dist: Math.sqrt(bestD2),
    signedDist: bestSigned,
    bedHw: bestBedHw,
    waterHw: bestWaterHw,
    arcLen: bestArcLen,
    segIdx: bestSegIdx,
    t: bestT,
    tx: bestTx,
    tz: bestTz,
    totalLen: spatialTotalLen,
  };
}

const upperSampleCache = new Map();

export function getUpperBarrancoSamples(spacing = 1.5) {
  if (!upperSampleCache.has(spacing)) {
    upperSampleCache.set(spacing, sampleCatmullRom(UPPER_BARRANCO_WAYPOINTS, spacing));
  }
  return upperSampleCache.get(spacing);
}

let upperSpatialBuckets = null;
let upperSpatialSamples = null;
let upperSpatialTotalLen = 0;

function ensureUpperSpatialIndex() {
  if (upperSpatialBuckets) return;
  upperSpatialSamples = getUpperBarrancoSamples(1.5);
  upperSpatialTotalLen = upperSpatialSamples[upperSpatialSamples.length - 1].arcLen;
  upperSpatialBuckets = new Map();
  for (let i = 0; i < upperSpatialSamples.length - 1; i++) {
    const a = upperSpatialSamples[i].vals;
    const b = upperSpatialSamples[i + 1].vals;
    const minCx = Math.floor(Math.min(a[0], b[0]) / CELL_SIZE) - 1;
    const maxCx = Math.floor(Math.max(a[0], b[0]) / CELL_SIZE) + 1;
    const minCz = Math.floor(Math.min(a[1], b[1]) / CELL_SIZE) - 1;
    const maxCz = Math.floor(Math.max(a[1], b[1]) / CELL_SIZE) + 1;
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cz = minCz; cz <= maxCz; cz++) {
        const key = `${cx},${cz}`;
        let list = upperSpatialBuckets.get(key);
        if (!list) {
          list = [];
          upperSpatialBuckets.set(key, list);
        }
        list.push(i);
      }
    }
  }
}

/**
 * Fast spatial-bucketed lookup along the upstream South barranco extension.
 */
export function queryUpperBarranco(x, z) {
  if (x < -198.0 || x > -4.0 || z < 108.0 || z > 500.0) return null;
  ensureUpperSpatialIndex();
  const cx = Math.floor(x / CELL_SIZE);
  const cz = Math.floor(z / CELL_SIZE);
  const idxs = upperSpatialBuckets.get(`${cx},${cz}`);
  if (!idxs) return null;

  let bestD2 = Infinity;
  let bestSigned = 0;
  let bestBedHw = 1.6;
  let bestWaterHw = 0.6;
  let bestArcLen = 0;
  let bestSegIdx = 0;
  let bestT = 0;
  let bestTx = 0;
  let bestTz = -1;

  for (let k = 0; k < idxs.length; k++) {
    const i = idxs[k];
    const sA = upperSpatialSamples[i];
    const sB = upperSpatialSamples[i + 1];
    const a = sA.vals;
    const b = sB.vals;
    const abx = b[0] - a[0];
    const abz = b[1] - a[1];
    const l2 = abx * abx + abz * abz || 1.0;
    const t = Math.max(0.0, Math.min(1.0, ((x - a[0]) * abx + (z - a[1]) * abz) / l2));
    const px = a[0] + t * abx;
    const pz = a[1] + t * abz;
    const dx = x - px;
    const dz = z - pz;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestD2) {
      const segLen = Math.sqrt(l2);
      const tx = abx / segLen;
      const tz = abz / segLen;
      // Right-hand perpendicular in XZ (+X East, +Z South): (-tz, tx)
      const signed = dx * -tz + dz * tx;
      bestD2 = d2;
      bestSigned = signed;
      bestBedHw = a[2] + t * (b[2] - a[2]);
      bestWaterHw = a[3] + t * (b[3] - a[3]);
      bestArcLen = sA.arcLen + t * (sB.arcLen - sA.arcLen);
      bestSegIdx = i;
      bestT = t;
      bestTx = tx;
      bestTz = tz;
    }
  }

  return {
    dist: Math.sqrt(bestD2),
    signedDist: bestSigned,
    bedHw: bestBedHw,
    waterHw: bestWaterHw,
    arcLen: bestArcLen,
    segIdx: bestSegIdx,
    t: bestT,
    tx: bestTx,
    tz: bestTz,
    totalLen: upperSpatialTotalLen,
  };
}

export function isInBarranco(x, z, margin = 0) {
  const q = queryBarranco(x, z);
  if (q && q.dist < q.bedHw + margin) return true;
  const uq = queryUpperBarranco(x, z);
  return Boolean(uq && uq.dist < uq.bedHw + margin);
}

/**
 * Sample position, unit tangent, right-hand normal, widths, and arcLen along a pre-sampled list.
 */
function interpolateSample(samples, s) {
  const total = samples[samples.length - 1].arcLen;
  const clamped = Math.max(0, Math.min(total, s));
  let lo = 0;
  let hi = samples.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (samples[mid].arcLen <= clamped) lo = mid;
    else hi = mid;
  }
  const a = samples[lo];
  const b = samples[hi];
  const span = Math.max(1e-6, b.arcLen - a.arcLen);
  const f = (clamped - a.arcLen) / span;
  const x = a.vals[0] + (b.vals[0] - a.vals[0]) * f;
  const z = a.vals[1] + (b.vals[1] - a.vals[1]) * f;
  const bedHw = a.vals[2] + (b.vals[2] - a.vals[2]) * f;
  const waterHw = a.vals[3] + (b.vals[3] - a.vals[3]) * f;

  const pPrev = samples[Math.max(0, lo - 1)].vals;
  const pNext = samples[Math.min(samples.length - 1, hi + 1)].vals;
  const dx = pNext[0] - pPrev[0];
  const dz = pNext[1] - pPrev[1];
  const len = Math.hypot(dx, dz) || 1.0;
  const tx = dx / len;
  const tz = dz / len;
  const nx = -tz;
  const nz = tx;

  return { x, z, bedHw, waterHw, tx, tz, nx, nz, arcLen: clamped };
}

function createStreamBedMaterial() {
  const rng = mulberry32(481209);
  const sz = 512;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Dry pale grey-buff limestone gravel base along outer margins
  ctx.fillStyle = '#a39c8e';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#787878';
  bctx.fillRect(0, 0, sz, sz);

  // Damp dark-slate/olive center trough (u in 0.25..0.75)
  const dampGrad = ctx.createLinearGradient(0, 0, sz, 0);
  dampGrad.addColorStop(0.0, 'rgba(164, 156, 140, 0.0)');
  dampGrad.addColorStop(0.18, 'rgba(148, 142, 128, 0.32)');
  dampGrad.addColorStop(0.32, 'rgba(84, 86, 78, 0.78)');
  dampGrad.addColorStop(0.50, 'rgba(66, 71, 64, 0.90)');
  dampGrad.addColorStop(0.68, 'rgba(84, 86, 78, 0.78)');
  dampGrad.addColorStop(0.82, 'rgba(148, 142, 128, 0.32)');
  dampGrad.addColorStop(1.0, 'rgba(164, 156, 140, 0.0)');
  ctx.fillStyle = dampGrad;
  ctx.fillRect(0, 0, sz, sz);

  // Fine sand/silt mottling wrapped along V
  const siltCols = [
    'rgba(122, 118, 106, 0.26)',
    'rgba(82, 84, 74, 0.26)',
    'rgba(168, 160, 144, 0.24)',
    'rgba(96, 99, 86, 0.22)',
  ];
  for (let i = 0; i < 220; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rx = 8 + rng() * 24;
    const ry = 8 + rng() * 26;
    const col = siltCols[Math.floor(rng() * siltCols.length)];
    for (const oy of [-sz, 0, sz]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(px, py + oy, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Dense multi-toned Pyrenean river cobbles & gravel pebbles wrapped seamlessly along V
  const dryTones = ['#b8b0a1', '#c7bfb0', '#9f998c', '#8e8a7f', '#afa796'];
  const wetTones = ['#585d55', '#686b62', '#7c7a70', '#4d524c', '#8a867a'];
  for (let i = 0; i < 1650; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const u = px / sz;
    const isWet = u > 0.28 && u < 0.72;
    const palette = isWet ? wetTones : dryTones;
    const fill = palette[Math.floor(rng() * palette.length)];
    const rx = 2.4 + rng() * (rng() > 0.85 ? 9.5 : 5.2);
    const ry = rx * (0.62 + rng() * 0.55);
    const rot = rng() * Math.PI;
    const bv = Math.floor(105 + rng() * 115);

    for (const oy of [-sz, 0, sz]) {
      ctx.save();
      ctx.translate(px, py + oy);
      ctx.rotate(rot);
      ctx.fillStyle = 'rgba(28, 30, 26, 0.34)';
      ctx.beginPath();
      ctx.ellipse(1.0, 1.2, rx * 1.03, ry * 1.03, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      bctx.save();
      bctx.translate(px, py + oy);
      bctx.rotate(rot);
      bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bctx.beginPath();
      bctx.ellipse(0, 0, rx * 0.94, ry * 0.94, 0, 0, Math.PI * 2);
      bctx.fill();
      bctx.restore();
    }
  }

  // Feathered horizontal shoreline alpha so bed edges melt naturally into grass/soil
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const alphaGrad = ctx.createLinearGradient(0, 0, sz, 0);
  alphaGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
  alphaGrad.addColorStop(0.14, 'rgba(0,0,0,1)');
  alphaGrad.addColorStop(0.86, 'rgba(0,0,0,1)');
  alphaGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = alphaGrad;
  ctx.fillRect(0, 0, sz, sz);
  ctx.restore();

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.ClampToEdgeWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.ClampToEdgeWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.085,
    roughness: 0.92,
    metalness: 0.02,
    transparent: true,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });
}

function createShallowWaterMaterials() {
  const rng = mulberry32(662417);
  const sz = 512;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Crystal-clear pale mountain trickle base
  ctx.fillStyle = '#5ca09c';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);

  // Subtle submerged olive/cool-teal variation wrapped seamlessly along V
  const tints = [
    'rgba(70, 128, 122, 0.30)',
    'rgba(116, 174, 168, 0.24)',
    'rgba(58, 108, 102, 0.28)',
    'rgba(138, 188, 182, 0.20)',
  ];
  for (let i = 0; i < 140; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rx = 16 + rng() * 34;
    const ry = rx * (1.2 + rng() * 1.4);
    const col = tints[Math.floor(rng() * tints.length)];
    for (const oy of [-sz, 0, sz]) {
      ctx.save();
      ctx.translate(px, py + oy);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
      grad.addColorStop(0, col);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Delicate downstream ripples & foam threads around submerged stones
  for (let i = 0; i < 280; i++) {
    const sx = 32 + rng() * (sz - 64);
    const sy = rng() * sz;
    const len = 24 + rng() * 82;
    const w = 1.0 + rng() * 2.8;
    const foam = rng() > 0.65;
    ctx.fillStyle = foam ? 'rgba(240, 250, 250, 0.42)' : 'rgba(135, 198, 194, 0.24)';
    bctx.fillStyle = foam ? 'rgba(210, 210, 210, 0.36)' : 'rgba(150, 150, 150, 0.25)';
    for (const oy of [-sz, 0, sz]) {
      ctx.beginPath();
      ctx.ellipse(sx, sy + oy, w * 0.5, len * 0.5, (rng() - 0.5) * 0.14, 0, Math.PI * 2);
      ctx.fill();
      bctx.beginPath();
      bctx.ellipse(sx, sy + oy, w * 0.65, len * 0.5, 0, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  // Tiny white micro-riffles (agua entre piedras)
  for (let i = 0; i < 160; i++) {
    const rx = 50 + rng() * (sz - 100);
    const ry = rng() * sz;
    const w = 2.0 + rng() * 7.5;
    const h = 4.0 + rng() * 14.0;
    ctx.fillStyle = 'rgba(246, 253, 253, 0.48)';
    for (const oy of [-sz, 0, sz]) {
      ctx.beginPath();
      ctx.ellipse(rx, ry + oy, w * 0.5, h * 0.5, (rng() - 0.5) * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Soft organic feathered edge alpha
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const edgeGrad = ctx.createLinearGradient(0, 0, sz, 0);
  edgeGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
  edgeGrad.addColorStop(0.06, 'rgba(0,0,0,0)');
  edgeGrad.addColorStop(0.22, 'rgba(0,0,0,1)');
  edgeGrad.addColorStop(0.78, 'rgba(0,0,0,1)');
  edgeGrad.addColorStop(0.94, 'rgba(0,0,0,0)');
  edgeGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, sz, sz);
  ctx.restore();

  const waterTex = new THREE.CanvasTexture(c);
  waterTex.colorSpace = THREE.SRGBColorSpace;
  waterTex.wrapS = THREE.ClampToEdgeWrapping;
  waterTex.wrapT = THREE.RepeatWrapping;
  waterTex.anisotropy = 8;

  const waterBump = new THREE.CanvasTexture(b);
  waterBump.wrapS = THREE.RepeatWrapping;
  waterBump.wrapT = THREE.RepeatWrapping;

  const mat = new THREE.MeshStandardMaterial({
    map: waterTex,
    bumpMap: waterBump,
    bumpScale: 0.055,
    roughness: 0.08,
    metalness: 0.14,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    side: THREE.DoubleSide,
  });

  return { mat, waterTex, waterBump };
}

function createLimestoneRockMaterial(useVertexColors = false) {
  const rng = mulberry32(useVertexColors ? 441819 : 441899);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Neutral bright limestone base so vertexColors / instanceColor tint accurately
  ctx.fillStyle = '#e5e2dc';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);

  // Subtle weathered mottling & pale lichen patches
  const patches = [
    'rgba(182, 178, 168, 0.30)',
    'rgba(246, 244, 238, 0.28)',
    'rgba(154, 152, 142, 0.26)',
    'rgba(164, 172, 148, 0.16)',
  ];
  for (let i = 0; i < 120; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rx = 8 + rng() * 24;
    const ry = 6 + rng() * 18;
    const col = patches[Math.floor(rng() * patches.length)];
    for (const ox of [-sz, 0, sz]) {
      for (const oy of [-sz, 0, sz]) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(px + ox, py + oy, rx, ry, rng() * Math.PI, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Fine mineral grain speckles
  for (let i = 0; i < 2400; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const dark = rng() > 0.45;
    ctx.fillStyle = dark
      ? `rgba(72, 70, 64, ${0.08 + rng() * 0.14})`
      : `rgba(255, 253, 248, ${0.09 + rng() * 0.14})`;
    ctx.fillRect(gx, gy, 1.8, 1.8);
    const bv = Math.floor(80 + rng() * 96);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(gx, gy, 2.0, 2.0);
  }

  // Subtle limestone bedding micro-fissures
  for (let i = 0; i < 28; i++) {
    let fx = rng() * sz;
    let fy = rng() * sz;
    ctx.strokeStyle = `rgba(68, 66, 60, ${0.14 + rng() * 0.14})`;
    ctx.lineWidth = 0.8 + rng() * 0.9;
    bctx.strokeStyle = 'rgba(42, 42, 42, 0.45)';
    bctx.lineWidth = 1.2;
    ctx.beginPath();
    bctx.beginPath();
    ctx.moveTo(fx, fy);
    bctx.moveTo(fx, fy);
    const steps = 4 + Math.floor(rng() * 5);
    for (let s = 0; s < steps; s++) {
      fx += 6 + rng() * 14;
      fy += (rng() - 0.5) * 8;
      ctx.lineTo(fx, fy);
      bctx.lineTo(fx, fy);
    }
    ctx.stroke();
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map,
    bumpMap,
    bumpScale: 0.055,
    vertexColors: useVertexColors,
    roughness: 0.88,
    metalness: 0.02,
    flatShading: false,
  });
}

function createCulvertMasonryMaterial(seed, baseHex, stones, mortarHex, opts = {}) {
  const rng = mulberry32(seed);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#404040';
  bctx.fillRect(0, 0, sz, sz);

  // Irregular Sobrarbe limestone ashlar/rubble courses
  const rows = opts.rows ?? 8;
  const rowH = sz / rows;
  for (let r = 0; r < rows; r++) {
    let x = -rng() * 18;
    while (x < sz) {
      const w = 22 + rng() * 34;
      const h = rowH - 3 - rng() * 2;
      const col = stones[Math.floor(rng() * stones.length)];
      const bv = Math.floor(145 + rng() * 75);
      for (const ox of [-sz, 0, sz]) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect(x + ox + 1.5, r * rowH + 1.5, w - 3, h, 3);
        ctx.fill();

        bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
        bctx.beginPath();
        bctx.roundRect(x + ox + 1.5, r * rowH + 1.5, w - 3, h, 3);
        bctx.fill();
      }
      x += w;
    }
  }

  // Vertical dampness/moss streaks
  for (let i = 0; i < (opts.streaks ?? 16); i++) {
    const sx = rng() * sz;
    const sw = 4 + rng() * 10;
    const g = ctx.createLinearGradient(0, 0, 0, sz);
    g.addColorStop(0.0, 'rgba(62, 68, 52, 0.22)');
    g.addColorStop(0.55, 'rgba(62, 66, 54, 0.12)');
    g.addColorStop(1.0, 'rgba(42, 50, 38, 0.34)');
    ctx.fillStyle = g;
    ctx.fillRect(sx, 0, sw, sz);
  }

  // Fine mineral grain
  for (let i = 0; i < 1200; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const v = rng() > 0.5 ? 255 : 25;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.05 + rng() * 0.06})`;
    ctx.fillRect(gx, gy, 1.5, 1.5);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: opts.bumpScale ?? 0.075,
    roughness: opts.roughness ?? 0.92,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
}

function createConcreteCapMaterial() {
  const rng = mulberry32(319871);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  ctx.fillStyle = '#9d988e';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);

  const stains = [
    'rgba(74, 72, 64, 0.22)',
    'rgba(176, 170, 158, 0.22)',
    'rgba(88, 92, 74, 0.16)',
  ];
  for (let i = 0; i < 90; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const r = 8 + rng() * 26;
    ctx.fillStyle = stains[Math.floor(rng() * stains.length)];
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 1600; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const v = rng() > 0.5 ? 250 : 35;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.06 + rng() * 0.07})`;
    ctx.fillRect(gx, gy, 1.5, 1.5);
    const bv = Math.floor(96 + rng() * 64);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(gx, gy, 1.8, 1.8);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.05,
    roughness: 0.89,
    metalness: 0.02,
  });
}

function buildBedRibbon(samples, sStart, sEnd, totalLen, getBarrancoBedY, getElevation, culvertArcLen, mat, opts = {}) {
  const step = 1.2;
  const crossSegs = opts.crossSegs ?? 8;
  const insideCulvert = Boolean(opts.insideCulvert);
  const sList = [];
  for (let s = sStart; s < sEnd; s += step) sList.push(s);
  sList.push(sEnd);

  const verts = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < sList.length; i++) {
    const s = sList[i];
    const sp = interpolateSample(samples, s);
    const bedY = getBarrancoBedY(sp.x, sp.z);
    // Open bowl-shaped plunge pool at upstream start (s < 5.5), gentle fade at river mouth
    const poolT = s < 5.5 ? 1.0 - Math.min(1, s / 5.5) : 0;
    const poolSmooth = poolT * poolT * (3 - 2 * poolT);
    let endDrop = 0;
    if (s > totalLen - 4.0) endDrop = ((s - (totalLen - 4.0)) / 4.0) * 0.08;

    const hw = insideCulvert ? 1.05 : sp.bedHw;
    const drapeBanks = !insideCulvert && Math.abs(s - culvertArcLen) > 2.4;
    for (let j = 0; j <= crossSegs; j++) {
      const u = j / crossSegs;
      const lat = (u - 0.5) * 2.0 * hw;
      const px = sp.x + sp.nx * lat;
      const pz = sp.z + sp.nz * lat;
      const absFrac = Math.abs(u - 0.5) * 2.0; // 0 center -> 1 edge
      let y;
      if (insideCulvert) {
        y = bedY - 0.01;
      } else {
        const poolBowl = poolSmooth * 0.24 * (1.0 - absFrac * absFrac);
        const bedH = bedY + 0.045 + absFrac * absFrac * 0.135 - poolBowl - endDrop;
        if (drapeBanks && absFrac > 0.32) {
          const surfH = Math.min(getElevation(px, pz) + 0.045, bedH + 0.35);
          const b = Math.min(1, (absFrac - 0.32) / 0.42) * (1.0 - poolSmooth * 0.85);
          y = Math.max(bedH, bedH + (surfH - bedH) * b);
        } else {
          y = bedH;
        }
      }
      verts.push(px, y, pz);
      uvs.push(u, s / 6.0);
    }
  }

  const stride = crossSegs + 1;
  for (let i = 0; i < sList.length - 1; i++) {
    for (let j = 0; j < crossSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeBoundingBox();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  if (opts.name) mesh.name = opts.name;
  if (opts.walkable) mesh.userData.isWalkableGround = true;
  return mesh;
}

function buildWaterRibbon(samples, totalLen, culvertArcLen, getBarrancoBedY, mat) {
  const step = 1.2;
  const crossSegs = 4;
  const sList = [];
  for (let s = 0; s < totalLen; s += step) sList.push(s);
  sList.push(totalLen);

  const verts = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < sList.length; i++) {
    const s = sList[i];
    const sp = interpolateSample(samples, s);
    const bedY = getBarrancoBedY(sp.x, sp.z);
    // Subtle organic braiding along the rocky trickle, narrowed inside the culvert barrel
    const inCulv = Math.abs(s - culvertArcLen) < 3.0;
    const poolLift = s < 5.0 ? (1.0 - s / 5.0) * 0.015 : 0;
    const wMod = 0.85 + 0.22 * Math.sin(s * 0.23) + 0.12 * Math.cos(s * 0.51);
    const shift = inCulv ? 0 : Math.sin(s * 0.19) * 0.20;
    const waterHw = inCulv ? 0.72 : sp.waterHw * 0.88 * wMod;
    const waterY = bedY + 0.095 + poolLift;

    for (let j = 0; j <= crossSegs; j++) {
      const u = j / crossSegs;
      const lat = shift + (u - 0.5) * 2.0 * waterHw;
      verts.push(sp.x + sp.nx * lat, waterY, sp.z + sp.nz * lat);
      uvs.push(u, s / 4.2);
    }
  }

  const stride = crossSegs + 1;
  for (let i = 0; i < sList.length - 1; i++) {
    for (let j = 0; j < crossSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'barranco_water';
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  return mesh;
}

/**
 * Creates a single merged BufferGeometry (with position, normal, color) containing
 * flat-topped Pyrenean limestone stepping stones spanning the shallow stream.
 */
function buildSteppingStonesMesh(samples, totalLen, culvertArcLen, getBarrancoBedY) {
  const rng = mulberry32(204917);
  const topPalette = [
    new THREE.Color(0xc2bbb0),
    new THREE.Color(0xb4aea1),
    new THREE.Color(0xa19e95),
    new THREE.Color(0xc9c2b4),
  ];
  const wetBaseCol = new THREE.Color(0x52574f);
  const tmpCol = new THREE.Color();

  const stoneSpecs = [];

  const pushStone = (sPos, lat, rx, ry, rz, targetTopAboveBed) => {
    const stS = Math.max(4.8, Math.min(totalLen - 2.2, sPos));
    if (Math.abs(stS - culvertArcLen) < 2.85) return;
    const sp = interpolateSample(samples, stS);
    const sx = sp.x + sp.nx * lat;
    const sz = sp.z + sp.nz * lat;
    const bedY = getBarrancoBedY(sx, sz);
    stoneSpecs.push({
      x: sx,
      bedY,
      z: sz,
      rx,
      ry,
      rz,
      topOff: targetTopAboveBed,
      rotY: rng() * Math.PI * 2,
      topCol: topPalette[Math.floor(rng() * topPalette.length)],
      seed: rng() * 100.0,
    });
  };

  const addCrossing = (centerS, forceTight = false) => {
    const sp0 = interpolateSample(samples, centerS);
    const maxLat = forceTight ? 0.92 : Math.min(1.18, sp0.bedHw * 0.56);
    const count = forceTight ? 3 : rng() > 0.45 ? 4 : 3;
    const skew = (rng() - 0.5) * 1.4; // diagonal/curved crossing feel
    const arcBow = (rng() - 0.5) * 0.55;
    for (let k = 0; k < count; k++) {
      const f = count === 1 ? 0 : k / (count - 1) - 0.5; // -0.5 .. +0.5
      const lat = f * 2.0 * maxLat + (rng() - 0.5) * 0.14;
      const sOff = f * skew + (0.25 - f * f) * arcBow + (rng() - 0.5) * 0.22;
      const rx = 0.28 + rng() * 0.24;
      const rz = 0.24 + rng() * 0.22;
      const ry = 0.16 + rng() * 0.08;
      const topOff = 0.185 + rng() * 0.09; // 9–18cm above bedY+0.095 water
      pushStone(centerS + sOff, lat, rx, ry, rz, topOff);
    }
  };

  // Natural crossings framing both culvert mouths
  const fixedCrossings = [
    culvertArcLen - 5.8,
    culvertArcLen - 3.6,
    culvertArcLen + 3.6,
    culvertArcLen + 5.8,
  ];
  for (const fs of fixedCrossings) {
    if (fs >= 3.5 && fs <= totalLen - 3.5) addCrossing(fs, true);
  }

  // Alternate organic diagonal crossings every 2.4–3.6m with clustered emergent river rocks in between
  let s = 5.5;
  while (s <= totalLen - 3.5) {
    const nearFixed = fixedCrossings.some((fs) => Math.abs(s - fs) < 1.8);
    if (Math.abs(s - culvertArcLen) >= 3.2 && !nearFixed) {
      addCrossing(s, false);
    }
    const nextStep = 2.4 + rng() * 1.2;
    // Scatter 2–4 asymmetric emergent river rocks between crossings leaving glistening water channels
    const nScatter = 2 + Math.floor(rng() * 3);
    for (let m = 0; m < nScatter; m++) {
      const rs = s + 0.65 + rng() * Math.max(0.5, nextStep - 1.3);
      if (rs > totalLen - 2.8 || Math.abs(rs - culvertArcLen) < 3.0) continue;
      const spR = interpolateSample(samples, rs);
      const sideBias = rng() > 0.22 ? (rng() > 0.5 ? 1 : -1) * (0.28 + rng() * 0.62) : (rng() - 0.5) * 0.45;
      const lat = sideBias * Math.min(1.55, spR.bedHw * 0.72);
      const rx = 0.18 + rng() * 0.20;
      const rz = 0.16 + rng() * 0.18;
      const ry = 0.14 + rng() * 0.08;
      const topOff = 0.145 + rng() * 0.11;
      pushStone(rs, lat, rx, ry, rz, topOff);
    }
    s += nextStep;
  }

  // IcosahedronGeometry(1, 1) is non-indexed (240 verts / 80 tris sharing 42 unique vertices).
  // Precompute a weld map once so each stone gets fast, pole-free smooth vertex normals.
  const baseGeo = new THREE.IcosahedronGeometry(1, 1);
  const origPos = baseGeo.attributes.position.array;
  const vertsPerStone = origPos.length / 3;
  const weldMap = new Int32Array(vertsPerStone);
  const keyToWeld = new Map();
  let uniqueCount = 0;
  for (let v = 0; v < vertsPerStone; v++) {
    const key = `${Math.round(origPos[v * 3] * 1000)},${Math.round(origPos[v * 3 + 1] * 1000)},${Math.round(origPos[v * 3 + 2] * 1000)}`;
    let wid = keyToWeld.get(key);
    if (wid === undefined) {
      wid = uniqueCount++;
      keyToWeld.set(key, wid);
    }
    weldMap[v] = wid;
  }

  const totalVerts = stoneSpecs.length * vertsPerStone;
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = new Float32Array(totalVerts * 3);

  const localPos = new Float32Array(vertsPerStone * 3);
  const weldNorm = new Float32Array(uniqueCount * 3);

  let vOffset = 0;
  for (let i = 0; i < stoneSpecs.length; i++) {
    const st = stoneSpecs[i];
    const cosR = Math.cos(st.rotY);
    const sinR = Math.sin(st.rotY);

    for (let v = 0; v < vertsPerStone; v++) {
      const idx = v * 3;
      let vx = origPos[idx];
      let vy = origPos[idx + 1];
      let vz = origPos[idx + 2];

      const lump =
        0.86 +
        0.16 * Math.sin(vx * 3.1 + st.seed) * Math.cos(vz * 2.7 - st.seed * 0.7) +
        0.09 * Math.sin((vx + vz) * 4.3 + st.seed * 1.3);
      vx *= lump;
      vz *= lump;

      if (vy > 0.22) {
        vy = 0.22 + (vy - 0.22) * 0.30;
      } else if (vy < -0.55) {
        vy = -0.55 + (vy + 0.55) * 0.40;
      }

      localPos[idx] = vx * st.rx;
      localPos[idx + 1] = (vy - 0.454) * st.ry + st.topOff;
      localPos[idx + 2] = vz * st.rz;
    }

    // Accumulate smooth face normals into welded vertex buckets
    weldNorm.fill(0);
    for (let v = 0; v < vertsPerStone; v += 3) {
      const i0 = v * 3;
      const i1 = (v + 1) * 3;
      const i2 = (v + 2) * 3;
      const e1x = localPos[i1] - localPos[i0];
      const e1y = localPos[i1 + 1] - localPos[i0 + 1];
      const e1z = localPos[i1 + 2] - localPos[i0 + 2];
      const e2x = localPos[i2] - localPos[i0];
      const e2y = localPos[i2 + 1] - localPos[i0 + 1];
      const e2z = localPos[i2 + 2] - localPos[i0 + 2];
      const fnx = e1y * e2z - e1z * e2y;
      const fny = e1z * e2x - e1x * e2z;
      const fnz = e1x * e2y - e1y * e2x;
      for (let k = 0; k < 3; k++) {
        const wIdx = weldMap[v + k] * 3;
        weldNorm[wIdx] += fnx;
        weldNorm[wIdx + 1] += fny;
        weldNorm[wIdx + 2] += fnz;
      }
    }
    for (let w = 0; w < uniqueCount; w++) {
      const wIdx = w * 3;
      const len = Math.hypot(weldNorm[wIdx], weldNorm[wIdx + 1], weldNorm[wIdx + 2]) || 1.0;
      weldNorm[wIdx] /= len;
      weldNorm[wIdx + 1] /= len;
      weldNorm[wIdx + 2] /= len;
    }

    for (let v = 0; v < vertsPerStone; v++) {
      const idx = v * 3;
      const lx = localPos[idx];
      const ly = localPos[idx + 1];
      const lz = localPos[idx + 2];
      const wIdx = weldMap[v] * 3;
      const lnx = weldNorm[wIdx];
      const lny = weldNorm[wIdx + 1];
      const lnz = weldNorm[wIdx + 2];

      const outIdx = (vOffset + v) * 3;
      positions[outIdx] = st.x + lx * cosR + lz * sinR;
      positions[outIdx + 1] = st.bedY + ly;
      positions[outIdx + 2] = st.z - lx * sinR + lz * cosR;

      normals[outIdx] = lnx * cosR + lnz * sinR;
      normals[outIdx + 1] = lny;
      normals[outIdx + 2] = -lnx * sinR + lnz * cosR;

      const uvIdx = (vOffset + v) * 2;
      uvs[uvIdx] = lx * 1.4;
      uvs[uvIdx + 1] = lz * 1.4;

      // Wet charcoal-olive near waterline (bedY + 0.08) -> dry pale limestone on top
      const hBlend = Math.max(0, Math.min(1, (ly - 0.05) / Math.max(0.08, st.topOff - 0.05)));
      tmpCol.copy(wetBaseCol).lerp(st.topCol, hBlend);
      colors[outIdx] = tmpCol.r;
      colors[outIdx + 1] = tmpCol.g;
      colors[outIdx + 2] = tmpCol.b;
    }
    vOffset += vertsPerStone;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeBoundingBox();

  const mat = createLimestoneRockMaterial(true);

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'barranco_stepping_stones';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.isWalkableGround = true;
  return mesh;
}

/**
 * Builds the stone-and-concrete arched culvert ("alcantarilla / tajea") carrying the
 * barranco underneath the East asphalt road at BARRANCO_CULVERT.
 */
function buildRoadCulvert(getElevation, getBarrancoBedY, collisionPolys) {
  const grp = new THREE.Group();
  grp.name = 'barranco_culvert';

  const cx = BARRANCO_CULVERT.x;
  const cz = BARRANCO_CULVERT.z;
  const roadY = getElevation(cx, cz);
  const floorY = getBarrancoBedY(cx, cz);
  const archHalfSpan = 0.95; // 1.90 m wide opening
  const springY = floorY + 0.50;
  const crownY = floorY + 1.08;
  const archRise = crownY - springY; // 0.58 m
  const wallHalfLenZ = 2.75; // spans 5.5 m along road
  const wallTopY = roadY + 0.44;
  const wallBotY = floorY - 0.85;
  const hwOffset = BARRANCO_CULVERT.headwallOffset; // 2.46 m from road centerline
  const wallThick = 0.44;

  // Place group centered at (cx, 0, cz) aligned with road frame (+X East/flow, +Z South/road)
  const theta = Math.atan2(BARRANCO_CULVERT.roadTanX, BARRANCO_CULVERT.roadTanZ);
  grp.position.set(cx, 0, cz);
  grp.rotation.y = theta;

  const masonryMat = createCulvertMasonryMaterial(
    714231,
    '#9a9386',
    ['#a8a092', '#b6ae9f', '#8e887b', '#7f7b72', '#c0b8a8'],
    '#5e5a52',
    { rows: 8, streaks: 18, bumpScale: 0.08, roughness: 0.92 }
  );
  const voussoirMat = createCulvertMasonryMaterial(
    714299,
    '#b5ae9f',
    ['#c5beb0', '#bab2a3', '#a9a295', '#cec7b8'],
    '#666157',
    { rows: 5, streaks: 8, bumpScale: 0.06, roughness: 0.88 }
  );
  const vaultDarkMat = new THREE.MeshStandardMaterial({
    color: 0x343634,
    roughness: 0.95,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const apronMat = new THREE.MeshStandardMaterial({
    color: 0x454a44,
    roughness: 0.86,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
  const capMat = createConcreteCapMaterial();

  // Helper to evaluate arch profile Y for a given local Z in [-archHalfSpan, +archHalfSpan]
  const archYAtZ = (z) => {
    const f = Math.max(-1, Math.min(1, z / archHalfSpan));
    return springY + Math.sqrt(Math.max(0, 1 - f * f)) * archRise;
  };

  // Build headwall shape in (sx, sy) where sx maps to local Z after rotateY(PI/2)
  const hwShape = new THREE.Shape();
  hwShape.moveTo(-wallHalfLenZ, wallBotY);
  hwShape.lineTo(wallHalfLenZ, wallBotY);
  hwShape.lineTo(wallHalfLenZ, wallTopY);
  hwShape.lineTo(-wallHalfLenZ, wallTopY);
  hwShape.closePath();

  const archHole = new THREE.Path();
  archHole.moveTo(-archHalfSpan, floorY - 0.15);
  archHole.lineTo(archHalfSpan, floorY - 0.15);
  archHole.lineTo(archHalfSpan, springY);
  const archSegs = 16;
  for (let i = 0; i <= archSegs; i++) {
    const ang = (i / archSegs) * Math.PI; // 0 (+Z) -> PI (-Z)
    archHole.lineTo(Math.cos(ang) * archHalfSpan, springY + Math.sin(ang) * archRise);
  }
  archHole.closePath();
  hwShape.holes.push(archHole);

  const hwGeo = new THREE.ExtrudeGeometry(hwShape, {
    depth: wallThick,
    bevelEnabled: false,
    curveSegments: 16,
  });
  hwGeo.translate(0, 0, -wallThick * 0.5);
  hwGeo.rotateY(Math.PI * 0.5);
  // Scale UVs cleanly for world-meter masonry tiling
  const hwUv = hwGeo.attributes.uv;
  for (let i = 0; i < hwUv.count; i++) {
    hwUv.setXY(i, hwUv.getX(i) * 0.34, hwUv.getY(i) * 0.34);
  }

  for (const side of [-1, 1]) {
    const xLoc = side * hwOffset;
    const hwMesh = new THREE.Mesh(hwGeo, masonryMat);
    hwMesh.position.set(xLoc, 0, 0);
    hwMesh.castShadow = true;
    hwMesh.receiveShadow = true;
    grp.add(hwMesh);

    // Concrete parapet coping cap along headwall top
    const capMesh = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.10, 5.60), capMat);
    capMesh.position.set(xLoc, wallTopY + 0.05, 0);
    capMesh.castShadow = true;
    capMesh.receiveShadow = true;
    grp.add(capMesh);

    // 11 radial pale-limestone voussoirs (dovelas) framing the arch opening on outer face
    const faceX = xLoc + side * (wallThick * 0.5 + 0.03);
    const nVous = 11;
    const vGeo = new THREE.BoxGeometry(0.16, 0.24, 0.20);
    for (let k = 0; k < nVous; k++) {
      const ang = ((k + 0.5) / nVous) * Math.PI;
      const vz = Math.cos(ang) * (archHalfSpan + 0.10);
      const vy = springY + Math.sin(ang) * (archRise + 0.10);
      const block = new THREE.Mesh(vGeo, voussoirMat);
      block.position.set(faceX, vy, vz);
      // Orient wedge perpendicular to the arch curve
      block.rotation.x = Math.PI * 0.5 - ang;
      block.castShadow = true;
      block.receiveShadow = true;
      grp.add(block);
    }

    // Register jumpable parapet curb collision polygon in world coordinates
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);
    const toWorld = (lx, lz) => [
      cx + lx * cosT + lz * sinT,
      cz - lx * sinT + lz * cosT,
    ];
    registerCollisionPoly(
      collisionPolys,
      side < 0 ? 'BARRANCO-CULVERT-PARAPET-W' : 'BARRANCO-CULVERT-PARAPET-E',
      {
        exterior: [
          toWorld(xLoc - 0.26, -wallHalfLenZ),
          toWorld(xLoc + 0.26, -wallHalfLenZ),
          toWorld(xLoc + 0.26, wallHalfLenZ),
          toWorld(xLoc - 0.26, wallHalfLenZ),
        ],
      },
      { jumpable: true, maxY: roadY + 0.52 }
    );
  }

  // Vaulted dark stone culvert barrel (caño) spanning between headwalls
  const barrelHalfX = 2.55;
  const barrelSegs = 16;
  const bVerts = [];
  const bIndices = [];
  // Build side walls (floorY..springY) + elliptical arch vault (springY..crownY)
  const profile = [];
  profile.push([-archHalfSpan, floorY - 0.08]);
  for (let i = 0; i <= barrelSegs; i++) {
    const ang = Math.PI - (i / barrelSegs) * Math.PI; // PI (-Z) -> 0 (+Z)
    profile.push([Math.cos(ang) * archHalfSpan, springY + Math.sin(ang) * archRise]);
  }
  profile.push([archHalfSpan, floorY - 0.08]);

  for (let p = 0; p < profile.length; p++) {
    const [pz, py] = profile[p];
    bVerts.push(-barrelHalfX, py, pz);
    bVerts.push(barrelHalfX, py, pz);
  }
  for (let p = 0; p < profile.length - 1; p++) {
    const i0 = p * 2;
    const i1 = i0 + 1;
    const i2 = i0 + 2;
    const i3 = i0 + 3;
    bIndices.push(i0, i2, i1, i1, i2, i3);
  }
  const barrelGeo = new THREE.BufferGeometry();
  barrelGeo.setAttribute('position', new THREE.Float32BufferAttribute(bVerts, 3));
  barrelGeo.setIndex(bIndices);
  barrelGeo.computeVertexNormals();
  const barrelMesh = new THREE.Mesh(barrelGeo, vaultDarkMat);
  barrelMesh.receiveShadow = true;
  grp.add(barrelMesh);

  // Dark inner shadow-baffle rib rings inside the culvert barrel for depth
  for (const rx of [-1.25, 0.0, 1.25]) {
    const ribPts = [];
    for (let i = 0; i <= 14; i++) {
      const ang = (i / 14) * Math.PI;
      ribPts.push(new THREE.Vector3(rx, springY + Math.sin(ang) * (archRise - 0.03), Math.cos(ang) * (archHalfSpan - 0.03)));
    }
    const ribGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 14, 0.06, 5, false);
    grp.add(new THREE.Mesh(ribGeo, vaultDarkMat));
  }

  // Solid underside culvert bridge deck slab directly beneath the opaque asphalt road ribbon
  const deckH = Math.max(0.14, roadY + 0.08 - (crownY - 0.02));
  const deckMesh = new THREE.Mesh(
    new THREE.BoxGeometry(5.00, deckH, 5.50),
    masonryMat
  );
  deckMesh.position.set(0, crownY - 0.02 + deckH * 0.5, 0);
  deckMesh.castShadow = true;
  deckMesh.receiveShadow = true;
  grp.add(deckMesh);

  // Stone culvert floor apron (solera)
  const apronMesh = new THREE.Mesh(
    new THREE.BoxGeometry(7.20, 0.14, 2.35),
    apronMat
  );
  apronMesh.position.set(0, floorY - 0.06, 0);
  apronMesh.receiveShadow = true;
  grp.add(apronMesh);

  // 4 angled masonry wingwalls (aletas) retaining ravine embankments
  const wingLen = 2.40;
  const wingFlare = 32 * (Math.PI / 180);
  const innerTopH = roadY + 0.28;
  const outerTopH = floorY + 0.85;
  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, wallBotY);
  wingShape.lineTo(wingLen, wallBotY + 0.25);
  wingShape.lineTo(wingLen, outerTopH);
  wingShape.lineTo(0, innerTopH);
  wingShape.closePath();

  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.34,
    bevelEnabled: false,
  });
  wingGeo.translate(0, 0, -0.17);
  const wUv = wingGeo.attributes.uv;
  for (let i = 0; i < wUv.count; i++) {
    wUv.setXY(i, wUv.getX(i) * 0.35, wUv.getY(i) * 0.35);
  }

  for (const xSide of [-1, 1]) {
    for (const zSide of [-1, 1]) {
      const wing = new THREE.Mesh(wingGeo, masonryMat);
      wing.position.set(xSide * 2.60, 0, zSide * 1.15);
      // Local +X runs along wing outward; rotateY flares it outward into the bank
      if (xSide > 0) {
        wing.rotation.y = -zSide * wingFlare;
      } else {
        wing.rotation.y = Math.PI + zSide * wingFlare;
      }
      wing.castShadow = true;
      wing.receiveShadow = true;
      grp.add(wing);
    }
  }

  // Silence unused helper lint while keeping arch check explicit
  void archYAtZ;

  return grp;
}

function createWaterfallCliffMaterial() {
  const rng = mulberry32(918273);
  const sz = 512;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Neutral-light sedimentary limestone base multiplied by vertexColors
  ctx.fillStyle = '#cfcbc2';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);

  // Horizontal Sobrarbe limestone bedding strata
  let y = 0;
  while (y < sz) {
    const bandH = 12 + rng() * 34;
    const tone = Math.floor(172 + rng() * 58);
    const warm = Math.floor(rng() * 14);
    ctx.fillStyle = `rgb(${Math.min(242, tone + warm)},${tone},${Math.max(120, tone - warm)})`;
    ctx.fillRect(0, y, sz, bandH);
    const bt = Math.floor(96 + rng() * 92);
    bctx.fillStyle = `rgb(${bt},${bt},${bt})`;
    bctx.fillRect(0, y, sz, bandH);

    // Dark recessed bedding seam line
    ctx.fillStyle = `rgba(38, 42, 36, ${0.32 + rng() * 0.28})`;
    ctx.fillRect(0, y + bandH - 2, sz, 2 + rng() * 2);
    bctx.fillStyle = 'rgba(28, 28, 28, 0.72)';
    bctx.fillRect(0, y + bandH - 2, sz, 3);
    y += bandH;
  }

  // Mossy olive ledges & damp crevices
  for (let i = 0; i < 160; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rw = 16 + rng() * 56;
    const rh = 6 + rng() * 20;
    const moss = rng() > 0.45;
    ctx.fillStyle = moss
      ? `rgba(74, 96, 62, ${0.14 + rng() * 0.18})`
      : `rgba(52, 56, 52, ${0.12 + rng() * 0.16})`;
    for (const ox of [-sz, 0, sz]) {
      ctx.beginPath();
      ctx.ellipse(px + ox, py, rw, rh, (rng() - 0.5) * 0.18, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Vertical water-stained streaks & fracture fissures
  for (let i = 0; i < 84; i++) {
    const sx = rng() * sz;
    const sw = 3 + rng() * 14;
    const g = ctx.createLinearGradient(0, 0, 0, sz);
    g.addColorStop(0.0, 'rgba(32, 42, 36, 0.24)');
    g.addColorStop(0.5, 'rgba(26, 32, 30, 0.18)');
    g.addColorStop(1.0, 'rgba(18, 24, 22, 0.36)');
    ctx.fillStyle = g;
    ctx.fillRect(sx, 0, sw, sz);
  }
  for (let i = 0; i < 42; i++) {
    let fx = rng() * sz;
    let fy = rng() * sz;
    ctx.strokeStyle = `rgba(34, 34, 30, ${0.28 + rng() * 0.24})`;
    ctx.lineWidth = 1.0 + rng() * 1.4;
    bctx.strokeStyle = 'rgba(24, 24, 24, 0.65)';
    bctx.lineWidth = 1.8;
    ctx.beginPath();
    bctx.beginPath();
    ctx.moveTo(fx, fy);
    bctx.moveTo(fx, fy);
    for (let s = 0; s < 5; s++) {
      fx += (rng() - 0.5) * 14;
      fy += 18 + rng() * 34;
      ctx.lineTo(fx, fy);
      bctx.lineTo(fx, fy);
    }
    ctx.stroke();
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map,
    bumpMap,
    bumpScale: 0.18,
    vertexColors: true,
    roughness: 0.78,
    metalness: 0.04,
    side: THREE.DoubleSide,
  });
}

function createWaterfallCurtainMaterial(seed, brightVeil) {
  const rng = mulberry32(seed);
  const sz = 512;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');

  // Translucent pale mountain turquoise-white body
  ctx.fillStyle = brightVeil ? 'rgba(218, 240, 244, 0.42)' : 'rgba(136, 198, 206, 0.80)';
  ctx.fillRect(0, 0, sz, sz);

  // Broad vertical translucent flow streaks wrapped seamlessly along V
  for (let i = 0; i < (brightVeil ? 90 : 120); i++) {
    const sx = 24 + rng() * (sz - 48);
    const sy = rng() * sz;
    const sw = 4 + rng() * (brightVeil ? 18 : 22);
    const sh = 65 + rng() * 190;
    const alpha = brightVeil ? 0.14 + rng() * 0.24 : 0.20 + rng() * 0.30;
    const col = rng() > 0.35
      ? `rgba(244, 252, 254, ${alpha})`
      : `rgba(112, 178, 188, ${alpha * 0.9})`;
    for (const oy of [-sz, 0, sz]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(sx, sy + oy, sw * 0.5, sh * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Crisp aerated white falling-water filaments
  for (let i = 0; i < (brightVeil ? 210 : 260); i++) {
    const sx = 32 + rng() * (sz - 64);
    const sy = rng() * sz;
    const sw = 1.2 + rng() * 4.4;
    const sh = 24 + rng() * 96;
    const alpha = brightVeil ? 0.35 + rng() * 0.45 : 0.42 + rng() * 0.48;
    for (const oy of [-sz, 0, sz]) {
      ctx.fillStyle = `rgba(250, 254, 255, ${alpha})`;
      ctx.beginPath();
      ctx.ellipse(sx, sy + oy, sw * 0.5, sh * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Softly feathered horizontal alpha edges so curtain melts organically into damp rock
  ctx.save();
  ctx.globalCompositeOperation = 'destination-in';
  const alphaGrad = ctx.createLinearGradient(0, 0, sz, 0);
  alphaGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
  alphaGrad.addColorStop(0.14, 'rgba(0,0,0,0.45)');
  alphaGrad.addColorStop(0.28, 'rgba(0,0,0,1)');
  alphaGrad.addColorStop(0.72, 'rgba(0,0,0,1)');
  alphaGrad.addColorStop(0.86, 'rgba(0,0,0,0.45)');
  alphaGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = alphaGrad;
  ctx.fillRect(0, 0, sz, sz);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;

  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    color: 0xffffff,
    emissive: brightVeil ? new THREE.Color(0x2d4044) : new THREE.Color(0x1b2c30),
    emissiveIntensity: brightVeil ? 0.25 : 0.16,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: brightVeil ? 0.62 : 0.86,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  return { mat, tex };
}

function createSplashFoamMaterial() {
  const rng = mulberry32(405913);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const half = sz * 0.5;

  const g = ctx.createRadialGradient(half, half, 6, half, half, half);
  g.addColorStop(0.0, 'rgba(250, 254, 255, 0.94)');
  g.addColorStop(0.32, 'rgba(232, 247, 248, 0.78)');
  g.addColorStop(0.62, 'rgba(182, 224, 228, 0.36)');
  g.addColorStop(1.0, 'rgba(160, 210, 215, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, sz, sz);

  // Turbulent frothy rings & airy outer bubbles
  for (let i = 0; i < 240; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = Math.pow(rng(), 0.72) * (half * 0.88);
    const px = half + Math.cos(ang) * rad;
    const py = half + Math.sin(ang) * rad;
    const br = 2.0 + rng() * (rad < half * 0.45 ? 10.5 : 5.5);
    const a = (1.0 - rad / (half * 0.96)) * (0.45 + rng() * 0.45);
    ctx.fillStyle = `rgba(252, 255, 255, ${a})`;
    ctx.beginPath();
    ctx.arc(px, py, br, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    map: tex,
    color: 0xffffff,
    emissive: new THREE.Color(0x3a4d50),
    emissiveIntensity: 0.22,
    roughness: 0.28,
    metalness: 0.04,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

function createMistPuffMaterial() {
  const sz = 128;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const half = sz * 0.5;
  const g = ctx.createRadialGradient(half, half, 4, half, half, half);
  g.addColorStop(0.0, 'rgba(246, 252, 255, 0.85)');
  g.addColorStop(0.45, 'rgba(235, 246, 250, 0.35)');
  g.addColorStop(1.0, 'rgba(235, 246, 250, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, sz, sz);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
}

function createPoolSurfaceMaterial() {
  const rng = mulberry32(771319);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const half = sz * 0.5;
  const g = ctx.createRadialGradient(half, half, 8, half, half, half);
  g.addColorStop(0.0, 'rgba(96, 166, 168, 0.88)');
  g.addColorStop(0.48, 'rgba(84, 152, 150, 0.72)');
  g.addColorStop(0.80, 'rgba(92, 156, 152, 0.32)');
  g.addColorStop(1.0, 'rgba(92, 156, 152, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, sz, sz);

  for (let i = 0; i < 60; i++) {
    const ang = rng() * Math.PI * 2;
    const rad = rng() * half * 0.78;
    const px = half + Math.cos(ang) * rad;
    const py = half + Math.sin(ang) * rad;
    ctx.fillStyle = `rgba(220, 246, 246, ${0.10 + rng() * 0.18})`;
    ctx.beginPath();
    ctx.ellipse(px, py, 6 + rng() * 14, 2 + rng() * 4, ang + Math.PI * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.10,
    metalness: 0.16,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    side: THREE.DoubleSide,
  });
}

function createBarkMaterial() {
  const rng = mulberry32(558201);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  ctx.fillStyle = '#5b5246';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#707070';
  bctx.fillRect(0, 0, sz, sz);

  for (let i = 0; i < 110; i++) {
    const px = rng() * sz;
    const pw = 3 + rng() * 10;
    const light = rng() > 0.45;
    ctx.fillStyle = light
      ? `rgba(128, 120, 108, ${0.22 + rng() * 0.25})`
      : `rgba(48, 42, 36, ${0.26 + rng() * 0.28})`;
    ctx.fillRect(px, 0, pw, sz);
    const bv = light ? 185 : 42;
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(px, 0, pw * 0.75, sz);
  }
  for (let i = 0; i < 65; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    ctx.fillStyle = `rgba(74, 96, 56, ${0.14 + rng() * 0.22})`;
    ctx.beginPath();
    ctx.ellipse(px, py, 6 + rng() * 14, 14 + rng() * 34, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map,
    bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.01,
  });
}

/**
 * Builds the near-vertical ~6.7 m Pyrenean rock cliff waterfall ("cascada") feeding the
 * upstream plunge pool of the barranco, visible both from the rocky ravine floor and
 * over the village stone path's wrought-iron railing (SOUTH-RAIL-E1).
 */
function buildBarrancoWaterfall(getElevation, getBarrancoBedY, materials, collisionPolys) {
  const wfGroup = new THREE.Group();
  wfGroup.name = 'barranco_waterfall';

  const cx = BARRANCO_WATERFALL.centerX;
  const lipY = BARRANCO_WATERFALL.lipY;
  const baseZ0 = BARRANCO_WATERFALL.baseZ; // 108.0
  const backZ = BARRANCO_WATERFALL.backZ;  // 114.6
  const poolWaterY = BARRANCO_WATERFALL.poolWaterY;

  // 1. Sculpted concave limestone cliff amphitheater + upper rock shelf
  {
    const cols = 28;
    const faceRows = 16;
    const shelfRows = 7;
    const totalRows = faceRows + shelfRows; // 23 -> 24 vertex rows
    const xMin = -23.0;
    const xMax = -10.2;
    const yBot = 7.6;

    const verts = [];
    const uvs = [];
    const colors = [];
    const indices = [];

    const colWet = new THREE.Color(0x505a54);
    const colMoss = new THREE.Color(0x5a7446);
    const colDry = new THREE.Color(0xb8b0a0);
    const tmpCol = new THREE.Color();

    for (let r = 0; r <= totalRows; r++) {
      for (let c = 0; c <= cols; c++) {
        const fU = c / cols;
        const u = fU * 2.0 - 1.0; // -1 (West) .. +1 (East)
        const wx = xMin + (xMax - xMin) * fU;

        const absU = Math.abs(u);
        const notchT = Math.min(1, Math.max(0, (absU - 0.10) / 0.22));
        const notchS = notchT * notchT * (3 - 2 * notchT);
        const shoulderY = u < 0 ? 17.8 + 0.6 * (-u) : 16.8 + 0.8 * u;

        // Recessed inner grotto with outer flanks sweeping smoothly backward (+Z) into canyon walls
        const grottoAdvance = 0.55 * Math.exp(-(((absU - 0.34) / 0.22) ** 2));
        const flankTuck = absU > 0.42 ? 3.2 * Math.pow((absU - 0.42) / 0.58, 1.65) : 0;
        const cliffBaseZ = baseZ0 + 0.25 - grottoAdvance + flankTuck;
        const cliffTopZ = cliffBaseZ + 1.10;

        const flankFade = absU > 0.62 ? Math.min(1, (absU - 0.62) / 0.38) : 0;
        const flankSmooth = flankFade * flankFade * (3 - 2 * flankFade);
        const naturalEdgeY = getElevation(wx, cliffTopZ) - 0.35;
        const crestY = (lipY + (shoulderY - lipY) * notchS) * (1.0 - flankSmooth) + naturalEdgeY * flankSmooth;

        let wy;
        let wz;
        let vCoord;
        if (r <= faceRows) {
          const t = r / faceRows;
          wy = yBot + (crestY - yBot) * t;
          const dryScale = Math.min(1, Math.max(0.18, absU / 0.22));
          const strata =
            0.22 * Math.sin(wy * 2.8 + u * 2.1) +
            0.09 * Math.cos(wy * 6.3 - u * 4.5);
          const fissure = 0.14 * Math.sin(u * 13.0 + Math.floor(wy * 1.4));
          // Taper displacement smoothly at bottom/top edges so seams stay clean
          const edgeMute = Math.sin(t * Math.PI);
          wz = cliffBaseZ + (cliffTopZ - cliffBaseZ) * t + (strata + fissure) * dryScale * (0.25 + 0.75 * edgeMute);
          vCoord = (wy - yBot) / 5.2;
        } else {
          const st = (r - faceRows) / shelfRows;
          wz = cliffTopZ + (backZ - cliffTopZ) * st;
          const rearTerrainY = Math.max(15.2, getElevation(wx, wz) - 0.35);
          // Shallow water channel notch running back across the upper shelf
          const chT = Math.min(1, Math.max(0, (absU - 0.08) / 0.18));
          const chS = chT * chT * (3 - 2 * chT);
          const shelfLipY = crestY;
          const shelfBackY = Math.max(rearTerrainY, (16.05 + 1.8 * notchS));
          wy = shelfLipY + (shelfBackY - shelfLipY) * st;
          if (st > 0.1 && st < 0.95) {
            wy += (1.0 - chS) * (-0.18 * st) + 0.12 * Math.sin(wx * 1.9 + wz * 1.3) * chS;
          }
          // Sink last row cleanly below hillside terrain so zero rear gap can ever appear
          if (r === totalRows) {
            wy = Math.min(wy, getElevation(wx, wz) - 0.35);
          }
          vCoord = (crestY - yBot) / 5.2 + st * 1.25;
        }

        verts.push(wx, wy, wz);
        uvs.push(fU * 2.6, vCoord);

        // Color grading: wet dark corridor in center, mossy ledges, paler Sobrarbe dry ribs
        const wetBand = 1.0 - Math.min(1, Math.max(0, (absU - 0.12) / 0.22));
        const mossWave =
          0.5 + 0.5 * Math.sin(wy * 3.1 + u * 4.4) * Math.cos(u * 6.2 - wy * 1.7);
        const rimMoss = r >= faceRows - 2 ? Math.min(1, (r - (faceRows - 2)) / 4.0) * 0.65 : 0;
        const mossMix = Math.min(1, Math.max(0, mossWave * 0.65 + rimMoss) * (1.0 - wetBand * 0.65));
        tmpCol.copy(colDry).lerp(colMoss, mossMix).lerp(colWet, wetBand * 0.92);
        colors.push(tmpCol.r, tmpCol.g, tmpCol.b);
      }
    }

    const stride = cols + 1;
    for (let r = 0; r < totalRows; r++) {
      for (let c = 0; c < cols; c++) {
        const a = r * stride + c;
        const b = a + 1;
        const d = a + stride;
        const e = d + 1;
        // Face outward toward -Z (viewer) and +Y on shelf
        indices.push(a, d, b, b, d, e);
      }
    }

    const cliffGeo = new THREE.BufferGeometry();
    cliffGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    cliffGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    cliffGeo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    cliffGeo.setIndex(indices);
    cliffGeo.computeVertexNormals();

    const cliffMesh = new THREE.Mesh(cliffGeo, createWaterfallCliffMaterial());
    cliffMesh.name = 'barranco_waterfall_cliff';
    cliffMesh.castShadow = true;
    cliffMesh.receiveShadow = true;
    wfGroup.add(cliffMesh);
  }

  // 2. Upper rocky feeder trickle leading to the waterfall lip
  const feederWater = createShallowWaterMaterials();
  {
    const fSteps = 10;
    const fCross = 4;
    const fVerts = [];
    const fUvs = [];
    const fIdx = [];
    for (let i = 0; i <= fSteps; i++) {
      const t = i / fSteps; // 0 (back z=114.2) -> 1 (lip z=109.08)
      const fz = 114.2 + (109.08 - 114.2) * t;
      const fx = -17.1 + (cx - -17.1) * t;
      const fy = 16.06 + (15.56 - 16.06) * t - (t > 0.85 ? ((t - 0.85) / 0.15) ** 2 * 0.12 : 0);
      const hw = 0.56 - 0.08 * t;
      for (let j = 0; j <= fCross; j++) {
        const u = j / fCross;
        fVerts.push(fx + (u - 0.5) * 2.0 * hw, fy, fz);
        fUvs.push(u, t * 1.4);
      }
    }
    const stride = fCross + 1;
    for (let i = 0; i < fSteps; i++) {
      for (let j = 0; j < fCross; j++) {
        const a = i * stride + j;
        const b = a + 1;
        const d = a + stride;
        const e = d + 1;
        fIdx.push(a, d, b, b, d, e);
      }
    }
    const fGeo = new THREE.BufferGeometry();
    fGeo.setAttribute('position', new THREE.Float32BufferAttribute(fVerts, 3));
    fGeo.setAttribute('uv', new THREE.Float32BufferAttribute(fUvs, 2));
    fGeo.setIndex(fIdx);
    fGeo.computeVertexNormals();
    const fMesh = new THREE.Mesh(fGeo, feederWater.mat);
    fMesh.name = 'barranco_waterfall_feeder';
    fMesh.renderOrder = 3;
    wfGroup.add(fMesh);
  }

  // 3. Dual-layer ballistic falling water curtains
  const mainCurtainApi = createWaterfallCurtainMaterial(314159, false);
  const veilCurtainApi = createWaterfallCurtainMaterial(271828, true);

  const buildCurtainMesh = (name, mat, lipHw, baseHw, zForwardOffset, renderOrder) => {
    const vSteps = 24;
    const hSteps = 10;
    const verts = [];
    const uvs = [];
    const indices = [];
    for (let i = 0; i <= vSteps; i++) {
      const t = i / vSteps;
      const wy = 15.58 - 6.73 * (0.18 * t + 0.82 * t * t);
      const wzBase = 109.06 - 1.44 * Math.pow(t, 0.78) - zForwardOffset;
      const hw = lipHw + (baseHw - lipHw) * t;
      for (let j = 0; j <= hSteps; j++) {
        const u = j / hSteps;
        const lat = (u - 0.5) * 2.0 * hw;
        const wave = 0.08 * Math.sin(u * Math.PI * 3.0 + t * 4.5);
        verts.push(cx + lat, wy, wzBase + wave);
        uvs.push(u, t * 2.1);
      }
    }
    const stride = hSteps + 1;
    for (let i = 0; i < vSteps; i++) {
      for (let j = 0; j < hSteps; j++) {
        const a = i * stride + j;
        const b = a + 1;
        const d = a + stride;
        const e = d + 1;
        indices.push(a, d, b, b, d, e);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = name;
    mesh.renderOrder = renderOrder;
    return mesh;
  };

  wfGroup.add(buildCurtainMesh('barranco_waterfall_main', mainCurtainApi.mat, 0.48, 0.94, 0.0, 3));
  wfGroup.add(buildCurtainMesh('barranco_waterfall_veil', veilCurtainApi.mat, 0.58, 1.22, 0.15, 4));

  // 4. Plunge pool surface, churning white foam boil, and rising mist puffs
  const poolGeo = new THREE.CircleGeometry(1, 24);
  poolGeo.rotateX(-Math.PI / 2);
  const poolMesh = new THREE.Mesh(poolGeo, createPoolSurfaceMaterial());
  poolMesh.name = 'barranco_waterfall_pool';
  poolMesh.position.set(BARRANCO_WATERFALL.poolX, poolWaterY + 0.02, 106.5);
  poolMesh.scale.set(2.15, 1.0, 2.55);
  poolMesh.receiveShadow = true;
  poolMesh.renderOrder = 2;
  wfGroup.add(poolMesh);

  const foamGeo = new THREE.CircleGeometry(1.95, 24);
  foamGeo.rotateX(-Math.PI / 2);
  const foamMesh = new THREE.Mesh(foamGeo, createSplashFoamMaterial());
  foamMesh.name = 'barranco_waterfall_foam';
  foamMesh.position.set(cx, poolWaterY + 0.06, 107.72);
  foamMesh.renderOrder = 5;
  wfGroup.add(foamMesh);

  const mistMat = createMistPuffMaterial();
  const mistPuffs = [];
  for (let i = 0; i < 3; i++) {
    const mp = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.1), mistMat);
    mp.name = `barranco_waterfall_mist_${i}`;
    mp.position.set(cx + (i - 1) * 0.48, poolWaterY + 0.95, 107.42 - i * 0.12);
    mp.rotation.y = (i - 1) * 0.55;
    mp.renderOrder = 6;
    wfGroup.add(mp);
    mistPuffs.push({ mesh: mp, phase: i * 2.094 });
  }

  // 5. Sculptural rock outcrops, buttresses, lip shoulders & pool-rim boulders
  {
    const rng = mulberry32(604117);
    const rGeo = new THREE.SphereGeometry(1, 10, 7);
    const rp = rGeo.attributes.position;
    const ruv = new Float32Array(rp.count * 2);
    for (let i = 0; i < rp.count; i++) {
      const vx = rp.getX(i);
      const vy = rp.getY(i);
      const vz = rp.getZ(i);
      const d = 0.82 + 0.18 * Math.sin(vx * 3.0 + vz * 2.6) + 0.10 * Math.cos(vy * 3.5 - vx * 2.4);
      rp.setXYZ(i, vx * d, vy * 0.72 * d, vz * d);
      ruv[i * 2] = vx * 1.1;
      ruv[i * 2 + 1] = vz * 1.1;
    }
    rGeo.setAttribute('uv', new THREE.BufferAttribute(ruv, 2));
    rGeo.computeVertexNormals();
    const rMat = createLimestoneRockMaterial(false);
    const palette = [0x4c524b, 0x5c6158, 0x76746b, 0x8b8578, 0x3e463d];
    const specs = [
      // Flanking cliff-base buttresses
      [-19.2, 8.9, 107.5, 1.55, 1.45, 1.25],
      [-20.8, 9.6, 106.8, 1.85, 1.80, 1.50],
      [-14.1, 8.8, 107.6, 1.45, 1.35, 1.20],
      [-12.5, 9.4, 106.9, 1.75, 1.65, 1.40],
      // Cliff lip framing boulders (flanking the water spout cleanly)
      [-17.9, 15.65, 109.15, 0.88, 0.62, 0.78],
      [-15.3, 15.55, 109.15, 0.84, 0.58, 0.76],
      [-19.4, 16.75, 108.6, 1.25, 0.92, 1.05],
      [-13.8, 16.45, 108.7, 1.18, 0.86, 1.00],
      // Plunge-pool perimeter boulders (embedded cleanly in bed)
      [-18.6, 8.85, 106.1, 0.85, 0.58, 0.72],
      [-18.4, 8.82, 104.7, 0.74, 0.48, 0.64],
      [-14.5, 8.82, 106.0, 0.82, 0.54, 0.70],
      [-14.2, 8.80, 104.6, 0.68, 0.44, 0.58],
      [-17.4, 8.76, 104.1, 0.55, 0.36, 0.48],
      [-15.2, 8.78, 107.4, 0.62, 0.42, 0.56],
      [-18.0, 8.78, 107.5, 0.66, 0.44, 0.58],
      [-19.8, 11.4, 107.5, 1.35, 1.15, 1.05],
    ];
    const rInst = new THREE.InstancedMesh(rGeo, rMat, specs.length);
    rInst.name = 'barranco_waterfall_rocks';
    rInst.castShadow = true;
    rInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    specs.forEach(([x, y, z, sx, sy, sz], i) => {
      dummy.position.set(x, y, z);
      dummy.rotation.set((rng() - 0.5) * 0.25, rng() * Math.PI * 2, (rng() - 0.5) * 0.25);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      rInst.setMatrixAt(i, dummy.matrix);
      col.setHex(palette[i % palette.length]);
      rInst.setColorAt(i, col);
    });
    rInst.instanceMatrix.needsUpdate = true;
    if (rInst.instanceColor) rInst.instanceColor.needsUpdate = true;
    wfGroup.add(rInst);
  }

  // 6. Lush mossy canyon shrubs, wildflower accents below railing, and 5 framing trees
  {
    const rng = mulberry32(491823);
    const shrubGeo = new THREE.IcosahedronGeometry(1, 1);
    const leafDark = new THREE.MeshStandardMaterial({ color: 0x3b632d, roughness: 0.94, flatShading: true });
    const leafOlive = new THREE.MeshStandardMaterial({ color: 0x527a38, roughness: 0.92, flatShading: true });
    const flowerYellow = new THREE.MeshStandardMaterial({ color: 0xdcb943, roughness: 0.86 });

    const addShrubCluster = (sx, sy, sz, rad, addYellowFlowers = false) => {
      const puffs = [
        [0, rad * 0.42, 0, rad, leafDark],
        [rad * 0.48, rad * 0.30, -rad * 0.22, rad * 0.72, leafOlive],
        [-rad * 0.44, rad * 0.32, rad * 0.25, rad * 0.68, leafOlive],
        [rad * 0.14, rad * 0.72, rad * 0.10, rad * 0.56, leafDark],
      ];
      for (const [ox, oy, oz, sr, mat] of puffs) {
        const m = new THREE.Mesh(shrubGeo, mat);
        m.position.set(sx + ox, sy + oy, sz + oz);
        m.scale.set(sr * 1.15, sr * 0.76, sr * 1.10);
        m.castShadow = true;
        m.receiveShadow = true;
        wfGroup.add(m);
      }
      if (addYellowFlowers) {
        for (let f = 0; f < 4; f++) {
          const fl = new THREE.Mesh(shrubGeo, flowerYellow);
          fl.position.set(
            sx + (rng() - 0.5) * rad * 1.3,
            sy + rad * (0.48 + rng() * 0.42),
            sz + (rng() - 0.5) * rad * 1.3
          );
          fl.scale.setScalar(0.11 + rng() * 0.06);
          wfGroup.add(fl);
        }
      }
    };

    // Grounded cliff-base boulders and upper crest-rim shrubs (no hovering mid-face puffs)
    const ledgeShrubs = [
      [-19.2, 16.4, 108.9, 0.72],
      [-14.2, 16.0, 108.8, 0.70],
      [-20.4, 9.2, 106.8, 0.68],
      [-13.4, 9.1, 106.8, 0.65],
      [-19.1, 8.85, 105.4, 0.60],
      [-13.9, 8.85, 105.5, 0.58],
    ];
    for (const [sx, sy, sz, rad] of ledgeShrubs) {
      addShrubCluster(sx, sy, sz, rad, false);
    }

    // Slope foliage directly outside SOUTH-RAIL-E1 (kept strictly below y = 17.5 m so view stays open!)
    const railShrubs = [
      [-25.8, 90.2, 0.95],
      [-23.0, 87.2, 0.92],
      [-20.4, 83.4, 0.88],
    ];
    for (const [sx, sz, rad] of railShrubs) {
      const sy = Math.min(16.6, getElevation(sx, sz) - 0.35);
      addShrubCluster(sx, sy, sz, rad, true);
    }

    // Fern tufts along the damp ledges and pool rim
    if (materials && materials.sanVicenteGrassTuft) {
      const p1 = new THREE.PlaneGeometry(1, 1);
      const p2 = new THREE.PlaneGeometry(1, 1);
      p2.rotateY(Math.PI * 0.45);
      const n1 = p1.toNonIndexed();
      const n2 = p2.toNonIndexed();
      const vCount = n1.attributes.position.count + n2.attributes.position.count;
      const tPos = new Float32Array(vCount * 3);
      const tNorm = new Float32Array(vCount * 3);
      const tUv = new Float32Array(vCount * 2);
      tPos.set(n1.attributes.position.array, 0);
      tPos.set(n2.attributes.position.array, n1.attributes.position.array.length);
      tNorm.set(n1.attributes.normal.array, 0);
      tNorm.set(n2.attributes.normal.array, n1.attributes.normal.array.length);
      tUv.set(n1.attributes.uv.array, 0);
      tUv.set(n2.attributes.uv.array, n1.attributes.uv.array.length);
      const fernGeo = new THREE.BufferGeometry();
      fernGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
      fernGeo.setAttribute('normal', new THREE.BufferAttribute(tNorm, 3));
      fernGeo.setAttribute('uv', new THREE.BufferAttribute(tUv, 2));

      const fernSpecs = [
        [-19.2, 9.7, 107.1, 0.9, 0.55],
        [-18.8, 12.2, 107.8, 0.8, 0.50],
        [-14.5, 9.5, 107.2, 0.85, 0.52],
        [-14.2, 12.6, 107.9, 0.78, 0.48],
        [-18.7, 9.0, 105.6, 0.75, 0.45],
        [-14.6, 9.0, 105.3, 0.72, 0.44],
      ];
      const fInst = new THREE.InstancedMesh(fernGeo, materials.sanVicenteGrassTuft, fernSpecs.length);
      fInst.name = 'barranco_waterfall_ferns';
      const dummy = new THREE.Object3D();
      const col = new THREE.Color(0x4c7c32);
      fernSpecs.forEach(([fx, fy, fz, w, h], i) => {
        dummy.position.set(fx, fy, fz);
        dummy.rotation.set(0, rng() * Math.PI * 2, 0);
        dummy.scale.set(w, h, w);
        dummy.updateMatrix();
        fInst.setMatrixAt(i, dummy.matrix);
        fInst.setColorAt(i, col);
      });
      fInst.instanceMatrix.needsUpdate = true;
      if (fInst.instanceColor) fInst.instanceColor.needsUpdate = true;
      wfGroup.add(fInst);
    }

    // 5 sightline-verified canyon deciduous trees framing the waterfall (matching image_2.png)
    const barkMat = createBarkMaterial();
    const crownDark = new THREE.MeshStandardMaterial({ color: 0x456b30, roughness: 0.92, flatShading: true });
    const crownMid = new THREE.MeshStandardMaterial({ color: 0x5c843c, roughness: 0.90, flatShading: true });

    const addFramingTree = (tx, tz, trunkH, leanZRot, crownRadius, crownHeightOffset, tint, slender = false) => {
      const ty = getElevation(tx, tz) - 1.15;
      const tGrp = new THREE.Group();
      tGrp.position.set(tx, ty, tz);
      tGrp.rotation.z = leanZRot;

      const tr = new THREE.Mesh(
        new THREE.CylinderGeometry(slender ? 0.18 : 0.24, slender ? 0.30 : 0.42, trunkH + 0.6, 8),
        barkMat
      );
      tr.position.y = (trunkH + 0.6) * 0.5;
      tr.castShadow = true;
      tr.receiveShadow = true;
      tGrp.add(tr);

      const cMat = tint === 'mid' ? crownMid : crownDark;
      const blobs = [
        [0, crownHeightOffset + 0.6, 0, crownRadius],
        [crownRadius * 0.55, crownHeightOffset + 0.2, crownRadius * 0.25, crownRadius * 0.72],
        [-crownRadius * 0.52, crownHeightOffset + 0.3, -crownRadius * 0.28, crownRadius * 0.70],
        [0.2, crownHeightOffset + 0.6 + crownRadius * 0.45, -0.2, crownRadius * 0.65],
      ];
      for (const [bx, by, bz, br] of blobs) {
        const cm = new THREE.Mesh(shrubGeo, cMat);
        cm.position.set(bx, by, bz);
        cm.scale.set(br * 1.12, br * 0.88, br * 1.08);
        cm.castShadow = true;
        cm.receiveShadow = true;
        tGrp.add(cm);
      }
      wfGroup.add(tGrp);
    };

    // Iconic leaning foreground-right tree (West bank): bare weathered bark trunk framing the falls
    addFramingTree(-22.2, 103.8, 10.2, -0.22, 1.75, 10.5, 'mid', true);
    // Upper flanking & backdrop canyon canopy (all clear of stone-path & barranco sightlines)
    addFramingTree(-23.8, 113.5, 6.2, -0.05, 2.65, 6.6, 'dark');
    addFramingTree(-20.4, 117.5, 6.6, 0.04, 2.75, 7.0, 'mid');
    addFramingTree(-13.2, 117.0, 6.4, -0.04, 2.70, 6.8, 'dark');
    addFramingTree(-10.4, 114.5, 6.4, 0.05, 2.55, 6.8, 'mid');
  }

  // 7. Register solid collision polygon so walkers stop cleanly at the waterfall cliff face
  registerCollisionPoly(
    collisionPolys,
    'BARRANCO-WATERFALL-CLIFF',
    {
      exterior: [
        [-22.2, 107.9],
        [-11.4, 107.9],
        [-11.4, 114.4],
        [-22.2, 114.4],
      ],
    },
    { jumpable: false }
  );

  let elapsed = 0;
  return {
    group: wfGroup,
    update(dt) {
      elapsed += dt;
      mainCurtainApi.tex.offset.y -= dt * 1.45;
      veilCurtainApi.tex.offset.y -= dt * 1.95;
      feederWater.waterTex.offset.y -= dt * 0.55;
      feederWater.waterBump.offset.y -= dt * 0.42;

      foamMesh.rotation.y += dt * 0.35;
      const pulse = 1.0 + 0.055 * Math.sin(elapsed * 4.2);
      foamMesh.scale.set(pulse, 1.0, pulse * 0.94);

      for (const mp of mistPuffs) {
        const cycle = (elapsed * 0.55 + mp.phase) % 2.0;
        const t = cycle / 2.0;
        mp.mesh.position.y = poolWaterY + 0.35 + t * 1.65;
        mp.mesh.scale.setScalar(0.82 + t * 0.45);
      }
    },
  };
}

function mergeNonIndexedGeometries(geos, includeColor = false) {
  const normalized = geos.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g;
    if (!ng.attributes.normal) ng.computeVertexNormals();
    return ng;
  });
  let totalVerts = 0;
  for (const ng of normalized) totalVerts += ng.attributes.position.count;
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const colors = includeColor ? new Float32Array(totalVerts * 3) : null;
  let offset = 0;
  for (const ng of normalized) {
    const pos = ng.attributes.position.array;
    const norm = ng.attributes.normal.array;
    positions.set(pos, offset);
    normals.set(norm, offset);
    if (includeColor && ng.attributes.color) {
      colors.set(ng.attributes.color.array, offset);
    }
    offset += pos.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  if (includeColor) out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  out.computeBoundingBox();
  return out;
}

function buildUpperBedRibbon(samples, totalLen, getUpperBarrancoBedY, getElevation, mat) {
  const step = 1.2;
  const crossSegs = 8;
  const sList = [];
  for (let s = 0; s < totalLen; s += step) sList.push(s);
  sList.push(totalLen);

  const verts = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < sList.length; i++) {
    const s = sList[i];
    const sp = interpolateSample(samples, s);
    const bedY = getUpperBarrancoBedY(sp.x, sp.z);
    // Soft fade at southern source head and clean shelf transition into waterfall feeder
    const startDrop = s < 8.0 ? (1.0 - s / 8.0) * 0.08 : 0;
    const mouthFade = s > totalLen - 6.0 ? Math.min(1, (s - (totalLen - 6.0)) / 6.0) : 0;
    const hw = sp.bedHw;

    for (let j = 0; j <= crossSegs; j++) {
      const u = j / crossSegs;
      const lat = (u - 0.5) * 2.0 * hw;
      const px = sp.x + sp.nx * lat;
      const pz = sp.z + sp.nz * lat;
      const absFrac = Math.abs(u - 0.5) * 2.0; // 0 center -> 1 edge
      const bedH = bedY + 0.045 + absFrac * absFrac * (0.135 - 0.015 * mouthFade) - startDrop;
      let y = bedH;
      if (absFrac > 0.34 && mouthFade < 1.0) {
        const surfH = Math.min(getElevation(px, pz) + 0.045, bedH + 0.36);
        const b = Math.min(1, (absFrac - 0.34) / 0.42) * (1.0 - mouthFade);
        y = Math.max(bedH, bedH + (surfH - bedH) * b);
      }
      verts.push(px, y, pz);
      uvs.push(u, s / 6.0);
    }
  }

  const stride = crossSegs + 1;
  for (let i = 0; i < sList.length - 1; i++) {
    for (let j = 0; j < crossSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  geo.computeBoundingBox();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'barranco_upper_bed';
  mesh.receiveShadow = true;
  mesh.userData.isWalkableGround = true;
  return mesh;
}

function buildUpperWaterRibbon(samples, totalLen, getUpperBarrancoBedY, mat) {
  const step = 1.2;
  const crossSegs = 4;
  const sList = [];
  for (let s = 0; s < totalLen; s += step) sList.push(s);
  sList.push(totalLen);

  const verts = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i < sList.length; i++) {
    const s = sList[i];
    const sp = interpolateSample(samples, s);
    const bedY = getUpperBarrancoBedY(sp.x, sp.z);
    const startTaper = s < 10.0 ? 0.55 + 0.45 * (s / 10.0) : 1.0;
    const mouthT = s > totalLen - 6.0 ? Math.min(1, (s - (totalLen - 6.0)) / 6.0) : 0;
    const ms = mouthT * mouthT * (3 - 2 * mouthT);
    const wMod = 0.86 + 0.18 * Math.sin(s * 0.25) + 0.10 * Math.cos(s * 0.53);
    const shiftRaw = Math.sin(s * 0.21) * 0.15;
    const shift = shiftRaw * (1.0 - ms);
    const waterHwRaw = sp.waterHw * 0.88 * wMod * startTaper;
    // Match barranco_waterfall_feeder mouth (hw = 0.555, y = 16.06) seamlessly
    const waterHw = waterHwRaw * (1.0 - ms) + 0.555 * ms;
    const waterY = bedY + 0.095;

    for (let j = 0; j <= crossSegs; j++) {
      const u = j / crossSegs;
      const lat = shift + (u - 0.5) * 2.0 * waterHw;
      verts.push(sp.x + sp.nx * lat, waterY, sp.z + sp.nz * lat);
      uvs.push(u, s / 4.2);
    }
  }

  const stride = crossSegs + 1;
  for (let i = 0; i < sList.length - 1; i++) {
    for (let j = 0; j < crossSegs; j++) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'barranco_upper_water';
  mesh.receiveShadow = true;
  mesh.renderOrder = 2;
  return mesh;
}

/**
 * Single merged BufferGeometry of rugged wet-base limestone stream rocks and natural
 * riffle steps along the upstream South rocky barranco.
 */
function buildUpperStreamRocksMesh(samples, totalLen, getUpperBarrancoBedY) {
  const rng = mulberry32(319741);
  const topPalette = [
    new THREE.Color(0xc2bbb0),
    new THREE.Color(0xb4aea1),
    new THREE.Color(0xa19e95),
    new THREE.Color(0xc9c2b4),
  ];
  const wetBaseCol = new THREE.Color(0x52574f);
  const tmpCol = new THREE.Color();

  const stoneSpecs = [];
  const pushStone = (sPos, lat, rx, ry, rz, targetTopAboveBed) => {
    const stS = Math.max(4.5, Math.min(totalLen - 3.5, sPos));
    const sp = interpolateSample(samples, stS);
    const sx = sp.x + sp.nx * lat;
    const sz = sp.z + sp.nz * lat;
    const bedY = getUpperBarrancoBedY(sx, sz);
    stoneSpecs.push({
      x: sx,
      bedY,
      z: sz,
      rx,
      ry,
      rz,
      topOff: targetTopAboveBed,
      rotY: rng() * Math.PI * 2,
      topCol: topPalette[Math.floor(rng() * topPalette.length)],
      seed: rng() * 100.0,
    });
  };

  let s = 6.0;
  while (s <= totalLen - 4.5) {
    const sp0 = interpolateSample(samples, s);
    const count = rng() > 0.45 ? 3 : 2;
    const maxLat = Math.min(1.05, sp0.bedHw * 0.58);
    const skew = (rng() - 0.5) * 1.2;
    for (let k = 0; k < count; k++) {
      const f = count === 1 ? 0 : k / (count - 1) - 0.5;
      const lat = f * 2.0 * maxLat + (rng() - 0.5) * 0.16;
      const sOff = f * skew + (rng() - 0.5) * 0.25;
      const rx = 0.24 + rng() * 0.24;
      const rz = 0.22 + rng() * 0.22;
      const ry = 0.15 + rng() * 0.09;
      const topOff = 0.17 + rng() * 0.10;
      pushStone(s + sOff, lat, rx, ry, rz, topOff);
    }

    const nextStep = 3.2 + rng() * 1.6;
    const nScatter = 2 + Math.floor(rng() * 3);
    for (let m = 0; m < nScatter; m++) {
      const rs = s + 0.7 + rng() * Math.max(0.5, nextStep - 1.4);
      if (rs > totalLen - 4.5) continue;
      const spR = interpolateSample(samples, rs);
      const sideBias = rng() > 0.25 ? (rng() > 0.5 ? 1 : -1) * (0.28 + rng() * 0.62) : (rng() - 0.5) * 0.45;
      const lat = sideBias * Math.min(1.32, spR.bedHw * 0.74);
      const rx = 0.16 + rng() * 0.20;
      const rz = 0.15 + rng() * 0.18;
      const ry = 0.13 + rng() * 0.08;
      const topOff = 0.14 + rng() * 0.11;
      pushStone(rs, lat, rx, ry, rz, topOff);
    }
    s += nextStep;
  }

  const baseGeo = new THREE.IcosahedronGeometry(1, 1);
  const origPos = baseGeo.attributes.position.array;
  const vertsPerStone = origPos.length / 3;
  const weldMap = new Int32Array(vertsPerStone);
  const keyToWeld = new Map();
  let uniqueCount = 0;
  for (let v = 0; v < vertsPerStone; v++) {
    const key = `${Math.round(origPos[v * 3] * 1000)},${Math.round(origPos[v * 3 + 1] * 1000)},${Math.round(origPos[v * 3 + 2] * 1000)}`;
    let wid = keyToWeld.get(key);
    if (wid === undefined) {
      wid = uniqueCount++;
      keyToWeld.set(key, wid);
    }
    weldMap[v] = wid;
  }

  const totalVerts = stoneSpecs.length * vertsPerStone;
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const colors = new Float32Array(totalVerts * 3);

  const localPos = new Float32Array(vertsPerStone * 3);
  const weldNorm = new Float32Array(uniqueCount * 3);

  let vOffset = 0;
  for (let i = 0; i < stoneSpecs.length; i++) {
    const st = stoneSpecs[i];
    const cosR = Math.cos(st.rotY);
    const sinR = Math.sin(st.rotY);

    for (let v = 0; v < vertsPerStone; v++) {
      const idx = v * 3;
      let vx = origPos[idx];
      let vy = origPos[idx + 1];
      let vz = origPos[idx + 2];

      const lump =
        0.86 +
        0.16 * Math.sin(vx * 3.1 + st.seed) * Math.cos(vz * 2.7 - st.seed * 0.7) +
        0.09 * Math.sin((vx + vz) * 4.3 + st.seed * 1.3);
      vx *= lump;
      vz *= lump;

      if (vy > 0.24) vy = 0.24 + (vy - 0.24) * 0.34;
      else if (vy < -0.55) vy = -0.55 + (vy + 0.55) * 0.40;

      localPos[idx] = vx * st.rx;
      localPos[idx + 1] = (vy - 0.46) * st.ry + st.topOff;
      localPos[idx + 2] = vz * st.rz;
    }

    weldNorm.fill(0);
    for (let v = 0; v < vertsPerStone; v += 3) {
      const i0 = v * 3;
      const i1 = (v + 1) * 3;
      const i2 = (v + 2) * 3;
      const e1x = localPos[i1] - localPos[i0];
      const e1y = localPos[i1 + 1] - localPos[i0 + 1];
      const e1z = localPos[i1 + 2] - localPos[i0 + 2];
      const e2x = localPos[i2] - localPos[i0];
      const e2y = localPos[i2 + 1] - localPos[i0 + 1];
      const e2z = localPos[i2 + 2] - localPos[i0 + 2];
      const fnx = e1y * e2z - e1z * e2y;
      const fny = e1z * e2x - e1x * e2z;
      const fnz = e1x * e2y - e1y * e2x;
      for (let k = 0; k < 3; k++) {
        const wIdx = weldMap[v + k] * 3;
        weldNorm[wIdx] += fnx;
        weldNorm[wIdx + 1] += fny;
        weldNorm[wIdx + 2] += fnz;
      }
    }
    for (let w = 0; w < uniqueCount; w++) {
      const wIdx = w * 3;
      const len = Math.hypot(weldNorm[wIdx], weldNorm[wIdx + 1], weldNorm[wIdx + 2]) || 1.0;
      weldNorm[wIdx] /= len;
      weldNorm[wIdx + 1] /= len;
      weldNorm[wIdx + 2] /= len;
    }

    for (let v = 0; v < vertsPerStone; v++) {
      const idx = v * 3;
      const lx = localPos[idx];
      const ly = localPos[idx + 1];
      const lz = localPos[idx + 2];
      const wIdx = weldMap[v] * 3;
      const lnx = weldNorm[wIdx];
      const lny = weldNorm[wIdx + 1];
      const lnz = weldNorm[wIdx + 2];

      const outIdx = (vOffset + v) * 3;
      positions[outIdx] = st.x + lx * cosR + lz * sinR;
      positions[outIdx + 1] = st.bedY + ly;
      positions[outIdx + 2] = st.z - lx * sinR + lz * cosR;

      normals[outIdx] = lnx * cosR + lnz * sinR;
      normals[outIdx + 1] = lny;
      normals[outIdx + 2] = -lnx * sinR + lnz * cosR;

      const uvIdx = (vOffset + v) * 2;
      uvs[uvIdx] = lx * 1.4;
      uvs[uvIdx + 1] = lz * 1.4;

      const hBlend = Math.max(0, Math.min(1, (ly - 0.05) / Math.max(0.08, st.topOff - 0.05)));
      tmpCol.copy(wetBaseCol).lerp(st.topCol, hBlend);
      colors[outIdx] = tmpCol.r;
      colors[outIdx + 1] = tmpCol.g;
      colors[outIdx + 2] = tmpCol.b;
    }
    vOffset += vertsPerStone;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeBoundingBox();

  const mat = createLimestoneRockMaterial(true);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'barranco_upper_stones';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.userData.isWalkableGround = true;
  return mesh;
}

/**
 * Instanced low Pyrenean scrub ("matorrales") flanking both banks of the upstream
 * South barranco: boxwood cushions (boj), low juniper/heath (bajo), and gorse (aliaga).
 */
function buildUpperBankMatorrales(samples, totalLen, getElevation) {
  const matGroup = new THREE.Group();
  matGroup.name = 'barranco_upper_matorrales';

  const rng = mulberry32(741853);

  // Archetype 1: Pyrenean boxwood (boj) — dense evergreen low cushion, root skirt to y = -0.22
  const bojLobes = [
    [0.0, 0.34, 0.0, 0.56, 1.18, 0.72, 1.10],
    [0.44, 0.22, 0.16, 0.42, 1.12, 0.74, 1.06],
    [-0.42, 0.24, -0.18, 0.44, 1.10, 0.72, 1.04],
    [0.10, 0.18, -0.40, 0.38, 1.08, 0.70, 1.05],
    [-0.14, 0.20, 0.38, 0.40, 1.06, 0.70, 1.06],
    [0.05, 0.64, -0.04, 0.42, 1.08, 0.74, 1.04],
  ].map(([lx, ly, lz, lr, sx, sy, sz]) => {
    const d = new THREE.DodecahedronGeometry(lr, 1);
    d.scale(sx, sy, sz);
    d.translate(lx, ly, lz);
    return d;
  });
  // Ensure skirt reaches y = -0.22 so bushes embed cleanly into steep slopes
  const bojSkirt = new THREE.DodecahedronGeometry(0.46, 0);
  bojSkirt.scale(1.25, 0.48, 1.18);
  bojSkirt.translate(0, 0.0, 0);
  bojLobes.push(bojSkirt);
  const bojGeo = mergeNonIndexedGeometries(bojLobes, false);
  const bojMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.93,
    flatShading: true,
  });
  const bojPalette = [0x2f4a28, 0x3a572c, 0x466331, 0x3d542d, 0x4f6936, 0x344d2a];

  // Archetype 2: Low spreading juniper / mountain heath (bajo) — root skirt to y = -0.20
  const bajoLobes = [
    [0.0, 0.18, 0.0, 0.50, 1.32, 0.56, 1.24],
    [0.42, 0.12, -0.14, 0.38, 1.24, 0.54, 1.12],
    [-0.40, 0.14, 0.18, 0.40, 1.20, 0.54, 1.16],
    [0.12, 0.10, 0.38, 0.34, 1.18, 0.52, 1.10],
    [-0.10, 0.34, -0.06, 0.36, 1.16, 0.62, 1.12],
  ].map(([lx, ly, lz, lr, sx, sy, sz]) => {
    const g = new THREE.IcosahedronGeometry(lr, 1);
    g.scale(sx, sy, sz);
    g.translate(lx, ly, lz);
    return g;
  });
  const bajoGeo = mergeNonIndexedGeometries(bajoLobes, false);
  const bajoMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.95,
    flatShading: true,
  });
  const bajoPalette = [0x4a5c32, 0x5b6a3a, 0x3b4b2b, 0x626b3d, 0x445630, 0x536236];

  // Archetype 3: Compact Pyrenean aliaga / gorse cushion with vertex-colored golden blossoms
  const paintNonIndexed = (geo, hex) => {
    const ng = geo.index ? geo.toNonIndexed() : geo;
    const count = ng.attributes.position.count;
    const cArr = new Float32Array(count * 3);
    const col = new THREE.Color(hex);
    for (let i = 0; i < count; i++) {
      cArr[i * 3] = col.r;
      cArr[i * 3 + 1] = col.g;
      cArr[i * 3 + 2] = col.b;
    }
    ng.setAttribute('color', new THREE.BufferAttribute(cArr, 3));
    return ng;
  };
  const aliagaParts = [
    [0.0, 0.24, 0.0, 0.44, 1.16, 0.68, 1.10, 0x4b5c2f],
    [0.32, 0.16, 0.14, 0.32, 1.08, 0.66, 1.04, 0x566834],
    [-0.30, 0.18, -0.14, 0.34, 1.10, 0.66, 1.02, 0x415229],
    [0.02, 0.44, -0.02, 0.30, 1.06, 0.68, 1.04, 0x506232],
    // Subtle golden-ochre bloom dots
    [0.24, 0.44, 0.14, 0.10, 1.0, 0.85, 1.0, 0xcfae3e],
    [-0.22, 0.42, 0.12, 0.09, 1.0, 0.85, 1.0, 0xd8ba4d],
    [0.08, 0.64, -0.08, 0.10, 1.0, 0.82, 1.0, 0xd8ba4d],
    [-0.08, 0.56, -0.22, 0.08, 1.0, 0.85, 1.0, 0xcfae3e],
    [0.16, 0.38, -0.24, 0.09, 1.0, 0.85, 1.0, 0xcfae3e],
  ].map(([lx, ly, lz, lr, sx, sy, sz, hex]) => {
    const g = new THREE.IcosahedronGeometry(lr, 1);
    g.scale(sx, sy, sz);
    g.translate(lx, ly, lz);
    return paintNonIndexed(g, hex);
  });
  const aliagaGeo = mergeNonIndexedGeometries(aliagaParts, true);
  const aliagaMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.92,
    flatShading: true,
  });

  const bojItems = [];
  const bajoItems = [];
  const aliagaItems = [];

  const placeCandidates = (targetList, count, archetype) => {
    for (let i = 0; i < count; i++) {
      const s = 4.0 + rng() * (totalLen - 7.5);
      // Organic thicket clustering along the valley corridor
      const clump = 0.55 + 0.45 * Math.sin(s * 0.11 + (i & 1 ? 1.7 : 0.2));
      if (rng() > clump * 0.92 + 0.18) continue;

      const sp = interpolateSample(samples, s);
      // Balanced alternation across West (-1) and East (+1) banks
      const side = (i & 1) === 0 ? -1 : 1;
      const innerBand = rng() < 0.52;
      const offset = innerBand
        ? sp.bedHw + 0.55 + rng() * 2.85
        : sp.bedHw + 3.2 + rng() * 6.0;
      const lat = side * offset;
      const x = sp.x + sp.nx * lat;
      const z = sp.z + sp.nz * lat;

      if (z < 115.5 || z > 493.0) continue;
      if (Math.hypot(x + 16.6, z - 110.5) < 6.0) continue;
      if (z < 126.0 && x < -42.0) continue;

      let sx;
      let sy;
      let sz;
      let approxR;
      if (archetype === 'boj') {
        sx = 0.60 + rng() * 0.60;
        sy = 0.55 + rng() * 0.70;
        sz = sx * (0.88 + rng() * 0.24);
        approxR = 0.82 * Math.max(sx, sz);
      } else if (archetype === 'bajo') {
        sx = 0.55 + rng() * 0.60;
        sy = 0.50 + rng() * 0.65;
        sz = sx * (0.86 + rng() * 0.28);
        approxR = 0.78 * Math.max(sx, sz);
      } else {
        sx = 0.55 + rng() * 0.50;
        sy = 0.52 + rng() * 0.53;
        sz = sx * (0.88 + rng() * 0.24);
        approxR = 0.68 * Math.max(sx, sz);
      }

      // Global channel checks (guards sharp meanders)
      const uq = queryUpperBarranco(x, z);
      if (!uq || uq.dist < uq.bedHw + 0.45 + approxR * 0.35) continue;
      const lq = queryBarranco(x, z);
      if (lq && lq.dist < lq.bedHw + 1.0) continue;

      // Strict footpath & dirt-track clearance
      if (isOnSouthPaths(x, z, 2.4, 1.25)) continue;
      const sq = querySouthFootpath(x, z);
      if (sq && sq.dist < sq.hw + approxR * 0.65 + 0.85) continue;

      // Slope-adapted grounding to avoid floating edges on steep canyon walls
      const cy = getElevation(x, z);
      const d = Math.max(0.55, approxR * 0.62);
      const yPx = getElevation(x + d, z);
      const yNx = getElevation(x - d, z);
      const yPz = getElevation(x, z + d);
      const yNz = getElevation(x, z - d);
      const minPerimY = Math.min(yPx, yNx, yPz, yNz);
      if (cy - minPerimY > 0.80) continue;

      const baseY = Math.min(cy, minPerimY + 0.14) - 0.15;
      const slopeX = (yPx - yNx) / (2 * d);
      const slopeZ = (yPz - yNz) / (2 * d);
      const tiltX = Math.max(-0.36, Math.min(0.36, -Math.atan(slopeZ) * 0.40));
      const tiltZ = Math.max(-0.36, Math.min(0.36, Math.atan(slopeX) * 0.40));

      let hexOrTint;
      if (archetype === 'boj') hexOrTint = bojPalette[Math.floor(rng() * bojPalette.length)];
      else if (archetype === 'bajo') hexOrTint = bajoPalette[Math.floor(rng() * bajoPalette.length)];
      else hexOrTint = 0.88 + rng() * 0.22;

      targetList.push({ x, y: baseY, z, sx, sy, sz, yaw: rng() * Math.PI * 2, tiltX, tiltZ, color: hexOrTint });
    }
  };

  placeCandidates(bojItems, 1180, 'boj');
  placeCandidates(bajoItems, 1020, 'bajo');
  placeCandidates(aliagaItems, 320, 'aliaga');

  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  const qTilt = new THREE.Quaternion();
  const qYaw = new THREE.Quaternion();
  const tiltEuler = new THREE.Euler(0, 0, 0, 'XYZ');
  const upAxis = new THREE.Vector3(0, 1, 0);

  const buildInstancedLayer = (name, geo, mat, items, castShadow, isTint) => {
    if (items.length === 0) return;
    const inst = new THREE.InstancedMesh(geo, mat, items.length);
    inst.name = name;
    inst.castShadow = castShadow;
    inst.receiveShadow = true;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      dummy.position.set(it.x, it.y, it.z);
      tiltEuler.set(it.tiltX, 0, it.tiltZ);
      qTilt.setFromEuler(tiltEuler);
      qYaw.setFromAxisAngle(upAxis, it.yaw);
      dummy.quaternion.multiplyQuaternions(qTilt, qYaw);
      dummy.scale.set(it.sx, it.sy, it.sz);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      if (isTint) col.setRGB(it.color, it.color, it.color);
      else col.setHex(it.color);
      inst.setColorAt(i, col);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    matGroup.add(inst);
  };

  buildInstancedLayer('barranco_upper_matorral_boj', bojGeo, bojMat, bojItems, true, false);
  buildInstancedLayer('barranco_upper_matorral_bajo', bajoGeo, bajoMat, bajoItems, false, false);
  buildInstancedLayer('barranco_upper_matorral_aliaga', aliagaGeo, aliagaMat, aliagaItems, false, true);

  return matGroup;
}

/**
 * Builds the complete East rocky barranco: cobble bed ribbons, shallow animated water
 * trickle, walkable flat-topped stepping stones, instanced cobbles & boulders, streamside
 * rushes, the arched stone culvert beneath 1A-Riverbank-East, the upstream waterfall,
 * and (when getUpperBarrancoBedY is provided) the upstream South canyon extension with
 * flanking low scrub vegetation (matorrales).
 */
export function buildEastBarranco(
  scene,
  getElevation,
  getBarrancoBedY,
  materials,
  collisionPolys,
  getUpperBarrancoBedY = null
) {
  const group = new THREE.Group();
  group.name = 'east_barranco';
  scene.add(group);

  const samples = getBarrancoSamples(1.2);
  const totalLen = samples[samples.length - 1].arcLen;

  // Locate arcLen closest to culvert center
  let culvertArcLen = 0;
  let bestCulvD2 = Infinity;
  for (let i = 0; i < samples.length; i++) {
    const dx = samples[i].vals[0] - BARRANCO_CULVERT.x;
    const dz = samples[i].vals[1] - BARRANCO_CULVERT.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestCulvD2) {
      bestCulvD2 = d2;
      culvertArcLen = samples[i].arcLen;
    }
  }

  // 1. Stream bed ribbons (West & East walkable; culvert interior NOT tagged walkableGround)
  const bedMat = createStreamBedMaterial();
  group.add(
    buildBedRibbon(samples, 0, culvertArcLen - 2.25, totalLen, getBarrancoBedY, getElevation, culvertArcLen, bedMat, {
      name: 'barranco_bed_west',
      walkable: true,
      crossSegs: 8,
    })
  );
  group.add(
    buildBedRibbon(samples, culvertArcLen - 2.65, culvertArcLen + 2.65, totalLen, getBarrancoBedY, getElevation, culvertArcLen, bedMat, {
      name: 'barranco_bed_culvert',
      walkable: false,
      insideCulvert: true,
      crossSegs: 4,
    })
  );
  group.add(
    buildBedRibbon(samples, culvertArcLen + 2.25, totalLen, totalLen, getBarrancoBedY, getElevation, culvertArcLen, bedMat, {
      name: 'barranco_bed_east',
      walkable: true,
      crossSegs: 8,
    })
  );

  // 2. Shallow animated mountain water trickle (only 0.080 m above bedY)
  const waterApi = createShallowWaterMaterials();
  group.add(buildWaterRibbon(samples, totalLen, culvertArcLen, getBarrancoBedY, waterApi.mat));

  // 3. Walkable flat-topped stepping stones & emergent rocks (single merged mesh with isWalkableGround = true)
  group.add(buildSteppingStonesMesh(samples, totalLen, culvertArcLen, getBarrancoBedY));

  // Reusable instanced geometries/materials shared between lower and upper barranco
  const cobbleGeo = new THREE.SphereGeometry(1, 8, 6);
  {
    const cp = cobbleGeo.attributes.position;
    const cuv = new Float32Array(cp.count * 2);
    for (let i = 0; i < cp.count; i++) {
      const vx = cp.getX(i);
      const vy = cp.getY(i);
      const vz = cp.getZ(i);
      const n = 0.86 + 0.20 * Math.sin(vx * 3.7 + vz * 2.9);
      cp.setXYZ(i, vx * n, vy * 0.55 * n, vz * n);
      cuv[i * 2] = vx * 0.9;
      cuv[i * 2 + 1] = vz * 0.9;
    }
    cobbleGeo.setAttribute('uv', new THREE.BufferAttribute(cuv, 2));
    cobbleGeo.computeVertexNormals();
  }
  const cobbleMat = createLimestoneRockMaterial(false);

  // 4. Dense river cobbles & wet stones (InstancedMesh, ~920 smooth textured pebbles)
  {
    const rng = mulberry32(550291);
    const palette = [0x636760, 0x7a786f, 0x9e998d, 0xb4aea0, 0x525750];
    const cobbles = [];
    const cobbleCount = Math.round(totalLen * 2.58);
    for (let i = 0; i < cobbleCount; i++) {
      const s = 1.8 + rng() * (totalLen - 3.6);
      if (Math.abs(s - culvertArcLen) < 1.85) continue;
      const sp = interpolateSample(samples, s);
      const inMouth = Math.abs(s - culvertArcLen) < 3.4;
      const maxLat = inMouth ? 0.88 : sp.bedHw * 0.90;
      const lat = (rng() * 2 - 1) * maxLat;
      const x = sp.x + sp.nx * lat;
      const z = sp.z + sp.nz * lat;
      const r = 0.09 + rng() * 0.19;
      const bedY = getBarrancoBedY(x, z);
      // Smaller pebbles sit half-submerged; medium cobbles peek 3-13cm out of trickle
      const peek = r < 0.17 ? 0.03 + rng() * 0.04 : 0.07 + rng() * 0.10;
      const ry = r * (0.72 + rng() * 0.34);
      cobbles.push({
        x,
        y: bedY + peek - ry * 0.25,
        z,
        sx: r * (0.85 + rng() * 0.45),
        sy: ry,
        sz: r * (0.82 + rng() * 0.42),
        rotY: rng() * Math.PI * 2,
        rotX: (rng() - 0.5) * 0.22,
        rotZ: (rng() - 0.5) * 0.22,
        hex: palette[Math.floor(rng() * palette.length)],
      });
    }

    const cobbleInst = new THREE.InstancedMesh(cobbleGeo, cobbleMat, cobbles.length);
    cobbleInst.name = 'barranco_cobbles';
    cobbleInst.castShadow = false;
    cobbleInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    cobbles.forEach((cb, i) => {
      dummy.position.set(cb.x, cb.y, cb.z);
      dummy.rotation.set(cb.rotX, cb.rotY, cb.rotZ);
      dummy.scale.set(cb.sx, cb.sy, cb.sz);
      dummy.updateMatrix();
      cobbleInst.setMatrixAt(i, dummy.matrix);
      col.setHex(cb.hex);
      cobbleInst.setColorAt(i, col);
    });
    cobbleInst.instanceMatrix.needsUpdate = true;
    if (cobbleInst.instanceColor) cobbleInst.instanceColor.needsUpdate = true;
    group.add(cobbleInst);
  }

  const bGeo = new THREE.SphereGeometry(1, 10, 7);
  {
    const bp = bGeo.attributes.position;
    const buv = new Float32Array(bp.count * 2);
    for (let i = 0; i < bp.count; i++) {
      const vx = bp.getX(i);
      const vy = bp.getY(i);
      const vz = bp.getZ(i);
      const d = 0.84 + 0.16 * Math.sin(vx * 3.1 + vz * 2.5) + 0.10 * Math.cos(vy * 3.7 - vx * 2.2);
      bp.setXYZ(i, vx * d, vy * 0.68 * d, vz * d);
      buv[i * 2] = vx * 1.1;
      buv[i * 2 + 1] = vz * 1.1;
    }
    bGeo.setAttribute('uv', new THREE.BufferAttribute(buv, 2));
    bGeo.computeVertexNormals();
  }
  const bMat = createLimestoneRockMaterial(false);

  // 5. Bankside limestone boulders & culvert wingwall riprap (InstancedMesh, scaled with totalLen)
  {
    const rng = mulberry32(812467);
    const palette = [0x9e988c, 0xaba598, 0x8a877d, 0x77766e, 0xbab3a4];
    const boulders = [];

    const bankBoulderCount = Math.round(totalLen * 0.36);
    for (let i = 0; i < bankBoulderCount; i++) {
      const s = 6.0 + rng() * (totalLen - 9.0);
      if (Math.abs(s - culvertArcLen) < 3.4) continue;
      const sp = interpolateSample(samples, s);
      const side = rng() > 0.5 ? 1 : -1;
      const lat = side * (sp.bedHw * 0.72 + rng() * 0.48);
      const x = sp.x + sp.nx * lat;
      const z = sp.z + sp.nz * lat;
      const r = 0.40 + rng() * 0.55;
      const bedY = getBarrancoBedY(x, z);
      const gy = getElevation(x, z);
      const anchorY = Math.min(gy, bedY + 0.12);
      boulders.push({
        x,
        y: anchorY - r * 0.16,
        z,
        sx: r * (0.9 + rng() * 0.4),
        sy: r * (0.58 + rng() * 0.30),
        sz: r * (0.85 + rng() * 0.4),
        rotY: rng() * Math.PI * 2,
        rotX: (rng() - 0.5) * 0.35,
        rotZ: (rng() - 0.5) * 0.35,
        hex: palette[Math.floor(rng() * palette.length)],
      });
    }

    // Protective riprap boulders right along the 4 culvert wingwall toes
    const cosT = Math.cos(Math.atan2(BARRANCO_CULVERT.roadTanX, BARRANCO_CULVERT.roadTanZ));
    const sinT = Math.sin(Math.atan2(BARRANCO_CULVERT.roadTanX, BARRANCO_CULVERT.roadTanZ));
    const wingToes = [
      [-3.5, -1.6], [-4.4, -2.1],
      [-3.5,  1.6], [-4.4,  2.1],
      [ 3.5, -1.6], [ 4.4, -2.1],
      [ 3.5,  1.6], [ 4.4,  2.1],
      [-3.2, -1.1], [-3.2,  1.1],
      [ 3.2, -1.1], [ 3.2,  1.1],
    ];
    for (const [lx, lz] of wingToes) {
      const x = BARRANCO_CULVERT.x + lx * cosT + lz * sinT;
      const z = BARRANCO_CULVERT.z - lx * sinT + lz * cosT;
      const r = 0.36 + rng() * 0.24;
      boulders.push({
        x,
        y: getBarrancoBedY(x, z) + r * 0.16,
        z,
        sx: r * 1.15,
        sy: r * 0.72,
        sz: r * 1.0,
        rotY: rng() * Math.PI * 2,
        rotX: (rng() - 0.5) * 0.25,
        rotZ: (rng() - 0.5) * 0.25,
        hex: palette[Math.floor(rng() * palette.length)],
      });
    }

    const bInst = new THREE.InstancedMesh(bGeo, bMat, boulders.length);
    bInst.name = 'barranco_bank_boulders';
    bInst.castShadow = true;
    bInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    boulders.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.rotation.set(b.rotX, b.rotY, b.rotZ);
      dummy.scale.set(b.sx, b.sy, b.sz);
      dummy.updateMatrix();
      bInst.setMatrixAt(i, dummy.matrix);
      col.setHex(b.hex);
      bInst.setColorAt(i, col);
    });
    bInst.instanceMatrix.needsUpdate = true;
    if (bInst.instanceColor) bInst.instanceColor.needsUpdate = true;
    group.add(bInst);
  }

  let tuftGeo = null;
  if (materials && materials.sanVicenteGrassTuft) {
    const p1 = new THREE.PlaneGeometry(1, 1);
    const p2 = new THREE.PlaneGeometry(1, 1);
    p2.rotateY(Math.PI * 0.45);
    const n1 = p1.toNonIndexed();
    const n2 = p2.toNonIndexed();
    const vCount = n1.attributes.position.count + n2.attributes.position.count;
    const tPos = new Float32Array(vCount * 3);
    const tNorm = new Float32Array(vCount * 3);
    const tUv = new Float32Array(vCount * 2);
    tPos.set(n1.attributes.position.array, 0);
    tPos.set(n2.attributes.position.array, n1.attributes.position.array.length);
    tNorm.set(n1.attributes.normal.array, 0);
    tNorm.set(n2.attributes.normal.array, n1.attributes.normal.array.length);
    tUv.set(n1.attributes.uv.array, 0);
    tUv.set(n2.attributes.uv.array, n1.attributes.uv.array.length);
    tuftGeo = new THREE.BufferGeometry();
    tuftGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
    tuftGeo.setAttribute('normal', new THREE.BufferAttribute(tNorm, 3));
    tuftGeo.setAttribute('uv', new THREE.BufferAttribute(tUv, 2));
  }

  // 6. Streamside grass/sedge tufts along both outer banks (InstancedMesh, scaled with totalLen)
  if (tuftGeo) {
    const rng = mulberry32(903157);
    const tufts = [];
    const rushCount = Math.round(totalLen * 0.68);
    for (let i = 0; i < rushCount; i++) {
      const s = 6.5 + rng() * (totalLen - 9.5);
      if (Math.abs(s - culvertArcLen) < 3.5) continue;
      const sp = interpolateSample(samples, s);
      const side = rng() > 0.5 ? 1 : -1;
      const lat = side * (sp.bedHw * 0.80 + rng() * 0.48);
      const x = sp.x + sp.nx * lat;
      const z = sp.z + sp.nz * lat;
      const h = 0.28 + rng() * 0.24;
      const w = 0.52 + rng() * 0.36;
      const bedY = getBarrancoBedY(x, z);
      const gy = getElevation(x, z);
      const baseY = Math.min(gy, bedY + 0.14);
      tufts.push({
        x,
        y: baseY + h * 0.24 - (x < 122 ? 0.08 : 0),
        z,
        sx: w,
        sy: h,
        ry: rng() * Math.PI * 2,
        r: 0.55 + rng() * 0.24,
        g: 0.85 + rng() * 0.22,
        b: 0.36 + rng() * 0.16,
      });
    }

    const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.sanVicenteGrassTuft, tufts.length);
    tuftInst.name = 'barranco_rushes';
    tuftInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    tufts.forEach((tf, i) => {
      dummy.position.set(tf.x, tf.y, tf.z);
      dummy.rotation.set(0, tf.ry, 0);
      dummy.scale.set(tf.sx, tf.sy, tf.sx);
      dummy.updateMatrix();
      tuftInst.setMatrixAt(i, dummy.matrix);
      col.setRGB(tf.r, tf.g, tf.b);
      tuftInst.setColorAt(i, col);
    });
    tuftInst.instanceMatrix.needsUpdate = true;
    if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
    group.add(tuftInst);
  }

  // 7. Arched stone & concrete culvert carrying the barranco under 1A-Riverbank-East
  group.add(buildRoadCulvert(getElevation, getBarrancoBedY, collisionPolys));

  // 8. Near-vertical rocky waterfall & plunge pool at upstream head
  const waterfallApi = buildBarrancoWaterfall(getElevation, getBarrancoBedY, materials, collisionPolys);
  group.add(waterfallApi.group);

  // 9. Upstream South barranco extension from waterfall head to South border with bankside matorrales
  if (getUpperBarrancoBedY) {
    const upperGroup = new THREE.Group();
    upperGroup.name = 'upper_barranco';
    group.add(upperGroup);

    const upperSamples = getUpperBarrancoSamples(1.2);
    const upperTotalLen = upperSamples[upperSamples.length - 1].arcLen;

    upperGroup.add(buildUpperBedRibbon(upperSamples, upperTotalLen, getUpperBarrancoBedY, getElevation, bedMat));
    upperGroup.add(buildUpperWaterRibbon(upperSamples, upperTotalLen, getUpperBarrancoBedY, waterApi.mat));
    upperGroup.add(buildUpperStreamRocksMesh(upperSamples, upperTotalLen, getUpperBarrancoBedY));

    // Upper instanced cobbles & wet pebbles
    {
      const rng = mulberry32(618203);
      const palette = [0x636760, 0x7a786f, 0x9e998d, 0xb4aea0, 0x525750];
      const cobbles = [];
      const cobbleCount = Math.round(upperTotalLen * 1.95);
      for (let i = 0; i < cobbleCount; i++) {
        const s = 3.0 + rng() * (upperTotalLen - 6.0);
        const sp = interpolateSample(upperSamples, s);
        const lat = (rng() * 2 - 1) * (sp.bedHw * 0.88);
        const x = sp.x + sp.nx * lat;
        const z = sp.z + sp.nz * lat;
        const r = 0.08 + rng() * 0.19;
        const bedY = getUpperBarrancoBedY(x, z);
        const peek = r < 0.16 ? 0.03 + rng() * 0.04 : 0.07 + rng() * 0.10;
        const ry = r * (0.72 + rng() * 0.34);
        cobbles.push({
          x,
          y: bedY + peek - ry * 0.25,
          z,
          sx: r * (0.85 + rng() * 0.45),
          sy: ry,
          sz: r * (0.82 + rng() * 0.42),
          rotY: rng() * Math.PI * 2,
          rotX: (rng() - 0.5) * 0.24,
          rotZ: (rng() - 0.5) * 0.24,
          hex: palette[Math.floor(rng() * palette.length)],
        });
      }
      const cobbleInst = new THREE.InstancedMesh(cobbleGeo, cobbleMat, cobbles.length);
      cobbleInst.name = 'barranco_upper_cobbles';
      cobbleInst.castShadow = false;
      cobbleInst.receiveShadow = true;
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      cobbles.forEach((cb, i) => {
        dummy.position.set(cb.x, cb.y, cb.z);
        dummy.rotation.set(cb.rotX, cb.rotY, cb.rotZ);
        dummy.scale.set(cb.sx, cb.sy, cb.sz);
        dummy.updateMatrix();
        cobbleInst.setMatrixAt(i, dummy.matrix);
        col.setHex(cb.hex);
        cobbleInst.setColorAt(i, col);
      });
      cobbleInst.instanceMatrix.needsUpdate = true;
      if (cobbleInst.instanceColor) cobbleInst.instanceColor.needsUpdate = true;
      upperGroup.add(cobbleInst);
    }

    // Upper bankside limestone boulders (strictly clear of South paths & waterfall cliff)
    {
      const rng = mulberry32(947311);
      const palette = [0x9e988c, 0xaba598, 0x8a877d, 0x77766e, 0xbab3a4];
      const boulders = [];
      const boulderCount = Math.round(upperTotalLen * 0.42);
      for (let i = 0; i < boulderCount; i++) {
        const s = 4.5 + rng() * (upperTotalLen - 8.5);
        const sp = interpolateSample(upperSamples, s);
        const side = (i & 1) === 0 ? -1 : 1;
        const lat = side * (sp.bedHw * 0.72 + rng() * 0.48);
        const x = sp.x + sp.nx * lat;
        const z = sp.z + sp.nz * lat;
        if (z < 114.6 || Math.hypot(x + 16.6, z - 110.5) < 4.5) continue;
        if (isOnSouthPaths(x, z, 2.2, 1.35)) continue;
        const r = 0.34 + rng() * 0.50;
        const bedY = getUpperBarrancoBedY(x, z);
        const gy = getElevation(x, z);
        const anchorY = Math.min(gy, bedY + 0.14);
        boulders.push({
          x,
          y: anchorY - r * 0.16,
          z,
          sx: r * (0.9 + rng() * 0.4),
          sy: r * (0.58 + rng() * 0.30),
          sz: r * (0.85 + rng() * 0.4),
          rotY: rng() * Math.PI * 2,
          rotX: (rng() - 0.5) * 0.35,
          rotZ: (rng() - 0.5) * 0.35,
          hex: palette[Math.floor(rng() * palette.length)],
        });
      }
      if (boulders.length > 0) {
        const bInst = new THREE.InstancedMesh(bGeo, bMat, boulders.length);
        bInst.name = 'barranco_upper_boulders';
        bInst.castShadow = true;
        bInst.receiveShadow = true;
        const dummy = new THREE.Object3D();
        const col = new THREE.Color();
        boulders.forEach((b, i) => {
          dummy.position.set(b.x, b.y, b.z);
          dummy.rotation.set(b.rotX, b.rotY, b.rotZ);
          dummy.scale.set(b.sx, b.sy, b.sz);
          dummy.updateMatrix();
          bInst.setMatrixAt(i, dummy.matrix);
          col.setHex(b.hex);
          bInst.setColorAt(i, col);
        });
        bInst.instanceMatrix.needsUpdate = true;
        if (bInst.instanceColor) bInst.instanceColor.needsUpdate = true;
        upperGroup.add(bInst);
      }
    }

    // Upper streamside grass/sedge tufts along both wet margins
    if (tuftGeo) {
      const rng = mulberry32(412897);
      const tufts = [];
      const rushCount = Math.round(upperTotalLen * 0.55);
      for (let i = 0; i < rushCount; i++) {
        const s = 5.0 + rng() * (upperTotalLen - 9.0);
        const sp = interpolateSample(upperSamples, s);
        const side = (i & 1) === 0 ? -1 : 1;
        const lat = side * (sp.bedHw * 0.80 + rng() * 0.48);
        const x = sp.x + sp.nx * lat;
        const z = sp.z + sp.nz * lat;
        if (z < 114.6 || Math.hypot(x + 16.6, z - 110.5) < 4.5) continue;
        if (isOnSouthPaths(x, z, 2.0, 1.25)) continue;
        const h = 0.26 + rng() * 0.24;
        const w = 0.50 + rng() * 0.34;
        const bedY = getUpperBarrancoBedY(x, z);
        const gy = getElevation(x, z);
        const baseY = Math.min(gy, bedY + 0.14);
        tufts.push({
          x,
          y: baseY + h * 0.22,
          z,
          sx: w,
          sy: h,
          ry: rng() * Math.PI * 2,
          r: 0.52 + rng() * 0.22,
          g: 0.80 + rng() * 0.20,
          b: 0.34 + rng() * 0.14,
        });
      }
      if (tufts.length > 0) {
        const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.sanVicenteGrassTuft, tufts.length);
        tuftInst.name = 'barranco_upper_rushes';
        tuftInst.receiveShadow = true;
        const dummy = new THREE.Object3D();
        const col = new THREE.Color();
        tufts.forEach((tf, i) => {
          dummy.position.set(tf.x, tf.y, tf.z);
          dummy.rotation.set(0, tf.ry, 0);
          dummy.scale.set(tf.sx, tf.sy, tf.sx);
          dummy.updateMatrix();
          tuftInst.setMatrixAt(i, dummy.matrix);
          col.setRGB(tf.r, tf.g, tf.b);
          tuftInst.setColorAt(i, col);
        });
        tuftInst.instanceMatrix.needsUpdate = true;
        if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
        upperGroup.add(tuftInst);
      }
    }

    // Flanking low scrub vegetation ("matorrales") along both sides of the extended barranco
    upperGroup.add(buildUpperBankMatorrales(upperSamples, upperTotalLen, getElevation));
  }

  return {
    group,
    update(dt) {
      waterApi.waterTex.offset.y -= dt * 0.22;
      waterApi.waterBump.offset.y -= dt * 0.16;
      waterfallApi.update(dt);
    },
  };
}
