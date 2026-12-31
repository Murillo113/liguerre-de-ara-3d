/**
 * Shared ~16 km Río Ara centerline, hydraulic water elevation profile, and fast
 * spatial lookup across both terrain_inner (1 km x 1 km) and terrain_outer (12 km x 12 km).
 *
 * Waypoints are ordered strictly upstream -> downstream (WNW near Fiscal -> Puente de
 * Ligüerre -> user-traced NE bend -> East past Jánovas toward Boltaña):
 * [x, z, waterY, halfWidth]
 */
export const RIO_ARA_WAYPOINTS = [
  // Far & near upstream outer (NW map edge -> Fiscal -> Ligüerre North edge)
  [-5350, -6000,  81.04, 18],
  [-5120, -5880,  78.13, 18],
  [-4930, -5720,  75.16, 18],
  [-4880, -5500,  71.91, 18],
  [-4900, -5270,  68.22, 18],
  [-4720, -5030,  64.17, 18],
  [-4515, -4820,  60.03, 18],
  [-4385, -4550,  56.09, 18],
  [-4245, -4270,  52.62, 18],
  [-4205, -4000,  49.50, 18],
  [-4120, -3720,  46.36, 18],
  [-4040, -3460,  43.21, 18],
  [-3880, -3270,  40.50, 18],
  [-3620, -3115,  38.32, 18],
  [-3465, -2935,  36.30, 18],
  [-3350, -2725,  34.04, 18],
  [-3180, -2540,  31.36, 18],
  [-3040, -2300,  28.43, 18],
  [-2820, -2120,  25.73, 18],
  [-2520, -2030,  23.45, 18],
  [-2265, -1905,  21.25, 18],
  [-2155, -1720,  19.05, 18],
  [-2175, -1490,  17.04, 18],
  [-2170, -1330,  15.17, 18],
  [-1970, -1255,  13.10, 18],
  [-1780, -1325,  10.87, 18],
  [-1590, -1430,   8.82, 18],
  [-1410, -1425,   7.06, 18],
  [-1230, -1315,   5.46, 18],
  [-1070, -1195,   4.05, 18],
  [ -900, -1085,   2.71, 18],
  [ -795,  -925,   1.09, 18],
  [ -700,  -755,  -0.72, 18],
  [ -575,  -625,  -1.65, 18],
  [ -465,  -542,  -2.25, 18],
  [ -405,  -516,  -2.65, 18],
  // Inner high-res bridge & upper village reach (preserves Puente de Ligüerre at -5.65 m)
  [-350, -498,  -3.05, 18],
  [-310, -490,  -3.85, 20],
  [-270, -482,  -4.65, 22],
  [-235, -476,  -5.30, 23],
  [-205, -474,  -5.65, 24],
  [-175, -464,  -5.98, 25],
  [-145, -456,  -6.28, 26],
  [-110, -444,  -6.68, 26],
  [-70,  -426,  -7.20, 25],
  [-35,  -418,  -7.65, 24],
  [5,    -414,  -8.18, 23],
  [45,   -408,  -8.62, 20],
  [90,   -403,  -8.98, 16],
  // Inner downstream reach matching user's two blue lines (East -> NE bend -> SSE exit)
  [130, -402,  -9.22, 14.5],
  [170, -402,  -9.48, 14.5],
  [210, -405,  -9.76, 15.0],
  [242, -406, -10.05, 14.5],
  [266, -396, -10.35, 14.0],
  [293, -378, -10.65, 14.0],
  [320, -350, -10.95, 14.5],
  [346, -315, -11.24, 15.0],
  [364, -276, -11.52, 15.0],
  [377, -236, -11.82, 15.0],
  [387, -195, -12.12, 14.5],
  [394, -150, -12.44, 14.5],
  [403, -100, -12.74, 14.5],
  [412, -50,  -12.94, 15.5],
  [421, 0,    -13.12, 14.5],
  [438, 50,   -13.42, 13.5],
  [469, 96,   -13.78, 13.5],
  [500, 118,  -14.15, 14.5],
  // Downstream outer reach (East edge of inner -> Jánovas -> Boltaña / East map edge)
  [548,  145, -14.62, 15.5],
  [615,  168, -15.25, 16.5],
  [720,  178, -16.33, 17.5],
  [880,  160, -17.77, 18],
  [1040, 72,  -19.37, 18],
  [1220, -18, -21.18, 19],
  [1420, -95, -23.29, 20],
  [1640, -125,-25.49, 20],
  [1860, -70, -27.32, 20],
  [2060, 22,  -28.81, 20],
  [2250, 105, -30.32, 20],
  [2410, 35,  -31.90, 20],
  [2580, -45, -33.37, 20],
  [2750, -68, -34.83, 20],
  [2910, 22,  -36.62, 20],
  [3020, 175, -38.69, 20],
  [3210, 295, -40.51, 21],
  [3430, 355, -41.92, 22],
  [3660, 338, -43.34, 22],
  [3860, 255, -45.00, 22],
  [4030, 130, -46.72, 22],
  [4165, -25, -48.48, 22],
  [4260, -210,-50.28, 22],
  [4380, -370,-51.96, 22],
  [4570, -385,-53.58, 22],
  [4770, -305,-55.41, 22],
  [4990, -145,-57.58, 22],
  [5145, 20,  -59.87, 22],
  [5320, 125, -62.00, 22],
  [5480, 265, -63.94, 22],
  [5640, 420, -65.80, 22],
  [5820, 535, -67.46, 22],
  [6000, 620, -68.88, 22],
];

/**
 * Uniform-arc-length Catmull-Rom sampler returning [{ vals, arcLen }, ...].
 */
export function sampleCatmullRom(waypoints, spacing = 3.0) {
  const dims = waypoints[0].length;
  const dense = [];
  const sub = 12;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const p0 = waypoints[Math.max(0, i - 1)];
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    const p3 = waypoints[Math.min(waypoints.length - 1, i + 2)];
    for (let s = 0; s < sub; s++) {
      const t = s / sub;
      const t2 = t * t;
      const t3 = t2 * t;
      const out = new Array(dims);
      for (let d = 0; d < dims; d++) {
        out[d] =
          0.5 *
          (2 * p1[d] +
            (-p0[d] + p2[d]) * t +
            (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 +
            (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3);
      }
      dense.push(out);
    }
  }
  dense.push(waypoints[waypoints.length - 1].slice());
  const arc = [0];
  for (let i = 1; i < dense.length; i++) {
    arc.push(arc[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  }
  const totalLen = arc[arc.length - 1];
  const count = Math.max(2, Math.round(totalLen / spacing));
  const res = [];
  let cursor = 0;
  for (let k = 0; k <= count; k++) {
    const target = (k / count) * totalLen;
    while (cursor < arc.length - 2 && arc[cursor + 1] < target) cursor++;
    const segL = Math.max(1e-6, arc[cursor + 1] - arc[cursor]);
    const f = Math.max(0, Math.min(1, (target - arc[cursor]) / segL));
    const out = new Array(dims);
    for (let d = 0; d < dims; d++) {
      out[d] = dense[cursor][d] + (dense[cursor + 1][d] - dense[cursor][d]) * f;
    }
    res.push({ vals: out, arcLen: target });
  }
  return res;
}

const sampleCache = new Map();

export function getRioAraSamples(spacing = 8.0) {
  if (!sampleCache.has(spacing)) {
    sampleCache.set(spacing, sampleCatmullRom(RIO_ARA_WAYPOINTS, spacing));
  }
  return sampleCache.get(spacing);
}

const CELL_SIZE = 100.0;
let spatialBuckets = null;
let spatialSamples = null;

function ensureSpatialIndex() {
  if (spatialBuckets) return;
  spatialSamples = getRioAraSamples(8.0);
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
 * Returns { dist, waterY, hw } for the nearest Río Ara segment within ~100 m, or null.
 */
export function queryRioAraChannel(x, z) {
  ensureSpatialIndex();
  const cx = Math.floor(x / CELL_SIZE);
  const cz = Math.floor(z / CELL_SIZE);
  const idxs = spatialBuckets.get(`${cx},${cz}`);
  if (!idxs) return null;

  let bestD2 = Infinity;
  let bestWaterY = 0;
  let bestHw = 0;
  for (let k = 0; k < idxs.length; k++) {
    const i = idxs[k];
    const a = spatialSamples[i].vals;
    const b = spatialSamples[i + 1].vals;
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
      bestD2 = d2;
      bestWaterY = a[2] + t * (b[2] - a[2]);
      bestHw = a[3] + t * (b[3] - a[3]);
    }
  }

  return {
    dist: Math.sqrt(bestD2),
    waterY: bestWaterY,
    hw: bestHw,
  };
}

export function isInsideRioAraChannel(x, z, margin = 0) {
  const ch = queryRioAraChannel(x, z);
  return Boolean(ch && ch.dist < ch.hw + margin);
}
