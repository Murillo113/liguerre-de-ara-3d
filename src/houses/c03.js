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
 * Builds a traditional scrolled black wrought-iron wall lantern (farol de pared)
 * returning { glassMat, light } for dawn/dusk illumination.
 */
function addC03WallLantern(parent, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.055, 0.34, 0.05, materials.iron, 0, -0.04, 0.025);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, 0, 0.08, armLen * 0.5);

  // Scrolled diagonal brace + S-curl under bracket arm
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.36, 0.026), materials.iron);
  brace.position.set(0, -0.06, armLen * 0.34);
  brace.rotation.x = 0.78;
  lamp.add(brace);

  const curl = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 6, 12), materials.iron);
  curl.rotation.y = Math.PI / 2;
  curl.position.set(0, -0.02, armLen * 0.22);
  lamp.add(curl);

  const curl2 = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.011, 6, 10), materials.iron);
  curl2.rotation.y = Math.PI / 2;
  curl2.position.set(0, 0.03, armLen * 0.52);
  lamp.add(curl2);

  const hz = armLen - 0.04;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.16, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.02, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.075, 0.26, 4), glassMat);
  glass.rotation.y = Math.PI / 4;
  glass.position.set(0, -0.14, hz);
  lamp.add(glass);

  const baseCap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.038, 0.06, 4), materials.iron);
  baseCap.rotation.y = Math.PI / 4;
  baseCap.position.set(0, -0.30, hz);
  lamp.add(baseCap);

  const light = new THREE.PointLight(0xffb860, 0.0, 20, 1.65);
  light.position.set(0, -0.22, hz + 0.18);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a gable triangle with CCW outward normal and wall-matched UV tile scale.
 */
function addGableTriangle(parent, pLeft, pRight, pApex, eaveY, ridgeY, baseY, tileScale, mat) {
  const edgeLen = Math.hypot(pRight[0] - pLeft[0], pRight[1] - pLeft[1]);
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array([
    pLeft[0], eaveY, pLeft[1],
    pRight[0], eaveY, pRight[1],
    pApex[0], ridgeY, pApex[1],
  ]);
  const v0 = (eaveY - baseY) / tileScale;
  const vTop = (ridgeY - baseY) / tileScale;
  const uMax = edgeLen / tileScale;
  const uv = new Float32Array([
    0, v0,
    uMax, v0,
    uMax * 0.5, vTop,
  ]);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Adds an eave bargeboard/fascia strip running along a 3D roof edge between two endpoints.
 */
function addBeamBetween(parent, pA, pB, width, height, mat) {
  const dx = pB[0] - pA[0];
  const dy = pB[1] - pA[1];
  const dz = pB[2] - pA[2];
  const len = Math.hypot(dx, dy, dz);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, len), mat);
  mesh.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, (pA[2] + pB[2]) * 0.5);
  mesh.lookAt(pB[0], pB[1], pB[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Borda / Nave C-03 (C/ Única, nº 20):
 * Mampostería rústica del Sobrarbe, cubierta de teja árabe envejecida a dos aguas con hastiales
 * triangulares Norte/Sur, gran portón metálico azul-gris de doble hoja en la fachada Norte,
 * farol de forja en la esquina NO y pared Oeste limpia con únicamente el cartel de madera
 * «LIGÜERRE de ARA» y la señal oficial del Camino de Santiago (sin buzones grises ni ventanas).
 */
export function buildHouseC03(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];

  const part1 = b.parts[0];
  const ext = part1.exterior;
  registerCollisionPoly(collisionPolys, b.id, part1);

  const elevs = ext.map(([x, z]) => getElevation(x, z));
  const minGroundY = Math.min(...elevs);
  const maxGroundY = Math.max(...elevs);
  const baseY = minGroundY - 3.0;
  const eaveY = maxGroundY + 3.08;
  const ridgeH = 1.42;
  const ridgeY = eaveY + ridgeH;

  // Identify trapezoid edges robustly by outward normal
  let northIdx = -1;
  let eastIdx = -1;
  let southIdx = -1;
  let westIdx = -1;
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = dz / len;
    const nz = -dx / len;
    if (nz < -0.6) northIdx = i;
    else if (nz > 0.6) southIdx = i;
    else if (nx > 0.6) eastIdx = i;
    else if (nx < -0.6) westIdx = i;
  }

  const stoneTile = 3.2;
  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c03Stone.map,
    bumpMap: materials.c03Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const roofMat = createRoofMaterial(materials.c03ClayRoof, 1.0, 1.0);
  roofMat.side = THREE.DoubleSide;

  // Build all 4 stone walls
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    if (edgeLen < 0.05) continue;

    const isWestFacade = i === westIdx;
    const isNorthFacade = i === northIdx;
    const wallKey = `${part1.id}_e${i}`;
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);

    const wGeo = buildWallQuad(p1, p2, baseY, eaveY, stoneTile, false);
    const mesh = new THREE.Mesh(wGeo, stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isWestFacade };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, eaveY, stoneTile, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isWestFacade };
    group.add(decGroup);

    const wallLabel = isWestFacade
      ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
      : isNorthFacade
      ? `Fachada Norte (Portón) · ${edgeLen.toFixed(1).replace('.', ',')} m`
      : getCardinalLabel(nx, nz, edgeLen);

    const wallInfo = {
      wallKey,
      label: wallLabel,
      mesh,
      overlayMesh: photoOverlay,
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
    wallsMap.set(wallKey, wallInfo);
    if (isWestFacade) mainFacadeInfo = wallInfo;
  }

  // Exact trapezoid gable walls & clay-tile pitched roof from footprint corners
  const vNW = ext[northIdx]; // V0
  const vNE = ext[(northIdx + 1) % ext.length]; // V1
  const vSE = ext[southIdx]; // V2
  const vSW = ext[(southIdx + 1) % ext.length]; // V3

  const nMid = [(vNW[0] + vNE[0]) * 0.5, (vNW[1] + vNE[1]) * 0.5];
  const sMid = [(vSW[0] + vSE[0]) * 0.5, (vSW[1] + vSE[1]) * 0.5];

  // Seamless triangular stone gables facing North (Edge 0) and South (Edge 2)
  addGableTriangle(group, vNE, vNW, nMid, eaveY, ridgeY, baseY, stoneTile, stoneMat);
  addGableTriangle(group, vSW, vSE, sMid, eaveY, ridgeY, baseY, stoneTile, stoneMat);

  // Roof overhangs: coplanar slope drop so gable triangles meet roof underside with zero gap
  const nsDx = sMid[0] - nMid[0];
  const nsDz = sMid[1] - nMid[1];
  const nsLen = Math.hypot(nsDx, nsDz) || 1;
  const southDir = [nsDx / nsLen, nsDz / nsLen];
  const vOver = 0.26;
  const eOver = 0.38;

  const rN = [nMid[0] - southDir[0] * vOver, ridgeY, nMid[1] - southDir[1] * vOver];
  const rS = [sMid[0] + southDir[0] * vOver, ridgeY, sMid[1] + southDir[1] * vOver];

  function extendEave(corner, ridgePt, vSign) {
    const ox = corner[0] - ridgePt[0];
    const oz = corner[1] - ridgePt[1];
    const span = Math.hypot(ox, oz) || 1;
    const dropY = ridgeH * (eOver / span);
    return [
      corner[0] + (ox / span) * eOver + southDir[0] * vOver * vSign,
      eaveY - dropY,
      corner[1] + (oz / span) * eOver + southDir[1] * vOver * vSign,
    ];
  }

  const eaveWN = extendEave(vNW, nMid, -1);
  const eaveWS = extendEave(vSW, sMid, 1);
  const eaveEN = extendEave(vNE, nMid, -1);
  const eaveES = extendEave(vSE, sMid, 1);

  function addRoofSlope(pEaveA, pEaveB, pRidgeB, pRidgeA) {
    const lenU = Math.hypot(pEaveB[0] - pEaveA[0], pEaveB[2] - pEaveA[2]);
    const lenV = Math.hypot(pEaveA[0] - pRidgeA[0], pEaveA[1] - pRidgeA[1], pEaveA[2] - pRidgeA[2]);
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array([
      ...pEaveA, ...pEaveB, ...pRidgeB,
      ...pEaveA, ...pRidgeB, ...pRidgeA,
    ]);
    const uMax = lenU / 2.6;
    const vMax = lenV / 2.2;
    const uv = new Float32Array([
      0, 0, uMax, 0, uMax, vMax,
      0, 0, uMax, vMax, 0, vMax,
    ]);
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, roofMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  addRoofSlope(eaveWS, eaveWN, rN, rS);
  addRoofSlope(eaveEN, eaveES, rS, rN);

  // Ridge cap beam running North -> South
  const ridgeCapLen = Math.hypot(rS[0] - rN[0], rS[2] - rN[2]) + 0.08;
  const ridgeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, ridgeCapLen, 8),
    materials.c03CutStone
  );
  ridgeCap.rotation.x = Math.PI / 2;
  ridgeCap.position.set((rN[0] + rS[0]) * 0.5, ridgeY + 0.05, (rN[2] + rS[2]) * 0.5);
  ridgeCap.lookAt(rS[0], ridgeY + 0.05, rS[2]);
  ridgeCap.rotateX(Math.PI / 2);
  ridgeCap.castShadow = true;
  group.add(ridgeCap);

  // Dark timber bargeboards / fascia trim along West & East eaves and gable verges
  addBeamBetween(group, eaveWN, eaveWS, 0.08, 0.16, materials.darkTimber);
  addBeamBetween(group, eaveEN, eaveES, 0.08, 0.16, materials.darkTimber);
  addBeamBetween(group, eaveWN, rN, 0.09, 0.14, materials.darkTimber);
  addBeamBetween(group, eaveEN, rN, 0.09, 0.14, materials.darkTimber);
  addBeamBetween(group, eaveWS, rS, 0.09, 0.14, materials.darkTimber);
  addBeamBetween(group, eaveES, rS, 0.09, 0.14, materials.darkTimber);

  // --- WEST STREET WALL (Edge 3: clean stone, ONLY 2 signs + corner wall lantern) ---
  const westInfo = wallsMap.get(`${part1.id}_e${westIdx}`);
  const wp1 = ext[westIdx]; // V3 (SW, s=1)
  const wp2 = ext[(westIdx + 1) % ext.length]; // V0 (NW, s=0)
  const wPlacer = createFacadePlacer(wp1, wp2, westInfo.nx, westInfo.nz, getElevation);
  const signG = wPlacer.groundAtS(0.115);

  // 1) Brown weathered wooden "LIGÜERRE de ARA" sign
  const vSignH = wPlacer.placeOnFacade(0.115, signG + 2.42, 0.025);
  addBox(vSignH, 0.80, 0.40, 0.036, materials.darkTimber, 0, 0, 0, true, true);
  addBox(vSignH, 0.78, 0.38, 0.012, materials.c03VillageSign, 0, 0, 0.018, false, true);
  westInfo.decGroup.add(vSignH);

  // 2) Blue-and-yellow "Camino de Santiago" metal sign directly below
  const cSignH = wPlacer.placeOnFacade(0.115, signG + 1.44, 0.022);
  addBox(cSignH, 0.44, 0.66, 0.022, materials.c03CaminoSign, 0, 0, 0, true, true);
  westInfo.decGroup.add(cSignH);

  // 3) Scrolled black wrought-iron corner wall lantern above the wooden sign (NW corner)
  const lampH = wPlacer.placeOnFacade(0.06, eaveY - 0.42, 0.04);
  lampH.rotation.y += 0.32;
  lanternRefs.push(addC03WallLantern(lampH, 0.56, materials));
  westInfo.decGroup.add(lampH);

  // --- NORTH GABLE WALL (Edge 0: big pale blue-grey double metal barn gate) ---
  const northInfo = wallsMap.get(`${part1.id}_e${northIdx}`);
  const np1 = ext[northIdx]; // V0 (NW, s=1)
  const np2 = ext[(northIdx + 1) % ext.length]; // V1 (NE, s=0)
  const nPlacer = createFacadePlacer(np1, np2, northInfo.nx, northInfo.nz, getElevation);
  const gateG = nPlacer.groundAtS(0.45);
  const gateH = nPlacer.placeOnFacade(0.45, gateG, 0.02);

  const gW = 2.62;
  const gH = 2.68;
  // Cut-stone lintel beam and ground threshold sill
  addBox(gateH, 2.92, 0.18, 0.22, materials.c03CutStone, 0, gH + 0.06, 0.06, true, true);
  addBox(gateH, 2.76, 0.10, 0.24, materials.c03CutStone, 0, 0.02, 0.06, false, true);
  // Dark steel perimeter jambs & header frame
  addBox(gateH, 0.09, gH + 0.04, 0.14, materials.c03GateTrim, -gW * 0.5 + 0.015, gH * 0.5, 0.04, true);
  addBox(gateH, 0.09, gH + 0.04, 0.14, materials.c03GateTrim, gW * 0.5 - 0.015, gH * 0.5, 0.04, true);
  addBox(gateH, gW, 0.09, 0.14, materials.c03GateTrim, 0, gH - 0.04, 0.04, true);
  // Main pale blue-grey double metal barn gate face recessed cleanly inside frame
  addBox(gateH, 2.56, 2.64, 0.08, materials.c03MetalGate, 0, gH * 0.5 - 0.02, 0.01, true, true);
  // Slim vertical center astragal strip, 4 exterior strap hinges, and center bolt/handle
  addBox(gateH, 0.055, 2.60, 0.025, materials.c03GateTrim, 0, gH * 0.5 - 0.02, 0.058, true);
  for (const hy of [0.58, 2.10]) {
    addBox(gateH, 0.42, 0.055, 0.022, materials.c03GateTrim, -gW * 0.5 + 0.24, hy, 0.058);
    addBox(gateH, 0.42, 0.055, 0.022, materials.c03GateTrim, gW * 0.5 - 0.24, hy, 0.058);
  }
  // Horizontal center slide-bolt / latch detail
  addBox(gateH, 0.34, 0.042, 0.032, materials.c03GateTrim, 0, 1.18, 0.068);
  addBox(gateH, 0.08, 0.12, 0.036, materials.c03GateTrim, 0.14, 1.18, 0.072);
  northInfo.decGroup.add(gateH);

  // --- SOUTH GABLE WALL (Edge 2: two asymmetric recessed weathered-plank boarded windows) ---
  const southInfo = wallsMap.get(`${part1.id}_e${southIdx}`);
  const sp1 = ext[southIdx]; // V2 (SE, viewer's RIGHT, s=1)
  const sp2 = ext[(southIdx + 1) % ext.length]; // V3 (SW, viewer's LEFT, s=0)
  const sPlacer = createFacadePlacer(sp1, sp2, southInfo.nx, southInfo.nz, getElevation);
  const addBoardedSouthWindow = (s, centerY, w, h, lintelW, lintelH, lintelD, lintelMat, sillExtraW, sillD) => {
    const wh = sPlacer.placeOnFacade(s, centerY, 0.02);
    // Recessed weathered vertical-plank wood panel
    addBox(wh, w, h, 0.04, materials.c03WeatheredWood, 0, 0, 0.02, false, true);
    // Inner top shadow lip beneath lintel + stone side reveal cheeks for recessed depth
    addBox(wh, w + 0.04, 0.05, 0.08, materials.belfryDark, 0, h * 0.5 - 0.025, 0.04);
    addBox(wh, 0.09, h + 0.02, 0.11, materials.c03CutStone, -(w * 0.5 + 0.045), 0, 0.05, true, true);
    addBox(wh, 0.09, h + 0.02, 0.11, materials.c03CutStone, w * 0.5 + 0.045, 0, 0.05, true, true);
    // Overhanging lintel slab
    addBox(wh, lintelW, lintelH, lintelD, lintelMat, 0, h * 0.5 + lintelH * 0.5, lintelD * 0.5, true, true);
    // Flat stone sill slab
    addBox(wh, w + sillExtraW, 0.09, sillD, materials.c03CutStone, 0, -h * 0.5 - 0.045, sillD * 0.5, true, true);
    southInfo.decGroup.add(wh);
  };
  // 1) Left tall boarded window with stone lintel
  addBoardedSouthWindow(0.33, sPlacer.groundAtS(0.33) + 1.92, 0.94, 1.62, 1.38, 0.16, 0.15, materials.c03CutStone, 0.12, 0.13);
  // 2) Right lower wide boarded window with weathered timber lintel
  addBoardedSouthWindow(0.72, sPlacer.groundAtS(0.72) + 1.38, 1.02, 0.96, 1.44, 0.17, 0.18, materials.c31SleeperWood, 0.18, 0.18);

  // East wall (Edge 1) kept clean solid stone masonry matching a rural borda/nave

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: ridgeY,
    lanternRefs,
    customStyleLabel:
      'Borda tradicional modelada en 3D (portón metálico Norte, cartel Ligüerre de Ara y Camino de Santiago)',
    customFocus: {
      x: -17.5,
      z: 4.8,
      lookX: -11.5,
      lookZ: 15.0,
      pitch: 0.04,
    },
  };
}
