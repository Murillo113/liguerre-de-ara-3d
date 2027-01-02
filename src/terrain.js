import * as THREE from 'three';
import { queryRioAraChannel } from './river_course.js';
import { getEastRoadSamples, queryEastRoad } from './east_road.js';
import { getCaminoSanVicenteSamples, queryCaminoSanVicente } from './camino_san_vicente.js';
import {
  getBarrancoSamples,
  queryBarranco,
  getUpperBarrancoSamples,
  queryUpperBarranco,
  BARRANCO_CULVERT,
} from './barranco.js';
import {
  getWestDirtTrackSamples,
  getSouthFootpathSamples,
  queryWestDirtTrack,
  querySouthFootpath,
} from './south_paths.js';

function decodeBase64Uint16(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new Uint16Array(bytes.buffer);
}

function buildElevGrid(json) {
  const u16 = decodeBase64Uint16(json.data);
  const heights = new Float32Array(u16.length);
  const { minY, scale, cols, rows, originY } = json;
  for (let i = 0; i < u16.length; i++) {
    heights[i] = minY + u16[i] * scale - originY;
  }
  const { minX, maxX, minZ, maxZ } = json.bboxLocal;
  return {
    cols,
    rows,
    minX,
    maxX,
    minZ,
    maxZ,
    width: maxX - minX,
    depth: maxZ - minZ,
    minY: json.minY,
    maxY: json.maxY,
    originY,
    heights,
    sample(x, z) {
      const fx = ((x - minX) / (maxX - minX)) * (cols - 1);
      const fz = ((z - minZ) / (maxZ - minZ)) * (rows - 1);
      const cx = Math.max(0, Math.min(cols - 1.0001, fx));
      const cz = Math.max(0, Math.min(rows - 1.0001, fz));
      const x0 = Math.floor(cx);
      const z0 = Math.floor(cz);
      const x1 = Math.min(cols - 1, x0 + 1);
      const z1 = Math.min(rows - 1, z0 + 1);
      const tx = cx - x0;
      const tz = cz - z0;
      const v00 = heights[z0 * cols + x0];
      const v10 = heights[z0 * cols + x1];
      const v01 = heights[z1 * cols + x0];
      const v11 = heights[z1 * cols + x1];
      if (tx + tz <= 1) {
        return v00 + (v10 - v00) * tx + (v01 - v00) * tz;
      }
      return v11 + (v01 - v11) * (1 - tx) + (v10 - v11) * (1 - tz);
    },
  };
}

function loadTexture(loader, url) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        resolve(tex);
      },
      undefined,
      reject
    );
  });
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Loads IGN inner (1km x 1km) and outer (12km x 12km) elevation + PNOA orthophotos,
 * builds seamless dual-resolution terrain meshes, and exposes bilinear getElevation(x, z).
 */
export async function createTerrain(scene, materials) {
  const [innerJson, outerJson] = await Promise.all([
    fetch('./data/elev_inner.json').then((r) => r.json()),
    fetch('./data/elev_outer.json').then((r) => r.json()),
  ]);

  const innerGrid = buildElevGrid(innerJson);

  // Flatten the 3x3 DEM grid nodes covering Casa C-10's East forecourt and Calle de San Ramón
  // (x in [-18, -7], z in [22, 33]) directly in innerGrid.heights so the 5m terrain mesh,
  // stone flagstone sheets, C-05 garden wall, and C-10's arched main doorway share an exact
  // level surface at y = 13.95 m (zero slope cutting across the door, zero terrain poke-through).
  {
    const stepX = innerGrid.width / (innerGrid.cols - 1);
    const stepZ = innerGrid.depth / (innerGrid.rows - 1);
    for (let r = 0; r < innerGrid.rows; r++) {
      const vz = innerGrid.minZ + r * stepZ;
      if (vz < 22.0 || vz > 33.0) continue;
      for (let c = 0; c < innerGrid.cols; c++) {
        const vx = innerGrid.minX + c * stepX;
        if (vx < -18.0 || vx > -7.0) continue;
        innerGrid.heights[r * innerGrid.cols + c] = 13.95;
      }
    }
  }

  // Two-tier DEM grading in Casa C-45's local (u, v) frame (p3=[29.01,-147.70] -> p2=[37.56,-142.14]):
  // - South front lawn (v >= 0.2): flat at y = -0.72 m
  // - North lower garage level & driveway (u in [2.0, 19.0], v in [-12.5, -0.5]): excavated flat at y = -4.85 m
  //   so the full 3-story North facade & both garage doors sit cleanly at Road 1C level with zero earth mound.
  {
    const p3x = 29.01;
    const p3z = -147.70;
    const ux = 0.838275;
    const uz = 0.545248;
    const nx = -uz;
    const nz = ux;
    const stepX = innerGrid.width / (innerGrid.cols - 1);
    const stepZ = innerGrid.depth / (innerGrid.rows - 1);
    for (let r = 0; r < innerGrid.rows; r++) {
      const vz = innerGrid.minZ + r * stepZ;
      if (vz < -160.0 || vz > -132.0) continue;
      for (let c = 0; c < innerGrid.cols; c++) {
        const vx = innerGrid.minX + c * stepX;
        if (vx < 24.0 || vx > 52.0) continue;
        const u = (vx - p3x) * ux + (vz - p3z) * uz;
        const v = (vx - p3x) * nx + (vz - p3z) * nz;
        if (u >= -1.6 && u <= 17.2 && v >= 0.2 && v <= 9.2) {
          innerGrid.heights[r * innerGrid.cols + c] = -0.72;
        } else if (
          (u >= 2.0 && u <= 19.0 && v >= -12.5 && v <= -0.5) ||
          (u >= 8.0 && u <= 18.0 && v >= -15.2 && v <= -12.5)
        ) {
          innerGrid.heights[r * innerGrid.cols + c] = -4.85;
        }
      }
    }
  }

  // Precompute Gaussian-smoothed centerline elevations for the extended East asphalt road (1A-Riverbank-East)
  const eastRoadSamples = getEastRoadSamples(2.0);
  const eastRoadRawY = new Float32Array(eastRoadSamples.length);
  for (let i = 0; i < eastRoadSamples.length; i++) {
    eastRoadRawY[i] = innerGrid.sample(eastRoadSamples[i].vals[0], eastRoadSamples[i].vals[1]);
  }
  const eastRoadSmoothY = new Float32Array(eastRoadSamples.length);
  const eastSlope0 =
    (eastRoadRawY[8] - eastRoadRawY[0]) /
    (eastRoadSamples[8].arcLen - eastRoadSamples[0].arcLen);
  for (let i = 0; i < eastRoadSamples.length; i++) {
    let wSum = 0;
    let vSum = 0;
    const k0 = Math.max(0, i - 6);
    const k1 = Math.min(eastRoadSamples.length - 1, i + 6);
    for (let k = k0; k <= k1; k++) {
      const dk = (k - i) / 3.2;
      const wk = Math.exp(-dk * dk);
      wSum += wk;
      vSum += wk * eastRoadRawY[k];
    }
    const origY = vSum / wSum;
    const arc = eastRoadSamples[i].arcLen;
    if (arc >= 145.0) {
      eastRoadSmoothY[i] = origY;
    } else {
      let wWide = 0;
      let vWide = 0;
      for (let k = i - 18; k <= i + 18; k++) {
        let yk;
        if (k < 0) yk = eastRoadRawY[0] + eastSlope0 * (k * 2.0);
        else if (k >= eastRoadSamples.length) yk = eastRoadRawY[eastRoadSamples.length - 1];
        else yk = eastRoadRawY[k];
        const dk = (k - i) / 6.0;
        const wk = Math.exp(-dk * dk);
        wWide += wk;
        vWide += wk * yk;
      }
      const wideY = vWide / wWide;
      const b = smoothstep(105.0, 145.0, arc);
      eastRoadSmoothY[i] = wideY * (1.0 - b) + origY * b;
    }
  }
  const eastD0 = eastRoadRawY[0] - eastRoadSmoothY[0];
  for (let i = 0; i < eastRoadSamples.length; i++) {
    const arc = eastRoadSamples[i].arcLen;
    if (arc >= 12.0) break;
    eastRoadSmoothY[i] += eastD0 * (1.0 - smoothstep(0.0, 12.0, arc));
  }

  // Precompute strictly monotonic downstream bed elevation profile for the East rocky barranco
  const barrancoSamples = getBarrancoSamples(1.5);
  const barrancoTotalLen = barrancoSamples[barrancoSamples.length - 1].arcLen;
  const barrancoRawY = new Float32Array(barrancoSamples.length);
  for (let i = 0; i < barrancoSamples.length; i++) {
    barrancoRawY[i] = innerGrid.sample(barrancoSamples[i].vals[0], barrancoSamples[i].vals[1]);
  }
  const barrancoBedY = new Float32Array(barrancoSamples.length);
  for (let i = 0; i < barrancoSamples.length; i++) {
    let wSum = 0;
    let vSum = 0;
    const hw = Math.min(4, i, barrancoSamples.length - 1 - i);
    for (let k = i - hw; k <= i + hw; k++) {
      const dk = (k - i) / 2.2;
      const wk = Math.exp(-dk * dk);
      wSum += wk;
      vSum += wk * barrancoRawY[k];
    }
    const bx = barrancoSamples[i].vals[0];
    const bz = barrancoSamples[i].vals[1];
    const bs = barrancoSamples[i].arcLen;
    let y = Math.min(vSum / wSum - 0.52, barrancoRawY[i] - 0.28);
    if (bs < 9.0) {
      const wp = 1.0 - smoothstep(2.5, 9.0, bs);
      y = y + (Math.min(y, 8.85) - y) * wp;
    }
    const dc = Math.hypot(bx - BARRANCO_CULVERT.x, bz - BARRANCO_CULVERT.z);
    if (dc < 18.0) {
      const wc = Math.exp(-((dc / 7.5) ** 2));
      y = y + (Math.min(y, BARRANCO_CULVERT.floorY) - y) * wc;
    }
    if (bs > barrancoTotalLen - 22.0) {
      const wm = smoothstep(barrancoTotalLen - 22.0, barrancoTotalLen, bs);
      y = y + (-12.88 - y) * wm;
    }
    barrancoBedY[i] = y;
  }
  for (let i = 1; i < barrancoBedY.length; i++) {
    if (barrancoBedY[i] > barrancoBedY[i - 1] - 0.008) {
      barrancoBedY[i] = barrancoBedY[i - 1] - 0.008;
    }
  }
  function getBarrancoBedY(x, z) {
    const br = queryBarranco(x, z);
    if (!br) return getElevation(x, z);
    return (
      barrancoBedY[br.segIdx] +
      br.t * (barrancoBedY[br.segIdx + 1] - barrancoBedY[br.segIdx])
    );
  }

  const outerGrid = buildElevGrid(outerJson);

  const texLoader = new THREE.TextureLoader();
  const [innerTex, outerTex] = await Promise.all([
    loadTexture(texLoader, './data/ortho_inner.jpg'),
    loadTexture(texLoader, './data/ortho_outer.jpg'),
  ]);

  const innerHalfX = innerGrid.width * 0.5;
  const innerHalfZ = innerGrid.depth * 0.5;
  const blendStart = Math.min(innerHalfX, innerHalfZ) - 35;
  const blendEnd = Math.min(innerHalfX, innerHalfZ);

  // Precompute strictly monotonic downhill bed profile for upstream South barranco
  // (southern border z = 492 -> waterfall feeder mouth [-17.1, 113.8])
  const upperBarrancoSamples = getUpperBarrancoSamples(1.5);
  const upperBarrancoTotalLen = upperBarrancoSamples[upperBarrancoSamples.length - 1].arcLen;
  const upperBarrancoRawY = new Float32Array(upperBarrancoSamples.length);
  for (let i = 0; i < upperBarrancoSamples.length; i++) {
    const ux = upperBarrancoSamples[i].vals[0];
    const uz = upperBarrancoSamples[i].vals[1];
    const iy = innerGrid.sample(ux, uz);
    const dEdge = Math.max(Math.abs(ux), Math.abs(uz));
    if (dEdge <= blendStart) {
      upperBarrancoRawY[i] = iy;
    } else if (dEdge >= blendEnd) {
      upperBarrancoRawY[i] = outerGrid.sample(ux, uz);
    } else {
      const wb = smoothstep(blendStart, blendEnd, dEdge);
      upperBarrancoRawY[i] = iy * (1.0 - wb) + outerGrid.sample(ux, uz) * wb;
    }
  }
  const upperBarrancoBedY = new Float32Array(upperBarrancoSamples.length);
  for (let i = 0; i < upperBarrancoSamples.length; i++) {
    let wSum = 0;
    let vSum = 0;
    const hw = Math.min(4, i, upperBarrancoSamples.length - 1 - i);
    for (let k = i - hw; k <= i + hw; k++) {
      const dk = (k - i) / 2.2;
      const wk = Math.exp(-dk * dk);
      wSum += wk;
      vSum += wk * upperBarrancoRawY[k];
    }
    const bs = upperBarrancoSamples[i].arcLen;
    let y = Math.min(vSum / wSum - 0.34, upperBarrancoRawY[i] - 0.22);
    if (bs < 8.0) {
      const ws = 1.0 - smoothstep(0.0, 8.0, bs);
      y = y + (upperBarrancoRawY[i] - 0.16 - y) * ws;
    }
    if (bs > upperBarrancoTotalLen - 12.0) {
      const wf = smoothstep(upperBarrancoTotalLen - 12.0, upperBarrancoTotalLen, bs);
      y = y + (15.965 - y) * wf;
    }
    upperBarrancoBedY[i] = y;
  }
  for (let i = 1; i < upperBarrancoBedY.length; i++) {
    if (upperBarrancoBedY[i] > upperBarrancoBedY[i - 1] - 0.010) {
      upperBarrancoBedY[i] = upperBarrancoBedY[i - 1] - 0.010;
    }
  }
  function getUpperBarrancoBedY(x, z) {
    const ubr = queryUpperBarranco(x, z);
    if (!ubr) return getElevation(x, z);
    return (
      upperBarrancoBedY[ubr.segIdx] +
      ubr.t * (upperBarrancoBedY[ubr.segIdx + 1] - upperBarrancoBedY[ubr.segIdx])
    );
  }

  // Pre-sampled Catmull-Rom spine of Road 1C (Plaza Norte -> C-26 -> crucero -> Iglesia -> C-34/C-35 -> ramp entry)
  const road1CCtrl = [
    [49.5, -54.0, 4.2],
    [54.0, -60.5, 4.2],
    [54.0, -66.0, 3.8],
    [49.0, -71.5, 3.5],
    [44.0, -77.0, 3.2],
    [38.5, -82.8, 3.1],
    [33.5, -88.2, 3.0],
    [29.2, -94.5, 2.9],
    [25.5, -101.5, 2.9],
    [22.5, -108.0, 3.2],
    [22.0, -114.5, 2.5],
    [22.2, -121.0, 2.2],
    [24.4, -128.0, 2.1],
    [24.6, -135.0, 2.0],
    [23.2, -142.0, 2.0],
    [22.2, -148.5, 1.8],
    [22.4, -151.2, 1.75],
  ];
  const catmull1D = (p0, p1, p2, p3, t) => {
    const t2 = t * t;
    const t3 = t2 * t;
    return (
      0.5 *
      (2 * p1 +
        (-p0 + p2) * t +
        (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
        (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
    );
  };
  const road1CSpine = [];
  {
    let sAcc = 0;
    for (let i = 1; i <= 14; i++) {
      const p0 = road1CCtrl[i - 1];
      const p1 = road1CCtrl[i];
      const p2 = road1CCtrl[i + 1];
      const p3 = road1CCtrl[i + 2];
      for (let k = 0; k < 4; k++) {
        const t = k / 4;
        const sx = catmull1D(p0[0], p1[0], p2[0], p3[0], t);
        const sz = catmull1D(p0[1], p1[1], p2[1], p3[1], t);
        const shw = catmull1D(p0[2], p1[2], p2[2], p3[2], t);
        if (road1CSpine.length > 0) {
          const prev = road1CSpine[road1CSpine.length - 1];
          sAcc += Math.hypot(sx - prev.x, sz - prev.z);
        }
        road1CSpine.push({ x: sx, z: sz, hw: shw, s: sAcc });
      }
    }
    const prev = road1CSpine[road1CSpine.length - 1];
    sAcc += Math.hypot(22.2 - prev.x, -148.5 - prev.z);
    road1CSpine.push({ x: 22.2, z: -148.5, hw: 1.8, s: sAcc });
  }

  function projectRoad1C(x, z) {
    let bestD2 = Infinity;
    let bestHw = 0;
    let bestS = 0;
    for (let i = 0; i < road1CSpine.length - 1; i++) {
      const a = road1CSpine[i];
      const b = road1CSpine[i + 1];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const l2 = dx * dx + dz * dz;
      const t = l2 > 0 ? Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l2)) : 0;
      const px = a.x + t * dx;
      const pz = a.z + t * dz;
      const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
      if (d2 < bestD2) {
        bestD2 = d2;
        bestHw = a.hw + (b.hw - a.hw) * t;
        bestS = a.s + (b.s - a.s) * t;
      }
    }
    return { d: Math.sqrt(bestD2), hw: bestHw, s: bestS };
  }

  function smoothRoad1CY(s) {
    const yA = 6.24 - 0.0505 * s;
    const yB = 3.26 - 0.1033 * (s - 58.8);
    const b = smoothstep(42.0, 74.0, s);
    return yA * (1.0 - b) + yB * b + 0.25 * (1.0 - smoothstep(0.0, 18.0, s));
  }

  // Precompute Gaussian-smoothed centerline elevations for Camino de San Vicente (eliminates hillside cross-slope)
  const svSamples = getCaminoSanVicenteSamples(1.0);
  const svTotalArc = svSamples[svSamples.length - 1].arcLen;
  const svRawY = new Float32Array(svSamples.length);
  for (let i = 0; i < svSamples.length; i++) {
    const sx = svSamples[i].vals[0];
    const sz = svSamples[i].vals[1];
    let sy = innerGrid.sample(sx, sz);
    if (sx <= 62.0 && sz >= -152.0 && sz <= -57.0) {
      const p1c = projectRoad1C(sx, sz);
      const core = p1c.hw + 0.72;
      const feather = 2.6;
      if (p1c.d < core + feather) {
        let w = 1.0 - smoothstep(core, core + feather, p1c.d);
        if (p1c.s < 5.0) {
          w *= smoothstep(0.0, 5.0, p1c.s);
        }
        if (sx > 49.0 && sz > -80.0 && sz < -67.0) {
          const u26 = (sx - 50.66) * 0.8446 + (sz - -75.1) * 0.5354;
          const v26 = (sx - 50.66) * 0.5354 + (sz - -75.1) * -0.8446;
          if (u26 > -0.6 && v26 > 0.1) {
            w *= 1.0 - smoothstep(0.1, 1.8, v26);
          }
        }
        sy = sy + (smoothRoad1CY(p1c.s) - sy) * w;
      }
    }
    svRawY[i] = sy;
  }
  const svSmoothY = new Float32Array(svSamples.length);
  const svSigma = 8.0;
  for (let i = 0; i < svSamples.length; i++) {
    const si = svSamples[i].arcLen;
    let wSum = 0;
    let vSum = 0;
    const k0 = Math.max(0, i - 26);
    const k1 = Math.min(svSamples.length - 1, i + 26);
    for (let k = k0; k <= k1; k++) {
      const du = (svSamples[k].arcLen - si) / svSigma;
      const wk = Math.exp(-0.5 * du * du);
      wSum += wk;
      vSum += wk * svRawY[k];
    }
    svSmoothY[i] = vSum / wSum;
  }
  const svD0 = svRawY[0] - svSmoothY[0];
  const svD1 = svRawY[svSamples.length - 1] - svSmoothY[svSamples.length - 1];
  for (let i = 0; i < svSamples.length; i++) {
    const s = svSamples[i].arcLen;
    svSmoothY[i] +=
      svD0 * (1.0 - smoothstep(0.0, 14.0, s)) +
      svD1 * smoothstep(svTotalArc - 14.0, svTotalArc, s);
  }

  // Precompute Gaussian-smoothed centerline elevations for the southern fork paths
  // (sampled directly from raw DEM so C-33's outer feather does not bump the road)
  function buildSmoothSampleElevs(samples, sigma, halfWin, pinLen) {
    const total = samples[samples.length - 1].arcLen;
    const raw = new Float32Array(samples.length);
    for (let i = 0; i < samples.length; i++) {
      raw[i] = innerGrid.sample(samples[i].vals[0], samples[i].vals[1]);
    }
    const sm = new Float32Array(samples.length);
    for (let i = 0; i < samples.length; i++) {
      const si = samples[i].arcLen;
      let wSum = 0;
      let vSum = 0;
      const k0 = Math.max(0, i - halfWin);
      const k1 = Math.min(samples.length - 1, i + halfWin);
      for (let k = k0; k <= k1; k++) {
        const du = (samples[k].arcLen - si) / sigma;
        const wk = Math.exp(-0.5 * du * du);
        wSum += wk;
        vSum += wk * raw[k];
      }
      sm[i] = vSum / wSum;
    }
    const d0 = raw[0] - sm[0];
    const d1 = raw[samples.length - 1] - sm[samples.length - 1];
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i].arcLen;
      sm[i] +=
        d0 * (1.0 - smoothstep(0.0, pinLen, s)) +
        d1 * smoothstep(total - pinLen, total, s);
    }
    return { totalArc: total, smoothY: sm };
  }

  const westDirtSamples = getWestDirtTrackSamples(1.0);
  const { totalArc: westDirtTotalArc, smoothY: westDirtSmoothY } = buildSmoothSampleElevs(
    westDirtSamples,
    10.0,
    34,
    14.0
  );
  const southFootSamples = getSouthFootpathSamples(1.0);
  const { totalArc: southFootTotalArc, smoothY: southFootSmoothY } = buildSmoothSampleElevs(
    southFootSamples,
    7.0,
    24,
    12.0
  );

  // Pre-sampled Gaussian-smoothed spines for West asphalt access road (1A-Asphalt) & C-36 farm spur
  const westMainCtrl = [
    [-52.6, 15.20, 2.35, 2.45], [-54.8, 15.02, 2.55, 2.60], [-61.5, 13.6, 2.60, 2.60],
    [-69.5, 9.5, 2.60, 2.60], [-78.5, 3.2, 2.60, 2.60], [-89.5, -4.0, 2.60, 2.60],
    [-103.0, -12.4, 2.60, 2.60], [-118.5, -21.8, 2.60, 2.60], [-134.5, -31.5, 2.60, 2.60],
    [-150.5, -41.5, 2.60, 2.60], [-167.5, -52.8, 2.60, 2.60], [-182.5, -65.2, 2.60, 2.60],
    [-195.5, -81.5, 2.60, 2.60], [-207.0, -100.5, 2.60, 2.60], [-218.5, -119.0, 2.60, 2.60],
    [-230.0, -134.5, 2.65, 2.65], [-243.0, -151.5, 2.60, 2.60], [-257.0, -170.5, 2.60, 2.60],
    [-271.5, -189.5, 2.60, 2.60], [-287.5, -211.0, 2.60, 2.60], [-302.5, -234.0, 2.60, 2.60],
    [-312.5, -250.0, 2.60, 2.60], [-311.5, -260.0, 2.60, 2.60], [-305.7, -270.0, 2.55, 2.55],
    [-301.3, -280.0, 2.55, 2.55], [-296.4, -290.0, 2.55, 2.55], [-291.5, -300.0, 2.55, 2.55],
    [-286.6, -310.0, 2.55, 2.55], [-281.7, -320.0, 2.55, 2.55], [-277.3, -330.0, 2.55, 2.55],
    [-272.5, -340.0, 2.55, 2.55], [-267.6, -350.0, 2.55, 2.55], [-263.2, -360.0, 2.55, 2.55],
    [-258.8, -370.0, 2.55, 2.55], [-253.9, -380.0, 2.55, 2.55], [-248.5, -390.0, 2.55, 2.55],
    [-242.7, -400.0, 2.55, 2.55], [-235.4, -410.0, 2.55, 2.55], [-229.5, -420.0, 2.55, 2.55],
    [-223.1, -430.0, 2.65, 2.85], [-216.2, -440.5, 3.00, 4.20],
  ];
  const westSpurCtrl = [
    [-226.5, -128.5, 2.4, 2.4], [-240.0, -118.0, 2.2, 2.2], [-258.0, -108.5, 2.2, 2.2],
    [-282.0, -108.5, 2.2, 2.2], [-308.0, -113.5, 2.2, 2.2], [-335.0, -131.0, 2.2, 2.2],
    [-362.0, -155.0, 2.2, 2.2],
  ];
  const westNwDirtCtrl = [
    [-312.5, -250.0, 3.8, 3.8], [-318.0, -258.0, 2.7, 2.7], [-326.5, -267.5, 2.2, 2.2],
    [-335.5, -276.5, 2.1, 2.1], [-343.5, -287.0, 2.1, 2.1], [-353.0, -304.0, 2.1, 2.1],
    [-363.0, -320.0, 2.1, 2.1], [-373.0, -332.0, 2.1, 2.1], [-385.5, -342.5, 2.1, 2.1],
    [-398.5, -354.5, 2.1, 2.1], [-409.5, -368.0, 2.1, 2.1], [-421.0, -384.0, 2.1, 2.1],
    [-434.0, -398.0, 2.1, 2.1], [-450.0, -412.0, 2.0, 2.0],
  ];

  function buildGradedRoadSpine(wps, sigma, pinStartY = null, pinEndY = null, flatStartLen = 0) {
    const dense = [];
    for (let i = 0; i < wps.length - 1; i++) {
      const p0 = wps[Math.max(0, i - 1)];
      const p1 = wps[i];
      const p2 = wps[i + 1];
      const p3 = wps[Math.min(wps.length - 1, i + 2)];
      const segL = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const steps = Math.max(2, Math.ceil(segL / 2.5));
      for (let k = 0; k < steps; k++) {
        const t = k / steps;
        const hw = Math.max(
          catmull1D(p0[2], p1[2], p2[2], p3[2], t),
          catmull1D(p0[3], p1[3], p2[3], p3[3], t)
        );
        dense.push([
          catmull1D(p0[0], p1[0], p2[0], p3[0], t),
          catmull1D(p0[1], p1[1], p2[1], p3[1], t),
          hw,
        ]);
      }
    }
    const last = wps[wps.length - 1];
    dense.push([last[0], last[1], Math.max(last[2], last[3])]);

    let sAcc = 0;
    const spine = dense.map((p, i) => {
      if (i > 0) sAcc += Math.hypot(p[0] - dense[i - 1][0], p[1] - dense[i - 1][1]);
      return { x: p[0], z: p[1], hw: p[2], s: sAcc, rawY: innerGrid.sample(p[0], p[1]), y: 0 };
    });
    const totalS = spine[spine.length - 1].s;
    const sampleRawAtS = (sTarget) => {
      if (sTarget <= 0) return spine[0].rawY;
      if (sTarget >= totalS) return spine[spine.length - 1].rawY;
      let lo = 0;
      let hi = spine.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (spine[mid].s <= sTarget) lo = mid;
        else hi = mid;
      }
      const f = (sTarget - spine[lo].s) / Math.max(1e-6, spine[hi].s - spine[lo].s);
      return spine[lo].rawY + (spine[hi].rawY - spine[lo].rawY) * f;
    };

    const y0 = pinStartY !== null ? pinStartY : spine[0].rawY;
    const y1 = pinEndY !== null ? pinEndY : spine[spine.length - 1].rawY;
    const slopeStart = flatStartLen > 0 ? 0.0 : (sampleRawAtS(24) - y0) / 24;
    const slopeEnd = (y1 - sampleRawAtS(totalS - 24)) / 24;
    const pad = Math.ceil(sigma * 3.2);
    for (let i = 0; i < spine.length; i++) {
      const si = spine[i].s;
      let wSum = 0;
      let ySum = 0;
      for (let u = si - pad; u <= si + pad; u += 2.0) {
        let yu;
        if (u < 0) yu = y0 + slopeStart * u;
        else if (u > totalS) yu = y1 + slopeEnd * (u - totalS);
        else yu = sampleRawAtS(u);
        const du = u - si;
        const w = Math.exp(-0.5 * (du / sigma) * (du / sigma));
        wSum += w;
        ySum += w * yu;
      }
      spine[i].y = ySum / wSum;
    }

    if (flatStartLen > 0) {
      for (let i = 0; i < spine.length; i++) {
        const s = spine[i].s;
        spine[i].y = y0 + (spine[i].y - y0) * smoothstep(4.0, flatStartLen, s);
      }
    } else {
      const dStart = y0 - spine[0].y;
      const dEnd = y1 - spine[spine.length - 1].y;
      for (let i = 0; i < spine.length; i++) {
        const s = spine[i].s;
        spine[i].y +=
          dStart * (1 - smoothstep(0, 36, s)) + dEnd * smoothstep(totalS - 36, totalS, s);
      }
    }
    return spine;
  }

  function projectWestSpine(x, z, spine, maxR = 11.5) {
    let bestD2 = maxR * maxR;
    let bestHw = 0;
    let bestS = 0;
    let bestY = 0;
    let found = false;
    for (let i = 0; i < spine.length - 1; i++) {
      const a = spine[i];
      const b = spine[i + 1];
      const minSx = a.x < b.x ? a.x : b.x;
      const maxSx = a.x > b.x ? a.x : b.x;
      if (x < minSx - maxR || x > maxSx + maxR) continue;
      const minSz = a.z < b.z ? a.z : b.z;
      const maxSz = a.z > b.z ? a.z : b.z;
      if (z < minSz - maxR || z > maxSz + maxR) continue;
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const l2 = dx * dx + dz * dz;
      const t = l2 > 0 ? Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / l2)) : 0;
      const px = a.x + t * dx;
      const pz = a.z + t * dz;
      const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
      if (d2 < bestD2) {
        bestD2 = d2;
        found = true;
        bestHw = a.hw + (b.hw - a.hw) * t;
        bestS = a.s + (b.s - a.s) * t;
        bestY = a.y + (b.y - a.y) * t;
      }
    }
    return found ? { d: Math.sqrt(bestD2), hw: bestHw, s: bestS, y: bestY } : null;
  }

  const westMainSpine = buildGradedRoadSpine(westMainCtrl, 26.0);
  const westMainTotalS = westMainSpine[westMainSpine.length - 1].s;
  const westSpurJunc = projectWestSpine(-226.5, -128.5, westMainSpine, 20.0);
  const westSpurSpine = buildGradedRoadSpine(
    westSpurCtrl,
    22.0,
    westSpurJunc ? westSpurJunc.y : null,
    null,
    28.0
  );
  const westSpurTotalS = westSpurSpine[westSpurSpine.length - 1].s;
  const westNwDirtJunc = projectWestSpine(-312.5, -250.0, westMainSpine, 10.0);
  const westNwDirtSpine = buildGradedRoadSpine(
    westNwDirtCtrl,
    24.0,
    westNwDirtJunc ? westNwDirtJunc.y : null,
    null,
    22.0
  );
  const westNwDirtTotalS = westNwDirtSpine[westNwDirtSpine.length - 1].s;

  function getElevation(x, z) {
    const d = Math.max(Math.abs(x), Math.abs(z));
    let rawY;
    if (d <= blendStart) {
      rawY = innerGrid.sample(x, z);
    } else if (d >= blendEnd) {
      rawY = outerGrid.sample(x, z);
    } else {
      const t = smoothstep(blendStart, blendEnd, d);
      const yi = innerGrid.sample(x, z);
      const yo = outerGrid.sample(x, z);
      rawY = yi + (yo - yi) * t;
    }

    // Local cut-and-fill flat terrace pad for Casa C-33 (Borda Afueras nº 1)
    const c33Dx = x + 62.27;
    const c33Dz = z - 110.705;
    const c33Df = c33Dx * 0.8832 + c33Dz * 0.4690;
    const c33Dr = c33Dx * 0.4690 - c33Dz * 0.8832;
    const c33Ox = Math.max(0, -16.0 - c33Df, c33Df - 10.5);
    const c33Oy = Math.max(0, -11.0 - c33Dr, c33Dr - 11.5);
    const c33Dist = Math.hypot(c33Ox, c33Oy);
    if (c33Dist < 9.0) {
      const w = 1.0 - smoothstep(0.0, 9.0, c33Dist);
      rawY = rawY + (31.85 - rawY) * w;
    }

    // Local cut-and-fill terrace pad strictly on C-32's uphill South/East terrace (leaves North 3-story slope untouched)
    const c32Dx = x + 108.33;
    const c32Dz = z - 50.17;
    const c32U = c32Dx * -0.9255 + c32Dz * -0.3787;
    const c32V = c32Dx * -0.3787 + c32Dz * 0.9255;
    const c32Ou = Math.max(0, -14.8 - c32U, c32U - 10.5);
    const c32Ov = Math.max(0, 6.2 - c32V, c32V - 15.6);
    const c32Dist = Math.hypot(c32Ou, c32Ov);
    if (c32Dist < 4.5) {
      const w = 1.0 - smoothstep(0.0, 4.5, c32Dist);
      rawY = rawY + (22.72 - rawY) * w;
    }

    // Smooth cross-level grading along Road 1C (Plaza Norte -> C-26 -> crucero -> Iglesia -> C-34/C-35 -> ramp entry)
    if (x >= 14.0 && x <= 62.0 && z >= -152.0 && z <= -57.0) {
      const p1c = projectRoad1C(x, z);
      const core = p1c.hw + 0.72;
      const feather = 2.6;
      if (p1c.d < core + feather) {
        let w = 1.0 - smoothstep(core, core + feather, p1c.d);
        if (p1c.s < 5.0) {
          w *= smoothstep(0.0, 5.0, p1c.s);
        }
        // Protect Casa C-26 house & sunken front yard behind wallFrontLeft
        if (x > 49.0 && z > -80.0 && z < -67.0) {
          const u26 = (x - 50.66) * 0.8446 + (z - -75.1) * 0.5354;
          const v26 = (x - 50.66) * 0.5354 + (z - -75.1) * -0.8446;
          if (u26 > -0.6 && v26 > 0.1) {
            w *= 1.0 - smoothstep(0.1, 1.8, v26);
          }
        }
        // Protect Casa C-45's elevated South lawn
        if (x >= 25.0 && z < -134.0) {
          const u45 = (x - 29.01) * 0.838275 + (z - -147.70) * 0.545248;
          const v45 = (x - 29.01) * -0.545248 + (z - -147.70) * 0.838275;
          if (u45 >= -1.8 && u45 <= 17.5 && v45 > -1.5 && v45 <= 10.5) {
            w *= 1.0 - smoothstep(-1.5, -0.2, v45);
          }
        }
        rawY = rawY + (smoothRoad1CY(p1c.s) - rawY) * w;
      }
    }

    // Smooth cross-level & longitudinal grading along West asphalt access road (1A-Asphalt), C-36 farm spur & NW dirt track
    if (x >= -464.0 && x <= -44.0 && z >= -454.0 && z <= 28.0) {
      let wM = 0;
      let yM = rawY;
      if (x >= -326.0 && x <= -44.0) {
        const pm = projectWestSpine(x, z, westMainSpine, 11.5);
        if (pm) {
          const coreM = pm.hw + 1.15;
          const featherM = 6.0;
          if (pm.d < coreM + featherM) {
            let w = 1.0 - smoothstep(coreM, coreM + featherM, pm.d);
            if (pm.s < 4.5) w *= smoothstep(0.0, 4.5, pm.s);
            if (pm.s > westMainTotalS - 4.0) {
              w *= 1.0 - smoothstep(westMainTotalS - 4.0, westMainTotalS + 2.0, pm.s);
            }
            wM = w;
            yM = pm.y;
          }
        }
      }
      let wS = 0;
      let yS = rawY;
      if (x >= -376.0 && x <= -214.0 && z >= -168.0 && z <= -96.0) {
        const ps = projectWestSpine(x, z, westSpurSpine, 10.5);
        if (ps) {
          const coreS = ps.hw + 1.15;
          const featherS = 5.5;
          if (ps.d < coreS + featherS) {
            let w = 1.0 - smoothstep(coreS, coreS + featherS, ps.d);
            if (ps.s > westSpurTotalS - 4.0) {
              w *= 1.0 - smoothstep(westSpurTotalS - 4.0, westSpurTotalS + 2.0, ps.s);
            }
            wS = w;
            yS = ps.y;
          }
        }
      }
      let wN = 0;
      let yN = rawY;
      if (x >= -464.0 && x <= -304.0 && z >= -426.0 && z <= -240.0) {
        const pn = projectWestSpine(x, z, westNwDirtSpine, 11.5);
        if (pn) {
          const coreN = pn.hw + 0.95;
          const featherN = 5.2;
          if (pn.d < coreN + featherN) {
            let w = 1.0 - smoothstep(coreN, coreN + featherN, pn.d);
            if (pn.s > westNwDirtTotalS - 4.0) {
              w *= 1.0 - smoothstep(westNwDirtTotalS - 4.0, westNwDirtTotalS + 2.0, pn.s);
            }
            wN = w;
            yN = pn.y;
          }
        }
      }
      const wSum = wM + wS + wN;
      if (wSum > 0) {
        const wMax = Math.max(wM, wS, wN);
        const yTarget = (wM * yM + wS * yS + wN * yN) / wSum;
        rawY = rawY + (yTarget - rawY) * wMax;
      }
    }

    // Smooth driveable car ramp along northern descent 1C (bend -> alley between C-44 & C-45 -> flat -4.85m turning apron -> northern track)
    if (x >= 17.0 && x <= 50.0 && z >= -171.0 && z <= -144.0) {
      // Signed distance to the paved corridor union (0 inside core, blends smoothly over 2.8m)
      const d1 = Math.hypot(Math.max(0, 20.0 - x, x - 25.4), Math.max(0, -155.8 - z, z - -146.8));
      const d2 = Math.hypot(Math.max(0, 21.5 - x, x - 36.6), Math.max(0, -156.0 - z, z - -151.4));
      const d3 = Math.hypot(Math.max(0, 35.4 - x, x - 44.5), Math.max(0, -163.5 - z, z - -148.8));
      const ax = 40.8;
      const az = -156.5;
      const abx = 44.5 - ax;
      const abz = -168.0 - az;
      const proj = Math.max(0, Math.min(1, ((x - ax) * abx + (z - az) * abz) / (abx * abx + abz * abz)));
      const d4 = Math.max(0, Math.hypot(x - (ax + proj * abx), z - (az + proj * abz)) - 2.4);
      const dMin = Math.min(d1, d2, d3, d4);

      if (dMin < 2.8) {
        let w = 1.0 - smoothstep(0.0, 2.8, dMin);
        // Protect Casa C-45's elevated South lawn (v > -1.5 in C-45's local frame)
        const dx45 = x - 29.01;
        const dz45 = z - -147.70;
        const u45 = dx45 * 0.838275 + dz45 * 0.545248;
        const v45 = dx45 * -0.545248 + dz45 * 0.838275;
        if (u45 >= -1.8 && u45 <= 17.5 && v45 > -1.5) {
          w *= 1.0 - smoothstep(-1.5, -0.2, v45);
        }
        // Smooth entry feather along South approach (z in [-148.8, -146.0])
        if (z > -148.8 && x < 26.0) {
          w *= 1.0 - smoothstep(-148.8, -146.0, z);
        }

        // Quarter-circle fillet centered at (25.4, -150.8), R=3.0m -> straight alley to x=36.4 -> flat -4.85m turning apron
        const rCx = 25.4;
        const rCz = -150.8;
        const rRad = 3.0;
        const sArcStart = -146.5 - rCz; // 4.30
        const sArcEnd = sArcStart + rRad * Math.PI * 0.5; // 9.0124
        const sFoot = sArcEnd + (36.4 - rCx); // 20.0124
        let s;
        if (x < rCx && z > rCz) {
          s = Math.max(0, -146.5 - z);
        } else if (x <= rCx && z <= rCz) {
          const theta = Math.atan2(rCz - z, rCx - x);
          s = sArcStart + rRad * theta;
        } else if (x <= 36.4) {
          s = sArcEnd + (x - rCx);
        } else {
          s = sFoot;
        }

        const tRaw = Math.max(0, Math.min(1, s / sFoot));
        // Gentle sag-curve easing over final 12% into the flat -4.85m foot so a car won't scrape
        let tEff;
        if (tRaw > 0.88) {
          const uEase = (tRaw - 0.88) / 0.12;
          tEff = (0.88 + 0.12 * (uEase - 0.5 * uEase * uEase)) / 0.94;
        } else {
          tEff = tRaw / 0.94;
        }
        let targetY = -0.82 + (-4.85 - -0.82) * tEff;

        // North of z = -156.2 (past C-44 SE corner), gently slope down the northern track uniformly to -6.85m at z=-168.0
        if (x >= 35.0 && z < -156.2) {
          const tN = Math.max(0, Math.min(1, (-156.2 - z) / 11.8));
          targetY = -4.85 + (-6.85 - -4.85) * tN;
        }
        return rawY + (targetY - rawY) * w;
      }
    }

    // Flatten Casa C-02's stone courtyard pocket (between part4 borda, ramp/landing, part3 platform, and main house part7)
    // to a uniform level floor at y = 10.35 m, with hidden wall-interior feathers and a smooth apron north of part3.
    if (x >= -17.0 && x <= 10.0 && z >= -23.0 && z <= -1.0) {
      const c02Dx = x - -11.84;
      const c02Dz = z - -4.77;
      const c02U = c02Dx * 0.96441632 + c02Dz * 0.26438828;
      const c02V = c02Dx * 0.26438828 - c02Dz * 0.96441632;
      if (c02U >= -1.40 && c02U <= 11.50 && c02V >= 0.10 && c02V <= 15.50) {
        const wWest = smoothstep(-1.40, -0.25, c02U);
        const wSouth = smoothstep(0.10, 0.90, c02V);
        const wNorth = 1.0 - smoothstep(13.45, 15.50, c02V);
        const wEastPocket = 1.0 - smoothstep(6.20, 8.35, c02U);
        const wPocket = wWest * wSouth * wNorth * wEastPocket;
        const wApron =
          smoothstep(2.0, 8.2, c02V) *
          wNorth *
          wWest *
          (1.0 - smoothstep(6.0, 11.5, c02U));
        const w = Math.max(wPocket, wApron);
        if (w > 0) {
          return rawY + (10.35 - rawY) * w;
        }
      }
    }
    // Cross-level grading along full East asphalt road (1A-Riverbank-East: Puente de Ligüerre -> East border x = 500)
    if (x >= -225.0 && x <= 500.0 && z >= -450.0 && z <= 205.0) {
      const er = queryEastRoad(x, z);
      if (er && er.arcLen > 3.5 && er.dist < er.hw + 7.5) {
        const cy =
          eastRoadSmoothY[er.segIdx] +
          er.t * (eastRoadSmoothY[er.segIdx + 1] - eastRoadSmoothY[er.segIdx]);
        let w = 1.0 - smoothstep(er.hw + 2.4, er.hw + 7.5, er.dist);
        if (er.arcLen < 12.0) {
          w *= smoothstep(3.5, 12.0, er.arcLen);
        }
        rawY = rawY + (cy - rawY) * w;
      }
    }
    // Shallow carved rocky ravine bed along East barranco (stays strictly clear of road deck & field walls)
    if (x >= -30.0 && x <= 410.0 && z >= -84.0 && z <= 114.0) {
      const br = queryBarranco(x, z);
      if (br) {
        const gorgeT = 1.0 - smoothstep(112.0, 126.0, x);
        const innerR = br.bedHw * 0.72 + (br.bedHw + 2.6 - br.bedHw * 0.72) * gorgeT;
        const outerR = br.bedHw + 1.55 + (5.8 - 1.55) * gorgeT;
        if (br.dist < outerR) {
          const bedTarget =
            barrancoBedY[br.segIdx] +
            br.t * (barrancoBedY[br.segIdx + 1] - barrancoBedY[br.segIdx]);
          let w = 1.0 - smoothstep(innerR, outerR, br.dist);
          if (z > 108.5) {
            w *= 1.0 - smoothstep(108.5, 111.5, z);
          }
          if (br.arcLen > br.totalLen - 8.0) {
            w *= 1.0 - smoothstep(br.totalLen - 8.0, br.totalLen, br.arcLen);
          }
          // Preserve unbroken East asphalt road deck over the stone culvert
          if (x >= 293.0 && x <= 310.0 && z >= -68.0 && z <= -53.0) {
            const erC = queryEastRoad(x, z);
            if (erC && erC.dist < 4.4) {
              w *= smoothstep(2.35, 4.4, erC.dist);
            }
          }
          if (w > 0 && rawY > bedTarget) {
            rawY = rawY + (bedTarget - rawY) * w;
          }
        }
      }
    }
    // Shallow carved rocky ravine bed along upstream South barranco (waterfall head -> South border z = 492)
    if (x >= -196.0 && x <= -8.0 && z >= 113.5 && z <= 496.0) {
      const ubr = queryUpperBarranco(x, z);
      if (ubr) {
        const innerR = ubr.bedHw + 0.55;
        const outerR = ubr.bedHw + 3.6;
        if (ubr.dist < outerR) {
          const bedTarget =
            upperBarrancoBedY[ubr.segIdx] +
            ubr.t * (upperBarrancoBedY[ubr.segIdx + 1] - upperBarrancoBedY[ubr.segIdx]);
          let w = 1.0 - smoothstep(innerR, outerR, ubr.dist);
          if (z < 118.5) {
            w *= smoothstep(114.2, 118.5, z);
          }
          if (ubr.arcLen < 8.0) {
            w *= smoothstep(0.0, 8.0, ubr.arcLen);
          }
          const sqGuard = querySouthFootpath(x, z);
          if (sqGuard && sqGuard.dist < sqGuard.hw + 2.2) {
            w *= smoothstep(sqGuard.hw + 0.8, sqGuard.hw + 2.2, sqGuard.dist);
          }
          if (w > 0 && rawY > bedTarget) {
            rawY = rawY + (bedTarget - rawY) * w;
          }
        }
      }
    }
    // Smooth grade for northern limestone footpath ([44.4,-167.8] -> [103.0,-268.2])
    if (x >= 38.0 && x <= 110.0 && z >= -275.0 && z <= -164.0) {
      const pax = 44.4;
      const paz = -167.8;
      const pdx = 103.0 - pax;
      const pdz = -268.2 - paz;
      const pLen = Math.hypot(pdx, pdz);
      const pux = pdx / pLen;
      const puz = pdz / pLen;
      const s = Math.max(0, Math.min(pLen, (x - pax) * pux + (z - paz) * puz));
      const d = Math.hypot(x - (pax + pux * s), z - (paz + puz * s));
      const core = 2.35;
      const feather = 2.5;
      if (d < core + feather) {
        let w = 1.0 - smoothstep(core, core + feather, d);
        if (s < 3.0) w *= smoothstep(0.0, 3.0, s);
        if (s > 113.0) w *= 1.0 - smoothstep(113.0, pLen, s);
        const pathY = -6.85 + (-7.45 - -6.85) * (s / pLen);
        rawY = rawY + (pathY - rawY) * w;
      }
    }

    // Level park lawn pad (P_NE=[97.3,-264.8], P_NW=[70.2,-287.8], P_SW=[48.8,-261.2], P_SE=[79.3,-233.6])
    if (x >= 43.0 && x <= 103.0 && z >= -294.0 && z <= -228.0) {
      const pQuad = [
        [97.3, -264.8],
        [70.2, -287.8],
        [48.8, -261.2],
        [79.3, -233.6],
      ];
      let outDist = -Infinity;
      for (let i = 0; i < 4; i++) {
        const a = pQuad[i];
        const b = pQuad[(i + 1) % 4];
        const ex = b[0] - a[0];
        const ez = b[1] - a[1];
        const el = Math.hypot(ex, ez);
        let nx = -ez / el;
        let nz = ex / el;
        // Ensure inward normal toward centroid (73.9, -261.85)
        if ((73.9 - a[0]) * nx + (-261.85 - a[1]) * nz < 0) {
          nx = -nx;
          nz = -nz;
        }
        const outside = -((x - a[0]) * nx + (z - a[1]) * nz);
        if (outside > outDist) outDist = outside;
      }
      if (outDist < 4.5) {
        const wp = 1.0 - smoothstep(0.0, 4.5, Math.max(0, outDist));
        rawY = rawY + (-7.42 - rawY) * wp;
      }
    }
    // Cross-level & smooth longitudinal grading along Camino de San Vicente (eliminates hillside cross-slope)
    if (x >= 54.0 && x <= 272.0 && z >= -96.0 && z <= -48.0) {
      const sv = queryCaminoSanVicente(x, z);
      if (sv) {
        const core = sv.hw + 0.55;
        const feather = 4.2;
        if (sv.dist < core + feather) {
          let w = 1.0 - smoothstep(core, core + feather, sv.dist);
          if (sv.arcLen < 5.0) {
            w *= smoothstep(0.0, 5.0, sv.arcLen);
          }
          if (sv.arcLen > svTotalArc - 5.0) {
            w *= 1.0 - smoothstep(svTotalArc - 5.0, svTotalArc + 1.0, sv.arcLen);
          }
          // Protect Casa C-26 sunken front yard strictly north of wallRight
          if (x < 75.5 && z < -68.2) {
            w *= 1.0 - smoothstep(-68.2, -69.5, z);
          }
          const cy = svSmoothY[sv.segIdx] + sv.t * (svSmoothY[sv.segIdx + 1] - svSmoothY[sv.segIdx]);
          rawY = rawY + (cy - rawY) * w;
        }
      }
    }
    // Cross-level & smooth longitudinal grading along southern fork: wide West car dirt road
    if (x >= -448.0 && x <= -26.0 && z >= -58.0 && z <= 104.0) {
      const wq = queryWestDirtTrack(x, z);
      if (wq) {
        const core = wq.hw + 0.65;
        const feather = 4.2;
        if (wq.dist < core + feather) {
          let w = 1.0 - smoothstep(core, core + feather, wq.dist);
          if (wq.arcLen < 5.5) {
            w *= smoothstep(0.0, 5.5, wq.arcLen);
          }
          if (wq.arcLen > westDirtTotalArc - 5.0) {
            w *= 1.0 - smoothstep(westDirtTotalArc - 5.0, westDirtTotalArc, wq.arcLen);
          }
          // Strictly protect C-33 terrace/walnut pad, C-32 terrace/borda pad, and C-25 green lawn
          if (c33Dist < 2.2) {
            w *= smoothstep(1.0, 2.2, c33Dist);
          }
          if (c32Dist < 1.8) {
            w *= smoothstep(0.8, 1.8, c32Dist);
          }
          if (x >= -36.0 && z <= 90.0) {
            w *= smoothstep(88.5, 90.0, z);
          }
          const cy =
            westDirtSmoothY[wq.segIdx] +
            wq.t * (westDirtSmoothY[wq.segIdx + 1] - westDirtSmoothY[wq.segIdx]);
          rawY = rawY + (cy - rawY) * w;
        }
      }
    }
    // Cross-level & smooth longitudinal grading along southern fork: narrow South pedestrian footpath
    if (x >= -256.0 && x <= -26.0 && z >= 88.0 && z <= 504.0) {
      const sq = querySouthFootpath(x, z);
      if (sq) {
        const core = sq.hw + 0.60;
        const feather = 3.2;
        if (sq.dist < core + feather) {
          let w = 1.0 - smoothstep(core, core + feather, sq.dist);
          if (sq.arcLen < 5.5) {
            w *= smoothstep(0.0, 5.5, sq.arcLen);
          }
          if (sq.arcLen > southFootTotalArc - 5.0) {
            w *= 1.0 - smoothstep(southFootTotalArc - 5.0, southFootTotalArc, sq.arcLen);
          }
          if (c33Dist < 2.2) {
            w *= smoothstep(1.0, 2.2, c33Dist);
          }
          if (x >= -36.0 && z <= 90.0) {
            w *= smoothstep(88.5, 90.0, z);
          }
          const cy =
            southFootSmoothY[sq.segIdx] +
            sq.t * (southFootSmoothY[sq.segIdx + 1] - southFootSmoothY[sq.segIdx]);
          rawY = rawY + (cy - rawY) * w;
        }
      }
    }
    // Two-tier dead-flat parcel grading separated by the dividing stone wall [27.10,-133.50] -> [40.14,-130.01]:
    // - North (C-45 South lawn): flat at y = -0.72 m
    // - South (C-34 huerto): flat at y = +1.85 m
    // Roadside walls/gates and C-31's NW wall stay untouched (weights vanish along their centerlines).
    if (x >= 24.5 && x <= 44.0 && z >= -148.5 && z <= -107.0) {
      const wallSouthD = (x - 27.1) * -0.258538 + (z - -133.5) * 0.966006;
      const westBorder = [
        [26.2, -107.1],
        [26.2, -109.5],
        [25.1, -114.0],
        [24.9, -120.5],
        [27.0, -127.5],
        [27.1, -133.5],
        [26.4, -137.7],
        [25.7, -142.2],
        [24.55, -148.0],
      ];
      let xWest = westBorder[westBorder.length - 1][0];
      if (z >= westBorder[0][1]) {
        xWest = westBorder[0][0];
      } else if (z > westBorder[westBorder.length - 1][1]) {
        for (let k = 0; k < westBorder.length - 1; k++) {
          const z0 = westBorder[k][1];
          const z1 = westBorder[k + 1][1];
          if (z <= z0 && z >= z1) {
            const t = (z0 - z) / (z0 - z1);
            xWest = westBorder[k][0] + (westBorder[k + 1][0] - westBorder[k][0]) * t;
            break;
          }
        }
      }
      const dEastOfWest = x - xWest;

      const u45 = (x - 29.01) * 0.838275 + (z - -147.7) * 0.545248;
      const v45 = (x - 29.01) * -0.545248 + (z - -147.7) * 0.838275;
      const w45 =
        smoothstep(0.06, 0.24, dEastOfWest) *
        smoothstep(-0.25, 0.15, v45) *
        (1.0 - smoothstep(15.85, 16.22, u45)) *
        (1.0 - smoothstep(-0.18, 0.18, wallSouthD));
      if (w45 > 0) {
        rawY = rawY + (-0.72 - rawY) * w45;
      }

      const dNorthOfC31 = (x - 26.2) * -0.4326 + (z - -107.1) * -0.9016;
      const eastBorder34 = [
        [40.14, -130.01],
        [38.57, -120.87],
        [40.8, -117.0],
        [39.62, -113.54],
      ];
      let xEast34 = eastBorder34[eastBorder34.length - 1][0];
      if (z <= eastBorder34[0][1]) {
        xEast34 = eastBorder34[0][0];
      } else if (z < eastBorder34[eastBorder34.length - 1][1]) {
        for (let k = 0; k < eastBorder34.length - 1; k++) {
          const z0 = eastBorder34[k][1];
          const z1 = eastBorder34[k + 1][1];
          if (z >= z0 && z <= z1) {
            const t = (z - z0) / (z1 - z0);
            xEast34 = eastBorder34[k][0] + (eastBorder34[k + 1][0] - eastBorder34[k][0]) * t;
            break;
          }
        }
      }
      const dWestOfEast = xEast34 - x;
      const w34 =
        smoothstep(0.06, 0.24, dEastOfWest) *
        smoothstep(-0.18, 0.18, wallSouthD) *
        smoothstep(0.06, 0.24, dNorthOfC31) *
        smoothstep(-2.4, 0.1, dWestOfEast);
      if (w34 > 0) {
        rawY = rawY + (1.85 - rawY) * w34;
      }
    }
    return rawY;
  }

  // 1. Inner high-resolution mesh (1km x 1km)
  const innerGeo = new THREE.PlaneGeometry(
    innerGrid.width,
    innerGrid.depth,
    innerGrid.cols - 1,
    innerGrid.rows - 1
  );
  innerGeo.rotateX(-Math.PI / 2);
  // After rotateX(-PI/2): local x goes -W/2..+W/2, local z goes -D/2 (row 0 = North) .. +D/2 (last row = South)
  const iPos = innerGeo.attributes.position;
  for (let i = 0; i < iPos.count; i++) {
    const vx = iPos.getX(i);
    const vz = iPos.getZ(i);
    let vy = getElevation(vx, vz);
    // Depress the 4 covered 5m terrain vertices inside the opaque paved northern car ramp
    // so coarse triangles sloping down from C-45's South lawn ridge never poke through the ramp.
    if (vx >= 21.5 && vx <= 39.0 && vz >= -155.0 && vz <= -151.0) {
      vy -= 0.90;
    } else if (vx >= 14.0 && vx <= 62.0 && vz >= -151.0 && vz <= -59.0) {
      const p1c = projectRoad1C(vx, vz);
      // Only depress terrain vertices strictly underneath the opaque cobblestone road & its immediate wall footings
      // (extra 0.20m on the uphill West side behind wallStreetLeft where P23/cemetery grass sheets cover the ground)
      const margin = p1c.s >= 8.0 && p1c.s <= 48.0 ? 0.65 : 0.45;
      if (p1c.s >= 1.5 && p1c.d <= p1c.hw + margin) {
        vy -= 0.55;
      }
    }
    // Depress covered 5m terrain vertices strictly beneath Casa C-45's opaque South lawn pad,
    // the dividing stone wall, and C-34's opaque flat huerto so coarse hillside triangles never
    // poke through either flat terrace, the curved stepping-stone path, or the retaining wall face.
    if (vx >= 25.5 && vx <= 43.0 && vz >= -149.0 && vz <= -112.0) {
      const u45 = (vx - 29.01) * 0.838275 + (vz - -147.70) * 0.545248;
      const v45 = (vx - 29.01) * -0.545248 + (vz - -147.70) * 0.838275;
      if (
        (u45 >= -1.2 && u45 <= 16.5 && v45 >= 0.25 && v45 <= 9.5) ||
        (vx >= 26.5 && vx <= 39.0 && vz >= -135.5 && vz <= -127.0)
      ) {
        vy = Math.min(vy, -0.92);
      } else if (vx >= 26.5 && vx <= 39.0 && vz > -127.0 && vz <= -112.0) {
        vy = Math.min(vy, 1.55);
      }
    }
    // Gently depress 5m terrain vertices strictly beneath the opaque West asphalt access road, farm spur & NW dirt track
    // so coarse 5m hillside triangles never poke through the smooth graded road ribbons.
    if (vx >= -456.0 && vx <= -48.0 && vz >= -446.0 && vz <= 20.0) {
      let dep = 0;
      if (vx >= -320.0 && vx <= -48.0) {
        const pm = projectWestSpine(vx, vz, westMainSpine, 4.5);
        if (pm && pm.s >= 1.5 && pm.s <= westMainTotalS - 2.0 && pm.d < pm.hw + 0.15) {
          const dMax = pm.s <= 215.0 ? 0.34 : 0.18;
          dep = Math.max(dep, dMax * (1.0 - smoothstep(pm.hw - 0.8, pm.hw + 0.15, pm.d)));
        }
      }
      if (vx >= -368.0 && vx <= -220.0 && vz >= -162.0 && vz <= -102.0) {
        const ps = projectWestSpine(vx, vz, westSpurSpine, 4.0);
        if (ps && ps.s >= 0.0 && ps.s <= westSpurTotalS - 2.0 && ps.d < ps.hw + 0.15) {
          dep = Math.max(dep, 0.18 * (1.0 - smoothstep(ps.hw - 0.8, ps.hw + 0.15, ps.d)));
        }
      }
      if (vx >= -456.0 && vx <= -308.0 && vz >= -418.0 && vz <= -244.0) {
        const pn = projectWestSpine(vx, vz, westNwDirtSpine, 5.2);
        if (pn && pn.s >= 0.0 && pn.s <= westNwDirtTotalS - 2.0 && pn.d < pn.hw + 0.85) {
          dep = Math.max(dep, 0.36 * (1.0 - smoothstep(pn.hw - 0.5, pn.hw + 0.85, pn.d)));
        }
      }
      vy -= dep;
    }
    // Depress the 6 covered 5m terrain vertices inside/framing C-02's flattened courtyard pocket
    // (all 100% under opaque stone paving, buildings, ramp or entrance meadow) so coarse 5m triangles
    // never poke through the flat 10.35 m courtyard floor.
    if (
      (vx >= -13.0 && vx <= -2.0 && vz >= -8.0 && vz <= -7.0) ||
      (vx >= -13.0 && vx <= -7.0 && vz >= -3.0 && vz <= -2.0) ||
      (vx >= -3.0 && vx <= -2.0 && vz >= -13.0 && vz <= -12.0)
    ) {
      vy = Math.min(vy, 9.80);
    }
    // Smooth noisy 5m LIDAR riverbed bumps strictly downstream of x >= 95 and at the upstream north-border join
    if ((vx >= 95.0 && vz <= 165.0) || (vx <= -285.0 && vz <= -470.0)) {
      const ch = queryRioAraChannel(vx, vz);
      if (ch) {
        if (ch.dist < ch.hw * 0.90 && vy > ch.waterY - 0.45 && vy < ch.waterY + 2.8) {
          const w = 1.0 - smoothstep(ch.hw * 0.55, ch.hw * 0.90, ch.dist);
          vy = vy + (Math.min(vy, ch.waterY - 0.45) - vy) * w;
        }
        // Clear overhanging riverbank-tree LIDAR spikes inside the NE bend water core while keeping the sheer cliff intact
        if (
          vx >= 250.0 &&
          vx <= 355.0 &&
          vz >= -410.0 &&
          vz <= -310.0 &&
          ch.dist < ch.hw * 0.55 &&
          vy > ch.waterY - 0.45 &&
          vy < ch.waterY + 6.5
        ) {
          const w = 1.0 - smoothstep(ch.hw * 0.30, ch.hw * 0.55, ch.dist);
          vy = vy + (Math.min(vy, ch.waterY - 0.45) - vy) * w;
        }
      }
    }
    // Depress covered 5m terrain vertices underneath northern stone footpath, park lawn & expanded P11_NETanField
    if (vx >= 16.0 && vx <= 108.0 && vz >= -292.0 && vz <= -164.0) {
      let depressed = false;
      if (vx >= 40.0) {
        const pax = 44.4;
        const paz = -167.8;
        const pdx = 103.0 - pax;
        const pdz = -268.2 - paz;
        const pLen = Math.hypot(pdx, pdz);
        const pux = pdx / pLen;
        const puz = pdz / pLen;
        const s = Math.max(0, Math.min(pLen, (vx - pax) * pux + (vz - paz) * puz));
        const d = Math.hypot(vx - (pax + pux * s), vz - (paz + puz * s));
        if (s >= 2.0 && s <= 115.0 && d <= 1.95) {
          vy -= 0.24;
          depressed = true;
        }
      }
      if (!depressed && vx >= 40.0 && vz <= -166.0) {
        const pQuad = [
          [97.3, -264.8],
          [70.2, -287.8],
          [48.8, -261.2],
          [79.3, -233.6],
        ];
        let outDist = -Infinity;
        for (let k = 0; k < 4; k++) {
          const a = pQuad[k];
          const b = pQuad[(k + 1) % 4];
          const ex = b[0] - a[0];
          const ez = b[1] - a[1];
          const el = Math.hypot(ex, ez);
          let nx = -ez / el;
          let nz = ex / el;
          if ((73.9 - a[0]) * nx + (-261.85 - a[1]) * nz < 0) {
            nx = -nx;
            nz = -nz;
          }
          const outside = -((vx - a[0]) * nx + (vz - a[1]) * nz);
          if (outside > outDist) outDist = outside;
        }
        if (outDist <= -0.5) {
          vy -= 0.18;
          depressed = true;
        }
      }
      if (!depressed && vx <= 81.0 && vz >= -265.0) {
        const p11Quad = [
          [16.0, -239.0],
          [46.0, -264.0],
          [80.23, -232.96],
          [41.35, -163.95],
        ];
        let p11Out = -Infinity;
        for (let k = 0; k < 4; k++) {
          const a = p11Quad[k];
          const b = p11Quad[(k + 1) % 4];
          const ex = b[0] - a[0];
          const ez = b[1] - a[1];
          const el = Math.hypot(ex, ez);
          let nx = -ez / el;
          let nz = ex / el;
          if ((46.0 - a[0]) * nx + (-225.0 - a[1]) * nz < 0) {
            nx = -nx;
            nz = -nz;
          }
          const outside = -((vx - a[0]) * nx + (vz - a[1]) * nz);
          if (outside > p11Out) p11Out = outside;
        }
        if (p11Out <= -0.5) {
          vy -= 0.24;
        }
      }
    }
    // Depress 5m terrain vertices beneath the opaque East asphalt road & clamp uphill hillside spikes
    if (vx >= -222.0 && vx <= 500.0 && vz >= -448.0 && vz <= 202.0) {
      const er = queryEastRoad(vx, vz);
      if (er && er.arcLen > 126.0) {
        const inParkMargin = vx >= 44.0 && vx <= 106.0 && vz >= -293.0 && vz <= -256.0;
        if (inParkMargin) {
          if (er.dist <= er.hw + 0.35) {
            vy -= 0.24;
          }
        } else {
          const cy =
            eastRoadSmoothY[er.segIdx] +
            er.t * (eastRoadSmoothY[er.segIdx + 1] - eastRoadSmoothY[er.segIdx]);
          if (er.dist <= er.hw + 0.15) {
            vy -= 0.65;
          } else if (er.dist <= er.hw + 1.55) {
            if (vy > cy) vy = Math.min(vy, cy - 0.18);
          } else if (er.dist <= er.hw + 5.4 && vy > cy) {
            const t = (er.dist - (er.hw + 1.55)) / (5.4 - 1.55);
            vy = Math.min(vy, cy - 0.18 + 0.40 * t);
          }
        }
      } else if (er && er.arcLen > 4.0) {
        const cy =
          eastRoadSmoothY[er.segIdx] +
          er.t * (eastRoadSmoothY[er.segIdx + 1] - eastRoadSmoothY[er.segIdx]);
        if (er.dist <= er.hw + 0.25) {
          vy -= 0.30;
        } else if (er.dist <= er.hw + 5.2 && vy > cy) {
          const t = (er.dist - (er.hw + 0.25)) / (5.2 - 0.25);
          vy = Math.min(vy, cy - 0.10 + 0.36 * t);
        }
      }
    }
    // Depress covered 5m terrain vertices beneath Camino de San Vicente & clamp adjacent uphill bank
    // so coarse 5m hillside triangles never poke through the leveled stone lane.
    if (vx >= 58.0 && vx <= 268.0 && vz >= -94.0 && vz <= -50.0 && !(vx < 75.5 && vz < -68.2)) {
      const sv = queryCaminoSanVicente(vx, vz);
      if (sv && sv.arcLen >= 3.0 && sv.arcLen <= svTotalArc - 2.0) {
        const cy = svSmoothY[sv.segIdx] + sv.t * (svSmoothY[sv.segIdx + 1] - svSmoothY[sv.segIdx]);
        if (sv.dist <= sv.hw + 0.30) {
          vy -= 0.45;
        } else if (sv.dist <= sv.hw + 4.8 && vy > cy) {
          const t = (sv.dist - (sv.hw + 0.30)) / (4.8 - 0.30);
          vy = Math.min(vy, cy - 0.08 + 0.45 * t);
        }
      }
    }
    // Depress covered 5m terrain vertices beneath southern fork paths (West car road & South footpath)
    // and clamp adjacent uphill banks so coarse 5m hillside triangles never poke through either dirt ribbon.
    if (vx >= -448.0 && vx <= -26.0 && vz >= -58.0 && vz <= 504.0) {
      const c33DxV = vx + 62.27;
      const c33DzV = vz - 110.705;
      const c33DfV = c33DxV * 0.8832 + c33DzV * 0.4690;
      const c33DrV = c33DxV * 0.4690 - c33DzV * 0.8832;
      const c33DistV = Math.hypot(
        Math.max(0, -16.0 - c33DfV, c33DfV - 10.5),
        Math.max(0, -11.0 - c33DrV, c33DrV - 11.5)
      );
      const c32DxV = vx + 108.33;
      const c32DzV = vz - 50.17;
      const c32UV = c32DxV * -0.9255 + c32DzV * -0.3787;
      const c32VV = c32DxV * -0.3787 + c32DzV * 0.9255;
      const c32DistV = Math.hypot(
        Math.max(0, -14.8 - c32UV, c32UV - 10.5),
        Math.max(0, 6.2 - c32VV, c32VV - 15.6)
      );
      const inProtectedPad = c33DistV <= 1.2 || c32DistV <= 1.0 || (vx >= -36.0 && vz <= 89.2);
      if (!inProtectedPad) {
        if (vz <= 104.0) {
          const wq = queryWestDirtTrack(vx, vz);
          if (wq && wq.arcLen >= 3.0 && wq.arcLen <= westDirtTotalArc - 2.0) {
            const cy =
              westDirtSmoothY[wq.segIdx] +
              wq.t * (westDirtSmoothY[wq.segIdx + 1] - westDirtSmoothY[wq.segIdx]);
            if (wq.dist <= wq.hw + 0.35) {
              vy -= 0.28;
            } else if (wq.dist <= wq.hw + 4.8 && vy > cy) {
              const t = (wq.dist - (wq.hw + 0.35)) / (4.8 - 0.35);
              vy = Math.min(vy, cy - 0.14 + 0.44 * t);
            }
          }
        }
        if (vx >= -256.0 && vz >= 88.0) {
          const sq = querySouthFootpath(vx, vz);
          if (sq && sq.arcLen >= 3.5 && sq.arcLen <= southFootTotalArc - 2.0) {
            const cy =
              southFootSmoothY[sq.segIdx] +
              sq.t * (southFootSmoothY[sq.segIdx + 1] - southFootSmoothY[sq.segIdx]);
            if (sq.dist <= sq.hw + 0.55) {
              vy -= 0.24;
            } else if (sq.dist <= sq.hw + 4.2 && vy > cy) {
              const t = (sq.dist - (sq.hw + 0.55)) / (4.2 - 0.55);
              vy = Math.min(vy, cy - 0.12 + 0.42 * t);
            }
          }
        }
      }
    }
    // Keep 5m terrain triangles below the rocky barranco bed & open through the road culvert arch
    if (vx >= -28.0 && vx <= 406.0 && vz >= -80.0 && vz <= 110.5) {
      const br = queryBarranco(vx, vz);
      if (br && br.arcLen < br.totalLen - 4.0) {
        const bedTarget =
          barrancoBedY[br.segIdx] +
          br.t * (barrancoBedY[br.segIdx + 1] - barrancoBedY[br.segIdx]);
        const inCulvertZone = vx >= 290.0 && vx <= 312.0 && vz >= -64.0 && vz <= -57.0;
        const nearRoadOverpass = vx >= 296.0 && vx <= 306.0 && vz >= -68.0 && vz <= -53.0;
        const erCheck = nearRoadOverpass ? queryEastRoad(vx, vz) : null;
        if (inCulvertZone && br.dist <= 2.8) {
          vy = Math.min(vy, bedTarget - 0.52);
        } else if (!erCheck || erCheck.dist > 2.6) {
          const gorgeT = 1.0 - smoothstep(112.0, 126.0, vx);
          const coreR = br.bedHw * 0.95 + (br.bedHw + 2.7 - br.bedHw * 0.95) * gorgeT;
          const edgeR = br.bedHw + 1.25 + (4.2 - 1.25) * gorgeT;
          const extraDep = 0.14 + 0.12 * gorgeT;
          if (br.dist <= coreR) {
            vy = Math.min(vy, bedTarget - extraDep);
          } else if (br.dist <= edgeR) {
            const wb = 1.0 - smoothstep(coreR, edgeR, br.dist);
            vy = Math.min(vy, Math.max(bedTarget - extraDep, vy - (0.16 + 0.10 * gorgeT) * wb));
          }
        }
      }
    }
    // Keep 5m terrain triangles below the upstream South rocky barranco bed & bevel adjacent steep canyon spikes
    if (vx >= -196.0 && vx <= -8.0 && vz >= 112.5 && vz <= 496.0) {
      const allowWaterfallShelfRow = vz >= 114.2 || Math.abs(vx + 17.1) < 5.5;
      if (allowWaterfallShelfRow) {
        const ubr = queryUpperBarranco(vx, vz);
        if (ubr && ubr.arcLen > 3.0) {
          const bedTarget =
            upperBarrancoBedY[ubr.segIdx] +
            ubr.t * (upperBarrancoBedY[ubr.segIdx + 1] - upperBarrancoBedY[ubr.segIdx]);
          const sqV = querySouthFootpath(vx, vz);
          const fpClear = !sqV || sqV.dist > sqV.hw + 1.35;
          if (fpClear) {
            const coreR = ubr.bedHw + 3.45;
            const clampR = ubr.bedHw + 5.8;
            const extraDep = 0.28;
            if (ubr.dist <= coreR) {
              vy = Math.min(vy, bedTarget - extraDep);
            } else if (ubr.dist <= clampR && vy > bedTarget) {
              const t = (ubr.dist - coreR) / (clampR - coreR);
              const clampMax = bedTarget - 0.14 + 0.95 * t;
              const fpGuard =
                sqV && sqV.dist < sqV.hw + 3.2
                  ? smoothstep(sqV.hw + 1.35, sqV.hw + 3.2, sqV.dist)
                  : 1.0;
              vy = vy + (Math.min(vy, clampMax) - vy) * fpGuard;
            }
          }
        }
      }
    }
    // Crisp plunge-pool amphitheater pocket strictly at cliff base (leaving z >= 111.5 high & untouched)
    if (vx >= -20.5 && vx <= -12.0 && vz >= 105.0 && vz <= 109.5) {
      vy = Math.min(vy, 8.20);
    }
    iPos.setY(i, vy);
  }
  innerGeo.computeVertexNormals();

  const innerMat = new THREE.MeshStandardMaterial({
    map: innerTex,
    bumpMap: materials.groundDetailBump,
    bumpScale: 0.08,
    roughness: 0.96,
    metalness: 0.0,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  innerMesh.receiveShadow = true;
  innerMesh.name = 'terrain_inner';
  scene.add(innerMesh);

  // 2. Outer Pyrenees panorama mesh (12km x 12km)
  const outerGeo = new THREE.PlaneGeometry(
    outerGrid.width,
    outerGrid.depth,
    outerGrid.cols - 1,
    outerGrid.rows - 1
  );
  outerGeo.rotateX(-Math.PI / 2);
  const oPos = outerGeo.attributes.position;
  for (let i = 0; i < oPos.count; i++) {
    const vx = oPos.getX(i);
    const vz = oPos.getZ(i);
    let y = outerGrid.sample(vx, vz);
    const d = Math.max(Math.abs(vx), Math.abs(vz));
    if (d < 460) {
      // Deeply recess outerGeo strictly inside innerMesh so coarse 50m triangles never poke through
      y = Math.min(y, innerGrid.sample(vx, vz)) - 18.0;
    } else if (d < 500) {
      y = Math.min(y, getElevation(vx, vz)) - 3.5;
    } else {
      if (d < 520) {
        y -= (1.0 - smoothstep(500, 520, d)) * 0.8;
      }
      // Gently carve coarse 50m outerGeo triangles along the 15km outer Río Ara so the flat river is never buried
      const ch = queryRioAraChannel(vx, vz);
      if (ch && ch.dist < ch.hw + 68.0) {
        const target = ch.waterY - 1.8;
        if (y > target) {
          const w = 1.0 - smoothstep(ch.hw + 38.0, ch.hw + 68.0, ch.dist);
          y = y + (target - y) * w;
        }
      }
    }
    oPos.setY(i, y);
  }
  outerGeo.computeVertexNormals();

  const outerMat = new THREE.MeshStandardMaterial({
    map: outerTex,
    roughness: 0.98,
    metalness: 0.0,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.receiveShadow = false;
  outerMesh.name = 'terrain_outer';
  scene.add(outerMesh);

  return {
    originY: innerJson.originY,
    innerBounds: innerJson.bboxLocal,
    outerBounds: outerJson.bboxLocal,
    getElevation,
    getBarrancoBedY,
    getUpperBarrancoBedY,
    innerMesh,
    outerMesh,
  };
}
