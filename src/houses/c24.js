import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
  addUnifiedGableRoof,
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
 * Casa C-24 (C/ Única, nº 15): unifica las 3 partes catastrales bajo una sola cubierta
 * a dos aguas de losa/pizarra, fachada Oeste de mampostería rústica ciega a la izquierda
 * y gran escalera exterior transitable de piedra con barandilla de forja que sube a la
 * portada de madera flanqueada por dos fijos acristalados con cortina blanca.
 * Sin cartel de madera ni vehículos aparcados.
 */
export function buildHouseC24(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const walkSurfaces = [];

  // Outer rectangular perimeter unifying part1 (0.25m W sliver), part2 (0.25m E sliver) & part3 (body)
  // Verified CCW winding so outward normals point strictly W, N, E, S:
  const SW = [60.79, -52.68];
  const NW = [64.67, -64.33];
  const NE = [72.03, -61.9];
  const SE = [68.42, -50.16];
  const outerRing = [SW, NW, NE, SE];

  const elevs = outerRing.map(([x, z]) => getElevation(x, z));
  const minGroundY = Math.min(...elevs);
  const baseY = minGroundY - 3.6;
  const eaveY = 12.25;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c24RubbleStone.map,
    bumpMap: materials.c24RubbleStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.93,
    metalness: 0.02,
  });
  const roofMat = createRoofMaterial(materials.c24RoofSlate, 1.0, 1.0);

  // Single unified collision footprint
  registerCollisionPoly(collisionPolys, b.id, { exterior: outerRing, holes: [] });

  for (let i = 0; i < 4; i++) {
    const p1 = outerRing[i];
    const p2 = outerRing[(i + 1) % 4];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const isMain = i === 0;
    const wallKey = `${b.id}_e${i}`;

    const wGeo = buildWallQuad(p1, p2, baseY, eaveY, 3.4, false);
    const mesh = new THREE.Mesh(wGeo, stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, eaveY, 3.4, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: isMain
        ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : getCardinalLabel(nx, nz, edgeLen),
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
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
  }

  // Unified pitched gable roof (ridge running N-S along West wall SW -> NW)
  const wdx = SW[0] - NW[0];
  const wdz = SW[1] - NW[1];
  const wLen = Math.hypot(wdx, wdz);
  const ux = wdx / wLen; // North -> South
  const uz = wdz / wLen;
  const vx = -uz; // West -> East (into building)
  const vz = ux;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [px, pz] of outerRing) {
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
  addUnifiedGableRoof(group, obb, eaveY, 0.42, roofMat, stoneMat, materials, -1, false);

  // Subtle dark metal rain gutter along West eave + vertical corner downspout at NW (s=0.025)
  const fnx = (NW[1] - SW[1]) / wLen;
  const fnz = -(NW[0] - SW[0]) / wLen;
  const placer = createFacadePlacer(SW, NW, fnx, fnz, getElevation);
  const frontDec = mainFacadeInfo.decGroup;

  const gutH = placer.placeOnFacade(0.5, eaveY - 0.14, 0.42);
  const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, obb.lenU + 0.96, 8), materials.iron);
  gutter.rotation.z = Math.PI / 2;
  gutH.add(gutter);
  frontDec.add(gutH);

  const nwG = placer.groundAtS(0.025);
  const dsH = placer.placeOnFacade(0.025, (eaveY + nwG) * 0.5, 0.12);
  dsH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, eaveY - nwG + 0.15, 8), materials.iron));
  frontDec.add(dsH);

  // --- WEST MAIN FACADE: RIGHT ENTRANCE BAY WITH WALKABLE STONE STAIRCASE (NO WOODEN SIGN!) ---
  const bayS = 0.835;
  const topY = 8.65;
  const footWorldX = NW[0] + (SW[0] - NW[0]) * bayS + fnx * 3.55;
  const footWorldZ = NW[1] + (SW[1] - NW[1]) * bayS + fnz * 3.55;
  const footY = getElevation(footWorldX, footWorldZ) + 0.05;

  const stairGroup = placer.placeOnFacade(bayS, 0, 0);
  frontDec.add(stairGroup);

  const stairW = 2.7;
  const landD = 0.95;
  const stairRun = 2.6; // descends from z=0.95 to z=3.55
  const steps = 11;
  const stepRise = (topY - footY) / steps;
  const stepD = stairRun / steps;

  // Solid masonry landing core buried cleanly into slope
  const landBaseY = 5.4;
  addBox(stairGroup, stairW, topY - landBaseY, landD, stoneMat, 0, (topY + landBaseY) * 0.5, landD * 0.5, true, true);
  addBox(stairGroup, stairW + 0.08, 0.09, landD + 0.06, materials.c24StairStone, 0, topY - 0.03, landD * 0.5, true, true);

  // 11 stone steps with dressed cut-stone treads + solid rubble stone cheek base underneath
  for (let k = 0; k < steps; k++) {
    const sy = topY - (k + 1) * stepRise;
    const cz = landD + (k + 0.5) * stepD;
    const subH = sy - landBaseY;
    addBox(stairGroup, stairW, subH, stepD + 0.04, stoneMat, 0, landBaseY + subH * 0.5, cz, true, true);
    addBox(stairGroup, stairW + 0.06, 0.075, stepD + 0.08, materials.c24StairStone, 0, sy + 0.02, cz, true, true);
  }

  // Two dark wrought-iron handrails flanking landing and descending the full stair flight
  const diagLen = Math.hypot(stairRun, topY - footY);
  const diagAng = Math.atan2(topY - footY, stairRun);
  for (const sx of [-stairW * 0.5 + 0.05, stairW * 0.5 - 0.05]) {
    // Level landing rail section
    addBox(stairGroup, 0.042, 0.042, landD, materials.iron, sx, topY + 0.92, landD * 0.5);
    addBox(stairGroup, 0.032, 0.032, landD, materials.iron, sx, topY + 0.14, landD * 0.5);
    addBox(stairGroup, 0.035, 0.94, 0.035, materials.iron, sx, topY + 0.47, 0.08);
    addBox(stairGroup, 0.035, 0.94, 0.035, materials.iron, sx, topY + 0.47, landD);
    // Sloped handrail along stairs
    const midY = (topY + footY) * 0.5;
    const midZ = landD + stairRun * 0.5;
    for (const hOff of [0.92, 0.16]) {
      const rBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, diagLen), materials.iron);
      rBar.position.set(sx, midY + hOff, midZ);
      rBar.rotation.x = diagAng;
      stairGroup.add(rBar);
    }
    // Vertical balusters down the flight
    const nBal = 9;
    for (let bi = 1; bi <= nBal; bi++) {
      const f = bi / nBal;
      const bz = landD + f * stairRun;
      const by = topY - f * (topY - footY);
      addBox(stairGroup, 0.024, 0.92, 0.024, materials.iron, sx, by + 0.46, bz);
    }
  }

  // Grand recessed wooden entrance doorway flanked by two tall 4-pane white-curtained sidelights
  const doorBaseY = topY;
  addBox(stairGroup, 2.38, 0.22, 0.22, materials.darkTimber, 0, doorBaseY + 2.42, 0.07, true);
  addBox(stairGroup, 0.16, 2.44, 0.2, materials.darkTimber, -1.11, doorBaseY + 1.22, 0.06, true);
  addBox(stairGroup, 0.16, 2.44, 0.2, materials.darkTimber, 1.11, doorBaseY + 1.22, 0.06, true);
  // Recessed warm wooden back surround & central plank door
  addBox(stairGroup, 2.08, 2.32, 0.05, materials.darkTimber, 0, doorBaseY + 1.16, 0.025);
  addBox(stairGroup, 1.06, 2.26, 0.07, materials.c24DoorWood, 0, doorBaseY + 1.13, 0.045, true);
  // Subtle dark door handle plate
  addBox(stairGroup, 0.045, 0.16, 0.04, materials.iron, 0.36, doorBaseY + 1.06, 0.095);
  // Flanking tall 4-pane white-curtained glass sidelight panels
  addBox(stairGroup, 0.44, 2.18, 0.05, materials.c24SidelightCurtain, -0.78, doorBaseY + 1.15, 0.045);
  addBox(stairGroup, 0.44, 2.18, 0.05, materials.c24SidelightCurtain, 0.78, doorBaseY + 1.15, 0.045);

  // Register height-aware walkable surface covering steps + top landing
  const txDir = (SW[0] - NW[0]) / wLen;
  const tzDir = (SW[1] - NW[1]) / wLen;
  const bayCx = NW[0] + (SW[0] - NW[0]) * bayS;
  const bayCz = NW[1] + (SW[1] - NW[1]) * bayS;
  const stPt = (u, d) => [bayCx + u * txDir + d * fnx, bayCz + u * tzDir + d * fnz];
  const hw = stairW * 0.5 - 0.06;
  walkSurfaces.push(
    makeWalkQuad(
      [stPt(-hw, -0.05), stPt(hw, -0.05), stPt(hw, landD + stairRun + 0.35), stPt(-hw, landD + stairRun + 0.35)],
      (wx, wz) => {
        const dOut = (wx - bayCx) * fnx + (wz - bayCz) * fnz;
        if (dOut <= landD) return topY;
        const t = Math.max(0, Math.min(1, (dOut - landD) / stairRun));
        return topY - t * (topY - footY);
      }
    )
  );

  // Subtle recessed wooden barn windows on South alley gable (e3) & East rear (e2)
  const addSecondaryWin = (p1, p2, wallInfo, s, y) => {
    const el = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const p = createFacadePlacer(p1, p2, (p2[1] - p1[1]) / el, -(p2[0] - p1[0]) / el, getElevation);
    const wh = p.placeOnFacade(s, y, 0.03);
    addBox(wh, 0.96, 1.16, 0.1, materials.c24StairStone, 0, 0, 0.03);
    addBox(wh, 0.74, 0.94, 0.06, materials.c24DoorWood, 0, 0, 0.05);
    addBox(wh, 0.54, 0.74, 0.04, materials.darkGlass, 0, 0, 0.07);
    wallInfo.decGroup.add(wh);
  };
  addSecondaryWin(SE, SW, wallsMap.get(`${b.id}_e3`), 0.5, 9.85);
  addSecondaryWin(NE, SE, wallsMap.get(`${b.id}_e2`), 0.35, 9.95);
  addSecondaryWin(NE, SE, wallsMap.get(`${b.id}_e2`), 0.72, 9.95);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 14.1,
    walkSurfaces,
    customFocus: {
      x: 50.5,
      z: -55.0,
      lookX: 62.5,
      lookZ: -56.5,
      pitch: 0.08,
    },
    customStyleLabel: 'Arquitectura real modelada en 3D (mampostería rústica, escalera exterior transitable de piedra y portada acristalada)',
  };
}
