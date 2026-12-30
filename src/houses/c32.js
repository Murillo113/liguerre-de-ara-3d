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
 * Adds a double-sided roof slope quad with metric UVs (u along a->bPt, v along a->d).
 */
function addRoofSlopeQuad(parent, a, bPt, c, d, mat, tileU = 2.8, tileV = 2.4) {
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
 * Builds a recessed Sobrarbe opening with dark backing, stone reveals,
 * dark chocolate-brown horizontal-slat roller shutter, chunky rough-hewn timber lintel,
 * and pale cut-stone sill.
 */
function addC32Opening(placer, decGroup, s, centerY, w, h, materials, opts = {}) {
  const {
    lintelH = 0.16,
    lintelOver = 0.15,
    isBalcony = false,
  } = opts;
  const holder = placer.placeOnFacade(s, centerY, 0.015);
  // Dark recessed inner reveal backing
  addBox(holder, w, h, 0.05, materials.belfryDark, 0, 0, 0.012);
  // Recessed chocolate-brown horizontal-slat blind/shutter
  addBox(holder, w - 0.04, h - 0.04, 0.045, materials.c32ShutterBrown, 0, 0, 0.026);
  // Subtle stone jamb reveal cheeks framing the recess
  addBox(holder, 0.07, h, 0.085, materials.c32CutStone, -w * 0.5 - 0.01, 0, 0.026, false, true);
  addBox(holder, 0.07, h, 0.085, materials.c32CutStone, w * 0.5 + 0.01, 0, 0.026, false, true);
  // Chunky projecting rough-hewn dark timber lintel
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
    // Projecting pale stone balcony sill slab
    const sillW = w + 0.24;
    addBox(holder, sillW, 0.11, 0.28, materials.c32CutStone, 0, -h * 0.5 - 0.04, 0.11, true, true);
    // Flush dark wrought-iron balcony railing (1.48 m wide x 1.00 m tall, projecting 0.18 m outward)
    const railW = w + 0.08;
    const railH = 1.00;
    const railBot = -h * 0.5 + 0.015;
    const railZ = 0.19;
    addBox(holder, railW, 0.04, 0.04, materials.iron, 0, railBot + railH, railZ, true);
    addBox(holder, railW, 0.032, 0.032, materials.iron, 0, railBot + 0.08, railZ, false);
    // Side return bars anchored into stone jambs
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
    // Pale cut-stone window sill projecting outward
    addBox(holder, w + 0.16, 0.075, 0.17, materials.c32CutStone, 0, -h * 0.5 - 0.03, 0.055, true, true);
  }

  decGroup.add(holder);
}

/**
 * Builds the pale cylindrical Sobrarbe stone "espantabrujas" chimney with dark recessed
 * lattice vent collar, projecting circular slate cap, and conical stone finial spire.
 */
function addC32EspantabrujasChimney(parent, x, baseY, z, topSpireY, materials) {
  const ch = new THREE.Group();
  ch.position.set(x, 0, z);
  const capY = topSpireY - 0.62;
  const shaftH = Math.max(1.2, capY - 0.24 - baseY);

  // Tapered pale lime-plastered stone cylindrical shaft buried cleanly into roof slope
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.31, shaftH, 14),
    materials.c32ChimneyPlaster
  );
  shaft.position.y = baseY + shaftH * 0.5;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  ch.add(shaft);

  // Subtle base ring right beneath smoke-vent collar
  const neckRing = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.07, 14), materials.c32CutStone);
  neckRing.position.y = capY - 0.25;
  ch.add(neckRing);

  // Recessed dark smoke-vent collar
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.20, 0.23, 12), materials.belfryDark);
  collar.position.y = capY - 0.12;
  ch.add(collar);

  // 6 slender vertical stone struts framing the collar vents
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.05), materials.c32CutStone);
    strut.position.set(Math.cos(ang) * 0.22, capY - 0.12, Math.sin(ang) * 0.22);
    strut.rotation.y = -ang;
    ch.add(strut);
  }

  // Projecting circular dark slate cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.09, 14), materials.c32TimberLintel);
  cap.position.y = capY + 0.02;
  cap.castShadow = true;
  ch.add(cap);

  const capCrown = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.42, 0.12, 14), materials.c32ChimneyPlaster);
  capCrown.position.y = capY + 0.12;
  capCrown.castShadow = true;
  ch.add(capCrown);

  // Pale conical espantabrujas finial spire reaching topSpireY
  const spireH = Math.max(0.32, topSpireY - (capY + 0.16));
  const spire = new THREE.Mesh(new THREE.ConeGeometry(0.12, spireH, 10), materials.c32ChimneyPlaster);
  spire.position.y = capY + 0.16 + spireH * 0.5;
  spire.castShadow = true;
  ch.add(spire);

  parent.add(ch);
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
 * Borda / Casa C-32 (C/ Única, nº 4A, ref. 22152B00500381):
 * - Volumen principal de 3 plantas (part2) en mampostería gris-beige del Sobrarbe con
 *   cubierta a dos aguas orientada Norte-Sur y hastial Norte continuo de 6 huecos
 *   (sin puertas en planta baja, balcón de forja en 1ª planta, persianas marrones y
 *   dinteles de madera oscura), bajante metálica derecha y chimenea espantabrujas.
 * - Muro/ala baja de piedra con albardilla plana a la izquierda (Este) y cobertizo part3.
 * - Borda agrícola de 1 planta (part1) cuesta arriba al SO asomando tras la esquina NO.
 */
export function buildHouseC32(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2')) || b.parts[0];
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c32Stone.map,
    bumpMap: materials.c32Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.93,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const clayRoofMat = createRoofMaterial(materials.c32ClayRoof, 1.0, 1.0);
  clayRoofMat.side = THREE.DoubleSide;

  // --- PART 2: MAIN 3-STORY HOUSE (NORTH GABLE FACADE e0) ---
  const p2Ext = part2.exterior;
  const fp1 = p2Ext[0]; // [-115.49, 47.24] NW corner (viewer's RIGHT, s=1)
  const fp2 = p2Ext[1]; // [-108.33, 50.17] NE corner (viewer's LEFT, s=0)
  const flen = Math.hypot(fp1[0] - fp2[0], fp1[1] - fp2[1]);
  const ux = (fp1[0] - fp2[0]) / flen; // East -> West (-0.9255)
  const uz = (fp1[1] - fp2[1]) / flen; // (-0.3787)
  const fnx = (fp2[1] - fp1[1]) / flen; // Outward North (+0.3787)
  const fnz = -(fp2[0] - fp1[0]) / flen; // (-0.9255)
  const vx = -fnx; // Inward South along ridge (-0.3787)
  const vz = -fnz; // (+0.9255)

  const ptUV = (u, v, y) => [
    fp2[0] + u * ux + v * vx,
    y,
    fp2[1] + u * uz + v * vz,
  ];
  const ptUV2D = (u, v) => [fp2[0] + u * ux + v * vx, fp2[1] + u * uz + v * vz];
  const toU = (p) => (p[0] - fp2[0]) * ux + (p[1] - fp2[1]) * uz;

  const baseY = 15.2; // Buried cleanly beneath lowest NW front corner (18.90 m)
  const eaveY = 27.85;
  const ridgeY = 29.80;
  const uRidge = flen * 0.5; // 3.868 m
  const slope = (ridgeY - eaveY) / uRidge; // 0.504
  const roofPlaneY = (u) => ridgeY - Math.abs(u - uRidge) * slope;

  registerCollisionPoly(collisionPolys, b.id, part2);

  // Seamless pentagonal North gable wall (e0: fp1 -> fp2) with continuous metric planar UVs
  const peakN = ptUV2D(uRidge, 0);
  const tileM = 3.4;
  const gableVerts = [
    fp1[0], baseY, fp1[1],
    fp1[0], eaveY, fp1[1],
    peakN[0], ridgeY, peakN[1],
    fp1[0], baseY, fp1[1],
    peakN[0], ridgeY, peakN[1],
    fp2[0], eaveY, fp2[1],
    fp1[0], baseY, fp1[1],
    fp2[0], eaveY, fp2[1],
    fp2[0], baseY, fp2[1],
  ];
  const gableUVs = [
    flen / tileM, 0,
    flen / tileM, (eaveY - baseY) / tileM,
    uRidge / tileM, (ridgeY - baseY) / tileM,
    flen / tileM, 0,
    uRidge / tileM, (ridgeY - baseY) / tileM,
    0, (eaveY - baseY) / tileM,
    flen / tileM, 0,
    0, (eaveY - baseY) / tileM,
    0, 0,
  ];
  const northGeo = new THREE.BufferGeometry();
  northGeo.setAttribute('position', new THREE.Float32BufferAttribute(gableVerts, 3));
  northGeo.setAttribute('uv', new THREE.Float32BufferAttribute(gableUVs, 2));
  northGeo.computeVertexNormals();
  const northMesh = new THREE.Mesh(northGeo, stoneMat);
  northMesh.castShadow = true;
  northMesh.receiveShadow = true;
  group.add(northMesh);

  const frontG = getElevation((fp1[0] + fp2[0]) * 0.5, (fp1[1] + fp2[1]) * 0.5);
  mainFacadeInfo = registerWallMeta(
    group,
    clickableMeshes,
    wallsMap,
    b.id,
    `${part2.id}_e0`,
    northMesh,
    fp1,
    fp2,
    frontG - 0.15,
    eaveY,
    `Fachada principal (Norte) · ${flen.toFixed(1).replace('.', ',')} m`,
    true
  );

  // Remaining walls of part2 meeting roof slopes cleanly (split e5 at South ridge peak)
  for (let i = 1; i < p2Ext.length; i++) {
    const p1 = p2Ext[i];
    const p2 = p2Ext[(i + 1) % p2Ext.length];
    const u1 = toU(p1);
    const u2 = toU(p2);
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    if (edgeLen < 0.05) continue;
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midG = getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5);

    let wallMesh;
    if (i === 5 && u1 < uRidge && u2 > uRidge) {
      const tPeak = (uRidge - u1) / (u2 - u1);
      const peakS = [p1[0] + (p2[0] - p1[0]) * tPeak, p1[1] + (p2[1] - p1[1]) * tPeak];
      const mA = addTrapezoidWall(group, p1, peakS, baseY, baseY, roofPlaneY(u1) - 0.02, ridgeY - 0.02, stoneMat, tileM, 0);
      addTrapezoidWall(group, peakS, p2, baseY, baseY, ridgeY - 0.02, roofPlaneY(u2) - 0.02, stoneMat, tileM, edgeLen * tPeak);
      wallMesh = mA;
    } else {
      wallMesh = addTrapezoidWall(group, p1, p2, baseY, baseY, roofPlaneY(u1) - 0.02, roofPlaneY(u2) - 0.02, stoneMat, tileM, 0);
    }
    registerWallMeta(
      group,
      clickableMeshes,
      wallsMap,
      b.id,
      `${part2.id}_e${i}`,
      wallMesh,
      p1,
      p2,
      midG - 0.15,
      Math.max(roofPlaneY(u1), roofPlaneY(u2)),
      getCardinalLabel(nx, nz, edgeLen),
      false
    );
  }

  // North Gable Roof (ridge N-S, overhanging front/back 0.36 m & eaves >= 0.42 m)
  const vFront = -0.36;
  const vBack = 7.36;
  const uEast = -0.52;
  const uWest = 8.36;
  const rEN = ptUV(uEast, vFront, roofPlaneY(uEast));
  const rES = ptUV(uEast, vBack, roofPlaneY(uEast));
  const rWN = ptUV(uWest, vFront, roofPlaneY(uWest));
  const rWS = ptUV(uWest, vBack, roofPlaneY(uWest));
  const rCN = ptUV(uRidge, vFront, ridgeY);
  const rCS = ptUV(uRidge, vBack, ridgeY);
  addRoofSlopeQuad(group, rEN, rCN, rCS, rES, clayRoofMat, 2.7, 2.5);
  addRoofSlopeQuad(group, rCN, rWN, rWS, rCS, clayRoofMat, 2.7, 2.5);

  // Timber ridge beam & dark verge bargeboards underneath North gable overhang
  addBeam3D(group, ptUV(uRidge, vFront, ridgeY - 0.04), ptUV(uRidge, vBack, ridgeY - 0.04), 0.16, 0.18, materials.c32TimberLintel);
  addBeam3D(group, ptUV(uEast, vFront + 0.06, roofPlaneY(uEast) - 0.07), ptUV(uRidge, vFront + 0.06, ridgeY - 0.07), 0.12, 0.14, materials.c32TimberLintel);
  addBeam3D(group, ptUV(uWest, vFront + 0.06, roofPlaneY(uWest) - 0.07), ptUV(uRidge, vFront + 0.06, ridgeY - 0.07), 0.12, 0.14, materials.c32TimberLintel);

  // Exposed dark timber purlin ends (correas) under front gable overhang
  for (const pu of [1.2, 2.5, 5.24, 6.54]) {
    addBeam3D(group, ptUV(pu, vFront + 0.02, roofPlaneY(pu) - 0.16), ptUV(pu, 0.12, roofPlaneY(pu) - 0.16), 0.12, 0.14, materials.c32TimberLintel);
  }

  // Curved terracotta/weathered clay verge cap tiles stepping cleanly up both North gable slopes
  const vergeSteps = 13;
  for (const uSide of [uEast + 0.08, uWest - 0.08]) {
    for (let k = 0; k <= vergeSteps; k++) {
      const f = k / vergeSteps;
      const ku = uSide + (uRidge - uSide) * f;
      const ky = roofPlaneY(ku) + 0.045;
      const [kx, , kz] = ptUV(ku, vFront + 0.10, ky);
      const tile = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.10, 0.36, 7, 1, false, 0, Math.PI),
        materials.c32VergeTile
      );
      tile.position.set(kx, ky, kz);
      tile.rotation.order = 'YXZ';
      tile.rotation.y = Math.atan2(fnx, fnz);
      tile.rotation.x = Math.PI / 2;
      tile.rotation.z = uSide < uRidge ? -Math.atan(slope) : Math.atan(slope);
      tile.castShadow = true;
      group.add(tile);
    }
  }
  // Ridge cap tile crowning apex
  const [ax, ay, az] = ptUV(uRidge, vFront + 0.12, ridgeY + 0.07);
  const apexCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.42, 8), materials.c32VergeTile);
  apexCap.position.set(ax, ay, az);
  apexCap.rotation.order = 'YXZ';
  apexCap.rotation.y = Math.atan2(fnx, fnz);
  apexCap.rotation.x = Math.PI / 2;
  group.add(apexCap);

  // Dark metal eaves rain gutters (West & East)
  for (const gu of [uEast + 0.04, uWest - 0.04]) {
    const gy = roofPlaneY(gu) - 0.08;
    const gut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, vBack - vFront, 8),
      materials.iron
    );
    const [gx, , gz] = ptUV(gu, (vFront + vBack) * 0.5, gy);
    gut.position.set(gx, gy, gz);
    gut.rotation.order = 'YXZ';
    gut.rotation.y = Math.atan2(vx, vz);
    gut.rotation.x = Math.PI / 2;
    group.add(gut);
  }

  // --- NORTH FACADE DETAILS (6 openings in 2 columns, ZERO ground-floor doors) ---
  const frontPlacer = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);
  const frontDec = mainFacadeInfo.decGroup;

  // Left column (s = 0.26)
  addC32Opening(frontPlacer, frontDec, 0.26, 21.60, 1.24, 1.20, materials, { lintelH: 0.16, lintelOver: 0.15 });
  addC32Opening(frontPlacer, frontDec, 0.26, 24.65, 0.62, 1.24, materials, { lintelH: 0.16, lintelOver: 0.14 });
  addC32Opening(frontPlacer, frontDec, 0.26, 27.45, 0.62, 1.20, materials, { lintelH: 0.16, lintelOver: 0.14 });

  // Right-center column (s = 0.642)
  addC32Opening(frontPlacer, frontDec, 0.642, 21.60, 1.20, 1.18, materials, { lintelH: 0.16, lintelOver: 0.15 });
  addC32Opening(frontPlacer, frontDec, 0.642, 24.13, 1.40, 2.24, materials, {
    lintelH: 0.18,
    lintelOver: 0.16,
    isBalcony: true,
  });
  addC32Opening(frontPlacer, frontDec, 0.642, 27.32, 1.18, 1.16, materials, { lintelH: 0.17, lintelOver: 0.15 });

  // Vertical pale zinc-grey rainwater downspout (bajante) at NW right corner (s = 0.99)
  const dsBot = 18.7;
  const dsTop = 27.65;
  const dsH = frontPlacer.placeOnFacade(0.99, (dsBot + dsTop) * 0.5, 0.085);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, dsTop - dsBot, 8), materials.c32Downspout);
  pipe.castShadow = true;
  dsH.add(pipe);
  for (const by of [19.6, 22.1, 24.8, 27.1]) {
    addBox(dsH, 0.11, 0.04, 0.10, materials.iron, 0, by - (dsBot + dsTop) * 0.5, -0.02);
  }
  frontDec.add(dsH);

  // Cylindrical Sobrarbe espantabrujas chimney slightly LEFT of ridge apex (s=0.395, v=0.55)
  const chU = 0.395 * flen;
  const chPos = ptUV(chU, 0.55, roofPlaneY(chU) - 0.35);
  addC32EspantabrujasChimney(group, chPos[0], chPos[1], chPos[2], ridgeY + 2.35, materials);

  // --- SECONDARY FACADES OF PART 2 (360° finished look) ---
  // East wall (e1) upper windows
  const e1Wall = wallsMap.get(`${part2.id}_e1`);
  if (e1Wall) {
    const e1Placer = createFacadePlacer(p2Ext[1], p2Ext[2], e1Wall.nx, e1Wall.nz, getElevation);
    addC32Opening(e1Placer, e1Wall.decGroup, 0.52, 26.25, 0.72, 1.04, materials, { lintelH: 0.14, lintelOver: 0.12 });
  }
  // West wall (e6) upper windows
  const e6Wall = wallsMap.get(`${part2.id}_e6`);
  if (e6Wall) {
    const e6Placer = createFacadePlacer(p2Ext[6], p2Ext[0], e6Wall.nx, e6Wall.nz, getElevation);
    addC32Opening(e6Placer, e6Wall.decGroup, 0.35, 25.15, 0.80, 1.08, materials, { lintelH: 0.14, lintelOver: 0.12 });
    addC32Opening(e6Placer, e6Wall.decGroup, 0.72, 25.15, 0.80, 1.08, materials, { lintelH: 0.14, lintelOver: 0.12 });
  }
  // South uphill gable wall (e5): rustic wooden entrance door + 2 upper windows
  const e5Wall = wallsMap.get(`${part2.id}_e5`);
  if (e5Wall) {
    const e5Placer = createFacadePlacer(p2Ext[5], p2Ext[6], e5Wall.nx, e5Wall.nz, getElevation);
    const doorG = e5Placer.groundAtS(0.38);
    const dH = e5Placer.placeOnFacade(0.38, Math.max(doorG, 22.45) + 1.05, 0.02);
    addBox(dH, 1.24, 0.18, 0.16, materials.c32TimberLintel, 0, 1.12, 0.05, true);
    addBox(dH, 1.02, 2.08, 0.07, materials.c32ShutterBrown, 0, 0, 0.03, true);
    addBox(dH, 0.04, 0.16, 0.04, materials.iron, 0.36, -0.05, 0.08);
    e5Wall.decGroup.add(dH);
    addC32Opening(e5Placer, e5Wall.decGroup, 0.38, 25.85, 0.86, 1.12, materials, { lintelH: 0.15, lintelOver: 0.13 });
    addC32Opening(e5Placer, e5Wall.decGroup, 0.72, 25.85, 0.86, 1.12, materials, { lintelH: 0.15, lintelOver: 0.13 });
  }

  // --- PART 3: SMALL EAST LEAN-TO SHED (3.5 m²) ---
  if (part3) {
    registerCollisionPoly(collisionPolys, b.id, part3);
    const p3Ext = part3.exterior;
    const p3BaseY = 19.0;
    const p3TopAtU = (u) => {
      // Slopes downward Eastward from 24.80 at part2 wall (u=0.38) to 24.25 at East edge (u=-0.99)
      const t = Math.max(0, Math.min(1, (0.38 - u) / 1.37));
      return 24.80 - t * 0.55;
    };
    for (let i = 0; i < p3Ext.length; i++) {
      const p1 = p3Ext[i];
      const p2 = p3Ext[(i + 1) % p3Ext.length];
      const u1 = toU(p1);
      const u2 = toU(p2);
      const m = addTrapezoidWall(group, p1, p2, p3BaseY, p3BaseY, p3TopAtU(u1) - 0.02, p3TopAtU(u2) - 0.02, stoneMat, tileM, 0);
      if (m && i !== 3) {
        const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const nx = (p2[1] - p1[1]) / (edgeLen || 1);
        const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
        const midG = getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5);
        registerWallMeta(
          group,
          clickableMeshes,
          wallsMap,
          b.id,
          `${part3.id}_e${i}`,
          m,
          p1,
          p2,
          midG - 0.15,
          Math.max(p3TopAtU(u1), p3TopAtU(u2)),
          getCardinalLabel(nx, nz, edgeLen),
          false
        );
      }
    }
    const r3NW = ptUV(-1.14, 3.08, 24.20);
    const r3NE = ptUV(0.45, 3.08, 24.83);
    const r3SE = ptUV(0.45, 6.22, 24.83);
    const r3SW = ptUV(-1.14, 6.22, 24.20);
    addRoofSlopeQuad(group, r3NW, r3NE, r3SE, r3SW, clayRoofMat, 2.5, 2.4);
  }

  // --- LEFT LOW FLAT-COPED STONE ANNEX / ENCLOSURE WING (visible on left of image_2.png) ---
  {
    const lwRing = [
      ptUV2D(-3.30, 0.45), // East-North corner
      ptUV2D(-3.30, 3.28), // East-South corner
      ptUV2D(0.15, 3.28),  // West-South corner into part2
      ptUV2D(0.15, 0.45),  // West-North corner into part2
    ];
    const lwBaseY = 17.5;
    const lwTopY = 22.96; // Aligned with 1st-floor balcony slab
    registerCollisionPoly(collisionPolys, b.id, { exterior: lwRing, holes: [] });
    for (let i = 0; i < 4; i++) {
      addTrapezoidWall(group, lwRing[i], lwRing[(i + 1) % 4], lwBaseY, lwBaseY, lwTopY, lwTopY, stoneMat, tileM, 0);
    }
    // Solid flat top stone fill + overhanging pale cut-stone coping slab
    const lwHolder = new THREE.Group();
    const lwCx = (lwRing[0][0] + lwRing[2][0]) * 0.5;
    const lwCz = (lwRing[0][1] + lwRing[2][1]) * 0.5;
    lwHolder.position.set(lwCx, lwTopY, lwCz);
    lwHolder.rotation.y = Math.atan2(fnx, fnz);
    addBox(lwHolder, 3.45, 0.14, 2.83, stoneMat, 0, -0.07, 0, false, true);
    addBox(lwHolder, 3.60, 0.11, 2.98, materials.c32CutStone, 0, 0.055, 0, true, true);
    group.add(lwHolder);
  }

  // --- PART 1: UPHILL 1-STORY AGRICULTURAL BORDA (42.8 m², peeking behind NW corner) ---
  if (part1) {
    registerCollisionPoly(collisionPolys, b.id, part1);
    const p1Ext = part1.exterior;
    const p1BaseY = 19.3;
    const p1EaveY = 25.85;
    const p1RidgeY = 27.35;
    const p1UMid = 7.33;
    const p1HalfW = 3.79;
    const p1Slope = (p1RidgeY - p1EaveY) / p1HalfW; // 0.396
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

      // Rustic dark wooden barn door on North wall (e6)
      if (i === 6) {
        const p1NPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const gY = p1NPlacer.groundAtS(0.50);
        const bdH = p1NPlacer.placeOnFacade(0.50, Math.max(gY, 22.9) + 1.0, 0.025);
        addBox(bdH, 1.38, 0.18, 0.16, materials.c32TimberLintel, 0, 1.06, 0.05, true);
        addBox(bdH, 1.18, 2.0, 0.07, materials.c32ShutterBrown, 0, 0, 0.03, true);
        addBox(bdH, 0.04, 0.16, 0.04, materials.iron, 0.42, -0.05, 0.08);
        wInfo.decGroup.add(bdH);
      }
      // Small stone-framed vent window on West wall (e3)
      if (i === 3) {
        const p1WPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        addC32Opening(p1WPlacer, wInfo.decGroup, 0.48, 24.75, 0.62, 0.72, materials, { lintelH: 0.12, lintelOver: 0.10 });
      }
    }

    // Two-slope pitched clay roof over part1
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
    addRoofSlopeQuad(group, p1EN, p1CN, p1CS, p1ES, clayRoofMat, 2.7, 2.5);
    addRoofSlopeQuad(group, p1CN, p1WN, p1WS, p1CS, clayRoofMat, 2.7, 2.5);
    addBeam3D(group, ptUV(p1UMid, p1VN, p1RidgeY - 0.03), ptUV(p1UMid, p1VS, p1RidgeY - 0.03), 0.14, 0.16, materials.c32TimberLintel);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 32.2,
    customFocus: {
      x: -105.1,
      z: 32.0,
      lookX: -111.9,
      lookZ: 48.7,
      pitch: 0.36,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (mampostería gris-beige, hastial Norte a dos aguas con 6 huecos, balcón de forja, persianas marrones, chimenea espantabrujas, muro lateral y borda trasera)',
  };
}
