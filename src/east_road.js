import * as THREE from 'three';
import { sampleCatmullRom } from './river_course.js';

/**
 * Full Eastern riverbank & hillside asphalt road (1A-Riverbank-East):
 * preserves the original bridge/STOP/50-sign stretch [-218.5,-437.5]..[-104.0,-395.5]
 * and continues pixel-matched along the PNOA orthophoto to the East map edge [500.0,187.5].
 * Each waypoint is [x, z, hwL, hwR].
 */
export const EAST_ROAD_WAYPOINTS = [
  [-218.5, -437.5, 2.4, 2.5],
  [-212.0, -438.8, 2.35, 2.35],
  [-203.0, -436.6, 2.25, 2.25],
  [-192.0, -433.0, 2.2, 2.2],
  [-180.0, -429.8, 2.2, 2.2],
  [-166.0, -425.0, 2.2, 2.2],
  [-150.0, -419.0, 2.2, 2.2],
  [-134.0, -411.5, 2.2, 2.2],
  [-118.0, -403.5, 2.2, 2.2],
  [-104.0, -395.5, 2.15, 2.15],
  [-90.0, -386.5, 2.15, 2.15],
  [-75.0, -375.5, 2.15, 2.15],
  [-60.0, -364.5, 2.15, 2.15],
  [-44.0, -353.5, 2.15, 2.15],
  [-26.0, -342.0, 2.15, 2.15],
  [-8.0, -331.5, 2.15, 2.15],
  [10.0, -323.5, 2.15, 2.15],
  [28.0, -315.8, 2.15, 2.15],
  [48.0, -305.5, 2.15, 2.15],
  [68.0, -293.0, 2.15, 2.15],
  [86.0, -279.0, 2.15, 2.15],
  [101.0, -266.0, 2.2, 2.2],
  [116.0, -255.0, 2.15, 2.15],
  [132.0, -243.0, 2.15, 2.15],
  [150.0, -229.5, 2.15, 2.15],
  [168.0, -215.5, 2.15, 2.15],
  [186.0, -202.5, 2.15, 2.15],
  [204.0, -188.5, 2.15, 2.15],
  [222.0, -173.0, 2.15, 2.15],
  [239.0, -156.5, 2.15, 2.15],
  [255.0, -141.0, 2.15, 2.15],
  [269.0, -125.0, 2.15, 2.15],
  [281.0, -106.5, 2.15, 2.15],
  [291.0, -88.5, 2.15, 2.15],
  [298.8, -71.0, 2.15, 2.15],
  [301.8, -56.0, 2.15, 2.15],
  [296.0, -44.5, 2.15, 2.15],
  [282.0, -36.0, 2.15, 2.15],
  [268.0, -26.5, 2.15, 2.15],
  [260.5, -14.5, 2.15, 2.15],
  [257.0, -1.0, 2.15, 2.15],
  [262.0, 13.5, 2.15, 2.15],
  [272.5, 27.5, 2.15, 2.15],
  [285.5, 40.5, 2.15, 2.15],
  [296.0, 51.5, 2.15, 2.15],
  [296.5, 63.0, 2.15, 2.15],
  [298.5, 74.0, 2.15, 2.15],
  [309.0, 84.0, 2.15, 2.15],
  [325.0, 92.5, 2.15, 2.15],
  [341.0, 102.5, 2.15, 2.15],
  [355.0, 116.5, 2.15, 2.15],
  [369.0, 132.5, 2.15, 2.15],
  [383.0, 145.5, 2.15, 2.15],
  [399.5, 157.5, 2.15, 2.15],
  [418.0, 168.0, 2.15, 2.15],
  [438.0, 175.0, 2.15, 2.15],
  [460.0, 179.5, 2.15, 2.15],
  [482.0, 183.0, 2.15, 2.15],
  [500.0, 187.5, 2.15, 2.15],
];

const sampleCache = new Map();

export function getEastRoadSamples(spacing = 2.0) {
  if (!sampleCache.has(spacing)) {
    sampleCache.set(spacing, sampleCatmullRom(EAST_ROAD_WAYPOINTS, spacing));
  }
  return sampleCache.get(spacing);
}

const CELL_SIZE = 40.0;
let spatialBuckets = null;
let spatialSamples = null;

function ensureSpatialIndex() {
  if (spatialBuckets) return;
  spatialSamples = getEastRoadSamples(2.0);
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
 * Returns { dist, hw, arcLen, segIdx, t } for the nearest East road segment within ~40 m, or null.
 */
export function queryEastRoad(x, z) {
  ensureSpatialIndex();
  const cx = Math.floor(x / CELL_SIZE);
  const cz = Math.floor(z / CELL_SIZE);
  const idxs = spatialBuckets.get(`${cx},${cz}`);
  if (!idxs) return null;

  let bestD2 = Infinity;
  let bestHw = 0;
  let bestArc = 0;
  let bestSegIdx = 0;
  let bestT = 0;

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
      const hwA = 0.5 * (a[2] + a[3]);
      const hwB = 0.5 * (b[2] + b[3]);
      bestHw = hwA + t * (hwB - hwA);
      const arcA = spatialSamples[i].arcLen;
      const arcB = spatialSamples[i + 1].arcLen;
      bestArc = arcA + t * (arcB - arcA);
      bestSegIdx = i;
      bestT = t;
    }
  }

  return {
    dist: Math.sqrt(bestD2),
    hw: bestHw,
    arcLen: bestArc,
    segIdx: bestSegIdx,
    t: bestT,
  };
}

export function isOnEastRoad(x, z, margin = 0) {
  const q = queryEastRoad(x, z);
  return Boolean(q && q.dist < q.hw + margin);
}

/**
 * Satellite-verified woodland flanking the extended East road (sampled from PNOA ortho_inner.jpg).
 * Each entry is [x, z, scale, type] where:
 * - type 0: broadleaved Pyrenean oak / deciduous
 * - type 1: tall riverside poplar / ash
 * - type 2: Pyrenean Scots pine
 */
export const EAST_ROAD_TREES = [
  [251.6, -124.3, 1.41, 2], [268.0, -151.1, 0.89, 0], [485.6, 194.8, 1.0, 2], [247.3, -137.6, 1.37, 2],
  [275.0, -127.6, 1.02, 0], [462.7, 194.5, 1.34, 2], [405.2, 171.3, 1.23, 0], [434.7, 190.9, 1.06, 2],
  [484.5, 172.1, 1.19, 2], [235.0, -169.1, 1.01, 0], [423.4, 159.8, 1.28, 2], [183.1, -186.7, 0.99, 0],
  [331.8, 114.9, 1.0, 0], [227.3, -183.0, 1.34, 2], [456.7, 169.5, 1.36, 1], [473.4, 192.7, 1.38, 2],
  [343.0, 124.2, 1.02, 0], [492.4, 203.9, 1.27, 0], [371.8, 155.4, 1.14, 2], [30.7, -326.5, 0.97, 2],
  [237.2, -144.4, 1.0, 0], [257.4, -31.4, 1.01, 0], [407.5, 179.3, 1.32, 0], [200.6, -176.2, 1.29, 2],
  [-81.4, -366.8, 1.16, 2], [212.7, -167.1, 1.29, 2], [449.1, 161.4, 1.4, 1], [442.4, 187.6, 0.98, 2],
  [387.5, 156.1, 1.16, 2], [270.6, -139.8, 1.24, 0], [170.6, -194.9, 0.98, 2], [-42.8, -359.8, 1.1, 2],
  [349.2, 132.0, 1.17, 0], [452.7, 184.7, 1.37, 0], [219.3, -161.3, 1.26, 2], [95.5, -285.6, 1.26, 0],
  [226.7, -152.6, 1.27, 0], [472.5, 165.4, 1.21, 1], [117.2, -240.4, 0.93, 2], [242.5, -167.4, 1.22, 0],
  [450.7, 192.3, 1.02, 2], [51.8, -310.7, 0.83, 2], [439.2, 160.7, 1.19, 1], [-59.0, -348.5, 0.84, 0],
  [249.2, -161.6, 1.39, 0], [159.9, -210.7, 1.2, 0], [-3.9, -321.0, 0.88, 0], [255.1, -15.4, 0.9, 0],
  [418.5, 173.6, 1.31, 2], [246.5, 2.7, 1.07, 2], [444.3, 167.2, 1.11, 1], [-54.8, -379.0, 0.89, 0],
  [240.7, -179.5, 0.96, 0], [70.7, -309.3, 1.24, 2], [6.9, -333.6, 0.96, 0], [179.2, -213.6, 1.22, 0],
  [472.4, 175.1, 1.11, 2], [124.6, -229.4, 1.2, 0], [274.5, -25.1, 1.28, 0], [-35.4, -332.2, 1.18, 0],
  [-48.9, -347.1, 1.02, 0], [248.0, 11.1, 1.3, 0], [367.7, 149.1, 0.88, 2], [387.1, 168.6, 1.23, 0],
  [43.5, -290.9, 0.96, 0], [81.4, -264.1, 1.12, 0], [379.6, 155.3, 0.96, 0], [375.7, 148.5, 1.15, 0],
  [215.8, -193.4, 0.98, 0], [165.3, -239.1, 1.04, 0], [142.6, -215.1, 1.3, 0], [-14.9, -316.9, 1.23, 2],
  [89.3, -292.7, 1.12, 2], [101.0, -276.0, 1.07, 0], [290.7, -118.9, 1.2, 2], [81.0, -292.0, 1.17, 2],
  [-71.0, -381.1, 1.02, 2], [-69.5, -364.2, 0.9, 0], [123.0, -257.0, 1.23, 0], [19.0, -332.8, 1.18, 0],
  [264.0, -116.0, 1.15, 0], [171.1, -204.3, 1.21, 0], [193.4, -179.4, 1.31, 2], [418.7, 184.2, 1.2, 0],
  [-10.4, -351.0, 1.29, 2], [241.6, -12.0, 1.06, 2], [143.7, -227.4, 1.12, 2], [141.3, -250.6, 0.83, 0],
  [435.8, 168.1, 1.26, 1], [247.3, -19.5, 0.95, 0], [292.6, 181.6, 1.0, 2], [158.8, -122.8, 1.41, 2],
  [38.4, -321.5, 0.98, 0], [265.1, -35.1, 1.01, 0], [491.4, 177.2, 0.98, 0], [133.6, -263.6, 1.26, 0],
  [-39.4, -341.1, 1.29, 0], [316.2, -52.7, 1.17, 0], [388.0, 229.1, 1.39, 2], [468.6, 236.7, 1.28, 2],
  [183.0, -194.9, 0.93, 0], [80.6, -303.3, 1.31, 0], [74.7, -298.4, 1.13, 0], [363.7, -132.3, 0.85, 0],
  [219.6, -121.4, 1.42, 2], [48.5, -321.1, 1.04, 0], [387.4, 197.6, 1.25, 0], [426.5, 201.0, 0.99, 0],
  [170.4, -152.8, 1.22, 0], [36.2, -296.6, 1.3, 0], [307.5, -117.5, 1.01, 0], [303.5, -156.6, 0.89, 0],
  [234.5, -153.6, 1.25, 0], [448.4, 230.8, 0.97, 0], [315.7, 213.2, 1.16, 2], [308.1, -47.3, 0.89, 0],
  [292.3, 216.8, 1.1, 2], [140.5, -125.1, 1.14, 2], [481.1, 216.4, 1.14, 2], [345.0, 162.9, 1.24, 0],
  [345.2, 227.8, 1.35, 2], [328.3, 195.0, 1.4, 0], [217.1, -131.5, 1.26, 2], [362.8, 203.7, 1.27, 0],
  [194.9, -164.7, 1.29, 0], [360.0, -115.0, 1.14, 0], [375.3, 188.7, 1.34, 2], [313.2, -190.8, 1.3, 0],
  [182.6, -143.7, 1.28, 2], [137.1, -223.2, 1.17, 0], [251.8, -174.7, 1.34, 0], [261.1, 208.0, 0.99, 0],
  [286.8, -85.1, 1.25, 0], [-51.9, -367.5, 1.01, 0], [27.8, -310.5, 1.29, 0], [493.6, 192.0, 1.06, 0],
  [64.5, -304.0, 1.03, 0], [355.0, 238.8, 1.1, 0], [273.0, -43.5, 1.12, 0], [281.1, -148.1, 1.08, 0],
  [342.4, -17.4, 1.31, 1], [275.9, -88.7, 1.28, 0], [463.7, 206.6, 0.98, 2], [151.5, -220.5, 1.29, 0],
  [276.9, 140.8, 1.01, 0], [462.7, 222.7, 1.28, 0], [419.1, 232.5, 1.23, 0], [284.8, 199.0, 1.12, 2],
  [323.4, -115.0, 0.9, 0], [379.9, 35.9, 1.13, 0], [138.5, -335.4, 1.21, 0], [355.8, 144.4, 0.89, 0],
  [392.7, 213.4, 1.0, 0], [124.8, -239.2, 0.87, 0], [263.6, -218.4, 1.37, 2], [152.7, -196.9, 1.05, 2],
  [179.3, -126.5, 1.08, 0], [180.0, -170.8, 1.41, 2], [311.1, -88.0, 0.96, 0], [280.1, 237.0, 1.02, 0],
  [364.0, 65.2, 1.11, 0], [210.6, -146.7, 0.99, 0], [48.6, -296.7, 0.85, 0], [164.7, -170.7, 1.13, 0],
  [361.0, -97.0, 1.16, 0], [476.6, 206.8, 1.4, 0], [345.5, -82.7, 0.82, 0], [139.7, -167.0, 1.03, 0],
  [316.2, 168.0, 1.38, 2], [183.9, -247.4, 1.0, 2], [349.3, -106.9, 1.32, 2], [276.6, 160.3, 1.04, 0],
  [152.1, -352.5, 1.08, 2], [339.9, -128.9, 0.83, 0], [235.8, -118.7, 1.2, 2], [247.6, -92.9, 0.98, 2],
  [375.8, 237.3, 1.06, 0], [273.6, 187.5, 1.3, 2], [196.2, -140.8, 1.04, 0], [350.4, -204.2, 0.99, 0],
  [348.4, 212.8, 1.23, 0], [266.8, 173.6, 1.35, 2], [482.9, 231.4, 1.0, 0], [342.5, 193.5, 1.06, 0],
  [192.6, -127.4, 1.32, 0], [273.1, -184.0, 1.04, 0], [359.4, 177.0, 1.33, 2], [212.9, -209.4, 0.98, 2],
  [225.4, -336.0, 1.27, 2], [357.6, 135.2, 1.03, 0], [308.6, 185.3, 1.24, 0], [288.9, 148.9, 1.02, 0],
  [62.6, -312.7, 0.95, 0], [333.2, 133.0, 1.29, 0], [205.3, -344.0, 1.2, 0], [314.5, -167.5, 1.02, 0],
  [402.7, 188.9, 1.15, 0], [335.6, 243.4, 1.23, 0], [300.8, -136.6, 0.89, 2], [232.7, -129.4, 0.96, 0],
  [278.7, 121.4, 1.37, 0], [299.7, -182.8, 0.92, 2], [270.5, 107.3, 1.1, 0], [226.6, -139.7, 1.16, 2],
  [340.3, 7.6, 1.33, 0], [302.8, 240.1, 1.01, 2], [321.2, -293.1, 0.83, 0], [147.1, -143.6, 1.38, 2],
  [-19.3, -328.7, 0.83, 0], [111.7, -210.6, 0.88, 2], [136.3, -233.0, 1.22, 0], [327.6, 220.3, 1.13, 2],
  [332.2, 154.8, 1.15, 0], [-32.2, -365.1, 1.26, 0], [115.6, -156.0, 1.25, 2], [443.8, 206.7, 1.42, 2],
  [264.1, -88.1, 0.99, 2], [359.2, -167.7, 0.96, 2], [175.5, -344.7, 0.88, 0], [267.0, -173.0, 1.04, 0],
  [352.4, -188.8, 1.04, 0], [234.8, -242.5, 1.02, 2], [359.1, 155.4, 1.31, 2], [286.6, -160.4, 1.3, 2],
  [266.5, -75.6, 1.04, 2], [287.8, 96.3, 1.31, 0], [391.3, 91.8, 1.21, 0], [377.5, -79.6, 0.83, 0],
  [166.4, -253.6, 0.88, 0], [434.9, 233.3, 1.12, 0], [379.0, 76.0, 0.84, 2], [320.2, 243.0, 1.24, 2],
  [317.1, 148.1, 1.28, 0], [401.5, 202.6, 1.4, 0], [339.5, -257.3, 0.89, 0], [193.2, -189.2, 1.29, 0],
  [211.3, -315.6, 0.89, 0], [199.8, -228.2, 1.14, 2], [299.8, -300.5, 1.27, 0], [415.0, 215.3, 1.29, 0],
  [200.3, -292.8, 1.05, 0], [283.3, -198.8, 1.05, 0], [361.5, 32.5, 1.24, 0], [236.3, -214.7, 1.29, 2],
  [222.7, -251.6, 1.31, 0], [363.8, -56.2, 1.07, 1], [345.5, 151.8, 0.98, 0], [403.7, 223.7, 1.2, 2],
  [269.4, 223.6, 0.96, 0], [408.9, 244.4, 1.06, 2], [179.4, -319.5, 1.02, 0], [313.5, -264.1, 0.91, 0],
  [56.4, -280.3, 1.3, 0], [338.5, -65.0, 1.13, 0], [184.2, -304.5, 1.06, 2], [262.5, 144.6, 0.98, 2],
  [232.1, -176.8, 1.14, 0], [112.4, -126.8, 1.03, 0], [335.3, -194.6, 1.26, 0], [248.2, -40.0, 1.19, 0],
  [319.0, 127.6, 1.08, 2], [269.0, -335.1, 1.27, 2], [21.5, -284.8, 1.12, 2], [337.0, -235.8, 1.05, 0],
  [473.2, 149.4, 1.22, 1], [324.3, -216.8, 1.25, 0], [375.2, 175.0, 1.09, 0], [361.0, 219.1, 1.15, 2],
  [323.9, 179.6, 1.4, 0], [-17.6, -347.8, 0.97, 0], [337.1, 177.6, 1.37, 0], [206.9, -242.6, 1.21, 0],
  [164.1, -285.2, 1.13, 0], [142.5, -191.4, 0.98, 0], [351.7, 21.0, 1.25, 0], [227.4, -315.5, 0.99, 0],
  [247.5, -112.0, 1.16, 0], [163.0, -298.5, 0.99, 2], [-30.7, -311.0, 0.89, 0], [363.9, -28.0, 1.39, 1],
  [288.1, -228.9, 1.27, 2], [417.2, 112.9, 1.35, 0], [327.9, -159.8, 1.25, 2], [263.2, -266.8, 1.29, 0],
  [63.7, -126.8, 1.13, 0], [219.4, -266.9, 1.2, 0], [172.5, -268.9, 1.01, 0], [243.5, -314.7, 0.94, 0],
  [375.5, 211.9, 0.99, 0], [282.6, -261.6, 1.15, 0], [302.8, 172.4, 1.31, 0], [259.9, -122.7, 1.21, 0],
  [305.2, 154.5, 1.23, 2], [344.0, -176.9, 1.27, 0], [340.8, -144.4, 0.96, 0], [119.8, -193.1, 1.05, 0],
  [259.3, -194.8, 1.22, 2], [400.4, 121.5, 0.95, 2], [276.5, -168.9, 0.92, 2], [148.5, -157.2, 1.06, 2],
  [393.1, 179.4, 1.17, 2], [257.1, -249.5, 0.91, 0], [207.1, -275.7, 1.04, 0], [238.7, -288.9, 0.83, 2],
  [153.6, -372.3, 0.98, 0], [424.7, 128.7, 1.1, 0], [300.0, 131.5, 1.2, 0], [303.6, -278.5, 1.17, 2],
  [213.1, -367.4, 0.88, 0], [219.6, -289.2, 0.92, 2], [173.4, -359.3, 1.2, 2], [442.6, 142.5, 1.32, 0],
  [11.7, -289.4, 1.19, 0], [491.8, 163.3, 1.2, 1], [451.2, 116.0, 1.13, 0], [327.0, -141.1, 0.91, 0],
  [-68.1, -343.8, 1.05, 0], [219.5, 12.9, 1.07, 2], [345.0, -218.8, 1.17, 0], [346.9, -161.1, 1.03, 0],
  [404.6, 105.0, 1.28, 2], [265.2, -348.8, 1.27, 0], [232.8, -192.9, 1.07, 0], [492.3, 216.5, 1.34, 2],
  [133.4, -200.2, 0.97, 2], [120.9, -175.6, 1.26, 2], [207.9, -157.5, 1.02, 0], [343.0, -44.7, 1.43, 1],
  [251.3, -340.6, 1.2, 0], [305.4, -247.1, 0.89, 0], [199.3, -323.9, 0.9, 0], [128.6, -133.3, 1.22, 0],
  [299.1, -197.4, 1.07, 0], [49.5, -152.0, 0.96, 0], [493.5, 240.5, 1.19, 0], [263.0, 158.4, 0.95, 2],
  [312.4, -108.1, 1.29, 0], [240.6, 23.8, 1.14, 0], [347.9, 33.5, 1.3, 0], [362.9, 51.2, 1.39, 1],
  [359.2, -147.1, 1.21, 2], [66.5, -359.7, 1.13, 2], [252.6, -301.3, 1.3, 0], [312.9, 228.4, 0.97, 2],
  [189.0, -340.0, 0.89, 2], [265.0, -233.4, 1.28, 0], [410.9, 131.9, 0.93, 0], [345.2, 46.6, 1.23, 0],
  [98.9, -324.1, 0.97, 0], [327.3, -252.3, 1.14, 0], [259.4, -325.0, 1.05, 0], [315.8, -150.7, 1.17, 0],
  [219.4, -219.2, 1.13, 0], [261.3, 131.3, 1.13, 2], [27.4, -358.4, 0.86, 0], [109.3, -282.9, 1.03, 2],
  [107.4, -370.5, 0.92, 0], [269.4, -291.0, 1.19, 0], [376.3, 52.6, 0.86, 0], [111.2, -295.2, 0.94, 0],
  [379.5, -6.5, 1.23, 0], [87.5, -363.5, 0.98, 0], [285.3, -333.5, 0.96, 2], [87.3, -317.0, 1.06, 0],
  [45.1, -354.5, 1.01, 2], [383.6, 13.3, 1.13, 0], [412.1, 198.9, 1.14, 0], [328.1, -278.5, 1.15, 0],
  [363.1, -77.3, 1.06, 0], [125.4, -347.1, 1.18, 0], [427.5, 219.7, 1.19, 2], [248.5, -361.4, 1.21, 0],
  [304.5, -223.9, 1.14, 0], [240.8, -329.0, 0.94, 0], [336.6, 143.2, 0.99, 0], [-76.8, -353.3, 0.97, 0],
  [327.1, -172.9, 1.09, 0], [286.7, -299.2, 0.91, 0], [272.2, -206.9, 1.31, 0], [111.2, -231.5, 1.24, 2],
  [243.2, -190.6, 0.85, 0], [4.0, -299.3, 1.31, 0], [-20.6, -306.8, 1.28, 2], [280.2, -315.0, 1.03, 0],
  [43.8, -123.0, 0.85, 0], [299.2, -258.5, 1.3, 0], [129.6, -283.9, 0.85, 0], [103.2, -198.8, 1.27, 0],
  [233.5, 4.4, 1.21, 2], [159.2, -270.9, 1.01, 0], [66.6, -332.5, 1.14, 0], [248.0, -237.1, 1.08, 0],
  [356.3, -45.3, 1.32, 1], [267.1, -311.6, 1.15, 0], [330.9, -6.7, 1.13, 1], [373.5, 24.1, 0.84, 0],
  [236.1, -105.2, 1.17, 0], [328.3, -43.8, 1.23, 0], [251.0, -205.3, 1.03, 0], [102.4, -152.1, 1.29, 0],
  [485.2, 148.8, 1.22, 1], [158.5, -187.7, 0.96, 0], [230.9, 16.6, 1.1, 0], [332.3, 25.4, 1.43, 0],
  [268.6, 92.5, 1.04, 0], [279.2, -240.2, 0.98, 0], [145.3, -263.8, 0.84, 0], [379.6, -64.1, 1.1, 0],
  [251.1, -76.0, 0.87, 0], [329.2, -100.7, 1.18, 0], [103.0, -167.1, 1.23, 0], [323.0, -30.7, 1.23, 1],
  [254.7, -104.2, 1.25, 0], [5.5, -347.2, 0.91, 0], [460.1, 139.1, 1.14, 0], [181.3, -371.9, 1.22, 0],
  [225.0, -355.3, 1.07, 0], [-39.7, -322.7, 1.07, 0], [195.1, -354.7, 0.87, 0], [421.5, 92.2, 1.19, 0],
  [101.1, -304.3, 1.02, 0], [291.5, 163.0, 1.29, 0], [181.5, -290.6, 0.82, 0], [179.6, -231.1, 1.07, 0],
  [-87.2, -355.8, 1.21, 0], [432.2, 114.8, 1.07, 1], [239.0, -351.5, 1.11, 0], [32.4, -284.9, 0.96, 0],
  [326.6, -56.5, 1.08, 0], [283.1, -214.6, 1.04, 0], [133.4, -148.7, 0.99, 0], [329.3, -265.4, 1.14, 0],
  [-7.3, -364.3, 0.86, 0], [-12.0, -296.3, 1.1, 0], [53.4, -137.4, 0.91, 0], [316.5, -38.6, 1.47, 0],
  [112.7, -337.2, 0.92, 0], [236.5, -264.0, 1.08, 0], [79.1, -336.8, 0.93, 0], [200.1, -374.5, 1.26, 0],
  [255.1, -185.1, 1.06, 0], [260.6, 117.0, 1.15, 0], [353.2, -68.8, 0.85, 0], [313.0, -303.6, 1.03, 0],
  [132.6, -303.6, 0.88, 0], [288.3, 111.2, 1.01, 0], [478.6, 136.8, 1.06, 0], [439.5, 129.3, 1.23, 0],
  [392.9, 244.8, 1.11, 0], [452.7, 150.8, 1.39, 1], [73.1, -323.7, 1.22, 0], [107.8, -183.1, 0.97, 0],
  [294.8, -323.9, 0.99, 0], [285.3, -275.3, 0.94, 0], [190.8, -280.9, 1.27, 0], [255.6, -47.3, 1.0, 0],
  [151.6, -339.1, 0.94, 0], [125.4, -206.6, 0.96, 0], [95.5, -178.5, 1.15, 0], [348.2, -5.5, 1.46, 1],
  [132.1, -183.3, 1.18, 0], [192.9, -238.9, 1.18, 0], [199.2, -306.9, 1.04, 0],
];

/**
 * Satellite-verified roadside bushes hugging wooded verges along the extended East road.
 * Each entry is [x, z, scale].
 */
export const EAST_ROAD_BUSHES = [
  [-98.9, -387.6, 1.72], [-95.2, -382.6, 1.87], [-89.2, -380.9, 1.37], [-70.2, -366.3, 1.35], [-64.5, -374.0, 1.83],
  [-65.1, -363.0, 1.41], [-49.6, -364.2, 2.02], [-44.4, -361.3, 1.4], [-45.6, -348.6, 1.85], [-40.9, -344.9, 1.43],
  [-34.8, -343.2, 1.56], [-30.6, -338.4, 2.02], [7.1, -318.2, 1.4], [12.0, -329.6, 1.45], [17.4, -327.1, 1.94],
  [22.6, -323.8, 1.21], [39.3, -316.3, 1.4], [50.7, -311.4, 1.52], [55.2, -307.1, 1.76], [60.8, -304.4, 1.32],
  [66.5, -302.0, 1.9], [75.4, -293.2, 1.31], [99.8, -274.9, 1.75], [103.8, -270.7, 2.02], [123.3, -257.1, 1.91],
  [121.7, -244.9, 1.89], [125.7, -240.2, 2.01], [130.4, -236.5, 1.96], [135.1, -232.8, 1.64], [144.6, -225.5, 1.86],
  [155.4, -220.0, 1.95], [164.7, -212.2, 1.45], [173.9, -204.2, 1.26], [180.6, -213.6, 1.45], [193.4, -190.5, 1.73],
  [198.4, -187.4, 1.26], [207.9, -180.2, 2.04], [211.0, -174.6, 1.25], [222.6, -178.7, 1.83], [220.0, -167.1, 1.65],
  [224.0, -162.7, 1.63], [229.7, -160.0, 1.26], [235.4, -165.7, 1.46], [232.4, -154.1, 1.96], [239.6, -161.5, 1.2],
  [244.3, -157.7, 1.75], [248.9, -153.9, 1.47], [249.6, -137.6, 1.29], [257.7, -145.5, 1.39], [254.3, -134.0, 1.74],
  [260.8, -140.0, 1.31], [265.5, -136.1, 1.56], [274.4, -127.2, 1.96], [278.4, -122.3, 1.64], [287.3, -85.8, 1.72],
  [307.0, -52.5, 1.25], [303.2, -45.7, 1.77], [286.7, -34.4, 1.87], [277.5, -26.9, 1.55], [260.9, -27.2, 1.34],
  [254.3, -15.5, 1.93], [253.1, -8.8, 1.65], [288.7, 48.9, 1.86], [391.2, 158.5, 1.59], [401.0, 166.0, 1.67],
  [407.6, 155.2, 1.17], [407.7, 166.9, 1.55], [412.7, 158.1, 1.5], [412.9, 170.2, 1.34], [422.6, 163.5, 1.26],
  [441.8, 181.9, 2.01], [448.0, 182.5, 1.96], [454.2, 182.2, 1.23], [459.9, 185.0, 1.54], [467.6, 174.8, 1.97],
  [473.4, 176.6, 1.34], [477.8, 187.2, 1.96], [479.7, 176.1, 1.29], [483.7, 187.3, 1.62], [485.8, 177.5, 1.61],
  [488.9, 190.6, 1.98], [491.5, 180.4, 1.27],
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mergeNonIndexed(geos) {
  const converted = geos.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g.clone();
    if (!ng.attributes.normal) ng.computeVertexNormals();
    return ng;
  });
  let totalVerts = 0;
  for (const ng of converted) totalVerts += ng.attributes.position.count;
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const ng of converted) {
    const pos = ng.attributes.position.array;
    const norm = ng.attributes.normal.array;
    positions.set(pos, offset);
    normals.set(norm, offset);
    offset += pos.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return out;
}

/**
 * Builds batched InstancedMesh woodland (oaks, tall riverside poplars, Scots pines)
 * and roadside bushes matching real PNOA satellite canopies around the East road.
 */
export function buildEastRoadWoodland(parent, getElevation, isInsideForageField, isInsideRioAraChannel, extraExcludeFn = null) {
  const rng = mulberry32(947213);
  const oaks = [];
  const poplars = [];
  const pines = [];
  const bushes = [];

  for (const [x, z, sc, type] of EAST_ROAD_TREES) {
    if (
      isOnEastRoad(x, z, 2.2) ||
      isInsideForageField(x, z) ||
      isInsideRioAraChannel(x, z, 2.0) ||
      (extraExcludeFn && extraExcludeFn(x, z))
    ) {
      continue;
    }
    if (type === 1) poplars.push([x, z, sc]);
    else if (type === 2) pines.push([x, z, sc]);
    else oaks.push([x, z, sc]);
  }

  for (const [x, z, sc] of EAST_ROAD_BUSHES) {
    if (
      isOnEastRoad(x, z, 1.1) ||
      isInsideForageField(x, z) ||
      isInsideRioAraChannel(x, z, 2.0) ||
      (extraExcludeFn && extraExcludeFn(x, z))
    ) {
      continue;
    }
    bushes.push([x, z, sc]);
  }

  const dummy = new THREE.Object3D();
  const col = new THREE.Color();

  // Type 0: Broadleaved Pyrenean oak / deciduous
  if (oaks.length > 0) {
    const tBase = new THREE.CylinderGeometry(0.14, 0.27, 3.6, 6);
    tBase.translate(0, 1.8, 0);
    const l1 = new THREE.CylinderGeometry(0.07, 0.12, 2.0, 5);
    l1.rotateZ(0.36);
    l1.translate(-0.4, 3.6, 0.2);
    const l2 = new THREE.CylinderGeometry(0.06, 0.11, 1.9, 5);
    l2.rotateZ(-0.42);
    l2.rotateX(0.25);
    l2.translate(0.45, 3.5, -0.2);
    const trunkGeo = mergeNonIndexed([tBase, l1, l2]);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x564739, roughness: 0.95 });

    const lobes = [
      [0.0, 5.2, 0.0, 1.95],
      [1.25, 4.6, 0.45, 1.45],
      [-1.18, 4.5, -0.5, 1.48],
      [0.45, 4.4, -1.15, 1.38],
      [-0.5, 4.8, 1.15, 1.42],
      [0.12, 6.4, -0.1, 1.35],
    ].map(([lx, ly, lz, lr]) => {
      const d = new THREE.DodecahedronGeometry(lr, 1);
      d.scale(1.06, 1.05, 1.02);
      d.translate(lx, ly, lz);
      return d;
    });
    const crownGeo = mergeNonIndexed(lobes);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.90, flatShading: true });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, oaks.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, oaks.length);
    trunkInst.castShadow = false;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    oaks.forEach(([x, z, sc], i) => {
      const gy = getElevation(x, z) - 0.40;
      const sx = sc * (0.90 + rng() * 0.20);
      const sy = sc * (0.92 + rng() * 0.22);
      const sz = sc * (0.90 + rng() * 0.20);
      dummy.position.set(x, gy, z);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);
      crownInst.setMatrixAt(i, dummy.matrix);

      col.setRGB(0.24 + rng() * 0.13, 0.40 + rng() * 0.14, 0.15 + rng() * 0.09);
      crownInst.setColorAt(i, col);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    parent.add(trunkInst);
    parent.add(crownInst);
  }

  // Type 1: Tall riverside poplar / ash
  if (poplars.length > 0) {
    const pBase = new THREE.CylinderGeometry(0.15, 0.30, 5.2, 6);
    pBase.translate(0, 2.6, 0);
    const pl1 = new THREE.CylinderGeometry(0.06, 0.11, 2.4, 5);
    pl1.rotateZ(0.24);
    pl1.translate(-0.28, 5.2, 0.15);
    const pl2 = new THREE.CylinderGeometry(0.06, 0.10, 2.3, 5);
    pl2.rotateZ(-0.26);
    pl2.rotateX(0.18);
    pl2.translate(0.28, 5.4, -0.15);
    const trunkGeo = mergeNonIndexed([pBase, pl1, pl2]);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4f41, roughness: 0.94 });

    const pLobes = [
      [0.0, 5.4, 0.0, 1.48],
      [0.52, 6.2, 0.38, 1.32],
      [-0.48, 6.9, -0.34, 1.28],
      [0.34, 7.8, -0.38, 1.20],
      [-0.28, 8.6, 0.28, 1.12],
      [0.06, 9.4, -0.06, 0.98],
    ].map(([lx, ly, lz, lr]) => {
      const d = new THREE.DodecahedronGeometry(lr, 1);
      d.scale(0.90, 1.22, 0.90);
      d.translate(lx, ly, lz);
      return d;
    });
    const crownGeo = mergeNonIndexed(pLobes);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.89, flatShading: true });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, poplars.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, poplars.length);
    trunkInst.castShadow = false;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    poplars.forEach(([x, z, sc], i) => {
      const gy = getElevation(x, z) - 0.45;
      const sx = sc * (0.90 + rng() * 0.18);
      const sy = sc * (0.96 + rng() * 0.20);
      const sz = sc * (0.90 + rng() * 0.18);
      dummy.position.set(x, gy, z);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);
      crownInst.setMatrixAt(i, dummy.matrix);

      col.setRGB(0.28 + rng() * 0.12, 0.46 + rng() * 0.12, 0.17 + rng() * 0.08);
      crownInst.setColorAt(i, col);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    parent.add(trunkInst);
    parent.add(crownInst);
  }

  // Type 2: Pyrenean Scots pine
  if (pines.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.33, 4.2, 6);
    trunkGeo.translate(0, 2.1, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e2c, roughness: 0.95 });

    const c1 = new THREE.ConeGeometry(2.25, 3.6, 7);
    c1.translate(0, 4.2, 0);
    const c2 = new THREE.ConeGeometry(1.80, 3.3, 7);
    c2.translate(0, 6.2, 0);
    const c3 = new THREE.ConeGeometry(1.22, 2.8, 7);
    c3.translate(0, 8.0, 0);
    const crownGeo = mergeNonIndexed([c1, c2, c3]);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.90, flatShading: true });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, pines.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, pines.length);
    trunkInst.castShadow = false;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    pines.forEach(([x, z, sc], i) => {
      const gy = getElevation(x, z) - 0.40;
      const sx = sc * (0.90 + rng() * 0.18);
      const sy = sc * (0.98 + rng() * 0.22);
      const sz = sc * (0.90 + rng() * 0.18);
      dummy.position.set(x, gy, z);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);
      crownInst.setMatrixAt(i, dummy.matrix);

      col.setRGB(0.16 + rng() * 0.08, 0.30 + rng() * 0.11, 0.16 + rng() * 0.06);
      crownInst.setColorAt(i, col);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    parent.add(trunkInst);
    parent.add(crownInst);
  }

  // Roadside bushes hugging wooded verges
  if (bushes.length > 0) {
    const bLobes = [
      [0.0, 0.82, 0.0, 0.98],
      [0.72, 0.65, 0.28, 0.76],
      [-0.68, 0.68, -0.32, 0.78],
      [0.18, 0.70, -0.68, 0.72],
      [-0.22, 0.74, 0.65, 0.74],
      [0.06, 1.38, -0.05, 0.68],
    ].map(([lx, ly, lz, lr]) => {
      const d = new THREE.DodecahedronGeometry(lr, 1);
      d.scale(1.15, 0.82, 1.08);
      d.translate(lx, ly, lz);
      return d;
    });
    const bushGeo = mergeNonIndexed(bLobes);
    const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.93, flatShading: true });

    const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, bushes.length);
    bushInst.castShadow = true;
    bushInst.receiveShadow = true;

    bushes.forEach(([x, z, sc], i) => {
      const gy = getElevation(x, z) - 0.22;
      dummy.position.set(x, gy, z);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(sc * (0.90 + rng() * 0.22), sc * (0.86 + rng() * 0.22), sc * (0.90 + rng() * 0.22));
      dummy.updateMatrix();
      bushInst.setMatrixAt(i, dummy.matrix);

      col.setRGB(0.22 + rng() * 0.16, 0.37 + rng() * 0.16, 0.15 + rng() * 0.09);
      bushInst.setColorAt(i, col);
    });
    bushInst.instanceMatrix.needsUpdate = true;
    if (bushInst.instanceColor) bushInst.instanceColor.needsUpdate = true;
    parent.add(bushInst);
  }
}
