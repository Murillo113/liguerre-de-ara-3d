import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

/**
 * Builds a vertical wall quad whose top edge slopes linearly from topY1 to topY2.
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
    ? new Float32Array([u1, 0, u1, 1, u2, 1, u1, 0, u2, 1, u2, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a vertical wall geometry fitted beneath a symmetric gable roof ridge at vMid,
 * splitting cleanly at the peak whenever an edge crosses the ridge line.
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
 * Adds a recessed window with stone reveal cheeks, stone sill, dark espresso-bronze frame,
 * center mullion, dark reflective glass, and optional warm interior backing.
 */
function addRecessedWindow(holder, w, h, materials, opts = {}) {
  const { warmBack = false, revealD = 0.14, doublePane = true } = opts;
  const revealMat = new THREE.MeshStandardMaterial({ color: 0x625d54, roughness: 0.94 });

  // Backing plane (warm subtle interior or dark glass)
  addBox(holder, w - 0.04, h - 0.04, 0.03, warmBack ? materials.c45InteriorWarm : materials.darkGlass, 0, 0, 0.015);
  if (warmBack) {
    const gMat = new THREE.MeshStandardMaterial({
      color: 0x262e32,
      roughness: 0.18,
      metalness: 0.35,
      transparent: true,
      opacity: 0.42,
    });
    addBox(holder, w - 0.06, h - 0.06, 0.02, gMat, 0, 0, 0.042);
  }

  // Deep reveal cheeks & head
  addBox(holder, 0.085, h, revealD, revealMat, -w * 0.5 - 0.02, 0, revealD * 0.5, true);
  addBox(holder, 0.085, h, revealD, revealMat, w * 0.5 + 0.02, 0, revealD * 0.5, true);
  addBox(holder, w + 0.12, 0.085, revealD, revealMat, 0, h * 0.5 + 0.02, revealD * 0.5, true);

  // Stone lintel & projecting sill
  addBox(holder, w + 0.24, 0.13, 0.16, materials.lintelStone, 0, h * 0.5 + 0.075, revealD * 0.5 + 0.02, true);
  addBox(holder, w + 0.16, 0.085, 0.18, materials.lintelStone, 0, -h * 0.5 - 0.04, revealD * 0.5 + 0.03, true);

  // Slim dark espresso-bronze outer frame & vertical center mullion
  const f = 0.055;
  addBox(holder, w, f, 0.06, materials.c45WindowFrame, 0, h * 0.5 - f * 0.5, 0.055);
  addBox(holder, w, f, 0.06, materials.c45WindowFrame, 0, -h * 0.5 + f * 0.5, 0.055);
  addBox(holder, f, h, 0.06, materials.c45WindowFrame, -w * 0.5 + f * 0.5, 0, 0.055);
  addBox(holder, f, h, 0.06, materials.c45WindowFrame, w * 0.5 - f * 0.5, 0, 0.055);
  if (doublePane) {
    addBox(holder, 0.048, h - f * 1.4, 0.065, materials.c45WindowFrame, 0, 0, 0.058);
  }
}

/**
 * Adds a full-height recessed double-glazed French patio door matching the bright kitchen
 * and living-room openings of Casa C-45.
 */
function addFrenchGlassDoor(holder, w, h, materials) {
  const revealD = 0.16;
  const revealMat = new THREE.MeshStandardMaterial({ color: 0x5d5850, roughness: 0.94 });

  // Warm recessed interior backing
  addBox(holder, w - 0.06, h - 0.06, 0.04, materials.c45InteriorWarm, 0, 0, 0.015);
  // Subtle interior doorway/window accent reflection inside glass
  addBox(holder, w * 0.44, h * 0.34, 0.02, new THREE.MeshStandardMaterial({
    color: 0xdccaa8,
    emissive: 0x9b7440,
    emissiveIntensity: 0.22,
    roughness: 0.85,
  }), -w * 0.12, h * 0.14, 0.036);

  // Subtle reflective glass layer
  const gMat = new THREE.MeshStandardMaterial({
    color: 0x263136,
    roughness: 0.16,
    metalness: 0.32,
    transparent: true,
    opacity: 0.32,
  });
  addBox(holder, w - 0.08, h - 0.08, 0.02, gMat, 0, 0, 0.056);

  // Slim dark bronze outer frame, center mullion & handle
  const f = 0.065;
  addBox(holder, w, f, 0.07, materials.c45WindowFrame, 0, h * 0.5 - f * 0.5, 0.068);
  addBox(holder, w, f, 0.07, materials.c45WindowFrame, 0, -h * 0.5 + f * 0.5, 0.068);
  addBox(holder, f, h, 0.07, materials.c45WindowFrame, -w * 0.5 + f * 0.5, 0, 0.068);
  addBox(holder, f, h, 0.07, materials.c45WindowFrame, w * 0.5 - f * 0.5, 0, 0.068);
  addBox(holder, 0.058, h - f * 1.4, 0.075, materials.c45WindowFrame, 0, 0, 0.072);
  addBox(holder, 0.022, 0.16, 0.055, materials.iron, 0.055, -0.08, 0.10);

  // Deep stone reveal cheeks & lintel + low stone threshold
  addBox(holder, 0.09, h + 0.04, revealD, revealMat, -w * 0.5 - 0.025, 0, revealD * 0.5, true);
  addBox(holder, 0.09, h + 0.04, revealD, revealMat, w * 0.5 + 0.025, 0, revealD * 0.5, true);
  addBox(holder, w + 0.14, 0.09, revealD, revealMat, 0, h * 0.5 + 0.025, revealD * 0.5, true);
  addBox(holder, w + 0.28, 0.15, 0.18, materials.lintelStone, 0, h * 0.5 + 0.09, revealD * 0.5 + 0.02, true);
  addBox(holder, w + 0.18, 0.07, 0.22, materials.lintelStone, 0, -h * 0.5 - 0.02, revealD * 0.5 + 0.04, true);
}

/**
 * Adds a compact architectural up-and-down facade sconce wired into lanternRefs
 * so the house illuminates cleanly at dusk/sunset.
 */
function addUpDownWallSconce(holder, materials, lanternRefs) {
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x222528, roughness: 0.48, metalness: 0.65 });
  addBox(holder, 0.11, 0.22, 0.10, bodyMat, 0, 0, 0.05, true);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfff0d4,
    emissive: 0xffc070,
    emissiveIntensity: 0.22,
    roughness: 0.25,
    metalness: 0.05,
  });
  addBox(holder, 0.088, 0.018, 0.078, glassMat, 0, 0.114, 0.056);
  addBox(holder, 0.088, 0.018, 0.078, glassMat, 0, -0.114, 0.056);

  const ptLight = new THREE.PointLight(0xffc278, 0.0, 12, 1.8);
  ptLight.position.set(0, 0, 0.26);
  holder.add(ptLight);
  lanternRefs.push({ glassMat, light: ptLight });
}

/**
 * Adds a solid dark timber bargeboard strip between two world-space [x, y, z] endpoints.
 */
function addVergeStrip(parent, a, b, thick, depth, mat) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz);
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, depth, thick), mat);
  m.position.set((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(dx, dy, dz).normalize());
  m.castShadow = true;
  parent.add(m);
}

/**
 * Samples a piecewise polyline at parameter t in [0, 1] by cumulative arc length.
 */
function samplePolyline(pts, t) {
  if (pts.length === 1) return pts[0];
  const lens = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    lens.push(total);
  }
  const target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 1; i < pts.length; i++) {
    if (target <= lens[i] || i === pts.length - 1) {
      const segLen = lens[i] - lens[i - 1];
      const f = segLen < 1e-6 ? 0 : (target - lens[i - 1]) / segLen;
      return [
        pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f,
        pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f,
      ];
    }
  }
  return pts[pts.length - 1];
}

/**
 * Builds a terrain-hugging Coons patch mesh for the flat green lawn.
 */
function buildTerrainCoonsPatch(topPts, botPts, leftPts, rightPts, segU, segV, yOffset, getElevation, mat, tileMeters = 4.5) {
  const c00 = topPts[0];
  const c10 = topPts[topPts.length - 1];
  const c01 = botPts[0];
  const c11 = botPts[botPts.length - 1];

  const pos = [];
  const uvs = [];
  const idx = [];
  for (let j = 0; j <= segV; j++) {
    const v = j / segV;
    const pL = samplePolyline(leftPts, v);
    const pR = samplePolyline(rightPts, v);
    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      const pT = samplePolyline(topPts, u);
      const pB = samplePolyline(botPts, u);
      const x =
        (1 - v) * pT[0] + v * pB[0] + (1 - u) * pL[0] + u * pR[0] -
        ((1 - u) * (1 - v) * c00[0] + u * (1 - v) * c10[0] + (1 - u) * v * c01[0] + u * v * c11[0]);
      const z =
        (1 - v) * pT[1] + v * pB[1] + (1 - u) * pL[1] + u * pR[1] -
        ((1 - u) * (1 - v) * c00[1] + u * (1 - v) * c10[1] + (1 - u) * v * c01[1] + u * v * c11[1]);
      pos.push(x, getElevation(x, z) + yOffset, z);
      uvs.push(x / tileMeters, z / tileMeters);
    }
  }
  const stride = segU + 1;
  for (let j = 0; j < segV; j++) {
    for (let i = 0; i < segU; i++) {
      const a = j * stride + i;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Helper to create a bounding-boxed walkable quad surface for elevated patios/terraces.
 */
function makeWalkQuad(ring, heightAt) {
  return {
    ring,
    minX: Math.min(...ring.map((p) => p[0])),
    maxX: Math.max(...ring.map((p) => p[0])),
    minZ: Math.min(...ring.map((p) => p[1])),
    maxZ: Math.max(...ring.map((p) => p[1])),
    heightAt,
  };
}

/**
 * Casa C-45 (SIGPAC-Norte-2):
 * vivienda de piedra rehabilitada ampliada a 15,6 m reales en dos volúmenes:
 * - ala baja Oeste de 1 planta (5,0 m) con ventanal acristalado de cocina, cubierta de teja y aplique,
 * - cuerpo principal de 2 plantas Sur / 3 plantas Norte (10,6 m) con 16 canecillos claros, chimenea pirenaica,
 *   puertas acristaladas, 4 apliques de luz y fachada Norte excavada con 2 garajes y ventanas escalonadas,
 * - terraza delantera de losas en L con muro de contención, césped verde, camino curvo y valla de forja.
 */
export function buildHouseC45(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];

  // Anchor frame on Catastro/SIGPAC front South edge: p3=[29.01, -147.70] -> p2=[37.56, -142.14]
  const p3 = [29.01, -147.70];
  const p2 = [37.56, -142.14];
  const baseLen = Math.hypot(p2[0] - p3[0], p2[1] - p3[1]);
  const ux = (p2[0] - p3[0]) / baseLen; // +u West/left -> East/right (+0.8383)
  const uz = (p2[1] - p3[1]) / baseLen; // (+0.5452)
  const nx = -uz; // +v outward South-SW toward front lawn & NORTH-GATE-C45 (-0.5452)
  const nz = ux;  // (+0.8383)
  const toWorld = (u, v) => [p3[0] + u * ux + v * nx, p3[1] + u * uz + v * nz];
  const toLocal = (x, z) => [(x - p3[0]) * ux + (z - p3[1]) * uz, (x - p3[0]) * nx + (z - p3[1]) * nz];

  const frontGroundY = -0.72;
  const terraceY = -0.66;
  const baseY = -7.8; // Deeply anchored below steep downhill slope behind the house (-5.9 m)

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c45Stone.map,
    bumpMap: materials.c45Stone.bumpMap,
    bumpScale: 0.16,
    roughness: 0.93,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const tileRoofMat = createRoofMaterial(materials.c45TerracottaRoof, 1.0, 1.0);
  tileRoofMat.side = THREE.DoubleSide;
  const frontRotY = Math.atan2(nx, nz);
  const ridgeRotY = Math.atan2(-uz, ux);

  // Helper to build & register a roof-fitted wall quad
  const addWall = (wallKey, label, pA, pB, vMid, roofYFn, isMain = false) => {
    const edgeLen = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]);
    const wnx = (pB[1] - pA[1]) / edgeLen;
    const wnz = -(pB[0] - pA[0]) / edgeLen;
    const [, lv1] = toLocal(pA[0], pA[1]);
    const [, lv2] = toLocal(pB[0], pB[1]);

    const wGeo = buildRoofFittedWall(pA, pB, baseY, lv1, lv2, vMid, roofYFn, 3.2, false);
    const pGeo = buildRoofFittedWall(pA, pB, frontGroundY - 0.15, lv1, lv2, vMid, roofYFn, 3.2, true);

    const mesh = new THREE.Mesh(wGeo, stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoOverlay = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(wnx * 0.04, 0, wnz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: label || getCardinalLabel(wnx, wnz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: (roofYFn(lv1) + roofYFn(lv2)) * 0.5 - (frontGroundY - 0.15),
      midX: (pA[0] + pB[0]) * 0.5,
      midZ: (pA[1] + pB[1]) * 0.5,
      midGroundY: getElevation((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5),
      nx: wnx,
      nz: wnz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
    return info;
  };

  // Helper to build a symmetric 2-slope pitched terracotta barrel-tile gable roof
  const addGableRoof = (u0, u1, vBack, vFront, vMid, roofYFn, ridgeH, eaveY) => {
    const pt3 = (u, v, yOff = 0.04) => {
      const [wx, wz] = toWorld(u, v);
      return [wx, roofYFn(v) + yOff, wz];
    };
    const wMid = pt3(u0, vMid);
    const eMid = pt3(u1, vMid);
    const wFront = pt3(u0, vFront);
    const eFront = pt3(u1, vFront);
    const wBack = pt3(u0, vBack);
    const eBack = pt3(u1, vBack);

    const spanU = (u1 - u0) / 2.2;
    const fSlope = Math.hypot(vFront - vMid, ridgeH + (eaveY - roofYFn(vFront))) / 2.1;
    const bSlope = Math.hypot(vMid - vBack, ridgeH + (eaveY - roofYFn(vBack))) / 2.1;

    const roofGeo = new THREE.BufferGeometry();
    roofGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([
        // Front slope (upward + outward +n normal)
        ...wMid, ...wFront, ...eFront,
        ...wMid, ...eFront, ...eMid,
        // Rear slope (upward + backward -n normal)
        ...eMid, ...eBack, ...wBack,
        ...eMid, ...wBack, ...wMid,
      ], 3)
    );
    roofGeo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute([
        0, fSlope, 0, 0, spanU, 0,
        0, fSlope, spanU, 0, spanU, fSlope,
        0, bSlope, 0, 0, spanU, 0,
        0, bSlope, spanU, 0, spanU, bSlope,
      ], 2)
    );
    roofGeo.computeVertexNormals();
    const rMesh = new THREE.Mesh(roofGeo, tileRoofMat);
    rMesh.castShadow = true;
    rMesh.receiveShadow = true;
    group.add(rMesh);

    const rLen = Math.hypot(eMid[0] - wMid[0], eMid[2] - wMid[2]);
    const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, rLen + 0.08, 8), materials.darkTimber);
    ridgeCap.rotation.z = Math.PI * 0.5;
    ridgeCap.rotation.y = ridgeRotY;
    ridgeCap.position.set((wMid[0] + eMid[0]) * 0.5, roofYFn(vMid) + 0.09, (wMid[2] + eMid[2]) * 0.5);
    ridgeCap.castShadow = true;
    group.add(ridgeCap);

    return { wFront, wMid, wBack, eFront, eMid, eBack };
  };

  // =========================================================================
  // 1. VOLUME 1: 1-STORY WEST WING (u in [0.0, 5.0], v in [-5.2, 0.0])
  // =========================================================================
  const wNW = toWorld(0.0, -5.2);
  const wNE = toWorld(5.0, -5.2);
  const wSE = toWorld(5.0, 0.0);
  const wSW = toWorld(0.0, 0.0);
  registerCollisionPoly(collisionPolys, b.id, { exterior: [wNW, wNE, wSE, wSW], holes: [] });

  const wingEaveY = terraceY + 2.85;
  const vMidW = -2.60;
  const halfSpanW = 2.60;
  const ridgeHW = 1.55;
  const wingRoofY = (v) => wingEaveY + ridgeHW * (1 - Math.abs(v - vMidW) / halfSpanW);

  // Skip internal seam edge 1 (wNE -> wSE at u=5.0)
  addWall(`${b.id}_wing_e0`, null, wNW, wNE, vMidW, wingRoofY, false);
  const wFrontWall = addWall(`${b.id}_wing_e2`, 'Fachada Sur (ala baja) · 5,0 m', wSE, wSW, vMidW, wingRoofY, false);
  const wWestWall = addWall(`${b.id}_wing_e3`, null, wSW, wNW, vMidW, wingRoofY, false);

  const wRoofPts = addGableRoof(-0.38, 5.06, -5.60, 0.44, vMidW, wingRoofY, ridgeHW, wingEaveY);
  addVergeStrip(group, wRoofPts.wFront, wRoofPts.wMid, 0.09, 0.14, materials.darkTimber);
  addVergeStrip(group, wRoofPts.wMid, wRoofPts.wBack, 0.09, 0.14, materials.darkTimber);

  // Wing front eaves gutter, pale soffit & 6 pale corbels
  {
    const [gx, gz] = toWorld(2.34, 0.46);
    const gut = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 5.44, 8), materials.iron);
    gut.rotation.z = Math.PI * 0.5;
    gut.rotation.y = ridgeRotY;
    gut.position.set(gx, wingRoofY(0.44) - 0.04, gz);
    group.add(gut);

    const [sx, sz] = toWorld(2.34, 0.22);
    const soffit = new THREE.Mesh(new THREE.BoxGeometry(5.40, 0.06, 0.46), materials.c45CorbelMat);
    soffit.position.set(sx, wingEaveY - 0.06, sz);
    soffit.rotation.y = frontRotY;
    group.add(soffit);

    for (let i = 0; i < 6; i++) {
      const u = -0.10 + (i / 5) * 4.85;
      const [cx, cz] = toWorld(u, 0.22);
      const corb = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.48), materials.c45CorbelMat);
      corb.position.set(cx, wingEaveY - 0.14, cz);
      corb.rotation.y = frontRotY;
      corb.castShadow = true;
      group.add(corb);
    }
  }

  // Wing front facade openings (s=0 is SW left, s=1 is SE right)
  const wPlacer = createFacadePlacer(wSE, wSW, nx, nz, getElevation);
  {
    const kdH = wPlacer.placeOnFacade(0.77, terraceY + 1.07, 0.02);
    addFrenchGlassDoor(kdH, 2.05, 2.14, materials);
    wFrontWall.decGroup.add(kdH);

    const scH = wPlacer.placeOnFacade(0.28, terraceY + 2.38, 0.02);
    addUpDownWallSconce(scH, materials, lanternRefs);
    wFrontWall.decGroup.add(scH);
  }
  // West gable modest window
  {
    const wLen = Math.hypot(wNW[0] - wSW[0], wNW[1] - wSW[1]);
    const wgPlacer = createFacadePlacer(wSW, wNW, -ux, -uz, getElevation);
    if (wLen > 3.0) {
      const wh = wgPlacer.placeOnFacade(0.50, terraceY + 1.48, 0.02);
      addRecessedWindow(wh, 0.84, 1.05, materials);
      wWestWall.decGroup.add(wh);
    }
  }

  // =========================================================================
  // 2. VOLUME 2: MAIN 2-STORY HOUSE (u in [5.0, 15.6], v in [-5.6, 0.0])
  // =========================================================================
  const mNW = toWorld(5.0, -5.6);
  const mNE = toWorld(15.6, -5.6);
  const mSE = toWorld(15.6, 0.0);
  const mSW = toWorld(5.0, 0.0);
  registerCollisionPoly(collisionPolys, b.id, { exterior: [mNW, mNE, mSE, mSW], holes: [] });

  const mainEaveY = terraceY + 5.55;
  const vMidM = -2.80;
  const halfSpanM = 2.80;
  const ridgeHM = 1.85;
  const mainRoofY = (v) => mainEaveY + ridgeHM * (1 - Math.abs(v - vMidM) / halfSpanM);

  const mNorthWall = addWall(`${b.id}_main_e0`, 'Fachada Norte (garajes · 3 plantas) · 10,6 m', mNW, mNE, vMidM, mainRoofY, false);
  const mEastWall = addWall(`${b.id}_main_e1`, null, mNE, mSE, vMidM, mainRoofY, false);
  const mFrontWall = addWall(`${b.id}_main_e2`, 'Fachada principal (Sur) · 10,6 m', mSE, mSW, vMidM, mainRoofY, true);
  const mWestWall = addWall(`${b.id}_main_e3`, null, mSW, mNW, vMidM, mainRoofY, false);

  const mRoofPts = addGableRoof(4.60, 16.04, -6.12, 0.54, vMidM, mainRoofY, ridgeHM, mainEaveY);
  addVergeStrip(group, mRoofPts.wFront, mRoofPts.wMid, 0.10, 0.16, materials.darkTimber);
  addVergeStrip(group, mRoofPts.wMid, mRoofPts.wBack, 0.10, 0.16, materials.darkTimber);
  addVergeStrip(group, mRoofPts.eFront, mRoofPts.eMid, 0.10, 0.16, materials.darkTimber);
  addVergeStrip(group, mRoofPts.eMid, mRoofPts.eBack, 0.10, 0.16, materials.darkTimber);

  // Main front eaves gutter, SE downspout, pale soffit & 16 pale stepped corbels (canecillos claros)
  {
    const [gx, gz] = toWorld(10.32, 0.56);
    const gut = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 11.44, 8), materials.iron);
    gut.rotation.z = Math.PI * 0.5;
    gut.rotation.y = ridgeRotY;
    gut.position.set(gx, mainRoofY(0.54) - 0.05, gz);
    gut.castShadow = true;
    group.add(gut);

    const [dx, dz] = toWorld(15.52, 0.10);
    const dsTop = mainRoofY(0.54) - 0.08;
    const dsH = Math.max(0.5, dsTop - terraceY);
    const dsPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, dsH, 8), materials.iron);
    dsPipe.position.set(dx, terraceY + dsH * 0.5, dz);
    dsPipe.castShadow = true;
    group.add(dsPipe);

    const [sx, sz] = toWorld(10.32, 0.26);
    const soffit = new THREE.Mesh(new THREE.BoxGeometry(11.38, 0.06, 0.56), materials.c45CorbelMat);
    soffit.position.set(sx, mainEaveY - 0.05, sz);
    soffit.rotation.y = frontRotY;
    soffit.receiveShadow = true;
    group.add(soffit);

    for (let i = 0; i < 16; i++) {
      const u = 4.85 + (i / 15) * (15.75 - 4.85);
      const [cx, cz] = toWorld(u, 0.26);
      const cGrp = new THREE.Group();
      cGrp.position.set(cx, mainEaveY - 0.14, cz);
      cGrp.rotation.y = frontRotY;
      addBox(cGrp, 0.12, 0.14, 0.56, materials.c45CorbelMat, 0, 0, 0, true, true);
      addBox(cGrp, 0.13, 0.07, 0.34, materials.c45CorbelMat, 0, -0.09, -0.08, true, true);
      group.add(cGrp);
    }
  }

  // Traditional Sobrarbe stone chimney (chimenea pirenaica) at ridge (u=9.25, v=vMidM)
  {
    const [chX, chZ] = toWorld(9.25, vMidM);
    const chBase = mainRoofY(vMidM) - 0.38;
    const chGrp = new THREE.Group();
    chGrp.position.set(chX, chBase, chZ);
    chGrp.rotation.y = frontRotY;
    addBox(chGrp, 0.68, 1.15, 0.62, stoneMat, 0, 0.575, 0, true, true);
    // Ventilated lantern tier: dark flue core framed by 4 corner piers
    addBox(chGrp, 0.38, 0.36, 0.34, materials.belfryDark, 0, 1.33, 0);
    for (const px of [-0.25, 0.25]) {
      for (const pz of [-0.22, 0.22]) {
        addBox(chGrp, 0.12, 0.38, 0.12, stoneMat, px, 1.34, pz, true, true);
      }
    }
    // Stone collar, conical terracotta cap & small finial
    addBox(chGrp, 0.78, 0.09, 0.72, materials.lintelStone, 0, 1.56, 0, true, true);
    const chCap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.48, 8), tileRoofMat);
    chCap.position.set(0, 1.84, 0);
    chCap.castShadow = true;
    chGrp.add(chCap);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 7), materials.lintelStone);
    finial.position.set(0, 2.12, 0);
    chGrp.add(finial);
    group.add(chGrp);
  }

  // Main front facade openings (s=0 is SW left, s=1 is SE right)
  const mPlacer = createFacadePlacer(mSE, mSW, nx, nz, getElevation);
  {
    // Ground floor: living-room double glazed French door (s=0.24)
    const ldH = mPlacer.placeOnFacade(0.24, terraceY + 1.07, 0.02);
    addFrenchGlassDoor(ldH, 1.48, 2.14, materials);
    mFrontWall.decGroup.add(ldH);

    // Small recessed utility / vent niche (s=0.39)
    const nicheH = mPlacer.placeOnFacade(0.39, terraceY + 1.04, 0.02);
    addBox(nicheH, 0.56, 0.48, 0.04, materials.belfryDark, 0, 0, 0.015);
    const revMat = new THREE.MeshStandardMaterial({ color: 0x5d5850, roughness: 0.94 });
    addBox(nicheH, 0.075, 0.48, 0.14, revMat, -0.30, 0, 0.07, true);
    addBox(nicheH, 0.075, 0.48, 0.14, revMat, 0.30, 0, 0.07, true);
    addBox(nicheH, 0.66, 0.075, 0.14, revMat, 0, 0.26, 0.07, true);
    addBox(nicheH, 0.68, 0.08, 0.17, materials.lintelStone, 0, -0.26, 0.085, true);
    mFrontWall.decGroup.add(nicheH);

    // Main charcoal-anthracite entrance door (s=0.53) — clean, without temporary pallet/hose
    const mdH = mPlacer.placeOnFacade(0.53, terraceY + 1.10, 0.02);
    const dW = 1.34;
    const dH = 2.20;
    const dRev = 0.16;
    addBox(mdH, dW, dH, 0.06, materials.c45FrontDoor, 0, 0, 0.03, true);
    addBox(mdH, 0.026, dH - 0.08, 0.07, materials.iron, 0, 0, 0.038);
    addBox(mdH, 0.024, 0.34, 0.07, new THREE.MeshStandardMaterial({ color: 0xc2c6ca, roughness: 0.3, metalness: 0.85 }), -0.14, -0.02, 0.085);
    addBox(mdH, 0.09, dH + 0.04, dRev, revMat, -dW * 0.5 - 0.025, 0, dRev * 0.5, true);
    addBox(mdH, 0.09, dH + 0.04, dRev, revMat, dW * 0.5 + 0.025, 0, dRev * 0.5, true);
    addBox(mdH, dW + 0.14, 0.09, dRev, revMat, 0, dH * 0.5 + 0.025, dRev * 0.5, true);
    addBox(mdH, dW + 0.30, 0.16, 0.18, materials.lintelStone, 0, dH * 0.5 + 0.09, dRev * 0.5 + 0.02, true);
    addBox(mdH, dW + 0.20, 0.07, 0.22, materials.lintelStone, 0, -dH * 0.5 - 0.02, dRev * 0.5 + 0.04, true);
    mFrontWall.decGroup.add(mdH);

    // Ground-floor right 2-pane recessed window (s=0.81)
    const gwH = mPlacer.placeOnFacade(0.81, terraceY + 1.56, 0.02);
    addRecessedWindow(gwH, 0.98, 1.28, materials);
    mFrontWall.decGroup.add(gwH);

    // Upper floor: 3 symmetrical recessed 2-pane windows (s=0.25, 0.54, 0.81)
    for (const [s, warm] of [[0.25, false], [0.54, true], [0.81, false]]) {
      const uwH = mPlacer.placeOnFacade(s, terraceY + 4.18, 0.02);
      addRecessedWindow(uwH, 1.12, 1.24, materials, { warmBack: warm });
      mFrontWall.decGroup.add(uwH);
    }

    // Three up-and-down architectural wall sconces (y = terraceY + 2.38)
    for (const s of [0.095, 0.39, 0.68]) {
      const scH = mPlacer.placeOnFacade(s, terraceY + 2.38, 0.02);
      addUpDownWallSconce(scH, materials, lanternRefs);
      mFrontWall.decGroup.add(scH);
    }
  }

  // Secondary facades: East gable (2 windows), upper West gable window, & 3-story North garage facade
  {
    const ePlacer = createFacadePlacer(mNE, mSE, ux, uz, getElevation);
    for (const wy of [terraceY + 1.56, terraceY + 4.18]) {
      const ew = ePlacer.placeOnFacade(0.50, wy, 0.02);
      addRecessedWindow(ew, 0.92, 1.16, materials);
      mEastWall.decGroup.add(ew);
    }

    // Upper narrow vertical window on West gable above the 1-story wing roof (image.png upper-right)
    const mwPlacer = createFacadePlacer(mSW, mNW, -ux, -uz, getElevation);
    const mwWin = mwPlacer.placeOnFacade(0.35, terraceY + 4.30, 0.02);
    addRecessedWindow(mwWin, 0.56, 1.05, materials, { doublePane: false });
    mWestWall.decGroup.add(mwWin);

    // North eaves gutter & vertical rainwater downspout tucked in inside seam with 1-story wing
    const driveY = -4.85;
    const driveFloorY = -4.81;
    const [ngx, ngz] = toWorld(10.32, -6.14);
    const nGut = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 11.44, 8), materials.iron);
    nGut.rotation.z = Math.PI * 0.5;
    nGut.rotation.y = ridgeRotY;
    nGut.position.set(ngx, mainRoofY(-6.12) - 0.05, ngz);
    nGut.castShadow = true;
    group.add(nGut);

    const [ndx, ndz] = toWorld(5.06, -5.66);
    const ndsTop = mainRoofY(-6.12) - 0.08;
    const ndsH = Math.max(0.5, ndsTop - driveY);
    const ndsPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, ndsH, 8), materials.iron);
    ndsPipe.position.set(ndx, driveY + ndsH * 0.5, ndz);
    ndsPipe.castShadow = true;
    group.add(ndsPipe);

    // Reusable deeply recessed sectional garage door helper (jambs buried -0.20 m into driveway)
    const addGarageDoor = (holder, w, h, panelMat) => {
      const revealD = 0.24;
      const revMat = new THREE.MeshStandardMaterial({ color: 0x625d54, roughness: 0.94 });
      addBox(holder, w, h, 0.06, panelMat, 0, 0, 0.03, true, true);
      const cheekH = h + 0.24;
      addBox(holder, 0.095, cheekH, revealD, revMat, -w * 0.5 - 0.03, -0.08, revealD * 0.5, true, true);
      addBox(holder, 0.095, cheekH, revealD, revMat, w * 0.5 + 0.03, -0.08, revealD * 0.5, true, true);
      addBox(holder, w + 0.16, 0.095, revealD, revMat, 0, h * 0.5 + 0.02, revealD * 0.5, true, true);
      addBox(holder, w + 0.24, 0.14, 0.20, materials.lintelStone, 0, h * 0.5 + 0.08, revealD * 0.5 + 0.02, true, true);
      addBox(holder, w + 0.16, 0.08, 0.26, materials.lintelStone, 0, -h * 0.5 - 0.02, 0.11, true, true);
    };

    // North facade (s=0 East / viewer LEFT mNE .. s=1 West seam / viewer RIGHT mNW)
    const nPlacer = createFacadePlacer(mNW, mNE, -nx, -nz, getElevation);

    // 1. Left recessed brown sectional garage door (s=0.175)
    const gLeft = nPlacer.placeOnFacade(0.175, driveFloorY + 1.20, 0.02);
    addGarageDoor(gLeft, 2.20, 2.40, materials.c45GarageDoor);
    mNorthWall.decGroup.add(gLeft);

    // 2. Right recessed wider brown sectional garage door with inset pedestrian door (s=0.72)
    const gRight = nPlacer.placeOnFacade(0.72, driveFloorY + 1.275, 0.02);
    addGarageDoor(gRight, 2.65, 2.55, materials.c45GarageDoorInset);
    mNorthWall.decGroup.add(gRight);

    // 3–5. Middle story (South garden level): left, center-left staggered stairwell, right wider
    const midSpecs = [
      [0.175, terraceY + 1.54, 0.94, 1.22],
      [0.405, terraceY + 0.58, 0.82, 1.06],
      [0.715, terraceY + 1.54, 1.18, 1.28],
    ];
    for (const [s, wy, ww, wh] of midSpecs) {
      const mh = nPlacer.placeOnFacade(s, wy, 0.02);
      addRecessedWindow(mh, ww, wh, materials, { revealD: 0.18 });
      mNorthWall.decGroup.add(mh);
    }

    // 6–8. Upper story (2nd floor above garage): left, center-left staggered stairwell, right wider
    const topSpecs = [
      [0.175, terraceY + 4.24, 0.94, 1.18],
      [0.405, terraceY + 3.32, 0.82, 1.06],
      [0.715, terraceY + 4.24, 1.20, 1.24],
    ];
    for (const [s, wy, ww, wh] of topSpecs) {
      const th = nPlacer.placeOnFacade(s, wy, 0.02);
      addRecessedWindow(th, ww, wh, materials, { revealD: 0.18 });
      mNorthWall.decGroup.add(th);
    }

    // North driveway concrete apron (right garage -> Road 1C) + central drainage groove + gravel forecourt (left)
    group.add(
      buildTerrainCoonsPatch(
        [toWorld(6.2, -10.8), toWorld(9.8, -10.8)],
        [toWorld(6.2, -5.55), toWorld(9.8, -5.55)],
        [toWorld(6.2, -10.8), toWorld(6.2, -5.55)],
        [toWorld(9.8, -10.8), toWorld(9.8, -5.55)],
        8,
        8,
        0.042,
        getElevation,
        materials.c45NorthDriveway,
        3.5
      )
    );
    group.add(
      buildTerrainCoonsPatch(
        [toWorld(7.13, -10.8), toWorld(7.27, -10.8)],
        [toWorld(7.13, -5.55), toWorld(7.27, -5.55)],
        [toWorld(7.13, -10.8), toWorld(7.13, -5.55)],
        [toWorld(7.27, -10.8), toWorld(7.27, -5.55)],
        2,
        6,
        0.048,
        getElevation,
        materials.iron,
        1.0
      )
    );
    group.add(
      buildTerrainCoonsPatch(
        [toWorld(9.8, -10.6), toWorld(16.4, -10.6)],
        [toWorld(9.8, -5.55), toWorld(16.4, -5.55)],
        [toWorld(9.8, -10.6), toWorld(9.8, -5.55)],
        [toWorld(16.4, -10.6), toWorld(16.4, -5.55)],
        8,
        8,
        0.036,
        getElevation,
        materials.c45NorthGravel,
        4.2
      )
    );
  }

  // =========================================================================
  // 3. STEPPED-L PATIO APRON, GREEN LAWN, STEPPING-STONE PATH & EAST FENCE
  // =========================================================================
  // Stepped-L limestone flagstone patio apron (0.16 m slab atop solid stone retaining base down to -5.50 m)
  {
    const baseBotY = -5.50;
    const baseTopY = terraceY - 0.16;
    const baseH = baseTopY - baseBotY;
    const baseMidY = (baseTopY + baseBotY) * 0.5;

    const [lpx, lpz] = toWorld(2.45, 1.375);
    const leftBase = new THREE.Mesh(new THREE.BoxGeometry(5.20, baseH, 2.75), stoneMat);
    leftBase.position.set(lpx, baseMidY, lpz);
    leftBase.rotation.y = frontRotY;
    leftBase.castShadow = true;
    leftBase.receiveShadow = true;
    group.add(leftBase);

    const leftPatio = new THREE.Mesh(new THREE.BoxGeometry(5.20, 0.16, 2.75), materials.c45PatioFlagstone);
    leftPatio.position.set(lpx, terraceY - 0.08, lpz);
    leftPatio.rotation.y = frontRotY;
    leftPatio.receiveShadow = true;
    group.add(leftPatio);

    const [rpx, rpz] = toWorld(10.55, 0.825);
    const rightBase = new THREE.Mesh(new THREE.BoxGeometry(11.00, baseH, 1.65), stoneMat);
    rightBase.position.set(rpx, baseMidY, rpz);
    rightBase.rotation.y = frontRotY;
    rightBase.castShadow = true;
    rightBase.receiveShadow = true;
    group.add(rightBase);

    const rightPatio = new THREE.Mesh(new THREE.BoxGeometry(11.00, 0.16, 1.65), materials.c45PatioFlagstone);
    rightPatio.position.set(rpx, terraceY - 0.08, rpz);
    rightPatio.rotation.y = frontRotY;
    rightPatio.receiveShadow = true;
    group.add(rightPatio);
  }

  // Clamped South lawn elevation so the garden stays flat above the excavated North DEM transition
  const southLawnElev = (x, z) => Math.max(getElevation(x, z) + 0.035, -0.70);

  // Lush green front lawn hugging northEastWall2 & NORTH-GATE-C45 (2.5 cm below patio top)
  {
    const topPts = [[24.9, -146.5], toWorld(-0.4, 0.2), toWorld(16.0, 0.2)];
    const botPts = [[26.7, -135.2], toWorld(16.0, 9.2)];
    const leftPts = [[24.9, -146.5], [25.7, -142.0], [26.7, -135.2]];
    const rightPts = [toWorld(16.0, 0.2), toWorld(16.0, 9.2)];
    group.add(
      buildTerrainCoonsPatch(topPts, botPts, leftPts, rightPts, 16, 12, 0.0, southLawnElev, materials.c45LawnGrass, 4.5)
    );
  }

  // Curved limestone stepping-stone walkway (camino de losas) from NORTH-GATE-C45 to front door
  {
    const a = [26.85, -135.5];
    const ctrl = [31.2, -139.2];
    const c = toWorld(10.62, 1.85);
    const steps = 17;
    const bzPt = (t) => {
      const mt = 1 - t;
      return [
        mt * mt * a[0] + 2 * mt * t * ctrl[0] + t * t * c[0],
        mt * mt * a[1] + 2 * mt * t * ctrl[1] + t * t * c[1],
      ];
    };
    const bzTan = (t) => {
      const mt = 1 - t;
      return [
        2 * mt * (ctrl[0] - a[0]) + 2 * t * (c[0] - ctrl[0]),
        2 * mt * (ctrl[1] - a[1]) + 2 * t * (c[1] - ctrl[1]),
      ];
    };
    let seed = 4517 >>> 0;
    const rng = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = 0; i < steps; i++) {
      const t = (i + 0.5) / steps;
      const [px, pz] = bzPt(t);
      const [tx, tz] = bzTan(t);
      const yaw = Math.atan2(tx, tz) + (rng() - 0.5) * 0.14;
      const sw = 0.68 + rng() * 0.12;
      const sd = 0.39 + rng() * 0.08;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.08, sd), materials.c45PatioFlagstone);
      slab.position.set(px, Math.max(getElevation(px, pz) + 0.025, -0.675), pz);
      slab.rotation.y = yaw;
      slab.receiveShadow = true;
      slab.castShadow = true;
      group.add(slab);
    }
  }

  // East garden retaining wall + stone coping + wrought-iron perimeter fence (u=16.0, v=0.0 -> 8.8)
  {
    const fStart = toWorld(16.0, 0.0);
    const fEnd = toWorld(16.0, 8.8);
    const fdx = fEnd[0] - fStart[0];
    const fdz = fEnd[1] - fStart[1];
    const fLen = Math.hypot(fdx, fdz);
    const fH = 1.05;

    // Retaining stone wall directly beneath the fence
    const [rwX, rwZ] = toWorld(16.0, 4.4);
    const retWall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 4.82, fLen), stoneMat);
    retWall.position.set(rwX, -3.09, rwZ); // top -0.68, bottom -5.50
    retWall.rotation.y = frontRotY;
    retWall.castShadow = true;
    retWall.receiveShadow = true;
    group.add(retWall);

    const coping = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.08, fLen + 0.04), materials.lintelStone);
    coping.position.set(rwX, -0.68, rwZ); // top -0.64
    coping.rotation.y = frontRotY;
    coping.castShadow = true;
    coping.receiveShadow = true;
    group.add(coping);

    const ptAt = (t) => {
      const x = fStart[0] + fdx * t;
      const z = fStart[1] + fdz * t;
      return [x, Math.max(getElevation(x, z), -0.66), z];
    };

    const nPosts = 5;
    for (let i = 0; i < nPosts; i++) {
      const [px, py, pz] = ptAt(i / (nPosts - 1));
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.055, fH + 0.25, 0.055), materials.iron);
      post.position.set(px, py + fH * 0.5 - 0.12, pz);
      post.castShadow = true;
      group.add(post);
    }
    const vStart = ptAt(0);
    const vEnd = ptAt(1);
    for (const hOff of [fH - 0.04, 0.14]) {
      const a = new THREE.Vector3(vStart[0], vStart[1] + hOff, vStart[2]);
      const bPt = new THREE.Vector3(vEnd[0], vEnd[1] + hOff, vEnd[2]);
      const dir = new THREE.Vector3().subVectors(bPt, a);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(dir.length(), 0.036, 0.036), materials.iron);
      rail.position.copy(a).add(bPt).multiplyScalar(0.5);
      rail.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.normalize());
      rail.castShadow = true;
      group.add(rail);
    }
    const nPickets = 44;
    for (let i = 1; i < nPickets; i++) {
      const [px, py, pz] = ptAt(i / nPickets);
      const pk = new THREE.Mesh(new THREE.BoxGeometry(0.02, fH - 0.12, 0.02), materials.iron);
      pk.position.set(px, py + 0.14 + (fH - 0.18) * 0.5, pz);
      group.add(pk);
    }

    const pnx = (-fdz / fLen) * 0.10;
    const pnz = (fdx / fLen) * 0.10;
    registerCollisionPoly(
      collisionPolys,
      b.id,
      {
        exterior: [
          [fStart[0] + pnx, fStart[1] + pnz],
          [fEnd[0] + pnx, fEnd[1] + pnz],
          [fEnd[0] - pnx, fEnd[1] - pnz],
          [fStart[0] - pnx, fStart[1] - pnz],
        ],
        holes: [],
      },
      { jumpable: true }
    );
  }

  // Walkable surfaces keeping player feet flush on the South terrace & clamped lawn above the DEM split
  walkSurfaces.push(
    makeWalkQuad(
      [toWorld(-0.15, 0.0), toWorld(16.05, 0.0), toWorld(16.05, 2.85), toWorld(-0.15, 2.85)],
      () => terraceY
    ),
    makeWalkQuad(
      [toWorld(-0.4, 0.2), toWorld(16.0, 0.2), toWorld(16.0, 6.5), toWorld(-0.4, 6.5)],
      southLawnElev
    )
  );

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: mainEaveY + ridgeHM + 1.8,
    lanternRefs,
    walkSurfaces,
    customStyleLabel:
      'Arquitectura real modelada en 3D (ampliada a 15,6 m con ala baja de 1 planta, cubierta de teja con 16 canecillos claros, chimenea pirenaica, puertas acristaladas, 4 apliques de luz, fachada Norte excavada de 3 plantas con 2 garajes y ventanas escalonadas, terraza de losas, césped y sendero curvo)',
    customFocus: {
      x: 28.7,
      z: -133.0,
      lookX: 35.5,
      lookZ: -143.4,
      pitch: 0.05,
    },
  };
}
