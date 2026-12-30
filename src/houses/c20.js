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

/**
 * Adds a deep-recessed thick-wall rural window with crisp stucco reveal jambs,
 * warm honey-wood 2-pane frame, and recessed dark glazing.
 */
function addDeepRecessedWindow(holder, w, h, frameMat, stuccoMat, glassMat) {
  const jambD = 0.22;
  const fT = 0.14;
  // Slightly recessed interior dark glass + warm honey-wood frame
  addBox(holder, w, h, 0.05, glassMat, 0, 0, -0.04);
  addBox(holder, w + 0.06, 0.08, 0.08, frameMat, 0, h * 0.5 - 0.04, 0.0);
  addBox(holder, w + 0.06, 0.08, 0.08, frameMat, 0, -h * 0.5 + 0.04, 0.0);
  addBox(holder, 0.08, h, 0.08, frameMat, -w * 0.5 + 0.04, 0, 0.0);
  addBox(holder, 0.08, h, 0.08, frameMat, w * 0.5 - 0.04, 0, 0.0);
  addBox(holder, 0.06, h - 0.08, 0.08, frameMat, 0, 0, 0.0);
  // Surrounding deep stucco frame cheeks creating crisp shadow recess
  addBox(holder, w + fT * 2, fT, jambD, stuccoMat, 0, h * 0.5 + fT * 0.5, 0.06, true);
  addBox(holder, w + fT * 2 + 0.06, fT, jambD + 0.06, stuccoMat, 0, -h * 0.5 - fT * 0.5, 0.08, true);
  addBox(holder, fT, h, jambD, stuccoMat, -w * 0.5 - fT * 0.5, 0, 0.06, true);
  addBox(holder, fT, h, jambD, stuccoMat, w * 0.5 + fT * 0.5, 0, 0.06, true);
}

/**
 * Casa C-20 (C/ Única, nº 17): casa tradicional de revoco blanco-crema con zócalo de cemento gris,
 * canecillos de madera en hastial Oeste y alero Norte, chimenea metálica esbelta, ventanas profundas
 * de madera miel, farol de pared en el callejón, puerta nº 17, anejo Este con portón en arco y
 * empedrado de la plaza norte. Sin cables aéreos.
 */
export function buildHouseC20(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4')) || b.parts[0];

  const mainEaveY = 13.8;
  const rearEaveY = 12.25;

  const stuccoMat = new THREE.MeshStandardMaterial({
    map: materials.c20CreamStucco.map,
    bumpMap: materials.c20CreamStucco.bumpMap,
    bumpScale: 0.06,
    roughness: 0.88,
    metalness: 0.01,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    map: materials.c20GreyPlinth.map,
    bumpMap: materials.c20GreyPlinth.bumpMap,
    bumpScale: 0.09,
    roughness: 0.92,
    metalness: 0.01,
  });
  const roofMat = createRoofMaterial(materials.c24RoofSlate, 1.0, 1.0);

  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const maxGroundY = Math.max(...elevs);
    const baseY = minGroundY - 3.6;
    const wallTopY =
      part === part4 ? mainEaveY : part === part3 ? rearEaveY : maxGroundY + 3.05;

    registerCollisionPoly(collisionPolys, b.id, part);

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
      const isMain = part === part4 && i === 7;
      const wallKey = `${part.id}_e${i}`;

      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.8, false);
      const mesh = new THREE.Mesh(wGeo, stuccoMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.8, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
      group.add(decGroup);

      // Grey weathered cement plinth on exposed street/alley edges
      const isExteriorPlinth =
        (part === part4 && (i === 6 || i === 7 || i === 8)) ||
        (part === part3 && (i === 2 || i === 3 || i === 4)) ||
        part === part1 ||
        part === part2;
      if (isExteriorPlinth && edgeLen > 0.6) {
        const g1 = getElevation(p1[0], p1[1]);
        const g2 = getElevation(p2[0], p2[1]);
        const pPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const pH = 1.95; // covers -0.80m below ground to +1.15m above
        const plY = (g1 + g2) * 0.5 + 0.17;
        const plHold = pPlacer.placeOnFacade(0.5, plY, 0.028);
        addBox(plHold, edgeLen + 0.08, pH, 0.06, plinthMat, 0, 0, 0, false, true);
        decGroup.add(plHold);
      }

      const info = {
        wallKey,
        label: isMain
          ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: wallTopY - (midGroundY - 0.15),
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
    }

    if (part === part1 || part === part2) {
      addFlatWingRoofCap(group, ext, wallTopY, roofMat, 3.2);
    }
  }

  // --- MAIN HOUSE (part4) UNIFIED ROOF, RAFTER TAILS & TALL METAL CHIMNEY ---
  const pNW = [54.07, -49.05];
  const pNE = [63.68, -47.81];
  const pSW = [51.72, -39.38];
  const ndx = pNE[0] - pNW[0];
  const ndz = pNE[1] - pNW[1];
  const nLen = Math.hypot(ndx, ndz);
  const ux = ndx / nLen; // West -> East ridge axis
  const uz = ndz / nLen;
  const vx = -uz; // North -> South (into building)
  const vz = ux;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [px, pz] of part4.exterior) {
    const u = px * ux + pz * uz;
    const v = px * vx + pz * vz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const p4OBB = {
    cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
    cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  const p4HalfW = p4OBB.lenV * 0.5 + 0.48;
  const p4HalfL = p4OBB.lenU * 0.5 + 0.48;
  const p4RidgeH = Math.min(3.5, Math.max(1.5, p4OBB.lenV * 0.5 * 0.46));
  const ptP4 = (u, v, y) => [p4OBB.cx + u * ux + v * vx, y, p4OBB.cz + u * uz + v * vz];

  addUnifiedGableRoof(group, p4OBB, mainEaveY, 0.46, roofMat, stuccoMat, materials, -1, false);

  // Exposed dark-brown wooden rafter tails (canecillos) along both sloping West gable verges
  const vergeYaw = Math.atan2(-uz, ux);
  for (const side of [-1, 1]) {
    for (let k = 0; k <= 10; k++) {
      const f = k / 10;
      const vPos = side * (1 - f) * p4HalfW;
      const yPos = mainEaveY - 0.14 + f * (p4RidgeH + 0.14) - 0.14;
      const rp = ptP4(-p4HalfL + 0.22, vPos, yPos);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.1), materials.darkTimber);
      tail.position.set(rp[0], rp[1], rp[2]);
      tail.rotation.y = vergeYaw;
      tail.castShadow = true;
      group.add(tail);
    }
  }
  // Wooden rafter tails & dark metal rain gutter along North alley eave (e8)
  for (let k = 0; k < 14; k++) {
    const f = k / 13;
    const uPos = (f - 0.5) * (p4OBB.lenU + 0.2);
    const rp = ptP4(uPos, -p4HalfW + 0.24, mainEaveY - 0.24);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.46), materials.darkTimber);
    tail.position.set(rp[0], rp[1], rp[2]);
    tail.rotation.y = vergeYaw;
    group.add(tail);
  }
  const nGutPos = ptP4(0, -p4HalfW + 0.03, mainEaveY - 0.16);
  const nGut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, p4HalfL * 2, 8), materials.iron);
  nGut.rotation.z = Math.PI / 2;
  nGut.rotation.y = vergeYaw;
  nGut.position.set(...nGutPos);
  group.add(nGut);

  // Tall slender dark charcoal metal stove chimney pipe on North roof slope
  const chPos = ptP4(-p4OBB.lenU * 0.26, -p4OBB.lenV * 0.19, mainEaveY + p4RidgeH * 0.58);
  const chGrp = new THREE.Group();
  chGrp.position.set(...chPos);
  const chPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 3.0, 10), materials.c20ChimneyMetal);
  chPipe.position.y = 1.15;
  chPipe.castShadow = true;
  chGrp.add(chPipe);
  const chCap = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.16, 10), materials.c20ChimneyMetal);
  chCap.position.y = 2.74;
  chGrp.add(chCap);
  group.add(chGrp);

  // --- WEST GABLE FACADE DETAILS (unified placer SW -> NW; s=0 NW left, s=1 SW right) ---
  const wdx = pNW[0] - pSW[0];
  const wdz = pNW[1] - pSW[1];
  const wLen = Math.hypot(wdx, wdz);
  const wnx = wdz / wLen;
  const wnz = -wdx / wLen;
  const wPlacer = createFacadePlacer(pSW, pNW, wnx, wnz, getElevation);
  const westDec = mainFacadeInfo.decGroup;

  // Stacked deep-recessed windows at s=0.25 (depthOut=0.14 clears slight polygon bend cleanly)
  const wLow = wPlacer.placeOnFacade(0.25, 10.65, 0.14);
  addDeepRecessedWindow(wLow, 1.06, 1.12, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
  westDec.add(wLow);

  const wHigh = wPlacer.placeOnFacade(0.25, 13.65, 0.14);
  addDeepRecessedWindow(wHigh, 1.04, 1.04, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
  westDec.add(wHigh);

  // Small upper-right deep-recessed window peeking cleanly above C-17 mono-pitch roof
  const wRight = wPlacer.placeOnFacade(0.72, 13.45, 0.14);
  addDeepRecessedWindow(wRight, 0.84, 0.86, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
  westDec.add(wRight);

  // Low weathered stone/concrete bench (poyete) against West plinth
  const bG = wPlacer.groundAtS(0.25);
  const benchH = wPlacer.placeOnFacade(0.25, bG + 0.18, 0.34);
  addBox(benchH, 2.15, 0.42, 0.4, plinthMat, 0, 0, 0, true, true);
  westDec.add(benchH);

  // Small pale-grey electrical meter box near NW corner (no aerial street cables!)
  const meterH = wPlacer.placeOnFacade(0.06, 8.95, 0.1);
  addBox(meterH, 0.42, 0.54, 0.18, materials.c20MeterBox, 0, 0, 0.04, true);
  westDec.add(meterH);

  // --- NORTH ALLEY FACADE (part4 e8: s=1 NW plaza corner right, s=0 NE back left) ---
  const nInfo = wallsMap.get(`${part4.id}_e8`);
  if (nInfo) {
    const nDec = nInfo.decGroup;
    const nnx = (pNE[1] - pNW[1]) / nLen;
    const nnz = -(pNE[0] - pNW[0]) / nLen;
    const nPlacer = createFacadePlacer(pNW, pNE, nnx, nnz, getElevation);

    // Cream horizontal stringcourse/cornice band
    const bandH = nPlacer.placeOnFacade(0.5, 11.45, 0.045);
    addBox(bandH, nLen + 0.08, 0.14, 0.12, stuccoMat, 0, 0, 0, true);
    nDec.add(bandH);

    // Vintage black wrought-iron wall lantern lighting up the alley at dawn/dusk
    const lH = nPlacer.placeOnFacade(0.78, 10.85, 0.04);
    addBox(lH, 0.05, 0.24, 0.05, materials.iron, 0, -0.04, 0.03);
    addBox(lH, 0.04, 0.04, 0.48, materials.iron, 0, 0.06, 0.24);
    const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 4), materials.iron);
    lCap.rotation.y = Math.PI / 4;
    lCap.position.set(0, 0.0, 0.44);
    lH.add(lCap);
    const lGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: 0xffb347,
      emissiveIntensity: 0.18,
      roughness: 0.28,
    });
    const lGlass = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 0.15), lGlassMat);
    lGlass.position.set(0, -0.14, 0.44);
    lH.add(lGlass);
    const lLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
    lLight.position.set(0, -0.18, 0.56);
    lH.add(lLight);
    nDec.add(lH);
    lanternRefs.push({ glassMat: lGlassMat, light: lLight });

    // Ground floor: narrow vertical window, main brown wood entrance door + plaque "17", small window
    const gfWinL = nPlacer.placeOnFacade(0.87, nPlacer.groundAtS(0.87) + 1.45, 0.06);
    addDeepRecessedWindow(gfWinL, 0.42, 0.82, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
    nDec.add(gfWinL);

    const doorG = nPlacer.groundAtS(0.67);
    const dH = nPlacer.placeOnFacade(0.67, doorG, 0.04);
    // 3-piece stucco surround around the opening so the recessed plank door stays clearly visible
    addBox(dH, 0.17, 2.12, 0.18, stuccoMat, -0.645, 1.06, 0.08, true);
    addBox(dH, 0.17, 2.12, 0.18, stuccoMat, 0.645, 1.06, 0.08, true);
    addBox(dH, 1.46, 0.18, 0.2, stuccoMat, 0, 2.21, 0.09, true);
    addBox(dH, 1.12, 2.12, 0.08, materials.c20DoorBrown, 0, 1.06, 0.04, true);
    addBox(dH, 0.045, 0.18, 0.05, materials.iron, -0.42, 1.02, 0.095);
    addBox(dH, 1.38, 0.12, 0.34, plinthMat, 0, 0.06, 0.15, false, true);
    // Small terracotta/cream house-number plaque "17" beside entrance door
    addBox(dH, 0.26, 0.2, 0.04, materials.c20Plaque17, 0.88, 1.68, 0.06);
    nDec.add(dH);

    const gfWinR = nPlacer.placeOnFacade(0.45, nPlacer.groundAtS(0.45) + 1.45, 0.06);
    addDeepRecessedWindow(gfWinR, 0.5, 0.82, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
    nDec.add(gfWinR);

    // 1st floor windows (y=10.60)
    for (const [s, ww, wh] of [[0.86, 0.46, 1.16], [0.44, 0.66, 1.04], [0.16, 0.66, 1.04]]) {
      const f1 = nPlacer.placeOnFacade(s, 10.6, 0.04);
      addDeepRecessedWindow(f1, ww, wh, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
      nDec.add(f1);
    }

    // Attic small square vent window (y=12.65)
    const att = nPlacer.placeOnFacade(0.45, 12.65, 0.04);
    addDeepRecessedWindow(att, 0.56, 0.5, materials.darkTimber, stuccoMat, materials.belfryDark);
    nDec.add(att);
  }

  // --- EAST STEPPED-LOWER REAR WING (part3) ---
  if (part3) {
    const rA = [63.68, -47.81];
    const rB = [67.68, -47.3];
    const rdx = rB[0] - rA[0];
    const rdz = rB[1] - rA[1];
    const rLen = Math.hypot(rdx, rdz);
    const rux = rdx / rLen;
    const ruz = rdz / rLen;
    const rvx = -ruz;
    const rvz = rux;
    let rMinU = Infinity, rMaxU = -Infinity, rMinV = Infinity, rMaxV = -Infinity;
    for (const [px, pz] of part3.exterior) {
      const u = px * rux + pz * ruz;
      const v = px * rvx + pz * rvz;
      if (u < rMinU) rMinU = u;
      if (u > rMaxU) rMaxU = u;
      if (v < rMinV) rMinV = v;
      if (v > rMaxV) rMaxV = v;
    }
    const p3OBB = {
      cx: ((rMinU + rMaxU) * 0.5) * rux + ((rMinV + rMaxV) * 0.5) * rvx,
      cz: ((rMinU + rMaxU) * 0.5) * ruz + ((rMinV + rMaxV) * 0.5) * rvz,
      ux: rux,
      uz: ruz,
      vx: rvx,
      vz: rvz,
      lenU: rMaxU - rMinU,
      lenV: rMaxV - rMinV,
    };
    addUnifiedGableRoof(group, p3OBB, rearEaveY, 0.44, roofMat, stuccoMat, materials, -1, false);

    // North alley face (part3 e2): recessed segmental-arched cellar/garage doorway + upper window
    const p3North = wallsMap.get(`${part3.id}_e2`);
    if (p3North) {
      const rPlacer = createFacadePlacer(rA, rB, rdz / rLen, -rdx / rLen, getElevation);
      const archG = rPlacer.groundAtS(0.5);
      const aH = rPlacer.placeOnFacade(0.5, archG, 0.04);
      // Dark weathered wooden double door + extruded segmental arch frame
      addBox(aH, 1.92, 1.88, 0.06, materials.darkTimber, 0, 0.94, 0.02);
      const sh = new THREE.Shape();
      sh.moveTo(-1.12, 0);
      sh.lineTo(-1.12, 1.62);
      sh.quadraticCurveTo(0, 2.38, 1.12, 1.62);
      sh.lineTo(1.12, 0);
      sh.lineTo(0.94, 0);
      sh.lineTo(0.94, 1.56);
      sh.quadraticCurveTo(0, 2.18, -0.94, 1.56);
      sh.lineTo(-0.94, 0);
      sh.closePath();
      const archMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false, curveSegments: 16 }),
        plinthMat
      );
      archMesh.position.z = -0.02;
      archMesh.castShadow = true;
      aH.add(archMesh);
      p3North.decGroup.add(aH);

      const uWin = rPlacer.placeOnFacade(0.5, 10.2, 0.04);
      addDeepRecessedWindow(uWin, 0.72, 0.86, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
      p3North.decGroup.add(uWin);
    }
  }

  // --- COBBLED PLAZA & SUNNY ALLEY PAVING ---
  group.add(
    buildCoonsTerrainSheet(
      [[44.5, -58.5], [61.5, -60.5]],
      [[43.47, -45.02], [52.88, -43.64]],
      [[44.5, -58.5], [43.47, -45.02]],
      [[61.5, -60.5], [60.79, -52.68], [54.22, -49.05], [53.39, -46.14], [52.88, -43.64]],
      14,
      12,
      0.06,
      getElevation,
      materials.c20PlazaCobble,
      3.2
    )
  );
  group.add(
    buildCoonsTerrainSheet(
      [[57.5, -53.8], [68.5, -50.2]],
      [[54.0, -49.0], [70.2, -47.1]],
      [[57.5, -53.8], [54.0, -49.0]],
      [[68.5, -50.2], [70.2, -47.1]],
      10,
      4,
      0.055,
      getElevation,
      materials.c20PlazaCobble,
      3.2
    )
  );

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 18.0,
    lanternRefs,
    customFocus: {
      x: 45.5,
      z: -53.2,
      lookX: 54.5,
      lookZ: -45.5,
      pitch: 0.08,
    },
    customStyleLabel: 'Arquitectura real modelada en 3D (revoco blanco-crema, zócalo gris, canecillos, chimenea metálica, farol y empedrado de plaza)',
  };
}
