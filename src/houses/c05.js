import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
  addFlatWingRoofCap,
} from './helpers.js';

/**
 * Adds a vintage black wrought-iron wall lantern with warm glowing glass + point light.
 */
function addC05WallLantern(parent, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.05, 0.28, 0.05, materials.iron, 0, -0.04, 0.03);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, 0, 0.06, armLen * 0.5);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.03), materials.iron);
  brace.position.set(0, -0.03, armLen * 0.36);
  brace.rotation.x = 0.72;
  lamp.add(brace);

  const hz = armLen - 0.04;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.15, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.0, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.23, 0.17), glassMat);
  glass.position.set(0, -0.16, hz);
  lamp.add(glass);

  const light = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
  light.position.set(0, -0.2, hz + 0.16);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Casa C-05 (C/ Única, nº 18 — esquina Calle de San Ramón):
 * revoco ocre-beige envejecido sobre piedra, torreón Sur con galería acristalada de 5 vanos,
 * ala baja con terraza plana y barandilla de hierro + contraventana verde,
 * fachada lateral Oeste (C/ San Ramón) con persiana enrollable verde, antepecho,
 * farol de pared, bajante, caja eléctrica, placa "Calle de S. Ramón" y murete de jardín delantero.
 */
export function buildHouseC05(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));

  // Sobrarbe stone masonry for all walls of C-05
  const wallStonePair = materials.stones[0];
  const plasterMat = new THREE.MeshStandardMaterial({
    map: wallStonePair.map,
    bumpMap: wallStonePair.bumpMap,
    bumpScale: 0.12,
    roughness: 0.92,
    metalness: 0.02,
  });
  const slateRoofMat = createRoofMaterial(materials.roofs[0], 1.0, 1.0);

  const allPts = b.parts.flatMap((p) => p.exterior);
  const minG = Math.min(...allPts.map(([x, z]) => getElevation(x, z)));
  const maxG = Math.max(...allPts.map(([x, z]) => getElevation(x, z)));
  const baseY = minG - 3.6;

  const p1TopY = maxG + 6.4;  // Lower 2-story wing + roof terrace
  const p2TopY = maxG + 9.2;  // Higher 4-story tower with glazed gallery

  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;
    const wallTopY = part === part2 ? p2TopY : p1TopY;
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;
    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFrontSouth = (part === part2 && i === 0) || (part === part1 && i === 7);
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.4, false);
      const mesh = new THREE.Mesh(wGeo, plasterMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFrontSouth };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.4, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontSouth };
      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isFrontSouth
          ? `Fachada Sur (Jardín) · ${edgeLen.toFixed(1).replace('.', ',')} m`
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
      wallsMap.set(wallKey, wallInfo);
      if (part === part2 && i === 0) mainFacadeInfo = wallInfo;
    }
  }

  // --- 1. SOUTH GARDEN FACADE: TOWER (part2_e0) ---
  if (part2) {
    const p2e0 = wallsMap.get(`${part2.id}_e0`);
    if (p2e0) {
      const sp1 = part2.exterior[0];
      const sp2 = part2.exterior[1];
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const placer = createFacadePlacer(sp1, sp2, (sp2[1] - sp1[1]) / sLen, -(sp2[0] - sp1[0]) / sLen, getElevation);

      // Top floor: 5-bay glazed gallery (mirador acristalado)
      const galH = placer.placeOnFacade(0.5, p2TopY - 1.15, 0.03);
      const gw = sLen * 0.82;
      const gh = 1.55;
      addBox(galH, gw + 0.12, gh + 0.12, 0.08, materials.c02DarkWood, 0, 0, 0.02, true);
      addBox(galH, gw, gh, 0.05, materials.darkGlass, 0, 0, 0.045);
      for (let m = 1; m < 5; m++) {
        addBox(galH, 0.045, gh, 0.06, materials.c02DarkWood, ((m / 5) - 0.5) * gw, 0, 0.055);
      }
      addBox(galH, gw, 0.045, 0.06, materials.c02DarkWood, 0, 0.18, 0.055);
      p2e0.decGroup.add(galH);

      // Mid floor: small square wooden-framed window
      const midWH = placer.placeOnFacade(0.5, p2TopY - 3.15, 0.03);
      addBox(midWH, 0.92, 0.92, 0.08, materials.c02DarkWood, 0, 0, 0.025);
      addBox(midWH, 0.74, 0.74, 0.05, materials.darkGlass, 0, 0, 0.05);
      addBox(midWH, 0.04, 0.74, 0.06, materials.c02DarkWood, 0, 0, 0.06);
      p2e0.decGroup.add(midWH);
    }
    // Sloped slate roof cap on tower
    addFlatWingRoofCap(group, part2.exterior, p2TopY, slateRoofMat, 3.0);
  }

  // --- 2. SOUTH GARDEN FACADE: LOWER WING + TERRACE (part1_e7) ---
  if (part1) {
    const p1e7 = wallsMap.get(`${part1.id}_e7`);
    if (p1e7) {
      const sp1 = part1.exterior[7];
      const sp2 = part1.exterior[0];
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const placer = createFacadePlacer(sp1, sp2, (sp2[1] - sp1[1]) / sLen, -(sp2[0] - sp1[0]) / sLen, getElevation);

      // 1st floor: tall green-shuttered French window
      const f1H = placer.placeOnFacade(0.5, p1TopY - 1.55, 0.03);
      addBox(f1H, 1.02, 1.85, 0.07, materials.belfryDark, 0, 0, 0.02);
      addBox(f1H, 0.88, 1.72, 0.05, materials.shutterColors[0], 0, 0, 0.045);
      p1e7.decGroup.add(f1H);

      // Ground floor: small wooden-framed window
      const gH = placer.placeOnFacade(0.5, placer.groundAtS(0.5) + 1.45, 0.03);
      addBox(gH, 0.88, 1.15, 0.07, materials.c02DarkWood, 0, 0, 0.025);
      addBox(gH, 0.72, 0.98, 0.05, materials.darkGlass, 0, 0, 0.048);
      p1e7.decGroup.add(gH);

      // Terrace wrought-iron railing along top of South edge
      const railH = placer.placeOnFacade(0.5, p1TopY + 0.52, 0.08);
      addBox(railH, sLen - 0.12, 0.035, 0.035, materials.iron, 0, 0.48, 0);
      addBox(railH, sLen - 0.12, 0.03, 0.03, materials.iron, 0, -0.42, 0);
      for (let k = 0; k < 14; k++) {
        addBox(railH, 0.022, 0.95, 0.022, materials.iron, ((k / 13) - 0.5) * (sLen - 0.2), 0.02, 0);
      }
      p1e7.decGroup.add(railH);
    }
    addFlatWingRoofCap(group, part1.exterior, p1TopY, slateRoofMat, 3.2);
  }

  // --- 3. WEST STREET FACADE (CALLE DE SAN RAMÓN: part1_e2, s=0 North/left .. s=1 South/right) ---
  const westEntry = part1 && wallsMap.get(`${part1.id}_e2`);
  if (westEntry) {
    const wp1 = part1.exterior[2]; // (-7.86, 22.97) South end (s=1)
    const wp2 = part1.exterior[3]; // (-5.98, 15.73) North end (s=0)
    const wLen = Math.hypot(wp2[0] - wp1[0], wp2[1] - wp1[1]);
    const wPlacer = createFacadePlacer(wp1, wp2, (wp2[1] - wp1[1]) / wLen, -(wp2[0] - wp1[0]) / wLen, getElevation);

    // Left (North, s=0.26): large window with green rolled shutter (persiana enrollable verde) + iron antepecho
    const gShutH = wPlacer.placeOnFacade(0.26, p1TopY - 2.35, 0.03);
    addBox(gShutH, 1.48, 1.95, 0.07, materials.belfryDark, 0, 0, 0.02);
    addBox(gShutH, 1.38, 1.85, 0.05, materials.shutterColors[0], 0, 0, 0.045);
    addBox(gShutH, 1.48, 0.035, 0.035, materials.iron, 0, -0.35, 0.10);
    for (let k = -3; k <= 3; k++) {
      addBox(gShutH, 0.02, 0.62, 0.02, materials.iron, k * 0.21, -0.66, 0.10);
    }
    westEntry.decGroup.add(gShutH);

    // Upper small stone-framed window above green shutter (s=0.26)
    const smWH = wPlacer.placeOnFacade(0.26, p1TopY - 0.72, 0.03);
    addBox(smWH, 0.78, 0.68, 0.07, materials.lintelStone, 0, 0, 0.02);
    addBox(smWH, 0.58, 0.50, 0.05, materials.belfryDark, 0, 0, 0.045);
    westEntry.decGroup.add(smWH);

    // Right (South, s=0.60): 1st-floor recessed window + ground-floor wooden door
    const rWH = wPlacer.placeOnFacade(0.60, p1TopY - 2.25, 0.03);
    addBox(rWH, 0.92, 1.32, 0.07, materials.lintelStone, 0, 0, 0.02);
    addBox(rWH, 0.74, 1.14, 0.05, materials.darkGlass, 0, 0, 0.045);
    westEntry.decGroup.add(rWH);

    const rDoorG = wPlacer.groundAtS(0.60);
    const rDoorH = wPlacer.placeOnFacade(0.60, rDoorG + 1.0, 0.03);
    addBox(rDoorH, 1.08, 2.02, 0.07, materials.lintelStone, 0, 0, 0.02);
    addBox(rDoorH, 0.90, 1.90, 0.05, materials.c02DarkWood, 0, 0, 0.045);
    westEntry.decGroup.add(rDoorH);

    // Vintage wall lantern (s=0.80) + vertical black downspout at seam with tower (s=0.96)
    const lG = wPlacer.groundAtS(0.80);
    const lampH = wPlacer.placeOnFacade(0.80, lG + 4.05, 0.04);
    lanternRefs.push(addC05WallLantern(lampH, 0.58, materials));
    westEntry.decGroup.add(lampH);

    const sG = wPlacer.groundAtS(0.96);
    const pipeH = wPlacer.placeOnFacade(0.96, (p1TopY + sG) * 0.5, 0.09);
    pipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, p1TopY - sG, 8), materials.iron));
    westEntry.decGroup.add(pipeH);
  }

  // --- 3B. TOWER WEST FACADE (part2_e1: s=0 North/left .. s=1 South/right) ---
  const towerWestEntry = part2 && wallsMap.get(`${part2.id}_e1`);
  if (towerWestEntry) {
    const tp1 = part2.exterior[1]; // (-8.50, 25.46) South end (s=1)
    const tp2 = part2.exterior[2]; // (-7.86, 22.97) North end (s=0)
    const tLen = Math.hypot(tp2[0] - tp1[0], tp2[1] - tp1[1]);
    const tPlacer = createFacadePlacer(tp1, tp2, (tp2[1] - tp1[1]) / tLen, -(tp2[0] - tp1[0]) / tLen, getElevation);

    // Mid-level wooden-framed window on tower (s=0.36)
    const tG = tPlacer.groundAtS(0.36);
    const tMidWH = tPlacer.placeOnFacade(0.36, tG + 2.55, 0.03);
    addBox(tMidWH, 0.96, 1.08, 0.07, materials.lintelStone, 0, 0, 0.02);
    addBox(tMidWH, 0.78, 0.90, 0.05, materials.c02DarkWood, 0, 0, 0.045);
    addBox(tMidWH, 0.62, 0.74, 0.04, materials.darkGlass, 0, 0, 0.062);
    towerWestEntry.decGroup.add(tMidWH);

    // Upper tower window (s=0.36)
    const tTopWH = tPlacer.placeOnFacade(0.36, p2TopY - 1.35, 0.03);
    addBox(tTopWH, 0.78, 0.96, 0.07, materials.lintelStone, 0, 0, 0.02);
    addBox(tTopWH, 0.60, 0.78, 0.05, materials.belfryDark, 0, 0, 0.045);
    towerWestEntry.decGroup.add(tTopWH);

    // White electrical box + "Calle de S. Ramón" ceramic sign on tower corner
    const eBoxH = tPlacer.placeOnFacade(0.68, tG + 3.45, 0.05);
    addBox(eBoxH, 0.34, 0.45, 0.14, materials.c01CreamPlaster, 0, 0, 0.04, true);
    towerWestEntry.decGroup.add(eBoxH);

    const signH = tPlacer.placeOnFacade(0.86, tG + 2.15, 0.03);
    addBox(signH, 0.38, 0.28, 0.03, materials.c01BlueTrim, 0, 0, 0.02);
    addBox(signH, 0.32, 0.22, 0.035, materials.c01CreamPlaster, 0, 0, 0.025);
    towerWestEntry.decGroup.add(signH);
  }

  // --- 4. FRONT GARDEN DRY-STONE WALL (South of C-05) ---
  const wallPts = [
    [-8.5, 25.5],
    [-7.5, 31.2],
    [-1.2, 29.5],
    [-1.33, 27.46],
  ];
  const stonePair = materials.stones[1];
  const gardenWallMat = new THREE.MeshStandardMaterial({
    map: stonePair.map,
    bumpMap: stonePair.bumpMap,
    bumpScale: 0.1,
    roughness: 0.92,
  });
  for (let i = 0; i < wallPts.length - 1; i++) {
    const [ax, az] = wallPts[i];
    const [bx, bz] = wallPts[i + 1];
    const len = Math.hypot(bx - ax, bz - az);
    const mx = (ax + bx) * 0.5;
    const mz = (az + bz) * 0.5;
    const gy = getElevation(mx, mz);
    const wh = new THREE.Group();
    wh.position.set(mx, gy + 0.55, mz);
    wh.rotation.y = Math.atan2(-(bz - az), bx - ax);
    addBox(wh, len, 1.25, 0.42, gardenWallMat, 0, 0, 0, true, true);
    group.add(wh);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: buildingMaxY + 0.6,
    lanternRefs,
    customStyleLabel:
      'Arquitectura real modelada en 3D (revoco ocre envejecido, galería acristalada, terraza con barandilla, persiana verde y murete de jardín)',
  };
}
