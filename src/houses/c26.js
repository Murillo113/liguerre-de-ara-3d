import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

/**
 * Builds a single vertical wall quad whose top edge slopes linearly from topY1 to topY2.
 * When fullUV = true, u maps uStart -> uEnd (viewer right -> left) to stay compatible with photo overlays.
 */
function buildSlopedWallSegment(p1, p2, baseY, topY1, topY2, tileMeters = 3.2, fullUV = false, u1 = 1, u2 = 0) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const maxU = len / tileMeters;
  const v1 = (topY1 - baseY) / tileMeters;
  const v2 = (topY2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    x1, baseY, z1,
    x1, topY1, z1,
    x2, topY2, z2,
    x1, baseY, z1,
    x2, topY2, z2,
    x2, baseY, z2,
  ]);
  const uvs = fullUV
    ? new Float32Array([
        u1, 0,
        u1, 1,
        u2, 1,
        u1, 0,
        u2, 1,
        u2, 0,
      ])
    : new Float32Array([
        0, 0,
        0, v1,
        maxU, v2,
        0, 0,
        maxU, v2,
        maxU, 0,
      ]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a vertical wall geometry fitted exactly beneath a symmetric gable roof ridge at vMid.
 * Edges crossing the ridge split cleanly into two quads meeting at the peak with zero gap.
 */
function buildRoofFittedWall(p1, p2, baseY, lv1, lv2, vMid, roofYFn, tileMeters = 3.2, fullUV = false) {
  const crossesRidge = (lv1 - vMid) * (lv2 - vMid) < -1e-6;
  if (!crossesRidge) {
    return buildSlopedWallSegment(p1, p2, baseY, roofYFn(lv1), roofYFn(lv2), tileMeters, fullUV, 1, 0);
  }
  const t = (vMid - lv1) / (lv2 - lv1);
  const pm = [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
  const ym = roofYFn(vMid);
  const y1 = roofYFn(lv1);
  const y2 = roofYFn(lv2);

  const l1 = Math.hypot(pm[0] - p1[0], pm[1] - p1[1]);
  const l2 = Math.hypot(p2[0] - pm[0], p2[1] - pm[1]);
  const lenTot = l1 + l2;
  const um = fullUV ? 1 - t : l1 / tileMeters;
  const uEnd = fullUV ? 0 : lenTot / tileMeters;
  const uStart = fullUV ? 1 : 0;

  const v1t = fullUV ? 1 : (y1 - baseY) / tileMeters;
  const vmt = fullUV ? 1 : (ym - baseY) / tileMeters;
  const v2t = fullUV ? 1 : (y2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    p1[0], baseY, p1[1], p1[0], y1, p1[1], pm[0], ym, pm[1],
    p1[0], baseY, p1[1], pm[0], ym, pm[1], pm[0], baseY, pm[1],
    pm[0], baseY, pm[1], pm[0], ym, pm[1], p2[0], y2, p2[1],
    pm[0], baseY, pm[1], p2[0], y2, p2[1], p2[0], baseY, p2[1],
  ]);
  const uvs = new Float32Array([
    uStart, 0, uStart, v1t, um, vmt,
    uStart, 0, um, vmt, um, 0,
    um, 0, um, vmt, uEnd, v2t,
    um, 0, uEnd, v2t, uEnd, 0,
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a terrain-following sloped prism between pA and pB with metric UVs.
 */
function addSlopedPrism(parent, pA, pB, botYA, botYB, topYA, topYB, width, mat, uvScaleU, uvScaleV, cast = true, receive = true) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz);
  if (len < 1e-3) return;
  const nx = (dz / len) * (width * 0.5);
  const nz = (-dx / len) * (width * 0.5);

  const aL = [pA[0] - nx, pA[1] - nz];
  const aR = [pA[0] + nx, pA[1] + nz];
  const bL = [pB[0] - nx, pB[1] - nz];
  const bR = [pB[0] + nx, pB[1] + nz];

  const hA = topYA - botYA;
  const hB = topYB - botYB;
  const uLen = len / uvScaleU;
  const uWid = width / uvScaleU;
  const vA = hA / uvScaleV;
  const vB = hB / uvScaleV;

  const pos = [];
  const uvs = [];
  const pushQuad = (q0, q1, q2, q3, uv0, uv1, uv2, uv3) => {
    pos.push(...q0, ...q1, ...q2, ...q0, ...q2, ...q3);
    uvs.push(...uv0, ...uv1, ...uv2, ...uv0, ...uv2, ...uv3);
  };

  // Left side (aL -> bL)
  pushQuad(
    [aL[0], botYA, aL[1]], [aL[0], topYA, aL[1]], [bL[0], topYB, bL[1]], [bL[0], botYB, bL[1]],
    [0, 0], [0, vA], [uLen, vB], [uLen, 0]
  );
  // Right side (bR -> aR)
  pushQuad(
    [bR[0], botYB, bR[1]], [bR[0], topYB, bR[1]], [aR[0], topYA, aR[1]], [aR[0], botYA, aR[1]],
    [0, 0], [0, vB], [uLen, vA], [uLen, 0]
  );
  // Top face
  pushQuad(
    [aL[0], topYA, aL[1]], [aR[0], topYA, aR[1]], [bR[0], topYB, bR[1]], [bL[0], topYB, bL[1]],
    [0, 0], [0, uWid], [uLen, uWid], [uLen, 0]
  );
  // Start cap
  pushQuad(
    [aR[0], botYA, aR[1]], [aR[0], topYA, aR[1]], [aL[0], topYA, aL[1]], [aL[0], botYA, aL[1]],
    [0, 0], [0, vA], [uWid, vA], [uWid, 0]
  );
  // End cap
  pushQuad(
    [bL[0], botYB, bL[1]], [bL[0], topYB, bL[1]], [bR[0], topYB, bR[1]], [bR[0], botYB, bR[1]],
    [0, 0], [0, vB], [uWid, vB], [uWid, 0]
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
}

/**
 * Builds a continuous terrain-following dry-stone Pyrenean wall topped with vertical "lajas de canto" coping.
 * Subdivides long spans cleanly so the crest hugs slopes with zero floating corners.
 */
function addPyreneanCopingWall(
  group,
  pts,
  wallH,
  thickness,
  wallMat,
  copingMat,
  getElevation,
  collisionPolys,
  buildingId,
  withCollision = true
) {
  const copingH = 0.22;
  const copingW = thickness + 0.06;

  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const segLen = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    if (segLen < 0.1) continue;
    const steps = Math.max(1, Math.ceil(segLen / 1.8));
    for (let k = 0; k < steps; k++) {
      const f0 = k / steps;
      const f1 = (k + 1) / steps;
      const a = [p0[0] + (p1[0] - p0[0]) * f0, p0[1] + (p1[1] - p0[1]) * f0];
      const b = [p0[0] + (p1[0] - p0[0]) * f1, p0[1] + (p1[1] - p0[1]) * f1];
      const gA = getElevation(a[0], a[1]);
      const gB = getElevation(b[0], b[1]);
      const botY = Math.min(gA, gB) - 1.25;
      const topA = gA + wallH;
      const topB = gB + wallH;

      addSlopedPrism(group, a, b, botY, botY, topA, topB, thickness, wallMat, 2.2, 2.0, true, true);
      addSlopedPrism(group, a, b, topA - 0.02, topB - 0.02, topA + copingH, topB + copingH, copingW, copingMat, 1.8, 0.28, true, true);

      if (withCollision) {
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const subLen = Math.hypot(dx, dz);
        const nx = (dz / subLen) * (thickness * 0.5);
        const nz = (-dx / subLen) * (thickness * 0.5);
        const colRing = [
          [a[0] - nx, a[1] - nz],
          [b[0] - nx, b[1] - nz],
          [b[0] + nx, b[1] + nz],
          [a[0] + nx, a[1] + nz],
        ];
        registerCollisionPoly(collisionPolys, buildingId, { exterior: colRing, holes: [] }, { jumpable: true });
      }
    }
  }
}

/**
 * Adds a recessed window with heavy projecting rustic timber lintel, stone sill, and dark wood frame.
 */
function addTimberLintelWindow(holder, w, h, lintelMat, sillMat, glassMat, hasPlanter = false) {
  addBox(holder, w, h, 0.06, glassMat, 0, 0, 0.02);
  // Inner wood frame mullions
  addBox(holder, w + 0.08, 0.08, 0.09, lintelMat, 0, h * 0.5 - 0.02, 0.05);
  addBox(holder, w + 0.08, 0.08, 0.09, lintelMat, 0, -h * 0.5 + 0.02, 0.05);
  addBox(holder, 0.08, h, 0.09, lintelMat, -w * 0.5 + 0.02, 0, 0.05);
  addBox(holder, 0.08, h, 0.09, lintelMat, w * 0.5 - 0.02, 0, 0.05);
  // Heavy rustic chestnut timber lintel projecting proud of stone masonry
  addBox(holder, w + 0.36, 0.16, 0.18, lintelMat, 0, h * 0.5 + 0.08, 0.08, true);
  // Cut-stone sill
  addBox(holder, w + 0.16, 0.09, 0.18, sillMat, 0, -h * 0.5 - 0.045, 0.08, true);

  if (hasPlanter) {
    const potMat = new THREE.MeshStandardMaterial({ color: 0x8f4f38, roughness: 0.88 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b6332, roughness: 0.9 });
    const bloomMat = new THREE.MeshStandardMaterial({ color: 0xc84e6e, roughness: 0.8 });
    addBox(holder, w * 0.86, 0.14, 0.14, potMat, 0, -h * 0.5 + 0.07, 0.13);
    for (let k = -1; k <= 1; k++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 5), leafMat);
      leaf.position.set(k * 0.14, -h * 0.5 + 0.18, 0.14);
      holder.add(leaf);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 5, 5), bloomMat);
      fl.position.set(k * 0.13 + 0.02, -h * 0.5 + 0.24, 0.17);
      holder.add(fl);
    }
  }
}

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

function createVolumetricCardGeo() {
  const p1 = new THREE.PlaneGeometry(1, 1);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.44);
  const p3 = new THREE.PlaneGeometry(0.95, 0.95);
  p3.rotateX(Math.PI * 0.36);
  p3.rotateY(Math.PI * 0.22);
  const planes = [p1, p2, p3].map((g) => g.toNonIndexed());
  const totalVerts = planes.reduce((s, g) => s + g.attributes.position.count, 0);
  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  let o3 = 0;
  let o2 = 0;
  for (const ng of planes) {
    pos.set(ng.attributes.position.array, o3);
    norm.set(ng.attributes.normal.array, o3);
    uv.set(ng.attributes.uv.array, o2);
    o3 += ng.attributes.position.array.length;
    o2 += ng.attributes.uv.array.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

function addTreeBranch(parent, p0, p1, rBot, rTop, mat) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = new THREE.Vector3().subVectors(v1, v0);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, 7);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(v0).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Adds a slender, airy green deciduous broadleaf tree with bark trunk, upward limbs,
 * and alpha-cutout leaf cards (replacing the bulky blossom blob beside C-26).
 */
function addSlenderGreenTree(parent, x, z, getElevation, materials) {
  const gy = getElevation(x, z);
  const tGrp = new THREE.Group();
  tGrp.position.set(x, gy - 0.15, z);

  const trunkMat = materials.c14TreeBark || materials.c26TimberLintel;
  addTreeBranch(tGrp, [0, 0, 0], [0.06, 2.35, -0.04], 0.16, 0.105, trunkMat);

  const limbs = [
    { start: [0.04, 2.05, -0.03], end: [-0.85, 3.85, 0.55], r0: 0.085, r1: 0.032 },
    { start: [0.05, 2.15, -0.03], end: [0.90, 3.95, 0.40], r0: 0.085, r1: 0.032 },
    { start: [0.04, 2.20, -0.04], end: [0.15, 4.10, -0.85], r0: 0.080, r1: 0.030 },
    { start: [0.03, 2.15, -0.03], end: [-0.65, 4.25, -0.60], r0: 0.075, r1: 0.028 },
    { start: [0.05, 2.28, -0.02], end: [0.20, 4.75, 0.10], r0: 0.072, r1: 0.026 },
  ];
  const canopyCenters = [];
  for (const l of limbs) {
    addTreeBranch(tGrp, l.start, l.end, l.r0, l.r1, trunkMat);
    canopyCenters.push({ x: l.end[0], y: l.end[1], z: l.end[2], rad: 0.92 });
  }
  canopyCenters.push({ x: 0.0, y: 4.45, z: 0.0, rad: 1.05 });

  const trRng = seededRng(26478);
  const targetClusters = 52;
  const cardGeo = createVolumetricCardGeo();
  const leafInst = new THREE.InstancedMesh(cardGeo, materials.c14TreeLeafCard, targetClusters);
  leafInst.castShadow = true;
  leafInst.receiveShadow = true;
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  for (let i = 0; i < targetClusters; i++) {
    const c = canopyCenters[i % canopyCenters.length];
    const ang = trRng() * Math.PI * 2;
    const el = (trRng() - 0.35) * Math.PI * 0.72;
    const dist = c.rad * (0.22 + trRng() * 0.78);
    const s = 0.65 + trRng() * 0.50;
    dummy.position.set(
      c.x + Math.cos(ang) * Math.cos(el) * dist,
      c.y + Math.sin(el) * dist * 0.82,
      c.z + Math.sin(ang) * Math.cos(el) * dist
    );
    dummy.rotation.set((trRng() - 0.5) * 0.8, trRng() * Math.PI * 2, (trRng() - 0.5) * 0.8);
    dummy.scale.set(s, s * 0.92, s);
    dummy.updateMatrix();
    leafInst.setMatrixAt(i, dummy.matrix);
    const v = 0.85 + trRng() * 0.27;
    tint.setRGB(v * 0.88, v * 1.06, v * 0.78);
    leafInst.setColorAt(i, tint);
  }
  leafInst.instanceMatrix.needsUpdate = true;
  if (leafInst.instanceColor) leafInst.instanceColor.needsUpdate = true;
  tGrp.add(leafInst);
  parent.add(tGrp);
}

/**
 * Adds a simple organic deciduous or spring blossom tree with trunk and clustered canopy lobes.
 */
function addYardTree(parent, x, z, getElevation, trunkH, trunkR, canopyR, foliageMat, trunkMat, seedOffset = 0) {
  const gy = getElevation(x, z);
  const tGrp = new THREE.Group();
  tGrp.position.set(x, gy - 0.2, z);

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(trunkR * 0.68, trunkR, trunkH, 7), trunkMat);
  trunk.position.y = trunkH * 0.5;
  trunk.castShadow = true;
  tGrp.add(trunk);

  const offsets = [
    [0, trunkH + canopyR * 0.55, 0, 1.0],
    [canopyR * 0.55, trunkH + canopyR * 0.35, canopyR * 0.2, 0.72],
    [-canopyR * 0.52, trunkH + canopyR * 0.42, -canopyR * 0.28, 0.76],
    [canopyR * 0.22, trunkH + canopyR * 0.25, -canopyR * 0.54, 0.68],
    [-canopyR * 0.26, trunkH + canopyR * 0.78, canopyR * 0.44, 0.64],
  ];
  for (let i = 0; i < offsets.length; i++) {
    const [ox, oy, oz, sc] = offsets[i];
    const lobe = new THREE.Mesh(new THREE.IcosahedronGeometry(canopyR * sc, 1), foliageMat);
    lobe.position.set(ox + Math.sin(seedOffset + i) * 0.18, oy, oz + Math.cos(seedOffset + i) * 0.18);
    lobe.scale.set(1.06, 0.86, 1.02);
    lobe.castShadow = true;
    lobe.receiveShadow = true;
    tGrp.add(lobe);
  }
  parent.add(tGrp);
}

function addNotchedPlaque(parent, w, h, depth, normPts, frontMat, sideMat) {
  const shape = new THREE.Shape();
  normPts.forEach(([nx, ny], idx) => {
    const px = nx * w;
    const py = ny * h;
    if (idx === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.007,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  const posAttr = geo.attributes.position;
  const uvAttr = geo.attributes.uv;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    uvAttr.setXY(i, (px + w * 0.5) / w, (py + h * 0.5) / h);
  }
  uvAttr.needsUpdate = true;

  const mesh = new THREE.Mesh(geo, [frontMat, sideMat]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Casa C-26 ("La Concellata", ref. 22152B00500182, año 2002):
 * mampostería gris-azulada del Sobrarbe, cubierta de teja mixta gris-parda con gran voladizo
 * lateral Este (sin chimenea), balconera de forja, dinteles de madera, placas talladas,
 * porchete con cancela de madera, pérgola y caseta Este, árbol verde y muro continuo de
 * piedra seca con lajas de canto que acompaña toda la calle hacia la Iglesia de la Asunción (C-27).
 */
export function buildHouseC26(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  const part1 = b.parts[0];
  const ext = part1.exterior;
  const v4 = ext[4]; // [62.39, -70.56] front-right
  const v5 = ext[5]; // [53.09, -76.46] front-left

  // Local orthonormal frame anchored at midpoint of front wall e4 (v5 -> v4)
  const fdx = v4[0] - v5[0];
  const fdz = v4[1] - v5[1];
  const fLen = Math.hypot(fdx, fdz);
  const ux = fdx / fLen; // left -> right (+u)
  const uz = fdz / fLen;
  const nx = -uz; // outward SW toward street (+v)
  const nz = ux;
  const cx = (v5[0] + v4[0]) * 0.5;
  const cz = (v5[1] + v4[1]) * 0.5;

  const toWorld = (u, v) => [cx + u * ux + v * nx, cz + u * uz + v * nz];
  const toLocal = (x, z) => [(x - cx) * ux + (z - cz) * uz, (x - cx) * nx + (z - cz) * nz];

  const elevs = ext.map(([x, z]) => getElevation(x, z));
  const minGroundY = Math.min(...elevs);
  const baseY = minGroundY - 3.6;

  // Symmetric gable roof profile centered on vMid = -3.85
  const vMid = -3.85;
  const halfSpanV = 3.85;
  const eaveY = 9.75;
  const ridgeH = 2.25;
  const roofY = (v) => eaveY + ridgeH * (1 - Math.abs(v - vMid) / halfSpanV);
  const yawFront = Math.atan2(nx, nz);

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c26BlueGreyStone.map,
    bumpMap: materials.c26BlueGreyStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const wallDryStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallStone.map,
    bumpMap: materials.c26WallStone.bumpMap,
    bumpScale: 0.18,
    roughness: 0.95,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const wallCopingMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallCoping.map,
    bumpMap: materials.c26WallCoping.bumpMap,
    bumpScale: 0.2,
    roughness: 0.94,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const roofMat = createRoofMaterial(materials.c26TileRoof, 1.0, 1.0);
  roofMat.side = THREE.DoubleSide;

  registerCollisionPoly(collisionPolys, b.id, part1);

  // --- 1. ALL 8 ROOF-FITTED CATASTRO WALLS (ZERO GAPS ON RIDGE-CROSSING GABLES) ---
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    if (edgeLen < 0.05) continue;
    const enx = (p2[1] - p1[1]) / edgeLen;
    const enz = -(p2[0] - p1[0]) / edgeLen;
    const [, lv1] = toLocal(p1[0], p1[1]);
    const [, lv2] = toLocal(p2[0], p2[1]);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const isMain = i === 4;
    const wallKey = `${part1.id}_e${i}`;

    const wGeo = buildRoofFittedWall(p1, p2, baseY, lv1, lv2, vMid, roofY, 3.2, false);
    const mesh = new THREE.Mesh(wGeo, stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildRoofFittedWall(p1, p2, midGroundY - 0.15, lv1, lv2, vMid, roofY, 3.2, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(enx * 0.04, 0, enz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: isMain
        ? `Fachada principal (Sur-Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : getCardinalLabel(enx, enz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: (roofY(lv1) + roofY(lv2)) * 0.5 - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx: enx,
      nz: enz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
  }

  // --- 2. UNIFIED GREY-BROWN TILED GABLE ROOF WITH DRAMATIC EAST CANTILEVER OVERHANG (NO CHIMNEY) ---
  const uMin = -7.45;
  const uMax = 8.45; // 2.94m past v4, creating authentic deep right-hand sheltered porch overhang
  const vFront = 0.62;
  const vBack = -8.25;
  const uLen = uMax - uMin;
  const slopeLenF = Math.hypot(vFront - vMid, ridgeH + (eaveY - roofY(vFront)));
  const slopeLenB = Math.hypot(vMid - vBack, ridgeH + (eaveY - roofY(vBack)));

  const pt3 = (u, v, yOff = 0) => {
    const [wx, wz] = toWorld(u, v);
    return [wx, roofY(v) + yOff, wz];
  };

  const r0 = pt3(uMin, vMid, 0.04);
  const r1 = pt3(uMax, vMid, 0.04);
  const f0 = pt3(uMin, vFront, 0.04);
  const f1 = pt3(uMax, vFront, 0.04);
  const b0 = pt3(uMin, vBack, 0.04);
  const b1 = pt3(uMax, vBack, 0.04);

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([
      // Front slope (+v)
      ...r0, ...f0, ...f1,
      ...r0, ...f1, ...r1,
      // Back slope (-v)
      ...r1, ...b1, ...b0,
      ...r1, ...b0, ...r0,
    ], 3)
  );
  const ru = uLen / 2.25;
  const rvF = slopeLenF / 2.05;
  const rvB = slopeLenB / 2.05;
  roofGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([
      0, 0, 0, rvF, ru, rvF,
      0, 0, ru, rvF, ru, 0,
      0, 0, 0, rvB, ru, rvB,
      0, 0, ru, rvB, ru, 0,
    ], 2)
  );
  roofGeo.computeVertexNormals();
  const roofMesh = new THREE.Mesh(roofGeo, roofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Dark ridge cap beam
  const [rcx, rcz] = toWorld((uMin + uMax) * 0.5, vMid);
  const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, uLen + 0.1, 8), materials.c26TimberLintel);
  ridgeCap.rotation.z = Math.PI / 2;
  ridgeCap.rotation.y = Math.atan2(-uz, ux);
  ridgeCap.position.set(rcx, roofY(vMid) + 0.08, rcz);
  group.add(ridgeCap);

  // Timber soffit underneath the dramatic East cantilevered overhang (u = +5.51..+8.45)
  const soU0 = 5.45;
  const sr0 = pt3(soU0, vMid, -0.06);
  const sr1 = pt3(uMax - 0.04, vMid, -0.06);
  const sf0 = pt3(soU0, vFront - 0.04, -0.06);
  const sf1 = pt3(uMax - 0.04, vFront - 0.04, -0.06);
  const sb0 = pt3(soU0, vBack + 0.04, -0.06);
  const sb1 = pt3(uMax - 0.04, vBack + 0.04, -0.06);
  const soffitGeo = new THREE.BufferGeometry();
  soffitGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([
      ...sr0, ...sf1, ...sf0, ...sr0, ...sr1, ...sf1,
      ...sr1, ...sb0, ...sb1, ...sr1, ...sr0, ...sb0,
    ], 3)
  );
  soffitGeo.computeVertexNormals();
  const soffitMat = materials.c26TimberLintel.clone();
  soffitMat.side = THREE.DoubleSide;
  const soffitMesh = new THREE.Mesh(soffitGeo, soffitMat);
  soffitMesh.receiveShadow = true;
  group.add(soffitMesh);

  // Exposed dark timber purlins (correas) under the East cantilever overhang
  const overhangLen = uMax - soU0 - 0.06;
  const ovMidU = (soU0 + uMax - 0.04) * 0.5;
  const purlinRotY = Math.atan2(-uz, ux);
  for (const pv of [-6.9, -5.5, -4.4, -3.1, -1.7, -0.3]) {
    const [px, pz] = toWorld(ovMidU, pv);
    const purlin = new THREE.Mesh(new THREE.BoxGeometry(overhangLen, 0.14, 0.12), materials.c26TimberLintel);
    purlin.position.set(px, roofY(pv) - 0.14, pz);
    purlin.rotation.y = purlinRotY;
    purlin.castShadow = true;
    group.add(purlin);
  }

  // Timber gable fascia / bargeboards along West (uMin) and East (uMax) roof edges
  const addBargeboard = (uEnd, vA, vB) => {
    const pA = pt3(uEnd, vA, -0.02);
    const pB = pt3(uEnd, vB, -0.02);
    const dLen = Math.hypot(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, dLen), materials.c26TimberLintel);
    bar.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, (pA[2] + pB[2]) * 0.5);
    bar.rotation.order = 'YXZ';
    bar.rotation.y = yawFront;
    const slopeAng = Math.atan2(pB[1] - pA[1], vB - vA);
    bar.rotation.x = -slopeAng;
    group.add(bar);
  };
  for (const ue of [uMin + 0.05, uMax - 0.05]) {
    addBargeboard(ue, vMid, vFront);
    addBargeboard(ue, vBack, vMid);
  }

  // Dark metal front rain gutter + corner downspout at v4 (s=0.99 on e4)
  const [gcx, gcz] = toWorld((uMin + uMax) * 0.5, vFront + 0.03);
  const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, uLen, 8), materials.iron);
  gutter.rotation.z = Math.PI / 2;
  gutter.rotation.y = purlinRotY;
  gutter.position.set(gcx, roofY(vFront) - 0.08, gcz);
  group.add(gutter);

  const [dsx, dsz] = toWorld(5.46, 0.09);
  const dsG = getElevation(dsx, dsz);
  const dsH = roofY(vFront) - 0.12 - dsG;
  const dsPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, dsH, 8), materials.iron);
  dsPipe.position.set(dsx, dsG + dsH * 0.5, dsz);
  group.add(dsPipe);
  // Small rainwater collector box at base of right downspout
  const [rbx, rbz] = toWorld(5.46, 0.25);
  const rbHold = new THREE.Group();
  rbHold.position.set(rbx, getElevation(rbx, rbz) + 0.34, rbz);
  rbHold.rotation.y = yawFront;
  addBox(rbHold, 0.42, 0.68, 0.36, materials.iron, 0, 0, 0, true);
  group.add(rbHold);

  // --- 3. FRONT FACADE (e4) DETAILS — EXACT MATCH TO STREET VIEW PHOTO ---
  const frontDec = mainFacadeInfo.decGroup;
  const placer = createFacadePlacer(v4, v5, nx, nz, getElevation);

  // Upper left small window with tiny flower planter box
  const uWinL = placer.placeOnFacade(0.125, 8.35, 0.02);
  addTimberLintelWindow(uWinL, 0.62, 0.96, materials.c26TimberLintel, materials.lintelStone, materials.darkGlass, true);
  frontDec.add(uWinL);

  // Upper-left "La Concellata" honey-wood carved plaque (stepped notched slab)
  const pCab = placer.placeOnFacade(0.285, 7.78, 0.015);
  addNotchedPlaque(
    pCab,
    0.60,
    0.60,
    0.045,
    [
      [-0.41, -0.50], [0.42, -0.50],
      [0.42, -0.16],  [0.49, -0.16], [0.49, 0.14], [0.37, 0.14], [0.37, 0.50],
      [-0.36, 0.50],  [-0.36, 0.15], [-0.50, 0.15], [-0.50, -0.14], [-0.41, -0.14],
    ],
    materials.c26PlaqueCabanera,
    materials.c26PlaqueSide
  );
  frontDec.add(pCab);

  // Lower-left eagle & sun carved wood plaque (notched rectangular slab)
  const pSm = placer.placeOnFacade(0.125, 6.96, 0.015);
  addNotchedPlaque(
    pSm,
    0.60,
    0.46,
    0.045,
    [
      [-0.48, -0.50], [0.43, -0.50],
      [0.43, -0.22],  [0.50, -0.22], [0.50, 0.10], [0.43, 0.10], [0.43, 0.50],
      [-0.50, 0.50],  [-0.50, 0.14], [-0.43, 0.14], [-0.43, -0.22], [-0.48, -0.22],
    ],
    materials.c26PlaqueSmall,
    materials.c26PlaqueSide
  );
  frontDec.add(pSm);

  // Center Juliet balcony / French double-door window with dark wrought-iron balustrade
  const jH = placer.placeOnFacade(0.455, 8.02, 0.02);
  const jW = 1.58;
  const jHt = 1.88;
  addBox(jH, jW, jHt, 0.06, materials.darkGlass, 0, 0, 0.02);
  addBox(jH, jW + 0.1, 0.1, 0.1, materials.c26TimberLintel, 0, jHt * 0.5 - 0.02, 0.05);
  addBox(jH, 0.1, jHt, 0.1, materials.c26TimberLintel, -jW * 0.5 + 0.02, 0, 0.05);
  addBox(jH, 0.1, jHt, 0.1, materials.c26TimberLintel, jW * 0.5 - 0.02, 0, 0.05);
  addBox(jH, 0.08, jHt - 0.06, 0.09, materials.c26TimberLintel, 0, 0, 0.05);
  addBox(jH, 1.96, 0.2, 0.2, materials.c26TimberLintel, 0, jHt * 0.5 + 0.1, 0.08, true);
  addBox(jH, 1.72, 0.1, 0.22, materials.lintelStone, 0, -jHt * 0.5 - 0.05, 0.09, true);
  // Subtle warm interior sheen behind glass
  const jGlowMat = new THREE.MeshStandardMaterial({ color: 0x3b3024, roughness: 0.4, metalness: 0.15 });
  addBox(jH, jW - 0.22, jHt - 0.2, 0.04, jGlowMat, 0, 0, 0.01);
  // Slim wrought-iron Juliet balustrade
  const bZ = 0.17;
  const bBotY = -jHt * 0.5 + 0.08;
  const bTopY = bBotY + 0.94;
  addBox(jH, jW + 0.04, 0.036, 0.036, materials.iron, 0, bTopY, bZ);
  addBox(jH, jW + 0.04, 0.036, 0.036, materials.iron, 0, bBotY, bZ);
  for (let i = 0; i < 13; i++) {
    const bx = -jW * 0.5 + (i / 12) * jW;
    addBox(jH, 0.022, 0.94, 0.022, materials.iron, bx, (bBotY + bTopY) * 0.5, bZ);
  }
  frontDec.add(jH);

  // Upper-right wide carved horizontal wooden plaque
  const pWide = placer.placeOnFacade(0.645, 7.75, 0.045);
  addBox(pWide, 1.42, 0.62, 0.05, materials.c26PlaqueWide, 0, 0, 0, true);
  frontDec.add(pWide);

  // Ground floor left wide window
  const gWinL = placer.placeOnFacade(0.305, 5.76, 0.02);
  addTimberLintelWindow(gWinL, 1.18, 1.26, materials.c26TimberLintel, materials.lintelStone, materials.darkGlass);
  frontDec.add(gWinL);

  // Ground floor entrance doorway behind the covered street gate
  const gDoor = placer.placeOnFacade(0.62, 5.42, 0.02);
  addBox(gDoor, 1.1, 2.02, 0.08, materials.c26TimberLintel, 0, 0, 0.03, true);
  addBox(gDoor, 1.54, 0.18, 0.18, materials.c26TimberLintel, 0, 1.1, 0.08, true);
  frontDec.add(gDoor);

  // Ground floor right small vertical window
  const gWinR = placer.placeOnFacade(0.79, 5.74, 0.02);
  addTimberLintelWindow(gWinR, 0.68, 1.18, materials.c26TimberLintel, materials.lintelStone, materials.darkGlass, true);
  frontDec.add(gWinR);

  // --- 4. SECONDARY FACADES (e0 rear, e1 East, e7 West) ---
  const addSecondaryWin = (edgeIdx, s, y, ww, wh) => {
    const p1 = ext[edgeIdx];
    const p2 = ext[(edgeIdx + 1) % ext.length];
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const p = createFacadePlacer(p1, p2, (p2[1] - p1[1]) / len, -(p2[0] - p1[0]) / len, getElevation);
    const info = wallsMap.get(`${part1.id}_e${edgeIdx}`);
    if (!info) return;
    const whH = p.placeOnFacade(s, y, 0.02);
    addTimberLintelWindow(whH, ww, wh, materials.c26TimberLintel, materials.lintelStone, materials.darkGlass);
    info.decGroup.add(whH);
  };
  addSecondaryWin(0, 0.28, 8.15, 0.96, 1.14);
  addSecondaryWin(0, 0.68, 8.15, 0.96, 1.14);
  addSecondaryWin(0, 0.48, 5.65, 1.04, 1.18);
  addSecondaryWin(1, 0.5, 8.05, 0.86, 1.06);
  addSecondaryWin(7, 0.45, 8.05, 0.86, 1.06);

  // --- 5. EAST PERGOLA, WOODEN GARDEN SHED, WEST FENCE & TREES ---
  // Sloping rustic wooden pergola attached to East yard under the cantilever
  const pgG = getElevation(...toWorld(8.9, -3.9));
  const pgGrp = new THREE.Group();
  const [pgX, pgZ] = toWorld(9.0, -3.9);
  pgGrp.position.set(pgX, 0, pgZ);
  pgGrp.rotation.y = yawFront;
  const pgW = 4.2;
  const pgD = 3.2;
  const pgHighY = Math.max(pgG + 2.85, 6.95);
  const pgLowY = pgHighY - 0.92;
  const postTops = [[-pgW * 0.46, -pgD * 0.44, pgHighY], [-pgW * 0.46, pgD * 0.44, pgHighY], [pgW * 0.46, -pgD * 0.44, pgLowY], [pgW * 0.46, pgD * 0.44, pgLowY]];
  for (const [px, pz, py] of postTops) {
    const bot = pgG - 1.2;
    addBox(pgGrp, 0.14, py - bot, 0.14, materials.c26TimberLintel, px, bot + (py - bot) * 0.5, pz, true);
  }
  const pgSlopeLen = Math.hypot(pgW, pgHighY - pgLowY);
  const pgSlopeAng = Math.atan2(pgHighY - pgLowY, pgW);
  const pgRoof = new THREE.Mesh(new THREE.BoxGeometry(pgSlopeLen + 0.35, 0.08, pgD + 0.3), materials.c26ShedWood);
  pgRoof.position.set(0, (pgHighY + pgLowY) * 0.5 + 0.06, 0);
  pgRoof.rotation.z = -pgSlopeAng;
  pgRoof.castShadow = true;
  pgRoof.receiveShadow = true;
  pgGrp.add(pgRoof);
  // Outdoor rustic picnic table & benches under pergola
  addBox(pgGrp, 1.8, 0.07, 0.85, materials.c26ShedWood, -0.2, pgG + 0.76, 0, true);
  addBox(pgGrp, 0.08, 0.76, 0.74, materials.c26TimberLintel, -0.9, pgG + 0.38, 0);
  addBox(pgGrp, 0.08, 0.76, 0.74, materials.c26TimberLintel, 0.5, pgG + 0.38, 0);
  addBox(pgGrp, 1.75, 0.06, 0.3, materials.c26ShedWood, -0.2, pgG + 0.46, 0.68);
  addBox(pgGrp, 1.75, 0.06, 0.3, materials.c26ShedWood, -0.2, pgG + 0.46, -0.68);
  group.add(pgGrp);

  // East brown horizontal-plank garden shed (caseta de madera)
  const shedX = 75.2;
  const shedZ = -73.0;
  const shedG = getElevation(shedX, shedZ);
  const shedGrp = new THREE.Group();
  shedGrp.position.set(shedX, 0, shedZ);
  shedGrp.rotation.y = yawFront - 0.12;
  const sW = 4.2;
  const sD = 3.0;
  const sH = 2.35;
  const sBot = shedG - 1.2;
  addBox(shedGrp, sW, sH + 1.2, sD, materials.c26ShedWood, 0, sBot + (sH + 1.2) * 0.5, 0, true, true);
  const sRoof = new THREE.Mesh(new THREE.BoxGeometry(sW + 0.45, 0.12, sD + 0.45), materials.c26GateRoof);
  sRoof.position.set(0, shedG + sH + 0.25, 0);
  sRoof.rotation.z = -0.14;
  sRoof.castShadow = true;
  shedGrp.add(sRoof);
  addBox(shedGrp, 0.08, 1.88, 0.9, materials.c26TimberLintel, -sW * 0.5 - 0.03, shedG + 0.94, 0.2);
  group.add(shedGrp);
  // Shed collision box
  const shYaw = yawFront - 0.12;
  const shCos = Math.cos(shYaw);
  const shSin = Math.sin(shYaw);
  const shPt = (lx, lz) => [shedX + lx * shCos + lz * shSin, shedZ - lx * shSin + lz * shCos];
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [shPt(-sW * 0.5, -sD * 0.5), shPt(sW * 0.5, -sD * 0.5), shPt(sW * 0.5, sD * 0.5), shPt(-sW * 0.5, sD * 0.5)],
    holes: [],
  });

  // West yard dark timber 2-rail fence
  const fA = [46.5, -79.2];
  const fB = [51.5, -83.5];
  const fG0 = getElevation(fA[0], fA[1]);
  const fG1 = getElevation(fB[0], fB[1]);
  const fDist = Math.hypot(fB[0] - fA[0], fB[1] - fA[1]);
  const fYaw = Math.atan2(fB[0] - fA[0], fB[1] - fA[1]);
  for (let k = 0; k <= 3; k++) {
    const t = k / 3;
    const px = fA[0] + (fB[0] - fA[0]) * t;
    const pz = fA[1] + (fB[1] - fA[1]) * t;
    const py = getElevation(px, pz);
    addBox(group, 0.1, 1.25, 0.1, materials.c26TimberLintel, px, py + 0.55, pz, true);
  }
  for (const ry of [0.48, 0.92]) {
    const rMesh = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, fDist), materials.c26TimberLintel);
    rMesh.position.set((fA[0] + fB[0]) * 0.5, (fG0 + fG1) * 0.5 + ry, (fA[1] + fB[1]) * 0.5);
    rMesh.rotation.y = fYaw;
    group.add(rMesh);
  }

  // Slender green deciduous tree on the left yard + 2 deciduous backdrop trees behind NE/E
  addSlenderGreenTree(group, 47.8, -79.6, getElevation, materials);
  const bgLeafMat = new THREE.MeshStandardMaterial({ color: 0x5c6838, roughness: 0.92 });
  addYardTree(group, 64.8, -84.2, getElevation, 3.8, 0.28, 3.1, bgLeafMat, materials.c26TimberLintel, 2.7);
  addYardTree(group, 73.2, -79.8, getElevation, 3.2, 0.24, 2.7, bgLeafMat, materials.c26TimberLintel, 4.1);

  // --- 6. WALKABLE FRONT STREET APRON & CURB MARKER ---
  const apNX = 10;
  const apNZ = 6;
  const apVerts = [];
  const apUvs = [];
  const apIdx = [];
  const uA0 = -6.0, uA1 = 3.8, vA0 = 2.65, vA1 = 6.8;
  for (let j = 0; j <= apNZ; j++) {
    const v = vA0 + (j / apNZ) * (vA1 - vA0);
    for (let i = 0; i <= apNX; i++) {
      const u = uA0 + (i / apNX) * (uA1 - uA0);
      const [wx, wz] = toWorld(u, v);
      apVerts.push(wx, getElevation(wx, wz) + 0.045, wz);
      apUvs.push(u / 3.4, v / 3.4);
    }
  }
  const apStr = apNX + 1;
  for (let j = 0; j < apNZ; j++) {
    for (let i = 0; i < apNX; i++) {
      const i00 = j * apStr + i;
      const i10 = i00 + 1;
      const i01 = i00 + apStr;
      const i11 = i01 + 1;
      apIdx.push(i00, i10, i11, i00, i11, i01);
    }
  }
  const apGeo = new THREE.BufferGeometry();
  apGeo.setAttribute('position', new THREE.Float32BufferAttribute(apVerts, 3));
  apGeo.setAttribute('uv', new THREE.Float32BufferAttribute(apUvs, 2));
  apGeo.setIndex(apIdx);
  apGeo.computeVertexNormals();
  const apMat = materials.c26RoadApron.clone();
  apMat.side = THREE.DoubleSide;
  const apMesh = new THREE.Mesh(apGeo, apMat);
  apMesh.receiveShadow = true;
  group.add(apMesh);

  // Low stone/timber curb marker with weathered yellow top edge on right bank
  const [cmX, cmZ] = [60.5, -67.2];
  const cmHold = new THREE.Group();
  cmHold.position.set(cmX, getElevation(cmX, cmZ) + 0.14, cmZ);
  cmHold.rotation.y = yawFront;
  addBox(cmHold, 1.45, 0.32, 0.34, materials.c26RoadApron, 0, 0, 0, true, true);
  addBox(cmHold, 1.46, 0.05, 0.35, new THREE.MeshStandardMaterial({ color: 0xc9b446, roughness: 0.8 }), 0, 0.17, 0);
  group.add(cmHold);

  // --- 7. COVERED WOODEN ENTRANCE GATE (PORCHETE) + TRAIL POST ---
  const gateCtr = [57.82, -70.56];
  const gateG = getElevation(gateCtr[0], gateCtr[1]);
  const gateGrp = new THREE.Group();
  gateGrp.position.set(gateCtr[0], gateG, gateCtr[1]);
  gateGrp.rotation.y = yawFront;
  // Two stout wooden side posts
  addBox(gateGrp, 0.14, 1.72, 0.14, materials.c26TimberLintel, -0.74, 0.72, 0, true);
  addBox(gateGrp, 0.14, 1.72, 0.14, materials.c26TimberLintel, 0.74, 0.72, 0, true);
  // Vertical-plank rustic double wooden gate
  addBox(gateGrp, 1.34, 1.18, 0.07, materials.c26ShedWood, 0, 0.56, 0, true);
  // Miniature double-pitched corrugated grey canopy roof
  const cgW = 1.82;
  const cgD = 1.25;
  const cgRidgeH = 0.42;
  const cgBaseY = 1.48;
  const cgGeo = new THREE.BufferGeometry();
  cgGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([
      // Front slope (+Z)
      -cgW * 0.5, cgBaseY + cgRidgeH, 0, -cgW * 0.5, cgBaseY, cgD * 0.5, cgW * 0.5, cgBaseY, cgD * 0.5,
      -cgW * 0.5, cgBaseY + cgRidgeH, 0, cgW * 0.5, cgBaseY, cgD * 0.5, cgW * 0.5, cgBaseY + cgRidgeH, 0,
      // Back slope (-Z)
      cgW * 0.5, cgBaseY + cgRidgeH, 0, cgW * 0.5, cgBaseY, -cgD * 0.5, -cgW * 0.5, cgBaseY, -cgD * 0.5,
      cgW * 0.5, cgBaseY + cgRidgeH, 0, -cgW * 0.5, cgBaseY, -cgD * 0.5, -cgW * 0.5, cgBaseY + cgRidgeH, 0,
    ], 3)
  );
  cgGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([
      0, 0, 0, 1, 1.6, 1, 0, 0, 1.6, 1, 1.6, 0,
      0, 0, 0, 1, 1.6, 1, 0, 0, 1.6, 1, 1.6, 0,
    ], 2)
  );
  cgGeo.computeVertexNormals();
  const cgMesh = new THREE.Mesh(cgGeo, materials.c26GateRoof);
  cgMesh.castShadow = true;
  cgMesh.receiveShadow = true;
  gateGrp.add(cgMesh);
  addBox(gateGrp, cgW + 0.04, 0.08, 0.08, materials.c26TimberLintel, 0, cgBaseY + cgRidgeH + 0.03, 0);
  // Slim weathered wooden trail post (GR/PR red-white marker) beside left edge of gate
  addBox(gateGrp, 0.1, 1.48, 0.1, materials.c26TimberLintel, -0.94, 0.62, 0.24, true);
  addBox(gateGrp, 0.106, 0.07, 0.106, new THREE.MeshStandardMaterial({ color: 0xf0eee8, roughness: 0.7 }), -0.94, 1.18, 0.24);
  addBox(gateGrp, 0.106, 0.07, 0.106, new THREE.MeshStandardMaterial({ color: 0xb6352c, roughness: 0.7 }), -0.94, 1.11, 0.24);
  group.add(gateGrp);

  // --- 8. CONTINUOUS PYRENEAN DRY-STONE WALL ("LAJAS DE CANTO") ALONG C-26 & STREET TO CHURCH ---
  const wallRight = [
    [58.57, -70.08],
    [60.8, -68.7],
    [65.8, -68.0],
    [70.5, -67.8],
    [74.5, -68.5],
  ];
  const wallFrontLeft = [
    [57.08, -71.03],
    [54.57, -72.62],
    [51.78, -74.39],
    [50.66, -75.1],
  ];
  // Street continuation toward Iglesia de la Asunción (C-27) — modular for future photo refinements
  const wallStreet1 = [
    [48.6, -77.3],
    [45.5, -80.2],
    [42.2, -83.4],
    [39.0, -86.6],
    [36.3, -89.6],
  ];
  const wallStreet2 = [
    [32.1, -93.9],
    [30.4, -97.4],
    [28.8, -101.2],
    [27.0, -105.0],
    [25.2, -107.6],
  ];
  const wallChurchApproach = [
    [20.5, -105.0],
    [16.5, -103.5],
    [13.0, -102.0],
  ];

  addPyreneanCopingWall(group, wallRight, 0.92, 0.44, wallDryStoneMat, wallCopingMat, getElevation, collisionPolys, b.id, true);
  addPyreneanCopingWall(group, wallFrontLeft, 0.94, 0.44, wallDryStoneMat, wallCopingMat, getElevation, collisionPolys, b.id, true);
  addPyreneanCopingWall(group, wallStreet1, 0.94, 0.44, wallDryStoneMat, wallCopingMat, getElevation, collisionPolys, b.id, true);
  addPyreneanCopingWall(group, wallStreet2, 0.94, 0.44, wallDryStoneMat, wallCopingMat, getElevation, collisionPolys, b.id, true);
  addPyreneanCopingWall(group, wallChurchApproach, 0.94, 0.44, wallDryStoneMat, wallCopingMat, getElevation, collisionPolys, b.id, true);

  // Continuous stone wall on the left (SW / South) side of the lane up to the church junction
  const wallStreetLeft = [
    [50.1, -63.8],
    [49.8, -64.9],
    [48.9, -66.1],
    [46.1, -69.1],
    [41.3, -74.8],
    [35.9, -80.7],
    [30.8, -86.3],
    [28.5, -89.6],
    [26.3, -93.0],
    [24.3, -96.7],
    [22.8, -99.8],
  ];
  addPyreneanCopingWall(group, wallStreetLeft, 0.94, 0.44, wallDryStoneMat, wallCopingMat, getElevation, collisionPolys, b.id, true);

  // Low rustic ivy/shrub domes hugging the outer SW meadow side of wallStreetLeft before the crucero
  const leftIvyRng = (seed) => {
    const x = Math.sin(seed * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  for (let i = 3; i < 6; i++) {
    const pA = wallStreetLeft[i];
    const pB = wallStreetLeft[i + 1];
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.1) continue;
    // Outward SW normal (toward meadow, away from road)
    const outX = dz / segLen;
    const outZ = -dx / segLen;
    const clusters = Math.max(3, Math.round(segLen * 0.7));
    for (let s = 0; s < clusters; s++) {
      const t = (s + 0.5) / clusters;
      const sx = pA[0] + dx * t + outX * 0.45;
      const sz = pA[1] + dz * t + outZ * 0.45;
      const sg = getElevation(sx, sz);
      for (let k = 0; k < 2; k++) {
        const seed = 2600 + i * 31 + s * 7 + k;
        const r1 = leftIvyRng(seed);
        const r2 = leftIvyRng(seed + 11);
        const r3 = leftIvyRng(seed + 23);
        const dome = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.32 + r1 * 0.22, 1),
          (s + k) % 3 === 0 ? materials.c27IvyRust : materials.c27IvyGreen
        );
        dome.scale.set(1.18 + r2 * 0.4, 0.62 + r3 * 0.28, 0.85 + r1 * 0.25);
        dome.position.set(
          sx + (r2 - 0.5) * 0.45,
          sg + 0.70 + r3 * 0.30,
          sz + (r1 - 0.5) * 0.45
        );
        dome.rotation.set(r1 * 0.5, r2 * Math.PI, r3 * 0.5);
        dome.castShadow = true;
        dome.receiveShadow = true;
        group.add(dome);
      }
    }
  }

  // Relocated stone wayside cross (crucero) halfway along the lane on the left (SW/South) side
  const crossX = 30.45;
  const crossZ = -88.10;
  const crossG = getElevation(crossX, crossZ);
  const crossPedMat = new THREE.MeshStandardMaterial({
    map: materials.c27ChurchStone.map,
    bumpMap: materials.c27ChurchStone.bumpMap,
    bumpScale: 0.13,
    roughness: 0.92,
    metalness: 0.02,
  });
  const crucero = new THREE.Group();
  crucero.position.set(crossX, crossG, crossZ);
  crucero.rotation.y = Math.PI * 0.22;
  const pedGeo = new THREE.CylinderGeometry(0.24, 0.58, 0.90, 10);
  const pedUv = pedGeo.attributes.uv;
  for (let i = 0; i < pedUv.count; i++) pedUv.setXY(i, pedUv.getX(i) * 1.4, pedUv.getY(i) * 0.6);
  pedUv.needsUpdate = true;
  const ped = new THREE.Mesh(pedGeo, crossPedMat);
  ped.position.y = 0.23; // buried ~0.22 m into street grade
  ped.castShadow = true;
  ped.receiveShadow = true;
  crucero.add(ped);
  // Tapered octagonal rough-stone monolith shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.145, 1.82, 8), materials.c27CutStone);
  shaft.position.y = 0.68 + 0.91;
  shaft.castShadow = true;
  crucero.add(shaft);
  const capCross = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.10, 0.26), materials.c27CutStone);
  capCross.position.y = 2.52;
  crucero.add(capCross);
  // Slender wrought-iron cross with tiny diagonal corner struts
  const ironV = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.80, 0.042), materials.iron);
  ironV.position.y = 2.95;
  crucero.add(ironV);
  const ironH = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.042, 0.042), materials.iron);
  ironH.position.y = 3.09;
  crucero.add(ironH);
  for (const sx of [-1, 1]) {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.022), materials.iron);
    strut.position.set(sx * 0.065, 3.025, 0);
    strut.rotation.z = sx * (Math.PI / 4);
    crucero.add(strut);
  }
  group.add(crucero);
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [crossX - 0.42, crossZ - 0.42],
      [crossX + 0.42, crossZ - 0.42],
      [crossX + 0.42, crossZ + 0.42],
      [crossX - 0.42, crossZ + 0.42],
    ],
    holes: [],
  });

  // Square capped stone end pillar at C-26 West garden entrance
  const pilX = 50.66;
  const pilZ = -75.1;
  const pilG = getElevation(pilX, pilZ);
  addBox(group, 0.6, 1.85, 0.6, wallDryStoneMat, pilX, pilG + 0.28, pilZ, true, true);
  addBox(group, 0.72, 0.12, 0.72, materials.lintelStone, pilX, pilG + 1.24, pilZ, true, true);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 12.6,
    customFocus: {
      x: 52.8,
      z: -66.8,
      lookX: 57.7,
      lookZ: -73.5,
      pitch: 0.04,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (piedra gris-azulada, tejado con gran voladizo Este, balconera de forja, carteles de madera, porchete, camino amurallado a ambos lados y crucero hacia la iglesia)',
  };
}
