import * as THREE from 'three';
import { registerCollisionPoly } from './houses/helpers.js';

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

function makeWalkQuad(ring, heightAt, alwaysSnap = false) {
  return {
    ring,
    heightAt,
    alwaysSnap,
    minX: Math.min(...ring.map((p) => p[0])),
    maxX: Math.max(...ring.map((p) => p[0])),
    minZ: Math.min(...ring.map((p) => p[1])),
    maxZ: Math.max(...ring.map((p) => p[1])),
  };
}

function mergeNonIndexedGeometries(geos) {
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

function createConcreteTexture(seed, baseHex, stains, opts = {}) {
  const rng = mulberry32(seed);
  const sz = 256;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);

  // Subtle formwork bands and mottling
  for (let i = 0; i < (opts.patches ?? 120); i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rx = 10 + rng() * 32;
    const ry = rx * (0.5 + rng() * 1.1);
    const col = stains[Math.floor(rng() * stains.length)];
    for (const ox of [-sz, 0, sz]) {
      for (const oy of [-sz, 0, sz]) {
        ctx.save();
        ctx.translate(px + ox, py + oy);
        ctx.scale(1, ry / rx);
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // Optional vertical rain/moss streaks
  if (opts.streaks) {
    for (let i = 0; i < opts.streaks; i++) {
      const sx = rng() * sz;
      const sw = 2 + rng() * 7;
      const grad = ctx.createLinearGradient(0, 0, 0, sz);
      grad.addColorStop(0.0, 'rgba(62, 68, 52, 0.28)');
      grad.addColorStop(0.5, 'rgba(72, 74, 62, 0.14)');
      grad.addColorStop(1.0, 'rgba(54, 64, 42, 0.24)');
      ctx.fillStyle = grad;
      ctx.fillRect(sx, 0, sw, sz);
    }
  }

  // Fine mineral grain & bump
  for (let i = 0; i < 2200; i++) {
    const gx = rng() * sz;
    const gy = rng() * sz;
    const v = rng() > 0.5 ? 255 : 30;
    ctx.fillStyle = `rgba(${v},${v},${v},${0.06 + rng() * 0.08})`;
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
    bumpScale: opts.bumpScale ?? 0.06,
    roughness: opts.roughness ?? 0.90,
    metalness: opts.metalness ?? 0.02,
    side: THREE.DoubleSide,
  });
}

function createRioAraWaterMaterials() {
  const rng = mulberry32(918273);
  const sz = 512;
  const c = makeCanvas(sz, sz);
  const b = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const bctx = b.getContext('2d');

  // Pyrenean turquoise-emerald base
  ctx.fillStyle = '#338480';
  ctx.fillRect(0, 0, sz, sz);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, sz, sz);

  // Subtle submerged cobble/deep-pool mottling (wrapped seamlessly along V=Y flow axis)
  const pools = ['rgba(36, 98, 96, 0.34)', 'rgba(66, 152, 142, 0.28)', 'rgba(28, 82, 82, 0.30)', 'rgba(84, 154, 138, 0.22)'];
  for (let i = 0; i < 160; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rx = 14 + rng() * 34;
    const ry = rx * (1.2 + rng() * 1.4);
    const col = pools[Math.floor(rng() * pools.length)];
    for (const ox of [-sz, 0, sz]) {
      for (const oy of [-sz, 0, sz]) {
        ctx.save();
        ctx.translate(px + ox, py + oy);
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
  }

  // Longitudinal alpine current streaks flowing along Y (V)
  for (let i = 0; i < 360; i++) {
    const sx = rng() * sz;
    const sy = rng() * sz;
    const len = 36 + rng() * 96;
    const w = 1.4 + rng() * 3.8;
    const foam = rng() > 0.72;
    ctx.fillStyle = foam ? 'rgba(225, 245, 244, 0.32)' : 'rgba(92, 174, 166, 0.24)';
    bctx.fillStyle = foam ? 'rgba(205, 205, 205, 0.36)' : 'rgba(150, 150, 150, 0.28)';
    for (const oy of [-sz, 0, sz]) {
      ctx.beginPath();
      ctx.ellipse(sx, sy + oy, w * 0.5, len * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      bctx.beginPath();
      bctx.ellipse(sx, sy + oy, w * 0.6, len * 0.5, 0, 0, Math.PI * 2);
      bctx.fill();
    }
  }

  // Small crisp white boulder riffles (espuma)
  for (let i = 0; i < 140; i++) {
    const rx = rng() * sz;
    const ry = rng() * sz;
    const w = 2 + rng() * 8;
    const h = 6 + rng() * 18;
    ctx.fillStyle = 'rgba(242, 252, 252, 0.44)';
    for (const oy of [-sz, 0, sz]) {
      ctx.beginPath();
      ctx.ellipse(rx, ry + oy, w * 0.5, h * 0.5, (rng() - 0.5) * 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const waterTex = new THREE.CanvasTexture(c);
  waterTex.colorSpace = THREE.SRGBColorSpace;
  waterTex.wrapS = THREE.RepeatWrapping;
  waterTex.wrapT = THREE.RepeatWrapping;
  waterTex.anisotropy = 8;

  const waterBump = new THREE.CanvasTexture(b);
  waterBump.wrapS = THREE.RepeatWrapping;
  waterBump.wrapT = THREE.RepeatWrapping;

  const mat = new THREE.MeshStandardMaterial({
    map: waterTex,
    bumpMap: waterBump,
    bumpScale: 0.08,
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });

  return { mat, waterTex, waterBump };
}

function makeLiguerreSignTex() {
  const c = makeCanvas(512, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2f3f0';
  ctx.fillRect(0, 0, 512, 160);

  // Subtle metallic weathering border
  ctx.strokeStyle = '#25292c';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 496, 144);

  // Left chevron arrow band
  ctx.fillStyle = '#1b1f22';
  ctx.beginPath();
  ctx.moveTo(22, 80);
  ctx.lineTo(66, 26);
  ctx.lineTo(84, 26);
  ctx.lineTo(44, 80);
  ctx.lineTo(84, 134);
  ctx.lineTo(66, 134);
  ctx.closePath();
  ctx.fill();

  // "1" on left + separator
  ctx.fillStyle = '#1b1f22';
  ctx.font = 'bold 58px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('1', 112, 82);

  // Village name
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('LIGÜERRE', 158, 60);
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText('DE ARA', 194, 112);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeTrailSlatTex(text) {
  const c = makeCanvas(512, 96);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5f4331';
  ctx.fillRect(0, 0, 512, 96);
  ctx.fillStyle = '#4e3525';
  ctx.fillRect(0, 74, 512, 22);
  ctx.fillStyle = '#f4f0e8';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 22, 46);
  // Small white arrow on right end
  ctx.beginPath();
  ctx.moveTo(462, 28);
  ctx.lineTo(494, 48);
  ctx.lineTo(462, 68);
  ctx.lineTo(470, 52);
  ctx.lineTo(440, 52);
  ctx.lineTo(440, 44);
  ctx.lineTo(470, 44);
  ctx.closePath();
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeStopSignTex() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const drawOct = (r, fill) => {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + (i * Math.PI) / 4;
      const x = 128 + Math.cos(a) * r;
      const y = 128 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };
  drawOct(124, '#f2f2ef');
  drawOct(112, '#bf2626');
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 66px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('STOP', 128, 132);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeSpeed50Tex() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  ctx.beginPath();
  ctx.arc(128, 128, 120, 0, Math.PI * 2);
  ctx.fillStyle = '#c22424';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(128, 128, 92, 0, Math.PI * 2);
  ctx.fillStyle = '#f6f6f2';
  ctx.fill();
  ctx.fillStyle = '#181a1d';
  ctx.font = 'bold 104px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('50', 128, 134);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function sampleCatmullRom(waypoints, spacing = 3.0) {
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

function pushQuad(pos, uvs, p0, p1, p2, p3, uv0, uv1, uv2, uv3) {
  pos.push(...p0, ...p1, ...p2, ...p0, ...p2, ...p3);
  uvs.push(...uv0, ...uv1, ...uv2, ...uv0, ...uv2, ...uv3);
}

/**
 * Adds a solid 3D trapezoidal/sloped strip along bridge coordinates s ∈ [s0, s1], w ∈ [wL, wR].
 */
function makeBridgeSlabGeo(toW, s0, s1, wL0, wR0, wL1, wR1, topY0, topY1, botY0, botY1, uvScaleU = 5.0, uvScaleV = 6.0) {
  const pos = [];
  const uvs = [];
  const aL = toW(s0, wL0);
  const aR = toW(s0, wR0);
  const bL = toW(s1, wL1);
  const bR = toW(s1, wR1);
  const len = Math.max(0.1, Math.abs(s1 - s0));
  const vLen = len / uvScaleV;

  // Top face (normal +Y)
  pushQuad(
    pos, uvs,
    [aL[0], topY0, aL[1]],
    [bL[0], topY1, bL[1]],
    [bR[0], topY1, bR[1]],
    [aR[0], topY0, aR[1]],
    [0, 0], [0, vLen], [1, vLen], [1, 0]
  );
  // Bottom face
  pushQuad(
    pos, uvs,
    [aR[0], botY0, aR[1]],
    [bR[0], botY1, bR[1]],
    [bL[0], botY1, bL[1]],
    [aL[0], botY0, aL[1]],
    [0, 0], [0, vLen], [1, vLen], [1, 0]
  );
  // Left face
  pushQuad(
    pos, uvs,
    [aL[0], botY0, aL[1]],
    [bL[0], botY1, bL[1]],
    [bL[0], topY1, bL[1]],
    [aL[0], topY0, aL[1]],
    [0, 0], [len / uvScaleU, 0], [len / uvScaleU, Math.abs(topY1 - botY1) / uvScaleU], [0, Math.abs(topY0 - botY0) / uvScaleU]
  );
  // Right face
  pushQuad(
    pos, uvs,
    [bR[0], botY1, bR[1]],
    [aR[0], botY0, aR[1]],
    [aR[0], topY0, aR[1]],
    [bR[0], topY1, bR[1]],
    [0, 0], [len / uvScaleU, 0], [len / uvScaleU, Math.abs(topY0 - botY0) / uvScaleU], [0, Math.abs(topY1 - botY1) / uvScaleU]
  );
  // Start cap (s0)
  pushQuad(
    pos, uvs,
    [aR[0], botY0, aR[1]],
    [aL[0], botY0, aL[1]],
    [aL[0], topY0, aL[1]],
    [aR[0], topY0, aR[1]],
    [0, 0], [1, 0], [1, 1], [0, 1]
  );
  // End cap (s1)
  pushQuad(
    pos, uvs,
    [bL[0], botY1, bL[1]],
    [bR[0], botY1, bR[1]],
    [bR[0], topY1, bR[1]],
    [bL[0], topY1, bL[1]],
    [0, 0], [1, 0], [1, 1], [0, 1]
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the flowing Río Ara alpine water ribbon, the walkable multi-span
 * Puente de Ligüerre de Ara concrete bridge (faithful to reference Photo 4),
 * authentic road signs (Photos 4 & 5), riparian deciduous trees on the river
 * side, and dense green shrubs/bushes along the right verge of the beginning
 * of the East riverbank road.
 */
export function buildRioAraBridgeAndRiverbank(scene, getElevation, materials, collisionPolys, walkSurfaces) {
  const group = new THREE.Group();
  group.name = 'rio_ara_bridge_and_riverbank';
  scene.add(group);

  // =========================================================================
  // 1. FLOWING RÍO ARA ALPINE WATER SURFACE
  // =========================================================================
  const { mat: waterMat, waterTex, waterBump } = createRioAraWaterMaterials();
  // [x, z, waterY, halfWidth] traced along the real Río Ara thalweg from WNW to ESE
  const riverWaypoints = [
    [-350, -498, -3.05, 18],
    [-310, -490, -3.85, 20],
    [-270, -482, -4.65, 22],
    [-235, -476, -5.30, 23],
    [-205, -474, -5.65, 24],
    [-175, -464, -5.98, 25],
    [-145, -456, -6.28, 26],
    [-110, -444, -6.68, 26],
    [-70,  -426, -7.20, 25],
    [-35,  -418, -7.65, 24],
    [5,    -414, -8.18, 23],
    [45,   -408, -8.62, 22],
    [90,   -404, -8.98, 22],
  ];
  const rSamples = sampleCatmullRom(riverWaypoints, 6.0);
  const wPos = [];
  const wUvs = [];
  const wIdx = [];
  for (let j = 0; j < rSamples.length; j++) {
    const prev = rSamples[Math.max(0, j - 1)].vals;
    const nxt = rSamples[Math.min(rSamples.length - 1, j + 1)].vals;
    const tx = nxt[0] - prev[0];
    const tz = nxt[1] - prev[1];
    const tl = Math.hypot(tx, tz) || 1;
    const lx = tz / tl;
    const lz = -tx / tl;
    const [cx, cz, wy, hw] = rSamples[j].vals;
    const vCoord = rSamples[j].arcLen / 24.0;
    const lX = cx + lx * hw;
    const lZ = cz + lz * hw;
    const rX = cx - lx * hw;
    const rZ = cz - lz * hw;
    wPos.push(lX, wy, lZ, rX, wy, rZ);
    wUvs.push(0, vCoord, 1, vCoord);
  }
  for (let j = 0; j < rSamples.length - 1; j++) {
    const i0 = j * 2;
    wIdx.push(i0, i0 + 2, i0 + 3, i0, i0 + 3, i0 + 1);
  }
  const waterGeo = new THREE.BufferGeometry();
  waterGeo.setAttribute('position', new THREE.Float32BufferAttribute(wPos, 3));
  waterGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wUvs, 2));
  waterGeo.setIndex(wIdx);
  waterGeo.computeVertexNormals();
  const waterMesh = new THREE.Mesh(waterGeo, waterMat);
  waterMesh.name = 'rio_ara_water';
  waterMesh.receiveShadow = true;
  group.add(waterMesh);

  // =========================================================================
  // 2. PUENTE DE LIGÜERRE DE ARA (local frame along real bridge axis)
  // =========================================================================
  const pS = [-212.1, -451.5];
  const ux = 0.3185;
  const uz = -0.9479;
  const rx = 0.9479;
  const rz = 0.3185;
  const toW = (s, w) => [pS[0] + ux * s + rx * w, pS[1] + uz * s + rz * w];
  const bridgeYaw = Math.atan2(ux, uz);
  const faceSouthYaw = Math.atan2(-ux, -uz);

  const concretePaleMat = createConcreteTexture(55101, '#d8d5cc', ['rgba(182,179,170,0.28)', 'rgba(138,136,128,0.20)', 'rgba(232,229,220,0.24)'], { streaks: 18, roughness: 0.88 });
  const concreteAgedMat = createConcreteTexture(55102, '#9c9990', ['rgba(86,86,78,0.34)', 'rgba(132,128,118,0.26)', 'rgba(72,78,58,0.22)'], { streaks: 28, roughness: 0.94 });
  const mossyBlockMat = createConcreteTexture(55103, '#7f7d73', ['rgba(68,78,48,0.38)', 'rgba(54,58,48,0.34)', 'rgba(116,112,102,0.26)'], { streaks: 16, roughness: 0.96, bumpScale: 0.14 });
  const wetBandMat = createConcreteTexture(55104, '#565951', ['rgba(38,48,38,0.42)', 'rgba(70,72,62,0.30)'], { streaks: 20, roughness: 0.72 });
  const railMetalMat = createConcreteTexture(55105, '#7c7870', ['rgba(64,56,48,0.38)', 'rgba(146,142,134,0.28)'], { roughness: 0.62, metalness: 0.55 });
  const postMetalMat = new THREE.MeshStandardMaterial({ color: 0xa2a6a9, roughness: 0.45, metalness: 0.68 });
  const signBackMat = new THREE.MeshStandardMaterial({ color: 0x8f9295, roughness: 0.65, metalness: 0.42 });
  const woodPostMat = new THREE.MeshStandardMaterial({ color: 0x563d2c, roughness: 0.92, metalness: 0.04 });

  const sStart = -11.5;
  const sBridgeS = -2.0;
  const sBridgeN = 64.5;
  const sEnd = 77.0;
  const yStart = getElevation(...toW(sStart, 0)) + 0.155;
  const ySouth = -1.55;
  const yNorth = -2.85;
  const yEnd = getElevation(...toW(sEnd, 0)) + 0.12;

  const deckY = (s) => {
    if (s <= sBridgeS) {
      return yStart + ((s - sStart) / (sBridgeS - sStart)) * (ySouth - yStart);
    }
    if (s <= sBridgeN) {
      return ySouth + ((s - sBridgeS) / (sBridgeN - sBridgeS)) * (yNorth - ySouth);
    }
    return yNorth + ((s - sBridgeN) / (sEnd - sBridgeN)) * (yEnd - yNorth);
  };

  const addBridgeMesh = (geo, mat, cast = true) => {
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = cast;
    m.receiveShadow = true;
    group.add(m);
    return m;
  };

  const asphaltMat = materials.villageAsphaltRoad;

  // 2A. South Approach Ramp (s = -11.5 -> -2.0, widens slightly to blend into Y-junction)
  addBridgeMesh(makeBridgeSlabGeo(toW, sStart, sBridgeS, -3.0, 3.9, -2.05, 2.05, yStart, ySouth, yStart - 0.35, ySouth - 0.45, 5.0, 6.0), asphaltMat, false);
  // Deep concrete retaining wing-skirt under South approach
  addBridgeMesh(makeBridgeSlabGeo(toW, sStart + 1.5, sBridgeS, -3.05, 3.95, -2.55, 2.55, yStart - 0.14, ySouth - 0.15, -8.5, -8.5, 4.0, 4.0), concreteAgedMat, true);
  // Curbs on South approach
  addBridgeMesh(makeBridgeSlabGeo(toW, -10.5, sBridgeS, -3.05, -2.65, -2.42, -2.00, yStart + 0.08, ySouth + 0.17, yStart - 0.35, ySouth - 0.25, 3.0, 3.0), concreteAgedMat, true);
  addBridgeMesh(makeBridgeSlabGeo(toW, -10.5, sBridgeS, 2.75, 3.20, 2.00, 2.42, yStart + 0.08, ySouth + 0.17, yStart - 0.35, ySouth - 0.25, 3.0, 3.0), concreteAgedMat, true);

  // 2B. Main Bridge Deck (s = -2.0 -> 64.5, 66.5 m, 5 bays x 13.3 m)
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeS, sBridgeN, -2.00, 2.00, -2.00, 2.00, ySouth, yNorth, ySouth - 0.28, yNorth - 0.28, 4.0, 6.0), asphaltMat, true);
  // Underside soffit slab
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeS, sBridgeN, -2.18, 2.18, -2.18, 2.18, ySouth - 0.26, yNorth - 0.26, ySouth - 0.62, yNorth - 0.62, 5.0, 5.0), concretePaleMat, true);
  // Raised concrete sidewalks/curbs
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeS, sBridgeN, -2.42, -2.00, -2.42, -2.00, ySouth + 0.17, yNorth + 0.17, ySouth - 0.26, yNorth - 0.26, 4.0, 4.0), concretePaleMat, true);
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeS, sBridgeN, 2.00, 2.42, 2.00, 2.42, ySouth + 0.17, yNorth + 0.17, ySouth - 0.26, yNorth - 0.26, 4.0, 4.0), concretePaleMat, true);
  // Bright pale weathered concrete outer edge girders (signature look from Photo 4)
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeS, sBridgeN, -2.48, -2.18, -2.48, -2.18, ySouth + 0.17, yNorth + 0.17, ySouth - 0.72, yNorth - 0.72, 5.0, 4.0), concretePaleMat, true);
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeS, sBridgeN, 2.18, 2.48, 2.18, 2.48, ySouth + 0.17, yNorth + 0.17, ySouth - 0.72, yNorth - 0.72, 5.0, 4.0), concretePaleMat, true);

  // 2C. North Approach Ramp (s = 64.5 -> 77.0)
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeN, sEnd, -2.05, 2.05, -2.45, 2.45, yNorth, yEnd, yNorth - 0.35, yEnd - 0.35, 4.0, 6.0), asphaltMat, false);
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeN, sEnd - 0.8, -2.55, 2.55, -2.65, 2.65, yNorth - 0.15, yEnd - 0.14, -8.5, -8.5, 4.0, 4.0), concreteAgedMat, true);
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeN, sEnd - 1.5, -2.42, -2.00, -2.65, -2.25, yNorth + 0.17, yEnd + 0.08, yNorth - 0.26, yEnd - 0.30, 3.0, 3.0), concreteAgedMat, true);
  addBridgeMesh(makeBridgeSlabGeo(toW, sBridgeN, sEnd - 1.5, 2.00, 2.42, 2.25, 2.65, yNorth + 0.17, yEnd + 0.08, yNorth - 0.26, yEnd - 0.30, 3.0, 3.0), concreteAgedMat, true);

  // 2D. Abutments (estribos) at s = -2.0 and s = 64.5
  for (const sAbut of [sBridgeS, sBridgeN]) {
    const [ax, az] = toW(sAbut, 0);
    const dy = deckY(sAbut);
    const h = dy + 9.5;
    const abut = new THREE.Mesh(new THREE.BoxGeometry(5.5, h, 1.85), concreteAgedMat);
    abut.position.set(ax, dy - 0.45 - h * 0.5, az);
    abut.rotation.y = bridgeYaw;
    abut.castShadow = true;
    abut.receiveShadow = true;
    group.add(abut);
  }

  // 2E. 4 Multi-Span Concrete River Piers (pilas) with rounded cutwaters & beveled pier caps
  const pierStations = [11.3, 24.6, 37.9, 51.2];
  for (const sP of pierStations) {
    const [px, pz] = toW(sP, 0);
    const dy = deckY(sP);
    const topColY = dy - 1.18;
    const botColY = -9.5;
    const colH = topColY - botColY;

    const pierGrp = new THREE.Group();
    pierGrp.position.set(px, 0, pz);
    pierGrp.rotation.y = bridgeYaw;

    // Cross-beam under deck girders
    const xBeam = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.42, 1.05), concretePaleMat);
    xBeam.position.set(0, dy - 0.62, 0);
    xBeam.castShadow = true;
    xBeam.receiveShadow = true;
    pierGrp.add(xBeam);

    // Wide beveled concrete pier cap (capitel)
    const cap = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.50, 1.55), concretePaleMat);
    cap.position.set(0, dy - 0.96, 0);
    cap.castShadow = true;
    cap.receiveShadow = true;
    pierGrp.add(cap);

    // Pier column shaft
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(3.8, colH, 1.05), concreteAgedMat);
    shaft.position.set(0, botColY + colH * 0.5, 0);
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    pierGrp.add(shaft);

    // Semi-cylindrical upstream/downstream cutwaters
    for (const wx of [-1.9, 1.9]) {
      const cw = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.60, colH, 10), concreteAgedMat);
      cw.position.set(wx, botColY + colH * 0.5, 0);
      cw.castShadow = true;
      cw.receiveShadow = true;
      pierGrp.add(cw);
      // Dark wet-line collar around water level (~-5.65 m)
      const wl = new THREE.Mesh(new THREE.CylinderGeometry(0.59, 0.61, 0.72, 10), wetBandMat);
      wl.position.set(wx, -5.62, 0);
      pierGrp.add(wl);
    }
    const wlBody = new THREE.Mesh(new THREE.BoxGeometry(3.84, 0.72, 1.10), wetBandMat);
    wlBody.position.set(0, -5.62, 0);
    pierGrp.add(wlBody);

    group.add(pierGrp);
  }

  // 2F. Fluted Concrete Entrance Gate Piers (pilastras) at both ends (Photo 4)
  for (const sGate of [sBridgeS, sBridgeN]) {
    const dy = deckY(sGate);
    for (const wGate of [-2.42, 2.42]) {
      const [gx, gz] = toW(sGate, wGate);
      const pGrp = new THREE.Group();
      pGrp.position.set(gx, dy, gz);
      pGrp.rotation.y = bridgeYaw;

      const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.24, 0.90), concreteAgedMat);
      body.position.set(0, 0.62, 0);
      body.castShadow = true;
      body.receiveShadow = true;
      pGrp.add(body);

      // Vertical recessed fluting ridges on inner/outer faces
      for (const zf of [-0.26, 0, 0.26]) {
        const flute = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.92, 0.12), concretePaleMat);
        flute.position.set(0, 0.62, zf);
        flute.receiveShadow = true;
        pGrp.add(flute);
      }

      // Stepped capstone
      const cap1 = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.10, 0.98), concretePaleMat);
      cap1.position.set(0, 1.29, 0);
      cap1.castShadow = true;
      cap1.receiveShadow = true;
      pGrp.add(cap1);

      group.add(pGrp);
    }
  }

  // 2G. Mossy Approach Parapet Blocks (guardacantones) along South approach & East riverbank corner (Photos 4 & 5)
  const addMossyBlock = (pA, pB, h = 0.56, thick = 0.42, refY = null) => {
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const len = Math.hypot(dx, dz);
    const mx = (pA[0] + pB[0]) * 0.5;
    const mz = (pA[1] + pB[1]) * 0.5;
    const sMid = Math.max(sStart, Math.min(sBridgeS, (mx - pS[0]) * ux + (mz - pS[1]) * uz));
    const baseRef = refY !== null ? refY : Math.max(getElevation(mx, mz), deckY(sMid));
    const topY = baseRef + h;
    const botY = topY - Math.max(h + 0.65, 1.25);
    const boxH = topY - botY;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(thick, boxH, len), mossyBlockMat);
    mesh.position.set(mx, botY + boxH * 0.5, mz);
    mesh.rotation.y = Math.atan2(dx, dz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    const nx = (-dz / len) * (thick * 0.5);
    const nz = (dx / len) * (thick * 0.5);
    registerCollisionPoly(
      collisionPolys,
      'BRIDGE-BLOCK',
      {
        exterior: [
          [pA[0] - nx, pA[1] - nz],
          [pB[0] - nx, pB[1] - nz],
          [pB[0] + nx, pB[1] + nz],
          [pA[0] + nx, pA[1] + nz],
        ],
        holes: [],
      },
      { jumpable: true }
    );
  };

  // Left (West) approach blocks spaced with gaps like Photo 4
  addMossyBlock(toW(-10.2, -3.15), toW(-8.2, -2.90));
  addMossyBlock(toW(-6.8, -2.72), toW(-4.2, -2.52));
  // Right (East) approach curb block & East riverbank corner block (Photo 4 right & Photo 5 bottom-left)
  addMossyBlock(toW(-6.8, 2.98), toW(-4.2, 2.68), 0.54, 0.42);
  addMossyBlock([-211.2, -441.35], [-208.4, -440.65], 0.54, 0.42, getElevation(-210.2, -438.36) + 0.155);

  // 2H. Full-Length 3-Rail Bridge Railings (barandillas, s = -1.5 .. 64.0)
  const postSList = [];
  for (let s = -1.4; s <= 64.01; s += 2.18) postSList.push(Math.min(64.0, s));
  const postGeo = new THREE.BoxGeometry(0.10, 1.04, 0.10);
  const postInst = new THREE.InstancedMesh(postGeo, railMetalMat, postSList.length * 2);
  postInst.castShadow = true;
  postInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  let pIdx = 0;
  for (const s of postSList) {
    const cy = deckY(s) + 0.17;
    for (const w of [-2.30, 2.30]) {
      const [px, pz] = toW(s, w);
      dummy.position.set(px, cy + 0.52, pz);
      dummy.rotation.set(0, bridgeYaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      postInst.setMatrixAt(pIdx++, dummy.matrix);
    }
  }
  postInst.instanceMatrix.needsUpdate = true;
  group.add(postInst);

  // 3 continuous horizontal rails on both sides (built as sloped strips to match grade exactly)
  for (const w of [-2.30, 2.30]) {
    for (const railH of [0.34, 0.66, 1.00]) {
      const railGeo = makeBridgeSlabGeo(
        toW,
        -1.5,
        64.0,
        w - 0.04,
        w + 0.04,
        w - 0.04,
        w + 0.04,
        ySouth + 0.17 + railH + 0.035,
        yNorth + 0.17 + railH + 0.035,
        ySouth + 0.17 + railH - 0.035,
        yNorth + 0.17 + railH - 0.035,
        2.0,
        2.0
      );
      addBridgeMesh(railGeo, railMetalMat, true);
    }
  }

  // 2I. Walkable Surfaces (alwaysSnap: true) & Solid Bridge Railing Collisions
  const bridgeHeightAt = (wx, wz) => {
    const s = (wx - pS[0]) * ux + (wz - pS[1]) * uz;
    return deckY(Math.max(sStart, Math.min(sEnd, s)));
  };
  walkSurfaces.push(
    makeWalkQuad(
      [toW(-12.5, -3.2), toW(-12.5, 3.6), toW(-1.5, 2.2), toW(-1.5, -2.2)],
      bridgeHeightAt,
      true
    ),
    makeWalkQuad(
      [toW(-2.5, -2.18), toW(-2.5, 2.18), toW(65.0, 2.18), toW(65.0, -2.18)],
      bridgeHeightAt,
      true
    ),
    makeWalkQuad(
      [toW(64.0, -2.2), toW(64.0, 2.2), toW(77.5, 2.5), toW(77.5, -2.5)],
      bridgeHeightAt,
      true
    )
  );

  for (const wRail of [-2.42, 2.42]) {
    registerCollisionPoly(collisionPolys, 'BRIDGE-RAIL', {
      exterior: [
        toW(-2.5, wRail - 0.22),
        toW(65.0, wRail - 0.22),
        toW(65.0, wRail + 0.22),
        toW(-2.5, wRail + 0.22),
      ],
      holes: [],
    });
  }

  // =========================================================================
  // 3. AUTHENTIC ROAD SIGNS (PHOTOS 4 & 5)
  // =========================================================================
  // 3A. Left of South approach: white directional sign "← 1 LIGÜERRE DE ARA" + crossed wooden trail post
  {
    const [sx, sz] = toW(-9.4, -3.55);
    const sy = Math.max(getElevation(sx, sz), deckY(-9.4) - 0.10);
    const sGrp = new THREE.Group();
    sGrp.position.set(sx, sy, sz);
    sGrp.rotation.y = faceSouthYaw;

    for (const px of [-0.58, 0.58]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.55, 8), postMetalMat);
      post.position.set(px, 0.275, 0);
      post.castShadow = true;
      sGrp.add(post);
    }
    const boardTex = makeLiguerreSignTex();
    const boardMats = [
      signBackMat, signBackMat, signBackMat, signBackMat,
      new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.72, metalness: 0.02, emissive: 0x242422, emissiveIntensity: 1.0 }),
      signBackMat,
    ];
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.54, 0.04), boardMats);
    board.position.set(0, 1.72, 0.04);
    board.castShadow = true;
    sGrp.add(board);

    // Rustic weathered wooden crossed trail marker right beside it (Photo 4)
    const wPost = new THREE.Mesh(new THREE.BoxGeometry(0.11, 2.45, 0.11), woodPostMat);
    wPost.position.set(1.02, 0.025, -0.05);
    wPost.castShadow = true;
    sGrp.add(wPost);
    const xArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.04), woodPostMat);
    xArm1.position.set(1.02, 0.96, 0.03);
    xArm1.rotation.z = 0.55;
    sGrp.add(xArm1);
    const xArm2 = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.04), woodPostMat);
    xArm2.position.set(1.02, 0.96, 0.03);
    xArm2.rotation.z = -0.55;
    sGrp.add(xArm2);
    group.add(sGrp);
  }

  // 3B. Right of South approach: dark timber hiking signpost with 3 brown arrow slats (Photo 4)
  {
    const [sx, sz] = toW(-6.6, 3.45);
    const sy = Math.max(getElevation(sx, sz), deckY(-6.6) - 0.08);
    const sGrp = new THREE.Group();
    sGrp.position.set(sx, sy, sz);
    sGrp.rotation.y = faceSouthYaw;

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 4.18, 8), woodPostMat);
    post.position.set(0, 0.29, 0);
    post.castShadow = true;
    sGrp.add(post);

    const slats = [
      { y: 2.18, text: 'Albella · Planillo · S. Felices' },
      { y: 1.90, text: 'Ermita San Úrbez' },
      { y: 1.62, text: 'Jánovas' },
    ];
    for (const sl of slats) {
      const sTex = makeTrailSlatTex(sl.text);
      const sMats = [
        woodPostMat, woodPostMat, woodPostMat, woodPostMat,
        new THREE.MeshStandardMaterial({ map: sTex, roughness: 0.78 }),
        woodPostMat,
      ];
      const slat = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.22, 0.04), sMats);
      slat.position.set(0.54, sl.y, 0.06);
      slat.castShadow = true;
      sGrp.add(slat);
    }
    group.add(sGrp);
  }

  // 3C. Riverbank East road corner STOP sign (faces East traffic coming toward bridge; grey back visible from West in Photo 5)
  {
    const sx = -207.27;
    const sz = -440.58;
    const sy = Math.max(getElevation(sx, sz), getElevation(-206.6, -437.8) + 0.15);
    const sGrp = new THREE.Group();
    sGrp.position.set(sx, sy, sz);
    sGrp.rotation.y = Math.atan2(0.93, 0.36);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 3.42, 8), postMetalMat);
    post.position.set(0, 0.51, 0);
    post.castShadow = true;
    sGrp.add(post);

    const octFront = new THREE.Mesh(
      new THREE.CircleGeometry(0.36, 8),
      new THREE.MeshStandardMaterial({ map: makeStopSignTex(), transparent: true, alphaTest: 0.2, roughness: 0.42 })
    );
    octFront.rotation.z = Math.PI / 8;
    octFront.position.set(0, 2.02, 0.025);
    sGrp.add(octFront);

    const octBack = new THREE.Mesh(new THREE.CircleGeometry(0.36, 8), signBackMat);
    octBack.rotation.y = Math.PI;
    octBack.rotation.z = Math.PI / 8;
    octBack.position.set(0, 2.02, -0.025);
    sGrp.add(octBack);
    group.add(sGrp);
  }

  // 3D. Pair of "50" speed-limit signs flanking 1A-Riverbank-East (facing West toward camera in Photo 5)
  const speedTex = makeSpeed50Tex();
  const speedFrontMat = new THREE.MeshStandardMaterial({ map: speedTex, transparent: true, alphaTest: 0.2, roughness: 0.42 });
  for (const [sx, sz] of [[-176.96, -431.82], [-178.84, -426.34]]) {
    const sy = getElevation(sx, sz);
    const sGrp = new THREE.Group();
    sGrp.position.set(sx, sy, sz);
    sGrp.rotation.y = Math.atan2(-0.93, -0.36);

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 2.02, 8), postMetalMat);
    post.position.set(0, 1.01, 0);
    post.castShadow = true;
    sGrp.add(post);

    const front = new THREE.Mesh(new THREE.CircleGeometry(0.28, 24), speedFrontMat);
    front.position.set(0, 1.88, 0.022);
    sGrp.add(front);
    const back = new THREE.Mesh(new THREE.CircleGeometry(0.28, 24), signBackMat);
    back.rotation.y = Math.PI;
    back.position.set(0, 1.88, -0.022);
    sGrp.add(back);
    group.add(sGrp);
  }

  // =========================================================================
  // 4. RIPARIAN TREES (RIVER SIDE) & DENSE RIGHT-SIDE BUSHES (ARBUSTOS)
  // =========================================================================
  const roadCheckPts = [
    [-229.5, -420.0], [-223.1, -430.0], [-216.2, -440.5],
    [-218.5, -437.5], [-212.0, -438.8], [-203.0, -436.6], [-192.0, -433.0],
    [-180.0, -429.8], [-166.0, -425.0], [-150.0, -419.0], [-134.0, -411.5],
    [-118.0, -403.5], [-104.0, -395.5],
  ];
  const minDistToAnyRoad = (x, z) => {
    let md = Infinity;
    for (let i = 0; i < roadCheckPts.length - 1; i++) {
      if (i === 2) continue; // jump between main & east road
      const [ax, az] = roadCheckPts[i];
      const [bx, bz] = roadCheckPts[i + 1];
      const dx = bx - ax;
      const dz = bz - az;
      const l2 = dx * dx + dz * dz;
      const t = l2 > 1e-6 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
      const d = Math.hypot(x - (ax + dx * t), z - (az + dz * t));
      if (d < md) md = d;
    }
    // Bridge deck exclusion
    const s = (x - pS[0]) * ux + (z - pS[1]) * uz;
    const w = (x - pS[0]) * rx + (z - pS[1]) * rz;
    if (s >= -13 && s <= 78 && Math.abs(w) < 4.2) return 0;
    return md;
  };

  // 4A. Tall riparian deciduous trees (~34: West bank, North riverbank verge, North shore)
  const rngT = mulberry32(773109);
  const riparianTrees = [];

  // West bank just left of South bridge approach (Photo 4 background-left)
  for (let i = 0; i < 9; i++) {
    const x = -246 + i * 2.8 + (rngT() - 0.5) * 1.6;
    const z = -456 + (rngT() - 0.5) * 10.0;
    if (minDistToAnyRoad(x, z) >= 3.8) {
      riparianTrees.push([x, z, 0.92 + rngT() * 0.42]);
    }
  }
  // North/left riverbank verge between 1A-Riverbank-East and Río Ara (Photo 5 left)
  const eastCurve = [
    [-205, -437.2], [-194, -433.6], [-182, -430.2], [-168, -425.6],
    [-152, -419.8], [-136, -412.5], [-120, -404.5], [-104, -396.0],
  ];
  for (let i = 0; i < eastCurve.length - 1; i++) {
    const [ax, az] = eastCurve[i];
    const [bx, bz] = eastCurve[i + 1];
    const segLen = Math.hypot(bx - ax, bz - az);
    const nx = -(bz - az) / segLen; // Wait: heading East (+X, +Z), North/LEFT normal is (dz, -dx)!
    const nz = (bx - ax) / segLen;
    // Left (North) perpendicular of (dx, dz): (dz/L, -dx/L) -> for (1, +0.4), dz=+0.4, -dx=-1 -> (0.37, -0.93) = N/NE!
    const lnx = (bz - az) / segLen;
    const lnz = -(bx - ax) / segLen;
    void nx; void nz;
    for (let k = 0; k < 2; k++) {
      const f = (k + 0.25 + rngT() * 0.5) / 2;
      const off = 4.4 + rngT() * 4.5;
      const tx = ax + (bx - ax) * f + lnx * off;
      const tz = az + (bz - az) * f + lnz * off;
      if (minDistToAnyRoad(tx, tz) >= 3.6) {
        riparianTrees.push([tx, tz, 0.88 + rngT() * 0.45]);
      }
    }
  }
  // North shore flanking bridge North end (Photo 4 background across river)
  for (let i = 0; i < 11; i++) {
    const x = -216 + i * 4.4 + (rngT() - 0.5) * 2.0;
    const z = -512 + (rngT() - 0.5) * 14.0;
    if (minDistToAnyRoad(x, z) >= 4.2) {
      riparianTrees.push([x, z, 0.96 + rngT() * 0.48]);
    }
  }

  if (riparianTrees.length > 0) {
    const tTrunk = new THREE.CylinderGeometry(0.14, 0.27, 3.6, 6);
    tTrunk.translate(0, 1.8, 0);
    const tLimb1 = new THREE.CylinderGeometry(0.07, 0.12, 2.0, 5);
    tLimb1.rotateZ(0.36);
    tLimb1.translate(-0.4, 3.6, 0.2);
    const tLimb2 = new THREE.CylinderGeometry(0.06, 0.11, 1.9, 5);
    tLimb2.rotateZ(-0.42);
    tLimb2.rotateX(0.25);
    tLimb2.translate(0.45, 3.5, -0.2);
    const trunkGeo = mergeNonIndexedGeometries([tTrunk, tLimb1, tLimb2]);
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
      d.scale(1.04, 1.12, 1.0);
      d.translate(lx, ly, lz);
      return d;
    });
    const crownGeo = mergeNonIndexedGeometries(lobes);
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.90, flatShading: true });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, riparianTrees.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, riparianTrees.length);
    trunkInst.castShadow = true;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    const dObj = new THREE.Object3D();
    const col = new THREE.Color();
    riparianTrees.forEach(([tx, tz, sc], i) => {
      const gy = getElevation(tx, tz) - 0.45;
      dObj.position.set(tx, gy, tz);
      dObj.rotation.set(0, rngT() * Math.PI * 2, 0);
      dObj.scale.set(sc * (0.9 + rngT() * 0.2), sc * (0.95 + rngT() * 0.22), sc * (0.9 + rngT() * 0.2));
      dObj.updateMatrix();
      trunkInst.setMatrixAt(i, dObj.matrix);
      crownInst.setMatrixAt(i, dObj.matrix);

      const mix = rngT();
      col.setRGB(0.28 + mix * 0.16, 0.44 + rngT() * 0.16, 0.17 + rngT() * 0.08);
      crownInst.setColorAt(i, col);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    group.add(trunkInst);
    group.add(crownInst);
  }

  // 4B. Dense right-side bushes (arbustos) hugging the South/right verge of 1A-Riverbank-East (Photo 5)
  const bushCurve = [[-208, -438.0], ...eastCurve.slice(1)];
  const rngB = mulberry32(884213);
  const bushes = [];
  for (let i = 0; i < bushCurve.length - 1; i++) {
    const [ax, az] = bushCurve[i];
    const [bx, bz] = bushCurve[i + 1];
    const segLen = Math.hypot(bx - ax, bz - az);
    // Right (South) perpendicular of Eastward (dx, dz): (-dz/L, dx/L) -> points S/SW
    const rnx = -(bz - az) / segLen;
    const rnz = (bx - ax) / segLen;
    const nHere = 10;
    for (let k = 0; k < nHere; k++) {
      const f = (k + 0.15 + rngB() * 0.7) / nHere;
      const off = 3.55 + rngB() * 3.65;
      const tx = ax + (bx - ax) * f + rnx * off;
      const tz = az + (bz - az) * f + rnz * off;
      if (minDistToAnyRoad(tx, tz) >= 3.4) {
        bushes.push([tx, tz, 1.55 + rngB() * 0.95, 1.35 + rngB() * 0.75]);
      }
    }
  }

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
      d.scale(1.16, 0.82, 1.10);
      d.translate(lx, ly, lz);
      return d;
    });
    const bushGeo = mergeNonIndexedGeometries(bLobes);
    const bushMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, flatShading: true });
    const bushInst = new THREE.InstancedMesh(bushGeo, bushMat, bushes.length);
    bushInst.castShadow = true;
    bushInst.receiveShadow = true;

    const dObj = new THREE.Object3D();
    const col = new THREE.Color();
    bushes.forEach(([tx, tz, sY, sXZ], i) => {
      const gy = getElevation(tx, tz) + 0.02;
      dObj.position.set(tx, gy, tz);
      dObj.rotation.set(0, rngB() * Math.PI * 2, 0);
      dObj.scale.set(sXZ, sY, sXZ * (0.9 + rngB() * 0.2));
      dObj.updateMatrix();
      bushInst.setMatrixAt(i, dObj.matrix);

      const mix = rngB();
      col.setRGB(0.22 + mix * 0.16, 0.44 + rngB() * 0.18, 0.12 + rngB() * 0.07);
      bushInst.setColorAt(i, col);
    });
    bushInst.instanceMatrix.needsUpdate = true;
    if (bushInst.instanceColor) bushInst.instanceColor.needsUpdate = true;
    group.add(bushInst);
  }

  return {
    group,
    update(dt) {
      // Gentle downstream alpine flow along the Río Ara (WNW -> ESE)
      waterTex.offset.y -= dt * 0.12;
      waterBump.offset.y -= dt * 0.09;
    },
  };
}
