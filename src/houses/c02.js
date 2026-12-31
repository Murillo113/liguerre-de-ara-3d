import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
  addUnifiedGableRoof,
  addFlatWingRoofCap,
} from './helpers.js';

/**
 * Deterministic pseudo-random helper for repeatable foliage/ivy placement.
 */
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
function buildCoonsTerrainSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffset, getElevation, mat, uvScale) {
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
      const off = typeof yOffset === 'function' ? yOffset(x, z) : yOffset;
      const y = getElevation(x, z) + off;
      verts.push(x, y, z);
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

function makeWalkQuad(ring, heightAt, alwaysSnap = false) {
  return {
    ring,
    minX: Math.min(...ring.map((p) => p[0])),
    maxX: Math.max(...ring.map((p) => p[0])),
    minZ: Math.min(...ring.map((p) => p[1])),
    maxZ: Math.max(...ring.map((p) => p[1])),
    heightAt,
    alwaysSnap,
  };
}

/**
 * Vertical retaining wall quad with independent top heights topY1/topY2 and outward normal matching buildWallQuad.
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileMeters = 3.0) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const maxU = len / tileMeters;
  const v1 = (topY1 - baseY) / tileMeters;
  const v2 = (topY2 - baseY) / tileMeters;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        x1, baseY, z1,
        x1, topY1, z1,
        x2, topY2, z2,
        x1, baseY, z1,
        x2, topY2, z2,
        x2, baseY, z2,
      ],
      3
    )
  );
  geom.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        0, 0,
        0, v1,
        maxU, v2,
        0, 0,
        maxU, v2,
        maxU, 0,
      ],
      2
    )
  );
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a terrain/ramp-following black wrought-iron railing along 3D polyline points [x, y, z]
 * with square posts, finial caps, sloped top/bottom rails, vertical pickets, and jumpable collision strips.
 */
function addRampBlackRailing(parent, pts3D, height, mat, collisionPolys, buildingId) {
  const addBar = (pA, pB, h, thick) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = vB.clone().sub(vA);
    const horiz = Math.hypot(dir.x, dir.z);
    const len = dir.length();
    if (len < 0.03) return;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), mat);
    mesh.position.copy(vA).addScaledVector(dir, 0.5);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = Math.atan2(-dir.z, dir.x);
    mesh.rotation.z = Math.atan2(dir.y, horiz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
  };

  for (let sIdx = 0; sIdx < pts3D.length - 1; sIdx++) {
    const a = pts3D[sIdx];
    const bPt = pts3D[sIdx + 1];
    const dx = bPt[0] - a[0];
    const dy = bPt[1] - a[1];
    const dz = bPt[2] - a[2];
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.04) continue;

    // Jumpable thin collision strip along railing segment
    const nx = (-dz / segLen) * 0.10;
    const nz = (dx / segLen) * 0.10;
    registerCollisionPoly(
      collisionPolys,
      buildingId,
      {
        exterior: [
          [a[0] + nx, a[2] + nz],
          [bPt[0] + nx, bPt[2] + nz],
          [bPt[0] - nx, bPt[2] - nz],
          [a[0] - nx, a[2] - nz],
        ],
        holes: [],
      },
      { jumpable: true }
    );

    // Sloped top and bottom rails
    addBar([a[0], a[1] + height, a[2]], [bPt[0], bPt[1] + height, bPt[2]], 0.040, 0.046);
    addBar([a[0], a[1] + 0.12, a[2]], [bPt[0], bPt[1] + 0.12, bPt[2]], 0.032, 0.036);

    // Vertical square posts spaced ~1.65 m plus endpoints with subtle cap finials
    const numBays = Math.max(1, Math.round(segLen / 1.65));
    for (let k = 0; k <= numBays; k++) {
      if (sIdx > 0 && k === 0) continue; // avoid duplicate corner post
      const t = k / numBays;
      const px = a[0] + dx * t;
      const py = a[1] + dy * t;
      const pz = a[2] + dz * t;
      addBox(parent, 0.055, height + 0.06, 0.055, mat, px, py + (height + 0.06) * 0.5 - 0.03, pz, true, true);
      addBox(parent, 0.075, 0.024, 0.075, mat, px, py + height + 0.042, pz, true, true);
    }

    // Closely spaced vertical pickets (~0.14 m)
    const picketCount = Math.max(2, Math.floor(segLen / 0.14));
    const picketH = height - 0.14;
    for (let k = 1; k < picketCount; k++) {
      const t = k / picketCount;
      const px = a[0] + dx * t;
      const py = a[1] + dy * t;
      const pz = a[2] + dz * t;
      addBox(parent, 0.018, picketH, 0.018, mat, px, py + 0.12 + picketH * 0.5, pz, false, true);
    }
  }
}

/**
 * Merges 3 angled planes into a single volumetric alpha-cutout foliage cluster geometry.
 */
function createVolumetricCardGeo(includeTilt = true) {
  const planes = [];
  const p1 = new THREE.PlaneGeometry(1, 1);
  planes.push(p1);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.44);
  planes.push(p2);
  if (includeTilt) {
    const p3 = new THREE.PlaneGeometry(0.95, 0.95);
    p3.rotateX(Math.PI * 0.36);
    p3.rotateY(Math.PI * 0.22);
    planes.push(p3);
  }
  let totalVerts = 0;
  for (const g of planes) totalVerts += g.toNonIndexed().attributes.position.count;
  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  let o3 = 0;
  let o2 = 0;
  for (const g of planes) {
    const ng = g.toNonIndexed();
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

/**
 * Adds a tapered wooden tree limb oriented cleanly from p0 to p1.
 */
function addBranchSegment(parent, p0, p1, rBot, rTop, mat) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = v1.clone().sub(v0);
  const len = dir.length();
  if (len < 0.05) return;
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, 7);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(v0).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Adds a single belly-bowed wrought-iron baluster curving outward ~0.09 m at waist height.
 */
function addC02BellyBaluster(parent, x, baseY, railH, frontZ, mat, outDir = 'z') {
  const bellyOut = 0.09;
  const segs = [
    [0.0, 0.0, 0.24, bellyOut * 0.85],
    [0.24, bellyOut * 0.85, 0.54, bellyOut],
    [0.54, bellyOut, 0.82, bellyOut * 0.45],
    [0.82, bellyOut * 0.45, 1.0, 0.0],
  ];
  for (const [f0, o0, f1, o1] of segs) {
    const y0 = baseY + f0 * railH;
    const y1 = baseY + f1 * railH;
    const dy = y1 - y0;
    const dO = o1 - o0;
    const len = Math.hypot(dy, dO);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.018, len + 0.008, 0.018), mat);
    const midY = (y0 + y1) * 0.5;
    const midO = (o0 + o1) * 0.5;
    if (outDir === 'z') {
      bar.position.set(x, midY, frontZ + midO);
      bar.rotation.x = Math.atan2(dO, dy);
    } else {
      bar.position.set(x + (outDir === 'x+' ? midO : -midO), midY, frontZ);
      bar.rotation.z = (outDir === 'x+' ? -1 : 1) * Math.atan2(dO, dy);
    }
    parent.add(bar);
  }
}

/**
 * Builds a belly-bowed Pyrenean wrought-iron balcony with stone slab at local y = 0,
 * stepped stone corbels underneath, and curved front/side iron balusters.
 */
function buildC02BellyBalcony(holder, slabW, slabD, numCorbels, materials) {
  addBox(holder, slabW, 0.12, slabD, materials.lintelStone, 0, -0.06, slabD * 0.5 + 0.02, true, true);
  for (let i = 0; i < numCorbels; i++) {
    const t = numCorbels === 1 ? 0.5 : i / (numCorbels - 1);
    const cx = (t - 0.5) * (slabW - 0.42);
    addBox(holder, 0.16, 0.10, slabD * 0.85, materials.lintelStone, cx, -0.16, slabD * 0.42, true);
    addBox(holder, 0.14, 0.10, slabD * 0.62, materials.lintelStone, cx, -0.26, slabD * 0.31, true);
    addBox(holder, 0.13, 0.09, slabD * 0.4, materials.lintelStone, cx, -0.35, slabD * 0.2, true);
  }

  const railH = 0.94;
  const fz = slabD - 0.04;
  const rw = slabW - 0.08;
  addBox(holder, rw, 0.036, 0.036, materials.iron, 0, railH, fz);
  addBox(holder, rw, 0.022, 0.022, materials.iron, 0, railH - 0.16, fz + 0.036);
  addBox(holder, rw, 0.026, 0.026, materials.iron, 0, 0.22, fz + 0.075);
  addBox(holder, rw, 0.03, 0.03, materials.iron, 0, 0.04, fz);

  const numBars = Math.max(9, Math.round(rw * 6.5));
  for (let i = 0; i < numBars; i++) {
    const bx = (i / (numBars - 1) - 0.5) * (rw - 0.06);
    addC02BellyBaluster(holder, bx, 0.02, railH - 0.02, fz, materials.iron, 'z');
    if (i < numBars - 1 && i % 2 === 0) {
      const mx = bx + (rw - 0.06) / ((numBars - 1) * 2);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.008, 5, 10), materials.iron);
      ring.position.set(mx, 0.13, fz + 0.045);
      holder.add(ring);
    }
  }

  for (const sgn of [-1, 1]) {
    const sx = sgn * (rw * 0.5 - 0.01);
    const outDir = sgn > 0 ? 'x+' : 'x-';
    addBox(holder, 0.03, 0.034, slabD - 0.06, materials.iron, sx, railH, slabD * 0.5 + 0.01);
    addBox(holder, 0.026, 0.026, slabD - 0.06, materials.iron, sx, 0.04, slabD * 0.5 + 0.01);
    for (let j = 0; j < 4; j++) {
      const bz = 0.12 + (j / 3) * (slabD - 0.2);
      addC02BellyBaluster(holder, sx, 0.02, railH - 0.02, bz, materials.iron, outDir);
    }
  }
}

/**
 * Builds a window framed by alternating grey dressed-stone blocks on jambs & lintel,
 * projecting stone sill, wooden casing, dark glass, optional vertical mullions,
 * and optional wrought-iron antepecho railing.
 */
function addC02StoneWindow(holder, w, h, frameMat, glassMat, stoneBlockMat, ironMat, options = {}) {
  const {
    mullions = 0,
    hasAntepecho = false,
    backZ = 0,
    sillMat = stoneBlockMat,
    includeSill = true,
  } = options;
  const jambD = 0.09 - backZ;
  const jambMidZ = (0.09 + backZ) * 0.5;
  const numCourses = Math.max(3, Math.round(h / 0.28));
  const cH = h / numCourses;

  // Alternating dressed stone jamb blocks
  for (let i = 0; i < numCourses; i++) {
    const cy = -h * 0.5 + (i + 0.5) * cH;
    const bw = i % 2 === 0 ? 0.19 : 0.13;
    const blockH = cH - 0.012;
    addBox(holder, bw, blockH, jambD, stoneBlockMat, -w * 0.5 - bw * 0.5 + 0.01, cy, jambMidZ, true);
    addBox(holder, bw, blockH, jambD, stoneBlockMat, w * 0.5 + bw * 0.5 - 0.01, cy, jambMidZ, true);
  }
  // Stone lintel & projecting sill
  addBox(holder, w + 0.42, 0.18, jambD + 0.02, sillMat, 0, h * 0.5 + 0.09, jambMidZ + 0.01, true);
  if (includeSill) {
    addBox(holder, w + 0.34, 0.10, jambD + 0.10, sillMat, 0, -h * 0.5 - 0.05, jambMidZ + 0.05, true);
  }

  // Wooden frame backing + recessed dark glass
  const frameD = 0.05 - backZ;
  addBox(holder, w, h, frameD, frameMat, 0, 0, (0.05 + backZ) * 0.5);
  const innerW = w - 0.14;
  const innerH = h - 0.14;
  addBox(holder, innerW, innerH, 0.035, glassMat, 0, 0, 0.048);

  if (mullions > 0) {
    for (let m = 1; m <= mullions; m++) {
      const mx = ((m / (mullions + 1)) - 0.5) * innerW;
      addBox(holder, 0.045, innerH, 0.045, frameMat, mx, 0, 0.06);
    }
  }

  if (hasAntepecho) {
    const rH = Math.min(0.68, h * 0.38);
    const rBot = -h * 0.5 + 0.04;
    const rZ = 0.13;
    addBox(holder, w + 0.06, 0.032, 0.032, ironMat, 0, rBot + rH, rZ);
    addBox(holder, w + 0.06, 0.026, 0.026, ironMat, 0, rBot + 0.04, rZ);
    const bars = Math.max(5, Math.round(w * 6));
    for (let b = 0; b < bars; b++) {
      const bx = ((b / (bars - 1)) - 0.5) * (w - 0.06);
      addBox(holder, 0.02, rH, 0.02, ironMat, bx, rBot + rH * 0.5, rZ);
    }
  }
}

/**
 * Adds a simple stone-framed dark-wood window to rear stone walls.
 */
function decorateC02RearWindowRow(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 4.5) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);
  const cols = len > 12 ? 4 : Math.max(1, Math.floor((len - 1.5) / 4.2));

  for (let f = 1; f < Math.min(floors, 2); f++) {
    const wy = eGroundY + f * 3.05 + 0.55;
    if (wy + 0.9 > wallTopY) continue;
    for (let c = 0; c < cols; c++) {
      const t = (c + 1) / (cols + 1);
      const h = new THREE.Group();
      h.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      h.rotation.y = yaw;
      addBox(h, 1.0, 1.38, 0.08, materials.lintelStone, 0, 0, 0.03);
      addBox(h, 0.76, 1.12, 0.05, materials.c02DarkWood, 0, 0, 0.055);
      addBox(h, 0.6, 0.94, 0.04, materials.darkGlass, 0, 0, 0.072);
      decGroup.add(h);
    }
  }
}

/**
 * Builds an extruded segmental arch beam spanning between x0 and x1 at bottom y0..top y1.
 */
function addSegmentalArchBeam(parent, spanW, riseH, sideH, thickness, mat, x, y, z) {
  const half = spanW * 0.5;
  const sh = new THREE.Shape();
  sh.moveTo(-half, 0);
  sh.quadraticCurveTo(0, riseH * 2.0, half, 0);
  sh.lineTo(half, sideH);
  sh.lineTo(-half, sideH);
  sh.closePath();

  const geo = new THREE.ExtrudeGeometry(sh, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 16,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z - thickness * 0.5);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a slate-blue dormer (buhardilla) with pitched beige-terracotta clay tile roof
 * embedded solidly into the South slope of C-02's main roof.
 */
function addC02Dormer(group, mainOBB, uOffset, eaveY, ridgeH, roofMat, slateMat, materials, fYaw) {
  const vFront = -mainOBB.lenV * 0.5 + 1.05;
  const vBack = -0.5;
  const bodyDepth = vBack - vFront;
  const vMid = (vFront + vBack) * 0.5;
  const bodyW = 1.48;
  const bodyBotY = eaveY + 0.05;
  const dEaveY = eaveY + 1.72;
  const dPeakY = eaveY + Math.min(ridgeH - 0.52, 2.48);
  const bodyH = dEaveY - bodyBotY;

  const dg = new THREE.Group();
  dg.position.set(
    mainOBB.cx + uOffset * mainOBB.ux + vMid * mainOBB.vx,
    0,
    mainOBB.cz + uOffset * mainOBB.uz + vMid * mainOBB.vz
  );
  dg.rotation.y = fYaw;
  const fz = bodyDepth * 0.5;

  // Slate-blue plaster dormer body buried into roof slope
  addBox(dg, bodyW, bodyH, bodyDepth, slateMat, 0, bodyBotY + bodyH * 0.5, 0, true, true);

  // Square dark recessed window + rolled shutter box
  const winW = 0.96;
  const winH = 0.92;
  const winY = eaveY + 1.12;
  addBox(dg, winW + 0.14, winH + 0.14, 0.08, materials.c02DarkWood, 0, winY, fz + 0.03);
  addBox(dg, winW, winH, 0.06, materials.darkGlass, 0, winY, fz + 0.06);
  addBox(dg, winW, 0.18, 0.07, materials.c02DarkWood, 0, winY + winH * 0.5 - 0.09, fz + 0.072);

  // Triangular slate-blue gable pediment
  const gShape = new THREE.Shape();
  gShape.moveTo(-bodyW * 0.5 - 0.02, dEaveY - 0.03);
  gShape.lineTo(bodyW * 0.5 + 0.02, dEaveY - 0.03);
  gShape.lineTo(0, dPeakY);
  gShape.closePath();
  const gMat = slateMat.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(new THREE.ShapeGeometry(gShape), gMat);
  gMesh.position.z = fz + 0.04;
  gMesh.castShadow = true;
  dg.add(gMesh);

  // Mini pitched clay-tile roof with crisp overhang
  const rHalfW = bodyW * 0.5 + 0.28;
  const zF = fz + 0.34;
  const zB = -bodyDepth * 0.5 - 0.12;
  const rEaveY = dEaveY - 0.08;
  const rGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    -rHalfW, rEaveY, zB, -rHalfW, rEaveY, zF, 0, dPeakY + 0.06, zF,
    -rHalfW, rEaveY, zB, 0, dPeakY + 0.06, zF, 0, dPeakY + 0.06, zB,
    rHalfW, rEaveY, zF, rHalfW, rEaveY, zB, 0, dPeakY + 0.06, zB,
    rHalfW, rEaveY, zF, 0, dPeakY + 0.06, zB, 0, dPeakY + 0.06, zF,
  ]);
  const rUv = new Float32Array([
    0, 0, 1.0, 0, 1.0, 0.55,
    0, 0, 1.0, 0.55, 0, 0.55,
    0, 0, 1.0, 0, 1.0, 0.55,
    0, 0, 1.0, 0.55, 0, 0.55,
  ]);
  rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  rGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
  rGeo.computeVertexNormals();
  const mRoofMat = roofMat.clone();
  mRoofMat.side = THREE.DoubleSide;
  const rMesh = new THREE.Mesh(rGeo, mRoofMat);
  rMesh.castShadow = true;
  rMesh.receiveShadow = true;
  dg.add(rMesh);

  // Dark ridge beam & slanted trim
  const ridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, zF - zB + 0.08, 6),
    materials.iron
  );
  ridge.rotation.x = Math.PI / 2;
  ridge.position.set(0, dPeakY + 0.09, (zF + zB) * 0.5);
  dg.add(ridge);

  group.add(dg);
}

/**
 * Builds a unified clay-tile gable roof with distinct East (golden-ochre) and West (stone)
 * gable end triangles.
 */
function addC02MainRoof(group, obb, eaveY, ridgeH, roofMat, eastGableMat, westGableMat, materials) {
  const eave = 0.55;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.14);
  const a1 = pt(+halfL, -halfW, eaveY - 0.14);
  const b0 = pt(-halfL, +halfW, eaveY - 0.14);
  const b1 = pt(+halfL, +halfW, eaveY - 0.14);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.14);
  const roofU = (halfL * 2) / 3.0;
  const roofV = slopeLen / 2.4;

  const roofGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    ...a0, ...a1, ...r1,
    ...a0, ...r1, ...r0,
    ...b1, ...b0, ...r0,
    ...b1, ...r0, ...r1,
  ]);
  const rUv = new Float32Array([
    0, 0, roofU, 0, roofU, roofV,
    0, 0, roofU, roofV, 0, roofV,
    0, 0, roofU, 0, roofU, roofV,
    0, 0, roofU, roofV, 0, roofV,
  ]);
  roofGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  roofGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
  roofGeo.computeVertexNormals();
  const mat = roofMat.clone();
  mat.side = THREE.DoubleSide;
  const roofMesh = new THREE.Mesh(roofGeo, mat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Ridge beam cap
  const ridgeGeo = new THREE.CylinderGeometry(0.11, 0.11, halfL * 2 + 0.12, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, materials.c02DarkWood);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.05, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // West (-u) gable triangle in Sobrarbe stone
  const gL = obb.lenU * 0.5 - 0.02;
  const gW = obb.lenV * 0.5;
  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        ...pt(-gL, +gW, eaveY),
        ...pt(-gL, -gW, eaveY),
        ...pt(-gL, 0, eaveY + ridgeH),
      ]),
      3
    )
  );
  wGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5]), 2));
  wGeo.computeVertexNormals();
  const wMat = westGableMat.clone();
  wMat.side = THREE.DoubleSide;
  const wMesh = new THREE.Mesh(wGeo, wMat);
  wMesh.castShadow = true;
  wMesh.receiveShadow = true;
  group.add(wMesh);

  // East (+u) gable triangle in warm golden-ochre stucco
  const eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        ...pt(+gL, -gW, eaveY),
        ...pt(+gL, +gW, eaveY),
        ...pt(+gL, 0, eaveY + ridgeH),
      ]),
      3
    )
  );
  eGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5]), 2));
  eGeo.computeVertexNormals();
  const eMat = eastGableMat.clone();
  eMat.side = THREE.DoubleSide;
  const eMesh = new THREE.Mesh(eGeo, eMat);
  eMesh.castShadow = true;
  eMesh.receiveShadow = true;
  group.add(eMesh);

  // Front rain gutter
  const gPos = pt(0, -(halfW - 0.04), eaveY - 0.16);
  const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, halfL * 2, 8), materials.iron);
  gutter.rotation.z = Math.PI / 2;
  gutter.rotation.y = Math.atan2(-obb.uz, obb.ux);
  gutter.position.set(...gPos);
  group.add(gutter);
}

/**
 * Adds a vintage black wall lantern with warm glowing glass + point light.
 */
function addC02WallLantern(parent, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.05, 0.28, 0.05, materials.iron, 0, -0.04, 0.03);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, 0, 0.06, armLen * 0.5);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.03), materials.iron);
  brace.position.set(0, -0.03, armLen * 0.36);
  brace.rotation.x = 0.72;
  lamp.add(brace);

  const hz = armLen - 0.04;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.15, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.0, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.23, 0.17), glassMat);
  glass.position.set(0, -0.16, hz);
  lamp.add(glass);

  const light = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
  light.position.set(0, -0.2, hz + 0.16);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a simple wrought-iron patio chair.
 */
function addPatioChair(parent, x, y, z, rotY, mat) {
  const c = new THREE.Group();
  c.position.set(x, y, z);
  c.rotation.y = rotY;
  addBox(c, 0.42, 0.035, 0.4, mat, 0, 0.44, 0);
  addBox(c, 0.42, 0.38, 0.035, mat, 0, 0.65, -0.18);
  for (const lx of [-0.18, 0.18]) {
    for (const lz of [-0.17, 0.17]) {
      addBox(c, 0.03, 0.44, 0.03, mat, lx, 0.22, lz);
    }
  }
  parent.add(c);
}

/**
 * Parcela C-02 (C/ Única, nº 7): casona pirenaica con doble galería porticada de 5 arcos
 * (columnas de piedra abajo, madera y enfoscado gris pizarra arriba con 5 cartelas),
 * 5 buhardillas, fachada lateral Este ocre-dorada con parra/enredadera y farol SE,
 * murete de jardín delantero con hiedra y flores, y borda izquierda de piedra
 * con portón de madera y GRAN MANTO DE HIEDRA verde (SIN montón de madera ni coches).
 */
export function buildHouseC02(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));
  const part5 = b.parts.find((p) => p.id.endsWith('_part5'));
  const part6 = b.parts.find((p) => p.id.endsWith('_part6')) || b.parts[0];
  const part7 = b.parts.find((p) => p.id.endsWith('_part7'));

  // Shared materials
  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c02Stone.map,
    bumpMap: materials.c02Stone.bumpMap,
    bumpScale: 0.12,
    roughness: 0.92,
    metalness: 0.02,
  });
  const slateMat = new THREE.MeshStandardMaterial({
    map: materials.c02SlatePlaster.map,
    bumpMap: materials.c02SlatePlaster.bumpMap,
    bumpScale: 0.06,
    roughness: 0.88,
    metalness: 0.02,
  });
  const eastOchreMat = new THREE.MeshStandardMaterial({
    map: materials.c02EastOchre.map,
    bumpMap: materials.c02EastOchre.bumpMap,
    bumpScale: 0.05,
    roughness: 0.88,
    metalness: 0.01,
  });
  const westOchreMat = new THREE.MeshStandardMaterial({
    map: materials.c02WestOchre.map,
    bumpMap: materials.c02WestOchre.bumpMap,
    bumpScale: 0.05,
    roughness: 0.88,
    metalness: 0.01,
  });
  const mainRoofMat = createRoofMaterial(materials.c02TileRoof, 1.0, 1.0);
  const slateRoofMat = createRoofMaterial(materials.roofs[0], 1.0, 1.0);

  // Locate main house inner South wall (part6 e0, ~18.11 m, nz > 0.7)
  let frontIdx = -1;
  let frontLen = -1;
  for (let i = 0; i < part6.exterior.length; i++) {
    const p1 = part6.exterior[i];
    const p2 = part6.exterior[(i + 1) % part6.exterior.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz);
    const nz = -dx / (len || 1);
    if (nz > 0.7 && len > frontLen) {
      frontLen = len;
      frontIdx = i;
    }
  }
  const fp1 = part6.exterior[frontIdx]; // SE/East end (viewer's RIGHT, s=1)
  const fp2 = part6.exterior[(frontIdx + 1) % part6.exterior.length]; // SW/West end (viewer's LEFT, s=0)
  const fnx = (fp2[1] - fp1[1]) / frontLen;
  const fnz = -(fp2[0] - fp1[0]) / frontLen;

  const porchFloorY = 10.58;
  const galleryDeckY = 13.78;
  const unifiedEaveY = 17.28;
  const mainMinG = Math.min(
    ...[part5, part6].filter(Boolean).flatMap((p) => p.exterior.map(([x, z]) => getElevation(x, z)))
  );
  const mainBaseY = mainMinG - 3.6;
  buildingMaxY = Math.max(buildingMaxY, unifiedEaveY);

  // Register collision polygons for main house + gallery (part5, part6, part7)
  for (const p of [part5, part6, part7].filter(Boolean)) {
    registerCollisionPoly(collisionPolys, b.id, p);
  }

  // --- MAIN HOUSE WALLS (part6 & part5 — part7 stays open for real 3D double gallery!) ---
  for (const part of [part6, part5].filter(Boolean)) {
    const ext = part.exterior;
    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFrontInner = part === part6 && i === frontIdx;
      const isEastOchre =
        (part === part6 && (i === 3 || i === 4)) ||
        (part === part5 && i === 3);
      const isWestOchre = (part === part6 && i === 1) || (part === part5 && i === 1);
      const isNorthPlaster = part === part5 && i === 2;
      const isSeam = (part === part6 && i === 2) || (part === part5 && i === 0);

      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      let mesh;
      if (isFrontInner) {
        // Lower stone wall inside arcade + upper luminous cream wall behind upper gallery
        const lowGeo = buildWallQuad(p1, p2, mainBaseY, galleryDeckY, 3.4, false);
        mesh = new THREE.Mesh(lowGeo, stoneMat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { buildingId: b.id, wallKey, isMainFacade: true };
        group.add(mesh);
        clickableMeshes.push(mesh);

        const upGeo = buildWallQuad(p1, p2, galleryDeckY, unifiedEaveY, 3.4, false);
        const upMesh = new THREE.Mesh(upGeo, materials.c02GalleryCream);
        upMesh.castShadow = true;
        upMesh.receiveShadow = true;
        upMesh.userData = { buildingId: b.id, wallKey, isMainFacade: true };
        group.add(upMesh);
        clickableMeshes.push(upMesh);
      } else {
        const wMat = isEastOchre ? eastOchreMat : isWestOchre ? westOchreMat : isNorthPlaster ? materials.c02GalleryCream : stoneMat;
        const wGeo = buildWallQuad(p1, p2, mainBaseY, unifiedEaveY, 3.5, false);
        mesh = new THREE.Mesh(wGeo, wMat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
        group.add(mesh);
        clickableMeshes.push(mesh);
      }

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, unifiedEaveY, 3.5, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontInner };
      if (!isFrontInner && !isEastOchre && !isWestOchre && !isNorthPlaster && !isSeam && edgeLen >= 4.5) {
        const eG = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        decorateC02RearWindowRow(decGroup, p1, p2, eG, unifiedEaveY, 2, materials);
      }
      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isFrontInner
          ? `Fachada principal (Sur) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: unifiedEaveY - (midGroundY - 0.15),
        midX,
        midZ,
        midGroundY,
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      };
      wallsMap.set(wallKey, wallInfo);
      if (isFrontInner) mainFacadeInfo = wallInfo;
    }
  }

  // --- DOUBLE 5-ARCH GALLERY & ARCADE (part6 e0, depthOut 0..1.34m) ---
  const frontDec = mainFacadeInfo.decGroup;
  const { fYaw, placeOnFacade } = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);
  const colS = [0.205, 0.4, 0.6, 0.795];
  const bayS = [0.115, 0.302, 0.5, 0.698, 0.885];
  const arcadeZ = 1.18;

  // Ground-floor porch slab & upper gallery deck + ceiling
  const pFloorH = placeOnFacade(0.5, porchFloorY - 0.75, 0.68);
  addBox(pFloorH, frontLen + 0.12, 1.5, 1.48, materials.lintelStone, 0, 0, 0, false, true);
  frontDec.add(pFloorH);

  const deckH = placeOnFacade(0.5, galleryDeckY, 0.68);
  addBox(deckH, frontLen + 0.16, 0.24, 1.48, stoneMat, 0, 0, 0, true, true);
  frontDec.add(deckH);

  const ceilH = placeOnFacade(0.5, unifiedEaveY - 0.12, 0.68);
  addBox(ceilH, frontLen + 0.16, 0.14, 1.46, materials.c02GalleryCream, 0, 0, 0);
  frontDec.add(ceilH);

  // Left (West) and Right (East) corner stone piers framing the double gallery
  const leftPierH = placeOnFacade(0.025, (porchFloorY + galleryDeckY) * 0.5, arcadeZ * 0.5 + 0.08);
  addBox(leftPierH, 0.92, galleryDeckY - porchFloorY + 0.1, arcadeZ + 0.18, stoneMat, 0, 0, 0, true, true);
  frontDec.add(leftPierH);

  const leftUpPierH = placeOnFacade(0.025, (galleryDeckY + unifiedEaveY) * 0.5, arcadeZ * 0.5 + 0.08);
  addBox(leftUpPierH, 0.88, unifiedEaveY - galleryDeckY, 0.42, slateMat, 0, 0, arcadeZ * 0.5 - 0.08, true, true);
  frontDec.add(leftUpPierH);

  // Wide right (East) stone corner pier climbing full height up to upper slate arch frieze
  const rightPierH = placeOnFacade(0.972, (porchFloorY + unifiedEaveY - 1.35) * 0.5, arcadeZ * 0.5 + 0.1);
  addBox(
    rightPierH,
    1.08,
    unifiedEaveY - 1.35 - porchFloorY,
    arcadeZ + 0.2,
    stoneMat,
    0,
    0,
    0,
    true,
    true
  );
  // Subtle ribbed slate upper cap above stone corner pier + vertical grey downspout
  addBox(rightPierH, 1.08, 1.35, 0.34, slateMat, 0, (unifiedEaveY - porchFloorY - 1.35) * 0.5, arcadeZ * 0.5 - 0.04, true);
  const downspout = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, unifiedEaveY - porchFloorY, 8),
    materials.iron
  );
  downspout.position.set(0.42, 0.68, arcadeZ * 0.5 + 0.14);
  rightPierH.add(downspout);
  frontDec.add(rightPierH);

  // 4 cylindrical lower stone columns + 4 slender upper dark-wood posts
  for (let idx = 0; idx < colS.length; idx++) {
    const cs = colS[idx];
    const lColH = placeOnFacade(cs, porchFloorY, arcadeZ);
    addBox(lColH, 0.52, 0.18, 0.52, materials.lintelStone, 0, 0.09, 0, true);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 2.02, 12), stoneMat);
    shaft.position.y = 1.19;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    lColH.add(shaft);
    addBox(lColH, 0.5, 0.16, 0.5, materials.lintelStone, 0, 2.28, 0, true);
    // Tiny light stone shield plaque above central two columns
    if (idx === 1 || idx === 2) {
      addBox(lColH, 0.26, 0.28, 0.06, materials.c02GalleryCream, 0, 2.95, 0.19);
    }
    frontDec.add(lColH);

    // Upper slender dark timber post + capital corbel
    const uPostH = placeOnFacade(cs, galleryDeckY + 0.12, arcadeZ);
    const woodPost = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.98, 10), materials.c02DarkWood);
    woodPost.position.y = 0.99;
    woodPost.castShadow = true;
    uPostH.add(woodPost);
    addBox(uPostH, 0.34, 0.14, 0.22, materials.c02DarkWood, 0, 1.98, 0, true);
    frontDec.add(uPostH);
  }

  // Lower 5 stone segmental arches & upper 5 slate-blue plaster arches + terracotta spandrel plaques
  const pierBounds = [0.045, ...colS, 0.955];
  for (let bIdx = 0; bIdx < 5; bIdx++) {
    const sA = pierBounds[bIdx];
    const sB = pierBounds[bIdx + 1];
    const sMid = (sA + sB) * 0.5;
    const spanW = (sB - sA) * frontLen + 0.08;

    // Lower stone arch beam (springing from column capitals up to deck)
    const lArchH = placeOnFacade(sMid, porchFloorY + 2.34, arcadeZ);
    addSegmentalArchBeam(lArchH, spanW, 0.22, 0.86, 0.34, stoneMat, 0, 0, 0);
    frontDec.add(lArchH);

    // Upper slate-blue plaster arch frieze + centered terracotta plaque
    const uArchH = placeOnFacade(sMid, galleryDeckY + 2.02, arcadeZ);
    addSegmentalArchBeam(uArchH, spanW + 0.02, 0.28, 1.48, 0.28, slateMat, 0, 0, 0);
    // Terracotta-mahogany rectangular spandrel plaque
    addBox(uArchH, 1.12, 0.24, 0.05, materials.c02SpandrelPlaque, 0, 1.06, 0.155);
    frontDec.add(uArchH);

    // Continuous ornate wrought-iron upper gallery railing + red geranium planter boxes
    const railHld = placeOnFacade(sMid, galleryDeckY + 0.12, arcadeZ + 0.02);
    const rw = spanW - 0.16;
    const rH = 0.96;
    addBox(railHld, rw, 0.038, 0.038, materials.iron, 0, rH, 0);
    addBox(railHld, rw, 0.03, 0.03, materials.iron, 0, 0.1, 0);
    const nBars = Math.max(9, Math.round(rw * 4.5));
    for (let k = 0; k < nBars; k++) {
      const bx = ((k / (nBars - 1)) - 0.5) * (rw - 0.08);
      addBox(railHld, 0.02, rH, 0.02, materials.iron, bx, rH * 0.5, 0);
      if (k % 2 === 1 && k < nBars - 1) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.011, 6, 10), materials.iron);
        ring.position.set(bx, 0.24, 0);
        railHld.add(ring);
      }
    }
    // Red geranium flower boxes on bays 0..3
    if (bIdx < 4) {
      for (const fx of [-rw * 0.24, rw * 0.24]) {
        addBox(railHld, 0.58, 0.16, 0.18, materials.c15PotClay, fx, rH - 0.06, 0.08);
        for (let fl = -2; fl <= 2; fl++) {
          const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), materials.c02IvyClusterMat);
          leaf.position.set(fx + fl * 0.1, rH + 0.06, 0.09);
          railHld.add(leaf);
          if (Math.abs(fl) <= 1) {
            const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.048, 0), materials.c02GeraniumRedMat);
            bloom.position.set(fx + fl * 0.13, rH + 0.12, 0.12);
            railHld.add(bloom);
          }
        }
      }
    }
    // Light patio chairs inside upper gallery bays 3 & 4
    if (bIdx >= 3) {
      addPatioChair(railHld, 0.25, 0, -0.45, -0.35, materials.c02GalleryCream);
    }
    frontDec.add(railHld);
  }

  // Interior walls under arcade & upper gallery: doors, windows, chairs
  for (let bIdx = 0; bIdx < bayS.length; bIdx++) {
    const s = bayS[bIdx];
    // Upper gallery tall dark-wood French balcony double door against cream wall
    const uDoorH = placeOnFacade(s, galleryDeckY + 1.28, 0.02);
    addBox(uDoorH, 1.38, 2.28, 0.06, materials.c02DarkWood, 0, 0, 0.03);
    addBox(uDoorH, 0.56, 1.68, 0.04, materials.darkGlass, -0.32, 0.14, 0.055);
    addBox(uDoorH, 0.56, 1.68, 0.04, materials.darkGlass, 0.32, 0.14, 0.055);
    addBox(uDoorH, 1.32, 0.04, 0.05, materials.c02DarkWood, 0, 0.2, 0.072);
    addBox(uDoorH, 0.05, 2.2, 0.055, materials.c02DarkWood, 0, 0, 0.072);
    frontDec.add(uDoorH);

    // Lower arcade inner openings against stone wall
    const lH = placeOnFacade(s, porchFloorY, 0.02);
    if (bIdx === 2) {
      // Center arched main entrance doorway with pale curtain + dark double door
      const archSh = new THREE.Shape();
      archSh.moveTo(-0.68, 0);
      archSh.lineTo(-0.68, 1.65);
      archSh.absarc(0, 1.65, 0.68, Math.PI, 0, true);
      archSh.lineTo(0.68, 0);
      archSh.closePath();
      const dMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(archSh, { depth: 0.08, bevelEnabled: false, curveSegments: 14 }),
        materials.c02DarkWood
      );
      dMesh.position.z = 0.01;
      lH.add(dMesh);
      addBox(lH, 1.0, 0.45, 0.03, materials.c02GalleryCream, 0, 1.85, 0.095);
    } else if (bIdx === 0) {
      addBox(lH, 1.08, 1.98, 0.06, materials.belfryDark, 0, 1.02, 0.03);
    } else {
      // Stone-trimmed window with wrought-iron grille
      addBox(lH, 1.02, 1.56, 0.08, materials.c02DarkWood, 0, 1.48, 0.035);
      addBox(lH, 0.84, 1.38, 0.04, materials.darkGlass, 0, 1.48, 0.065);
      for (let gi = -2; gi <= 2; gi++) {
        addBox(lH, 0.02, 1.42, 0.02, materials.iron, gi * 0.17, 1.48, 0.1);
      }
      addPatioChair(lH, 0.72, 0, 0.46, 0.25, materials.iron);
    }
    frontDec.add(lH);
  }

  // SE Corner cobbled semicircular planter bed + climbing grapevine + wall lantern
  const seVineH = placeOnFacade(0.96, porchFloorY, arcadeZ + 0.26);
  const bed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.65, 0.36, 12, 1, false, -Math.PI * 0.5, Math.PI),
    stoneMat
  );
  bed.position.y = 0.16;
  bed.castShadow = true;
  seVineH.add(bed);
  // Twisted vine trunk & branches climbing up around the SE wall lantern
  const vineRng = seededRng(20207);
  const addLeafyTuft = (parent, x, y, z, size, mat, rotZ = 0) => {
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(size, size * 0.92), mat);
    p1.position.set(x, y, z);
    p1.rotation.set((vineRng() - 0.5) * 0.35, (vineRng() - 0.5) * 0.55, rotZ);
    p1.castShadow = true;
    parent.add(p1);
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.85, size * 0.85), mat);
    p2.position.set(x, y, z + 0.05);
    p2.rotation.set(0.32 + (vineRng() - 0.5) * 0.35, 0.72 + (vineRng() - 0.5) * 0.5, rotZ + 0.6);
    parent.add(p2);
  };
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 3.35, 7), materials.c02VineWoodMat);
  trunk.position.set(0.12, 1.78, 0.04);
  trunk.rotation.z = 0.12;
  seVineH.add(trunk);
  const branchLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.055, 4.8, 6), materials.c02VineWoodMat);
  branchLeft.position.set(-2.05, 3.62, 0.06);
  branchLeft.rotation.z = Math.PI * 0.5 - 0.06;
  seVineH.add(branchLeft);
  for (let vi = 0; vi < 28; vi++) {
    const lx = -0.55 - vi * 0.21 + (vineRng() - 0.5) * 0.28;
    const ly = 3.55 + Math.sin(vi * 0.7) * 0.36 + (vi < 5 ? -vi * 0.18 : 0);
    const lz = 0.08 + (vineRng() - 0.5) * 0.14;
    addLeafyTuft(seVineH, lx, ly, lz, 0.78 + vineRng() * 0.42, materials.c02IvyMat, vineRng() * Math.PI);
  }
  // Vertical leafy vine climbing up the stone pier around/below the lantern
  for (let ci = 0; ci < 18; ci++) {
    const vy = 0.55 + ci * 0.2;
    const vx = 0.2 + (vineRng() - 0.5) * 0.4;
    addLeafyTuft(seVineH, vx, vy, 0.1 + (vineRng() - 0.5) * 0.1, 0.65 + vineRng() * 0.38, materials.c02IvyMat, vineRng() * Math.PI);
  }
  // SE corner vintage wall lantern mounted cleanly forward of climbing vine
  const seLampH = placeOnFacade(0.98, porchFloorY + 3.52, arcadeZ + 0.32);
  lanternRefs.push(addC02WallLantern(seLampH, 0.62, materials));
  frontDec.add(seLampH);
  frontDec.add(seVineH);

  // --- UNIFIED MAIN ROOF (beige-terracotta clay tile) + 5 SLATE-BLUE DORMERS ---
  const ux = (fp1[0] - fp2[0]) / frontLen; // West -> East
  const uz = (fp1[1] - fp2[1]) / frontLen;
  const vx = -fnx; // South -> North (into house)
  const vz = -fnz;
  const mainPts = [part5, part6, part7].filter(Boolean).flatMap((p) => p.exterior);
  let minU = Infinity,
    maxU = -Infinity,
    minV = Infinity,
    maxV = -Infinity;
  for (const [px, pz] of mainPts) {
    const u = px * ux + pz * uz;
    const v = px * vx + pz * vz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const mainOBB = {
    cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
    cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  const mainRidgeH = 3.45;
  addC02MainRoof(group, mainOBB, unifiedEaveY, mainRidgeH, mainRoofMat, eastOchreMat, westOchreMat, materials);

  // 5 dormers aligned cleanly over the 5 gallery arches
  for (const s of bayS) {
    addC02Dormer(group, mainOBB, (s - 0.5) * frontLen, unifiedEaveY, mainRidgeH, mainRoofMat, slateMat, materials, fYaw);
  }

  // --- EAST GOLDEN-OCHRE LATERAL FACADE (part6 e4/e3 + part5 e3) ---
  const eastWallEntry = wallsMap.get(`${part6.id}_e4`) || mainFacadeInfo;
  const eastDec = eastWallEntry.decGroup;
  const ep1 = [13.53, -24.11]; // NE (viewer's RIGHT, s=1)
  const ep2 = [10.98, -13.51]; // SE (viewer's LEFT, s=0)
  const eLen = Math.hypot(ep2[0] - ep1[0], ep2[1] - ep1[1]);
  const ePlacer = createFacadePlacer(ep1, ep2, (ep2[1] - ep1[1]) / eLen, -(ep2[0] - ep1[0]) / eLen, getElevation);

  // Alternating stone corner quoins on left SE edge transitioning into golden-ochre stucco
  for (let i = 0; i < 14; i++) {
    const qH = ePlacer.placeOnFacade(0.025, porchFloorY + 0.3 + i * 0.48, 0.04);
    addBox(qH, i % 2 === 0 ? 0.5 : 0.32, 0.42, 0.08, stoneMat, 0, 0, 0, true);
    eastDec.add(qH);
  }

  // 2 columns of stone-framed arched windows + attic openings
  for (const [colS, isRight] of [[0.28, false], [0.56, true]]) {
    const gwH = ePlacer.placeOnFacade(colS, porchFloorY + 1.55, 0.03);
    addBox(gwH, 1.06, 1.62, 0.09, stoneMat, 0, 0, 0.03);
    addBox(gwH, 0.82, 1.38, 0.05, materials.darkGlass, 0, 0, 0.06);
    for (let gi = -2; gi <= 2; gi++) addBox(gwH, 0.02, 1.38, 0.02, materials.iron, gi * 0.16, 0, 0.095);
    eastDec.add(gwH);

    const uwH = ePlacer.placeOnFacade(colS, galleryDeckY + 1.48, 0.03);
    addBox(uwH, 1.08, 1.88, 0.09, stoneMat, 0, 0, 0.03);
    addBox(uwH, 0.84, 1.64, 0.05, materials.darkGlass, 0, 0, 0.06);
    addBox(uwH, 1.06, 0.04, 0.04, materials.iron, 0, -0.35, 0.1);
    for (let gi = -2; gi <= 2; gi++) addBox(uwH, 0.02, 0.5, 0.02, materials.iron, gi * 0.18, -0.6, 0.1);
    eastDec.add(uwH);

    // Attic gable openings
    const aH = ePlacer.placeOnFacade(isRight ? 0.52 : 0.34, unifiedEaveY + 1.35, 0.03);
    if (!isRight) {
      addBox(aH, 0.72, 1.02, 0.08, stoneMat, 0, 0, 0.03);
      addBox(aH, 0.52, 0.84, 0.05, materials.darkGlass, 0, 0, 0.055);
    } else {
      addBox(aH, 1.08, 1.72, 0.08, stoneMat, 0, 0, 0.03);
      addBox(aH, 0.86, 1.5, 0.05, materials.c02DarkWood, 0, 0, 0.055);
      addBox(aH, 1.24, 0.12, 0.44, materials.lintelStone, 0, -0.88, 0.2, true);
      addBox(aH, 1.2, 0.035, 0.035, materials.iron, 0, -0.02, 0.38);
      for (let bi = -4; bi <= 4; bi++) addBox(aH, 0.02, 0.88, 0.02, materials.iron, bi * 0.13, -0.45, 0.38);
    }
    eastDec.add(aH);
  }

  // Ivy/grapevine wrapping onto left third of East golden-ochre facade + low iron side gate
  for (let i = 0; i < 18; i++) {
    const sPos = 0.02 + (i % 6) * 0.055;
    const yPos = porchFloorY + 3.1 + Math.floor(i / 6) * 0.52 + (vineRng() - 0.5) * 0.26;
    const vh = ePlacer.placeOnFacade(sPos, yPos, 0.12);
    addLeafyTuft(vh, 0, 0, 0, 0.72 + vineRng() * 0.36, materials.c02IvyMat, vineRng() * Math.PI);
    eastDec.add(vh);
  }
  const eastFenceH = ePlacer.placeOnFacade(-0.14, porchFloorY + 0.65, 1.55);
  eastFenceH.rotation.y += Math.PI * 0.5;
  addBox(eastFenceH, 3.0, 0.04, 0.04, materials.iron, 0, 0.5, 0);
  addBox(eastFenceH, 3.0, 0.035, 0.035, materials.iron, 0, -0.45, 0);
  for (let i = 0; i < 15; i++) {
    addBox(eastFenceH, 0.022, 1.0, 0.022, materials.iron, ((i / 14) - 0.5) * 2.85, 0.02, 0);
  }
  for (let i = 0; i < 14; i++) {
    addLeafyTuft(
      eastFenceH,
      ((i / 13) - 0.5) * 2.75,
      0.16 + (vineRng() - 0.5) * 0.28,
      (vineRng() - 0.5) * 0.12,
      0.72 + vineRng() * 0.3,
      materials.c02IvyMat,
      vineRng() * Math.PI
    );
  }
  eastDec.add(eastFenceH);

  // --- NORTH CREAM-PLASTER FACADE (part5 e2: s=0 NE/left .. s=1 NW/right) ---
  const northWallEntry = part5 && wallsMap.get(`${part5.id}_e2`);
  if (northWallEntry) {
    const northDec = northWallEntry.decGroup;
    const np1 = part5.exterior[2]; // (-3.69, -28.92) NW (s=1)
    const np2 = part5.exterior[3]; // (13.53, -24.11) NE (s=0)
    const nLen = Math.hypot(np2[0] - np1[0], np2[1] - np1[1]);
    const nPlacer = createFacadePlacer(np1, np2, (np2[1] - np1[1]) / nLen, -(np2[0] - np1[0]) / nLen, getElevation);

    const addNorthWindow = (s, y, w, h) => {
      const wh = nPlacer.placeOnFacade(s, y, 0.025);
      addBox(wh, w + 0.16, h + 0.16, 0.07, materials.lintelStone, 0, 0, 0.025, true);
      addBox(wh, w, h, 0.05, materials.c02DarkWood, 0, 0, 0.048);
      addBox(wh, w - 0.14, h - 0.14, 0.04, materials.darkGlass, 0, 0, 0.064);
      addBox(wh, w + 0.22, 0.09, 0.14, materials.lintelStone, 0, -h * 0.5 - 0.04, 0.05, true);
      northDec.add(wh);
    };

    // Left pair (s=0.14, 0.25) & Right pair (s=0.56, 0.67)
    for (const ws of [0.14, 0.25, 0.56, 0.67]) {
      const wg = nPlacer.groundAtS(ws);
      addNorthWindow(ws, wg + 1.75, 0.88, 1.38);
      addNorthWindow(ws, galleryDeckY + 1.35, 0.88, 1.48);
    }
    // Central upper attic window (s=0.41)
    addNorthWindow(0.41, unifiedEaveY - 1.15, 0.78, 1.12);

    // Tall metal chimney pipe at NW corner (s=0.95)
    const pipeBaseY = unifiedEaveY - 0.5;
    const pipeH = 3.2;
    const nPipeH = nPlacer.placeOnFacade(0.95, pipeBaseY + pipeH * 0.5, 0.12);
    const flue = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, pipeH, 10), materials.c12GutterMetal);
    flue.castShadow = true;
    nPipeH.add(flue);
    northDec.add(nPipeH);
  }

  // --- WEST WARM APRICOT-OCHRE GABLE FACADE (part6_e1 + part5_e1: s=0 NW/left .. s=1 SW/right) ---
  const westWallEntry = wallsMap.get(`${part6.id}_e1`);
  if (westWallEntry) {
    const westDec = westWallEntry.decGroup;
    const wp1 = [-6.46, -18.40]; // SW (viewer's RIGHT, s=1)
    const wp2 = [-3.69, -28.92]; // NW (viewer's LEFT, s=0)
    const wLen = Math.hypot(wp2[0] - wp1[0], wp2[1] - wp1[1]);
    const wnx = (wp2[1] - wp1[1]) / wLen;
    const wnz = -(wp2[0] - wp1[0]) / wLen;
    const wPlacer = createFacadePlacer(wp1, wp2, wnx, wnz, getElevation);

    // Low stone plinth strip following ground slope (0.55 m visible)
    const plinthSegs = 4;
    for (let i = 0; i < plinthSegs; i++) {
      const sMid = (i + 0.5) / plinthSegs;
      const gAtMid = wPlacer.groundAtS(sMid);
      const pH = wPlacer.placeOnFacade(sMid, gAtMid + 0.08, 0.02);
      addBox(pH, wLen / plinthSegs + 0.06, 0.94, 0.10, stoneMat, 0, 0, 0.02, false, true);
      westDec.add(pH);
    }

    // Alternating pale stone corner quoins on left (NW) edge
    const nwBaseG = wPlacer.groundAtS(0.02);
    for (let i = 0; i < 14; i++) {
      const qy = nwBaseG + 0.35 + i * 0.52;
      if (qy > unifiedEaveY - 0.2) break;
      const qH = wPlacer.placeOnFacade(0.02, qy, 0.03);
      addBox(qH, i % 2 === 0 ? 0.5 : 0.32, 0.44, 0.08, materials.lintelStone, 0, 0, 0.02, true);
      westDec.add(qH);
    }

    // Ground floor: wide 3-pane honey-wood window (s=0.24)
    const gw1H = wPlacer.placeOnFacade(0.24, wPlacer.groundAtS(0.24) + 1.32, 0.04);
    addC02StoneWindow(gw1H, 1.66, 1.04, materials.c02HoneyWood, materials.darkGlass, materials.lintelStone, materials.iron, {
      mullions: 2,
      backZ: -0.06,
    });
    westDec.add(gw1H);

    // Ground floor: rectangular stone-framed doorway with recessed weathered plaster infill (s=0.44)
    const wdG = wPlacer.groundAtS(0.44);
    const wdH = wPlacer.placeOnFacade(0.44, wdG, 0.04);
    addBox(wdH, 1.16, 2.18, 0.10, materials.c02WeatheredPlaster, 0, 1.06, 0.0, false, true);
    for (let r = 0; r < 7; r++) {
      const bw = r % 2 === 0 ? 0.2 : 0.14;
      const ry = 0.15 + r * 0.30;
      addBox(wdH, bw, 0.285, 0.12, materials.lintelStone, -0.58 - bw * 0.5 + 0.01, ry, 0.03, true);
      addBox(wdH, bw, 0.285, 0.12, materials.lintelStone, 0.58 + bw * 0.5 - 0.01, ry, 0.03, true);
    }
    addBox(wdH, 1.62, 0.22, 0.14, materials.lintelStone, 0, 2.24, 0.04, true);
    addBox(wdH, 1.56, 0.18, 0.42, materials.lintelStone, 0, 0.04, 0.18, true, true);
    westDec.add(wdH);

    // First floor: narrow stone-framed window (s=0.07)
    const fw0H = wPlacer.placeOnFacade(0.07, galleryDeckY + 1.35, 0.04);
    addC02StoneWindow(fw0H, 0.58, 0.96, materials.c02HoneyWood, materials.darkGlass, materials.lintelStone, materials.iron, {
      backZ: -0.06,
    });
    westDec.add(fw0H);

    // First floor: tall French window with wrought-iron antepecho (s=0.44)
    const fw1H = wPlacer.placeOnFacade(0.44, galleryDeckY + 1.40, 0.04);
    addC02StoneWindow(fw1H, 1.08, 1.94, materials.c02GalleryCream, materials.darkGlass, materials.lintelStone, materials.iron, {
      hasAntepecho: true,
      backZ: -0.06,
    });
    westDec.add(fw1H);

    // First floor: medium stone-framed honey-wood window (s=0.76)
    const fw2H = wPlacer.placeOnFacade(0.76, galleryDeckY + 1.60, 0.04);
    addC02StoneWindow(fw2H, 0.96, 1.28, materials.c02HoneyWood, materials.darkGlass, materials.lintelStone, materials.iron, {
      backZ: -0.06,
    });
    westDec.add(fw2H);

    // Attic gable: tall balcony doorway (s=0.42) + curved black wrought-iron balcony
    const attBalDoorH = wPlacer.placeOnFacade(0.42, unifiedEaveY + 1.12, 0.10);
    addC02StoneWindow(attBalDoorH, 1.08, 1.72, materials.c02HoneyWood, materials.darkGlass, materials.lintelStone, materials.iron, {
      includeSill: false,
      backZ: -0.10,
      mullions: 1,
    });
    westDec.add(attBalDoorH);

    const attBalH = wPlacer.placeOnFacade(0.42, unifiedEaveY + 0.26, 0.08);
    buildC02BellyBalcony(attBalH, 1.38, 0.44, 2, materials);
    westDec.add(attBalH);

    // Attic gable: small square attic window (s=0.59)
    const attWinH = wPlacer.placeOnFacade(0.59, unifiedEaveY + 1.65, 0.10);
    addC02StoneWindow(attWinH, 0.66, 0.76, materials.c02HoneyWood, materials.darkGlass, materials.lintelStone, materials.iron, {
      backZ: -0.10,
    });
    westDec.add(attWinH);

    // Lush green climbing garden shrub beside SW corner of C-02 at (-7.1, -19.3)
    const swShrubGeo = createVolumetricCardGeo(true);
    const swRng = seededRng(20519);
    const swBaseG = getElevation(-7.1, -19.3);
    for (let i = 0; i < 12; i++) {
      const card = new THREE.Mesh(swShrubGeo, materials.c14GardenIvyCard);
      const sc = 0.85 + swRng() * 0.55;
      card.scale.set(sc, sc * 0.95, sc);
      card.position.set(
        -7.1 + (swRng() - 0.5) * 1.1,
        swBaseG + 0.55 + (i / 11) * 2.25,
        -19.3 + (swRng() - 0.5) * 1.1
      );
      card.rotation.set((swRng() - 0.5) * 0.3, swRng() * Math.PI * 2, 0);
      card.castShadow = true;
      card.receiveShadow = true;
      group.add(card);
    }
  }

  // --- BACKGROUND IVY-COVERED WALL, WIRE FENCE & CYPRESS (between C-02 NE and C-12 SW) ---
  const bgWallPts = [
    [12.5, -24.6],
    [10.4, -28.0],
    [11.8, -33.2],
  ];
  const bgRng = seededRng(20299);
  for (let seg = 0; seg < bgWallPts.length - 1; seg++) {
    const [ax, az] = bgWallPts[seg];
    const [bx, bz] = bgWallPts[seg + 1];
    const segLen = Math.hypot(bx - ax, bz - az);
    const midX = (ax + bx) * 0.5;
    const midZ = (az + bz) * 0.5;
    const baseG = getElevation(midX, midZ);
    const wallH = seg === 0 ? 2.25 : 1.75;
    const wHolder = new THREE.Group();
    wHolder.position.set(midX, baseG + wallH * 0.5 - 0.1, midZ);
    wHolder.rotation.y = Math.atan2(-(bz - az), bx - ax);

    if (seg === 0) {
      // Solid stone wall covered in dense green ivy
      addBox(wHolder, segLen, wallH, 0.45, materials.c14IvyWallMat, 0, 0, 0, true, true);
      for (let k = 0; k < 22; k++) {
        const lx = (bgRng() - 0.5) * segLen;
        const ly = (bgRng() - 0.35) * wallH;
        const lz = (bgRng() - 0.5) * 0.42;
        addLeafyTuft(wHolder, lx, ly, lz, 0.72 + bgRng() * 0.45, materials.c02IvyMat, bgRng() * Math.PI);
      }
    } else {
      // Wire mesh fence with metal posts
      const numPosts = 4;
      for (let p = 0; p < numPosts; p++) {
        const px = ((p / (numPosts - 1)) - 0.5) * segLen;
        addBox(wHolder, 0.05, wallH, 0.05, materials.iron, px, 0, 0, true);
      }
      for (const ry of [-wallH * 0.35, 0, wallH * 0.38]) {
        addBox(wHolder, segLen, 0.025, 0.025, materials.iron, 0, ry, 0);
      }
      // Partial ivy creeping onto first half of fence
      for (let k = 0; k < 10; k++) {
        const lx = -segLen * 0.5 + bgRng() * (segLen * 0.45);
        const ly = (bgRng() - 0.4) * wallH * 0.85;
        addLeafyTuft(wHolder, lx, ly, (bgRng() - 0.5) * 0.18, 0.65 + bgRng() * 0.35, materials.c02IvyMat, bgRng() * Math.PI);
      }
    }
    group.add(wHolder);
  }

  // Tall cypress/evergreen tree behind the ivy wall
  const cypX = 9.4;
  const cypZ = -29.8;
  const cypG = getElevation(cypX, cypZ);
  const cypGroup = new THREE.Group();
  cypGroup.position.set(cypX, cypG - 0.1, cypZ);
  const cypTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.2, 7), materials.c02VineWoodMat);
  cypTrunk.position.y = 1.1;
  cypTrunk.castShadow = true;
  cypGroup.add(cypTrunk);
  const cypCrown1 = new THREE.Mesh(new THREE.ConeGeometry(1.55, 5.2, 8), materials.c02IvyClusterMat);
  cypCrown1.position.y = 4.2;
  cypCrown1.castShadow = true;
  cypGroup.add(cypCrown1);
  const cypCrown2 = new THREE.Mesh(new THREE.ConeGeometry(1.15, 3.8, 8), materials.c02IvyBrightMat);
  cypCrown2.position.y = 6.4;
  cypCrown2.castShadow = true;
  cypGroup.add(cypCrown2);
  group.add(cypGroup);

  // --- GRASS-AND-IVY BOUNDARY WALL (separating northern camino from C-02) ---
  {
    // Register collision for the existing solid NE ivy wall segment (bgWallPts[0] -> [1])
    const [bwAx, bwAz] = bgWallPts[0];
    const [bwBx, bwBz] = bgWallPts[1];
    const bwDx = bwBx - bwAx;
    const bwDz = bwBz - bwAz;
    const bwLen = Math.hypot(bwDx, bwDz);
    if (bwLen > 0.05) {
      const bwNx = (-bwDz / bwLen) * 0.28;
      const bwNz = (bwDx / bwLen) * 0.28;
      registerCollisionPoly(collisionPolys, b.id, {
        exterior: [
          [bwAx + bwNx, bwAz + bwNz],
          [bwBx + bwNx, bwBz + bwNz],
          [bwBx - bwNx, bwBz - bwNz],
          [bwAx - bwNx, bwAz - bwNz],
        ],
        holes: [],
      }, { jumpable: true });
    }

    const caminoWallPts = [
      [10.48, -27.88], // butts seamlessly into bgWallPts[0]->[1] at [10.4, -28.0]
      [10.05, -30.45], // passes NE of cypress (9.4, -29.8) and ~1.0 m West of wire fence
      [5.80, -32.45], // follows South edge of pale camino (~4.66 m clear of C-12 part2)
      [1.12, -34.28], // embeds ~0.10 m into C-02 part2 NE corner [1.22, -34.25]
    ];
    const hStart = 2.25;
    const hEnd = 2.55;
    const thickness = 0.52;
    const halfT = thickness * 0.5;
    const buryDepth = 1.6;
    const tileM = 2.2;

    let totalLen = 0;
    for (let i = 0; i < caminoWallPts.length - 1; i++) {
      totalLen += Math.hypot(
        caminoWallPts[i + 1][0] - caminoWallPts[i][0],
        caminoWallPts[i + 1][1] - caminoWallPts[i][1]
      );
    }

    const heightAtArc = (d) => hStart + (hEnd - hStart) * (totalLen > 0 ? d / totalLen : 0);
    const verts = [];
    const uvs = [];
    const pushQuad = (a, bPt, c, d, u0, v0, u1, v1) => {
      verts.push(...a, ...bPt, ...c, ...a, ...c, ...d);
      uvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };

    let acc = 0;
    const cHalf = halfT + 0.06;
    for (let i = 0; i < caminoWallPts.length - 1; i++) {
      const pA = caminoWallPts[i];
      const pB = caminoWallPts[i + 1];
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const segLen = Math.hypot(dx, dz);
      if (segLen < 0.05) continue;
      // Walking WNW (dx < 0, dz < 0): (-dz/segLen, dx/segLen) points NE toward camino
      const nx = -dz / segLen;
      const nz = dx / segLen;
      const steps = Math.max(2, Math.ceil(segLen / 1.4));

      for (let s = 0; s < steps; s++) {
        const f0 = s / steps;
        const f1 = (s + 1) / steps;
        const d0 = acc + f0 * segLen;
        const d1 = acc + f1 * segLen;
        const h0 = heightAtArc(d0);
        const h1 = heightAtArc(d1);
        const x0 = pA[0] + dx * f0;
        const z0 = pA[1] + dz * f0;
        const x1 = pA[0] + dx * f1;
        const z1 = pA[1] + dz * f1;
        const g0 = getElevation(x0, z0);
        const g1 = getElevation(x1, z1);
        const t0 = g0 + h0;
        const t1 = g1 + h1;
        const b0 = g0 - buryDepth;
        const b1 = g1 - buryDepth;
        const u0 = d0 / tileM;
        const u1 = d1 / tileM;
        const vt0 = (t0 - b0) / tileM;
        const vt1 = (t1 - b1) / tileM;

        const f0x = x0 + nx * halfT;
        const f0z = z0 + nz * halfT;
        const f1x = x1 + nx * halfT;
        const f1z = z1 + nz * halfT;
        const b0x = x0 - nx * halfT;
        const b0z = z0 - nz * halfT;
        const b1x = x1 - nx * halfT;
        const b1z = z1 - nz * halfT;

        // Camino-facing (+n) and yard-facing (-n) vertical walls
        pushQuad([f0x, b0, f0z], [f1x, b1, f1z], [f1x, t1, f1z], [f0x, t0, f0z], u0, 0, u1, vt1);
        pushQuad([b1x, b1, b1z], [b0x, b0, b0z], [b0x, t0, b0z], [b1x, t1, b1z], u1, 0, u0, vt0);
        // Flat top cap (+Y)
        pushQuad([b0x, t0, b0z], [f0x, t0, f0z], [f1x, t1, f1z], [b1x, t1, b1z], u0, 0, u1, thickness / tileM);

        // Closed vertical end-caps on open wall ends
        const endU = thickness / tileM;
        if (i === 0 && s === 0) {
          pushQuad([b0x, b0, b0z], [f0x, b0, f0z], [f0x, t0, f0z], [b0x, t0, b0z], 0, 0, endU, vt0);
        }
        if (i === caminoWallPts.length - 2 && s === steps - 1) {
          pushQuad([f1x, b1, f1z], [b1x, b1, b1z], [b1x, t1, b1z], [f1x, t1, f1z], 0, 0, endU, vt1);
        }
      }

      registerCollisionPoly(collisionPolys, b.id, {
        exterior: [
          [pA[0] + nx * cHalf, pA[1] + nz * cHalf],
          [pB[0] + nx * cHalf, pB[1] + nz * cHalf],
          [pB[0] - nx * cHalf, pB[1] - nz * cHalf],
          [pA[0] - nx * cHalf, pA[1] - nz * cHalf],
        ],
        holes: [],
      }, { jumpable: true });
      acc += segLen;
    }

    const caminoWallGeo = new THREE.BufferGeometry();
    caminoWallGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    caminoWallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    caminoWallGeo.computeVertexNormals();
    const caminoWallMat = materials.c14IvyWallMat.clone();
    caminoWallMat.side = THREE.DoubleSide;
    const caminoWallMesh = new THREE.Mesh(caminoWallGeo, caminoWallMat);
    caminoWallMesh.castShadow = true;
    caminoWallMesh.receiveShadow = true;
    group.add(caminoWallMesh);

    // Lush 3D foliage crown mounds, overhanging ivy cards on both faces, and wild grass tufts
    const cwRng = seededRng(20312);
    const moundSpecs = [];
    const ivyCardSpecs = [];
    acc = 0;

    for (let i = 0; i < caminoWallPts.length - 1; i++) {
      const pA = caminoWallPts[i];
      const pB = caminoWallPts[i + 1];
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const segLen = Math.hypot(dx, dz);
      if (segLen < 0.05) continue;
      const nx = -dz / segLen;
      const nz = dx / segLen;
      const caminoYaw = Math.atan2(nx, nz);

      // 1. Organic crown mounds spaced ~0.68 m
      const moundCount = Math.max(2, Math.round(segLen / 0.68));
      for (let k = 0; k <= moundCount; k++) {
        if (i > 0 && k === 0) continue;
        const t = k / moundCount;
        const bx = pA[0] + dx * t;
        const bz = pA[1] + dz * t;
        const gy = getElevation(bx, bz);
        const h = heightAtArc(acc + t * segLen);
        const mr = 0.36 + cwRng() * 0.13;
        const shade = 0.85 + cwRng() * 0.27;
        moundSpecs.push({
          x: bx,
          y: gy + h + 0.08 + (cwRng() - 0.5) * 0.06,
          z: bz,
          sx: mr * 1.28,
          sy: mr * 0.72,
          sz: mr * 0.94,
          rx: cwRng() * 0.35,
          ry: caminoYaw + (cwRng() - 0.5) * 0.5,
          rz: cwRng() * 0.25,
          r: shade * 0.94,
          g: shade * 1.05,
          b: shade * 0.88,
        });
      }

      // 2. Dense overhanging 3D greenery/ivy cards on both faces spaced ~0.72 m
      const cardCount = Math.max(2, Math.round(segLen / 0.72));
      for (let k = 0; k <= cardCount; k++) {
        if (i > 0 && k === 0) continue;
        const t = k / cardCount;
        const bx = pA[0] + dx * t;
        const bz = pA[1] + dz * t;
        const gy = getElevation(bx, bz);
        const h = heightAtArc(acc + t * segLen);

        for (const [sideOff, yawBase] of [
          [0.29, caminoYaw],
          [-0.29, caminoYaw + Math.PI],
        ]) {
          for (const yFrac of [0.34, 0.72, 1.04]) {
            const shade = 0.84 + cwRng() * 0.28;
            ivyCardSpecs.push({
              x: bx + nx * sideOff + (cwRng() - 0.5) * 0.08,
              y: gy + h * yFrac + (cwRng() - 0.5) * 0.08,
              z: bz + nz * sideOff + (cwRng() - 0.5) * 0.08,
              w: 0.95 + cwRng() * 0.35,
              h: 0.95 + cwRng() * 0.30,
              rx: (cwRng() - 0.5) * 0.22,
              ry: yawBase + (cwRng() - 0.5) * 0.28,
              rz: (cwRng() - 0.5) * 0.16,
              r: shade * 0.94,
              g: shade * 1.04,
              b: shade * 0.88,
            });
          }
        }
      }

      // 3. Wild 3D grass tufts along both bases (~0.85 m spacing) and top crest (~1.1 m spacing)
      const baseTuftCount = Math.max(2, Math.round(segLen / 0.85));
      for (let k = 0; k < baseTuftCount; k++) {
        for (const sideSign of [1, -1]) {
          const t = (k + 0.25 + cwRng() * 0.5) / baseTuftCount;
          const off = (0.34 + cwRng() * 0.12) * sideSign;
          const wx = pA[0] + dx * t + nx * off;
          const wz = pA[1] + dz * t + nz * off;
          const w = 0.62 + cwRng() * 0.26;
          const th = 0.34 + cwRng() * 0.18;
          const wy = getElevation(wx, wz) + th * 0.44;
          const rotBase = cwRng() * Math.PI;
          for (const rOff of [0, Math.PI * 0.5]) {
            const card = new THREE.Mesh(
              new THREE.PlaneGeometry(w, th),
              materials.sanVicenteGrassTuft
            );
            card.position.set(wx, wy, wz);
            card.rotation.y = rotBase + rOff;
            card.receiveShadow = true;
            group.add(card);
          }
        }
      }

      const crestTuftCount = Math.max(2, Math.round(segLen / 1.1));
      for (let k = 0; k < crestTuftCount; k++) {
        const t = (k + 0.2 + cwRng() * 0.6) / crestTuftCount;
        const off = (cwRng() - 0.5) * 0.26;
        const wx = pA[0] + dx * t + nx * off;
        const wz = pA[1] + dz * t + nz * off;
        const gy = getElevation(wx, wz);
        const wh = heightAtArc(acc + t * segLen);
        const w = 0.55 + cwRng() * 0.23;
        const th = 0.30 + cwRng() * 0.16;
        const wy = gy + wh + 0.18;
        const rotBase = cwRng() * Math.PI;
        for (const rOff of [0, Math.PI * 0.5]) {
          const card = new THREE.Mesh(
            new THREE.PlaneGeometry(w, th),
            materials.sanVicenteGrassTuft
          );
          card.position.set(wx, wy, wz);
          card.rotation.y = rotBase + rOff;
          card.receiveShadow = true;
          group.add(card);
        }
      }

      acc += segLen;
    }

    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();

    const moundInst = new THREE.InstancedMesh(
      new THREE.DodecahedronGeometry(1, 1),
      materials.c27IvyGreen,
      moundSpecs.length
    );
    moundInst.castShadow = true;
    moundInst.receiveShadow = true;
    moundSpecs.forEach((m, idx) => {
      dummy.position.set(m.x, m.y, m.z);
      dummy.rotation.set(m.rx, m.ry, m.rz);
      dummy.scale.set(m.sx, m.sy, m.sz);
      dummy.updateMatrix();
      moundInst.setMatrixAt(idx, dummy.matrix);
      tint.setRGB(m.r, m.g, m.b);
      moundInst.setColorAt(idx, tint);
    });
    moundInst.instanceMatrix.needsUpdate = true;
    if (moundInst.instanceColor) moundInst.instanceColor.needsUpdate = true;
    group.add(moundInst);

    const ivyCardInst = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1),
      materials.c14GardenIvyCard,
      ivyCardSpecs.length
    );
    ivyCardInst.castShadow = true;
    ivyCardInst.receiveShadow = true;
    ivyCardSpecs.forEach((c, idx) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(c.rx, c.ry, c.rz);
      dummy.scale.set(c.w, c.h, 1);
      dummy.updateMatrix();
      ivyCardInst.setMatrixAt(idx, dummy.matrix);
      tint.setRGB(c.r, c.g, c.b);
      ivyCardInst.setColorAt(idx, tint);
    });
    ivyCardInst.instanceMatrix.needsUpdate = true;
    if (ivyCardInst.instanceColor) ivyCardInst.instanceColor.needsUpdate = true;
    group.add(ivyCardInst);
  }

  // Shared orthonormal (u, v) frame anchored at part4 SE corner p4b -> +v North along part4_e5, +u East into courtyard
  const c02Frame = (() => {
    if (!part4) return null;
    const p4b = part4.exterior[0]; // [-11.84, -4.77]
    const p4a = part4.exterior[5]; // [-8.32, -17.61]
    const L4 = Math.hypot(p4a[0] - p4b[0], p4a[1] - p4b[1]);
    const vx = (p4a[0] - p4b[0]) / L4;
    const vz = (p4a[1] - p4b[1]) / L4;
    const ux = -vz;
    const uz = vx;
    const toW = (u, v) => [p4b[0] + u * ux + v * vx, p4b[1] + u * uz + v * vz];
    const toUV = (x, z) => {
      const dx = x - p4b[0];
      const dz = z - p4b[1];
      return [dx * ux + dz * uz, dx * vx + dz * vz];
    };
    return { p4b, p4a, L4, vx, vz, ux, uz, toW, toUV };
  })();

  // --- GARDEN RETAINING WALL (part3, repositioned into blue rectangle against ramp inner wall) ---
  if (part3) {
    const ext = c02Frame
      ? [
          c02Frame.toW(9.05, 1.05), // v0 SE (flush with ramp inner corner)
          c02Frame.toW(5.95, 1.05), // v1 SW (flush against ramp inner wall)
          c02Frame.toW(5.95, 7.65), // v2 NW (courtyard inner corner)
          c02Frame.toW(9.05, 7.65), // v3 NE (facing Plaza Central NW)
        ]
      : part3.exterior;
    const minG = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
    const part3TopY = 12.6;
    registerCollisionPoly(collisionPolys, b.id, { exterior: ext, holes: [] });

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part3.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 2.6, part3TopY, 3.0, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, part3TopY, 3.0, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup: new THREE.Group(),
        width: edgeLen,
        height: part3TopY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }

    // Lush green lawn/ivy cap filling top of garden wall
    const gShape = new THREE.Shape();
    ext.forEach(([x, z], idx) => {
      if (idx === 0) gShape.moveTo(x, -z);
      else gShape.lineTo(x, -z);
    });
    gShape.closePath();
    const gCap = new THREE.Mesh(new THREE.ShapeGeometry(gShape), materials.c02IvyClusterMat);
    gCap.rotation.x = -Math.PI / 2;
    gCap.position.y = part3TopY + 0.04;
    gCap.receiveShadow = true;
    group.add(gCap);

    // Dense cascading ivy & bushes hugging crown of East plaza-facing edge (e3, clear of ramp railing on e0)
    const gRng = seededRng(33007);
    for (let gi = 0; gi < 36; gi++) {
      const edgeIdx = 3;
      const epA = ext[edgeIdx];
      const epB = ext[(edgeIdx + 1) % ext.length];
      const t = 0.08 + gRng() * 0.84;
      const bx = epA[0] + (epB[0] - epA[0]) * t + (gRng() - 0.5) * 0.28;
      const bz = epA[1] + (epB[1] - epA[1]) * t + (gRng() - 0.5) * 0.28;
      const by = part3TopY - 0.06 + gRng() * 0.42;
      addLeafyTuft(group, bx, by, bz, 0.68 + gRng() * 0.46, materials.c02IvyMat, gRng() * Math.PI);
    }

    // Vibrant orange-red trumpet vine (bignonia) flowers on new NE corner of garden wall
    for (let fi = 0; fi < 16; fi++) {
      const [fx, fz] = c02Frame
        ? c02Frame.toW(8.75 + (gRng() - 0.5) * 0.9, 6.95 + (gRng() - 0.5) * 1.4)
        : [1.65 + (gRng() - 0.5) * 1.3, -7.8 + (gRng() - 0.5) * 1.7];
      const fy = part3TopY + 0.35 + gRng() * 1.05;
      addLeafyTuft(group, fx, fy, fz, 0.66 + gRng() * 0.34, materials.c02IvyMat, gRng() * Math.PI);
      const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08 + gRng() * 0.04, 1), materials.c02TrumpetRedMat);
      fl.position.set(fx + 0.14, fy + 0.08, fz + 0.12);
      group.add(fl);
    }

    // Subtle climbing ivy patches on part3's inner courtyard stone walls (e1 West & e2 North, ~75-80% stone visible)
    {
      const p3IvyGeo = createVolumetricCardGeo(false);
      const p3IvyRng = seededRng(33199);
      const patches = [
        { edgeIdx: 1, t: 0.22 },
        { edgeIdx: 1, t: 0.52 },
        { edgeIdx: 1, t: 0.82 },
        { edgeIdx: 2, t: 0.28 },
        { edgeIdx: 2, t: 0.72 },
      ];
      for (const patch of patches) {
        const epA = ext[patch.edgeIdx];
        const epB = ext[(patch.edgeIdx + 1) % ext.length];
        const elen = Math.hypot(epB[0] - epA[0], epB[1] - epA[1]) || 1;
        const tx = (epB[0] - epA[0]) / elen;
        const tz = (epB[1] - epA[1]) / elen;
        const nx = tz;
        const nz = -tx;
        const baseX = epA[0] + (epB[0] - epA[0]) * patch.t;
        const baseZ = epA[1] + (epB[1] - epA[1]) * patch.t;
        const baseG = getElevation(baseX, baseZ);
        const wallH = Math.max(0.5, part3TopY - baseG);
        for (let ci = 0; ci < 4; ci++) {
          const along = (p3IvyRng() - 0.5) * 0.75;
          const outD = 0.06 + p3IvyRng() * 0.04;
          const cy = baseG + wallH * (0.45 + p3IvyRng() * 0.48);
          const card = new THREE.Mesh(p3IvyGeo, materials.c14GardenIvyCard);
          const sc = 0.36 + p3IvyRng() * 0.26;
          card.scale.set(sc, sc * 0.92, sc);
          card.position.set(baseX + tx * along + nx * outD, cy, baseZ + tz * along + nz * outD);
          card.rotation.set((p3IvyRng() - 0.5) * 0.16, Math.atan2(nx, nz) + (p3IvyRng() - 0.5) * 0.35, (p3IvyRng() - 0.5) * 0.4);
          card.castShadow = true;
          card.receiveShadow = true;
          group.add(card);
        }
      }
    }
  }

  // --- LEFT STONE BORDA (part4) WITH LUSH IVY & OLD BARN DOOR (NO WOODPILE!) ---
  if (part4) {
    const ext = part4.exterior;
    const minG = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
    const maxG = Math.max(...ext.map(([x, z]) => getElevation(x, z)));
    const p4TopY = maxG + 4.25; // ~16.72 m (lower than main house eave 17.28)
    buildingMaxY = Math.max(buildingMaxY, p4TopY);
    registerCollisionPoly(collisionPolys, b.id, part4);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part4.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 3.6, p4TopY, 3.3, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, p4TopY, 3.3, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: false };
      group.add(decGroup);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: p4TopY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }

    // Aged slate gable roof aligned along part4 e5 (ridge N-S, triangular stone gable facing South)
    const p4a = ext[5]; // (-8.32, -17.61) North
    const p4b = ext[0]; // (-11.84, -4.77) South
    const p4Len = Math.hypot(p4b[0] - p4a[0], p4b[1] - p4a[1]);
    const p4ux = (p4b[0] - p4a[0]) / p4Len;
    const p4uz = (p4b[1] - p4a[1]) / p4Len;
    const p4vx = -p4uz;
    const p4vz = p4ux;
    let bMinU = Infinity,
      bMaxU = -Infinity,
      bMinV = Infinity,
      bMaxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * p4ux + pz * p4uz;
      const v = px * p4vx + pz * p4vz;
      if (u < bMinU) bMinU = u;
      if (u > bMaxU) bMaxU = u;
      if (v < bMinV) bMinV = v;
      if (v > bMaxV) bMaxV = v;
    }
    const part4OBB = {
      cx: ((bMinU + bMaxU) * 0.5) * p4ux + ((bMinV + bMaxV) * 0.5) * p4vx,
      cz: ((bMinU + bMaxU) * 0.5) * p4uz + ((bMinV + bMaxV) * 0.5) * p4vz,
      ux: p4ux,
      uz: p4uz,
      vx: p4vx,
      vz: p4vz,
      lenU: bMaxU - bMinU,
      lenV: bMaxV - bMinV,
    };
    addUnifiedGableRoof(group, part4OBB, p4TopY, 0.56, slateRoofMat, stoneMat, materials, -1, false);

    // Courtyard-facing East facade of borda (part4 e5: s=0 South/left, s=1 North/right)
    const bordaEast = wallsMap.get(`${part4.id}_e5`);
    if (bordaEast) {
      const bDec = bordaEast.decGroup;
      const bPlacer = createFacadePlacer(p4a, p4b, (p4b[1] - p4a[1]) / p4Len, -(p4b[0] - p4a[0]) / p4Len, getElevation);

      // 1. Old weathered plank double barn door at s=0.14 (flush on top landing y=12.75)
      const doorG = 12.75;
      const bDoorH = bPlacer.placeOnFacade(0.14, doorG, 0.03);
      addBox(bDoorH, 2.32, 0.24, 0.14, materials.c02DarkWood, 0, 2.52, 0.04, true);
      addBox(bDoorH, 2.05, 2.48, 0.07, materials.c02BarnDoor, 0, 1.22, 0.03, true);
      bDec.add(bDoorH);

      // 2. SIGNATURE LUSH CLIMBING IVY CURTAIN ON BORDA FACADE (s=0.23..0.65, clear of door & landing!)
      const ivyMidG = bPlacer.groundAtS(0.44);
      const ivyH = p4TopY - (ivyMidG - 0.15);
      const ivyW = p4Len * 0.44;
      const ivyPlaneH = bPlacer.placeOnFacade(0.44, ivyMidG - 0.1 + ivyH * 0.5, 0.065);
      const ivySheet = new THREE.Mesh(new THREE.PlaneGeometry(ivyW, ivyH + 0.15), materials.c02IvyMat);
      ivySheet.receiveShadow = true;
      ivyPlaneH.add(ivySheet);
      bDec.add(ivyPlaneH);

      // Layered relief ivy leaf cards for natural depth & shadows (NO woodpile, NO faceted blobs!)
      const ivyRng = seededRng(44007);
      for (let i = 0; i < 28; i++) {
        const sPos = 0.23 + ivyRng() * 0.42;
        const gAtS = bPlacer.groundAtS(sPos);
        const hFrac = 0.1 + ivyRng() * 0.85;
        if (sPos < 0.27 && hFrac < 0.52 && ivyRng() > 0.35) continue;
        const ly = gAtS + hFrac * (p4TopY - gAtS);
        const cH = bPlacer.placeOnFacade(sPos, ly, 0.09 + ivyRng() * 0.11);
        const leafCard = new THREE.Mesh(
          new THREE.PlaneGeometry(0.95 + ivyRng() * 0.45, 0.9 + ivyRng() * 0.45),
          materials.c02IvyMat
        );
        leafCard.rotation.set((ivyRng() - 0.5) * 0.24, (ivyRng() - 0.5) * 0.38, ivyRng() * Math.PI);
        leafCard.castShadow = true;
        leafCard.receiveShadow = true;
        cH.add(leafCard);
        bDec.add(cH);
      }

      // 3. Small high hayloft window at far right (s=0.84)
      const hWinH = bPlacer.placeOnFacade(0.84, p4TopY - 1.15, 0.03);
      addBox(hWinH, 0.78, 0.14, 0.12, materials.lintelStone, 0, 0.38, 0.04);
      addBox(hWinH, 0.6, 0.66, 0.07, materials.belfryDark, 0, 0, 0.03);
      bDec.add(hWinH);
    }

    // North gable facade of borda facing the lawn garden (part4_e4: s=0 NE/left .. s=1 NW/right)
    const bordaNorth = wallsMap.get(`${part4.id}_e4`);
    if (bordaNorth) {
      const nDec = bordaNorth.decGroup;
      const np1 = ext[4]; // (-17.97, -20.48) NW (viewer's RIGHT, s=1)
      const np2 = ext[5]; // (-8.32, -17.61) NE (viewer's LEFT, s=0)
      const p4NLen = Math.hypot(np2[0] - np1[0], np2[1] - np1[1]);
      const p4NPlacer = createFacadePlacer(
        np1,
        np2,
        (np2[1] - np1[1]) / p4NLen,
        -(np2[0] - np1[0]) / p4NLen,
        getElevation
      );

      // Subtle weathered pale mortar/plaster patch across right half (s=0.56..0.94, ground to y=15.8)
      const patchG = Math.min(p4NPlacer.groundAtS(0.56), p4NPlacer.groundAtS(0.94));
      const patchH = 15.8 - (patchG - 0.15);
      const patchHolder = p4NPlacer.placeOnFacade(0.75, patchG - 0.15 + patchH * 0.5, 0.015);
      const patchMat = materials.c02WeatheredPlaster.clone();
      patchMat.transparent = true;
      patchMat.opacity = 0.62;
      addBox(patchHolder, p4NLen * 0.38, patchH, 0.025, patchMat, 0, 0, 0, false, true);
      nDec.add(patchHolder);

      // Far-left wide rustic barn portal (s=0.16, NO "L O V E" letters)
      const portG = p4NPlacer.groundAtS(0.16);
      const portH = p4NPlacer.placeOnFacade(0.16, portG, 0.03);
      addBox(portH, 2.85, 0.22, 0.16, materials.c02DarkWood, 0, 2.48, 0.05, true);
      // Left half dark vertical-plank door
      addBox(portH, 1.15, 2.38, 0.08, materials.c02BarnDoor, -0.62, 1.19, 0.03, true);
      // Right half recessed pale grey wall + narrow dark clerestory window strip above
      addBox(portH, 1.25, 1.78, 0.06, materials.c02WeatheredPlaster, 0.62, 0.89, 0.02, false, true);
      addBox(portH, 1.25, 0.52, 0.06, materials.darkGlass, 0.62, 2.04, 0.03);
      for (let m = -1; m <= 1; m++) {
        addBox(portH, 0.03, 0.52, 0.075, materials.c02DarkWood, 0.62 + m * 0.32, 2.04, 0.035);
      }
      addBox(portH, 2.95, 0.14, 0.45, materials.lintelStone, 0, 0.04, 0.18, true, true);
      nDec.add(portH);

      // Center recessed dark doorway (s=0.50)
      const cDoorG = p4NPlacer.groundAtS(0.50);
      const cDoorH = p4NPlacer.placeOnFacade(0.50, cDoorG, 0.03);
      addBox(cDoorH, 1.38, 0.18, 0.14, materials.c02DarkWood, 0, 2.32, 0.04, true);
      addBox(cDoorH, 1.05, 2.25, 0.08, materials.belfryDark, 0, 1.12, 0.025);
      addBox(cDoorH, 0.92, 2.15, 0.05, materials.c02DarkWood, 0, 1.10, 0.035);
      nDec.add(cDoorH);

      // Mid-upper small square vent (s=0.62, y=14.80)
      const ventH = p4NPlacer.placeOnFacade(0.62, 14.80, 0.03);
      addBox(ventH, 0.42, 0.52, 0.08, materials.belfryDark, 0, 0, 0.025);
      addBox(ventH, 0.56, 0.09, 0.14, materials.lintelStone, 0, -0.30, 0.045, true);
      nDec.add(ventH);

      // High attic gable window (s=0.48, y=18.05) bridged across part4OBB North gable triangle
      const atticH = p4NPlacer.placeOnFacade(0.48, 18.05, 0.10);
      addBox(atticH, 0.80, 1.00, 0.24, materials.c02HoneyWood, 0, 0, -0.02, true);
      addBox(atticH, 0.68, 0.88, 0.22, materials.belfryDark, 0, 0, -0.01);
      addBox(atticH, 0.88, 0.10, 0.28, materials.lintelStone, 0, -0.52, 0.0, true);
      nDec.add(atticH);

      // Lush green climbing shrub in a stone planter at junction with part1 (s=0.94)
      const jG = p4NPlacer.groundAtS(0.94);
      const jH = p4NPlacer.placeOnFacade(0.94, jG, 0.42);
      const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.48, 10), stoneMat);
      planter.position.y = 0.22;
      planter.castShadow = true;
      jH.add(planter);
      const jGeo = createVolumetricCardGeo(true);
      const jRng = seededRng(44940);
      for (let i = 0; i < 11; i++) {
        const card = new THREE.Mesh(jGeo, materials.c14GardenIvyCard);
        const sc = 0.72 + jRng() * 0.46;
        card.scale.set(sc, sc * 0.96, sc);
        card.position.set((jRng() - 0.5) * 0.95, 0.65 + (i / 10) * 1.95, (jRng() - 0.5) * 0.55);
        card.rotation.set((jRng() - 0.5) * 0.3, jRng() * Math.PI * 2, 0);
        card.castShadow = true;
        card.receiveShadow = true;
        jH.add(card);
      }
      nDec.add(jH);
    }
  }

  // --- C-02 INTERIOR STONE COURTYARD, ACCESS RAMP, BLACK RAILINGS & SUBTLE WALL IVY ---
  if (c02Frame && part3) {
    const { vx, vz, ux, uz, toW, toUV } = c02Frame;

    const vOut = -1.35;
    const vIn = 1.05;
    const vLand = 3.05;
    const uBotOut = 8.85; // [-3.662, -1.128], meets the openable field gate latch post
    const uBotIn = 9.05; // [-2.834, -3.390], flush with moved part3 platform SE corner
    const uElb = 1.75;
    const yBot = 12.14;
    const yTop = 12.75;
    const rampYAt = (u) => {
      const t = Math.max(0, Math.min(1, (8.95 - u) / (8.95 - uElb)));
      return yBot + (yTop - yBot) * t;
    };

    const rampGroup = new THREE.Group();
    rampGroup.name = 'c02_courtyard_and_ramp';
    group.add(rampGroup);

    // 1. Interior courtyard stone paving (villageStonePlaza, +Y upward winding guaranteed by +u x -v)
    // Patch 1: West pocket between part4, ramp, moved part3 platform & part7
    rampGroup.add(
      buildCoonsTerrainSheet(
        [toW(-0.15, 13.38), toW(9.15, 13.38)],
        [toW(-0.15, 0.95), toW(9.15, 0.95)],
        [toW(-0.15, 13.38), toW(-0.15, 0.95)],
        [toW(9.15, 13.38), toW(9.15, 0.95)],
        14,
        16,
        0.056,
        getElevation,
        materials.villageStonePlaza,
        3.8
      )
    );
    // Patch 2: East connector between moved part3 North edge, Plaza Central NW & part7 5-arch arcade
    rampGroup.add(
      buildCoonsTerrainSheet(
        [toW(8.95, 13.38), toW(19.65, 13.38)],
        [toW(8.95, 7.55), toW(19.65, 7.55)],
        [toW(8.95, 13.38), toW(8.95, 7.55)],
        [toW(19.65, 13.38), toW(19.65, 7.55)],
        14,
        10,
        0.050,
        getElevation,
        materials.villageStonePlaza,
        3.8
      )
    );

    // 2. Ramp & L-shaped upper landing top limestone flagstone deck (auto upward +Y winding)
    const dVerts = [];
    const dUvs = [];
    const pushDeckTri = (a, bPt, c) => {
      const crossY = (bPt[2] - a[2]) * (c[0] - a[0]) - (bPt[0] - a[0]) * (c[2] - a[2]);
      const p = crossY >= 0 ? [a, bPt, c] : [a, c, bPt];
      for (const v of p) {
        dVerts.push(v[0], v[1], v[2]);
        const [lu, lv] = toUV(v[0], v[2]);
        dUvs.push(lu / 3.6, lv / 3.6);
      }
    };
    const pushDeckQuad = (a, bPt, c, d) => {
      pushDeckTri(a, bPt, c);
      pushDeckTri(a, c, d);
    };
    const w3 = (u, v, y) => {
      const [wx, wz] = toW(u, v);
      return [wx, y, wz];
    };

    // Sloped ramp deck across full 2.40 m unobstructed width flush with Plaza Central at bottom entry
    const entryOutY = Math.max(rampYAt(uBotOut), getElevation(...toW(uBotOut, vOut)) + 0.056);
    const entryInY = Math.max(rampYAt(uBotIn), getElevation(...toW(uBotIn, vIn)) + 0.056);
    pushDeckQuad(
      w3(uBotOut, vOut, entryOutY),
      w3(uBotIn, vIn, entryInY),
      w3(uElb, vIn, yTop),
      w3(uElb, vOut, yTop)
    );
    // Flat upper landing main section & North doorway jog right beside the barn door
    pushDeckQuad(
      w3(uElb, vOut, yTop),
      w3(uElb, vIn, yTop),
      w3(0.0, vIn, yTop),
      w3(0.0, vOut, yTop)
    );
    pushDeckQuad(
      w3(uElb, vIn, yTop),
      w3(uElb, vLand, yTop),
      w3(0.0, vLand, yTop),
      w3(0.0, vIn, yTop)
    );

    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute('position', new THREE.Float32BufferAttribute(dVerts, 3));
    deckGeo.setAttribute('uv', new THREE.Float32BufferAttribute(dUvs, 2));
    deckGeo.computeVertexNormals();
    const deckMesh = new THREE.Mesh(deckGeo, materials.villageStonePlaza);
    deckMesh.receiveShadow = true;
    rampGroup.add(deckMesh);

    // 3. Outward-facing stone retaining walls buried down to y = 9.5 m
    const addRetWall = (p1, p2, topY1, topY2) => {
      const mesh = new THREE.Mesh(buildSlopedWallQuad(p1, p2, 9.5, topY1, topY2, 3.0), stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      rampGroup.add(mesh);
    };
    addRetWall(toW(uBotOut, vOut), toW(uElb, vOut), entryOutY, yTop); // outer South sloped
    addRetWall(toW(uElb, vOut), toW(0.0, vOut), yTop, yTop); // outer South landing
    addRetWall(toW(0.0, vOut), toW(0.0, 0.0), yTop, yTop); // West end at barn corner
    addRetWall(toW(0.0, vLand), toW(uElb, vLand), yTop, yTop); // North landing
    addRetWall(toW(uElb, vLand), toW(uElb, vIn), yTop, yTop); // East landing
    addRetWall(toW(uElb, vIn), toW(uBotIn, vIn), yTop, entryInY); // inner North sloped
    // Closing bottom threshold skirt flush across full 2.40 m street mouth
    addRetWall(toW(uBotIn, vIn), toW(uBotOut, vOut), entryInY, entryOutY);

    // Dressed limestone coping cap along top edge of both retaining walls
    const addCopingBar = (pA, pB) => {
      const vA = new THREE.Vector3(...pA);
      const vB = new THREE.Vector3(...pB);
      const dir = vB.clone().sub(vA);
      const horiz = Math.hypot(dir.x, dir.z);
      const len = dir.length();
      if (len < 0.04) return;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.07, 0.18), materials.lintelStone);
      cap.position.copy(vA).addScaledVector(dir, 0.5);
      cap.rotation.order = 'YXZ';
      cap.rotation.y = Math.atan2(-dir.z, dir.x);
      cap.rotation.z = Math.atan2(dir.y, horiz);
      cap.castShadow = true;
      cap.receiveShadow = true;
      rampGroup.add(cap);
    };
    addCopingBar(w3(uBotOut, vOut + 0.06, entryOutY), w3(uElb, vOut + 0.06, yTop));
    addCopingBar(w3(uElb, vOut + 0.06, yTop), w3(0.0, vOut + 0.06, yTop));
    addCopingBar(w3(0.06, vOut + 0.06, yTop), w3(0.06, 0.0, yTop));
    addCopingBar(w3(uBotIn, vIn - 0.06, entryInY), w3(uElb - 0.06, vIn - 0.06, yTop));
    addCopingBar(w3(uElb - 0.06, vIn - 0.06, yTop), w3(uElb - 0.06, vLand - 0.06, yTop));
    addCopingBar(w3(uElb - 0.06, vLand - 0.06, yTop), w3(0.0, vLand - 0.06, yTop));

    // 4. Black wrought-iron railings on BOTH sides of the ramp & upper landing drop-off
    addRampBlackRailing(
      rampGroup,
      [
        w3(uBotOut, vOut + 0.06, entryOutY + 0.03),
        w3(uElb, vOut + 0.06, yTop + 0.03),
        w3(0.06, vOut + 0.06, yTop + 0.03),
        w3(0.06, 0.0, yTop + 0.03),
      ],
      0.94,
      materials.iron,
      collisionPolys,
      b.id
    );
    addRampBlackRailing(
      rampGroup,
      [
        w3(uBotIn - 0.06, vIn - 0.06, entryInY + 0.03),
        w3(uElb - 0.06, vIn - 0.06, yTop + 0.03),
        w3(uElb - 0.06, vLand - 0.06, yTop + 0.03),
        w3(0.06, vLand - 0.06, yTop + 0.03),
      ],
      0.94,
      materials.iron,
      collisionPolys,
      b.id
    );

    // 5. Subtle, restrained climbing ivy on the exposed courtyard portion of the ramp's inner retaining walls (~75-80% stone visible)
    const rIvyGeo = createVolumetricCardGeo(false);
    const rIvyRng = seededRng(20299);
    const rIvyClusters = [
      { pos: toW(5.1, vIn), top: rampYAt(5.1), nx: vx, nz: vz, tx: ux, tz: uz },
      { pos: toW(3.8, vIn), top: rampYAt(3.8), nx: vx, nz: vz, tx: ux, tz: uz },
      { pos: toW(2.5, vIn), top: rampYAt(2.5), nx: vx, nz: vz, tx: ux, tz: uz },
      { pos: toW(uElb, 2.2), top: yTop, nx: ux, nz: uz, tx: vx, tz: vz },
      { pos: toW(0.85, vLand), top: yTop, nx: vx, nz: vz, tx: ux, tz: uz },
    ];
    for (const cl of rIvyClusters) {
      const baseG = getElevation(cl.pos[0], cl.pos[1]);
      const wallH = Math.max(0.35, cl.top - baseG);
      const count = 3 + (rIvyRng() > 0.5 ? 1 : 0);
      for (let i = 0; i < count; i++) {
        const along = (rIvyRng() - 0.5) * 0.65;
        const outD = 0.06 + rIvyRng() * 0.03;
        const cy = baseG + wallH * (0.42 + rIvyRng() * 0.50);
        const card = new THREE.Mesh(rIvyGeo, materials.c14GardenIvyCard);
        const sc = 0.34 + rIvyRng() * 0.22;
        card.scale.set(sc, sc * 0.90, sc);
        card.position.set(cl.pos[0] + cl.tx * along + cl.nx * outD, cy, cl.pos[1] + cl.tz * along + cl.nz * outD);
        card.rotation.set((rIvyRng() - 0.5) * 0.16, Math.atan2(cl.nx, cl.nz) + (rIvyRng() - 0.5) * 0.35, (rIvyRng() - 0.5) * 0.4);
        card.castShadow = true;
        card.receiveShadow = true;
        rampGroup.add(card);
      }
    }

    // 6. Walkable surfaces so player smoothly walks up the ramp to the barn door landing
    walkSurfaces.push(
      makeWalkQuad(
        [toW(uBotOut, vOut), toW(0.0, vOut), toW(0.0, vIn), toW(uBotIn, vIn)],
        (x, z) => rampYAt(toUV(x, z)[0]),
        true
      ),
      makeWalkQuad(
        [toW(uElb, vIn), toW(0.0, vIn), toW(0.0, vLand), toW(uElb, vLand)],
        () => yTop,
        true
      )
    );
  }

  // --- 2-STORY PITCHED-ROOF STONE WING (part1) ---
  if (part1) {
    const ext = part1.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minG = Math.min(...elevs);
    const p1EaveY = 15.65;
    buildingMaxY = Math.max(buildingMaxY, p1EaveY + 2.4);
    registerCollisionPoly(collisionPolys, b.id, part1);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part1.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 3.2, p1EaveY, 3.3, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, p1EaveY, 3.3, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: false };
      group.add(decGroup);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: p1EaveY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }

    // Pitched clay-tile gable roof aligned along part1_e2 (E-W ridge parallel to North wall)
    const p1a = ext[2]; // (-25.06, -21.44) NW
    const p1b = ext[3]; // (-17.97, -20.48) NE
    const p1Len = Math.hypot(p1b[0] - p1a[0], p1b[1] - p1a[1]);
    const p1ux = (p1b[0] - p1a[0]) / p1Len;
    const p1uz = (p1b[1] - p1a[1]) / p1Len;
    const p1vx = -p1uz;
    const p1vz = p1ux;
    let p1MinU = Infinity,
      p1MaxU = -Infinity,
      p1MinV = Infinity,
      p1MaxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * p1ux + pz * p1uz;
      const v = px * p1vx + pz * p1vz;
      if (u < p1MinU) p1MinU = u;
      if (u > p1MaxU) p1MaxU = u;
      if (v < p1MinV) p1MinV = v;
      if (v > p1MaxV) p1MaxV = v;
    }
    const part1OBB = {
      cx: ((p1MinU + p1MaxU) * 0.5) * p1ux + ((p1MinV + p1MaxV) * 0.5) * p1vx,
      cz: ((p1MinU + p1MaxU) * 0.5) * p1uz + ((p1MinV + p1MaxV) * 0.5) * p1vz,
      ux: p1ux,
      uz: p1uz,
      vx: p1vx,
      vz: p1vz,
      lenU: p1MaxU - p1MinU,
      lenV: p1MaxV - p1MinV,
    };
    addUnifiedGableRoof(group, part1OBB, p1EaveY, 0.52, mainRoofMat, stoneMat, materials, -1, false);

    // Dark rain gutter along part1 North eave
    const p1GutterH = new THREE.Group();
    const gMidX = (p1a[0] + p1b[0]) * 0.5 - p1vx * 0.44;
    const gMidZ = (p1a[1] + p1b[1]) * 0.5 - p1vz * 0.44;
    p1GutterH.position.set(gMidX, p1EaveY - 0.16, gMidZ);
    p1GutterH.rotation.y = Math.atan2(-p1uz, p1ux);
    const p1Gutter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, p1Len + 0.9, 8),
      materials.iron
    );
    p1Gutter.rotation.z = Math.PI / 2;
    p1GutterH.add(p1Gutter);
    group.add(p1GutterH);

    // Traditional cylindrical plastered stone chimney near West/NW roof corner (-24.3, -20.2)
    const chGrp = new THREE.Group();
    chGrp.position.set(-24.3, p1EaveY + 0.4, -20.2);
    const chShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 1.85, 12), materials.c02GalleryCream);
    chShaft.position.y = 0.72;
    chShaft.castShadow = true;
    chShaft.receiveShadow = true;
    chGrp.add(chShaft);
    const chCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.39, 0.10, 12), materials.lintelStone);
    chCollar.position.y = 1.62;
    chGrp.add(chCollar);
    const chVent = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.22, 12), materials.belfryDark);
    chVent.position.y = 1.76;
    chGrp.add(chVent);
    const chCap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.12, 12), materials.iron);
    chCap.position.y = 1.92;
    chCap.castShadow = true;
    chGrp.add(chCap);
    group.add(chGrp);

    // North garden-facing facade of part1 (part1_e2: s=0 NE/left .. s=1 NW/right)
    const p1North = wallsMap.get(`${part1.id}_e2`);
    if (p1North) {
      const p1Dec = p1North.decGroup;
      const p1Placer = createFacadePlacer(
        p1a,
        p1b,
        (p1b[1] - p1a[1]) / p1Len,
        -(p1b[0] - p1a[0]) / p1Len,
        getElevation
      );

      const stepBaseG = Math.min(p1Placer.groundAtS(0.08), p1Placer.groundAtS(0.82));
      const p1StepY = stepBaseG + 0.52;
      const stepW = p1Len * 0.74;
      const stepH = p1Placer.placeOnFacade(0.45, 0, 0);
      // Lower stone step (anchored deep into terrain)
      const lowBot = stepBaseG - 0.6;
      const lowTop = p1StepY - 0.22;
      addBox(stepH, stepW, lowTop - lowBot, 0.88, materials.lintelStone, 0, (lowBot + lowTop) * 0.5, 0.44, true, true);
      // Upper stone step
      const upTop = p1StepY;
      addBox(stepH, stepW, upTop - lowBot, 0.52, materials.lintelStone, 0, (lowBot + upTop) * 0.5, 0.26, true, true);
      p1Dec.add(stepH);

      // Far-left small white rural tourism plaque (s=0.07) & stone planter shrub (s=0.04)
      const plG = p1Placer.groundAtS(0.07);
      const plaqueH = p1Placer.placeOnFacade(0.07, plG + 1.85, 0.03);
      addBox(plaqueH, 0.34, 0.42, 0.035, materials.c02GalleryCream, 0, 0, 0.02);
      p1Dec.add(plaqueH);

      const shG = p1Placer.groundAtS(0.04);
      const potLeftH = p1Placer.placeOnFacade(0.04, shG, 0.52);
      const leftPot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.38, 10), stoneMat);
      leftPot.position.y = 0.18;
      leftPot.castShadow = true;
      potLeftH.add(leftPot);
      const p1Rng = seededRng(21077);
      const p1CardGeo = createVolumetricCardGeo(true);
      for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(p1CardGeo, materials.c14GardenIvyCard);
        leaf.scale.set(0.55, 0.48, 0.55);
        leaf.position.set((p1Rng() - 0.5) * 0.36, 0.48 + p1Rng() * 0.24, (p1Rng() - 0.5) * 0.3);
        leaf.rotation.y = p1Rng() * Math.PI;
        potLeftH.add(leaf);
      }
      p1Dec.add(potLeftH);

      // Two vintage black wall lanterns flanking the ground-floor entrance door (s=0.23, s=0.56)
      for (const ls of [0.23, 0.56]) {
        const lH = p1Placer.placeOnFacade(ls, p1Placer.groundAtS(ls) + 2.10, 0.04);
        lanternRefs.push(addC02WallLantern(lH, 0.42, materials));
        p1Dec.add(lH);
      }

      // Ground floor entrance door (s=0.38): honey-oak door + glass slit + heavy dark timber lintel
      const p1DoorH = p1Placer.placeOnFacade(0.38, p1StepY, 0.03);
      addBox(p1DoorH, 1.56, 0.22, 0.16, materials.c02DarkWood, 0, 2.29, 0.05, true);
      addBox(p1DoorH, 1.12, 2.22, 0.06, materials.belfryDark, 0, 1.11, 0.02);
      addBox(p1DoorH, 1.02, 2.18, 0.05, materials.c02HoneyWood, 0, 1.09, 0.045, true);
      addBox(p1DoorH, 0.14, 0.88, 0.03, materials.darkGlass, 0, 1.38, 0.07);
      addBox(p1DoorH, 0.07, 0.07, 0.05, materials.lintelStone, -0.34, 1.02, 0.08);
      p1Dec.add(p1DoorH);

      // Ground floor honey-oak window (s=0.74) + heavy timber lintel + geranium flower box
      const gwY = p1Placer.groundAtS(0.74) + 1.60;
      const p1GWinH = p1Placer.placeOnFacade(0.74, gwY, 0.03);
      addBox(p1GWinH, 1.48, 0.22, 0.16, materials.c02DarkWood, 0, 0.70, 0.05, true);
      addBox(p1GWinH, 0.96, 1.18, 0.06, materials.c02HoneyWood, 0, 0, 0.035);
      addBox(p1GWinH, 0.80, 1.02, 0.04, materials.darkGlass, 0, 0, 0.058);
      addBox(p1GWinH, 1.18, 0.10, 0.16, materials.lintelStone, 0, -0.64, 0.06, true);
      // Terracotta window flower box with green foliage & red-orange geraniums
      addBox(p1GWinH, 0.92, 0.18, 0.20, materials.c15PotClay, 0, -0.50, 0.12, true);
      for (let fl = -3; fl <= 3; fl++) {
        const lf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), materials.c02IvyClusterMat);
        lf.position.set(fl * 0.12, -0.36 + (p1Rng() - 0.5) * 0.06, 0.14);
        p1GWinH.add(lf);
        if (Math.abs(fl) % 2 === 0 || Math.abs(fl) === 1) {
          const bl = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.058, 0),
            fl % 2 === 0 ? materials.c02TrumpetRedMat : materials.c02GeraniumRedMat
          );
          bl.position.set(fl * 0.12, -0.28 + (p1Rng() - 0.5) * 0.05, 0.19);
          p1GWinH.add(bl);
        }
      }
      p1Dec.add(p1GWinH);

      // Cylindrical carved stone pedestal (s=0.82, depthOut=0.78) topped with terracotta pot & plant
      const pedG = p1Placer.groundAtS(0.82);
      const pedH = p1Placer.placeOnFacade(0.82, pedG - 0.25, 0.78);
      const pedCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.20, 12), materials.lintelStone);
      pedCyl.position.y = 0.60;
      pedCyl.castShadow = true;
      pedCyl.receiveShadow = true;
      pedH.add(pedCyl);
      const pedPot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.26, 10), materials.c15PotClay);
      pedPot.position.y = 1.32;
      pedPot.castShadow = true;
      pedH.add(pedPot);
      for (let i = 0; i < 4; i++) {
        const pf = new THREE.Mesh(p1CardGeo, materials.c14GardenIvyCard);
        pf.scale.set(0.46, 0.42, 0.46);
        pf.position.set((p1Rng() - 0.5) * 0.18, 1.56, (p1Rng() - 0.5) * 0.18);
        pf.rotation.y = p1Rng() * Math.PI;
        pedH.add(pf);
      }
      p1Dec.add(pedH);

      // Two small potted plants on the right end of the stone steps
      for (const ps of [0.60, 0.69]) {
        const spH = p1Placer.placeOnFacade(ps, p1StepY, 0.34);
        const sPot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.20, 8), materials.c15PotClay);
        sPot.position.y = 0.10;
        sPot.castShadow = true;
        spH.add(sPot);
        const sLeaf = new THREE.Mesh(p1CardGeo, materials.c14GardenIvyCard);
        sLeaf.scale.set(0.44, 0.38, 0.44);
        sLeaf.position.set(0, 0.32, 0);
        sLeaf.rotation.y = ps * 10;
        spH.add(sLeaf);
        p1Dec.add(spH);
      }

      // First floor (s=0.38): honey-oak glazed balcony door + belly-bowed wrought-iron balcony
      const balSlabY = 13.05;
      const balH = p1Placer.placeOnFacade(0.38, balSlabY, 0.02);
      buildC02BellyBalcony(balH, 1.62, 0.56, 2, materials);
      p1Dec.add(balH);

      const bDoorH = p1Placer.placeOnFacade(0.38, balSlabY + 1.05, 0.03);
      addBox(bDoorH, 1.56, 0.22, 0.16, materials.c02DarkWood, 0, 1.16, 0.05, true);
      addBox(bDoorH, 1.02, 2.10, 0.06, materials.c02HoneyWood, 0, 0, 0.035);
      addBox(bDoorH, 0.84, 1.72, 0.04, materials.darkGlass, 0, 0.10, 0.058);
      addBox(bDoorH, 0.045, 1.76, 0.05, materials.c02HoneyWood, 0, 0.10, 0.068);
      p1Dec.add(bDoorH);

      // First floor (s=0.74): upper honey-oak window
      const uWinH = p1Placer.placeOnFacade(0.74, 14.10, 0.03);
      addBox(uWinH, 1.48, 0.22, 0.16, materials.c02DarkWood, 0, 0.73, 0.05, true);
      addBox(uWinH, 0.96, 1.24, 0.06, materials.c02HoneyWood, 0, 0, 0.035);
      addBox(uWinH, 0.80, 1.08, 0.04, materials.darkGlass, 0, 0, 0.058);
      addBox(uWinH, 1.18, 0.10, 0.16, materials.lintelStone, 0, -0.67, 0.06, true);
      p1Dec.add(uWinH);
    }
  }

  // --- REAR ANNEX (part2) WITH DENSE IVY/SHRUB DRAPERY ON WEST/SOUTH WALLS ---
  if (part2) {
    const ext = part2.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minG = Math.min(...elevs);
    const maxG = Math.max(...elevs);
    const topY = maxG + 2.85;
    registerCollisionPoly(collisionPolys, b.id, part2);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part2.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 3.0, topY, 3.4, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, topY, 3.4, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup: new THREE.Group(),
        width: edgeLen,
        height: topY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }
    addFlatWingRoofCap(group, ext, topY, slateRoofMat, 3.2);

    // Dense dark-green ivy/shrub drapery framing part2 West/South walls
    const p2IvyGeo = createVolumetricCardGeo(true);
    const p2Rng = seededRng(20288);
    const p2IvyEdges = [ext[1], ext[2], ext[3], ext[4], ext[5]];
    const p2IvyCards = [];
    for (let k = 0; k < p2IvyEdges.length - 1; k++) {
      const a = p2IvyEdges[k];
      const bPt = p2IvyEdges[k + 1];
      const segLen = Math.hypot(bPt[0] - a[0], bPt[1] - a[1]);
      const count = Math.max(4, Math.round(segLen * 2.8));
      for (let i = 0; i < count; i++) {
        const t = (i + p2Rng() * 0.8) / count;
        const wx = a[0] + (bPt[0] - a[0]) * t + (p2Rng() - 0.5) * 0.5;
        const wz = a[1] + (bPt[1] - a[1]) * t + (p2Rng() - 0.5) * 0.5;
        const gy = getElevation(wx, wz);
        p2IvyCards.push({
          x: wx,
          y: gy + 0.55 + p2Rng() * (topY - gy - 0.25),
          z: wz,
          s: 1.0 + p2Rng() * 0.72,
          ry: p2Rng() * Math.PI * 2,
          shade: 0.78 + p2Rng() * 0.34,
        });
      }
    }
    // Extra corner bush cluster centered around (-4.5, -33.5)
    for (let i = 0; i < 12; i++) {
      const wx = -4.5 + (p2Rng() - 0.5) * 2.4;
      const wz = -33.5 + (p2Rng() - 0.5) * 2.4;
      const gy = getElevation(wx, wz);
      p2IvyCards.push({
        x: wx,
        y: gy + 0.8 + p2Rng() * 2.4,
        z: wz,
        s: 1.25 + p2Rng() * 0.65,
        ry: p2Rng() * Math.PI * 2,
        shade: 0.74 + p2Rng() * 0.32,
      });
    }
    const p2IvyInst = new THREE.InstancedMesh(p2IvyGeo, materials.c14GardenIvyCard, p2IvyCards.length);
    p2IvyInst.castShadow = true;
    p2IvyInst.receiveShadow = true;
    const p2Dummy = new THREE.Object3D();
    const p2Tint = new THREE.Color();
    p2IvyCards.forEach((c, idx) => {
      p2Dummy.position.set(c.x, c.y, c.z);
      p2Dummy.rotation.set((p2Rng() - 0.5) * 0.22, c.ry, 0);
      p2Dummy.scale.set(c.s, c.s * 0.92, c.s);
      p2Dummy.updateMatrix();
      p2IvyInst.setMatrixAt(idx, p2Dummy.matrix);
      p2Tint.setRGB(c.shade * 0.92, c.shade * 1.06, c.shade * 0.84);
      p2IvyInst.setColorAt(idx, p2Tint);
    });
    p2IvyInst.instanceMatrix.needsUpdate = true;
    if (p2IvyInst.instanceColor) p2IvyInst.instanceColor.needsUpdate = true;
    group.add(p2IvyInst);
  }

  // --- NORTH-WEST LAWN GARDEN (césped, cerca de madera y árboles — SIN mesas) ---
  {
    const lawnGroup = new THREE.Group();
    lawnGroup.name = 'c02_nw_garden';

    // 1. Terrain-conforming green lawn sheet
    const botPoly = [[-25.06, -21.44], [-17.97, -20.48], [-8.32, -17.61], [-6.46, -18.40]];
    const topPoly = [[-21.8, -38.5], [-14.0, -37.6], [-5.8, -36.5]];
    const leftPoly = [[-21.8, -38.5], [-23.4, -30.0], [-25.06, -21.44]];
    const rightPoly = [[-5.8, -36.5], [-4.0, -29.0], [-6.46, -18.40]];
    lawnGroup.add(
      buildCoonsTerrainSheet(
        topPoly,
        botPoly,
        leftPoly,
        rightPoly,
        18,
        18,
        0.06,
        getElevation,
        materials.c14GardenGrass,
        6.0
      )
    );

    // 2. Low stone retaining curb + 2-rail rustic wooden fence (alley between part4 & part6 stays open)
    const addSlopedBox = (parent, pA, pB, h, thick, mat) => {
      const vA = new THREE.Vector3(...pA);
      const vB = new THREE.Vector3(...pB);
      const dir = vB.clone().sub(vA);
      const horiz = Math.hypot(dir.x, dir.z);
      const len = dir.length();
      if (len < 0.05) return;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), mat);
      mesh.position.copy(vA).addScaledVector(dir, 0.5);
      mesh.rotation.order = 'YXZ';
      mesh.rotation.y = Math.atan2(-dir.z, dir.x);
      mesh.rotation.z = Math.atan2(dir.y, horiz);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
    };

    const fenceWaypoints = [
      [-25.06, -21.44],
      [-23.4, -30.0],
      [-21.8, -38.5],
      [-13.8, -37.5],
      [-5.8, -36.5],
    ];
    for (let sIdx = 0; sIdx < fenceWaypoints.length - 1; sIdx++) {
      const a = fenceWaypoints[sIdx];
      const bPt = fenceWaypoints[sIdx + 1];
      const dx = bPt[0] - a[0];
      const dz = bPt[1] - a[1];
      const segLen = Math.hypot(dx, dz);
      const nx = -dz / segLen;
      const nz = dx / segLen;
      const halfT = 0.21;
      registerCollisionPoly(collisionPolys, b.id, {
        exterior: [
          [a[0] + nx * halfT, a[1] + nz * halfT],
          [bPt[0] + nx * halfT, bPt[1] + nz * halfT],
          [bPt[0] - nx * halfT, bPt[1] - nz * halfT],
          [a[0] - nx * halfT, a[1] - nz * halfT],
        ],
        holes: [],
      }, { jumpable: true });

      const numBays = Math.max(2, Math.round(segLen / 2.2));
      for (let k = 0; k <= numBays; k++) {
        const t = k / numBays;
        const px = a[0] + dx * t;
        const pz = a[1] + dz * t;
        const gy = getElevation(px, pz);
        // Vertical weathered wooden post sitting cleanly on top of stone coping
        addBox(lawnGroup, 0.11, 1.08, 0.11, materials.c02FenceWood, px, gy + 0.55 + 0.54, pz, true, true);
        if (k < numBays) {
          const tNext = (k + 1) / numBays;
          const qx = a[0] + dx * tNext;
          const qz = a[1] + dz * tNext;
          const gyQ = getElevation(qx, qz);
          // Stone curb (buried 1.3 m below terrain, visible 0.55 m above lawn)
          const curbH = 1.85;
          addSlopedBox(
            lawnGroup,
            [px, gy + 0.55 - curbH * 0.5, pz],
            [qx, gyQ + 0.55 - curbH * 0.5, qz],
            curbH,
            0.42,
            stoneMat
          );
          // Flat limestone coping
          addSlopedBox(
            lawnGroup,
            [px, gy + 0.56, pz],
            [qx, gyQ + 0.56, qz],
            0.09,
            0.48,
            materials.lintelStone
          );
          // Two horizontal rustic wooden rails (+0.42 m and +0.88 m above coping)
          for (const railOff of [0.42, 0.88]) {
            addSlopedBox(
              lawnGroup,
              [px, gy + 0.55 + railOff, pz],
              [qx, gyQ + 0.55 + railOff, qz],
              0.10,
              0.08,
              materials.c02FenceWood
            );
          }
        }
      }
    }

    // 3. Decorative grey limestone boulder near West fence (-23.2, -28.6)
    const bX = -23.2;
    const bZ = -28.6;
    const boulder = new THREE.Mesh(new THREE.DodecahedronGeometry(0.52, 1), materials.lintelStone);
    boulder.scale.set(1.22, 0.78, 0.96);
    boulder.position.set(bX, getElevation(bX, bZ) + 0.28, bZ);
    boulder.rotation.set(0.2, 0.65, 0.12);
    boulder.castShadow = true;
    boulder.receiveShadow = true;
    lawnGroup.add(boulder);

    // 4. Hero broad-canopy deciduous tree at (-23.8, -25.6) + companion tree at (-18.2, -35.8)
    const tRng = seededRng(20256);
    const tx = -23.8;
    const tz = -25.6;
    const ty = getElevation(tx, tz);
    const heroTree = new THREE.Group();
    heroTree.position.set(tx, ty, tz);
    lawnGroup.add(heroTree);

    addBranchSegment(heroTree, [0, -0.6, 0], [0.25, 2.5, -0.15], 0.42, 0.28, materials.c14TreeBark);
    for (let r = 0; r < 3; r++) {
      const ra = (r / 3) * Math.PI * 2 + 0.5;
      addBranchSegment(
        heroTree,
        [Math.cos(ra) * 0.62, -0.25, Math.sin(ra) * 0.62],
        [Math.cos(ra) * 0.16, 0.9, Math.sin(ra) * 0.16],
        0.22,
        0.14,
        materials.c14TreeBark
      );
    }

    const heroLimbs = [
      { end: [3.6, 6.2, 1.8], r0: 0.20, r1: 0.08 },
      { end: [4.2, 7.6, -1.6], r0: 0.21, r1: 0.09 },
      { end: [1.4, 8.8, -3.4], r0: 0.19, r1: 0.08 },
      { end: [-2.8, 7.4, -2.6], r0: 0.19, r1: 0.08 },
      { end: [-3.4, 6.5, 1.9], r0: 0.18, r1: 0.08 },
      { end: [0.4, 9.2, 0.9], r0: 0.20, r1: 0.08 },
    ];
    const heroCenters = [];
    for (const limb of heroLimbs) {
      const mid = [limb.end[0] * 0.48, 2.4 + (limb.end[1] - 2.4) * 0.52, limb.end[2] * 0.48];
      addBranchSegment(heroTree, [0.25, 2.4, -0.15], mid, limb.r0, (limb.r0 + limb.r1) * 0.54, materials.c14TreeBark);
      addBranchSegment(heroTree, mid, limb.end, (limb.r0 + limb.r1) * 0.54, limb.r1, materials.c14TreeBark);
      heroCenters.push({ x: tx + limb.end[0], y: ty + limb.end[1], z: tz + limb.end[2], rad: 2.35 });
      for (let s = 0; s < 2; s++) {
        const subEnd = [
          limb.end[0] + (tRng() - 0.5) * 2.8,
          limb.end[1] + 0.3 + tRng() * 1.4,
          limb.end[2] + (tRng() - 0.5) * 2.8,
        ];
        addBranchSegment(heroTree, mid, subEnd, limb.r1 * 1.15, 0.055, materials.c14TreeBark);
        heroCenters.push({ x: tx + subEnd[0], y: ty + subEnd[1], z: tz + subEnd[2], rad: 2.1 });
      }
    }
    heroCenters.push({ x: tx + 0.6, y: ty + 8.6, z: tz - 0.4, rad: 2.6 });
    heroCenters.push({ x: tx + 2.2, y: ty + 7.2, z: tz + 0.6, rad: 2.4 });
    heroCenters.push({ x: tx - 1.4, y: ty + 7.2, z: tz - 0.8, rad: 2.3 });

    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [tx - 0.45, tz - 0.45],
        [tx + 0.45, tz - 0.45],
        [tx + 0.45, tz + 0.45],
        [tx - 0.45, tz + 0.45],
      ],
      holes: [],
    });

    // Companion lighter-green deciduous tree in NW garden corner (-18.2, -35.8)
    const cx = -18.2;
    const cz = -35.8;
    const cy = getElevation(cx, cz);
    const compTree = new THREE.Group();
    compTree.position.set(cx, cy, cz);
    lawnGroup.add(compTree);
    addBranchSegment(compTree, [0, -0.5, 0], [0.1, 2.4, 0], 0.24, 0.14, materials.c14TreeBark);
    const compCenters = [];
    for (const [bx, by, bz] of [
      [-1.8, 4.9, 1.2],
      [1.9, 5.2, 0.8],
      [0.8, 5.8, -1.6],
      [-1.3, 5.4, -1.4],
      [0.2, 6.4, 0.2],
    ]) {
      addBranchSegment(compTree, [0.1, 2.2, 0], [bx, by, bz], 0.12, 0.05, materials.c14TreeBark);
      compCenters.push({ x: cx + bx, y: cy + by, z: cz + bz, rad: 1.85 });
    }
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [cx - 0.3, cz - 0.3],
        [cx + 0.3, cz - 0.3],
        [cx + 0.3, cz + 0.3],
        [cx - 0.3, cz + 0.3],
      ],
      holes: [],
    });

    // Single InstancedMesh for hero (~140 clusters) + companion (~45 clusters) foliage
    const allCards = [];
    for (const c of heroCenters) {
      const n = c.rad >= 2.3 ? 7 : 6;
      for (let i = 0; i < n; i++) {
        const ang = tRng() * Math.PI * 2;
        const rr = Math.pow(tRng(), 0.65) * c.rad;
        const dy = (tRng() - 0.45) * c.rad * 0.85;
        const sz = 1.65 + tRng() * 1.15;
        const shade = dy > 0.2 ? 1.04 + tRng() * 0.2 : 0.80 + tRng() * 0.22;
        allCards.push({
          x: c.x + Math.cos(ang) * rr,
          y: c.y + dy,
          z: c.z + Math.sin(ang) * rr,
          s: sz,
          rx: (tRng() - 0.5) * 0.5,
          ry: tRng() * Math.PI * 2,
          rz: (tRng() - 0.5) * 0.35,
          r: shade * 0.96,
          g: shade * 1.06,
          b: shade * 0.80,
        });
      }
    }
    for (const c of compCenters) {
      for (let i = 0; i < 9; i++) {
        const ang = tRng() * Math.PI * 2;
        const rr = Math.pow(tRng(), 0.65) * c.rad;
        const dy = (tRng() - 0.42) * c.rad * 0.8;
        const sz = 1.35 + tRng() * 0.9;
        const shade = 1.02 + tRng() * 0.28;
        allCards.push({
          x: c.x + Math.cos(ang) * rr,
          y: c.y + dy,
          z: c.z + Math.sin(ang) * rr,
          s: sz,
          rx: (tRng() - 0.5) * 0.5,
          ry: tRng() * Math.PI * 2,
          rz: (tRng() - 0.5) * 0.35,
          r: shade * 1.08,
          g: shade * 1.24,
          b: shade * 0.72,
        });
      }
    }
    const treeInst = new THREE.InstancedMesh(createVolumetricCardGeo(true), materials.c14TreeLeafCard, allCards.length);
    treeInst.castShadow = true;
    treeInst.receiveShadow = true;
    const tDummy = new THREE.Object3D();
    const tTint = new THREE.Color();
    allCards.forEach((p, idx) => {
      tDummy.position.set(p.x, p.y, p.z);
      tDummy.rotation.set(p.rx, p.ry, p.rz);
      tDummy.scale.set(p.s, p.s * 0.92, p.s);
      tDummy.updateMatrix();
      treeInst.setMatrixAt(idx, tDummy.matrix);
      tTint.setRGB(p.r, p.g, p.b);
      treeInst.setColorAt(idx, tTint);
    });
    treeInst.instanceMatrix.needsUpdate = true;
    if (treeInst.instanceColor) treeInst.instanceColor.needsUpdate = true;
    lawnGroup.add(treeInst);

    group.add(lawnGroup);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: Math.max(buildingMaxY, unifiedEaveY + 3.6),
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: 8.5,
      z: 1.5,
      lookX: -2.5,
      lookZ: -14.0,
      pitch: 0.13,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachadas Este/Oeste ocres, borda con hiedra, ala de piedra y jardín con cerca de madera y árboles)',
  };
}
