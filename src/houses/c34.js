import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

/**
 * Adds a weathered pale silver-grey slate gable roof with dark timber eave rafters/fascia overhang.
 */
function addC34SlateGableRoof(group, obb, eaveY, pitchSlope, roofMat, gableMat, timberMat) {
  const eave = 0.50;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeH = Math.min(3.2, Math.max(1.4, obb.lenV * 0.5 * pitchSlope));

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.16);
  const a1 = pt(+halfL, -halfW, eaveY - 0.16);
  const b0 = pt(-halfL, +halfW, eaveY - 0.16);
  const b1 = pt(+halfL, +halfW, eaveY - 0.16);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.16);
  const roofU = (halfL * 2) / 3.0;
  const roofV = slopeLen / 2.2;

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

  // Subtle pale slate ridge cap
  const ridgeGeo = new THREE.CylinderGeometry(0.095, 0.095, halfL * 2 + 0.06, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMat = new THREE.MeshStandardMaterial({ color: 0xa2a7ab, roughness: 0.90 });
  const ridgeMesh = new THREE.Mesh(ridgeGeo, ridgeMat);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.03, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // Closed triangular gable end walls
  const gL = obb.lenU * 0.5 - 0.02;
  const gW = obb.lenV * 0.5;
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        ...pt(-gL, +gW, eaveY),
        ...pt(-gL, -gW, eaveY),
        ...pt(-gL, 0, eaveY + ridgeH),
        ...pt(+gL, -gW, eaveY),
        ...pt(+gL, +gW, eaveY),
        ...pt(+gL, 0, eaveY + ridgeH),
      ]),
      3
    )
  );
  gGeo.setAttribute(
    'uv',
    new THREE.BufferAttribute(
      new Float32Array([
        0, 0, (gW * 2) / 3.0, 0, gW / 3.0, ridgeH / 3.0,
        0, 0, (gW * 2) / 3.0, 0, gW / 3.0, ridgeH / 3.0,
      ]),
      2
    )
  );
  gGeo.computeVertexNormals();
  const gMat = gableMat.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(gGeo, gMat);
  gMesh.castShadow = true;
  gMesh.receiveShadow = true;
  group.add(gMesh);

  // Dark timber eave fascia & projecting gable verge rafters casting crisp overhang shadow
  const addBeam = (pA, pB, h, thick) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = vB.clone().sub(vA);
    const len = dir.length();
    if (len < 0.05) return;
    const horiz = Math.hypot(dir.x, dir.z);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), timberMat);
    mesh.position.copy(vA).addScaledVector(dir, 0.5);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = Math.atan2(-dir.z, dir.x);
    mesh.rotation.z = Math.atan2(dir.y, horiz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  for (const [endA, endB, endR] of [[a0, b0, r0], [a1, b1, r1]]) {
    addBeam([endA[0], endA[1] - 0.05, endA[2]], [endR[0], endR[1] - 0.05, endR[2]], 0.13, 0.10);
    addBeam([endB[0], endB[1] - 0.05, endB[2]], [endR[0], endR[1] - 0.05, endR[2]], 0.13, 0.10);
  }
  addBeam([a0[0], a0[1] - 0.06, a0[2]], [a1[0], a1[1] - 0.06, a1[2]], 0.12, 0.08);
  addBeam([b0[0], b0[1] - 0.06, b0[2]], [b1[0], b1[1] - 0.06, b1[2]], 0.12, 0.08);
  return ridgeH;
}

/**
 * Borda / Casa C-34 (22152B00500396):
 * pequeña borda tradicional de piedra gris-beige suave con cubierta de losa de pizarra
 * gris plateada envejecida a dos aguas, alero de madera oscura y portalón bajo en arco de piedra.
 */
export function buildHouseC34(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const part = b.parts[0];
  if (!part) return { walls: wallsMap, mainFacade: null, buildingMaxY: 0, lanternRefs: [] };

  registerCollisionPoly(collisionPolys, b.id, part);

  const ext = part.exterior;
  const elevs = ext.map(([x, z]) => getElevation(x, z));
  const minG = Math.min(...elevs);
  const maxG = Math.max(...elevs);
  const baseY = minG - 3.6;
  const eaveY = maxG + 2.25;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c34Stone.map,
    bumpMap: materials.c34Stone.bumpMap,
    bumpScale: 0.12,
    roughness: 0.94,
    metalness: 0.01,
  });
  const archStoneMat = new THREE.MeshStandardMaterial({
    color: 0xa49e92,
    roughness: 0.92,
    metalness: 0.01,
  });
  const slateRoofMat = createRoofMaterial(materials.c34SlateRoof, 1.0, 1.0);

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
    const isFront = i === 1;
    const wallKey = `${part.id}_e${i}`;

    const mesh = new THREE.Mesh(buildWallQuad(p1, p2, baseY, eaveY, 3.0, false), stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFront };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const overlay = new THREE.Mesh(
      buildWallQuad(p1, p2, midGroundY - 0.15, eaveY, 3.0, true),
      new THREE.MeshStandardMaterial({ visible: false })
    );
    overlay.position.set(nx * 0.04, 0, nz * 0.04);
    overlay.visible = false;
    overlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(overlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFront };
    group.add(decGroup);

    const info = {
      wallKey,
      label: isFront
        ? `Fachada principal (Suroeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: overlay,
      decGroup,
      width: edgeLen,
      height: eaveY - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isFront) mainFacadeInfo = info;
  }

  // Sun-bleached pale silver-grey slate gable roof aligned along e0 (SW-NE ridge)
  const rp1 = ext[0]; // [43.83, -126.64] NE
  const rp2 = ext[1]; // [38.57, -120.87] SW
  const rLen = Math.hypot(rp1[0] - rp2[0], rp1[1] - rp2[1]);
  const ux = (rp1[0] - rp2[0]) / rLen; // SW -> NE
  const uz = (rp1[1] - rp2[1]) / rLen;
  const vx = uz;
  const vz = -ux;
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  for (const [px, pz] of ext) {
    const u = px * ux + pz * uz;
    const v = px * vx + pz * vz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const obb = {
    cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
    cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  const ridgeH = addC34SlateGableRoof(group, obb, eaveY, 0.68, slateRoofMat, stoneMat, materials.darkTimber);

  // SW gable entrance facade (e1): low-spring arch, flush rustic stone surround, plank barn door & shelf
  if (mainFacadeInfo) {
    const fp1 = ext[1]; // [38.57, -120.87]
    const fp2 = ext[2]; // [34.69, -124.41]
    const fLen = Math.hypot(fp2[0] - fp1[0], fp2[1] - fp1[1]);
    const fPlacer = createFacadePlacer(fp1, fp2, (fp2[1] - fp1[1]) / fLen, -(fp2[0] - fp1[0]) / fLen, getElevation);
    const doorG = fPlacer.groundAtS(0.50);
    const dHolder = fPlacer.placeOnFacade(0.50, doorG, 0.02);

    const openW = 1.85;
    const halfW = openW * 0.5;
    const springY = 1.08;
    const archR = 0.92;

    // Dark recessed interior shadow inside arch
    const archShape = new THREE.Shape();
    archShape.moveTo(-halfW, 0);
    archShape.lineTo(-halfW, springY);
    archShape.absarc(0, springY, archR, Math.PI, 0, true);
    archShape.lineTo(halfW, 0);
    archShape.closePath();
    const archDark = new THREE.Mesh(
      new THREE.ExtrudeGeometry(archShape, { depth: 0.06, bevelEnabled: false, curveSegments: 18 }),
      materials.belfryDark
    );
    archDark.position.z = 0.0;
    dHolder.add(archDark);

    // Flush rustic stone arch surround ring (subtle depth = 0.06 m)
    const ringOuter = new THREE.Shape();
    ringOuter.moveTo(-(halfW + 0.19), 0);
    ringOuter.lineTo(-(halfW + 0.19), springY);
    ringOuter.absarc(0, springY, archR + 0.19, Math.PI, 0, true);
    ringOuter.lineTo(halfW + 0.19, 0);
    ringOuter.lineTo(halfW, 0);
    ringOuter.lineTo(halfW, springY);
    ringOuter.absarc(0, springY, archR, 0, Math.PI, false);
    ringOuter.lineTo(-halfW, 0);
    ringOuter.closePath();
    const ringMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(ringOuter, { depth: 0.06, bevelEnabled: false, curveSegments: 18 }),
      archStoneMat
    );
    ringMesh.position.z = 0.012;
    ringMesh.castShadow = false;
    ringMesh.receiveShadow = true;
    dHolder.add(ringMesh);

    // Weathered wooden plank barn door leaf on left side of doorway
    addBox(dHolder, 0.62, springY + 0.14, 0.055, materials.c02BarnDoor, -halfW - 0.34, (springY + 0.14) * 0.5, 0.055, true);
    addBox(dHolder, 0.58, 0.08, 0.075, materials.darkTimber, -halfW - 0.34, 0.32, 0.075);
    addBox(dHolder, 0.58, 0.08, 0.075, materials.darkTimber, -halfW - 0.34, 0.96, 0.075);

    // Subtle small potted shelf detail to the right of the arch
    const shX = halfW + 0.54;
    addBox(dHolder, 0.44, 0.05, 0.18, materials.c31SleeperWood, shX, 0.96, 0.09, true);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 8), materials.c15PotClay);
    pot.position.set(shX - 0.08, 1.045, 0.10);
    dHolder.add(pot);
    const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), materials.c27IvyGreen);
    tuft.position.set(shX - 0.08, 1.15, 0.10);
    dHolder.add(tuft);

    mainFacadeInfo.decGroup.add(dHolder);
  }

  // Traditional Pyrenean vegetable garden (huerto) occupying the entire parcel in front of C-34
  const huertoWalkSurfaces = buildC34Huerto(group, getElevation, materials, collisionPolys);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: eaveY + ridgeH + 0.3,
    lanternRefs: [],
    walkSurfaces: huertoWalkSurfaces,
    customFocus: {
      x: 26.8,
      z: -112.6,
      lookX: 33.5,
      lookZ: -124.0,
      pitch: -0.06,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (borda de piedra gris-beige suave, cubierta de pizarra plateada con alero de madera, portalón en arco y huerto con judías, tomates, acelgas, borrajas, pimientos, patatas y cebollas)',
  };
}

function huertoRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function samplePolyline2D(pts, t) {
  const ct = Math.max(0, Math.min(1, t));
  if (pts.length === 1) return [pts[0][0], pts[0][1]];
  const lens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens.push(l);
    total += l;
  }
  const target = ct * total;
  let acc = 0;
  for (let i = 0; i < lens.length; i++) {
    if (acc + lens[i] >= target || i === lens.length - 1) {
      const f = lens[i] > 1e-6 ? (target - acc) / lens[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    }
    acc += lens[i];
  }
  return [pts[pts.length - 1][0], pts[pts.length - 1][1]];
}

function buildHuertoCoonsSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffsetFn, getElevation, mat, uvScale) {
  const c00 = topPoly[0];
  const c10 = topPoly[topPoly.length - 1];
  const c01 = botPoly[0];
  const c11 = botPoly[botPoly.length - 1];
  const verts = [];
  const uvs = [];
  const indices = [];

  for (let j = 0; j <= nz; j++) {
    const v = j / nz;
    const lv = samplePolyline2D(leftPoly, v);
    const rv = samplePolyline2D(rightPoly, v);
    for (let i = 0; i <= nx; i++) {
      const u = i / nx;
      const tu = samplePolyline2D(topPoly, u);
      const bu = samplePolyline2D(botPoly, u);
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
      const ax = verts[i10 * 3] - verts[i00 * 3];
      const az = verts[i10 * 3 + 2] - verts[i00 * 3 + 2];
      const bx = verts[i01 * 3] - verts[i00 * 3];
      const bz = verts[i01 * 3 + 2] - verts[i00 * 3 + 2];
      if (bz * ax - bx * az >= 0) indices.push(i00, i01, i11, i00, i11, i10);
      else indices.push(i00, i11, i01, i00, i10, i11);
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

function buildPathRibbon(waypoints, getElevation, mat, yOffset = 0.062) {
  const verts = [];
  const uvs = [];
  const indices = [];
  let acc = 0;
  for (let j = 0; j < waypoints.length; j++) {
    const prev = waypoints[Math.max(0, j - 1)];
    const cur = waypoints[j];
    const next = waypoints[Math.min(waypoints.length - 1, j + 1)];
    if (j > 0) acc += Math.hypot(cur[0] - prev[0], cur[1] - prev[1]);
    const tx = next[0] - prev[0];
    const tz = next[1] - prev[1];
    const tl = Math.hypot(tx, tz) || 1;
    const lx = tz / tl;
    const lz = -tx / tl;
    const hw = cur[2];
    const segs = 4;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const off = (u - 0.5) * 2 * hw;
      const wx = cur[0] - lx * off;
      const wz = cur[1] - lz * off;
      verts.push(wx, getElevation(wx, wz) + yOffset, wz);
      uvs.push(u, acc / 3.0);
    }
  }
  const stride = 5;
  for (let j = 0; j < waypoints.length - 1; j++) {
    for (let i = 0; i < 4; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      const ax = verts[b * 3] - verts[a * 3];
      const az = verts[b * 3 + 2] - verts[a * 3 + 2];
      const bx = verts[c * 3] - verts[a * 3];
      const bz = verts[c * 3 + 2] - verts[a * 3 + 2];
      if (bz * ax - bx * az >= 0) indices.push(a, c, d, a, d, b);
      else indices.push(a, d, c, a, b, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

function addPole3D(parent, pA, pB, rBot, rTop, mat, cast = true) {
  const vA = new THREE.Vector3(...pA);
  const vB = new THREE.Vector3(...pB);
  const dir = vB.clone().sub(vA);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 6), mat);
  mesh.position.copy(vA).add(vB).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Builds a raised terrain-conforming furrowed soil bed with slim rustic wood edging.
 * Returns helpers to map bed-local (lx, lz) into world (x, y, z) sitting flush on the furrows.
 */
function addSoilBed(parent, cx, cz, w, d, yaw, rows, ridgeH, getElevation, materials) {
  const co = Math.cos(yaw);
  const si = Math.sin(yaw);
  const toW = (lx, lz) => [cx + lx * co - lz * si, cz + lx * si + lz * co];
  const baseH = 0.11;

  const ridgeOff = (lx) => {
    const u = lx / w + 0.5;
    return Math.pow(Math.max(0, Math.sin(u * rows * Math.PI)), 1.35) * ridgeH;
  };
  const soilTopY = (lx, lz) => {
    const [wx, wz] = toW(lx, lz);
    const edgeU = Math.min(0.5 - Math.abs(lx / w), 0.5 - Math.abs(lz / d));
    const skirt = Math.max(0, Math.min(1, edgeU / 0.08));
    return getElevation(wx, wz) + 0.048 + baseH * skirt + ridgeOff(lx) * skirt;
  };

  // Subdivided terrain-conforming soil mound
  const nx = 14;
  const nz = 12;
  const pos = [];
  const uvs = [];
  const idx = [];
  for (let j = 0; j <= nz; j++) {
    const lz = (j / nz - 0.5) * d;
    for (let i = 0; i <= nx; i++) {
      const lx = (i / nx - 0.5) * w;
      const [wx, wz] = toW(lx, lz);
      pos.push(wx, soilTopY(lx, lz), wz);
      uvs.push((lx / w + 0.5) * (w / 1.8), (lz / d + 0.5) * (d / 1.8));
    }
  }
  const stride = nx + 1;
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const dIdx = c + 1;
      const ax = pos[b * 3] - pos[a * 3];
      const az = pos[b * 3 + 2] - pos[a * 3 + 2];
      const bx = pos[c * 3] - pos[a * 3];
      const bz = pos[c * 3 + 2] - pos[a * 3 + 2];
      if (bz * ax - bx * az >= 0) idx.push(a, c, dIdx, a, dIdx, b);
      else idx.push(a, dIdx, c, a, b, dIdx);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const soilMesh = new THREE.Mesh(geo, materials.c34TilledSoil);
  soilMesh.receiveShadow = true;
  parent.add(soilMesh);

  // Slim rustic weathered wooden bed planks hugging terrain along all 4 sides
  const boardSegs = 4;
  const addBorderRun = (p0, p1) => {
    for (let s = 0; s < boardSegs; s++) {
      const f0 = s / boardSegs;
      const f1 = (s + 1) / boardSegs;
      const a = [p0[0] + (p1[0] - p0[0]) * f0, p0[1] + (p1[1] - p0[1]) * f0];
      const bPt = [p0[0] + (p1[0] - p0[0]) * f1, p0[1] + (p1[1] - p0[1]) * f1];
      const mx = (a[0] + bPt[0]) * 0.5;
      const mz = (a[1] + bPt[1]) * 0.5;
      const segLen = Math.hypot(bPt[0] - a[0], bPt[1] - a[1]) + 0.04;
      const gy = (getElevation(a[0], a[1]) + getElevation(bPt[0], bPt[1])) * 0.5;
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(segLen, 0.14, 0.06),
        materials.c34CrateWoodMat
      );
      board.position.set(mx, gy + 0.085, mz);
      board.rotation.y = Math.atan2(-(bPt[1] - a[1]), bPt[0] - a[0]);
      board.receiveShadow = true;
      board.castShadow = false;
      parent.add(board);
    }
  };
  const c0 = toW(-w * 0.5, -d * 0.5);
  const c1 = toW(w * 0.5, -d * 0.5);
  const c2 = toW(w * 0.5, d * 0.5);
  const c3 = toW(-w * 0.5, d * 0.5);
  addBorderRun(c0, c1);
  addBorderRun(c1, c2);
  addBorderRun(c2, c3);
  addBorderRun(c3, c0);

  return { toW, soilTopY, yaw };
}

/**
 * Adds a complete walkable traditional Pyrenean vegetable garden (huerto) occupying the
 * entire blue-marked parcel in front of C-34, with all 7 requested crops:
 * judías, tomates, acelgas, borrajas, pimientos, patatas y cebollas.
 */
function buildC34Huerto(group, _worldGetElevation, materials, collisionPolys) {
  const huerto = new THREE.Group();
  huerto.name = 'c34_huerto';

  // Dead-flat upper terrace matching C-34's arched SW doorway (separated from C-45's lower lawn by a stone retaining wall)
  const HUERTO_Y = 1.85;
  const getElevation = () => HUERTO_Y;

  // 1. Margin grass base covering the entire flat parcel flush with the dividing wall centerline
  const topPoly = [[27.10, -133.50], [31.45, -132.34], [35.80, -131.17], [40.14, -130.01]];
  const botPoly = [[26.20, -107.10], [32.90, -110.30], [39.62, -113.54]];
  const leftPoly = [
    [27.10, -133.50],
    [27.00, -127.50],
    [24.90, -120.50],
    [25.10, -114.00],
    [26.20, -109.50],
    [26.20, -107.10],
  ];
  const rightPoly = [[40.14, -130.01], [41.50, -123.50], [41.20, -117.00], [39.62, -113.54]];
  const grassMesh = buildHuertoCoonsSheet(
    topPoly,
    botPoly,
    leftPoly,
    rightPoly,
    22,
    22,
    0.048,
    getElevation,
    materials.c34HuertoMarginGrass,
    4.5
  );
  grassMesh.userData.isWalkableGround = true;
  huerto.add(grassMesh);

  // 2. Walkable packed-earth paths & forecourt outside C-34's arched doorway
  const pathMain = buildPathRibbon(
    [
      [25.7, -111.7, 0.85],
      [28.6, -112.8, 0.72],
      [31.5, -115.6, 0.70],
      [32.4, -119.2, 0.78],
      [34.8, -122.0, 1.35],
      [36.4, -123.0, 1.55],
    ],
    getElevation,
    materials.c34PackedEarthPath,
    0.062
  );
  pathMain.userData.isWalkableGround = true;
  huerto.add(pathMain);

  const pathNorth = buildPathRibbon(
    [
      [31.7, -118.2, 0.65],
      [31.7, -125.0, 0.65],
      [31.7, -131.6, 0.62],
    ],
    getElevation,
    materials.c34PackedEarthPath,
    0.062
  );
  pathNorth.userData.isWalkableGround = true;
  huerto.add(pathNorth);

  // -------------------------------------------------------------------------
  // BED 1 — JUDÍAS (Climbing green beans on A-frame cane teepees)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3401);
    const bed = addSoilBed(huerto, 29.7, -129.6, 2.8, 3.8, 0.0, 2, 0.11, getElevation, materials);
    const podGeo = new THREE.CapsuleGeometry(0.013, 0.14, 3, 5);
    const blossomGeo = new THREE.SphereGeometry(0.022, 5, 4);
    const blossomMat = new THREE.MeshStandardMaterial({ color: 0xf4f4ec, roughness: 0.8 });

    for (const rowX of [-0.68, 0.68]) {
      const teepeeZs = [-1.45, -0.50, 0.50, 1.45];
      // Horizontal ridge pole tying the A-frames together
      const [rx0, rz0] = bed.toW(rowX, -1.55);
      const [rx1, rz1] = bed.toW(rowX, 1.55);
      addPole3D(
        huerto,
        [rx0, bed.soilTopY(rowX, -1.55) + 1.62, rz0],
        [rx1, bed.soilTopY(rowX, 1.55) + 1.62, rz1],
        0.022,
        0.020,
        materials.c34CanePole,
        true
      );
      for (const lz of teepeeZs) {
        const yApex = bed.soilTopY(rowX, lz) + 1.68;
        const [ax, az] = bed.toW(rowX, lz);
        for (const side of [-0.46, 0.46]) {
          const [bx, bz] = bed.toW(rowX + side, lz);
          const yBot = bed.soilTopY(rowX + side, lz) - 0.04;
          addPole3D(huerto, [bx, yBot, bz], [ax, yApex, az], 0.024, 0.016, materials.c34CanePole, true);
          // Climbing bean leaf cards wrapping upward along the cane
          for (let k = 0; k < 4; k++) {
            const f = 0.22 + k * 0.20;
            const px = bx + (ax - bx) * f;
            const py = yBot + (yApex - yBot) * f;
            const pz = bz + (az - bz) * f;
            const card = new THREE.Mesh(
              new THREE.PlaneGeometry(0.46, 0.36),
              k % 2 === 0 ? materials.c14GardenIvyCard : materials.c14TreeLeafCard
            );
            card.position.set(px, py, pz);
            card.rotation.y = rng() * Math.PI;
            card.rotation.x = (rng() - 0.5) * 0.4;
            card.receiveShadow = true;
            huerto.add(card);
            // Hanging bright green bean pods (vainas)
            for (let p = 0; p < 2; p++) {
              const pod = new THREE.Mesh(podGeo, materials.c34BeanPodMat);
              pod.position.set(
                px + (rng() - 0.5) * 0.20,
                py - 0.06 - rng() * 0.08,
                pz + (rng() - 0.5) * 0.20
              );
              pod.rotation.set((rng() - 0.5) * 0.25, rng() * Math.PI, (rng() - 0.5) * 0.25);
              huerto.add(pod);
            }
            if (k >= 2 && rng() > 0.35) {
              const fl = new THREE.Mesh(blossomGeo, blossomMat);
              fl.position.set(px + (rng() - 0.5) * 0.16, py + 0.08, pz + (rng() - 0.5) * 0.16);
              huerto.add(fl);
            }
          }
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // BED 2 — TOMATES (Staked tomato plants loaded with red & orange tomatoes)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3402);
    const bed = addSoilBed(huerto, 34.0, -128.8, 3.0, 3.6, 0.0, 3, 0.11, getElevation, materials);
    const tomGeo = new THREE.SphereGeometry(0.056, 8, 6);
    const flGeo = new THREE.SphereGeometry(0.020, 5, 4);
    const flMat = new THREE.MeshStandardMaterial({ color: 0xefd02b, roughness: 0.7 });

    for (let r = 0; r < 3; r++) {
      const lx = (r - 1) * 0.92;
      for (let c = 0; c < 4; c++) {
        const lz = (c - 1.5) * 0.84;
        const [wx, wz] = bed.toW(lx, lz);
        const y0 = bed.soilTopY(lx, lz);
        // Vertical bamboo stake
        addPole3D(huerto, [wx, y0 - 0.04, wz], [wx + (rng() - 0.5) * 0.06, y0 + 1.32, wz + (rng() - 0.5) * 0.06], 0.022, 0.017, materials.c34CanePole, true);
        // Layered green foliage cards around stake
        for (let k = 0; k < 5; k++) {
          const card = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.48), materials.c14TreeLeafCard);
          card.position.set(wx + (rng() - 0.5) * 0.16, y0 + 0.28 + k * 0.18, wz + (rng() - 0.5) * 0.16);
          card.rotation.y = (k / 5) * Math.PI + rng() * 0.4;
          card.rotation.x = (rng() - 0.5) * 0.3;
          card.receiveShadow = true;
          huerto.add(card);
        }
        // Vivid clusters of ripe red & ripening orange tomatoes
        const tCount = 5 + Math.floor(rng() * 3);
        for (let t = 0; t < tCount; t++) {
          const ang = (t / tCount) * Math.PI * 2 + rng() * 0.5;
          const rad = 0.16 + rng() * 0.13;
          const tom = new THREE.Mesh(
            tomGeo,
            t % 4 === 0 ? materials.c34TomatoOrangeMat : materials.c34TomatoRedMat
          );
          tom.scale.set(1.0 + rng() * 0.2, 0.85 + rng() * 0.15, 1.0 + rng() * 0.2);
          tom.position.set(wx + Math.cos(ang) * rad, y0 + 0.26 + rng() * 0.66, wz + Math.sin(ang) * rad);
          huerto.add(tom);
        }
        // Tiny yellow tomato blossoms near top
        const fl = new THREE.Mesh(flGeo, flMat);
        fl.position.set(wx + (rng() - 0.5) * 0.22, y0 + 0.96 + rng() * 0.18, wz + (rng() - 0.5) * 0.22);
        huerto.add(fl);
      }
    }
  }

  // -------------------------------------------------------------------------
  // BED 3 — PIMIENTOS (Red, green & yellow hanging sweet/bell peppers)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3403);
    const bed = addSoilBed(huerto, 29.1, -124.2, 3.0, 3.0, 0.0, 3, 0.10, getElevation, materials);
    const pepGeo = new THREE.CapsuleGeometry(0.044, 0.105, 3, 6);
    const pepMats = [materials.c34PepperRedMat, materials.c34PepperGreenMat, materials.c34PepperYellowMat];

    for (let r = 0; r < 3; r++) {
      const lx = (r - 1) * 0.90;
      for (let c = 0; c < 4; c++) {
        const lz = (c - 1.5) * 0.68;
        const [wx, wz] = bed.toW(lx, lz);
        const y0 = bed.soilTopY(lx, lz);
        const plantMat = pepMats[(r + c) % pepMats.length];
        for (let k = 0; k < 3; k++) {
          const card = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.48), materials.c14GardenIvyCard);
          card.position.set(wx + (rng() - 0.5) * 0.10, y0 + 0.28 + k * 0.06, wz + (rng() - 0.5) * 0.10);
          card.rotation.y = (k / 3) * Math.PI + rng() * 0.4;
          card.rotation.x = (rng() - 0.5) * 0.55;
          card.receiveShadow = true;
          huerto.add(card);
        }
        // Angled overhead canopy card so pepper bushes read clearly from drone view too
        const cap = new THREE.Mesh(new THREE.PlaneGeometry(0.58, 0.58), materials.c14TreeLeafCard);
        cap.position.set(wx, y0 + 0.44, wz);
        cap.rotation.x = -Math.PI * 0.44 + (rng() - 0.5) * 0.22;
        cap.rotation.z = rng() * Math.PI;
        cap.receiveShadow = true;
        huerto.add(cap);
        // Hanging glossy elongated peppers visible around the bush
        for (let p = 0; p < 4; p++) {
          const ang = (p / 4) * Math.PI * 2 + rng() * 0.6;
          const pep = new THREE.Mesh(pepGeo, plantMat);
          pep.scale.set(0.95, 1.0 + rng() * 0.25, 0.95);
          pep.position.set(wx + Math.cos(ang) * 0.23, y0 + 0.24 + rng() * 0.24, wz + Math.sin(ang) * 0.23);
          pep.rotation.z = (rng() - 0.5) * 0.35;
          pep.rotation.x = (rng() - 0.5) * 0.35;
          huerto.add(pep);
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // BED 4 — ACELGAS (Swiss chard with bright white stalks & dark glossy leaves)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3404);
    const bed = addSoilBed(huerto, 28.2, -119.8, 3.6, 3.0, 0.0, 3, 0.10, getElevation, materials);
    const stalkGeo = new THREE.BoxGeometry(0.058, 0.36, 0.028);
    const leafGeo = new THREE.PlaneGeometry(0.32, 0.42, 2, 2);
    // Subtle cupped leaf arch
    const lPos = leafGeo.attributes.position;
    for (let i = 0; i < lPos.count; i++) {
      if (Math.abs(lPos.getX(i)) > 0.05) lPos.setZ(i, 0.045);
    }
    leafGeo.computeVertexNormals();

    for (let r = 0; r < 3; r++) {
      const lx = (r - 1) * 0.96;
      for (let c = 0; c < 5; c++) {
        const lz = (c - 2) * 0.56;
        const [wx, wz] = bed.toW(lx, lz);
        const y0 = bed.soilTopY(lx, lz);
        const rosette = new THREE.Group();
        rosette.position.set(wx, y0, wz);
        const blades = 10;
        for (let b = 0; b < blades; b++) {
          const ang = (b / blades) * Math.PI * 2 + rng() * 0.25;
          const bladeG = new THREE.Group();
          bladeG.rotation.order = 'YXZ';
          bladeG.rotation.y = ang;
          // Flared outward radially so white stalks & broad glossy leaves read clearly from both angles
          bladeG.rotation.x = 0.62 + rng() * 0.34;
          const stalk = new THREE.Mesh(stalkGeo, materials.c34ChardStalkMat);
          stalk.position.set(0, 0.18, 0);
          bladeG.add(stalk);
          const leaf = new THREE.Mesh(leafGeo, materials.c34ChardLeafMat);
          leaf.position.set(0, 0.42, -0.02);
          leaf.rotation.x = 0.42;
          bladeG.add(leaf);
          rosette.add(bladeG);
        }
        huerto.add(rosette);
      }
    }
  }

  // -------------------------------------------------------------------------
  // BED 5 — BORRAJAS (Silvery-sage spreading leaves & sky-blue star flowers)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3405);
    const bed = addSoilBed(huerto, 28.2, -115.8, 3.2, 2.6, 0.0, 3, 0.09, getElevation, materials);
    const bLeafGeo = new THREE.PlaneGeometry(0.22, 0.32);
    const starGeo = new THREE.ConeGeometry(0.044, 0.020, 5);
    const centerGeo = new THREE.SphereGeometry(0.012, 4, 4);
    const centerMat = new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.9 });

    for (let r = 0; r < 3; r++) {
      const lx = (r - 1) * 0.96;
      for (let c = 0; c < 5; c++) {
        const lz = (c - 2) * 0.48;
        const [wx, wz] = bed.toW(lx, lz);
        const y0 = bed.soilTopY(lx, lz);
        const pGrp = new THREE.Group();
        pGrp.position.set(wx, y0, wz);
        // Spreading silvery-sage rosette
        for (let l = 0; l < 6; l++) {
          const ang = (l / 6) * Math.PI * 2 + rng() * 0.3;
          const lf = new THREE.Mesh(bLeafGeo, materials.c34BorageLeafMat);
          lf.position.set(Math.cos(ang) * 0.15, 0.12 + rng() * 0.06, Math.sin(ang) * 0.15);
          lf.rotation.order = 'YXZ';
          lf.rotation.y = -ang + Math.PI * 0.5;
          lf.rotation.x = 0.85 + rng() * 0.25;
          pGrp.add(lf);
        }
        // Erect stem clusters topped with bright sky-blue 5-point star flowers
        for (let f = 0; f < 5; f++) {
          const fa = (f / 5) * Math.PI * 2 + rng() * 0.5;
          const fr = 0.05 + rng() * 0.14;
          const fh = 0.34 + rng() * 0.18;
          const stem = new THREE.Mesh(
            new THREE.CylinderGeometry(0.008, 0.012, fh, 5),
            materials.c34BorageLeafMat
          );
          stem.position.set(Math.cos(fa) * fr * 0.5, fh * 0.5, Math.sin(fa) * fr * 0.5);
          pGrp.add(stem);

          const fl = new THREE.Mesh(starGeo, materials.c34BorageBlueMat);
          fl.position.set(Math.cos(fa) * fr, fh, Math.sin(fa) * fr);
          fl.rotation.x = Math.PI + (rng() - 0.5) * 0.5;
          fl.rotation.z = (rng() - 0.5) * 0.5;
          pGrp.add(fl);
          const ctr = new THREE.Mesh(centerGeo, centerMat);
          ctr.position.set(Math.cos(fa) * fr, fh + 0.013, Math.sin(fa) * fr);
          pGrp.add(ctr);
        }
        huerto.add(pGrp);
      }
    }
  }

  // -------------------------------------------------------------------------
  // BED 6 — PATATAS (4 tall earthed-up ridges with bushy plants & pale blooms)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3406);
    const bed = addSoilBed(huerto, 36.4, -118.2, 4.0, 3.2, 0.0, 4, 0.20, getElevation, materials);
    const moundGeo = new THREE.DodecahedronGeometry(0.24, 0);
    const flGeo = new THREE.SphereGeometry(0.028, 5, 4);

    for (let r = 0; r < 4; r++) {
      const lx = (r - 1.5) * 0.96;
      for (let c = 0; c < 5; c++) {
        const lz = (c - 2) * 0.58;
        const [wx, wz] = bed.toW(lx, lz);
        const y0 = bed.soilTopY(lx, lz);
        // Bushy mid-green potato foliage mound
        for (let m = 0; m < 3; m++) {
          const puff = new THREE.Mesh(moundGeo, materials.c34PotatoLeafMat);
          puff.scale.set(1.0 + rng() * 0.4, 0.72 + rng() * 0.35, 1.0 + rng() * 0.3);
          puff.position.set(wx + (rng() - 0.5) * 0.22, y0 + 0.16 + m * 0.06, wz + (rng() - 0.5) * 0.22);
          puff.rotation.set(rng(), rng() * Math.PI, rng());
          huerto.add(puff);
        }
        // Small pale white/lilac potato flowers
        for (let f = 0; f < 2; f++) {
          if (rng() > 0.25) {
            const fl = new THREE.Mesh(flGeo, materials.c34PotatoFlowerMat);
            fl.position.set(wx + (rng() - 0.5) * 0.26, y0 + 0.38 + rng() * 0.10, wz + (rng() - 0.5) * 0.26);
            huerto.add(fl);
          }
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // BED 7 — CEBOLLAS (Golden bulbs peeking from soil + upright blue-green spears)
  // -------------------------------------------------------------------------
  {
    const rng = huertoRng(3407);
    const bed = addSoilBed(huerto, 32.8, -112.6, 4.0, 2.2, -0.44, 4, 0.08, getElevation, materials);
    const bulbGeo = new THREE.SphereGeometry(0.098, 7, 6);
    const spearGeo = new THREE.CylinderGeometry(0.011, 0.022, 0.50, 5);
    spearGeo.translate(0, 0.25, 0);

    for (let r = 0; r < 4; r++) {
      const lx = (r - 1.5) * 0.90;
      for (let c = 0; c < 8; c++) {
        const lz = (c - 3.5) * 0.25;
        const [wx, wz] = bed.toW(lx, lz);
        const y0 = bed.soilTopY(lx, lz);
        const bulb = new THREE.Mesh(bulbGeo, materials.c34OnionBulbMat);
        bulb.scale.set(1.0, 0.72, 1.0);
        bulb.position.set(wx, y0 + 0.038, wz);
        huerto.add(bulb);
        const spears = 6;
        for (let s = 0; s < spears; s++) {
          const ang = (s / spears) * Math.PI * 2 + rng() * 0.3;
          const sp = new THREE.Mesh(spearGeo, materials.c34OnionSpearMat);
          sp.scale.set(1, 0.8 + rng() * 0.38, 1);
          sp.position.set(wx, y0 + 0.055, wz);
          sp.rotation.order = 'YXZ';
          sp.rotation.y = ang;
          sp.rotation.x = 0.22 + rng() * 0.26;
          huerto.add(sp);
        }
      }
    }
  }

  // -------------------------------------------------------------------------
  // 3. Authentic Pyrenean huerto props (all non-blocking)
  // -------------------------------------------------------------------------
  // Banded wooden rainwater barrel + galvanized watering can near C-34 arched doorway
  {
    const bx = 35.0;
    const bz = -124.9;
    const by = getElevation(bx, bz) + 0.04;
    const barrel = new THREE.Group();
    barrel.position.set(bx, by, bz);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.29, 0.86, 12), materials.c34BarrelWoodMat);
    body.position.y = 0.43;
    body.castShadow = true;
    body.receiveShadow = true;
    barrel.add(body);
    for (const hy of [0.16, 0.43, 0.70]) {
      const hoop = new THREE.Mesh(new THREE.CylinderGeometry(0.325, 0.325, 0.045, 12, 1, true), materials.iron);
      hoop.position.y = hy;
      barrel.add(hoop);
    }
    // Water surface disc
    const water = new THREE.Mesh(
      new THREE.CircleGeometry(0.29, 12),
      new THREE.MeshStandardMaterial({ color: 0x264454, roughness: 0.16, metalness: 0.35 })
    );
    water.rotation.x = -Math.PI * 0.5;
    water.position.y = 0.80;
    barrel.add(water);
    huerto.add(barrel);

    // Galvanized metal watering can (regadera) beside barrel
    const cx = bx - 0.62;
    const cz = bz + 0.34;
    const can = new THREE.Group();
    can.position.set(cx, getElevation(cx, cz) + 0.04, cz);
    can.rotation.y = 0.8;
    const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.28, 10), materials.c34GalvMetalMat);
    canBody.position.y = 0.14;
    canBody.castShadow = true;
    can.add(canBody);
    addPole3D(can, [0.09, 0.08, 0], [0.28, 0.26, 0], 0.022, 0.015, materials.c34GalvMetalMat, true);
    const rose = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.018, 0.04, 8), materials.c34GalvMetalMat);
    rose.position.set(0.29, 0.27, 0);
    rose.rotation.z = -0.8;
    can.add(rose);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.012, 6, 12, Math.PI), materials.c34GalvMetalMat);
    handle.position.set(0, 0.28, 0);
    can.add(handle);
    huerto.add(can);
  }

  // Wooden harvest crate filled with freshly harvested potatoes, tomatoes & peppers
  {
    const hx = 34.2;
    const hz = -116.2;
    const crate = new THREE.Group();
    crate.position.set(hx, getElevation(hx, hz) + 0.06, hz);
    crate.rotation.y = 0.35;
    addBox(crate, 0.72, 0.05, 0.46, materials.c34CrateWoodMat, 0, 0.025, 0, true, true);
    addBox(crate, 0.72, 0.28, 0.04, materials.c34CrateWoodMat, 0, 0.16, 0.21, true, true);
    addBox(crate, 0.72, 0.28, 0.04, materials.c34CrateWoodMat, 0, 0.16, -0.21, true, true);
    addBox(crate, 0.04, 0.28, 0.42, materials.c34CrateWoodMat, -0.34, 0.16, 0, true, true);
    addBox(crate, 0.04, 0.28, 0.42, materials.c34CrateWoodMat, 0.34, 0.16, 0, true, true);
    // Harvested vegetables inside
    const pGeo = new THREE.SphereGeometry(0.055, 7, 5);
    for (let i = 0; i < 6; i++) {
      const pot = new THREE.Mesh(pGeo, materials.c34PotatoBulbMat);
      pot.scale.set(1.25, 0.85, 0.95);
      pot.position.set(-0.20 + (i % 3) * 0.09, 0.12 + Math.floor(i / 3) * 0.06, -0.06 + (i % 2) * 0.11);
      crate.add(pot);
    }
    for (let i = 0; i < 5; i++) {
      const tom = new THREE.Mesh(pGeo, materials.c34TomatoRedMat);
      tom.position.set(0.08 + (i % 3) * 0.08, 0.14 + Math.floor(i / 3) * 0.06, -0.07 + (i % 2) * 0.12);
      crate.add(tom);
    }
    const pep = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.08, 3, 5), materials.c34PepperGreenMat);
    pep.rotation.z = 1.2;
    pep.position.set(0.18, 0.24, 0.08);
    crate.add(pep);
    const pep2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.08, 3, 5), materials.c34PepperRedMat);
    pep2.rotation.x = 1.1;
    pep2.position.set(-0.04, 0.23, 0.09);
    crate.add(pep2);
    huerto.add(crate);
  }

  // Low weathered rustic timber fence posts & rails along open SE parcel edge
  const sePosts = [
    [38.9, -120.4],
    [39.85, -118.7],
    [40.8, -117.0],
    [40.2, -115.4],
    [39.6, -113.8],
  ];
  for (let i = 0; i < sePosts.length; i++) {
    const [px, pz] = sePosts[i];
    const py = getElevation(px, pz);
    addPole3D(huerto, [px, py - 0.1, pz], [px, py + 0.96, pz], 0.048, 0.042, materials.c34CrateWoodMat, true);
    if (i < sePosts.length - 1) {
      const [nx, nz] = sePosts[i + 1];
      const ny = getElevation(nx, nz);
      for (const hOff of [0.42, 0.78]) {
        addPole3D(huerto, [px, py + hOff, pz], [nx, ny + hOff, nz], 0.025, 0.025, materials.c34CrateWoodMat, false);
      }
    }
  }

  // 4. Pyrenean dry-stone dividing retaining wall separating C-45 (lower -0.685 m) & C-34 (upper +1.85 m)
  {
    const pW = [26.98, -133.53]; // tucked 0.12 m into NORTH-WALL-E1 / NORTH-GATE-C45 corner pier
    const pE = [40.38, -129.95]; // tucked 0.25 m into Casa C-34 NW stone corner v4
    const dx = pE[0] - pW[0];
    const dz = pE[1] - pW[1];
    const len = Math.hypot(dx, dz);
    const ux = dx / len;
    const uz = dz / len;
    const sx = -uz; // South unit normal pointing into C-34 huerto (+Z)
    const sz = ux;
    const halfT = 0.26; // 0.52 m thick wall
    const wallBotY = -2.60;
    const wallTopY = 2.27; // +0.42 m above HUERTO_Y=1.85, +2.955 m above C-45 lawn=-0.685
    const tileM = 2.6;
    const vTop = (wallTopY - wallBotY) / tileM;
    const uEnd = len / tileM;

    const wallStoneMat = new THREE.MeshStandardMaterial({
      color: 0xe8e2d8,
      map: materials.c34Stone.map,
      bumpMap: materials.c34Stone.bumpMap,
      bumpScale: 0.16,
      roughness: 0.95,
      metalness: 0.01,
      side: THREE.DoubleSide,
    });
    const wallCapMat = new THREE.MeshStandardMaterial({
      color: 0xe2dcd0,
      map: materials.c26WallCoping.map,
      bumpMap: materials.c26WallCoping.bumpMap,
      bumpScale: 0.14,
      roughness: 0.92,
      metalness: 0.01,
      side: THREE.DoubleSide,
    });

    const verts = [];
    const uvs = [];
    const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
      verts.push(...a, ...b, ...c, ...a, ...c, ...d);
      uvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };
    const s0 = [pW[0] + sx * halfT, pW[1] + sz * halfT];
    const s1 = [pE[0] + sx * halfT, pE[1] + sz * halfT];
    const n0 = [pW[0] - sx * halfT, pW[1] - sz * halfT];
    const n1 = [pE[0] - sx * halfT, pE[1] - sz * halfT];
    // South face (C-34 side), North face (C-45 side), West & East end caps
    pushQuad([s0[0], wallBotY, s0[1]], [s1[0], wallBotY, s1[1]], [s1[0], wallTopY, s1[1]], [s0[0], wallTopY, s0[1]], 0, 0, uEnd, vTop);
    pushQuad([n1[0], wallBotY, n1[1]], [n0[0], wallBotY, n0[1]], [n0[0], wallTopY, n0[1]], [n1[0], wallTopY, n1[1]], 0, 0, uEnd, vTop);
    pushQuad([n0[0], wallBotY, n0[1]], [s0[0], wallBotY, s0[1]], [s0[0], wallTopY, s0[1]], [n0[0], wallTopY, n0[1]], 0, 0, 0.24, vTop);
    pushQuad([s1[0], wallBotY, s1[1]], [n1[0], wallBotY, n1[1]], [n1[0], wallTopY, n1[1]], [s1[0], wallTopY, s1[1]], 0, 0, 0.24, vTop);

    const wGeo = new THREE.BufferGeometry();
    wGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    wGeo.computeVertexNormals();
    const divWall = new THREE.Mesh(wGeo, wallStoneMat);
    divWall.castShadow = true;
    divWall.receiveShadow = true;
    divWall.name = 'c34_c45_dividing_wall';
    huerto.add(divWall);

    // 14 segmented rustic flat stone coping slabs overhanging 3.5 cm on both faces (total top y ~ 2.35 m)
    const wallYaw = Math.atan2(-dz, dx);
    const nSlabs = 14;
    const slabSpan = len / nSlabs;
    const capRng = huertoRng(3499);
    for (let i = 0; i < nSlabs; i++) {
      const f = (i + 0.5) / nSlabs;
      const cx = pW[0] + dx * f;
      const cz = pW[1] + dz * f;
      const jY = (capRng() - 0.5) * 0.008;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(slabSpan + 0.015, 0.08, 0.59), wallCapMat);
      cap.position.set(cx, wallTopY + 0.04 + jY, cz);
      cap.rotation.y = wallYaw;
      cap.castShadow = true;
      cap.receiveShadow = true;
      huerto.add(cap);
    }

    if (collisionPolys) {
      const cOff = 0.28; // 0.56 m total collision width
      registerCollisionPoly(
        collisionPolys,
        'C-34-DIV-WALL',
        {
          exterior: [
            [pW[0] + sx * cOff, pW[1] + sz * cOff],
            [pE[0] + sx * cOff, pE[1] + sz * cOff],
            [pE[0] - sx * cOff, pE[1] - sz * cOff],
            [pW[0] - sx * cOff, pW[1] - sz * cOff],
          ],
          holes: [],
        },
        { jumpable: true }
      );
    }
  }

  // 5. Three rustic stone steps descending Eastward from NORTH-GATE-C34 threshold to the flat huerto path
  {
    const stepMat = new THREE.MeshStandardMaterial({
      color: 0xa8a296,
      map: materials.c26WallCoping.map,
      bumpMap: materials.c26WallCoping.bumpMap,
      bumpScale: 0.14,
      roughness: 0.92,
      metalness: 0.01,
    });
    const dirX = 0.935;
    const dirZ = -0.355;
    const stepYaw = Math.atan2(-dirZ, dirX) + Math.PI * 0.5;
    const stepTops = [2.65, 2.38, 2.13];
    const stepDists = [0.34, 0.76, 1.18];
    const stepBot = 1.70;
    for (let i = 0; i < stepTops.length; i++) {
      const topY = stepTops[i];
      const h = topY - stepBot;
      const sx = 25.65 + dirX * stepDists[i];
      const sz = -111.75 + dirZ * stepDists[i];
      const stepMesh = new THREE.Mesh(new THREE.BoxGeometry(1.65, h, 0.44), stepMat);
      stepMesh.position.set(sx, stepBot + h * 0.5, sz);
      stepMesh.rotation.y = stepYaw;
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      stepMesh.userData.isWalkableGround = true;
      huerto.add(stepMesh);
    }
  }

  group.add(huerto);

  const ring = [
    [27.10, -133.50],
    [40.14, -130.01],
    [40.80, -117.00],
    [39.62, -113.54],
    [26.20, -107.10],
    [25.10, -114.00],
    [24.90, -120.50],
    [27.00, -127.50],
  ];
  return [
    {
      ring,
      minX: Math.min(...ring.map((p) => p[0])),
      maxX: Math.max(...ring.map((p) => p[0])),
      minZ: Math.min(...ring.map((p) => p[1])),
      maxZ: Math.max(...ring.map((p) => p[1])),
      heightAt: () => HUERTO_Y + 0.048,
    },
  ];
}

