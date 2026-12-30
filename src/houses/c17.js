import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

function seededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function lerp2(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}

function samplePolyline(pts, t) {
  const ct = Math.max(0, Math.min(1, t));
  if (pts.length === 1) return [pts[0][0], pts[0][1]];
  const segLens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(l);
    total += l;
  }
  const target = ct * total;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    if (acc + segLens[i] >= target || i === segLens.length - 1) {
      const f = segLens[i] > 1e-6 ? (target - acc) / segLens[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
      ];
    }
    acc += segLens[i];
  }
  return [pts[pts.length - 1][0], pts[pts.length - 1][1]];
}

/**
 * Builds a terrain-conforming mesh interpolated seamlessly across four boundary polylines
 * (Coons patch), with upward (+Y) normals and metric planar UVs.
 */
function buildCoonsTerrainSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffsetFn, getElevation, mat, uvScale) {
  const c00 = topPoly[0];
  const c10 = topPoly[topPoly.length - 1];
  const c01 = botPoly[0];
  const c11 = botPoly[botPoly.length - 1];
  const verts = [];
  const uvs = [];
  const indices = [];

  for (let j = 0; j <= nz; j++) {
    const v = j / nz;
    const lv = samplePolyline(leftPoly, v);
    const rv = samplePolyline(rightPoly, v);
    for (let i = 0; i <= nx; i++) {
      const u = i / nx;
      const tu = samplePolyline(topPoly, u);
      const bu = samplePolyline(botPoly, u);
      const x =
        (1 - v) * tu[0] +
        v * bu[0] +
        (1 - u) * lv[0] +
        u * rv[0] -
        ((1 - u) * (1 - v) * c00[0] + u * (1 - v) * c10[0] + (1 - u) * v * c01[0] + u * v * c11[0]);
      const z =
        (1 - v) * tu[1] +
        v * bu[1] +
        (1 - u) * lv[1] +
        u * rv[1] -
        ((1 - u) * (1 - v) * c00[1] + u * (1 - v) * c10[1] + (1 - u) * v * c01[1] + u * v * c11[1]);
      const off = typeof yOffsetFn === 'function' ? yOffsetFn(u, v, x, z) : yOffsetFn;
      verts.push(x, getElevation(x, z) + off, z);
      uvs.push(x / uvScale, z / uvScale);
    }
  }
  const stride = nx + 1;
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const i00 = j * stride + i;
      const i10 = i00 + 1;
      const i01 = i00 + stride;
      const i11 = i01 + 1;
      indices.push(i00, i01, i11, i00, i11, i10);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  return mesh;
}

/**
 * Builds a vertical wall quad whose top edge slopes or steps between topY1 and topY2.
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileMeters = 3.0, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    x1, baseY, z1,
    x1, topY1, z1,
    x2, topY2, z2,
    x1, baseY, z1,
    x2, topY2, z2,
    x2, baseY, z2,
  ]);
  const maxU = fullUV ? 1.0 : len / tileMeters;
  const v1 = fullUV ? 1.0 : (topY1 - baseY) / tileMeters;
  const v2 = fullUV ? 1.0 : (topY2 - baseY) / tileMeters;
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a vertical stone wall ribbon with an irregular/stepped parapet crest profile.
 * `profileFn(t)` returns world topY for t in [0..1] going from p1 to p2.
 */
function buildProfiledWallQuad(p1, p2, baseY, profileFn, segments, tileMeters = 2.8) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const verts = [];
  const uvs = [];
  for (let i = 0; i < segments; i++) {
    const t0 = i / segments;
    const t1 = (i + 1) / segments;
    const ax = x1 + (x2 - x1) * t0;
    const az = z1 + (z2 - z1) * t0;
    const bx = x1 + (x2 - x1) * t1;
    const bz = z1 + (z2 - z1) * t1;
    const y0 = profileFn(t0);
    const y1 = profileFn(t1);
    const u0 = (t0 * len) / tileMeters;
    const u1 = (t1 * len) / tileMeters;
    const v0 = (y0 - baseY) / tileMeters;
    const v1 = (y1 - baseY) / tileMeters;
    verts.push(
      ax, baseY, az,
      ax, y0, az,
      bx, y1, bz,
      ax, baseY, az,
      bx, y1, bz,
      bx, baseY, bz
    );
    uvs.push(u0, 0, u0, v0, u1, v1, u0, 0, u1, v1, u1, 0);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a solid vertical box wall between two 2D points with world-meter UV scaling.
 */
function addThickWall(parent, pA, pB, botY, topY, thickness, mat, tileMeters = 1.6, cast = true) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.02) return null;
  const h = topY - botY;
  const geo = new THREE.BoxGeometry(len, h, thickness);
  // Normalize UVs on front/back faces so concrete blocks & stone match metric scale
  const uv = geo.attributes.uv;
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (nx > 0.5) {
      uv.setXY(i, (z + thickness * 0.5) / tileMeters, (y + h * 0.5) / tileMeters);
    } else if (ny > 0.5) {
      uv.setXY(i, (x + len * 0.5) / tileMeters, (z + thickness * 0.5) / tileMeters);
    } else {
      uv.setXY(i, (x + len * 0.5) / tileMeters, (y + h * 0.5) / tileMeters);
    }
  }
  uv.needsUpdate = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set((pA[0] + pB[0]) * 0.5, (botY + topY) * 0.5, (pA[1] + pB[1]) * 0.5);
  mesh.rotation.y = Math.atan2(-dz, dx);
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a terrain-conforming solid low stone retaining wall ribbon (murete) along a 2D polyline
 * of `[x, z, topY]` control nodes, with exact mitered corners, continuous overhanging cut-stone
 * coping cap, closed end caps, and per-segment collision polygon registration.
 */
function addRetainingWallPolyline(
  group,
  nodes,
  thickness,
  buryDepth,
  wallMat,
  capMat,
  getElevation,
  collisionPolys,
  buildingId,
  tileMeters = 2.4
) {
  if (nodes.length < 2) return;
  const halfT = thickness * 0.5;
  const capHalf = halfT + 0.045;
  const colHalf = halfT + 0.05;
  const ct = 0.09;

  // Per-segment outward right-hand normal R = (-uz, ux):
  // Walking West (P0->P1): R points North (outer street side).
  // Walking SSW (P1->P6): R points WNW (outer street side).
  const segNormals = [];
  const segLens = [];
  for (let i = 0; i < nodes.length - 1; i++) {
    const dx = nodes[i + 1][0] - nodes[i][0];
    const dz = nodes[i + 1][1] - nodes[i][1];
    const len = Math.hypot(dx, dz) || 1;
    segLens.push(len);
    segNormals.push([-dz / len, dx / len]);
  }

  // Exact miter vector (mx, mz) and scale at every polyline vertex
  const samples = [];
  let accLen = 0;
  let minBotY = Infinity;
  for (let k = 0; k < nodes.length; k++) {
    if (k > 0) accLen += segLens[k - 1];
    const [cx, cz, topY] = nodes[k];
    let mx, mz, scale;
    if (k === 0) {
      [mx, mz] = segNormals[0];
      scale = 1.0;
    } else if (k === nodes.length - 1) {
      [mx, mz] = segNormals[segNormals.length - 1];
      scale = 1.0;
    } else {
      const [n0x, n0z] = segNormals[k - 1];
      const [n1x, n1z] = segNormals[k];
      const bx = n0x + n1x;
      const bz = n0z + n1z;
      const bl = Math.hypot(bx, bz) || 1;
      mx = bx / bl;
      mz = bz / bl;
      const denom = Math.max(0.45, mx * n0x + mz * n0z);
      scale = 1.0 / denom;
    }
    const fX = cx + mx * halfT * scale;
    const fZ = cz + mz * halfT * scale;
    const bX = cx - mx * halfT * scale;
    const bZ = cz - mz * halfT * scale;
    const cfX = cx + mx * capHalf * scale;
    const cfZ = cz + mz * capHalf * scale;
    const cbX = cx - mx * capHalf * scale;
    const cbZ = cz - mz * capHalf * scale;
    const colFX = cx + mx * colHalf * scale;
    const colFZ = cz + mz * colHalf * scale;
    const colBX = cx - mx * colHalf * scale;
    const colBZ = cz - mz * colHalf * scale;
    const botY = Math.min(getElevation(cx, cz), getElevation(fX, fZ), getElevation(bX, bZ)) - buryDepth;
    if (botY < minBotY) minBotY = botY;
    samples.push({
      u: accLen / tileMeters,
      topY,
      botY,
      fX, fZ, bX, bZ,
      cfX, cfZ, cbX, cbZ,
      colFX, colFZ, colBX, colBZ,
    });
  }

  const verts = [];
  const uvs = [];
  const capVerts = [];
  const capUvs = [];
  const pushQuad = (vArr, uArr, a, b, c, d, u0, v0, u1, v1) => {
    vArr.push(...a, ...b, ...c, ...a, ...c, ...d);
    uArr.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
  };
  const pushQuadUV = (vArr, uArr, a, b, c, d, ua, va, ub, vb, uc, vc, ud, vd) => {
    vArr.push(...a, ...b, ...c, ...a, ...c, ...d);
    uArr.push(ua, va, ub, vb, uc, vc, ua, va, uc, vc, ud, vd);
  };

  for (let i = 0; i < samples.length - 1; i++) {
    const s0 = samples[i];
    const s1 = samples[i + 1];
    const vBot0 = (s0.botY - minBotY) / tileMeters;
    const vTop0 = (s0.topY - minBotY) / tileMeters;
    const vBot1 = (s1.botY - minBotY) / tileMeters;
    const vTop1 = (s1.topY - minBotY) / tileMeters;
    // Outer (street) face (+R normal) with world-horizontal masonry courses
    pushQuadUV(
      verts, uvs,
      [s0.fX, s0.botY, s0.fZ],
      [s1.fX, s1.botY, s1.fZ],
      [s1.fX, s1.topY, s1.fZ],
      [s0.fX, s0.topY, s0.fZ],
      s0.u, vBot0, s1.u, vBot1, s1.u, vTop1, s0.u, vTop0
    );
    // Inner (grass bank) face (-R normal) with world-horizontal masonry courses
    pushQuadUV(
      verts, uvs,
      [s1.bX, s1.botY, s1.bZ],
      [s0.bX, s0.botY, s0.bZ],
      [s0.bX, s0.topY, s0.bZ],
      [s1.bX, s1.topY, s1.bZ],
      s1.u, vBot1, s0.u, vBot0, s0.u, vTop0, s1.u, vTop1
    );
    // Overhanging flat cut-stone coping slab (top +Y, front +R, back -R)
    pushQuad(
      capVerts, capUvs,
      [s0.cfX, s0.topY + ct, s0.cfZ],
      [s1.cfX, s1.topY + ct, s1.cfZ],
      [s1.cbX, s1.topY + ct, s1.cbZ],
      [s0.cbX, s0.topY + ct, s0.cbZ],
      s0.u, 0, s1.u, 0.35
    );
    pushQuad(
      capVerts, capUvs,
      [s0.cfX, s0.topY, s0.cfZ],
      [s1.cfX, s1.topY, s1.cfZ],
      [s1.cfX, s1.topY + ct, s1.cfZ],
      [s0.cfX, s0.topY + ct, s0.cfZ],
      s0.u, 0, s1.u, 0.12
    );
    pushQuad(
      capVerts, capUvs,
      [s1.cbX, s1.topY, s1.cbZ],
      [s0.cbX, s0.topY, s0.cbZ],
      [s0.cbX, s0.topY + ct, s0.cbZ],
      [s1.cbX, s1.topY + ct, s1.cbZ],
      s1.u, 0, s0.u, 0.12
    );

    registerCollisionPoly(collisionPolys, buildingId, {
      exterior: [
        [s0.colFX, s0.colFZ],
        [s1.colFX, s1.colFZ],
        [s1.colBX, s1.colBZ],
        [s0.colBX, s0.colBZ],
      ],
      holes: [],
    });
  }

  // Watertight start & end vertical caps (both masonry body and coping slab)
  const sA = samples[0];
  const sB = samples[samples.length - 1];
  const vTopA = (sA.topY - minBotY) / tileMeters;
  const vBotA = (sA.botY - minBotY) / tileMeters;
  const vTopB = (sB.topY - minBotY) / tileMeters;
  const vBotB = (sB.botY - minBotY) / tileMeters;
  pushQuad(verts, uvs, [sA.bX, sA.botY, sA.bZ], [sA.fX, sA.botY, sA.fZ], [sA.fX, sA.topY, sA.fZ], [sA.bX, sA.topY, sA.bZ], 0, vBotA, 0.3, vTopA);
  pushQuad(verts, uvs, [sB.fX, sB.botY, sB.fZ], [sB.bX, sB.botY, sB.bZ], [sB.bX, sB.topY, sB.bZ], [sB.fX, sB.topY, sB.fZ], 0, vBotB, 0.3, vTopB);
  pushQuad(capVerts, capUvs, [sA.cbX, sA.topY, sA.cbZ], [sA.cfX, sA.topY, sA.cfZ], [sA.cfX, sA.topY + ct, sA.cfZ], [sA.cbX, sA.topY + ct, sA.cbZ], 0, 0, 0.35, 0.12);
  pushQuad(capVerts, capUvs, [sB.cfX, sB.topY, sB.cfZ], [sB.cbX, sB.topY, sB.cbZ], [sB.cbX, sB.topY + ct, sB.cbZ], [sB.cfX, sB.topY + ct, sB.cfZ], 0, 0, 0.35, 0.12);

  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wGeo.computeVertexNormals();
  const wMesh = new THREE.Mesh(wGeo, wallMat);
  wMesh.castShadow = true;
  wMesh.receiveShadow = true;
  group.add(wMesh);

  const cGeo = new THREE.BufferGeometry();
  cGeo.setAttribute('position', new THREE.Float32BufferAttribute(capVerts, 3));
  cGeo.setAttribute('uv', new THREE.Float32BufferAttribute(capUvs, 2));
  cGeo.computeVertexNormals();
  const cMesh = new THREE.Mesh(cGeo, capMat);
  cMesh.castShadow = true;
  cMesh.receiveShadow = true;
  group.add(cMesh);
}

/**
 * Traditional scrolled black wrought-iron street lantern overhanging Calle Única
 * (matching c03.js craftsmanship), returning { glassMat, light } for dawn/dusk glow.
 */
function addC17WallLantern(parent, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.06, 0.38, 0.055, materials.iron, 0, -0.05, 0.03);
  addBox(lamp, 0.042, 0.042, armLen, materials.iron, 0, 0.1, armLen * 0.5);

  // Scrolled diagonal brace + decorative S-curls
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.44, 0.028), materials.iron);
  brace.position.set(0, -0.06, armLen * 0.32);
  brace.rotation.x = 0.86;
  lamp.add(brace);

  const curl1 = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.013, 6, 12), materials.iron);
  curl1.rotation.y = Math.PI / 2;
  curl1.position.set(0, -0.01, armLen * 0.22);
  lamp.add(curl1);

  const curl2 = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 10), materials.iron);
  curl2.rotation.y = Math.PI / 2;
  curl2.position.set(0, 0.04, armLen * 0.54);
  lamp.add(curl2);

  const hz = armLen - 0.05;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.17, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.03, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.082, 0.29, 4), glassMat);
  glass.rotation.y = Math.PI / 4;
  glass.position.set(0, -0.14, hz);
  lamp.add(glass);

  const baseCap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.04, 0.065, 4), materials.iron);
  baseCap.rotation.y = Math.PI / 4;
  baseCap.position.set(0, -0.31, hz);
  lamp.add(baseCap);

  const light = new THREE.PointLight(0xffb860, 0.0, 20, 1.65);
  light.position.set(0, -0.22, hz + 0.18);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Merges 2 angled planes into a lightweight volumetric alpha-cutout grass tuft geometry.
 */
function createGrassTuftGeo() {
  const p1 = new THREE.PlaneGeometry(1, 1);
  p1.translate(0, 0.5, 0);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.48);
  p2.translate(0, 0.5, 0);
  const g1 = p1.toNonIndexed();
  const g2 = p2.toNonIndexed();
  const pos = new Float32Array(g1.attributes.position.array.length + g2.attributes.position.array.length);
  const norm = new Float32Array(g1.attributes.normal.array.length + g2.attributes.normal.array.length);
  const uv = new Float32Array(g1.attributes.uv.array.length + g2.attributes.uv.array.length);
  pos.set(g1.attributes.position.array, 0);
  pos.set(g2.attributes.position.array, g1.attributes.position.array.length);
  norm.set(g1.attributes.normal.array, 0);
  norm.set(g2.attributes.normal.array, g1.attributes.normal.array.length);
  uv.set(g1.attributes.uv.array, 0);
  uv.set(g2.attributes.uv.array, g1.attributes.uv.array.length);
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

/**
 * Builds a stylized 3D metallic dark navy-blue compact car parked nose-in inside C-17's open carport.
 * Local origin y = 0 sits strictly at the bottom of the 4 rubber tires.
 * Local +Z is the front nose (facing North); local -Z is the rear hatchback/boot (facing South).
 */
function addC17ParkedCar(parent, x, floorY, z, yaw) {
  const car = new THREE.Group();
  car.name = 'c17_parked_car';
  car.position.set(x, floorY, z);
  car.rotation.y = yaw;

  const paintMat = new THREE.MeshStandardMaterial({ color: 0x284770, roughness: 0.28, metalness: 0.34 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x1f2226, roughness: 0.8, metalness: 0.08 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xc8d0d8, roughness: 0.25, metalness: 0.82 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x131d27, roughness: 0.14, metalness: 0.52 });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xcf1f24,
    emissive: 0x3b0506,
    emissiveIntensity: 0.35,
    roughness: 0.22,
  });
  const amberMat = new THREE.MeshStandardMaterial({ color: 0xd98a22, roughness: 0.28 });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xedf2f7, emissive: 0x202226, roughness: 0.2 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x191b1d, roughness: 0.92, metalness: 0.04 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xbac2ca, roughness: 0.34, metalness: 0.72 });
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xf0f2f4, roughness: 0.4 });
  const plateEuMat = new THREE.MeshStandardMaterial({ color: 0x124fa3, roughness: 0.45 });

  // Soft contact shadow directly under chassis
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 4.28),
    new THREE.MeshBasicMaterial({ color: 0x07090b, transparent: true, opacity: 0.5, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  car.add(shadow);

  // Lower charcoal sill / bumpers
  addBox(car, 1.7, 0.2, 4.02, trimMat, 0, 0.38, 0, true, true);
  addBox(car, 1.74, 0.22, 0.38, trimMat, 0, 0.39, -1.87, true); // rear bumper
  addBox(car, 1.74, 0.22, 0.36, trimMat, 0, 0.39, 1.87, true); // front bumper

  // Metallic navy-blue lower body shell & hood
  addBox(car, 1.72, 0.52, 3.96, paintMat, 0, 0.72, 0, true, true);
  addBox(car, 1.66, 0.09, 1.12, paintMat, 0, 0.99, 1.38, true); // hood

  // Compact hatchback/sedan greenhouse cabin
  addBox(car, 1.48, 0.46, 2.24, paintMat, 0, 1.2, -0.34, true, true);
  addBox(car, 1.44, 0.07, 2.1, paintMat, 0, 1.43, -0.36, true); // roof cap

  // Rear hatchback angled window, front windshield, side windows & mirrors
  const rGlass = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.38, 0.05), glassMat);
  rGlass.position.set(0, 1.2, -1.48);
  rGlass.rotation.x = 0.32;
  car.add(rGlass);

  const ws = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.46, 0.05), glassMat);
  ws.position.set(0, 1.2, 0.86);
  ws.rotation.x = -0.56;
  car.add(ws);

  for (const side of [-1, 1]) {
    addBox(car, 0.04, 0.34, 1.76, glassMat, side * 0.74, 1.2, -0.3);
    addBox(car, 0.07, 0.38, 0.08, trimMat, side * 0.75, 1.2, -0.34); // B-pillar
    addBox(car, 0.17, 0.11, 0.12, paintMat, side * 0.9, 1.0, 0.56); // wing mirror
  }

  // Rear taillights + amber indicator strip + chrome badge + EU license plate
  for (const side of [-1, 1]) {
    addBox(car, 0.38, 0.14, 0.07, tailMat, side * 0.59, 0.83, -1.98);
    addBox(car, 0.24, 0.055, 0.075, amberMat, side * 0.59, 0.75, -1.98);
    addBox(car, 0.1, 0.16, 0.24, tailMat, side * 0.83, 0.82, -1.87);
    addBox(car, 0.34, 0.13, 0.07, headMat, side * 0.57, 0.76, 1.98);
  }
  addBox(car, 0.14, 0.08, 0.03, chromeMat, 0, 0.83, -1.995); // chrome rear emblem
  addBox(car, 0.48, 0.1, 0.03, plateMat, 0, 0.59, -2.065);
  addBox(car, 0.055, 0.1, 0.035, plateEuMat, 0.21, 0.59, -2.068);
  addBox(car, 0.46, 0.095, 0.03, plateMat, 0, 0.51, 2.065);
  addBox(car, 0.055, 0.095, 0.035, plateEuMat, -0.2, 0.51, 2.068);

  // 4 rubber tires (radius 0.31m, center y=0.31m so tires sit strictly at floorY) + alloy rims
  for (const [wx, wz] of [
    [-0.81, -1.25],
    [0.81, -1.25],
    [-0.81, 1.25],
    [0.81, 1.25],
  ]) {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.22, 16), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.31, wz);
    tire.castShadow = true;
    car.add(tire);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.235, 12), rimMat);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, 0.31, wz);
    car.add(rim);
  }

  parent.add(car);
  return car;
}

/**
 * Borda C-17 (C/ Única, nº 19):
 * - Mitad Oeste: mampostería rústica gris-parda con zócalo de caliza más clara, gran viga de madera
 *   envejecida, ventanuco profundamente remetido con fondo terracota, pilastra de bloques de hormigón
 *   en la esquina interior, coronación escalonada sin alero saliente y farol de forja hacia C/ Única.
 * - Mitad Este: cochera abierta con muro izquierdo remetido de bloques de hormigón, pared derecha
 *   de mampostería ocre-terracota, cubierta a un agua de chapa ondulada/fibrocemento y coche azul oscuro.
 * - Fachada Norte ciega de mampostería hacia la plaza norte (conservada intacta).
 * - Primer plano: murete bajo de piedra y talud verde primaveral junto a C/ Única.
 */
export function buildHouseC17(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];

  const part1 = b.parts[0];
  const ext = part1.exterior; // [v0 SE, v1 SW, v2 W-jog, v3 NW, v4 NE, v5 E-seam]
  const v0 = ext[0];
  const v1 = ext[1];
  const v2 = ext[2];
  const v3 = ext[3];
  const v4 = ext[4];
  const v5 = ext[5];

  const elevs = ext.map(([x, z]) => getElevation(x, z));
  const minGroundY = Math.min(...elevs);
  const baseY = minGroundY - 3.6;

  // Split Western stone ruin half (~48%) from Eastern open carport (~52%)
  const splitFrac = 0.48;
  const pSplitS = lerp2(v1, v0, splitFrac); // ~[47.02, -39.20]
  const pSplitN = lerp2(v3, v4, splitFrac); // ~[47.91, -44.61]

  // Axis vectors along South face (v1 -> v0 West to East)
  const sdx = v0[0] - v1[0];
  const sdz = v0[1] - v1[1];
  const sLen = Math.hypot(sdx, sdz);
  const sux = sdx / sLen;
  const suz = sdz / sLen;
  // Inward North perpendicular to South wall e0 (points into building/carport)
  const inX = suz; // ~ +0.164
  const inZ = -sux; // ~ -0.986

  // North plaza edge e3 vectors (v3 -> v4)
  const nLen = Math.hypot(v4[0] - v3[0], v4[1] - v3[1]);
  const nux = (v4[0] - v3[0]) / nLen;
  const nuz = (v4[1] - v3[1]) / nLen;

  const northEaveY = 11.58;
  const westSouthTopY = 12.0;
  const carportFrontEaveY = 10.65;
  const carportBackTopY = 11.45;
  const carportFloorY = 8.18;

  // Materials
  const rubbleMat = new THREE.MeshStandardMaterial({
    map: materials.c17RubbleStone.map,
    bumpMap: materials.c17RubbleStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.02,
  });
  const rubbleMatDouble = rubbleMat.clone();
  rubbleMatDouble.side = THREE.DoubleSide;

  const lowerStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c17LowerStone.map,
    bumpMap: materials.c17LowerStone.bumpMap,
    bumpScale: 0.13,
    roughness: 0.93,
    metalness: 0.02,
  });

  const blockMat = new THREE.MeshStandardMaterial({
    map: materials.c17ConcreteBlock.map,
    bumpMap: materials.c17ConcreteBlock.bumpMap,
    bumpScale: 0.09,
    roughness: 0.93,
    metalness: 0.01,
  });

  const corrRoofMat = createRoofMaterial(materials.c17CorrugatedRoof, 1.0, 1.0);
  corrRoofMat.side = THREE.DoubleSide;

  const westRoofMat = createRoofMaterial(materials.c17DarkRoofSlate, 1.0, 1.0);
  westRoofMat.side = THREE.DoubleSide;

  // Irregular stepped parapet top crest for South stone wall (t=0 at pSplitS East, t=1 at v1 West)
  const southCrestAt = (t) => {
    if (t < 0.115) return 11.42; // steps down neatly over East concrete-block quoin corner
    if (t < 0.16) return 11.42 + ((t - 0.115) / 0.045) * 0.56;
    return 11.98 + Math.sin(t * Math.PI * 3.1) * 0.07 + Math.sin(t * Math.PI * 7.4) * 0.035;
  };

  // --- REGISTER WALLS FOR CLICK/INSPECTOR/PHOTO PREVIEW ---
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    if (edgeLen < 0.05) continue;
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const isMain = i === 3;
    const wallKey = `${part1.id}_e${i}`;

    let mesh;
    let overlayP1 = p1;
    let overlayP2 = p2;
    let topRef1 = westSouthTopY;
    let topRef2 = westSouthTopY;

    if (i === 0) {
      // South facade e0: ONLY the Western stone ruin section (pSplitS -> v1); Eastern half stays open for carport!
      overlayP1 = pSplitS;
      overlayP2 = v1;
      const wGeo = buildProfiledWallQuad(pSplitS, v1, baseY, southCrestAt, 18, 2.8);
      mesh = new THREE.Mesh(wGeo, rubbleMatDouble);
      topRef1 = 11.42;
      topRef2 = southCrestAt(1);
    } else if (i === 1) {
      const wGeo = buildSlopedWallQuad(p1, p2, baseY, westSouthTopY, 11.95, 2.8, false);
      mesh = new THREE.Mesh(wGeo, rubbleMatDouble);
      topRef1 = westSouthTopY;
      topRef2 = 11.95;
    } else if (i === 2) {
      const wGeo = buildSlopedWallQuad(p1, p2, baseY, 11.95, northEaveY, 2.8, false);
      mesh = new THREE.Mesh(wGeo, rubbleMatDouble);
      topRef1 = 11.95;
      topRef2 = northEaveY;
    } else if (i === 3) {
      // North plaza wall: full continuous blind stone wall (double-sided so carport back wall is solid)
      const wGeo = buildSlopedWallQuad(p1, p2, baseY, northEaveY, northEaveY, 2.8, false);
      mesh = new THREE.Mesh(wGeo, rubbleMatDouble);
      topRef1 = northEaveY;
      topRef2 = northEaveY;
    } else {
      // East seam edges against C-20 (v4->v5->v0)
      const eTop = 10.55;
      const wGeo = buildSlopedWallQuad(p1, p2, baseY, eTop, eTop, 2.8, false);
      mesh = new THREE.Mesh(wGeo, materials.c17CarportSideWall);
      topRef1 = eTop;
      topRef2 = eTop;
    }

    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildSlopedWallQuad(overlayP1, overlayP2, midGroundY - 0.15, topRef1, topRef2, 2.8, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: isMain
        ? `Fachada principal (Norte) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : i === 0
        ? `Cara Sur (muro y cochera) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: i === 0 ? Math.hypot(v1[0] - pSplitS[0], v1[1] - pSplitS[1]) : edgeLen,
      height: (topRef1 + topRef2) * 0.5 - (midGroundY - 0.15),
      midX: (overlayP1[0] + overlayP2[0]) * 0.5,
      midZ: (overlayP1[1] + overlayP2[1]) * 0.5,
      midGroundY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
  }

  // --- WESTERN STONE RUIN / BORDA DETAILS ---
  const southInfo = wallsMap.get(`${part1.id}_e0`);
  const westInfo = wallsMap.get(`${part1.id}_e2`);
  const wStoneLen = Math.hypot(pSplitS[0] - v1[0], pSplitS[1] - v1[1]); // ~4.20 m

  // Interior vertical divider wall separating closed West stone room from open East carport
  addThickWall(group, pSplitS, pSplitN, baseY, 11.42, 0.34, rubbleMatDouble, 2.8, true);

  // Thick solid masonry parapet caps along South & West top edges (flush/inward, no protruding overhang!)
  const sCapMid = lerp2(v1, pSplitS, 0.44);
  const sCapW = wStoneLen * 0.88;
  const sCap = new THREE.Group();
  sCap.position.set(sCapMid[0] + inX * 0.2, 11.72, sCapMid[1] + inZ * 0.2);
  sCap.rotation.y = Math.atan2(-suz, sux);
  addBox(sCap, sCapW, 0.36, 0.4, rubbleMat, 0, 0, 0, true, true);
  group.add(sCap);

  const wCapDX = v3[0] - v1[0];
  const wCapDZ = v3[1] - v1[1];
  const wCapLen = Math.hypot(wCapDX, wCapDZ);
  const wCapGrp = new THREE.Group();
  wCapGrp.position.set((v1[0] + v3[0]) * 0.5 + (-wCapDZ / wCapLen) * 0.2, 11.68, (v1[1] + v3[1]) * 0.5 + (wCapDX / wCapLen) * 0.2);
  wCapGrp.rotation.y = Math.atan2(-wCapDZ, wCapDX);
  addBox(wCapGrp, wCapLen - 0.16, 0.34, 0.4, rubbleMat, 0, 0, 0, true, true);
  group.add(wCapGrp);

  // South stone wall architectural features (e0 Western 4.20 m segment)
  if (southInfo) {
    const sDec = southInfo.decGroup;
    const sPlacer = createFacadePlacer(pSplitS, v1, -inX, -inZ, getElevation); // s=0 West v1, s=1 East pSplitS

    // 1. Projecting lighter coursed limestone lower plinth (up to y = 9.75 m, 0.14 m proud)
    const plTop = 9.75;
    const plH = plTop - (minGroundY - 2.4);
    const plHold = sPlacer.placeOnFacade(0.45, plTop - plH * 0.5, 0.07);
    addBox(plHold, wStoneLen * 0.9, plH, 0.16, lowerStoneMat, 0, 0, 0, true, true);
    sDec.add(plHold);

    // 2. Prominent weathered horizontal wooden lintel beam resting atop lower plinth (y = 9.85 m)
    const beamH = sPlacer.placeOnFacade(0.415, 9.85, 0.11);
    addBox(beamH, 3.45, 0.24, 0.22, materials.c17WeatheredBeam, 0, 0, 0, true, true);
    sDec.add(beamH);

    // 3. Small deeply recessed square-ish window (ventanuco) at t=0.36, y=10.95m with warm terracotta backing
    const winH = sPlacer.placeOnFacade(0.36, 10.95, 0.03);
    const ww = 0.48;
    const wh = 0.62;
    const jambD = 0.22;
    const fT = 0.12;
    // Deep recessed warm terracotta/amber wooden shutter backing visible inside shadow
    addBox(winH, ww, wh, 0.04, new THREE.MeshStandardMaterial({ color: 0xb07046, roughness: 0.85 }), 0, 0, 0.015);
    addBox(winH, ww, 0.08, 0.14, new THREE.MeshStandardMaterial({ color: 0x38281c, roughness: 0.92 }), 0, wh * 0.5 - 0.04, 0.05);
    // Protruding thick stone reveal cheeks creating real crisp shadow depth
    addBox(winH, ww + fT * 2, fT, jambD, lowerStoneMat, 0, wh * 0.5 + fT * 0.5, 0.08, true);
    addBox(winH, ww + fT * 2 + 0.04, fT, jambD + 0.05, lowerStoneMat, 0, -wh * 0.5 - fT * 0.5, 0.1, true);
    addBox(winH, fT, wh, jambD, lowerStoneMat, -ww * 0.5 - fT * 0.5, 0, 0.08, true);
    addBox(winH, fT, wh, jambD, lowerStoneMat, ww * 0.5 + fT * 0.5, 0, 0.08, true);
    sDec.add(winH);

    // 4. Stacked pale-grey concrete-block quoin pier forming East corner (3.72 - 4.20 m from v1)
    const quoinStart = lerp2(v1, pSplitS, 3.72 / wStoneLen);
    addThickWall(sDec, quoinStart, pSplitS, minGroundY - 2.0, 11.42, 0.44, blockMat, 1.6, true);
  }

  // West street wall: NO wooden barn door! Only scrolled black wrought-iron wall lantern overhanging Calle Única
  if (westInfo) {
    const wPlacer = createFacadePlacer(v2, v3, westInfo.nx, westInfo.nz, getElevation);
    const lampH = wPlacer.placeOnFacade(0.76, 11.15, 0.04); // toward front SW corner v2/v1
    lanternRefs.push(addC17WallLantern(lampH, 0.85, materials));
    westInfo.decGroup.add(lampH);
  }

  // Tucked dark-slate mono-pitch roof inside Western stone half (no South/West overhang!)
  const wRoofNW = [v3[0] - nux * 0.06 - inX * 0.22, northEaveY + 0.04, v3[1] - nuz * 0.06 - inZ * 0.22];
  const wRoofNE = [pSplitN[0] + nux * 0.04 - inX * 0.22, northEaveY + 0.04, pSplitN[1] + nuz * 0.04 - inZ * 0.22];
  const wRoofSE = [pSplitS[0] - sux * 0.14 + inX * 0.3, 11.78, pSplitS[1] - suz * 0.14 + inZ * 0.3];
  const wRoofSW = [v1[0] + sux * 0.22 + inX * 0.3, 11.78, v1[1] + suz * 0.22 + inZ * 0.3];
  const wrGeo = new THREE.BufferGeometry();
  wrGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([...wRoofNW, ...wRoofSW, ...wRoofSE, ...wRoofNW, ...wRoofSE, ...wRoofNE], 3)
  );
  wrGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, 0, 2.2, 1.8, 2.2, 0, 0, 1.8, 2.2, 1.8, 0], 2)
  );
  wrGeo.computeVertexNormals();
  const wrMesh = new THREE.Mesh(wrGeo, westRoofMat);
  wrMesh.castShadow = true;
  wrMesh.receiveShadow = true;
  group.add(wrMesh);

  // Subtle North plaza dark-timber fascia lip strictly along Western half
  const wfLen = Math.hypot(wRoofNE[0] - wRoofNW[0], wRoofNE[2] - wRoofNW[2]);
  const wf = new THREE.Mesh(new THREE.BoxGeometry(wfLen, 0.14, 0.09), materials.darkTimber);
  wf.position.set((wRoofNW[0] + wRoofNE[0]) * 0.5, northEaveY - 0.05, (wRoofNW[2] + wRoofNE[2]) * 0.5);
  wf.rotation.y = Math.atan2(-nuz, nux);
  group.add(wf);

  // --- EASTERN OPEN-FRONTED CARPORT / COCHERA ---
  // 1. Solid concrete/earth carport floor slab buried to y = 5.0
  const cpShape = new THREE.Shape();
  const cpFloorPts = [pSplitS, v0, v5, v4, pSplitN];
  cpFloorPts.forEach(([x, z], idx) => {
    if (idx === 0) cpShape.moveTo(x, -z);
    else cpShape.lineTo(x, -z);
  });
  cpShape.closePath();
  const cpFlGeo = new THREE.ExtrudeGeometry(cpShape, { depth: carportFloorY - 5.0, bevelEnabled: false });
  cpFlGeo.rotateX(-Math.PI / 2);
  const cpFlMat = new THREE.MeshStandardMaterial({ color: 0x767067, roughness: 0.96, metalness: 0.01 });
  const cpFlMesh = new THREE.Mesh(cpFlGeo, cpFlMat);
  cpFlMesh.position.y = 5.0;
  cpFlMesh.receiveShadow = true;
  group.add(cpFlMesh);

  // Subtle gravel/dirt driveway apron blending carport entrance seamlessly into ground
  const apL0 = lerp2(pSplitS, v0, 0.28);
  const apR0 = v0;
  const apL1 = [apL0[0] - inX * 4.4, apL0[1] - inZ * 4.4];
  const apR1 = [apR0[0] - inX * 4.4, apR0[1] - inZ * 4.4];
  const dirtMat = new THREE.MeshStandardMaterial({ color: 0x8a8174, roughness: 0.98, metalness: 0.0, side: THREE.DoubleSide });
  group.add(
    buildCoonsTerrainSheet(
      [apL0, apR0],
      [apL1, apR1],
      [apL0, apL1],
      [apR0, apR1],
      6,
      6,
      (u, v) => 0.04 * (1 - v * 0.7) * Math.sin(u * Math.PI * 0.9 + 0.15),
      getElevation,
      dirtMat,
      3.0
    )
  );

  // 2. Recessed pale-grey concrete-block front-left panel (recessed 0.55 m North of e0) + return wall
  const blkInL = [pSplitS[0] + inX * 0.55, pSplitS[1] + inZ * 0.55];
  const blkInR = [blkInL[0] + sux * 1.35, blkInL[1] + suz * 1.35];
  addThickWall(group, pSplitS, blkInL, 7.2, 10.55, 0.24, blockMat, 1.6, true);
  addThickWall(group, blkInL, blkInR, 7.2, 10.55, 0.24, blockMat, 1.6, true);

  // 3. Warm brownish-terracotta rough masonry right cheek wall along East seam (extending 0.30 m South)
  const cheekS = [v0[0] - inX * 0.3, v0[1] - inZ * 0.3];
  addThickWall(group, cheekS, v4, 6.5, 10.55, 0.32, materials.c17CarportSideWall, 2.2, true);

  // 4. Low-sloped corrugated fibrocemento / metal shed roof (y=10.65 front -> y=11.45 rear wall e3)
  const rC_SW = [pSplitS[0] - sux * 0.08 - inX * 0.22, carportFrontEaveY, pSplitS[1] - suz * 0.08 - inZ * 0.22];
  const rC_SE = [v0[0] + sux * 0.12 - inX * 0.22, carportFrontEaveY, v0[1] + suz * 0.12 - inZ * 0.22];
  const rC_NE = [v4[0] + nux * 0.1, carportBackTopY, v4[1] + nuz * 0.1];
  const rC_NW = [pSplitN[0] - nux * 0.05, carportBackTopY, pSplitN[1] - nuz * 0.05];
  const cpRoofGeo = new THREE.BufferGeometry();
  cpRoofGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([...rC_NW, ...rC_SW, ...rC_SE, ...rC_NW, ...rC_SE, ...rC_NE], 3)
  );
  // Orient U along X (West-East) so sinusoidal corrugation ribs run down the N-S roof slope!
  cpRoofGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, 0, 2.6, 2.8, 2.6, 0, 0, 2.8, 2.6, 2.8, 0], 2)
  );
  cpRoofGeo.computeVertexNormals();
  const cpRoofMesh = new THREE.Mesh(cpRoofGeo, corrRoofMat);
  cpRoofMesh.castShadow = true;
  cpRoofMesh.receiveShadow = true;
  group.add(cpRoofMesh);

  // Dark timber front lintel beam & interior ceiling rafters underneath corrugated roof
  const beamLen = Math.hypot(rC_SE[0] - rC_SW[0], rC_SE[2] - rC_SW[2]);
  const fBeam = new THREE.Mesh(new THREE.BoxGeometry(beamLen, 0.18, 0.14), materials.darkTimber);
  fBeam.position.set(
    (rC_SW[0] + rC_SE[0]) * 0.5,
    carportFrontEaveY - 0.12,
    (rC_SW[2] + rC_SE[2]) * 0.5 + inZ * 0.14
  );
  fBeam.rotation.y = Math.atan2(-suz, sux);
  fBeam.castShadow = true;
  group.add(fBeam);

  for (const tf of [0.15, 0.38, 0.62, 0.85]) {
    const pF = [
      rC_SW[0] + (rC_SE[0] - rC_SW[0]) * tf,
      rC_SW[1] + (rC_SE[1] - rC_SW[1]) * tf,
      rC_SW[2] + (rC_SE[2] - rC_SW[2]) * tf,
    ];
    const pB = [
      rC_NW[0] + (rC_NE[0] - rC_NW[0]) * tf,
      rC_NW[1] + (rC_NE[1] - rC_NW[1]) * tf,
      rC_NW[2] + (rC_NE[2] - rC_NW[2]) * tf,
    ];
    const rafLen = Math.hypot(pB[0] - pF[0], pB[2] - pF[2]);
    const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.15, rafLen), materials.darkTimber);
    rafter.position.set((pF[0] + pB[0]) * 0.5, (carportFrontEaveY + carportBackTopY) * 0.5 - 0.13, (pF[2] + pB[2]) * 0.5);
    rafter.lookAt(pB[0], carportBackTopY - 0.13, pB[2]);
    group.add(rafter);
  }

  // 5. Dark metallic navy-blue compact car parked nose-in (facing North) inside open bay
  const carCenterU = 7.0; // meters East from v1
  const carDepthIn = 2.0; // meters North from e0
  const carX = v1[0] + sux * carCenterU + inX * carDepthIn;
  const carZ = v1[1] + suz * carCenterU + inZ * carDepthIn;
  const carYaw = Math.atan2(inX, inZ);
  addC17ParkedCar(group, carX, carportFloorY + 0.01, carZ, carYaw);

  // --- TARGETED COLLISION POLYGONS (open bay stays walkable up to car!) ---
  // Western stone ruin half
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [pSplitS, v1, v2, v3, pSplitN],
    holes: [],
  });
  const addWallCollider = (pA, pB, thick = 0.42) => {
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const l = Math.hypot(dx, dz) || 1;
    const nx = (dz / l) * (thick * 0.5);
    const nz = (-dx / l) * (thick * 0.5);
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [pA[0] + nx, pA[1] + nz],
        [pB[0] + nx, pB[1] + nz],
        [pB[0] - nx, pB[1] - nz],
        [pA[0] - nx, pA[1] - nz],
      ],
      holes: [],
    });
  };
  addWallCollider(pSplitN, v4, 0.44); // North back wall of carport
  addWallCollider(blkInL, blkInR, 0.3); // front-left concrete block panel
  addWallCollider(pSplitS, blkInL, 0.3); // concrete block return wall
  addWallCollider(cheekS, v4, 0.38); // East cheek wall
  // Parked car collision box
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [carX - inX * 2.02 - sux * 0.88, carZ - inZ * 2.02 - suz * 0.88],
      [carX + inX * 2.02 - sux * 0.88, carZ + inZ * 2.02 - suz * 0.88],
      [carX + inX * 2.02 + sux * 0.88, carZ + inZ * 2.02 + suz * 0.88],
      [carX - inX * 2.02 + sux * 0.88, carZ - inZ * 2.02 + suz * 0.88],
    ],
    holes: [],
  });

  // --- FOREGROUND LOW STONE RETAINING WALL (MURETE) & LUSH GRASSY BANK ---
  // Starts tucked into C-17 SW corner masonry, juts West to the exact East cobblestone
  // border of street Segment 1B forming a crisp ~97° corner at the lower/North-West end,
  // then hugs Segment 1B's exact East border South-Southwestward down to the gravel lane.
  const retNodes = [
    [43.05, -39.86, 9.18], // P0: tucked 0.18 m into C-17 SW corner (v1=[42.87,-39.89])
    [42.09, -40.02, 9.16], // P1: crisp ~97° NW/lower corner right on 1B East cobblestone edge
    [41.58, -38.25, 9.20], // P2: hugs 1B East border
    [40.83, -35.99, 9.24], // P3: hugs 1B East border
    [40.02, -33.89, 9.22], // P4: hugs 1B East border
    [39.19, -31.81, 9.13], // P5: hugs 1B East border, starting gentle taper
    [38.75, -30.77, 8.95], // P6: South tapered tip (~3.8 m clear of C-14 gravel lane)
  ];
  addRetainingWallPolyline(
    group,
    retNodes,
    0.48,
    2.2,
    lowerStoneMat,
    materials.c14CutStone || lowerStoneMat,
    getElevation,
    collisionPolys,
    b.id,
    2.4
  );

  // Expanded terrain-conforming spring grassy bank tucked 12 cm behind wall centerline
  // (36 cm behind outer street face so zero green bleeds onto the street paving).
  const gNW = [42.18, -39.88];
  const gNE = [pSplitS[0] - sux * 0.12, pSplitS[1] - suz * 0.12];
  const gSW = [38.86, -30.73];
  const gSE = [42.90, -31.85];
  const gTopPoly = [gNW, [42.90, -39.78], gNE];
  const gLeftPoly = [
    gNW,
    [41.70, -38.22],
    [40.95, -35.95],
    [40.13, -33.85],
    [39.30, -31.77],
    gSW,
  ];
  const gRightPoly = [gNE, [46.35, -36.40], [45.00, -33.75], gSE];
  const gBotPoly = [gSW, [40.95, -31.22], gSE];

  const streetWallSegs = [];
  let streetWallTotal = 0;
  for (let i = 1; i < retNodes.length - 1; i++) {
    const l = Math.hypot(retNodes[i + 1][0] - retNodes[i][0], retNodes[i + 1][1] - retNodes[i][1]);
    streetWallSegs.push({ l, y0: retNodes[i][2], y1: retNodes[i + 1][2] });
    streetWallTotal += l;
  }
  const wallTopAtV = (v) => {
    const target = Math.max(0, Math.min(1, v)) * streetWallTotal;
    let acc = 0;
    for (const seg of streetWallSegs) {
      if (acc + seg.l >= target) {
        const f = seg.l > 1e-6 ? (target - acc) / seg.l : 0;
        return seg.y0 + (seg.y1 - seg.y0) * f;
      }
      acc += seg.l;
    }
    return retNodes[retNodes.length - 1][2];
  };

  const grassOffsetFn = (u, v, x, z) => {
    const gy = getElevation(x, z);
    const wTop = wallTopAtV(v);
    const wallFillH = Math.max(0.03, wTop - 0.08 - gy);
    const southFade = v > 0.84 ? Math.max(0, 1 - (v - 0.84) / 0.16) : 1;
    const eastFade = Math.pow(Math.max(0, 1 - u), 1.35);
    const baseFill = 0.03 + (wallFillH - 0.03) * eastFade * southFade;
    const mound = 0.12 * Math.sin(u * Math.PI) * Math.sin(v * Math.PI) * (1 - v * 0.45);
    const raw = baseFill + mound;
    const maxSafe = u < 0.25 ? Math.max(0.03, wTop - 0.04 - gy) : 2.0;
    return Math.min(raw, maxSafe);
  };

  group.add(
    buildCoonsTerrainSheet(
      gTopPoly,
      gBotPoly,
      gLeftPoly,
      gRightPoly,
      14,
      18,
      grassOffsetFn,
      getElevation,
      materials.c17MeadowGrass,
      2.6
    )
  );

  // 78 instanced volumetric 3D spring grass tufts sampled via the exact same Coons patch
  // so every tuft stays strictly inside both retaining wall legs and clears the carport bay.
  const tuftRng = seededRng(17099);
  const tuftPts = [];
  for (let i = 0; i < 78; i++) {
    const u = 0.08 + tuftRng() * 0.80;
    const v = 0.06 + tuftRng() * 0.84;
    const tu = samplePolyline(gTopPoly, u);
    const bu = samplePolyline(gBotPoly, u);
    const lv = samplePolyline(gLeftPoly, v);
    const rv = samplePolyline(gRightPoly, v);
    const px =
      (1 - v) * tu[0] +
      v * bu[0] +
      (1 - u) * lv[0] +
      u * rv[0] -
      ((1 - u) * (1 - v) * gNW[0] + u * (1 - v) * gNE[0] + (1 - u) * v * gSW[0] + u * v * gSE[0]);
    const pz =
      (1 - v) * tu[1] +
      v * bu[1] +
      (1 - u) * lv[1] +
      u * rv[1] -
      ((1 - u) * (1 - v) * gNW[1] + u * (1 - v) * gNE[1] + (1 - u) * v * gSW[1] + u * v * gSE[1]);
    const py = getElevation(px, pz) + grassOffsetFn(u, v, px, pz) - 0.02;
    const inCenter = u >= 0.16 && u <= 0.56 && v >= 0.14 && v <= 0.68;
    const s = inCenter ? 0.56 + tuftRng() * 0.34 : 0.36 + tuftRng() * 0.24;
    tuftPts.push({ px, py, pz, s, ry: tuftRng() * Math.PI });
  }
  const tuftGeo = createGrassTuftGeo();
  const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.c17GrassTuftCard, tuftPts.length);
  tuftInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  tuftPts.forEach((p, idx) => {
    dummy.position.set(p.px, p.py, p.pz);
    dummy.rotation.set(0, p.ry, 0);
    dummy.scale.set(p.s, p.s * 0.6, p.s);
    dummy.updateMatrix();
    tuftInst.setMatrixAt(idx, dummy.matrix);
    const br = 0.88 + tuftRng() * 0.24;
    tint.setRGB(br, br * (0.96 + tuftRng() * 0.08), br * 0.9);
    tuftInst.setColorAt(idx, tint);
  });
  tuftInst.instanceMatrix.needsUpdate = true;
  if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
  group.add(tuftInst);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 12.25,
    lanternRefs,
    customFocus: {
      x: 35.8,
      z: -34.2,
      lookX: 46.2,
      lookZ: -38.8,
      pitch: 0.04,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (muro de piedra con viga, ventanuco, farol de forja, cochera abierta de bloques con coche azul y murete con talud verde)',
  };
}
