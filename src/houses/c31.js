import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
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
 * Terrain-conforming Coons patch across four boundary polylines with guaranteed +Y normals.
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
      verts.push(x, getElevation(x, z) + yOffset, z);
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
      const crossY = bz * ax - bx * az;
      if (crossY >= 0) {
        indices.push(i00, i01, i11, i00, i11, i10);
      } else {
        indices.push(i00, i11, i01, i00, i10, i11);
      }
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
 * Adds a vertical wall quad whose top slopes linearly from topY1 (at p1) to topY2 (at p2).
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileM = 3.2, fullUV = false) {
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
  const maxU = fullUV ? 1.0 : len / tileM;
  const v1 = fullUV ? 1.0 : (topY1 - baseY) / tileM;
  const v2 = fullUV ? 1.0 : (topY2 - baseY) / tileM;
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a unified gable roof with a soft terracotta clay ridge cap and pale-wood/stone verge trim.
 */
function addC31GableRoof(group, obb, eaveY, pitchSlope, roofMat, gableMat, ridgeMat, vergeMat) {
  const eave = 0.46;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeH = Math.min(3.5, Math.max(1.5, obb.lenV * 0.5 * pitchSlope));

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

  // Soft terracotta clay ridge cap
  const ridgeGeo = new THREE.CylinderGeometry(0.11, 0.11, halfL * 2 + 0.08, 7);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, ridgeMat);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.04, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  ridgeMesh.castShadow = true;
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

  // Subtle pale-wood verge bargeboards along both gable overhangs
  const addBar = (pA, pB, thick, h) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = vB.clone().sub(vA);
    const len = dir.length();
    if (len < 0.05) return;
    const horiz = Math.hypot(dir.x, dir.z);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), vergeMat);
    mesh.position.copy(vA).addScaledVector(dir, 0.5);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = Math.atan2(-dir.z, dir.x);
    mesh.rotation.z = Math.atan2(dir.y, horiz);
    mesh.castShadow = true;
    group.add(mesh);
  };
  for (const [endA, endB, endR] of [[a0, b0, r0], [a1, b1, r1]]) {
    addBar([endA[0], endA[1] - 0.04, endA[2]], [endR[0], endR[1] - 0.04, endR[2]], 0.08, 0.12);
    addBar([endB[0], endB[1] - 0.04, endB[2]], [endR[0], endR[1] - 0.04, endR[2]], 0.08, 0.12);
  }
  return ridgeH;
}

/**
 * Adds a compact black wrought-iron wall lantern with warm glowing glass + point light.
 */
function addC31WallLantern(parent, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.045, 0.18, 0.035, materials.iron, 0, 0, 0.018);
  addBox(lamp, 0.03, 0.03, 0.20, materials.iron, 0, 0.05, 0.10);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.09, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.01, 0.18);
  lamp.add(cap);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.22,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.09), glassMat);
  glass.position.set(0, -0.085, 0.18);
  lamp.add(glass);
  const light = new THREE.PointLight(0xffb860, 0.0, 14, 1.7);
  light.position.set(0, -0.10, 0.28);
  lamp.add(light);
  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a sloped rectangular beam oriented between two 3D points.
 */
function addSlopedRail(parent, pA, pB, h, thick, mat) {
  const vA = new THREE.Vector3(...pA);
  const vB = new THREE.Vector3(...pB);
  const dir = vB.clone().sub(vA);
  const len = dir.length();
  if (len < 0.04) return;
  const horiz = Math.hypot(dir.x, dir.z);
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), mat);
  m.position.copy(vA).addScaledVector(dir, 0.5);
  m.rotation.order = 'YXZ';
  m.rotation.y = Math.atan2(-dir.z, dir.x);
  m.rotation.z = Math.atan2(dir.y, horiz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
}

/**
 * Casa C-31 (Casa en Afueras, 22152B00500184):
 * mampostería caliza gris-topo suave con piedras ocres, cubierta de teja terracota suave,
 * contraventanas de madera pino miel desaturada, dinteles de roble claro,
 * frontón triangular de madera sobre la ventana superior, terraza transitable de terracota
 * con banco, jardinera de traviesas y barandilla, y jardín/campo delantero con césped verde,
 * senderos de losas de piedra caliza, murete de contención NW con valla metálica y 5 jardineras.
 */
export function buildHouseC31(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c31Stone.map,
    bumpMap: materials.c31Stone.bumpMap,
    bumpScale: 0.12,
    roughness: 0.92,
    metalness: 0.01,
  });
  const retainingMat = new THREE.MeshStandardMaterial({
    map: materials.c31RetainingStone.map,
    bumpMap: materials.c31RetainingStone.bumpMap,
    bumpScale: 0.11,
    roughness: 0.93,
    metalness: 0.01,
  });
  const tileRoofMat = createRoofMaterial(materials.c31TileRoof, 1.0, 1.0);
  const softRidgeMat = new THREE.MeshStandardMaterial({
    color: 0xbc8868,
    roughness: 0.86,
    metalness: 0.01,
  });
  const softVergeMat = new THREE.MeshStandardMaterial({
    color: 0xc89a78,
    roughness: 0.86,
    metalness: 0.01,
  });
  const honeyWood = materials.c31HoneyWood;
  const lintelWood = materials.c31LintelWood;
  const sleeperWood = materials.c31SleeperWood;
  const planterWood = materials.c31PlanterWood;
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x4b3f33, roughness: 0.96 });
  const herbMat = new THREE.MeshStandardMaterial({ color: 0x5c7238, roughness: 0.92 });
  const goldenCypressMat = new THREE.MeshStandardMaterial({ color: 0x9b9a3d, roughness: 0.90 });

  const registerWallMesh = (wallKey, label, p1, p2, baseY, topY1, topY2, mat, isMain = false, tileM = 3.2) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / (edgeLen || 1);
    const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const geo =
      Math.abs(topY1 - topY2) < 0.01
        ? buildWallQuad(p1, p2, baseY, topY1, tileM, false)
        : buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileM, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const pGeo =
      Math.abs(topY1 - topY2) < 0.01
        ? buildWallQuad(p1, p2, midGroundY - 0.15, topY1, tileM, true)
        : buildSlopedWallQuad(p1, p2, midGroundY - 0.15, topY1, topY2, tileM, true);
    const overlay = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ visible: false }));
    overlay.position.set(nx * 0.04, 0, nz * 0.04);
    overlay.visible = false;
    overlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(overlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label,
      mesh,
      overlayMesh: overlay,
      decGroup,
      width: edgeLen,
      height: Math.max(topY1, topY2) - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
    return info;
  };

  // --- 1. MAIN 2-STORY GABLE BLOCK (part3) ---
  if (part3) {
    registerCollisionPoly(collisionPolys, b.id, part3);
    const ext = part3.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const p3BaseY = Math.min(...elevs) - 3.6;
    const p3EaveY = 6.92;
    buildingMaxY = Math.max(buildingMaxY, p3EaveY + 2.4);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const isWestGable = i === 1;
      const isSouthEntrance = i === 0;
      const label = isWestGable
        ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : isSouthEntrance
          ? `Fachada acceso (Sur) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen);
      registerWallMesh(`${part3.id}_e${i}`, label, p1, p2, p3BaseY, p3EaveY, p3EaveY, stoneMat, isWestGable, 3.0);
    }

    // Unified soft terracotta gable roof (ridge along e0/e2 WSW-ENE)
    const ep1 = ext[0]; // [50.23, -113.06] ENE
    const ep2 = ext[1]; // [44.17, -110.17] WSW
    const eLen = Math.hypot(ep1[0] - ep2[0], ep1[1] - ep2[1]);
    const ux = (ep1[0] - ep2[0]) / eLen; // WSW -> ENE
    const uz = (ep1[1] - ep2[1]) / eLen;
    const vx = uz; // NNW -> SSE (outward South)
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
    const p3OBB = {
      cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
      cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
      ux,
      uz,
      vx,
      vz,
      lenU: maxU - minU,
      lenV: maxV - minV,
    };
    const ridgeH = addC31GableRoof(
      group,
      p3OBB,
      p3EaveY,
      0.78,
      tileRoofMat,
      stoneMat,
      softRidgeMat,
      lintelWood
    );

    // Pale stone cylindrical chimney with conical stone cap & small round finial (espantabrujas)
    const chU = p3OBB.lenU * 0.12;
    const chV = p3OBB.lenV * 0.08;
    const chGrp = new THREE.Group();
    chGrp.position.set(
      p3OBB.cx + chU * ux + chV * vx,
      p3EaveY + ridgeH - 0.16,
      p3OBB.cz + chU * uz + chV * vz
    );
    const chCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 1.22, 10), retainingMat);
    chCyl.position.y = 0.52;
    chCyl.castShadow = true;
    chGrp.add(chCyl);
    const chCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.34, 0.09, 10), materials.lintelStone);
    chCollar.position.y = 1.15;
    chGrp.add(chCollar);
    const chCap = new THREE.Mesh(new THREE.ConeGeometry(0.40, 0.34, 10), materials.lintelStone);
    chCap.position.y = 1.38;
    chCap.castShadow = true;
    chGrp.add(chCap);
    const chFinial = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), materials.lintelStone);
    chFinial.position.y = 1.60;
    chGrp.add(chFinial);
    group.add(chGrp);

    // Flush roof skylight (velux) on South slope
    const skyU = p3OBB.lenU * 0.18;
    const skyV = p3OBB.lenV * 0.24;
    const skyY = p3EaveY + ridgeH - (skyV / (p3OBB.lenV * 0.5 + 0.46)) * (ridgeH + 0.14) + 0.07;
    const skyGrp = new THREE.Group();
    skyGrp.position.set(p3OBB.cx + skyU * ux + skyV * vx, skyY, p3OBB.cz + skyU * uz + skyV * vz);
    skyGrp.rotation.order = 'YXZ';
    skyGrp.rotation.y = Math.atan2(vx, vz);
    skyGrp.rotation.x = Math.atan2(ridgeH + 0.14, p3OBB.lenV * 0.5 + 0.46);
    addBox(skyGrp, 0.88, 0.08, 1.18, materials.iron, 0, 0, 0, true);
    addBox(skyGrp, 0.74, 0.05, 1.04, materials.c12CurtainGlass, 0, 0.028, 0);
    group.add(skyGrp);

    // Upper West gable shuttered window (s=0.50, y=6.96) + triangular pediment hood (7.60 -> 8.10)
    const westInfo = wallsMap.get(`${part3.id}_e1`);
    if (westInfo) {
      const wp1 = ext[1];
      const wp2 = ext[2];
      const wLen = Math.hypot(wp2[0] - wp1[0], wp2[1] - wp1[1]);
      const wPlacer = createFacadePlacer(wp1, wp2, (wp2[1] - wp1[1]) / wLen, -(wp2[0] - wp1[0]) / wLen, getElevation);
      const uWinH = wPlacer.placeOnFacade(0.50, 6.96, 0.03);
      addBox(uWinH, 1.24, 1.30, 0.07, materials.belfryDark, 0, 0, 0.015);
      addBox(uWinH, 0.56, 1.24, 0.055, honeyWood, -0.29, 0, 0.05, true);
      addBox(uWinH, 0.56, 1.24, 0.055, honeyWood, 0.29, 0, 0.05, true);
      addBox(uWinH, 0.025, 1.24, 0.065, sleeperWood, 0, 0, 0.058);
      addBox(uWinH, 1.40, 0.10, 0.16, materials.lintelStone, 0, -0.68, 0.055, true);

      // Triangular blonde-oak pediment hood (frontón)
      const hoodHalfW = 0.92;
      const hoodRise = 0.50;
      const hoodBaseY = 0.64; // world 7.60 -> peak 8.10
      const hoodShape = new THREE.Shape();
      hoodShape.moveTo(-hoodHalfW, hoodBaseY);
      hoodShape.lineTo(0, hoodBaseY + hoodRise);
      hoodShape.lineTo(hoodHalfW, hoodBaseY);
      hoodShape.closePath();
      const hoodBack = new THREE.Mesh(
        new THREE.ExtrudeGeometry(hoodShape, { depth: 0.11, bevelEnabled: false }),
        sleeperWood
      );
      hoodBack.position.z = 0.01;
      hoodBack.castShadow = true;
      uWinH.add(hoodBack);
      const bargeLen = Math.hypot(hoodHalfW + 0.12, hoodRise + 0.06);
      const bargeAng = Math.atan2(hoodRise, hoodHalfW);
      for (const sgn of [-1, 1]) {
        const barge = new THREE.Mesh(new THREE.BoxGeometry(bargeLen, 0.12, 0.22), lintelWood);
        barge.position.set(sgn * (hoodHalfW * 0.5 + 0.02), hoodBaseY + hoodRise * 0.5 + 0.03, 0.11);
        barge.rotation.z = -sgn * bargeAng;
        barge.castShadow = true;
        uWinH.add(barge);
      }
      westInfo.decGroup.add(uWinH);
    }

    // South entrance facade (part3 e0) & continuous walkable terracotta patio
    const southInfo = wallsMap.get(`${part3.id}_e0`);
    if (southInfo) {
      const sp1 = ext[0]; // [50.23, -113.06] ENE (s=1)
      const sp2 = ext[1]; // [44.17, -110.17] WSW (s=0)
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const snx = (sp2[1] - sp1[1]) / sLen;
      const snz = -(sp2[0] - sp1[0]) / sLen;
      const sPlacer = createFacadePlacer(sp1, sp2, snx, snz, getElevation);
      const porchY = 2.26;

      // Low pale-wood bench + vertical trellis near part2/part3 corner (s=0.06..0.22)
      const benchH = sPlacer.placeOnFacade(0.14, porchY, 0.34);
      addBox(benchH, 1.18, 0.065, 0.34, lintelWood, 0, 0.42, 0, true);
      addBox(benchH, 0.09, 0.40, 0.30, sleeperWood, -0.45, 0.20, 0, true);
      addBox(benchH, 0.09, 0.40, 0.30, sleeperWood, 0.45, 0.20, 0, true);
      southInfo.decGroup.add(benchH);

      const trelH = sPlacer.placeOnFacade(0.08, porchY + 1.05, 0.08);
      for (const tx of [-0.16, 0, 0.16]) {
        addBox(trelH, 0.03, 1.9, 0.03, sleeperWood, tx, 0, 0);
      }
      for (const ty of [-0.65, -0.22, 0.22, 0.65]) {
        addBox(trelH, 0.42, 0.03, 0.03, sleeperWood, 0, ty, 0);
      }
      southInfo.decGroup.add(trelH);

      // Tall wooden entrance door (s=0.44) with blonde-oak lintel
      const doorH = sPlacer.placeOnFacade(0.44, porchY, 0.03);
      addBox(doorH, 1.32, 0.20, 0.14, lintelWood, 0, 2.24, 0.05, true);
      addBox(doorH, 1.06, 2.16, 0.06, sleeperWood, 0, 1.08, 0.02);
      addBox(doorH, 0.94, 2.08, 0.05, materials.c02DarkWood, 0, 1.06, 0.046, true);
      addBox(doorH, 0.14, 0.58, 0.03, materials.darkGlass, 0, 1.48, 0.07);
      southInfo.decGroup.add(doorH);

      // Rectangular window (s=0.74, y=porchY+1.52) with blonde-oak lintel & stone sill
      const winH = sPlacer.placeOnFacade(0.74, porchY + 1.52, 0.03);
      addBox(winH, 1.18, 0.18, 0.14, lintelWood, 0, 0.68, 0.05, true);
      addBox(winH, 0.92, 1.16, 0.06, materials.belfryDark, 0, 0, 0.025);
      addBox(winH, 0.80, 1.02, 0.04, materials.darkGlass, 0, 0, 0.052);
      addBox(winH, 1.06, 0.10, 0.16, materials.lintelStone, 0, -0.62, 0.06, true);
      southInfo.decGroup.add(winH);

      // Two flanking compact black wall lanterns (s=0.24, s=0.56)
      for (const ls of [0.24, 0.56]) {
        const lH = sPlacer.placeOnFacade(ls, porchY + 2.08, 0.04);
        lanternRefs.push(addC31WallLantern(lH, materials));
        southInfo.decGroup.add(lH);
      }

      // Continuous terracotta-tiled patio extending from part2 SW [41.74, -109.01] along part2_e1 + part3_e0 (8.8 m)
      const p2SW = part2 ? part2.exterior[2] : sp2;
      const patioSpan = 8.8;
      const patioDepth = 2.25;
      const pdx = sp1[0] - p2SW[0];
      const pdz = sp1[1] - p2SW[1];
      const pTotLen = Math.hypot(pdx, pdz);
      const pux = pdx / pTotLen;
      const puz = pdz / pTotLen;
      const pnx = -puz; // outward South (~0.43, 0.90)
      const pnz = pux;

      const c0 = [p2SW[0], p2SW[1]];
      const c1 = [p2SW[0] + pux * patioSpan, p2SW[1] + puz * patioSpan];
      const c2 = [c1[0] + pnx * patioDepth, c1[1] + pnz * patioDepth];
      const c3 = [c0[0] + pnx * patioDepth, c0[1] + pnz * patioDepth];
      const patioRing = [c0, c1, c2, c3];
      walkSurfaces.push({
        ring: patioRing,
        minX: Math.min(...patioRing.map((p) => p[0])),
        maxX: Math.max(...patioRing.map((p) => p[0])),
        minZ: Math.min(...patioRing.map((p) => p[1])),
        maxZ: Math.max(...patioRing.map((p) => p[1])),
        heightAt: () => porchY,
      });

      const patioGrp = new THREE.Group();
      patioGrp.position.set(
        (c0[0] + c2[0]) * 0.5,
        porchY,
        (c0[1] + c2[1]) * 0.5
      );
      patioGrp.rotation.y = Math.atan2(pnx, pnz);
      const deckDrop = 5.2;
      addBox(patioGrp, patioSpan, deckDrop, patioDepth, stoneMat, 0, -deckDrop * 0.5 - 0.06, 0, true, true);
      addBox(patioGrp, patioSpan + 0.06, 0.10, patioDepth + 0.06, materials.c31TerracottaFloor, 0, -0.05, 0, true, true);

      // Rustic stacked-sleeper raised planter box along outer South edge in front of part3 (West entry kept open)
      const plW = 2.45;
      const plH = 0.56;
      const plD = 0.60;
      const plX = patioSpan * 0.5 - 2.6;
      const plZ = patioDepth * 0.5 - 0.34;
      for (const tier of [0, 1, 2]) {
        const ty = (tier + 0.5) * (plH / 3);
        addBox(patioGrp, plW, plH / 3 - 0.015, plD, sleeperWood, plX, ty, plZ, true, true);
      }
      addBox(patioGrp, plW - 0.14, 0.08, plD - 0.14, soilMat, plX, plH - 0.01, plZ);
      for (const sx of [-0.78, -0.26, 0.26, 0.78]) {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 1), materials.c27IvyGreen);
        bush.position.set(plX + sx, plH + 0.16, plZ);
        bush.scale.set(1.0, 0.90, 0.95);
        bush.castShadow = true;
        patioGrp.add(bush);
      }

      // Slender black wrought-iron railing along East downhill edge of terracotta patio
      const rx = patioSpan * 0.5 - 0.05;
      addBox(patioGrp, 0.032, 0.032, patioDepth - 0.10, materials.iron, rx, 0.92, 0);
      addBox(patioGrp, 0.024, 0.024, patioDepth - 0.10, materials.iron, rx, 0.14, 0);
      for (let i = 0; i < 9; i++) {
        const rz = -patioDepth * 0.5 + 0.12 + (i / 8) * (patioDepth - 0.24);
        addBox(patioGrp, 0.02, 0.92, 0.02, materials.iron, rx, 0.46, rz);
      }
      group.add(patioGrp);

      // Curved continuation iron railing along the SE hillside drop-off (with collision strip)
      const seRailPts = [
        [47.6, -108.4],
        [49.4, -109.5],
        [50.7, -110.8],
      ];
      for (let i = 0; i < seRailPts.length - 1; i++) {
        const a = seRailPts[i];
        const c = seRailPts[i + 1];
        const gA = getElevation(a[0], a[1]);
        const gC = getElevation(c[0], c[1]);
        const dx = c[0] - a[0];
        const dz = c[1] - a[1];
        const len = Math.hypot(dx, dz);
        addSlopedRail(group, [a[0], gA + 0.88, a[1]], [c[0], gC + 0.88, c[1]], 0.032, 0.032, materials.iron);
        addSlopedRail(group, [a[0], gA + 0.16, a[1]], [c[0], gC + 0.16, c[1]], 0.024, 0.024, materials.iron);
        const posts = 4;
        for (let k = 0; k <= posts; k++) {
          if (i > 0 && k === 0) continue;
          const t = k / posts;
          const px = a[0] + dx * t;
          const pz = a[1] + dz * t;
          const py = getElevation(px, pz);
          addBox(group, 0.024, 1.05, 0.024, materials.iron, px, py + 0.42, pz);
        }
        const cnx = (-dz / len) * 0.14;
        const cnz = (dx / len) * 0.14;
        registerCollisionPoly(collisionPolys, b.id, {
          exterior: [
            [a[0] + cnx, a[1] + cnz],
            [c[0] + cnx, c[1] + cnz],
            [c[0] - cnx, c[1] - cnz],
            [a[0] - cnx, a[1] - cnz],
          ],
          holes: [],
        }, { jumpable: true });
      }
    }
  }

  // --- 2. FRONT 1-STORY LEAN-TO ANNEX (part2) ---
  if (part2) {
    registerCollisionPoly(collisionPolys, b.id, part2);
    const ext = part2.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const p2BaseY = Math.min(...elevs) - 3.4;
    const p2LowY = 4.62;
    const p2HighY = 6.26;
    buildingMaxY = Math.max(buildingMaxY, p2HighY);

    for (let i = 0; i < ext.length; i++) {
      if (i === 0) continue; // internal seam against part3
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const nx = (p2[1] - p1[1]) / (edgeLen || 1);
      const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
      let t1 = p2LowY;
      let t2 = p2LowY;
      if (i === 1) {
        t1 = p2HighY;
        t2 = p2LowY;
      } else if (i === 3) {
        t1 = p2LowY;
        t2 = p2HighY;
      }
      const label = i === 2 ? `Fachada baja (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m` : getCardinalLabel(nx, nz, edgeLen);
      registerWallMesh(`${part2.id}_e${i}`, label, p1, p2, p2BaseY, t1, t2, stoneMat, false, 3.0);
    }

    // Single-slope soft terracotta lean-to roof overhanging 0.46 m West & 0.34 m N/S
    const p2a = ext[2]; // SW [41.74, -109.01]
    const p2b = ext[3]; // NW [39.62, -113.54]
    const p2c = ext[0]; // NE [42.02, -114.69]
    const p2d = ext[1]; // SE [44.17, -110.17]
    const ddx = p2b[0] - p2a[0];
    const ddz = p2b[1] - p2a[1];
    const p2Len = Math.hypot(ddx, ddz);
    const fx = ddx / p2Len; // SW -> NW
    const fz = ddz / p2Len;
    const outX = fz; // Westward outward (-0.91, 0.42)
    const outZ = -fx;
    const overSide = 0.34;
    const overFront = 0.46;
    const rSW = [p2a[0] - fx * overSide + outX * overFront, p2LowY - 0.14, p2a[1] - fz * overSide + outZ * overFront];
    const rNW = [p2b[0] + fx * overSide + outX * overFront, p2LowY - 0.14, p2b[1] + fz * overSide + outZ * overFront];
    const rNE = [p2c[0] + fx * overSide, p2HighY + 0.04, p2c[1] + fz * overSide];
    const rSE = [p2d[0] - fx * overSide, p2HighY + 0.04, p2d[1] - fz * overSide];

    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([...rSW, ...rNW, ...rNE, ...rSW, ...rNE, ...rSE], 3)
    );
    const rU = (p2Len + overSide * 2) / 2.8;
    const rV = 3.2 / 2.4;
    rGeo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute([0, 0, rU, 0, rU, rV, 0, 0, rU, rV, 0, rV], 2)
    );
    rGeo.computeVertexNormals();
    const leanMat = tileRoofMat.clone();
    leanMat.side = THREE.DoubleSide;
    const leanMesh = new THREE.Mesh(rGeo, leanMat);
    leanMesh.castShadow = true;
    leanMesh.receiveShadow = true;
    group.add(leanMesh);

    // Pale terracotta side verge trim on lean-to roof edges
    addSlopedRail(group, [rSW[0], rSW[1] - 0.02, rSW[2]], [rSE[0], rSE[1] - 0.02, rSE[2]], 0.11, 0.08, softVergeMat);
    addSlopedRail(group, [rNW[0], rNW[1] - 0.02, rNW[2]], [rNE[0], rNE[1] - 0.02, rNE[2]], 0.11, 0.08, softVergeMat);

    // Slim dark-grey rain gutter & vertical downspout on SW corner [41.74, -109.01]
    const gutterLen = Math.hypot(rNW[0] - rSW[0], rNW[2] - rSW[2]);
    const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, gutterLen, 8), materials.c12CurtainFrame);
    gutter.position.set((rSW[0] + rNW[0]) * 0.5, p2LowY - 0.18, (rSW[2] + rNW[2]) * 0.5);
    gutter.rotation.z = Math.PI / 2;
    gutter.rotation.y = Math.atan2(-(rNW[2] - rSW[2]), rNW[0] - rSW[0]);
    group.add(gutter);

    const dsG = getElevation(p2a[0], p2a[1]);
    const dsH = p2LowY - (dsG - 0.15);
    const downspout = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, dsH, 8), materials.c12CurtainFrame);
    downspout.position.set(p2a[0] + outX * 0.07, dsG - 0.15 + dsH * 0.5, p2a[1] + outZ * 0.07);
    group.add(downspout);

    // Wide shuttered window (s=0.50, y=3.54) with pale-oak lintel, soft honey-wood shutters & latch pins
    const frontInfo = wallsMap.get(`${part2.id}_e2`);
    if (frontInfo) {
      const fPlacer = createFacadePlacer(p2a, p2b, outX, outZ, getElevation);
      const wH = fPlacer.placeOnFacade(0.50, 3.54, 0.03);
      addBox(wH, 2.16, 0.24, 0.16, lintelWood, 0, 0.74, 0.05, true);
      addBox(wH, 1.72, 1.24, 0.07, materials.belfryDark, 0, 0, 0.015);
      addBox(wH, 0.78, 1.20, 0.055, honeyWood, -0.40, 0, 0.052, true);
      addBox(wH, 0.78, 1.20, 0.055, honeyWood, 0.40, 0, 0.052, true);
      addBox(wH, 0.025, 1.20, 0.068, sleeperWood, 0, 0, 0.062);
      // Two tiny dark iron latch pins on right leaf
      addBox(wH, 0.04, 0.07, 0.03, materials.iron, 0.12, -0.10, 0.088);
      addBox(wH, 0.04, 0.07, 0.03, materials.iron, 0.12, 0.12, 0.088);
      addBox(wH, 1.92, 0.11, 0.18, materials.lintelStone, 0, -0.68, 0.055, true);
      frontInfo.decGroup.add(wH);

      // Continuous pale-stone plinth curb along the base of the front wall (y=2.34)
      const plinthH = fPlacer.placeOnFacade(0.50, 2.34, 0.13);
      addBox(plinthH, p2Len + 0.08, 0.28, 0.30, materials.lintelStone, 0, 0, 0, false, true);
      frontInfo.decGroup.add(plinthH);

      // Compact black wall lantern to the right of the window (SW corner side, s=0.82, y=4.20)
      const flH = fPlacer.placeOnFacade(0.82, 4.20, 0.04);
      lanternRefs.push(addC31WallLantern(flH, materials));
      frontInfo.decGroup.add(flH);
    }
  }

  // --- 3. TERRACED LAWN GARDEN ("EL CAMPO"), STEPPING STONES & NW RETAINING WALL ---
  {
    const yardGroup = new THREE.Group();
    yardGroup.name = 'c31_lawn_garden';

    // 3a. Mowed spring-green Coons terrain lawn sheet
    const topPoly = [[26.2, -107.1], [32.9, -110.3], [39.62, -113.54]];
    const botPoly = [[29.2, -100.6], [36.88, -98.76], [43.0, -102.2], [47.8, -108.4]];
    const leftPoly = [[26.2, -107.1], [27.7, -103.8], [29.2, -100.6]];
    const rightPoly = [[39.62, -113.54], [43.7, -111.0], [47.8, -108.4]];
    yardGroup.add(
      buildCoonsTerrainSheet(
        topPoly,
        botPoly,
        leftPoly,
        rightPoly,
        22,
        18,
        0.055,
        getElevation,
        materials.c31LawnGrass,
        5.5
      )
    );

    // 3b. Low NW stone retaining wall along [26.2, -107.1] -> [39.62, -113.54]
    const rwA = [26.2, -107.1];
    const rwB = [39.62, -113.54];
    const rwDx = rwB[0] - rwA[0];
    const rwDz = rwB[1] - rwA[1];
    const rwLen = Math.hypot(rwDx, rwDz);
    // Outward North normal (-0.43, -0.90) vs inward lawn South (+0.43, +0.90)
    const nOutX = rwDz / rwLen;
    const nOutZ = -rwDx / rwLen;
    const wallH = 0.62;
    const wallThick = 0.48;
    const halfT = wallThick * 0.5;
    const buryDepth = 1.9;
    const segs = 12;
    const wVerts = [];
    const wUvs = [];
    const cVerts = [];
    const cUvs = [];
    const pushQuad = (vA, uA, a, bPt, c, d, u0, v0, u1, v1) => {
      vA.push(...a, ...bPt, ...c, ...a, ...c, ...d);
      uA.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
    };

    for (let s = 0; s < segs; s++) {
      const f0 = s / segs;
      const f1 = (s + 1) / segs;
      const x0 = rwA[0] + rwDx * f0;
      const z0 = rwA[1] + rwDz * f0;
      const x1 = rwA[0] + rwDx * f1;
      const z1 = rwA[1] + rwDz * f1;
      const g0 = getElevation(x0, z0);
      const g1 = getElevation(x1, z1);
      const t0 = g0 + wallH;
      const t1 = g1 + wallH;
      const b0 = g0 - buryDepth;
      const b1 = g1 - buryDepth;
      const u0 = (f0 * rwLen) / 2.6;
      const u1 = (f1 * rwLen) / 2.6;
      const vt0 = (t0 - b0) / 2.6;
      const vt1 = (t1 - b1) / 2.6;

      const f0x = x0 + nOutX * halfT;
      const f0z = z0 + nOutZ * halfT;
      const f1x = x1 + nOutX * halfT;
      const f1z = z1 + nOutZ * halfT;
      const b0x = x0 - nOutX * halfT;
      const b0z = z0 - nOutZ * halfT;
      const b1x = x1 - nOutX * halfT;
      const b1z = z1 - nOutZ * halfT;

      pushQuad(wVerts, wUvs, [f0x, b0, f0z], [f1x, b1, f1z], [f1x, t1, f1z], [f0x, t0, f0z], u0, 0, u1, vt1);
      pushQuad(wVerts, wUvs, [b1x, b1, b1z], [b0x, b0, b0z], [b0x, t0, b0z], [b1x, t1, b1z], u1, 0, u0, vt0);

      const ct = 0.07;
      const cf0x = x0 + nOutX * (halfT + 0.03);
      const cf0z = z0 + nOutZ * (halfT + 0.03);
      const cf1x = x1 + nOutX * (halfT + 0.03);
      const cf1z = z1 + nOutZ * (halfT + 0.03);
      const cb0x = x0 - nOutX * (halfT + 0.03);
      const cb0z = z0 - nOutZ * (halfT + 0.03);
      const cb1x = x1 - nOutX * (halfT + 0.03);
      const cb1z = z1 - nOutZ * (halfT + 0.03);
      pushQuad(cVerts, cUvs, [cb0x, t0 + ct, cb0z], [cf0x, t0 + ct, cf0z], [cf1x, t1 + ct, cf1z], [cb1x, t1 + ct, cb1z], u0, 0, u1, 0.35);
      pushQuad(cVerts, cUvs, [cf0x, t0, cf0z], [cf1x, t1, cf1z], [cf1x, t1 + ct, cf1z], [cf0x, t0 + ct, cf0z], u0, 0, u1, 0.12);
      pushQuad(cVerts, cUvs, [cb1x, t1, cb1z], [cb0x, t0, cb0z], [cb0x, t0 + ct, cb0z], [cb1x, t1 + ct, cb1z], u0, 0, u1, 0.12);
    }
    const wGeo = new THREE.BufferGeometry();
    wGeo.setAttribute('position', new THREE.Float32BufferAttribute(wVerts, 3));
    wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wUvs, 2));
    wGeo.computeVertexNormals();
    const wMat = retainingMat.clone();
    wMat.side = THREE.DoubleSide;
    const wMesh = new THREE.Mesh(wGeo, wMat);
    wMesh.castShadow = true;
    wMesh.receiveShadow = true;
    yardGroup.add(wMesh);

    const cGeo = new THREE.BufferGeometry();
    cGeo.setAttribute('position', new THREE.Float32BufferAttribute(cVerts, 3));
    cGeo.setAttribute('uv', new THREE.Float32BufferAttribute(cUvs, 2));
    cGeo.computeVertexNormals();
    const cMat = materials.lintelStone.clone();
    cMat.side = THREE.DoubleSide;
    const cMesh = new THREE.Mesh(cGeo, cMat);
    cMesh.castShadow = true;
    cMesh.receiveShadow = true;
    yardGroup.add(cMesh);

    // Solid collision along retaining wall
    const cwHalf = halfT + 0.06;
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [rwA[0] + nOutX * cwHalf, rwA[1] + nOutZ * cwHalf],
        [rwB[0] + nOutX * cwHalf, rwB[1] + nOutZ * cwHalf],
        [rwB[0] - nOutX * cwHalf, rwB[1] - nOutZ * cwHalf],
        [rwA[0] - nOutX * cwHalf, rwA[1] - nOutZ * cwHalf],
      ],
      holes: [],
    }, { jumpable: true });

    // Semi-cylindrical stone buttress pier tucked against lawn side at t=0.46 (~[32.4, -110.05])
    const bpX = rwA[0] + rwDx * 0.46 - nOutX * 0.24;
    const bpZ = rwA[1] + rwDz * 0.46 - nOutZ * 0.24;
    const bpG = getElevation(bpX, bpZ);
    const buttress = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.44, 1.5, 10), retainingMat);
    buttress.position.set(bpX, bpG + wallH - 0.72, bpZ);
    buttress.castShadow = true;
    buttress.receiveShadow = true;
    yardGroup.add(buttress);

    // Slender dark-grey/black iron railing (0.76 m above coping) along outer (North) edge
    const rOffX = nOutX * (halfT - 0.04);
    const rOffZ = nOutZ * (halfT - 0.04);
    const railH = 0.76;
    const bayCount = Math.max(4, Math.round(rwLen / 1.4));
    for (let k = 0; k <= bayCount; k++) {
      const t = k / bayCount;
      const px = rwA[0] + rwDx * t + rOffX;
      const pz = rwA[1] + rwDz * t + rOffZ;
      const baseY = getElevation(rwA[0] + rwDx * t, rwA[1] + rwDz * t) + wallH + 0.07;
      addBox(yardGroup, 0.028, railH, 0.028, materials.c12CurtainFrame, px, baseY + railH * 0.5, pz);
      if (k < bayCount) {
        const tNext = (k + 1) / bayCount;
        const qx = rwA[0] + rwDx * tNext + rOffX;
        const qz = rwA[1] + rwDz * tNext + rOffZ;
        const qBaseY = getElevation(rwA[0] + rwDx * tNext, rwA[1] + rwDz * tNext) + wallH + 0.07;
        addSlopedRail(yardGroup, [px, baseY + railH, pz], [qx, qBaseY + railH, qz], 0.026, 0.028, materials.c12CurtainFrame);
        addSlopedRail(yardGroup, [px, baseY + 0.12, pz], [qx, qBaseY + 0.12, qz], 0.022, 0.024, materials.c12CurtainFrame);
        for (let p = 1; p < 6; p++) {
          const pf = p / 6;
          const vx = px + (qx - px) * pf;
          const vz = pz + (qz - pz) * pf;
          const vy = baseY + (qBaseY - baseY) * pf;
          addBox(yardGroup, 0.015, railH - 0.08, 0.015, materials.c12CurtainFrame, vx, vy + railH * 0.5, vz);
        }
      }
    }

    // 5 rectangular pale-wood planter boxes resting along the stone coping
    const wallYaw = Math.atan2(-rwDz, rwDx);
    const planterTs = [0.34, 0.43, 0.52, 0.61, 0.70];
    planterTs.forEach((ptT, idx) => {
      const px = rwA[0] + rwDx * ptT - nOutX * 0.04;
      const pz = rwA[1] + rwDz * ptT - nOutZ * 0.04;
      const py = getElevation(rwA[0] + rwDx * ptT, rwA[1] + rwDz * ptT) + wallH + 0.07;
      const pGrp = new THREE.Group();
      pGrp.position.set(px, py, pz);
      pGrp.rotation.y = wallYaw;
      addBox(pGrp, 1.02, 0.27, 0.30, planterWood, 0, 0.135, 0, true, true);
      addBox(pGrp, 0.94, 0.05, 0.22, soilMat, 0, 0.26, 0);
      // Low green herbs
      for (const hx of [-0.30, 0.0, 0.30]) {
        const herb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), herbMat);
        herb.position.set(hx, 0.31, 0);
        herb.scale.set(1.1, 0.65, 0.85);
        pGrp.add(herb);
      }
      // Mini golden-green cypress sprigs in planters 2 & 4 (indices 1 and 3)
      if (idx === 1 || idx === 3) {
        const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.58, 7), goldenCypressMat);
        sprig.position.set(0.0, 0.56, 0);
        sprig.castShadow = true;
        pGrp.add(sprig);
      }
      yardGroup.add(pGrp);
    });

    // 3c. Pale limestone stepping stones embedded cleanly over the mowed lawn
    const ssRng = seededRng(31088);
    const paths = [
      { pts: [[27.6, -104.8], [32.2, -106.4], [37.4, -107.5], [42.1, -108.3]], count: 16 },
      { pts: [[29.4, -101.6], [33.8, -103.0], [37.8, -104.2]], count: 9 },
      { pts: [[42.2, -102.0], [44.0, -104.8], [45.6, -107.4]], count: 7 },
    ];
    for (const pSpec of paths) {
      for (let i = 0; i < pSpec.count; i++) {
        const t = pSpec.count === 1 ? 0.5 : i / (pSpec.count - 1);
        const [sx, sz] = samplePolyline(pSpec.pts, t);
        const jx = sx + (ssRng() - 0.5) * 0.22;
        const jz = sz + (ssRng() - 0.5) * 0.22;
        const radTop = 0.36 + ssRng() * 0.10;
        const slab = new THREE.Mesh(
          new THREE.CylinderGeometry(radTop, radTop + 0.02, 0.055, 6),
          materials.c31SteppingStone
        );
        slab.scale.set(1.05 + ssRng() * 0.30, 1.0, 0.62 + ssRng() * 0.28);
        slab.position.set(jx, getElevation(jx, jz) + 0.072, jz);
        slab.rotation.y = ssRng() * Math.PI * 2;
        slab.receiveShadow = true;
        yardGroup.add(slab);
      }
    }

    group.add(yardGroup);
  }

  // --- 4. SEPARATE SOUTH 2-STORY STONE BUILDING (part1) ---
  if (part1) {
    registerCollisionPoly(collisionPolys, b.id, part1);
    const ext = part1.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const p1BaseY = Math.min(...elevs) - 3.6;
    const p1EaveY = Math.max(...elevs) + 5.6;
    buildingMaxY = Math.max(buildingMaxY, p1EaveY + 1.8);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const nx = (p2[1] - p1[1]) / (edgeLen || 1);
      const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
      registerWallMesh(`${part1.id}_e${i}`, getCardinalLabel(nx, nz, edgeLen), p1, p2, p1BaseY, p1EaveY, p1EaveY, stoneMat, false, 3.2);
    }

    const a = ext[1];
    const c = ext[2];
    const l1 = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const ux1 = (c[0] - a[0]) / l1;
    const uz1 = (c[1] - a[1]) / l1;
    const vx1 = uz1;
    const vz1 = -ux1;
    let mnU = Infinity;
    let mxU = -Infinity;
    let mnV = Infinity;
    let mxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * ux1 + pz * uz1;
      const v = px * vx1 + pz * vz1;
      if (u < mnU) mnU = u;
      if (u > mxU) mxU = u;
      if (v < mnV) mnV = v;
      if (v > mxV) mxV = v;
    }
    const p1OBB = {
      cx: ((mnU + mxU) * 0.5) * ux1 + ((mnV + mxV) * 0.5) * vx1,
      cz: ((mnU + mxU) * 0.5) * uz1 + ((mnV + mxV) * 0.5) * vz1,
      ux: ux1,
      uz: uz1,
      vx: vx1,
      vz: vz1,
      lenU: mxU - mnU,
      lenV: mxV - mnV,
    };
    addC31GableRoof(group, p1OBB, p1EaveY, 0.58, tileRoofMat, stoneMat, softRidgeMat, lintelWood);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: 33.5,
      z: -103.5,
      lookX: 43.0,
      lookZ: -112.5,
      pitch: 0.10,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (caliza gris-topo suave, teja terracota desaturada, contraventanas miel claro, frontón triangular, terraza transitable y jardín con césped, losas calizas y murete)',
  };
}
