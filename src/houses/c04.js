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
 * Adds a double-sided quad wall between pA and pB spanning [yA0..yA1] and [yB0..yB1]
 * with meter-scaled UVs.
 */
function addWallQuadRange(parent, pA, pB, yA0, yB0, yA1, yB1, mat, tileU = 3.2, tileV = 3.1) {
  const lenU = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1;
  const uMax = lenU / tileU;
  const vA = Math.abs(yA1 - yA0) / tileV;
  const vB = Math.abs(yB1 - yB0) / tileV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        pA[0], yA0, pA[1],
        pB[0], yB0, pB[1],
        pB[0], yB1, pB[1],
        pA[0], yA0, pA[1],
        pB[0], yB1, pB[1],
        pA[0], yA1, pA[1],
      ],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vB, 0, 0, uMax, vB, 0, vA], 2)
  );
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Adds a double-sided roof quad with meter-scaled UVs (u along a->bPt, v along a->d).
 */
function addRoofQuad(parent, a, bPt, c, d, mat, tileU = 2.8, tileV = 2.4) {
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
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Adds a 3D beam between two [x, y, z] endpoints.
 */
function addBeam3D(parent, pA, pB, thickW, thickH, mat) {
  const vA = new THREE.Vector3(...pA);
  const vB = new THREE.Vector3(...pB);
  const dir = new THREE.Vector3().subVectors(vB, vA);
  const len = dir.length();
  if (len < 0.01) return null;
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, thickH, thickW), mat);
  m.position.copy(vA).add(vB).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Borda / Cobertizo C-04 (C/ Única, nº 25, ref. 0368607YN4060N):
 * - Low grey Pyrenean rubble-stone cobertizo adjoining Casa C-08 on the right side of the plaza.
 * - Dry-stone retaining terrace projecting West, elevated double rustic weathered wooden barn door
 *   with thick rough horizontal timber lintel, iron hinges/latch, and pitched stone losa gable roof.
 * - Zero aerial electric cables and zero grass/weeds.
 */
export function buildHouseC04(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  const part = b.parts[0];
  const ext = part.exterior;
  // ext = [[17.68,10.23], [18.31,6.74], [24.99,8.49], [24.3,12.4]]
  const sw = ext[0];
  const nw = ext[1];
  const ne = ext[2];
  const se = ext[3];

  const minG = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
  const baseY = minG - 3.6;
  const yEave = 15.40;
  const yRidge = 16.65;
  const yTerrace = 13.55;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c08DarkRubbleStone.map,
    bumpMap: materials.c08DarkRubbleStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.93,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const losaRoofMat = createRoofMaterial(materials.c27LosaRoof, 1.0, 1.0);
  losaRoofMat.side = THREE.DoubleSide;

  registerCollisionPoly(collisionPolys, b.id, part);

  // Build 4 stone walls up to eave height
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    addWallQuadRange(group, p1, p2, baseY, baseY, yEave, yEave, stoneMat, 3.2, 3.1);
  }

  // Triangular stone gables on West (e0: sw -> nw) and East (e2: ne -> se)
  const wMid = [(sw[0] + nw[0]) * 0.5, (sw[1] + nw[1]) * 0.5];
  const eMid = [(ne[0] + se[0]) * 0.5, (ne[1] + se[1]) * 0.5];
  const addGableTri = (pA, pB, pApex) => {
    const geo = new THREE.BufferGeometry();
    const len = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1;
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [pA[0], yEave, pA[1], pB[0], yEave, pB[1], pApex[0], yRidge, pApex[1]],
        3
      )
    );
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, len / 3.2, 0, len / 6.4, (yRidge - yEave) / 3.1], 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, stoneMat);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  };
  addGableTri(sw, nw, wMid);
  addGableTri(ne, se, eMid);

  // Clean 2-slope pitched stone losa roof with 0.38 m overhang & timber ridge cap
  const wLen = Math.hypot(nw[0] - sw[0], nw[1] - sw[1]) || 1;
  const wNx = (nw[1] - sw[1]) / wLen; // West outward (-0.98)
  const wNz = -(nw[0] - sw[0]) / wLen; // (-0.18)
  const nLen = Math.hypot(ne[0] - nw[0], ne[1] - nw[1]) || 1;
  const nNx = (ne[1] - nw[1]) / nLen; // North outward (+0.25)
  const nNz = -(ne[0] - nw[0]) / nLen; // (-0.97)
  const ov = 0.38;
  const rNW = [nw[0] + wNx * ov + nNx * ov, yEave - 0.14, nw[1] + wNz * ov + nNz * ov];
  const rNE = [ne[0] - wNx * ov + nNx * ov, yEave - 0.14, ne[1] - wNz * ov + nNz * ov];
  const rSW = [sw[0] + wNx * ov - nNx * ov, yEave - 0.14, sw[1] + wNz * ov - nNz * ov];
  const rSE = [se[0] - wNx * ov - nNx * ov, yEave - 0.14, se[1] - wNz * ov - nNz * ov];
  const rW = [wMid[0] + wNx * ov, yRidge + 0.04, wMid[1] + wNz * ov];
  const rE = [eMid[0] - wNx * ov, yRidge + 0.04, eMid[1] - wNz * ov];
  addRoofQuad(group, rNW, rNE, rE, rW, losaRoofMat, 2.8, 2.4);
  addRoofQuad(group, rSE, rSW, rW, rE, losaRoofMat, 2.8, 2.4);
  addBeam3D(group, rW, rE, 0.14, 0.14, materials.darkTimber);

  // Register clickable faces & decorate West plaza facade (e0)
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / (edgeLen || 1);
    const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const isMain = i === 0;
    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey: `${part.id}_e${i}`, isFacadeDetail: true, isMainDetail: isMain };

    if (isMain) {
      // West plaza facade e0 (s=0 North [18.31,6.74] next to C-08, s=1 South [17.68,10.23])
      const placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
      const terW = edgeLen * 0.96;
      const terD = 0.95;
      const terH = yTerrace - 0.06 - baseY;
      // Clean dry-stone retaining terrace projecting West (zero grass/weeds)
      const terGrp = placer.placeOnFacade(0.50, baseY + terH * 0.5, terD * 0.5);
      addBox(terGrp, terW, terH, terD, stoneMat, 0, 0, 0, true, true);
      const terCap = placer.placeOnFacade(0.50, yTerrace - 0.03, terD * 0.5 + 0.02);
      addBox(terCap, terW + 0.06, 0.07, terD + 0.06, materials.c08PlinthStone, 0, 0, 0, true, true);
      decGroup.add(terGrp, terCap);

      // Register compact collision polygon for the projecting stone terrace
      const t0 = placer.placeOnFacade(0.02, 0, 0).position;
      const t1 = placer.placeOnFacade(0.98, 0, 0).position;
      const t2 = placer.placeOnFacade(0.98, 0, terD).position;
      const t3 = placer.placeOnFacade(0.02, 0, terD).position;
      registerCollisionPoly(collisionPolys, b.id, {
        exterior: [
          [t0.x, t0.z],
          [t1.x, t1.z],
          [t2.x, t2.z],
          [t3.x, t3.z],
        ],
        holes: [],
      });

      // Elevated double rustic weathered wooden barn door seated on yTerrace
      const dW = 1.56;
      const dH = 1.65;
      const dHolder = placer.placeOnFacade(0.50, yTerrace + dH * 0.5, 0.02);
      addBox(dHolder, dW + 0.16, dH + 0.08, 0.08, materials.belfryDark, 0, 0, 0.01);
      addBox(dHolder, dW, dH, 0.06, materials.c08AnnexBarnDoor, 0, 0, 0.045, true, true);
      // Center vertical meeting seam between double leaves + cross-braces + iron hinges/latch
      addBox(dHolder, 0.03, dH - 0.02, 0.025, materials.belfryDark, 0, 0, 0.08);
      for (const cy of [-0.52, 0.52]) {
        addBox(dHolder, dW - 0.08, 0.09, 0.028, materials.darkTimber, 0, cy, 0.08);
      }
      for (const [hx, hy] of [[-0.62, 0.52], [-0.62, -0.52], [0.62, 0.52], [0.62, -0.52]]) {
        addBox(dHolder, 0.28, 0.045, 0.02, materials.iron, hx, hy, 0.098);
      }
      addBox(dHolder, 0.12, 0.04, 0.025, materials.iron, -0.06, 0.04, 0.10);
      decGroup.add(dHolder);

      // Thick rough weathered horizontal timber lintel beam above the door
      const lintH = placer.placeOnFacade(0.50, 15.26, 0.06);
      addBox(lintH, 2.16, 0.18, 0.22, materials.darkTimber, 0, 0, 0, true);
      decGroup.add(lintH);
    }

    group.add(decGroup);

    const wGeo = buildWallQuad(p1, p2, baseY, yEave, 3.2, false);
    const mesh = new THREE.Mesh(
      wGeo,
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
    );
    mesh.userData = { buildingId: b.id, wallKey: `${part.id}_e${i}`, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, yEave, 3.2, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.05, 0, nz * 0.05);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey: `${part.id}_e${i}`, isPhotoOverlay: true };
    group.add(photoOverlay);

    const info = {
      wallKey: `${part.id}_e${i}`,
      label: isMain
        ? 'Cobertizo de piedra y portón (C/ Única, nº 25) · 3,6 m'
        : getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: yEave - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(`${part.id}_e${i}`, info);
    if (isMain) mainFacadeInfo = info;
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: yRidge + 0.4,
    lanternRefs: [],
    customFocus: {
      x: 11.5,
      z: 4.5,
      lookX: 18.0,
      lookZ: 8.5,
      pitch: 0.10,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (C/ Única, nº 25: cobertizo de mampostería gris con cubierta de losa, zócalo en terraza de piedra y portón elevado de madera)',
  };
}
