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
      fullUV
        ? [u1, 0, u1, 1, u2, 1, u1, 0, u2, 1, u2, 0]
        : [0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0],
      2
    )
  );
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a vertical wall fitted cleanly beneath a gable roof ridge at ridgeS.
 * Edges crossing ridgeS split into two sloped quads meeting right at the peak with 0.00 m gap.
 */
function buildRoofFittedWall(p1, p2, baseY, s1, s2, ridgeS, roofYFn, tileMeters = 3.2, fullUV = false) {
  const crossesRidge = (s1 - ridgeS) * (s2 - ridgeS) < -1e-6;
  if (!crossesRidge) {
    return buildSlopedWallSegment(p1, p2, baseY, roofYFn(s1), roofYFn(s2), tileMeters, fullUV, 1, 0);
  }
  const t = (ridgeS - s1) / (s2 - s1);
  const pm = [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
  const ym = roofYFn(ridgeS);
  const y1 = roofYFn(s1);
  const y2 = roofYFn(s2);

  const l1 = Math.hypot(pm[0] - p1[0], pm[1] - p1[1]);
  const l2 = Math.hypot(p2[0] - pm[0], p2[1] - pm[1]);
  const um = fullUV ? 1 - t : l1 / tileMeters;
  const uEnd = fullUV ? 0 : (l1 + l2) / tileMeters;
  const uStart = fullUV ? 1 : 0;
  const v1t = fullUV ? 1 : (y1 - baseY) / tileMeters;
  const vmt = fullUV ? 1 : (ym - baseY) / tileMeters;
  const v2t = fullUV ? 1 : (y2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  geom.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        p1[0], baseY, p1[1], p1[0], y1, p1[1], pm[0], ym, pm[1],
        p1[0], baseY, p1[1], pm[0], ym, pm[1], pm[0], baseY, pm[1],
        pm[0], baseY, pm[1], pm[0], ym, pm[1], p2[0], y2, p2[1],
        pm[0], baseY, pm[1], p2[0], y2, p2[1], p2[0], baseY, p2[1],
      ],
      3
    )
  );
  geom.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        uStart, 0, uStart, v1t, um, vmt,
        uStart, 0, um, vmt, um, 0,
        um, 0, um, vmt, uEnd, v2t,
        um, 0, uEnd, v2t, uEnd, 0,
      ],
      2
    )
  );
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a recessed Sobrarbe stone-framed wooden window with optional brown rolled shutter or iron grille bars.
 */
function addC10Window(holder, w, h, frameMat, sillMat, glassMat, options = {}) {
  const { shutterFrac = 0, shutterMat = null, barred = false, ironMat = null, lintelMat = null, whiteFrame = false } = options;
  const fMat = whiteFrame
    ? new THREE.MeshStandardMaterial({ color: 0xdedbd4, roughness: 0.72 })
    : frameMat;

  addBox(holder, w, h, 0.05, glassMat, 0, 0, 0.02);
  if (shutterFrac > 0 && shutterMat) {
    const shH = h * Math.min(1, shutterFrac);
    addBox(holder, w - 0.04, shH, 0.06, shutterMat, 0, h * 0.5 - shH * 0.5, 0.045);
  }
  // Frame surround
  addBox(holder, w + 0.08, 0.07, 0.09, fMat, 0, h * 0.5 - 0.02, 0.05);
  addBox(holder, w + 0.08, 0.07, 0.09, fMat, 0, -h * 0.5 + 0.02, 0.05);
  addBox(holder, 0.07, h, 0.09, fMat, -w * 0.5 + 0.02, 0, 0.05);
  addBox(holder, 0.07, h, 0.09, fMat, w * 0.5 - 0.02, 0, 0.05);
  if (w > 0.85) {
    addBox(holder, 0.05, h - 0.08, 0.07, fMat, 0, 0, 0.045);
  }
  // Optional heavy timber or stone lintel + stone sill
  if (lintelMat) {
    addBox(holder, w + 0.34, 0.16, 0.16, lintelMat, 0, h * 0.5 + 0.08, 0.07, true);
  }
  addBox(holder, w + 0.18, 0.08, 0.16, sillMat, 0, -h * 0.5 - 0.04, 0.07, true);

  if (barred && ironMat) {
    for (const bx of [-w * 0.25, 0, w * 0.25]) {
      addBox(holder, 0.024, h - 0.06, 0.024, ironMat, bx, 0, 0.1);
    }
    addBox(holder, w - 0.04, 0.024, 0.024, ironMat, 0, 0, 0.1);
  }
}

/**
 * Adds a projecting stone balcony slab with slim black wrought-iron balustrade and optional flowerpots.
 */
function addIronBalcony(holder, w, d, railH, stoneMat, ironMat, withPots = false) {
  addBox(holder, w, 0.16, d, stoneMat, 0, -0.08, d * 0.5, true, true);
  const rz = d - 0.04;
  // Top & bottom rails (front + sides)
  addBox(holder, w - 0.04, 0.036, 0.036, ironMat, 0, railH, rz);
  addBox(holder, w - 0.04, 0.032, 0.032, ironMat, 0, 0.1, rz);
  for (const sx of [-w * 0.5 + 0.04, w * 0.5 - 0.04]) {
    addBox(holder, 0.036, 0.036, d - 0.06, ironMat, sx, railH, d * 0.5);
    addBox(holder, 0.032, 0.032, d - 0.06, ironMat, sx, 0.1, d * 0.5);
    addBox(holder, 0.032, railH, 0.032, ironMat, sx, railH * 0.5, rz);
  }
  const nBars = Math.max(6, Math.round(w * 6.5));
  for (let i = 1; i < nBars; i++) {
    const bx = -w * 0.5 + (i / nBars) * w;
    addBox(holder, 0.02, railH - 0.08, 0.02, ironMat, bx, railH * 0.5 + 0.04, rz);
  }
  if (withPots) {
    const potMat = new THREE.MeshStandardMaterial({ color: 0x9b5438, roughness: 0.86 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b6e2f, roughness: 0.9 });
    const flowerMat = new THREE.MeshStandardMaterial({ color: 0xd14b5a, roughness: 0.82 });
    for (const px of [-w * 0.24, w * 0.22]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.085, 0.2, 8), potMat);
      pot.position.set(px, 0.1, rz - 0.18);
      holder.add(pot);
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 5), leafMat);
      bush.position.set(px, 0.27, rz - 0.18);
      holder.add(bush);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 5, 5), flowerMat);
      fl.position.set(px + 0.04, 0.35, rz - 0.14);
      holder.add(fl);
    }
  }
}

/**
 * Adds a rustic wrought-iron straight railing along a terrace rim.
 */
function addStraightRailing(parent, pA, pB, yBase, railH, ironMat) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.2) return;
  const grp = new THREE.Group();
  grp.position.set((pA[0] + pB[0]) * 0.5, yBase, (pA[1] + pB[1]) * 0.5);
  grp.rotation.y = Math.atan2(dx, dz);
  addBox(grp, 0.04, 0.04, len, ironMat, 0, railH, 0);
  addBox(grp, 0.035, 0.035, len, ironMat, 0, 0.12, 0);
  const n = Math.max(4, Math.round(len * 5.2));
  for (let i = 0; i <= n; i++) {
    const lz = -len * 0.5 + (i / n) * len;
    addBox(grp, 0.022, railH, 0.022, ironMat, 0, railH * 0.5, lz);
  }
  parent.add(grp);
}

/**
 * Adds crossed bright-green spiky grass/iris cards along a raised terrace rim.
 */
function addGrassClusterRow(parent, pA, pB, yBase, count, cardH, cardW, mat) {
  const geo = new THREE.PlaneGeometry(cardW, cardH);
  const yaw = Math.atan2(pB[0] - pA[0], pB[1] - pA[1]);
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const x = pA[0] + (pB[0] - pA[0]) * t;
    const z = pA[1] + (pB[1] - pA[1]) * t;
    for (const angOff of [0, 0.58, -0.58]) {
      const m = new THREE.Mesh(geo, mat);
      m.position.set(x + Math.sin(i * 2.1 + angOff) * 0.08, yBase + cardH * 0.45, z + Math.cos(i * 1.7 + angOff) * 0.08);
      m.rotation.y = yaw + Math.PI * 0.5 + angOff;
      m.rotation.x = Math.sin(i * 1.9 + angOff) * 0.12;
      parent.add(m);
    }
  }
}

/**
 * Casa C-10 (C/ Única, nº 6, ref. 0267903YN4060N, año 1894):
 * 4 volúmenes fieles a las fotos reales:
 * - Volumen A: casona alta Este unificada (part5 + part6) con caliza dorada al Este/Sur,
 *   hastial Norte encalado, portal en arco, balcones apilados de forja, terraza elevada
 *   con bordillo de hierba verde viva, galería remetida Sur con 5 canecillos y chimenea.
 * - Volumen B: bloque terraza Norte (part2) de 1 planta con barandilla de forja y banco corrido.
 * - Volumen C: ala central Oeste de 2 plantas (part3 + part4) con cubierta unificada de teja,
 *   portón con dintel de piedra, persiana, farol de forja, tubo inoxidable y murete escalonado Sur.
 * - Volumen D: anejo garaje Oeste (part1) con tejado oscuro a un agua, canalón y puerta metálica gris.
 * Sin bolsas de basura, escombros, ropa tendida ni cables aéreos.
 */
export function buildHouseC10(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];

  const getPart = (suffix) => b.parts.find((p) => p.id.endsWith(suffix));
  const part1 = getPart('_part1');
  const part2 = getPart('_part2');
  const part3 = getPart('_part3');
  const part4 = getPart('_part4');

  // Shared materials
  const warmStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c10WarmLimestone.map,
    bumpMap: materials.c10WarmLimestone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.91,
    metalness: 0.02,
  });
  const limewashStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c10LimewashStone.map,
    bumpMap: materials.c10LimewashStone.bumpMap,
    bumpScale: 0.13,
    roughness: 0.92,
    metalness: 0.01,
  });
  const weatheredStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c10WeatheredStone.map,
    bumpMap: materials.c10WeatheredStone.bumpMap,
    bumpScale: 0.15,
    roughness: 0.93,
    metalness: 0.02,
  });
  const annexStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c10AnnexStone.map,
    bumpMap: materials.c10AnnexStone.bumpMap,
    bumpScale: 0.16,
    roughness: 0.94,
    metalness: 0.02,
  });
  const clayRoofMat = createRoofMaterial(materials.c10ClayRoof, 1.0, 1.0);
  clayRoofMat.side = THREE.DoubleSide;
  const darkAnnexRoofMat = createRoofMaterial(materials.c10DarkAnnexRoof, 1.0, 1.0);
  darkAnnexRoofMat.side = THREE.DoubleSide;
  const sillStoneMat = materials.lintelStone;
  const timberMat = materials.darkTimber;

  const baseY = 10.0;

  const registerWall = (partId, i, p1, p2, wGeo, pGeo, mat, isMain, customLabel = null) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / Math.max(edgeLen, 1e-4);
    const nz = -(p2[0] - p1[0]) / Math.max(edgeLen, 1e-4);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const wallKey = `${partId}_e${i}`;

    const mesh = new THREE.Mesh(wGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoOverlay = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: customLabel || getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: 10.0,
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

  // =========================================================================
  // VOLUME A: UNIFIED TALL EAST HOUSE (part5 + part6)
  // =========================================================================
  const NE = [-12.48, 22.82];
  const SE = [-16.07, 36.13];
  const SW = [-21.37, 34.42];
  const NW = [-17.42, 20.92];
  const eastRing = [NE, SE, SW, NW];
  registerCollisionPoly(collisionPolys, b.id, { exterior: eastRing, holes: [] });

  const udx = SE[0] - NE[0];
  const udz = SE[1] - NE[1];
  const uLenA = Math.hypot(udx, udz);
  const ux = udx / uLenA; // NE -> SE (~ -0.2604, +0.9655)
  const uz = udz / uLenA;
  const ex = uz;          // outward East (~ +0.9655, +0.2604)
  const ez = -ux;

  const toWorldA = (u, e) => [NE[0] + u * ux + e * ex, NE[1] + u * uz + e * ez];
  const eValA = (x, z) => (x - NE[0]) * ex + (z - NE[1]) * ez;

  const mainEaveY = 23.35;
  const mainRidgeH = 2.05;
  const eMidA = -2.72;
  const halfWA = 2.86;
  const mainRoofY = (e) => mainEaveY + mainRidgeH * (1 - Math.abs(e - eMidA) / halfWA);

  const aWalls = [];
  for (let i = 0; i < 4; i++) {
    const p1 = eastRing[i];
    const p2 = eastRing[(i + 1) % 4];
    const mat = i === 3 ? limewashStoneMat : warmStoneMat;
    const wGeo = buildRoofFittedWall(p1, p2, baseY, eValA(p1[0], p1[1]), eValA(p2[0], p2[1]), eMidA, mainRoofY, 3.3, false);
    const pGeo = buildRoofFittedWall(p1, p2, 13.4, eValA(p1[0], p1[1]), eValA(p2[0], p2[1]), eMidA, mainRoofY, 3.3, true);
    const isMain = i === 0;
    const label = isMain ? `Fachada principal (Este) · ${uLenA.toFixed(1).replace('.', ',')} m` : null;
    aWalls.push(registerWall(`${b.id}_east`, i, p1, p2, wGeo, pGeo, mat, isMain, label));
  }

  // Unified terracotta barrel-tile gable roof over part5 + part6
  const ru0 = -0.95;
  const ru1 = 14.25;
  const reL = -5.98;
  const reR = 0.48;
  const ptA3 = (u, e, dy = 0) => {
    const [wx, wz] = toWorldA(u, e);
    return [wx, mainRoofY(e) + dy, wz];
  };
  const rN = ptA3(ru0, eMidA, 0.05);
  const rS = ptA3(ru1, eMidA, 0.05);
  const eRN = ptA3(ru0, reR, 0.05);
  const eRS = ptA3(ru1, reR, 0.05);
  const eLN = ptA3(ru0, reL, 0.05);
  const eLS = ptA3(ru1, reL, 0.05);
  const rAGeo = new THREE.BufferGeometry();
  rAGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [...rN, ...eRN, ...eRS, ...rN, ...eRS, ...rS, ...rS, ...eLS, ...eLN, ...rS, ...eLN, ...rN],
      3
    )
  );
  const rAU = (ru1 - ru0) / 2.6;
  const rAV = 3.6 / 2.2;
  rAGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [0, 0, 0, rAV, rAU, rAV, 0, 0, rAU, rAV, rAU, 0, 0, 0, 0, rAV, rAU, rAV, 0, 0, rAU, rAV, rAU, 0],
      2
    )
  );
  rAGeo.computeVertexNormals();
  const rAMesh = new THREE.Mesh(rAGeo, clayRoofMat);
  rAMesh.castShadow = true;
  rAMesh.receiveShadow = true;
  group.add(rAMesh);

  // Ridge cap + East gutter + NE downspout
  const [rACx, rACz] = toWorldA((ru0 + ru1) * 0.5, eMidA);
  const ridgeA = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, ru1 - ru0 + 0.1, 8), timberMat);
  ridgeA.rotation.z = Math.PI / 2;
  ridgeA.rotation.y = Math.atan2(-uz, ux);
  ridgeA.position.set(rACx, mainRoofY(eMidA) + 0.09, rACz);
  group.add(ridgeA);

  const [gCx, gCz] = toWorldA((ru0 + ru1) * 0.5, reR + 0.03);
  const gutA = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, ru1 - ru0, 8), materials.iron);
  gutA.rotation.z = Math.PI / 2;
  gutA.rotation.y = Math.atan2(-uz, ux);
  gutA.position.set(gCx, mainRoofY(reR) - 0.08, gCz);
  group.add(gutA);

  const [dsAx, dsAz] = toWorldA(0.06, 0.09);
  const dsAG = getElevation(dsAx, dsAz);
  const dsAH = mainRoofY(reR) - 0.1 - dsAG;
  const dsAPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, dsAH, 8), materials.iron);
  dsAPipe.position.set(dsAx, dsAG + dsAH * 0.5, dsAz);
  group.add(dsAPipe);

  // Sobrarbe cylindrical stone chimney on South end of East tall roof
  const [chX, chZ] = toWorldA(12.1, eMidA);
  const chGrp = new THREE.Group();
  chGrp.position.set(chX, 24.8, chZ);
  const chShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 2.0, 10), warmStoneMat);
  chShaft.position.y = 0.85;
  chShaft.castShadow = true;
  chGrp.add(chShaft);
  const chCap = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.6, 10), clayRoofMat);
  chCap.position.y = 2.05;
  chCap.castShadow = true;
  chGrp.add(chCap);
  const chFin = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 7), sillStoneMat);
  chFin.position.y = 2.38;
  chGrp.add(chFin);
  group.add(chGrp);

  // --- East Main Facade Details (NE -> SE; s=0 South left, s=1 North right) ---
  const ePlacer = createFacadePlacer(NE, SE, ex, ez, getElevation);
  const eastDec = aWalls[0].decGroup;

  // Bay 4 (s=0.14): raised-terrace double glazed doorway + top white-framed window
  const b4Door = ePlacer.placeOnFacade(0.14, 18.62, 0.02);
  addBox(b4Door, 1.56, 2.15, 0.08, materials.c10BarnDoor, 0, 0, 0.03, true);
  addBox(b4Door, 1.24, 1.72, 0.05, materials.darkGlass, 0, 0.08, 0.05);
  addBox(b4Door, 0.07, 1.78, 0.08, timberMat, 0, 0.06, 0.055);
  addBox(b4Door, 1.96, 0.22, 0.18, sillStoneMat, 0, 1.18, 0.08, true);
  eastDec.add(b4Door);

  const b4Top = ePlacer.placeOnFacade(0.14, 21.35, 0.02);
  addC10Window(b4Top, 1.06, 1.48, timberMat, sillStoneMat, materials.darkGlass, {
    shutterFrac: 0.25,
    shutterMat: materials.c10RolledShutter,
    whiteFrame: true,
  });
  eastDec.add(b4Top);

  // Bay 3 (s=0.36): top tall shuttered window
  const b3Top = ePlacer.placeOnFacade(0.36, 21.35, 0.02);
  addC10Window(b3Top, 0.96, 1.48, timberMat, sillStoneMat, materials.darkGlass, {
    shutterFrac: 0.35,
    shutterMat: materials.c10RolledShutter,
    lintelMat: timberMat,
  });
  eastDec.add(b3Top);

  // Bay 2 (s=0.62): segmental-arched main entrance portal + stacked wrought-iron balconies
  const b2Door = ePlacer.placeOnFacade(0.62, 13.7, 0.02);
  addBox(b2Door, 1.38, 2.18, 0.07, materials.c10MainDoor, 0, 1.09, 0.03, true);
  const archSh = new THREE.Shape();
  archSh.moveTo(-0.88, 0);
  archSh.lineTo(-0.88, 1.85);
  archSh.quadraticCurveTo(0, 2.45, 0.88, 1.85);
  archSh.lineTo(0.88, 0);
  archSh.lineTo(0.68, 0);
  archSh.lineTo(0.68, 1.8);
  archSh.quadraticCurveTo(0, 2.24, -0.68, 1.8);
  archSh.lineTo(-0.68, 0);
  archSh.closePath();
  const archMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(archSh, { depth: 0.16, bevelEnabled: false, curveSegments: 14 }),
    sillStoneMat
  );
  archMesh.position.z = -0.02;
  archMesh.castShadow = true;
  b2Door.add(archMesh);
  eastDec.add(b2Door);

  // Small pale meter niche + faded wooden plaque next to main door
  const meterH = ePlacer.placeOnFacade(0.695, 15.65, 0.04);
  addBox(meterH, 0.38, 0.44, 0.12, new THREE.MeshStandardMaterial({ color: 0xd4cfc5, roughness: 0.78 }), 0, 0, 0);
  eastDec.add(meterH);
  const plaqueH = ePlacer.placeOnFacade(0.71, 16.55, 0.04);
  addBox(plaqueH, 0.62, 0.42, 0.05, new THREE.MeshStandardMaterial({ color: 0x9b7e5c, roughness: 0.85 }), 0, 0, 0);
  eastDec.add(plaqueH);

  // 1st-floor & 2nd-floor stacked French balconies with wrought-iron railings
  for (const [by, withPots] of [[18.35, true], [21.35, false]]) {
    const fH = ePlacer.placeOnFacade(0.62, by, 0.02);
    addC10Window(fH, 1.08, 1.98, timberMat, sillStoneMat, materials.darkGlass, { lintelMat: timberMat });
    const balGrp = new THREE.Group();
    balGrp.position.y = -1.0;
    addIronBalcony(balGrp, 1.56, 0.62, 0.94, sillStoneMat, materials.iron, withPots);
    fH.add(balGrp);
    eastDec.add(fH);
  }

  // Bay 1 (s=0.87): barred cellar window, 1st-floor wide window, 2nd-floor tall window
  const b1Low = ePlacer.placeOnFacade(0.87, 14.95, 0.02);
  addC10Window(b1Low, 0.84, 0.96, timberMat, sillStoneMat, materials.darkGlass, { barred: true, ironMat: materials.iron });
  eastDec.add(b1Low);
  const b1Mid = ePlacer.placeOnFacade(0.87, 18.25, 0.02);
  addC10Window(b1Mid, 1.18, 1.38, timberMat, sillStoneMat, materials.darkGlass, { shutterFrac: 0.35, shutterMat: materials.c10RolledShutter, lintelMat: timberMat });
  eastDec.add(b1Mid);
  const b1Top = ePlacer.placeOnFacade(0.87, 21.35, 0.02);
  addC10Window(b1Top, 0.92, 1.42, timberMat, sillStoneMat, materials.darkGlass, { shutterFrac: 0.4, shutterMat: materials.c10RolledShutter, lintelMat: timberMat });
  eastDec.add(b1Top);

  // --- Raised Stone Terrace & Bright-Green Ornamental Grass Planter (u=7.4..13.75, e=0..1.85) ---
  const tPoly = [toWorldA(7.4, 0), toWorldA(13.75, 0), toWorldA(13.75, 1.85), toWorldA(7.4, 1.85)];
  registerCollisionPoly(collisionPolys, b.id, { exterior: tPoly, holes: [] });
  const [terCx, terCz] = toWorldA((7.4 + 13.75) * 0.5, 0.925);
  const terGrp = new THREE.Group();
  terGrp.position.set(terCx, 0, terCz);
  terGrp.rotation.y = Math.atan2(ex, ez);
  addBox(terGrp, 6.35, 3.95, 1.85, warmStoneMat, 0, 15.475, 0, true, true);
  addBox(terGrp, 6.46, 0.14, 1.96, sillStoneMat, 0, 17.48, 0, true, true);
  // Concrete planter curb + vertical wooden picket fence along outer South patio rim (x = -3.12)
  addBox(terGrp, 1.9, 0.52, 1.75, sillStoneMat, -2.18, 17.75, 0, true);
  const picketMat = new THREE.MeshStandardMaterial({ color: 0x9b7042, roughness: 0.85 });
  for (let i = 0; i < 8; i++) {
    addBox(terGrp, 0.06, 0.85, 0.09, picketMat, -3.12, 17.95, -0.8 + i * 0.23);
  }
  addBox(terGrp, 0.07, 0.06, 1.84, picketMat, -3.12, 18.18, 0);
  // Two simple white outdoor patio chairs
  const chairMat = new THREE.MeshStandardMaterial({ color: 0xe6e4de, roughness: 0.65 });
  for (const cx of [-2.4, -1.55]) {
    addBox(terGrp, 0.48, 0.06, 0.48, chairMat, cx, 17.98, 0.15);
    addBox(terGrp, 0.48, 0.46, 0.06, chairMat, cx, 18.21, -0.06);
  }
  group.add(terGrp);

  // Stepped low stone bench at North end of terrace + rustic wooden barrel & terracotta pot
  const [bnCx, bnCz] = toWorldA(7.15, 0.925);
  const bnGrp = new THREE.Group();
  bnGrp.position.set(bnCx, 0, bnCz);
  bnGrp.rotation.y = Math.atan2(ex, ez);
  addBox(bnGrp, 0.52, 1.85, 1.85, warmStoneMat, 0, 14.1, 0, true, true);
  addBox(bnGrp, 0.58, 0.1, 1.92, sillStoneMat, 0, 15.05, 0, true, true);
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.21, 0.54, 10), materials.c10BarnDoor);
  barrel.position.set(0, 15.37, 0.42);
  bnGrp.add(barrel);
  const tPot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.13, 0.36, 9), new THREE.MeshStandardMaterial({ color: 0x9b5438, roughness: 0.86 }));
  tPot.position.set(0, 15.28, -0.45);
  bnGrp.add(tPot);
  group.add(bnGrp);

  // Bright-green spiky ornamental grass crown along top East & North terrace rims
  addGrassClusterRow(group, toWorldA(7.5, 1.66), toWorldA(12.6, 1.66), 17.52, 11, 0.72, 0.62, materials.c10TerraceGrass);
  addGrassClusterRow(group, toWorldA(7.52, 0.24), toWorldA(7.52, 1.72), 17.52, 4, 0.68, 0.58, materials.c10TerraceGrass);

  // --- North Gable Details (NW -> NE, patchy limewashed stone, NO overhead cables!) ---
  const nLenA = Math.hypot(NE[0] - NW[0], NE[1] - NW[1]);
  const nPlacerA = createFacadePlacer(NW, NE, (NE[1] - NW[1]) / nLenA, -(NE[0] - NW[0]) / nLenA, getElevation);
  const northDecA = aWalls[3].decGroup;
  for (const [wy, ww, wh, opts] of [
    [15.1, 0.62, 0.96, { barred: true, ironMat: materials.iron }],
    [18.05, 0.76, 0.92, { lintelMat: sillStoneMat }],
    [21.05, 0.76, 0.98, { shutterFrac: 0.8, shutterMat: materials.c10RolledShutter }],
    [23.65, 0.6, 0.78, {}],
  ]) {
    const whH = nPlacerA.placeOnFacade(0.5, wy, 0.02);
    addC10Window(whH, ww, wh, timberMat, sillStoneMat, materials.darkGlass, opts);
    northDecA.add(whH);
  }

  // --- South Gable Details (SE -> SW; s=0 SW left, s=1 SE right) ---
  const sLenA = Math.hypot(SW[0] - SE[0], SW[1] - SE[1]);
  const sPlacerA = createFacadePlacer(SE, SW, (SW[1] - SE[1]) / sLenA, -(SW[0] - SE[0]) / sLenA, getElevation);
  const southDecA = aWalls[1].decGroup;

  // Narrow attic wooden window
  const sAtt = sPlacerA.placeOnFacade(0.48, 23.55, 0.02);
  addC10Window(sAtt, 0.62, 0.95, timberMat, sillStoneMat, materials.darkGlass, { lintelMat: timberMat });
  southDecA.add(sAtt);

  // 2nd-floor LEFT RECESSED LOGGIA BALCONY (+0.50 m lower projection + ~30 cm upper wooden overhang)
  const logH = sPlacerA.placeOnFacade(0.27, 20.65, 0.02);
  addBox(logH, 2.45, 2.15, 0.08, materials.c10LoggiaPlaster, 0, 0, 0.01);
  // Projecting stone side cheeks + extended 0.94 m stone floor slab + 2 stone/timber support corbels
  addBox(logH, 0.2, 2.25, 0.32, warmStoneMat, -1.28, 0, 0.14, true);
  addBox(logH, 0.2, 2.25, 0.32, warmStoneMat, 1.28, 0, 0.14, true);
  addBox(logH, 2.76, 0.2, 0.94, sillStoneMat, 0, -1.08, 0.47, true, true);
  addBox(logH, 0.22, 0.28, 0.72, sillStoneMat, -0.98, -1.28, 0.34, true, true);
  addBox(logH, 0.22, 0.28, 0.72, sillStoneMat, 0.98, -1.28, 0.34, true, true);
  // Heavy dark timber lintel beam
  addBox(logH, 2.74, 0.2, 0.34, timberMat, 0, 1.12, 0.14, true);
  // 7 exposed wooden rafter corbels (canecillos) supporting the upper wooden overhang
  for (let c = 0; c < 7; c++) {
    const cx = -1.2 + c * 0.4;
    addBox(logH, 0.11, 0.13, 0.44, timberMat, cx, 1.24, 0.22, true);
  }
  // Sloping ~30 cm upper wooden canopy overhang (alerón de madera) with clay-tile top lip
  const overhangWood = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.09, 0.42), timberMat);
  overhangWood.position.set(0, 1.32, 0.23);
  overhangWood.rotation.x = 0.3;
  overhangWood.castShadow = true;
  overhangWood.receiveShadow = true;
  logH.add(overhangWood);
  const overhangTile = new THREE.Mesh(new THREE.BoxGeometry(2.92, 0.05, 0.44), clayRoofMat);
  overhangTile.position.set(0, 1.37, 0.24);
  overhangTile.rotation.x = 0.3;
  overhangTile.castShadow = true;
  overhangTile.receiveShadow = true;
  logH.add(overhangTile);
  // Brown wooden balcony door inside right half of loggia alcove
  addBox(logH, 0.86, 1.9, 0.06, materials.c10BarnDoor, 0.56, -0.08, 0.06);
  // 3-sided wrought-iron balcony railing projecting out to z = 0.90 (no duplicate slab)
  const rBotY = -0.98;
  const rH = 0.95;
  const rZ = 0.9;
  const rHalfW = 1.31;
  addBox(logH, rHalfW * 2, 0.036, 0.036, materials.iron, 0, rBotY + rH, rZ);
  addBox(logH, rHalfW * 2, 0.032, 0.032, materials.iron, 0, rBotY + 0.1, rZ);
  for (const sx of [-rHalfW, rHalfW]) {
    addBox(logH, 0.036, 0.036, 0.66, materials.iron, sx, rBotY + rH, 0.57);
    addBox(logH, 0.032, 0.032, 0.66, materials.iron, sx, rBotY + 0.1, 0.57);
    addBox(logH, 0.032, rH, 0.032, materials.iron, sx, rBotY + rH * 0.5, rZ);
    for (const sz of [0.42, 0.58, 0.74]) {
      addBox(logH, 0.02, rH - 0.08, 0.02, materials.iron, sx, rBotY + rH * 0.5 + 0.04, sz);
    }
  }
  for (let i = 1; i < 16; i++) {
    const bx = -rHalfW + (i / 16) * (rHalfW * 2);
    addBox(logH, 0.02, rH - 0.08, 0.02, materials.iron, bx, rBotY + rH * 0.5 + 0.04, rZ);
  }
  southDecA.add(logH);

  // 1st-floor row of 3 small recessed wooden windows
  for (const [s, ww, wh, opts] of [
    [0.24, 0.84, 1.05, { lintelMat: timberMat }],
    [0.49, 0.54, 0.92, {}],
    [0.77, 0.58, 1.05, { lintelMat: timberMat }],
  ]) {
    const wH = sPlacerA.placeOnFacade(s, 18.05, 0.02);
    addC10Window(wH, ww, wh, timberMat, sillStoneMat, materials.darkGlass, opts);
    southDecA.add(wH);
  }

  // =========================================================================
  // VOLUME B: MIDDLE-NORTH 1-STORY STONE TERRACE BLOCK (part2)
  // =========================================================================
  if (part2) {
    const ext2 = part2.exterior;
    const terTopY = 17.55;
    registerCollisionPoly(collisionPolys, b.id, part2);
    for (let i = 0; i < ext2.length; i++) {
      const p1 = ext2[i];
      const p2 = ext2[(i + 1) % ext2.length];
      const wGeo = buildSlopedWallSegment(p1, p2, baseY, terTopY, terTopY, 3.2, false);
      const pGeo = buildSlopedWallSegment(p1, p2, 13.5, terTopY, terTopY, 3.2, true);
      registerWall(part2.id, i, p1, p2, wGeo, pGeo, weatheredStoneMat, false);
    }
    const sh2 = new THREE.Shape();
    ext2.forEach(([x, z], idx) => (idx === 0 ? sh2.moveTo(x, -z) : sh2.lineTo(x, -z)));
    sh2.closePath();
    const cap2Geo = new THREE.ShapeGeometry(sh2);
    cap2Geo.rotateX(-Math.PI / 2);
    const cap2 = new THREE.Mesh(cap2Geo, sillStoneMat);
    cap2.position.y = terTopY + 0.02;
    cap2.receiveShadow = true;
    group.add(cap2);

    // North street wrought-iron railing + potted plants along e6: (-21.20, 20.48) -> (-17.42, 20.92)
    const p2A = [-21.1, 20.56];
    const p2B = [-17.52, 20.98];
    addStraightRailing(group, p2A, p2B, terTopY + 0.04, 0.98, materials.iron);
    const pMat2 = new THREE.MeshStandardMaterial({ color: 0x3b6e2f, roughness: 0.9 });
    for (const f of [0.22, 0.5, 0.78]) {
      const px = p2A[0] + (p2B[0] - p2A[0]) * f;
      const pz = p2A[1] + (p2B[1] - p2A[1]) * f + 0.25;
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.18, 6, 5), pMat2);
      bush.position.set(px, terTopY + 0.22, pz);
      group.add(bush);
    }
    // Cut-stone street bench (banco corrido) hugging base of part2 North wall
    const b2dx = p2B[0] - p2A[0];
    const b2dz = p2B[1] - p2A[1];
    const b2Len = Math.hypot(b2dx, b2dz);
    const b2G = getElevation((p2A[0] + p2B[0]) * 0.5, (p2A[1] + p2B[1]) * 0.5);
    const bench2 = new THREE.Mesh(new THREE.BoxGeometry(b2Len + 0.1, 1.08, 0.46), sillStoneMat);
    bench2.position.set((p2A[0] + p2B[0]) * 0.5, b2G - 0.08, (p2A[1] + p2B[1]) * 0.5 - 0.28);
    bench2.rotation.y = Math.atan2(-b2dz, b2dx);
    bench2.castShadow = true;
    bench2.receiveShadow = true;
    group.add(bench2);
  }

  // =========================================================================
  // VOLUME C: CENTRAL-WEST 2-STORY WING (part3 + part4)
  // =========================================================================
  // Rotated coordinate aligned to part4's diagonal South wall e0..e2: (-31.67,33.94)->(-23.66,36.30)
  const snx = -0.2826;
  const snz = 0.9593;
  const sCoord = (x, z) => (x + 27.0) * snx + (z - 27.6) * snz;
  const wingRidgeY = 22.15;
  const wingRoofY = (s) =>
    s <= 0
      ? wingRidgeY - (Math.abs(s) / 7.5) * (wingRidgeY - 19.75)
      : wingRidgeY - (s / 7.4) * (wingRidgeY - 18.85);

  const p3NorthWalls = [];
  for (const [part, mat] of [[part3, weatheredStoneMat], [part4, warmStoneMat]]) {
    if (!part) continue;
    registerCollisionPoly(collisionPolys, b.id, part);
    const ext = part.exterior;
    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const wGeo = buildRoofFittedWall(p1, p2, baseY, sCoord(p1[0], p1[1]), sCoord(p2[0], p2[1]), 0, wingRoofY, 3.2, false);
      const pGeo = buildRoofFittedWall(p1, p2, 13.5, sCoord(p1[0], p1[1]), sCoord(p2[0], p2[1]), 0, wingRoofY, 3.2, true);
      const info = registerWall(part.id, i, p1, p2, wGeo, pGeo, mat, false);
      if (part === part3 && i === 9) p3NorthWalls.push(info);
    }
  }

  // Exact 3-strip planar terracotta gable roof: North slope (part3), South main slope (part4 e0..e2),
  // and recessed East barn-door bay slope (over e13) stopping cleanly at Volume A SW corner.
  const ptWing = (x, z, dy = 0.05) => [x, wingRoofY(sCoord(x, z)) + dy, z];
  const rW = ptWing(-31.8, 26.19);
  const rM = ptWing(-21.95, 29.09);
  const rE = ptWing(-19.98, 29.67);
  const nW = ptWing(-29.75, 19.25);
  const nE = ptWing(-20.85, 20.1);
  const sW = ptWing(-32.05, 34.3);
  const sM = ptWing(-23.45, 36.84);
  const sB0 = ptWing(-23.2, 34.15);
  const sB1 = ptWing(-21.32, 34.72);

  const rCGeo = new THREE.BufferGeometry();
  rCGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        // North slope (part3)
        ...rW, ...nE, ...nW,
        ...rW, ...rE, ...nE,
        // South main slope (part4 e0..e2)
        ...rW, ...sW, ...sM,
        ...rW, ...sM, ...rM,
        // South East recessed barn-door bay slope (over e13)
        ...rM, ...sB0, ...sB1,
        ...rM, ...sB1, ...rE,
      ],
      3
    )
  );
  const uN = 12.2 / 2.6;
  const vN = 8.1 / 2.2;
  const uS = 10.2 / 2.6;
  const vS = 8.2 / 2.2;
  const uB = 2.05 / 2.6;
  const vB = 5.5 / 2.2;
  rCGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        0, 0, uN, vN, 0, vN,
        0, 0, uN, 0, uN, vN,
        0, 0, 0, vS, uS, vS,
        0, 0, uS, vS, uS, 0,
        0, 0, 0, vB, uB, vB,
        0, 0, uB, vB, uB, 0,
      ],
      2
    )
  );
  rCGeo.computeVertexNormals();
  const rCMesh = new THREE.Mesh(rCGeo, clayRoofMat);
  rCMesh.castShadow = true;
  rCMesh.receiveShadow = true;
  group.add(rCMesh);

  const ridgeLenC = Math.hypot(rE[0] - rW[0], rE[2] - rW[2]);
  const ridgeC = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, ridgeLenC + 0.12, 8), timberMat);
  ridgeC.rotation.z = Math.PI / 2;
  ridgeC.rotation.y = Math.atan2(-(rE[2] - rW[2]), rE[0] - rW[0]);
  ridgeC.position.set((rW[0] + rE[0]) * 0.5, wingRidgeY + 0.09, (rW[2] + rE[2]) * 0.5);
  group.add(ridgeC);

  // Gleaming stainless-steel stove flue pipe on part4 South roof slope
  const flueGrp = new THREE.Group();
  flueGrp.position.set(-28.4, wingRoofY(sCoord(-28.4, 32.0)) - 0.1, 32.0);
  const fluePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 2.35, 12), materials.c10StainlessFlue);
  fluePipe.position.y = 1.15;
  fluePipe.castShadow = true;
  flueGrp.add(fluePipe);
  const flueCap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 12), materials.c10StainlessFlue);
  flueCap.position.y = 2.4;
  flueGrp.add(flueCap);
  group.add(flueGrp);

  // --- part3 North Facade Details (e9: (-27.79, 19.70) -> (-21.20, 20.48)) ---
  if (part3 && p3NorthWalls.length > 0) {
    const p1 = part3.exterior[9];
    const p2 = part3.exterior[0];
    const nLen3 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nPlacer3 = createFacadePlacer(p1, p2, (p2[1] - p1[1]) / nLen3, -(p2[0] - p1[0]) / nLen3, getElevation);
    const nDec3 = p3NorthWalls[0].decGroup;

    // Ground floor wide barn/garage doorway (s=0.72) with heavy stone lintel
    const dG3 = nPlacer3.groundAtS(0.72);
    const dH3 = nPlacer3.placeOnFacade(0.72, dG3, 0.02);
    addBox(dH3, 2.25, 2.35, 0.08, materials.belfryDark, 0, 1.175, 0.02);
    addBox(dH3, 1.12, 2.32, 0.09, materials.c10BarnDoor, 0.56, 1.16, 0.045, true);
    addBox(dH3, 2.85, 0.24, 0.22, sillStoneMat, 0, 2.46, 0.08, true);
    nDec3.add(dH3);

    // 1st-floor brown rolled-shutter window (s=0.62) & tiny square window (s=0.22)
    const w3Main = nPlacer3.placeOnFacade(0.62, 17.55, 0.02);
    addC10Window(w3Main, 1.02, 1.24, timberMat, sillStoneMat, materials.darkGlass, {
      shutterFrac: 0.55,
      shutterMat: materials.c10RolledShutter,
      lintelMat: timberMat,
    });
    nDec3.add(w3Main);

    const w3Small = nPlacer3.placeOnFacade(0.22, 16.95, 0.02);
    addC10Window(w3Small, 0.42, 0.46, timberMat, sillStoneMat, materials.darkGlass, {});
    nDec3.add(w3Small);

    // Glowing vintage wrought-iron street wall lantern (NO plastic bag!)
    const lH = nPlacer3.placeOnFacade(0.86, 18.05, 0.03);
    addBox(lH, 0.05, 0.24, 0.05, materials.iron, 0, -0.04, 0.03);
    addBox(lH, 0.04, 0.04, 0.46, materials.iron, 0, 0.06, 0.24);
    const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 4), materials.iron);
    lCap.rotation.y = Math.PI / 4;
    lCap.position.set(0, 0.0, 0.44);
    lH.add(lCap);
    const lGlassMat = new THREE.MeshStandardMaterial({
      color: 0xfff0cc,
      emissive: 0xffb850,
      emissiveIntensity: 0.22,
      roughness: 0.3,
    });
    const lGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), lGlassMat);
    lGlass.position.set(0, -0.14, 0.44);
    lH.add(lGlass);
    const lLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
    lLight.position.set(0, -0.2, 0.56);
    lH.add(lLight);
    nDec3.add(lH);
    lanternRefs.push({ glassMat: lGlassMat, light: lLight });

    // Street bench continuation along s=0.0..0.38
    const b3G = nPlacer3.groundAtS(0.19);
    const b3H = nPlacer3.placeOnFacade(0.19, b3G - 0.08, 0.24);
    addBox(b3H, 2.5, 1.08, 0.46, sillStoneMat, 0, 0, 0, true, true);
    nDec3.add(b3H);
  }

  // --- part4 South Wing Details (e13 double/Dutch wooden barn gate, downspout, e2 window/vent, stepped wall) ---
  if (part4) {
    const ext4 = part4.exterior;
    // Wooden double barn gate (portón de madera) flush on e13: (-21.37, 34.42) -> (-23.29, 33.80)
    const d13A = ext4[13];
    const d13B = ext4[14];
    const d13Len = Math.hypot(d13B[0] - d13A[0], d13B[1] - d13A[1]);
    const p13 = createFacadePlacer(d13A, d13B, (d13B[1] - d13A[1]) / d13Len, -(d13B[0] - d13A[0]) / d13Len, getElevation);
    const d13G = p13.groundAtS(0.5);
    const gateH = p13.placeOnFacade(0.5, d13G, 0.02);
    // Dark recessed interior backing
    addBox(gateH, 1.86, 2.28, 0.06, materials.belfryDark, 0, 1.14, 0.02);
    // Left full-height vertical brown plank door leaf
    addBox(gateH, 0.91, 2.26, 0.08, materials.c10BarnDoor, -0.46, 1.13, 0.055, true);
    // Right Dutch/stable door leaf (closed bottom half, open dark upper half)
    addBox(gateH, 0.91, 1.14, 0.08, materials.c10BarnDoor, 0.46, 0.57, 0.055, true);
    addBox(gateH, 0.92, 0.06, 0.09, timberMat, 0.46, 1.14, 0.06);
    // Heavy dark-timber lintel beam + side jambs
    addBox(gateH, 2.02, 0.18, 0.2, timberMat, 0, 2.34, 0.08, true);
    addBox(gateH, 0.09, 2.28, 0.14, timberMat, -0.94, 1.14, 0.06);
    addBox(gateH, 0.09, 2.28, 0.14, timberMat, 0.94, 1.14, 0.06);
    group.add(gateH);

    // Vertical weathered corner rain downspout hugging part4 SE corner (-23.66, 36.30)
    const ds4G = getElevation(-23.66, 36.3);
    const ds4Top = wingRoofY(sCoord(-23.66, 36.3)) - 0.1;
    const ds4H = Math.max(0.5, ds4Top - (ds4G + 0.9));
    const ds4 = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, ds4H, 8), timberMat);
    ds4.position.set(-23.62, ds4G + 0.9 + ds4H * 0.5, 36.36);
    group.add(ds4);

    // Small green potted bush near caseta corner (-23.3, 35.2)
    const pot4G = getElevation(-23.3, 35.2);
    const p4Bush = new THREE.Mesh(new THREE.SphereGeometry(0.32, 7, 6), new THREE.MeshStandardMaterial({ color: 0x3b6e2f, roughness: 0.9 }));
    p4Bush.position.set(-23.3, pot4G + 0.45, 35.2);
    p4Bush.castShadow = true;
    group.add(p4Bush);

    // Small square dark window + low cellar vent flush on part4 edge e2: (-28.42,34.89) -> (-31.67,33.94)
    const w2A = ext4[2];
    const w2B = ext4[3];
    const w2Len = Math.hypot(w2B[0] - w2A[0], w2B[1] - w2A[1]);
    const p2 = createFacadePlacer(w2A, w2B, (w2B[1] - w2A[1]) / w2Len, -(w2B[0] - w2A[0]) / w2Len, getElevation);
    const sWinH = p2.placeOnFacade(0.55, 17.55, 0.02);
    addC10Window(sWinH, 0.54, 0.68, timberMat, sillStoneMat, materials.darkGlass, { lintelMat: timberMat });
    group.add(sWinH);

    const vG = p2.groundAtS(0.18);
    const ventH = p2.placeOnFacade(0.18, vG + 0.42, 0.02);
    addC10Window(ventH, 0.72, 0.52, timberMat, sillStoneMat, materials.belfryDark, { lintelMat: sillStoneMat });
    group.add(ventH);

    // Stepped rustic stone garden retaining wall just outside part4 corner (NO rubble bags/trash!)
    const wallPts = [
      [-31.2, 34.8, 1.25],
      [-26.5, 36.5, 1.15],
      [-21.8, 37.2, 1.05],
      [-18.2, 37.2, 0.95],
    ];
    for (let i = 0; i < wallPts.length - 1; i++) {
      const [ax, az, ha] = wallPts[i];
      const [bx, bz, hb] = wallPts[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      const ga = getElevation(ax, az);
      const gb = getElevation(bx, bz);
      const gAvg = (ga + gb) * 0.5;
      const hAvg = (ha + hb) * 0.5;
      const wMesh = new THREE.Mesh(new THREE.BoxGeometry(len + 0.14, hAvg + 1.0, 0.42), weatheredStoneMat);
      wMesh.position.set((ax + bx) * 0.5, gAvg + hAvg * 0.5 - 0.5, (az + bz) * 0.5);
      wMesh.rotation.y = Math.atan2(-(bz - az), bx - ax);
      wMesh.castShadow = true;
      wMesh.receiveShadow = true;
      group.add(wMesh);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(len + 0.18, 0.12, 0.48), sillStoneMat);
      cap.position.set((ax + bx) * 0.5, gAvg + hAvg, (az + bz) * 0.5);
      cap.rotation.y = Math.atan2(-(bz - az), bx - ax);
      group.add(cap);
      const dx = bx - ax;
      const dz = bz - az;
      const nx = (dz / len) * 0.21;
      const nz = (-dx / len) * 0.21;
      registerCollisionPoly(collisionPolys, b.id, {
        exterior: [
          [ax - nx, az - nz],
          [bx - nx, bz - nz],
          [bx + nx, bz + nz],
          [ax + nx, az + nz],
        ],
        holes: [],
      });
    }
  }

  // =========================================================================
  // VOLUME D: WEST 1-STORY STONE GARAGE ANNEX (part1)
  // =========================================================================
  if (part1) {
    const ext1 = part1.exterior;
    registerCollisionPoly(collisionPolys, b.id, part1);
    const annZ0 = 19.5;
    const annZ1 = 25.0;
    const annRoofY = (z) => 16.55 + ((z - annZ0) / (annZ1 - annZ0)) * (17.65 - 16.55);

    for (let i = 0; i < ext1.length; i++) {
      const p1 = ext1[i];
      const p2 = ext1[(i + 1) % ext1.length];
      const wGeo = buildSlopedWallSegment(p1, p2, baseY, annRoofY(p1[1]), annRoofY(p2[1]), 3.0, false);
      const pGeo = buildSlopedWallSegment(p1, p2, 13.6, annRoofY(p1[1]), annRoofY(p2[1]), 3.0, true);
      const info = registerWall(part1.id, i, p1, p2, wGeo, pGeo, annexStoneMat, false);

      // North street wall (e2): pale-grey ribbed metal garage gate near East end
      if (i === 2) {
        const len2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const nPlacer1 = createFacadePlacer(p1, p2, (p2[1] - p1[1]) / len2, -(p2[0] - p1[0]) / len2, getElevation);
        const gY = nPlacer1.groundAtS(0.16);
        const gH = nPlacer1.placeOnFacade(0.16, gY, 0.02);
        addBox(gH, 2.28, 2.38, 0.09, materials.c10MetalGate, 0, 1.19, 0.03, true);
        addBox(gH, 2.48, 0.16, 0.16, sillStoneMat, 0, 2.44, 0.06, true);
        info.decGroup.add(gH);

        // Full-length brown half-round rain gutter + NW downspout
        const gMid = nPlacer1.placeOnFacade(0.5, annRoofY(19.3) - 0.1, 0.34);
        const gBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, len2 + 0.5, 8), timberMat);
        gBar.rotation.z = Math.PI / 2;
        gMid.add(gBar);
        info.decGroup.add(gMid);

        const nwG = nPlacer1.groundAtS(0.98);
        const ds1H = annRoofY(19.3) - 0.1 - nwG;
        const ds1 = nPlacer1.placeOnFacade(0.98, nwG + ds1H * 0.5, 0.16);
        ds1.add(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, ds1H, 8), timberMat));
        info.decGroup.add(ds1);
      }
    }

    // Mono-pitch dark corrugated/slate roof sloping North toward Calle Única
    const ax0 = -38.85;
    const ax1 = -29.25;
    const az0 = 19.2;
    const az1 = 25.35;
    const aNW = [ax0, annRoofY(az0) + 0.04, az0];
    const aNE = [ax1, annRoofY(az0) + 0.04, az0];
    const aSE = [ax1, annRoofY(az1) + 0.04, az1];
    const aSW = [ax0, annRoofY(az1) + 0.04, az1];
    const arGeo = new THREE.BufferGeometry();
    arGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([...aNW, ...aSW, ...aSE, ...aNW, ...aSE, ...aNE], 3)
    );
    const arU = (ax1 - ax0) / 2.2;
    const arV = (az1 - az0) / 2.2;
    arGeo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute([0, 0, 0, arV, arU, arV, 0, 0, arU, arV, arU, 0], 2)
    );
    arGeo.computeVertexNormals();
    const arMesh = new THREE.Mesh(arGeo, darkAnnexRoofMat);
    arMesh.castShadow = true;
    arMesh.receiveShadow = true;
    group.add(arMesh);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 27.2,
    lanternRefs,
    customFocus: {
      x: -5.5,
      z: 27.0,
      lookX: -14.2,
      lookZ: 28.8,
      pitch: 0.06,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (4 volúmenes: casona de caliza dorada con balcones y terraza verde, galería Sur con canecillos, terraza Norte, farol y garaje Oeste)',
  };
}
