import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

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
 * Clones a MeshStandardMaterial with physical meter-based texture repeat.
 */
function cloneTiledMat(baseMat, repeatU, repeatV) {
  const mat = baseMat.clone();
  if (baseMat.map) {
    mat.map = baseMat.map.clone();
    mat.map.repeat.set(repeatU, repeatV);
    mat.map.needsUpdate = true;
  }
  if (baseMat.bumpMap) {
    mat.bumpMap = baseMat.bumpMap.clone();
    mat.bumpMap.repeat.set(repeatU, repeatV);
    mat.bumpMap.needsUpdate = true;
  }
  return mat;
}

/**
 * Adds a double-sided trapezoid wall quad between pA and pB spanning [yA0..yA1] and [yB0..yB1]
 * with continuous metric planar UVs.
 */
function addTrapezoidWall(parent, pA, pB, yA0, yB0, yA1, yB1, mat, tileMeters = 3.4, uStart = 0) {
  const len = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]);
  if (len < 0.04) return null;
  const u0 = uStart / tileMeters;
  const u1 = (uStart + len) / tileMeters;
  const refY = Math.min(yA0, yB0);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        pA[0], yA0, pA[1],
        pA[0], yA1, pA[1],
        pB[0], yB1, pB[1],
        pA[0], yA0, pA[1],
        pB[0], yB1, pB[1],
        pB[0], yB0, pB[1],
      ],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        u0, (yA0 - refY) / tileMeters,
        u0, (yA1 - refY) / tileMeters,
        u1, (yB1 - refY) / tileMeters,
        u0, (yA0 - refY) / tileMeters,
        u1, (yB1 - refY) / tileMeters,
        u1, (yB0 - refY) / tileMeters,
      ],
      2
    )
  );
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a seamless pentagonal gable wall between pLeft and pRight peaking at peakPt.
 */
function addPentagonGableWall(parent, pLeft, pRight, peakPt, baseY, eaveY, ridgeY, mat, tileM = 3.4) {
  const flen = Math.hypot(pRight[0] - pLeft[0], pRight[1] - pLeft[1]) || 1;
  const ux = (pRight[0] - pLeft[0]) / flen;
  const uz = (pRight[1] - pLeft[1]) / flen;
  const uPeak = (peakPt[0] - pLeft[0]) * ux + (peakPt[1] - pLeft[1]) * uz;

  const verts = [
    pLeft[0], baseY, pLeft[1],
    pLeft[0], eaveY, pLeft[1],
    peakPt[0], ridgeY, peakPt[1],
    pLeft[0], baseY, pLeft[1],
    peakPt[0], ridgeY, peakPt[1],
    pRight[0], eaveY, pRight[1],
    pLeft[0], baseY, pLeft[1],
    pRight[0], eaveY, pRight[1],
    pRight[0], baseY, pRight[1],
  ];
  const uvs = [
    0, 0,
    0, (eaveY - baseY) / tileM,
    uPeak / tileM, (ridgeY - baseY) / tileM,
    0, 0,
    uPeak / tileM, (ridgeY - baseY) / tileM,
    flen / tileM, (eaveY - baseY) / tileM,
    0, 0,
    flen / tileM, (eaveY - baseY) / tileM,
    flen / tileM, 0,
  ];
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a double-sided roof slope quad with metric UVs (u along a->bPt, v along a->d).
 * For c33PaleTileRoof, pass ridge-parallel edge as a->bPt so tile rows run horizontally.
 */
function addRoofSlopeQuad(parent, a, bPt, c, d, mat, tileU = 3.0, tileV = 2.4) {
  const lenU = Math.hypot(bPt[0] - a[0], bPt[1] - a[1], bPt[2] - a[2]) || 1;
  const lenV = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) || 1;
  const uMax = lenU / tileU;
  const vMax = lenV / tileV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        a[0], a[1], a[2],
        bPt[0], bPt[1], bPt[2],
        c[0], c[1], c[2],
        a[0], a[1], a[2],
        c[0], c[1], c[2],
        d[0], d[1], d[2],
      ],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vMax, 0, 0, uMax, vMax, 0, vMax], 2)
  );
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a 3D rectangular beam aligned between two world points pA and pB.
 */
function addBeam3D(parent, pA, pB, thickW, thickH, mat) {
  const vA = new THREE.Vector3(...pA);
  const vB = new THREE.Vector3(...pB);
  const dir = new THREE.Vector3().subVectors(vB, vA);
  const len = dir.length();
  if (len < 0.02) return null;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, thickH, thickW), mat);
  mesh.position.copy(vA).add(vB).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Builds a recessed shuttered opening used on the North downhill facade & West wall.
 */
function addC32Opening(placer, decGroup, s, centerY, w, h, materials, opts = {}) {
  const { lintelH = 0.16, lintelOver = 0.15, isBalcony = false } = opts;
  const holder = placer.placeOnFacade(s, centerY, 0.015);
  addBox(holder, w, h, 0.05, materials.belfryDark, 0, 0, 0.012);
  addBox(holder, w - 0.04, h - 0.04, 0.045, materials.c32ShutterBrown, 0, 0, 0.026);
  addBox(holder, 0.07, h, 0.085, materials.c32CutStone, -w * 0.5 - 0.01, 0, 0.026, false, true);
  addBox(holder, 0.07, h, 0.085, materials.c32CutStone, w * 0.5 + 0.01, 0, 0.026, false, true);
  addBox(
    holder,
    w + lintelOver * 2,
    lintelH,
    0.16,
    materials.c32TimberLintel,
    0,
    h * 0.5 + lintelH * 0.5 - 0.01,
    0.055,
    true,
    true
  );

  if (isBalcony) {
    const sillW = w + 0.24;
    addBox(holder, sillW, 0.11, 0.28, materials.c32CutStone, 0, -h * 0.5 - 0.04, 0.11, true, true);
    const railW = w + 0.08;
    const railH = 1.00;
    const railBot = -h * 0.5 + 0.015;
    const railZ = 0.19;
    addBox(holder, railW, 0.04, 0.04, materials.iron, 0, railBot + railH, railZ, true);
    addBox(holder, railW, 0.032, 0.032, materials.iron, 0, railBot + 0.08, railZ, false);
    for (const side of [-1, 1]) {
      const sx = side * (railW * 0.5);
      addBox(holder, 0.034, 0.034, railZ + 0.02, materials.iron, sx, railBot + railH, railZ * 0.5);
      addBox(holder, 0.03, 0.03, railZ + 0.02, materials.iron, sx, railBot + 0.08, railZ * 0.5);
      addBox(holder, 0.032, railH, 0.032, materials.iron, sx, railBot + railH * 0.5, railZ);
    }
    const numPickets = 13;
    for (let i = 1; i < numPickets - 1; i++) {
      const px = ((i / (numPickets - 1)) - 0.5) * railW;
      addBox(holder, 0.02, railH - 0.04, 0.02, materials.iron, px, railBot + railH * 0.5 + 0.02, railZ);
    }
  } else {
    addBox(holder, w + 0.16, 0.075, 0.17, materials.c32CutStone, 0, -h * 0.5 - 0.03, 0.055, true, true);
  }
  decGroup.add(holder);
}

/**
 * Adds a deeply recessed South-terrace window with dark timber frame, heavy timber lintel & pale stone sill.
 */
function addC32SouthWindow(holder, w, h, frameMat, lintelMat, sillMat, glassMat) {
  addBox(holder, w, h, 0.05, glassMat, 0, 0, 0.02);
  addBox(holder, w + 0.08, 0.075, 0.1, frameMat, 0, h * 0.5 - 0.02, 0.048);
  addBox(holder, w + 0.08, 0.075, 0.1, frameMat, 0, -h * 0.5 + 0.02, 0.048);
  addBox(holder, 0.075, h, 0.1, frameMat, -w * 0.5 + 0.02, 0, 0.048);
  addBox(holder, 0.075, h, 0.1, frameMat, w * 0.5 - 0.02, 0, 0.048);
  if (w > 0.65) {
    addBox(holder, 0.045, h - 0.08, 0.075, frameMat, 0, 0, 0.048);
  }
  addBox(holder, w + 0.34, 0.17, 0.18, lintelMat, 0, h * 0.5 + 0.085, 0.075, true, true);
  addBox(holder, w + 0.14, 0.085, 0.18, sillMat, 0, -h * 0.5 - 0.04, 0.075, true, true);
}

/**
 * Adds a projecting dark-iron Juliet balcony with pale stone slab, paired stone corbels & subtle center accent.
 */
function addJulietBalcony(holder, w, d, railH, stoneMat, ironMat) {
  addBox(holder, w, 0.11, d, stoneMat, 0, -0.055, d * 0.5, true, true);
  addBox(holder, 0.14, 0.19, d * 0.85, stoneMat, -w * 0.35, -0.195, d * 0.4, true, true);
  addBox(holder, 0.14, 0.19, d * 0.85, stoneMat, w * 0.35, -0.195, d * 0.4, true, true);

  const rz = d - 0.035;
  addBox(holder, w - 0.04, 0.036, 0.036, ironMat, 0, railH, rz, true);
  addBox(holder, w - 0.04, 0.03, 0.03, ironMat, 0, 0.09, rz);
  for (const sx of [-w * 0.5 + 0.035, w * 0.5 - 0.035]) {
    addBox(holder, 0.036, 0.036, d - 0.05, ironMat, sx, railH, d * 0.5);
    addBox(holder, 0.03, 0.03, d - 0.05, ironMat, sx, 0.09, d * 0.5);
    addBox(holder, 0.03, railH, 0.03, ironMat, sx, railH * 0.5, rz);
    addBox(holder, 0.018, railH - 0.08, 0.018, ironMat, sx, railH * 0.5 + 0.04, d * 0.52);
  }
  const nBars = Math.max(9, Math.round(w * 7.5));
  for (let i = 1; i < nBars; i++) {
    const bx = -w * 0.5 + (i / nBars) * w;
    addBox(holder, 0.018, railH - 0.08, 0.018, ironMat, bx, railH * 0.5 + 0.04, rz);
  }
  // Subtle wrought-iron mid-rail scroll/diamond accent
  const midBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.02), ironMat);
  midBar.position.set(0, railH * 0.54, rz);
  midBar.rotation.z = Math.PI * 0.25;
  holder.add(midBar);
}

/**
 * Adds a small black exterior sconce lamp registered for dusk illumination.
 */
function addWallSconce(holder, y, ironMat, glassMat, lanternRefs, addLight = false) {
  addBox(holder, 0.085, 0.15, 0.085, ironMat, 0, y, 0.065);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.085, 0.06), glassMat);
  bulb.position.set(0, y - 0.02, 0.105);
  holder.add(bulb);
  if (addLight) {
    const light = new THREE.PointLight(0xffbe6b, 0.0, 14, 1.7);
    light.position.set(0, y - 0.05, 0.26);
    holder.add(light);
    lanternRefs.push({ glassMat, light });
  }
}

/**
 * Builds the rustic limestone Sobrarbe "espantabrujas" chimney with recessed dark vent collar,
 * overhanging pale stone cap slab, and conical stone finial spire.
 */
function addC32EspantabrujasChimney(parent, x, baseY, z, topSpireY, stoneMat, trimStoneMat, materials) {
  const ch = new THREE.Group();
  ch.position.set(x, 0, z);
  const capY = topSpireY - 0.64;
  const shaftH = Math.max(1.2, capY - 0.26 - baseY);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.39, shaftH, 10), stoneMat);
  shaft.position.y = baseY + shaftH * 0.5;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  ch.add(shaft);

  const neckRing = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.32, 0.09, 10), trimStoneMat);
  neckRing.position.y = capY - 0.26;
  neckRing.castShadow = true;
  ch.add(neckRing);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.24, 0.26, 10), materials.belfryDark);
  collar.position.y = capY - 0.11;
  ch.add(collar);

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.26, 0.06), trimStoneMat);
    strut.position.set(Math.cos(ang) * 0.27, capY - 0.11, Math.sin(ang) * 0.27);
    strut.rotation.y = -ang;
    ch.add(strut);
  }

  const capSlab = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.1, 10), trimStoneMat);
  capSlab.position.y = capY + 0.04;
  capSlab.castShadow = true;
  ch.add(capSlab);

  const spireH = Math.max(0.36, topSpireY - (capY + 0.09));
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.24, spireH, 10), trimStoneMat);
  spire.position.y = capY + 0.09 + spireH * 0.5;
  spire.castShadow = true;
  ch.add(spire);

  parent.add(ch);
}

/**
 * Adds a dark wooden half-barrel planter filled with dark soil and a leafy bush.
 */
function addHalfBarrelPlanter(parent, x, y, z, materials, leafMat, soilMat, foliageScale = 1.0) {
  const bar = new THREE.Group();
  bar.position.set(x, y, z);
  const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.24, 0.49, 12), materials.c33BarrelWood);
  tub.position.y = 0.245;
  tub.castShadow = true;
  tub.receiveShadow = true;
  bar.add(tub);

  const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 10), soilMat);
  soil.position.y = 0.47;
  bar.add(soil);

  const plant = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24 * foliageScale, 1), leafMat);
  plant.scale.set(1.12, 0.84, 1.05);
  plant.position.y = 0.56 + 0.08 * foliageScale;
  plant.castShadow = true;
  bar.add(plant);

  parent.add(bar);
}

/**
 * Registers a clickable wall entry with photo overlay plane & decoration group.
 */
function registerWallMeta(group, clickableMeshes, wallsMap, buildingId, wallKey, mesh, p1, p2, overlayBaseY, overlayTopY, label, isMain = false) {
  const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  const nx = (p2[1] - p1[1]) / (edgeLen || 1);
  const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
  const midX = (p1[0] + p2[0]) * 0.5;
  const midZ = (p1[1] + p2[1]) * 0.5;

  mesh.userData = { buildingId, wallKey, isMainFacade: isMain };
  clickableMeshes.push(mesh);

  const photoGeo = buildWallQuad(p1, p2, overlayBaseY, overlayTopY, 3.4, true);
  const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
  photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
  photoOverlay.visible = false;
  photoOverlay.userData = { buildingId, wallKey, isPhotoOverlay: true };
  group.add(photoOverlay);

  const decGroup = new THREE.Group();
  decGroup.userData = { buildingId, wallKey, isFacadeDetail: true, isMainDetail: isMain };
  group.add(decGroup);

  const info = {
    wallKey,
    label,
    mesh,
    overlayMesh: photoOverlay,
    decGroup,
    width: edgeLen,
    height: overlayTopY - overlayBaseY,
    midX,
    midZ,
    midGroundY: overlayBaseY + 0.15,
    nx,
    nz,
    hasPhoto: false,
    photoDataUrl: null,
  };
  wallsMap.set(wallKey, info);
  return info;
}

/**
 * Casa / Borda C-32 (C/ Única, nº 4A, ref. 22152B00500381):
 * - Rehabilitada en piedra caliza miel-gris del Sobrarbe con cubierta a dos aguas de teja
 *   clara crema-arena y chimenea rústica espantabrujas.
 * - Fachada principal Sur (terraza): portada central de madera con fijo lateral de vidrio
 *   esmerilado en 4 cuarterones, dos ventanas en planta baja, dos balcones franceses gemelos
 *   de forja en planta alta con ménsulas de piedra y apliques exteriores.
 * - Fachada Norte (bajada de 3 plantas): conserva los 6 huecos con persianas marrones y
 *   balcón de forja en la misma fábrica unificada de piedra y teja clara.
 * - Explanada plana Sur/Este: patio empedrado con mobiliario de mimbre, terraza elevada de
 *   grava gris con bordillo de piedra y macetas de barril, césped verde con cantos rodados,
 *   vallado metálico, valla rústica de madera, verja de forja y gran nogal exterior.
 * - Borda agrícola trasera (part1) al SO con los mismos materiales.
 */
export function buildHouseC32(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2')) || b.parts[0];

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c33Limestone.map,
    bumpMap: materials.c33Limestone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.91,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const paleRoofMat = createRoofMaterial(materials.c33PaleTileRoof, 1.0, 1.0);
  paleRoofMat.side = THREE.DoubleSide;
  const trimStoneMat = new THREE.MeshStandardMaterial({ color: 0xe2ddd2, roughness: 0.85 });
  const vergePaleMat = new THREE.MeshStandardMaterial({ color: 0xd6c19e, roughness: 0.88 });
  const darkMetalFenceMat = new THREE.MeshStandardMaterial({ color: 0x353c38, roughness: 0.62, metalness: 0.48 });
  const woodFenceMat = new THREE.MeshStandardMaterial({ color: 0x7c5a3b, roughness: 0.90 });
  const lintelWoodMat = materials.c32TimberLintel;
  const ironMat = materials.iron;

  // --- PART 2 LOCAL (u, v) FRAME anchored at NE corner fp2 ---
  const p2Ext = part2.exterior;
  const fp1 = p2Ext[0]; // [-115.49, 47.24] NW corner
  const fp2 = p2Ext[1]; // [-108.33, 50.17] NE corner
  const flen = Math.hypot(fp1[0] - fp2[0], fp1[1] - fp2[1]);
  const ux = (fp1[0] - fp2[0]) / flen; // East -> West (-0.9255)
  const uz = (fp1[1] - fp2[1]) / flen; // (-0.3787)
  const fnx = (fp2[1] - fp1[1]) / flen; // Outward North (+0.3787)
  const fnz = -(fp2[0] - fp1[0]) / flen; // (-0.9255)
  const vx = -fnx; // Inward South (-0.3787)
  const vz = -fnz; // (+0.9255)
  const boxYaw = Math.atan2(vx, vz); // local +X = (-ux,-uz) ESE, local +Z = (vx,vz) SSW

  const ptUV = (u, v, y) => [fp2[0] + u * ux + v * vx, y, fp2[1] + u * uz + v * vz];
  const ptUV2D = (u, v) => [fp2[0] + u * ux + v * vx, fp2[1] + u * uz + v * vz];
  const toU = (p) => (p[0] - fp2[0]) * ux + (p[1] - fp2[1]) * uz;

  const addUVBox = (parent, u0, u1, v0, v1, yBot, yTop, mat, cast = false, receive = true) => {
    const lenU = Math.abs(u1 - u0);
    const lenV = Math.abs(v1 - v0);
    const h = Math.abs(yTop - yBot);
    const [cx, cy, cz] = ptUV((u0 + u1) * 0.5, (v0 + v1) * 0.5, (yBot + yTop) * 0.5);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(lenU, h, lenV), mat);
    mesh.position.set(cx, cy, cz);
    mesh.rotation.y = boxYaw;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  };

  const baseY = 15.2;
  const floorY = 22.95;
  const gravelY = 23.30;
  const eaveY = 27.85;
  const ridgeY = 30.05;
  const uRidge = flen * 0.5; // 3.868 m
  const slope = (ridgeY - eaveY) / uRidge;
  const roofPlaneY = (u) => ridgeY - Math.abs(u - uRidge) * slope;
  const tileM = 3.4;

  // Main collision footprint using unified straight South wall v4 -> v6
  const v4 = p2Ext[4]; // [-111.35, 56.40] SE corner
  const v6 = p2Ext[6]; // [-118.33, 53.64] SW corner
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [p2Ext[0], p2Ext[1], p2Ext[2], p2Ext[3], v4, v6],
    holes: [],
  });

  // --- NORTH GABLE WALL (e0: fp1 -> fp2) ---
  const peakN = ptUV2D(uRidge, 0);
  const northMesh = addPentagonGableWall(group, fp1, fp2, peakN, baseY, eaveY, ridgeY, stoneMat, tileM);
  const northG = getElevation((fp1[0] + fp2[0]) * 0.5, (fp1[1] + fp2[1]) * 0.5);
  const northInfo = registerWallMeta(
    group,
    clickableMeshes,
    wallsMap,
    b.id,
    `${part2.id}_e0`,
    northMesh,
    fp1,
    fp2,
    northG - 0.15,
    eaveY,
    `Fachada Norte · ${flen.toFixed(1).replace('.', ',')} m`,
    false
  );

  // --- EAST WALLS (e1, e2, e3) — flush and windowless ---
  for (const i of [1, 2, 3]) {
    const p1 = p2Ext[i];
    const p2 = p2Ext[i + 1];
    const u1 = toU(p1);
    const u2 = toU(p2);
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    if (edgeLen < 0.05) continue;
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midG = getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5);
    const wallMesh = addTrapezoidWall(group, p1, p2, baseY, baseY, roofPlaneY(u1) - 0.02, roofPlaneY(u2) - 0.02, stoneMat, tileM, 0);
    const wInfo = registerWallMeta(
      group,
      clickableMeshes,
      wallsMap,
      b.id,
      `${part2.id}_e${i}`,
      wallMesh,
      p1,
      p2,
      Math.max(midG, floorY) - 0.15,
      Math.max(roofPlaneY(u1), roofPlaneY(u2)),
      getCardinalLabel(nx, nz, edgeLen),
      false
    );
    // Subtle dark utility/light box on East wall matching image.png
    if (i === 2) {
      const ePlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
      const boxH = ePlacer.placeOnFacade(0.2, floorY + 2.35, 0.04);
      addBox(boxH, 0.24, 0.22, 0.12, ironMat, 0, 0, 0);
      wInfo.decGroup.add(boxH);
    }
  }

  // --- UNIFIED STRAIGHT SOUTH GABLE WALL (v4 -> v6, MAIN FACADE) ---
  const sdx = v6[0] - v4[0];
  const sdz = v6[1] - v4[1];
  const sLen = Math.hypot(sdx, sdz);
  const snx = sdz / sLen;
  const snz = -sdx / sLen;
  const uV4 = toU(v4);
  const uV6 = toU(v6);
  const tRidgeS = (uRidge - uV4) / (uV6 - uV4);
  const peakS = [v4[0] + sdx * tRidgeS, v4[1] + sdz * tRidgeS];
  const southMesh = addPentagonGableWall(group, v4, v6, peakS, baseY, eaveY, ridgeY, stoneMat, tileM);
  mainFacadeInfo = registerWallMeta(
    group,
    clickableMeshes,
    wallsMap,
    b.id,
    `${part2.id}_e5`,
    southMesh,
    v4,
    v6,
    floorY - 0.15,
    eaveY,
    `Fachada principal (Sur · Terraza) · ${sLen.toFixed(1).replace('.', ',')} m`,
    true
  );

  // --- WEST WALL (e6: v6 -> v0) ---
  {
    const p1 = p2Ext[6];
    const p2 = p2Ext[0];
    const u1 = toU(p1);
    const u2 = toU(p2);
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midG = getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5);
    const wallMesh = addTrapezoidWall(group, p1, p2, baseY, baseY, roofPlaneY(u1) - 0.02, roofPlaneY(u2) - 0.02, stoneMat, tileM, 0);
    const e6Wall = registerWallMeta(
      group,
      clickableMeshes,
      wallsMap,
      b.id,
      `${part2.id}_e6`,
      wallMesh,
      p1,
      p2,
      midG - 0.15,
      Math.max(roofPlaneY(u1), roofPlaneY(u2)),
      getCardinalLabel(nx, nz, edgeLen),
      false
    );
    const e6Placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
    addC32Opening(e6Placer, e6Wall.decGroup, 0.35, 25.15, 0.80, 1.08, materials, { lintelH: 0.14, lintelOver: 0.12 });
    addC32Opening(e6Placer, e6Wall.decGroup, 0.72, 25.15, 0.80, 1.08, materials, { lintelH: 0.14, lintelOver: 0.12 });
  }

  // --- PALE CREAM-SAND PITCHED TILE ROOF (ridge-parallel UVs!) ---
  const vFront = -0.45;
  const vBack = 7.48;
  const uEast = -0.52;
  const uWest = 8.46;
  const rEN = ptUV(uEast, vFront, roofPlaneY(uEast));
  const rES = ptUV(uEast, vBack, roofPlaneY(uEast));
  const rWN = ptUV(uWest, vFront, roofPlaneY(uWest));
  const rWS = ptUV(uWest, vBack, roofPlaneY(uWest));
  const rCN = ptUV(uRidge, vFront, ridgeY);
  const rCS = ptUV(uRidge, vBack, ridgeY);
  // Tile rows in c33PaleTileRoof run along V, so a->bPt must follow the eave/ridge direction!
  addRoofSlopeQuad(group, rEN, rES, rCS, rCN, paleRoofMat, 3.0, 2.4);
  addRoofSlopeQuad(group, rWS, rWN, rCN, rCS, paleRoofMat, 3.0, 2.4);

  // Dark timber ridge beam
  addBeam3D(group, ptUV(uRidge, vFront, ridgeY - 0.04), ptUV(uRidge, vBack, ridgeY - 0.04), 0.16, 0.18, lintelWoodMat);

  // Dark timber verge bargeboards & exposed purlin ends (correas) under BOTH gable overhangs
  for (const [vGable, vPurlinIn, normalDir] of [
    [vFront, 0.12, 1],
    [vBack, 6.80, -1],
  ]) {
    const vBarge = vGable + normalDir * 0.06;
    addBeam3D(group, ptUV(uEast, vBarge, roofPlaneY(uEast) - 0.07), ptUV(uRidge, vBarge, ridgeY - 0.07), 0.12, 0.14, lintelWoodMat);
    addBeam3D(group, ptUV(uWest, vBarge, roofPlaneY(uWest) - 0.07), ptUV(uRidge, vBarge, ridgeY - 0.07), 0.12, 0.14, lintelWoodMat);
    for (const pu of [1.2, 2.5, 5.24, 6.54]) {
      addBeam3D(
        group,
        ptUV(pu, vGable + normalDir * 0.02, roofPlaneY(pu) - 0.16),
        ptUV(pu, vPurlinIn, roofPlaneY(pu) - 0.16),
        0.13,
        0.15,
        lintelWoodMat
      );
    }
  }

  // Pale cream-sand curved verge cap tiles along both North & South gable slopes
  const vergeSteps = 13;
  for (const [vGable, yawVecX, yawVecZ] of [
    [vFront + 0.10, fnx, fnz],
    [vBack - 0.10, vx, vz],
  ]) {
    for (const uSide of [uEast + 0.08, uWest - 0.08]) {
      for (let k = 0; k <= vergeSteps; k++) {
        const f = k / vergeSteps;
        const ku = uSide + (uRidge - uSide) * f;
        const ky = roofPlaneY(ku) + 0.045;
        const [kx, , kz] = ptUV(ku, vGable, ky);
        const tile = new THREE.Mesh(
          new THREE.CylinderGeometry(0.085, 0.10, 0.36, 7, 1, false, 0, Math.PI),
          vergePaleMat
        );
        tile.position.set(kx, ky, kz);
        tile.rotation.order = 'YXZ';
        tile.rotation.y = Math.atan2(yawVecX, yawVecZ);
        tile.rotation.x = Math.PI / 2;
        tile.rotation.z = uSide < uRidge ? -Math.atan(slope) : Math.atan(slope);
        tile.castShadow = true;
        group.add(tile);
      }
    }
    const [ax, ay, az] = ptUV(uRidge, vGable, ridgeY + 0.07);
    const apexCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.42, 8), vergePaleMat);
    apexCap.position.set(ax, ay, az);
    apexCap.rotation.order = 'YXZ';
    apexCap.rotation.y = Math.atan2(yawVecX, yawVecZ);
    apexCap.rotation.x = Math.PI / 2;
    group.add(apexCap);
  }
  // Continuous pale ridge cap bar crowning apex
  addBeam3D(group, ptUV(uRidge, vFront + 0.10, ridgeY + 0.06), ptUV(uRidge, vBack - 0.10, ridgeY + 0.06), 0.22, 0.12, vergePaleMat);

  // Dark metal eaves rain gutters (East & West)
  for (const gu of [uEast + 0.04, uWest - 0.04]) {
    const gy = roofPlaneY(gu) - 0.08;
    const gut = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, vBack - vFront, 8), ironMat);
    const [gx, , gz] = ptUV(gu, (vFront + vBack) * 0.5, gy);
    gut.position.set(gx, gy, gz);
    gut.rotation.order = 'YXZ';
    gut.rotation.y = Math.atan2(vx, vz);
    gut.rotation.x = Math.PI / 2;
    group.add(gut);
  }

  // --- NORTH FACADE DETAILS (6 shuttered openings + NW zinc downspout) ---
  const frontPlacerN = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);
  const northDec = northInfo.decGroup;
  addC32Opening(frontPlacerN, northDec, 0.26, 21.60, 1.24, 1.20, materials, { lintelH: 0.16, lintelOver: 0.15 });
  addC32Opening(frontPlacerN, northDec, 0.26, 24.65, 0.62, 1.24, materials, { lintelH: 0.16, lintelOver: 0.14 });
  addC32Opening(frontPlacerN, northDec, 0.26, 27.45, 0.62, 1.20, materials, { lintelH: 0.16, lintelOver: 0.14 });
  addC32Opening(frontPlacerN, northDec, 0.642, 21.60, 1.20, 1.18, materials, { lintelH: 0.16, lintelOver: 0.15 });
  addC32Opening(frontPlacerN, northDec, 0.642, 24.13, 1.40, 2.24, materials, {
    lintelH: 0.18,
    lintelOver: 0.16,
    isBalcony: true,
  });
  addC32Opening(frontPlacerN, northDec, 0.642, 27.32, 1.18, 1.16, materials, { lintelH: 0.17, lintelOver: 0.15 });

  // Vertical pale zinc-grey rainwater downspout at NW corner (North view)
  const dsBot = 18.7;
  const dsTop = 27.65;
  const dsH = frontPlacerN.placeOnFacade(0.99, (dsBot + dsTop) * 0.5, 0.085);
  const nwPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, dsTop - dsBot, 8), materials.c32Downspout);
  nwPipe.castShadow = true;
  dsH.add(nwPipe);
  for (const by of [19.6, 22.1, 24.8, 27.1]) {
    addBox(dsH, 0.11, 0.04, 0.10, ironMat, 0, by - (dsBot + dsTop) * 0.5, -0.02);
  }
  northDec.add(dsH);

  // Dark vertical downspout at NE corner (matching image.png's right wall edge)
  const [neX, , neZ] = ptUV(-0.05, 0.06, 0);
  const neBotY = Math.min(getElevation(neX, neZ), 20.0);
  const neTopY = eaveY - 0.10;
  const nePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, neTopY - neBotY, 8), ironMat);
  nePipe.position.set(neX, (neBotY + neTopY) * 0.5, neZ);
  nePipe.castShadow = true;
  group.add(nePipe);

  // Rustic limestone Sobrarbe espantabrujas chimney near North end of ridge (slightly East slope)
  const chU = 0.395 * flen;
  const chPos = ptUV(chU, 0.65, roofPlaneY(chU) - 0.35);
  addC32EspantabrujasChimney(group, chPos[0], chPos[1], chPos[2], ridgeY + 2.25, stoneMat, trimStoneMat, materials);

  // --- SOUTH GABLE MAIN FACADE DETAILS (v4 -> v6: s=0 SW left, s=1 SE right) ---
  const southPlacer = createFacadePlacer(v4, v6, snx, snz, getElevation);
  const southDec = mainFacadeInfo.decGroup;
  const sharedSconceMat = new THREE.MeshStandardMaterial({
    color: 0xfff0cc,
    emissive: 0xffb850,
    emissiveIntensity: 0.18,
    roughness: 0.35,
  });

  // Ground floor flanking windows
  for (const s of [0.18, 0.84]) {
    const wh = southPlacer.placeOnFacade(s, floorY + 1.32, 0.02);
    addC32SouthWindow(wh, 0.78, 1.24, lintelWoodMat, lintelWoodMat, trimStoneMat, materials.darkGlass);
    southDec.add(wh);
  }

  // Central entrance doorway: left wooden plank door + right 4-pane frosted glass sidelight
  const doorH = southPlacer.placeOnFacade(0.51, floorY, 0.02);
  addBox(doorH, 1.44, 2.22, 0.06, materials.belfryDark, 0, 1.11, 0.01);
  addBox(doorH, 0.96, 2.18, 0.08, materials.c33EntryDoor, -0.22, 1.09, 0.045, true);
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xc9a84c, roughness: 0.35, metalness: 0.8 })
  );
  knob.position.set(0.08, 1.04, 0.11);
  doorH.add(knob);
  // Vertical dark divider mullion & frosted glass sidelight (4 panes via 3 horizontal muntins)
  addBox(doorH, 0.055, 2.22, 0.095, lintelWoodMat, 0.26, 1.11, 0.055);
  addBox(doorH, 0.40, 2.16, 0.06, materials.c33FrostedGlass, 0.48, 1.08, 0.04);
  for (const my of [0.56, 1.11, 1.66]) {
    addBox(doorH, 0.42, 0.046, 0.082, lintelWoodMat, 0.48, my, 0.056);
  }
  addBox(doorH, 1.88, 0.19, 0.18, lintelWoodMat, 0, 2.31, 0.08, true, true);
  addBox(doorH, 1.56, 0.08, 0.28, trimStoneMat, 0, 0.04, 0.11, false, true);
  addWallSconce(doorH, 2.56, ironMat, sharedSconceMat, lanternRefs, true);
  southDec.add(doorH);

  // Upper floor twin Juliet balcony French doors (symmetric around door s=0.51)
  for (const [idx, s] of [[0, 0.40], [1, 0.62]]) {
    const bh = southPlacer.placeOnFacade(s, floorY + 3.80, 0.02);
    addBox(bh, 1.00, 2.04, 0.05, materials.darkGlass, 0, 0, 0.02);
    if (idx === 0) {
      addBox(bh, 0.42, 1.96, 0.055, materials.c33EntryDoor, -0.25, 0, 0.032);
    } else {
      addBox(bh, 0.90, 1.96, 0.052, materials.c32ShutterBrown, 0, 0, 0.03);
    }
    addBox(bh, 1.08, 0.075, 0.095, lintelWoodMat, 0, 0.99, 0.052);
    addBox(bh, 0.075, 2.04, 0.095, lintelWoodMat, -0.49, 0, 0.052);
    addBox(bh, 0.075, 2.04, 0.095, lintelWoodMat, 0.49, 0, 0.052);
    addBox(bh, 1.36, 0.18, 0.18, lintelWoodMat, 0, 1.10, 0.08, true, true);
    const balGrp = new THREE.Group();
    balGrp.position.y = -1.02;
    addJulietBalcony(balGrp, 1.38, 0.38, 1.00, trimStoneMat, ironMat);
    bh.add(balGrp);
    addWallSconce(bh, 1.34, ironMat, sharedSconceMat, lanternRefs, false);
    southDec.add(bh);
  }

  // --- PART 1: SW 1-STORY STONE BORDA (peeking into bottom-left of image.png) ---
  if (part1) {
    registerCollisionPoly(collisionPolys, b.id, part1);
    const p1Ext = part1.exterior;
    const p1BaseY = 19.3;
    const p1EaveY = 25.85;
    const p1RidgeY = 27.35;
    const p1UMid = 7.33;
    const p1HalfW = 3.79;
    const p1Slope = (p1RidgeY - p1EaveY) / p1HalfW;
    const p1RoofY = (u) => p1RidgeY - Math.abs(u - p1UMid) * p1Slope;

    for (let i = 0; i < p1Ext.length; i++) {
      const p1 = p1Ext[i];
      const p2 = p1Ext[(i + 1) % p1Ext.length];
      const u1 = toU(p1);
      const u2 = toU(p2);
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midG = getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5);

      let m;
      if ((i === 1 || i === 5 || i === 6) && Math.min(u1, u2) < p1UMid && Math.max(u1, u2) > p1UMid) {
        const tPeak = (p1UMid - u1) / (u2 - u1);
        const peak = [p1[0] + (p2[0] - p1[0]) * tPeak, p1[1] + (p2[1] - p1[1]) * tPeak];
        m = addTrapezoidWall(group, p1, peak, p1BaseY, p1BaseY, p1RoofY(u1) - 0.02, p1RidgeY - 0.02, stoneMat, tileM, 0);
        addTrapezoidWall(group, peak, p2, p1BaseY, p1BaseY, p1RidgeY - 0.02, p1RoofY(u2) - 0.02, stoneMat, tileM, edgeLen * tPeak);
      } else {
        m = addTrapezoidWall(group, p1, p2, p1BaseY, p1BaseY, p1RoofY(u1) - 0.02, p1RoofY(u2) - 0.02, stoneMat, tileM, 0);
      }
      const wInfo = registerWallMeta(
        group,
        clickableMeshes,
        wallsMap,
        b.id,
        `${part1.id}_e${i}`,
        m,
        p1,
        p2,
        midG - 0.15,
        Math.max(p1RoofY(u1), p1RoofY(u2)),
        getCardinalLabel(nx, nz, edgeLen),
        false
      );

      if (i === 6) {
        const p1NPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const gY = p1NPlacer.groundAtS(0.50);
        const bdH = p1NPlacer.placeOnFacade(0.50, Math.max(gY, 22.9) + 1.0, 0.025);
        addBox(bdH, 1.38, 0.18, 0.16, lintelWoodMat, 0, 1.06, 0.05, true);
        addBox(bdH, 1.18, 2.0, 0.07, materials.c32ShutterBrown, 0, 0, 0.03, true);
        addBox(bdH, 0.04, 0.16, 0.04, ironMat, 0.42, -0.05, 0.08);
        wInfo.decGroup.add(bdH);
      }
      if (i === 3) {
        const p1WPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        addC32Opening(p1WPlacer, wInfo.decGroup, 0.48, 24.75, 0.62, 0.72, materials, { lintelH: 0.12, lintelOver: 0.10 });
      }
    }

    const p1UE = 3.14;
    const p1UW = 11.52;
    const p1VN = 10.12;
    const p1VS = 17.82;
    const p1EN = ptUV(p1UE, p1VN, p1RoofY(p1UE));
    const p1ES = ptUV(p1UE, p1VS, p1RoofY(p1UE));
    const p1WN = ptUV(p1UW, p1VN, p1RoofY(p1UW));
    const p1WS = ptUV(p1UW, p1VS, p1RoofY(p1UW));
    const p1CN = ptUV(p1UMid, p1VN, p1RidgeY);
    const p1CS = ptUV(p1UMid, p1VS, p1RidgeY);
    // Ridge-parallel UVs for c33PaleTileRoof
    addRoofSlopeQuad(group, p1EN, p1ES, p1CS, p1CN, paleRoofMat, 3.0, 2.4);
    addRoofSlopeQuad(group, p1WS, p1WN, p1CN, p1CS, paleRoofMat, 3.0, 2.4);
    addBeam3D(group, ptUV(p1UMid, p1VN, p1RidgeY - 0.03), ptUV(p1UMid, p1VS, p1RidgeY - 0.03), 0.14, 0.16, lintelWoodMat);
    addBeam3D(group, ptUV(p1UE, p1VN, p1RoofY(p1UE) - 0.05), ptUV(p1UE, p1VS, p1RoofY(p1UE) - 0.05), 0.10, 0.14, lintelWoodMat);
    addBeam3D(group, ptUV(p1UW, p1VN, p1RoofY(p1UW) - 0.05), ptUV(p1UW, p1VS, p1RoofY(p1UW) - 0.05), 0.10, 0.14, lintelWoodMat);
  }

  // =========================================================================
  // TERRACED SOUTH / EAST ESPLANADE, PATIO, GRAVEL FORECOURT, LAWNS & WALNUT
  // =========================================================================
  const flagPatioMat = cloneTiledMat(materials.c33Flagstone, 2.6, 2.8);
  const flagWalkMat = cloneTiledMat(materials.c33Flagstone, 2.8, 1.0);
  const gravelMat = cloneTiledMat(materials.c33Gravel, 4.2, 2.6);
  const lawnEastMat = cloneTiledMat(materials.c33Lawn, 3.0, 4.0);
  const lawnWestMat = cloneTiledMat(materials.c33Lawn, 1.2, 1.4);

  // Stone retaining wall skirts buried deeply into the North/East/West slopes
  addUVBox(group, -6.6, 0.5, 1.6, 9.6, 17.2, floorY - 0.12, stoneMat, true, true);
  // Pale dressed stone coping rim along outer North & East patio wall edge (reads cleanly from North road)
  addUVBox(group, -6.72, 0.15, 1.48, 1.84, floorY - 0.14, floorY + 0.02, trimStoneMat, true, true);
  addUVBox(group, -6.72, -6.42, 1.48, 9.62, floorY - 0.14, floorY + 0.02, trimStoneMat, true, true);

  addUVBox(group, 0.4, 11.0, 6.8, 10.4, 19.2, floorY - 0.12, stoneMat, true, true);
  addUVBox(group, -14.8, -6.6, 4.2, 15.4, 18.2, floorY - 0.12, stoneMat, true, true);

  // Raised crushed-gravel stone retaining step (~0.35 m above patio) + pale stone curb
  addUVBox(group, -6.8, 3.4, 9.5, 15.4, 20.5, gravelY - 0.04, stoneMat, true, true);
  addUVBox(group, -6.86, 3.46, 9.42, 9.62, floorY - 0.04, gravelY + 0.02, trimStoneMat, true, true);
  addUVBox(group, 3.28, 3.48, 9.42, 15.42, floorY - 0.04, gravelY + 0.02, trimStoneMat, true, true);
  addUVBox(group, -6.88, -6.68, 9.42, 15.42, floorY - 0.04, gravelY + 0.02, trimStoneMat, true, true);

  // Finished top surfaces
  addUVBox(group, -6.6, 0.5, 1.6, 9.6, floorY - 0.12, floorY, flagPatioMat, false, true);
  addUVBox(group, 0.4, 8.2, 6.8, 9.6, floorY - 0.12, floorY, flagWalkMat, false, true);
  addUVBox(group, -6.8, 3.4, 9.5, 15.4, gravelY - 0.04, gravelY, gravelMat, false, true);
  addUVBox(group, -14.8, -6.7, 4.2, 15.4, floorY - 0.12, floorY, lawnEastMat, false, true);
  addUVBox(group, 8.1, 11.0, 6.8, 10.4, floorY - 0.12, floorY, lawnWestMat, false, true);

  // Wooden half-barrel planters (4 on gravel forecourt + 1 near SE house corner)
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.9 });
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x3f3023, roughness: 0.98 });
  for (const [pu, pv] of [
    [2.2, 12.6],
    [0.1, 12.1],
    [-1.1, 12.1],
    [-3.4, 11.2],
  ]) {
    const [bx, , bz] = ptUV(pu, pv, 0);
    addHalfBarrelPlanter(group, bx, gravelY, bz, materials, leafMat, soilMat, 0.95);
  }
  {
    const [bx, , bz] = ptUV(-0.6, 8.2, 0);
    addHalfBarrelPlanter(group, bx, floorY, bz, materials, leafMat, soilMat, 1.45);
  }

  // Wicker patio lounge set on East flagstone patio (u=-3.9, v=6.8)
  const [tx, , tz] = ptUV(-3.9, 6.8, 0);
  const patSet = new THREE.Group();
  patSet.position.set(tx, floorY, tz);
  patSet.rotation.y = boxYaw;
  const tblTop = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.05, 12), ironMat);
  tblTop.position.y = 0.68;
  tblTop.castShadow = true;
  patSet.add(tblTop);
  const tblLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 0.66, 8), ironMat);
  tblLeg.position.y = 0.33;
  patSet.add(tblLeg);
  // 2-seat woven wicker loveseat facing the house/North (-Z = North in boxYaw)
  const sofa = new THREE.Group();
  sofa.position.set(0, 0, 1.02);
  addBox(sofa, 1.18, 0.09, 0.56, materials.c33Wicker, 0, 0.41, 0, true, true);
  addBox(sofa, 1.18, 0.48, 0.09, materials.c33Wicker, 0, 0.66, 0.24, true, true);
  addBox(sofa, 0.09, 0.42, 0.54, materials.c33Wicker, -0.56, 0.21, 0, true);
  addBox(sofa, 0.09, 0.42, 0.54, materials.c33Wicker, 0.56, 0.21, 0, true);
  patSet.add(sofa);
  // 2 flanking wicker armchairs
  for (const [ax, az, rotY] of [
    [-1.08, -0.25, Math.PI * 0.42],
    [1.08, -0.25, -Math.PI * 0.42],
  ]) {
    const ch = new THREE.Group();
    ch.position.set(ax, 0, az);
    ch.rotation.y = rotY;
    addBox(ch, 0.56, 0.08, 0.54, materials.c33Wicker, 0, 0.42, 0, true, true);
    addBox(ch, 0.56, 0.46, 0.08, materials.c33Wicker, 0, 0.66, -0.23, true, true);
    addBox(ch, 0.08, 0.4, 0.5, materials.c33Wicker, -0.25, 0.2, 0, true);
    addBox(ch, 0.08, 0.4, 0.5, materials.c33Wicker, 0.25, 0.2, 0, true);
    patSet.add(ch);
  }
  group.add(patSet);

  // Curved row of 11 pale grey rounded river boulders across East lawn
  const boulderMat = new THREE.MeshStandardMaterial({ color: 0xb7b8b3, roughness: 0.9 });
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const bu = -6.9 - t * 6.7;
    const bv = 9.6 + t * 4.9 + Math.sin(t * Math.PI) * 0.45;
    const [rx, , rz] = ptUV(bu, bv, 0);
    const rad = 0.16 + (i % 3) * 0.04;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), boulderMat);
    rock.scale.set(1.22, 0.66, 0.94);
    rock.position.set(rx, floorY + rad * 0.42, rz);
    rock.rotation.set(i * 0.35, i * 1.1, 0.1);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }

  // Dark metal vertical-picket fence along North patio rim (v=1.68, u=-6.55..0.05)
  addUVBox(group, -6.55, 0.05, 1.65, 1.71, floorY + 0.89, floorY + 0.94, darkMetalFenceMat, true);
  addUVBox(group, -6.55, 0.05, 1.65, 1.71, floorY + 0.18, floorY + 0.23, darkMetalFenceMat);
  for (let fu = -6.50; fu <= 0.05; fu += 0.35) {
    addUVBox(group, fu - 0.02, fu + 0.02, 1.65, 1.71, floorY, floorY + 0.96, darkMetalFenceMat);
  }
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [ptUV2D(-6.6, 1.56), ptUV2D(0.1, 1.56), ptUV2D(0.1, 1.80), ptUV2D(-6.6, 1.80)],
    holes: [],
  }, { jumpable: true });

  // Rustic 2-rail wooden post-and-rail fence along North-East lawn rim & East edge
  for (const ry of [0.46, 0.92]) {
    addUVBox(group, -14.6, -6.55, 4.24, 4.32, floorY + ry - 0.04, floorY + ry + 0.04, woodFenceMat, true);
    addUVBox(group, -14.69, -14.61, 4.28, 10.5, floorY + ry - 0.04, floorY + ry + 0.04, woodFenceMat, true);
  }
  for (let fu = -14.6; fu <= -6.55; fu += 1.61) {
    addUVBox(group, fu - 0.06, fu + 0.06, 4.22, 4.34, floorY - 0.1, floorY + 1.04, woodFenceMat, true);
  }
  for (let fv = 5.8; fv <= 10.51; fv += 1.56) {
    addUVBox(group, -14.71, -14.59, fv - 0.06, fv + 0.06, floorY - 0.1, floorY + 1.04, woodFenceMat, true);
  }
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [ptUV2D(-14.75, 4.16), ptUV2D(-6.5, 4.16), ptUV2D(-6.5, 4.4), ptUV2D(-14.75, 4.4)],
    holes: [],
  }, { jumpable: true });
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [ptUV2D(-14.78, 4.2), ptUV2D(-14.52, 4.2), ptUV2D(-14.52, 10.55), ptUV2D(-14.78, 10.55)],
    holes: [],
  }, { jumpable: true });

  // Decorative black wrought-iron fence & ball-finial gate post on SW approach (leaving u=3.5..6.2 open!)
  addUVBox(group, 6.2, 10.8, 10.07, 10.13, floorY + 0.87, floorY + 0.92, ironMat, true);
  addUVBox(group, 6.2, 10.8, 10.07, 10.13, floorY + 0.22, floorY + 0.26, ironMat);
  for (const pu of [6.2, 10.8]) {
    addUVBox(group, pu - 0.045, pu + 0.045, 10.055, 10.145, floorY, floorY + 1.02, ironMat, true);
    const [fx, , fz] = ptUV(pu, 10.1, 0);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), ironMat);
    finial.position.set(fx, floorY + 1.06, fz);
    group.add(finial);
  }
  for (let fu = 6.46; fu < 10.75; fu += 0.26) {
    addUVBox(group, fu - 0.015, fu + 0.015, 10.085, 10.115, floorY, floorY + 0.93, ironMat);
    const [px, , pz] = ptUV(fu, 10.1, 0);
    const bead = new THREE.Mesh(new THREE.OctahedronGeometry(0.036, 0), ironMat);
    bead.position.set(px, floorY + 0.56, pz);
    group.add(bead);
  }
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [ptUV2D(6.15, 9.98), ptUV2D(10.85, 9.98), ptUV2D(10.85, 10.22), ptUV2D(6.15, 10.22)],
    holes: [],
  }, { jumpable: true });

  // Giant Green Walnut Tree (nogal) outside NE patio & wooden fence corner
  const [wtX, , wtZ] = ptUV(-7.2, 2.0, 0);
  const wtBase = Math.min(getElevation(wtX, wtZ), floorY - 0.6);
  const walnut = new THREE.Group();
  walnut.position.set(wtX, wtBase, wtZ);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.62, 4.4, 9), materials.c33Bark);
  trunk.position.y = 2.2;
  trunk.castShadow = true;
  walnut.add(trunk);
  for (const [bx, bz, rx, rz, len] of [
    [-1.0, 0.5, 0.35, 0.52, 3.2],
    [0.95, -0.4, -0.32, -0.48, 3.1],
    [0.25, 0.95, 0.52, -0.18, 2.9],
    [-0.35, -0.85, -0.46, 0.25, 2.8],
  ]) {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.26, len, 7), materials.c33Bark);
    br.position.set(bx * 0.65, 4.4, bz * 0.65);
    br.rotation.set(rx, 0, rz);
    br.castShadow = true;
    walnut.add(br);
  }
  const canopyLightMat = new THREE.MeshStandardMaterial({ color: 0x4f8431, roughness: 0.9 });
  const topOffset = Math.max(0, floorY - wtBase);
  for (const [ox, oy, oz, rad, light] of [
    [0.0, topOffset + 6.4, 0.0, 3.2, false],
    [-2.1, topOffset + 5.6, 1.1, 2.3, false],
    [2.0, topOffset + 5.8, -0.9, 2.4, true],
    [0.6, topOffset + 8.1, 0.6, 2.2, true],
    [-1.2, topOffset + 7.6, -1.1, 2.1, true],
    [1.6, topOffset + 5.0, 1.5, 1.9, false],
    [-1.7, topOffset + 4.9, -1.6, 1.85, false],
    [-0.2, topOffset + 9.2, 0.1, 1.5, true],
  ]) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rad, 1), light ? canopyLightMat : materials.c33WalnutLeaf);
    puff.scale.set(1.08, 0.88, 1.04);
    puff.position.set(ox, oy, oz);
    puff.castShadow = true;
    puff.receiveShadow = true;
    walnut.add(puff);
  }
  group.add(walnut);

  // Low leafy green hedge clusters hugging NE wooden fence & walnut base (image_3.png)
  for (let i = 0; i < 6; i++) {
    const hu = -7.8 - i * 1.12;
    const hv = 4.65 + (i % 2) * 0.25;
    const [hx, , hz] = ptUV(hu, hv, 0);
    const bush = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.75 + (i % 3) * 0.14, 1),
      i % 2 === 0 ? materials.c33WalnutLeaf : canopyLightMat
    );
    bush.scale.set(1.25, 0.82, 0.92);
    bush.position.set(hx, floorY + 0.52, hz);
    bush.castShadow = true;
    bush.receiveShadow = true;
    group.add(bush);
  }

  // Register walkable terrace surfaces (open entry approach at u=3.5..6.2!)
  walkSurfaces.push(
    makeWalkQuad(
      [ptUV2D(-6.6, 1.6), ptUV2D(0.5, 1.6), ptUV2D(0.5, 9.6), ptUV2D(-6.6, 9.6)],
      () => floorY
    ),
    makeWalkQuad(
      [ptUV2D(0.4, 6.8), ptUV2D(11.0, 6.8), ptUV2D(11.0, 10.4), ptUV2D(0.4, 10.4)],
      () => floorY
    ),
    makeWalkQuad(
      [ptUV2D(-14.8, 4.2), ptUV2D(-6.6, 4.2), ptUV2D(-6.6, 15.4), ptUV2D(-14.8, 15.4)],
      () => floorY
    ),
    makeWalkQuad(
      [ptUV2D(-6.8, 9.5), ptUV2D(3.4, 9.5), ptUV2D(3.4, 15.4), ptUV2D(-6.8, 15.4)],
      () => gravelY
    )
  );

  const focusPos = ptUV(-3.0, 17.5, 0);
  const focusLook = ptUV(2.0, 6.5, 0);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 33.2,
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: Number(focusPos[0].toFixed(2)),
      z: Number(focusPos[2].toFixed(2)),
      lookX: Number(focusLook[0].toFixed(2)),
      lookZ: Number(focusLook[2].toFixed(2)),
      pitch: 0.04,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (caliza miel-gris, teja clara crema-arena, balcones gemelos, espantabrujas y terraza Sur/Este con grava, patio empedrado y nogal)',
  };
}
