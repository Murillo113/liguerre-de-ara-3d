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
 * Builds a vertical wall geometry fitted beneath the asymmetric gable roof ridge at uRidge,
 * splitting cleanly at the peak whenever an edge crosses the ridge line.
 */
function buildRoofFittedWall(p1, p2, baseY, lu1, lu2, uRidge, roofYFn, tileMeters = 3.2, fullUV = false) {
  const crossesRidge = (lu1 - uRidge) * (lu2 - uRidge) < -1e-6;
  if (!crossesRidge) {
    return buildSlopedWallSegment(p1, p2, baseY, roofYFn(lu1), roofYFn(lu2), tileMeters, fullUV, 1, 0);
  }
  const t = (uRidge - lu1) / (lu2 - lu1);
  const pm = [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
  const ym = roofYFn(uRidge);
  const y1 = roofYFn(lu1);
  const y2 = roofYFn(lu2);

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
 * Adds a recessed window with pale dressed stone surround, sill, lintel,
 * dark espresso-bronze frame, optional mullions, and dark reflective glass.
 */
function addC44Window(holder, w, h, materials, opts = {}) {
  const { mullions = 1, border = 0.12, revealD = 0.14 } = opts;
  const trim = materials.c44TrimStone;
  const frame = materials.c44DarkTimber;
  const glass = materials.c44WindowGlass;

  // Recessed dark reflective glass
  addBox(holder, w - 0.04, h - 0.04, 0.03, glass, 0, 0, 0.045);

  // Dressed pale limestone perimeter cheeks & head
  addBox(holder, border, h + border * 0.6, revealD, trim, -w * 0.5 - border * 0.5 + 0.01, 0, revealD * 0.5, true);
  addBox(holder, border, h + border * 0.6, revealD, trim, w * 0.5 + border * 0.5 - 0.01, 0, revealD * 0.5, true);
  // Stone lintel & projecting sill
  addBox(holder, w + border * 2.2, 0.14, revealD + 0.04, trim, 0, h * 0.5 + 0.07, revealD * 0.5 + 0.02, true);
  addBox(holder, w + border * 2.0, 0.10, revealD + 0.08, trim, 0, -h * 0.5 - 0.05, revealD * 0.5 + 0.04, true);

  // Dark espresso-bronze outer frame
  const f = 0.07;
  addBox(holder, w, f, 0.08, frame, 0, h * 0.5 - f * 0.5, 0.085, true);
  addBox(holder, w, f, 0.08, frame, 0, -h * 0.5 + f * 0.5, 0.085, true);
  addBox(holder, f, h, 0.08, frame, -w * 0.5 + f * 0.5, 0, 0.085, true);
  addBox(holder, f, h, 0.08, frame, w * 0.5 - f * 0.5, 0, 0.085, true);

  // Vertical mullions splitting the pane
  for (let i = 1; i <= mullions; i++) {
    const mx = -w * 0.5 + (w * i) / (mullions + 1);
    addBox(holder, 0.07, h - f, 0.08, frame, mx, 0, 0.088, true);
  }
}

/**
 * Adds a dark timber bargeboard / verge strip connecting two 3D roof rake endpoints.
 */
function addVergeStrip(parent, pA, pB, thickness, height, mat) {
  const dx = pB[0] - pA[0];
  const dy = pB[1] - pA[1];
  const dz = pB[2] - pA[2];
  const len = Math.hypot(dx, dy, dz);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, height, thickness), mat);
  mesh.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5 - height * 0.3, (pA[2] + pB[2]) * 0.5);
  const horiz = Math.hypot(dx, dz);
  mesh.rotation.order = 'YXZ';
  mesh.rotation.y = Math.atan2(-dz, dx);
  mesh.rotation.z = Math.atan2(dy, horiz);
  mesh.castShadow = true;
  parent.add(mesh);
}

/**
 * Casa C-44 (SIGPAC-Norte-1):
 * vivienda de piedra clara pirenaica con cubierta asimétrica a dos aguas de teja clara
 * prolongada hacia el Oeste (faldón catslide), y fachada Norte acristalada contemporánea:
 * - gran ventanal pentagonal bajo la cumbrera,
 * - ventana panorámica inferior de tres hojas,
 * - hueco vertical de doble altura (puerta acristalada + ventana superior inclinada paralela al alero),
 * - portón/porche de madera cálida en el ala baja derecha,
 * - zócalo de piedra oscura y friso horizontal claro bajo la planta baja.
 */
export function buildHouseC44(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  // Catastro / SIGPAC footprint vertices
  const v0 = [35.33, -168.55]; // NE corner (viewer's LEFT on North facade)
  const v1 = [35.66, -155.95]; // SE corner
  const v2 = [24.07, -155.65]; // SW corner
  const v3 = [23.74, -168.25]; // NW corner (viewer's RIGHT on North facade)
  registerCollisionPoly(collisionPolys, b.id, { exterior: [v0, v1, v2, v3], holes: [] });

  // Local orthonormal frame anchored at v0 (NE)
  const W = Math.hypot(v3[0] - v0[0], v3[1] - v0[1]); // ~11.594 m (East -> West)
  const D = Math.hypot(v1[0] - v0[0], v1[1] - v0[1]); // ~12.604 m (North -> South)
  const ux = (v3[0] - v0[0]) / W;
  const uz = (v3[1] - v0[1]) / W;
  const vx = (v1[0] - v0[0]) / D;
  const vz = (v1[1] - v0[1]) / D;
  const toWorld = (u, v) => [v0[0] + u * ux + v * vx, v0[1] + u * uz + v * vz];
  const toLocalU = (x, z) => (x - v0[0]) * ux + (z - v0[1]) * uz;

  // Asymmetric roof profile & elevations verified against road/apron/slope heights
  const baseY = -10.5;
  const floorY = -4.90;
  const uRidge = 4.40; // ~38% from East wall matching reference photo
  const slope = 0.50;  // ~26.6 deg symmetric slope extended further West
  const ridgeY = 2.65;
  const roofY = (u) => ridgeY - Math.abs(u - uRidge) * slope;

  const ridgeRotY = Math.atan2(-vz, ux === undefined ? 0 : vx);
  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c44Stone.map,
    bumpMap: materials.c44Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    map: materials.c44PlinthStone.map,
    bumpMap: materials.c44PlinthStone.bumpMap,
    bumpScale: 0.16,
    roughness: 0.95,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const roofMat = createRoofMaterial(materials.c44Roof, 1.0, 1.0);
  roofMat.side = THREE.DoubleSide;

  // Helper to construct, register & make clickable each roof-fitted wall quad
  const addWall = (wallKey, label, pA, pB, isMain = false) => {
    const edgeLen = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]);
    const wnx = (pB[1] - pA[1]) / edgeLen;
    const wnz = -(pB[0] - pA[0]) / edgeLen;
    const lu1 = toLocalU(pA[0], pA[1]);
    const lu2 = toLocalU(pB[0], pB[1]);

    const wGeo = buildRoofFittedWall(pA, pB, baseY, lu1, lu2, uRidge, roofY, 3.2, false);
    const pGeo = buildRoofFittedWall(pA, pB, floorY - 0.15, lu1, lu2, uRidge, roofY, 3.2, true);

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
      height: (roofY(lu1) + roofY(lu2)) * 0.5 - (floorY - 0.15),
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

  // =========================================================================
  // 1. FOUR ROOF-FITTED WALLS (exact Catastro footprint & CCW outward normals)
  // =========================================================================
  const eastWall = addWall(`${b.id}_e0`, 'Cara Este · 12,6 m', v0, v1, false);
  const southWall = addWall(`${b.id}_e1`, 'Cara Sur · 11,6 m', v1, v2, false);
  const westWall = addWall(`${b.id}_e2`, 'Cara Oeste · 12,6 m', v2, v3, false);
  const northWall = addWall(`${b.id}_e3`, 'Fachada principal (Norte) · 11,6 m', v3, v0, true);

  // =========================================================================
  // 2. ASYMMETRIC GABLE ROOF (warm pale sand-terracotta barrel tiles)
  // =========================================================================
  const overU = 0.55;
  const overV = 0.52;
  const ptR = (u, v, yOff = 0.05) => {
    const [wx, wz] = toWorld(u, v);
    return [wx, roofY(u) + yOff, wz];
  };
  const rN = ptR(uRidge, -overV);
  const rS = ptR(uRidge, D + overV);
  const eN = ptR(-overU, -overV);
  const eS = ptR(-overU, D + overV);
  const wN = ptR(W + overU, -overV);
  const wS = ptR(W + overU, D + overV);

  const ridgeLen = D + 2 * overV;
  const uTile = ridgeLen / 2.2;
  const vEast = Math.hypot(uRidge + overU, roofY(uRidge) - roofY(-overU)) / 2.1;
  const vWest = Math.hypot(W + overU - uRidge, roofY(uRidge) - roofY(W + overU)) / 2.1;

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([
      // East slope (+East, +Up normal)
      ...rN, ...rS, ...eS,
      ...rN, ...eS, ...eN,
      // West slope (+West, +Up normal)
      ...rS, ...rN, ...wN,
      ...rS, ...wN, ...wS,
    ], 3)
  );
  roofGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([
      0, vEast, uTile, vEast, uTile, 0,
      0, vEast, uTile, 0, 0, 0,
      0, vWest, uTile, vWest, uTile, 0,
      0, vWest, uTile, 0, 0, 0,
    ], 2)
  );
  roofGeo.computeVertexNormals();
  const roofMesh = new THREE.Mesh(roofGeo, roofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Dark timber ridge cap along uRidge
  const ridgeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, ridgeLen + 0.12, 8),
    materials.c44DarkTimber
  );
  ridgeCap.rotation.z = Math.PI * 0.5;
  ridgeCap.rotation.y = ridgeRotY;
  ridgeCap.position.set((rN[0] + rS[0]) * 0.5, ridgeY + 0.09, (rN[2] + rS[2]) * 0.5);
  ridgeCap.castShadow = true;
  group.add(ridgeCap);

  // Dark timber bargeboards / verge strips along North & South gable rakes
  addVergeStrip(group, eN, rN, 0.11, 0.18, materials.c44DarkTimber);
  addVergeStrip(group, rN, wN, 0.11, 0.18, materials.c44DarkTimber);
  addVergeStrip(group, eS, rS, 0.11, 0.18, materials.c44DarkTimber);
  addVergeStrip(group, rS, wS, 0.11, 0.18, materials.c44DarkTimber);

  // Dark soffits + iron gutters along East & West eaves + NE downspout
  {
    const eastSoffY = roofY(0) - 0.10;
    const [esx, esz] = toWorld(-overU * 0.5, D * 0.5);
    const eastSof = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.07, overU + 0.06), materials.c44DarkTimber);
    eastSof.position.set(esx, eastSoffY, esz);
    eastSof.rotation.y = ridgeRotY;
    group.add(eastSof);

    const [egx, egz] = toWorld(-overU - 0.02, D * 0.5);
    const eGut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, ridgeLen, 8), materials.iron);
    eGut.rotation.z = Math.PI * 0.5;
    eGut.rotation.y = ridgeRotY;
    eGut.position.set(egx, roofY(-overU) - 0.03, egz);
    group.add(eGut);

    const westSoffY = roofY(W) - 0.10;
    const [wsx, wsz] = toWorld(W + overU * 0.5, D * 0.5);
    const westSof = new THREE.Mesh(new THREE.BoxGeometry(ridgeLen, 0.07, overU + 0.06), materials.c44DarkTimber);
    westSof.position.set(wsx, westSoffY, wsz);
    westSof.rotation.y = ridgeRotY;
    group.add(westSof);

    const [wgx, wgz] = toWorld(W + overU + 0.02, D * 0.5);
    const wGut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, ridgeLen, 8), materials.iron);
    wGut.rotation.z = Math.PI * 0.5;
    wGut.rotation.y = ridgeRotY;
    wGut.position.set(wgx, roofY(W + overU) - 0.03, wgz);
    group.add(wGut);

    // NE vertical downspout
    const [dsx, dsz] = toWorld(-0.08, 0.10);
    const dsTop = roofY(-overU) - 0.04;
    const dsBot = Math.min(floorY, getElevation(dsx, dsz) - 0.2);
    const dsH = Math.max(1.0, dsTop - dsBot);
    const dsPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, dsH, 8), materials.iron);
    dsPipe.position.set(dsx, dsBot + dsH * 0.5, dsz);
    dsPipe.castShadow = true;
    group.add(dsPipe);
  }

  // Modest pale-stone rectangular chimney rising from the West slope
  {
    const chU = 8.80;
    const chV = 3.80;
    const [chX, chZ] = toWorld(chU, chV);
    const chBase = roofY(chU) - 0.40;
    const chH = 1.75;
    const chGrp = new THREE.Group();
    chGrp.position.set(chX, chBase, chZ);
    chGrp.rotation.y = ridgeRotY;
    addBox(chGrp, 0.55, chH, 0.55, materials.c44TrimStone, 0, chH * 0.5, 0, true, true);
    addBox(chGrp, 0.72, 0.10, 0.72, materials.c44DarkTimber, 0, chH + 0.05, 0, true, true);
    group.add(chGrp);
  }

  // =========================================================================
  // 3. HERO NORTH FACADE (v3 -> v0: s=0 at NE/left, s=1 at NW/right)
  // =========================================================================
  {
    const nNx = northWall.nx;
    const nNz = northWall.nz;
    const nPlacer = createFacadePlacer(v3, v0, nNx, nNz, getElevation);

    // Darker exposed stone plinth from deep foundation up to ground-floor slab (-4.92)
    const nPlinthGeo = buildWallQuad(v3, v0, baseY, floorY - 0.02, 3.2, false);
    const nPlinth = new THREE.Mesh(nPlinthGeo, plinthMat);
    nPlinth.position.set(nNx * 0.03, 0, nNz * 0.03);
    nPlinth.castShadow = true;
    nPlinth.receiveShadow = true;
    northWall.decGroup.add(nPlinth);

    // Pale warm pinkish-cream dado/stringcourse band across main bay (stopping at entry door jamb)
    const dadoW = W * 0.612;
    const dadoH = northWall.decGroup;
    const dadoHolder = nPlacer.placeOnFacade(0.306, floorY + 0.34, 0.025);
    addBox(dadoHolder, dadoW, 0.72, 0.05, materials.c44DadoBand, 0, 0, 0.02, false, true);
    dadoH.add(dadoHolder);

    // --- Element A: Giant upper pentagonal gable window (centered under ridge) ---
    {
      const cwW = 3.80;
      const cwHalf = cwW * 0.5;
      const cwBotY = -1.40;
      const cwPeakY = 1.85;
      const cwShoulderY = cwPeakY - cwHalf * slope; // +0.90
      const curtainGrp = nPlacer.placeOnFacade(uRidge / W, 0, 0.0);

      // Extruded pale dressed stone perimeter reveal frame
      const revShape = new THREE.Shape();
      revShape.moveTo(-cwHalf - 0.15, cwBotY - 0.14);
      revShape.lineTo(cwHalf + 0.15, cwBotY - 0.14);
      revShape.lineTo(cwHalf + 0.15, cwShoulderY + 0.10);
      revShape.lineTo(0, cwPeakY + 0.16);
      revShape.lineTo(-cwHalf - 0.15, cwShoulderY + 0.10);
      revShape.closePath();
      const revHole = new THREE.Path();
      revHole.moveTo(-cwHalf, cwBotY);
      revHole.lineTo(cwHalf, cwBotY);
      revHole.lineTo(cwHalf, cwShoulderY);
      revHole.lineTo(0, cwPeakY);
      revHole.lineTo(-cwHalf, cwShoulderY);
      revHole.closePath();
      revShape.holes.push(revHole);
      const revGeo = new THREE.ExtrudeGeometry(revShape, { depth: 0.14, bevelEnabled: false });
      const revMesh = new THREE.Mesh(revGeo, materials.c44TrimStone);
      revMesh.position.z = -0.01;
      revMesh.castShadow = true;
      revMesh.receiveShadow = true;
      curtainGrp.add(revMesh);

      // Projecting stone sill beneath gable window
      addBox(curtainGrp, cwW + 0.42, 0.11, 0.22, materials.c44TrimStone, 0, cwBotY - 0.08, 0.08, true);

      // Pentagonal dark reflective glass
      const gShape = new THREE.Shape();
      gShape.moveTo(-cwHalf, cwBotY);
      gShape.lineTo(cwHalf, cwBotY);
      gShape.lineTo(cwHalf, cwShoulderY);
      gShape.lineTo(0, cwPeakY);
      gShape.lineTo(-cwHalf, cwShoulderY);
      gShape.closePath();
      const glassMesh = new THREE.Mesh(new THREE.ShapeGeometry(gShape), materials.c44WindowGlass);
      glassMesh.position.z = 0.055;
      curtainGrp.add(glassMesh);

      // Dark espresso-timber perimeter frame
      const fr = materials.c44DarkTimber;
      addBox(curtainGrp, cwW + 0.12, 0.12, 0.14, fr, 0, cwBotY + 0.04, 0.09, true);
      const jambH = cwShoulderY - cwBotY;
      addBox(curtainGrp, 0.12, jambH, 0.14, fr, -cwHalf + 0.04, cwBotY + jambH * 0.5, 0.09, true);
      addBox(curtainGrp, 0.12, jambH, 0.14, fr, cwHalf - 0.04, cwBotY + jambH * 0.5, 0.09, true);
      const topSegLen = Math.hypot(cwHalf, cwPeakY - cwShoulderY) + 0.14;
      const topAng = Math.atan2(cwPeakY - cwShoulderY, cwHalf);
      for (const sx of [-1, 1]) {
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(topSegLen, 0.12, 0.14), fr);
        topBar.position.set(sx * cwHalf * 0.5, (cwShoulderY + cwPeakY) * 0.5 - 0.02, 0.09);
        topBar.rotation.z = -sx * topAng;
        topBar.castShadow = true;
        curtainGrp.add(topBar);
      }

      // 2 full-height vertical mullions + 1 slim horizontal transom
      for (const mx of [-0.66, 0.66]) {
        const mTop = cwPeakY - Math.abs(mx) * slope;
        const mH = mTop - cwBotY;
        addBox(curtainGrp, 0.10, mH, 0.12, fr, mx, cwBotY + mH * 0.5, 0.105, true);
      }
      addBox(curtainGrp, cwW - 0.08, 0.08, 0.11, fr, 0, 0.55, 0.102, true);

      northWall.decGroup.add(curtainGrp);
    }

    // --- Element B: Ground-floor wide panoramic 3-pane window ---
    {
      const panH = nPlacer.placeOnFacade(uRidge / W, -3.32, 0.0);
      addC44Window(panH, 2.85, 1.55, materials, { mullions: 2, border: 0.14, revealD: 0.16 });
      northWall.decGroup.add(panH);
    }

    // --- Element C: Tall 2-story vertical entry / stairwell glazed slot (s = 0.665) ---
    {
      const slotGrp = nPlacer.placeOnFacade(0.665, 0, 0.0);
      const sw = 1.00;
      const trim = materials.c44TrimStone;
      const fr = materials.c44DarkTimber;

      // Stone threshold step (non-blocking)
      addBox(slotGrp, sw + 0.36, 0.14, 0.42, trim, 0, floorY + 0.05, 0.21, true);

      // Lower entry door (-4.90 .. -2.28, h = 2.62)
      const doorBot = floorY;
      const doorTop = -2.28;
      const doorH = doorTop - doorBot;
      const doorMid = (doorBot + doorTop) * 0.5;
      addBox(slotGrp, 0.14, doorH, 0.16, trim, -sw * 0.5 - 0.06, doorMid, 0.08, true);
      addBox(slotGrp, 0.14, doorH, 0.16, trim, sw * 0.5 + 0.06, doorMid, 0.08, true);
      addBox(slotGrp, sw - 0.08, 0.90, 0.06, fr, 0, doorBot + 0.45, 0.05);
      addBox(slotGrp, sw - 0.08, doorH - 0.96, 0.03, materials.c44WindowGlass, 0, doorBot + 0.90 + (doorH - 0.96) * 0.5, 0.035);
      // Outer door frame & mid-rail
      addBox(slotGrp, sw, 0.08, 0.09, fr, 0, doorTop - 0.04, 0.075, true);
      addBox(slotGrp, 0.08, doorH, 0.09, fr, -sw * 0.5 + 0.04, doorMid, 0.075, true);
      addBox(slotGrp, 0.08, doorH, 0.09, fr, sw * 0.5 - 0.04, doorMid, 0.075, true);
      addBox(slotGrp, sw, 0.08, 0.09, fr, 0, doorBot + 0.92, 0.075, true);
      // Slim vertical iron pull handle
      addBox(slotGrp, 0.03, 0.52, 0.05, materials.iron, 0.28, doorBot + 1.18, 0.12, true);

      // Mid-floor pale stone slab transom separating door & stairwell window
      addBox(slotGrp, 1.24, 0.26, 0.19, trim, 0, -2.15, 0.095, true);

      // Upper sloped-top stairwell window (-2.02 up to y=+0.52 left / +0.02 right, parallel to roof slope)
      const wBot = -2.02;
      const wTopL = 0.52;
      const wTopR = 0.02;
      const gShape = new THREE.Shape();
      gShape.moveTo(-sw * 0.5, wBot);
      gShape.lineTo(sw * 0.5, wBot);
      gShape.lineTo(sw * 0.5, wTopR);
      gShape.lineTo(-sw * 0.5, wTopL);
      gShape.closePath();
      const gMesh = new THREE.Mesh(new THREE.ShapeGeometry(gShape), materials.c44WindowGlass);
      gMesh.position.z = 0.045;
      slotGrp.add(gMesh);

      // Pale stone reveal cheeks + sloped stone cap lintel
      addBox(slotGrp, 0.13, wTopL - wBot + 0.08, 0.16, trim, -sw * 0.5 - 0.06, (wBot + wTopL) * 0.5 + 0.04, 0.08, true);
      addBox(slotGrp, 0.13, wTopR - wBot + 0.04, 0.16, trim, sw * 0.5 + 0.06, (wBot + wTopR) * 0.5 + 0.02, 0.08, true);
      const slopeLen = Math.hypot(sw, wTopL - wTopR);
      const slopeAng = -Math.atan(slope);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(slopeLen + 0.34, 0.14, 0.19), trim);
      cap.position.set(0, (wTopL + wTopR) * 0.5 + 0.07, 0.095);
      cap.rotation.z = slopeAng;
      cap.castShadow = true;
      slotGrp.add(cap);

      // Dark espresso-timber perimeter frame around trapezoidal upper window
      addBox(slotGrp, sw, 0.07, 0.08, fr, 0, wBot + 0.035, 0.07, true);
      addBox(slotGrp, 0.07, wTopL - wBot, 0.08, fr, -sw * 0.5 + 0.035, (wBot + wTopL) * 0.5, 0.07, true);
      addBox(slotGrp, 0.07, wTopR - wBot, 0.08, fr, sw * 0.5 - 0.035, (wBot + wTopR) * 0.5, 0.07, true);
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(slopeLen + 0.04, 0.075, 0.08), fr);
      topBar.position.set(0, (wTopL + wTopR) * 0.5 - 0.025, 0.07);
      topBar.rotation.z = slopeAng;
      topBar.castShadow = true;
      slotGrp.add(topBar);
      // Slim horizontal glazing bar mid-way up stairwell window
      addBox(slotGrp, sw - 0.08, 0.05, 0.07, fr, 0, -0.82, 0.07);

      northWall.decGroup.add(slotGrp);
    }

    // --- Element D: Right catslide wing warm ochre-wood garage/porch opening (s = 0.855) ---
    {
      const gGrp = nPlacer.placeOnFacade(0.855, floorY, 0.0);
      const gw = 2.45;
      const gh = 2.25;
      const trim = materials.c44TrimStone;
      const fr = materials.c44DarkTimber;

      // Deep recessed stone jambs & heavy pale stone lintel
      addBox(gGrp, 0.16, gh, 0.26, trim, -gw * 0.5 - 0.08, gh * 0.5, 0.13, true);
      addBox(gGrp, 0.16, gh, 0.26, trim, gw * 0.5 + 0.08, gh * 0.5, 0.13, true);
      addBox(gGrp, gw + 0.42, 0.16, 0.28, trim, 0, gh + 0.08, 0.14, true);

      // Recessed warm olive-ochre horizontal-planked wood door panel
      addBox(gGrp, gw, gh, 0.05, materials.c44WarmWoodDoor, 0, gh * 0.5, 0.03, false, true);
      // Dark timber frame & subtle center vertical stile + iron handle
      addBox(gGrp, gw + 0.04, 0.08, 0.09, fr, 0, gh - 0.04, 0.075, true);
      addBox(gGrp, gw + 0.04, 0.08, 0.09, fr, 0, 0.04, 0.075, true);
      addBox(gGrp, 0.08, gh, 0.09, fr, -gw * 0.5 + 0.04, gh * 0.5, 0.075, true);
      addBox(gGrp, 0.08, gh, 0.09, fr, gw * 0.5 - 0.04, gh * 0.5, 0.075, true);
      addBox(gGrp, 0.05, gh - 0.12, 0.07, fr, 0, gh * 0.5, 0.07);
      addBox(gGrp, 0.04, 0.24, 0.05, materials.iron, -0.14, 1.05, 0.10, true);

      northWall.decGroup.add(gGrp);
    }

    // --- Subtle non-blocking base shrubs tucked against NW corner ---
    const shrubGeo = new THREE.DodecahedronGeometry(0.42, 0);
    const shrubMat = new THREE.MeshStandardMaterial({ color: 0x3b5f31, roughness: 0.90, metalness: 0.0 });
    const shrubSpecs = [
      [0.72, 0.52, 0.92, 0.78, 0.85],
      [0.80, 0.65, 1.15, 0.95, 1.00],
      [0.89, 0.56, 1.05, 0.82, 0.92],
      [0.96, 0.68, 0.88, 0.72, 0.80],
    ];
    for (const [s, dOut, sx, sy, sz] of shrubSpecs) {
      const bx = v0[0] + (v3[0] - v0[0]) * s + nNx * dOut;
      const bz = v0[1] + (v3[1] - v0[1]) * s + nNz * dOut;
      const by = getElevation(bx, bz);
      const bush = new THREE.Mesh(shrubGeo, shrubMat);
      bush.scale.set(sx, sy, sz);
      bush.position.set(bx, by + sy * 0.24, bz);
      bush.rotation.set(0.2 * s, s * 5.0, 0.1);
      bush.castShadow = true;
      bush.receiveShadow = true;
      northWall.decGroup.add(bush);
    }
  }

  // =========================================================================
  // 4. EAST FACADE (v0 -> v1: visible alongside North facade from road 1C)
  // =========================================================================
  {
    const eNx = eastWall.nx;
    const eNz = eastWall.nz;
    const ePlacer = createFacadePlacer(v0, v1, eNx, eNz, getElevation);

    // Continue stone plinth & pale dado band around NE corner
    const ePlinthGeo = buildWallQuad(v0, v1, baseY, floorY - 0.02, 3.2, false);
    const ePlinth = new THREE.Mesh(ePlinthGeo, plinthMat);
    ePlinth.position.set(eNx * 0.03, 0, eNz * 0.03);
    ePlinth.castShadow = true;
    ePlinth.receiveShadow = true;
    eastWall.decGroup.add(ePlinth);

    const eDado = ePlacer.placeOnFacade(0.5, floorY + 0.34, 0.025);
    addBox(eDado, D + 0.04, 0.72, 0.05, materials.c44DadoBand, 0, 0, 0.02, false, true);
    eastWall.decGroup.add(eDado);

    // 2 aligned rows x 3 recessed windows
    for (const s of [0.22, 0.50, 0.78]) {
      for (const wy of [-3.35, -0.95]) {
        const wh = ePlacer.placeOnFacade(s, wy, 0.0);
        addC44Window(wh, 1.15, 1.25, materials, { mullions: 1 });
        eastWall.decGroup.add(wh);
      }
    }
  }

  // =========================================================================
  // 5. SOUTH FACADE (v1 -> v2: s=0 at SW/v2, s=1 at SE/v1)
  // =========================================================================
  {
    const sPlacer = createFacadePlacer(v1, v2, southWall.nx, southWall.nz, getElevation);
    // Upper floor windows on taller eastern/central half
    for (const s of [0.48, 0.76]) {
      const wh = sPlacer.placeOnFacade(s, -0.95, 0.0);
      addC44Window(wh, 1.15, 1.25, materials, { mullions: 1 });
      southWall.decGroup.add(wh);
    }
    // Centered gable window beneath ridge
    {
      const gh = sPlacer.placeOnFacade(1 - uRidge / W, 0.85, 0.0);
      addC44Window(gh, 1.10, 1.15, materials, { mullions: 1 });
      southWall.decGroup.add(gh);
    }
    // Lower SE ground-floor window (well above -4.85m turning apron)
    {
      const lh = sPlacer.placeOnFacade(0.76, -3.35, 0.0);
      addC44Window(lh, 1.15, 1.25, materials, { mullions: 1 });
      southWall.decGroup.add(lh);
    }
  }

  // =========================================================================
  // 6. WEST FACADE (v2 -> v3: low catslide eave at -0.95m; s=0 at NW, s=1 at SW)
  // =========================================================================
  {
    const wPlacer = createFacadePlacer(v2, v3, westWall.nx, westWall.nz, getElevation);
    for (const s of [0.24, 0.50]) {
      const wh = wPlacer.placeOnFacade(s, -2.45, 0.0);
      addC44Window(wh, 1.05, 1.10, materials, { mullions: 1 });
      westWall.decGroup.add(wh);
    }
  }

  const [fcx, fcz] = toWorld(W * 0.5, -0.4);
  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: ridgeY + 0.15,
    customStyleLabel:
      'Arquitectura real modelada en 3D (cubierta asimétrica de teja clara con faldón Oeste, gran cristalera pentagonal, ventana panorámica, hueco vertical de doble altura y portón de madera cálida)',
    customFocus: {
      x: fcx,
      z: fcz - 9.0,
      lookX: fcx,
      lookZ: fcz + 2.0,
      dist: 16.0,
    },
  };
}
