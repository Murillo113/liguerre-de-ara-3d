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
  // Reusable recessed 4-pane (2x2) casement window builder for C-05 tower openings
  const addC05CasementWindow = (holder, w, h, opts = {}) => {
    const {
      lintelMat = materials.c05WeatheredWood,
      lintelH = 0.13,
      lintelOver = 0.11,
      sillMat = materials.lintelStone,
      revealMat = materials.lintelStone,
    } = opts;
    // Deep dark interior room backing
    addBox(holder, w, h, 0.04, materials.belfryDark, 0, 0, 0.008);
    // Stone reveal cheeks framing recessed opening
    addBox(holder, 0.075, h, 0.095, revealMat, -w * 0.5 - 0.025, 0, 0.032, false, true);
    addBox(holder, 0.075, h, 0.095, revealMat, w * 0.5 + 0.025, 0, 0.032, false, true);
    // Rough-hewn projecting lintel above & pale sloped stone sill below
    addBox(holder, w + lintelOver * 2, lintelH, 0.16, lintelMat, 0, h * 0.5 + lintelH * 0.5 - 0.01, 0.055, true, true);
    addBox(holder, w + 0.10, 0.09, 0.16, sillMat, 0, -h * 0.5 - 0.035, 0.055, true, true);

    // 3D weathered wood outer frame
    const fr = 0.055;
    addBox(holder, w, fr, 0.055, materials.c05WeatheredWood, 0, h * 0.5 - fr * 0.5, 0.038);
    addBox(holder, w, fr, 0.055, materials.c05WeatheredWood, 0, -h * 0.5 + fr * 0.5, 0.038);
    addBox(holder, fr, h, 0.055, materials.c05WeatheredWood, -w * 0.5 + fr * 0.5, 0, 0.038);
    addBox(holder, fr, h, 0.055, materials.c05WeatheredWood, w * 0.5 - fr * 0.5, 0, 0.038);

    // 4 reflective sky-tinted panes (2x2) + center meeting stile & horizontal cross-muntin
    const innerW = w - fr * 2;
    const innerH = h - fr * 2;
    const paneW = (innerW - 0.06) * 0.5;
    const paneH = (innerH - 0.045) * 0.5;
    for (let cx = 0; cx < 2; cx++) {
      for (let ry = 0; ry < 2; ry++) {
        const px = (cx === 0 ? -1 : 1) * (paneW * 0.5 + 0.03);
        const py = (ry === 0 ? -1 : 1) * (paneH * 0.5 + 0.0225);
        const gMat = (cx + ry) % 2 === 0 ? materials.c05GalleryGlass : materials.c05GalleryGlassAlt;
        addBox(holder, paneW, paneH, 0.022, gMat, px, py, 0.032);
      }
    }
    addBox(holder, 0.06, innerH + 0.01, 0.058, materials.c05WeatheredWood, 0, 0, 0.044, true);
    addBox(holder, innerW + 0.01, 0.045, 0.054, materials.c05WeatheredWood, 0, 0, 0.044, true);
  };

  if (part2) {
    const p2e0 = wallsMap.get(`${part2.id}_e0`);
    if (p2e0) {
      const sp1 = part2.exterior[0];
      const sp2 = part2.exterior[1];
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const placer = createFacadePlacer(sp1, sp2, (sp2[1] - sp1[1]) / sLen, -(sp2[0] - sp1[0]) / sLen, getElevation);

      // Top floor: 6-bay glazed gallery (mirador acristalado, 3 double-casement pairs x 3 stacked panes = 18 panes)
      const galH = placer.placeOnFacade(0.5, p2TopY - 1.05, 0.02);
      const gw = sLen * 0.86;
      const gh = 1.60;
      // Deep dark interior room backing + outer stone reveal cheeks
      addBox(galH, gw + 0.04, gh + 0.04, 0.04, materials.belfryDark, 0, 0, 0.008);
      addBox(galH, 0.08, gh + 0.06, 0.11, materials.lintelStone, -gw * 0.5 - 0.04, 0, 0.038, false, true);
      addBox(galH, 0.08, gh + 0.06, 0.11, materials.lintelStone, gw * 0.5 + 0.04, 0, 0.038, false, true);
      // Weathered timber head lintel tucked under eave + projecting wooden sill
      addBox(galH, gw + 0.18, 0.12, 0.14, materials.c05WeatheredWood, 0, gh * 0.5 + 0.055, 0.052, true, true);
      addBox(galH, gw + 0.14, 0.09, 0.16, materials.c05WeatheredWood, 0, -gh * 0.5 - 0.045, 0.062, true, true);

      // 2 thicker vertical structural mullions dividing gallery into 3 double-casement pairs
      for (const mx of [-gw / 6, gw / 6]) {
        addBox(galH, 0.085, gh + 0.02, 0.09, materials.c05WeatheredWood, mx, 0, 0.052, true);
      }

      // 6 columns x 3 stacked panes (col 0 middle pane dark/open; col 4 leaf slightly ajar)
      const colW = gw / 6;
      const paneInnerH = (gh - 0.16) / 3;
      for (let c = 0; c < 6; c++) {
        const cx = ((c + 0.5) / 6 - 0.5) * gw;
        const leafGrp = new THREE.Group();
        if (c === 4) {
          // Hinged at right edge, angled subtly outward (~0.16 rad) to catch sky reflection like image.png
          leafGrp.position.set(cx + colW * 0.5 - 0.015, 0, 0.042);
          leafGrp.rotation.y = 0.16;
          const offX = -(colW * 0.5 - 0.015);
          addBox(leafGrp, 0.04, gh, 0.05, materials.c05WeatheredWood, offX - colW * 0.5 + 0.02, 0, 0);
          addBox(leafGrp, 0.04, gh, 0.05, materials.c05WeatheredWood, offX + colW * 0.5 - 0.02, 0, 0);
          for (const hy of [-paneInnerH * 0.5 - 0.016, paneInnerH * 0.5 + 0.016]) {
            addBox(leafGrp, colW - 0.03, 0.032, 0.046, materials.c05WeatheredWood, offX, hy, 0);
          }
          for (let r = 0; r < 3; r++) {
            const py = (r - 1) * (paneInnerH + 0.032);
            const gMat = r % 2 === 0 ? materials.c05GalleryGlassAlt : materials.c05GalleryGlass;
            addBox(leafGrp, colW - 0.07, paneInnerH, 0.02, gMat, offX, py, -0.008);
          }
        } else {
          leafGrp.position.set(cx, 0, 0.042);
          addBox(leafGrp, 0.04, gh, 0.05, materials.c05WeatheredWood, -colW * 0.5 + 0.02, 0, 0);
          addBox(leafGrp, 0.04, gh, 0.05, materials.c05WeatheredWood, colW * 0.5 - 0.02, 0, 0);
          addBox(leafGrp, colW - 0.02, 0.04, 0.05, materials.c05WeatheredWood, 0, gh * 0.5 - 0.02, 0);
          addBox(leafGrp, colW - 0.02, 0.04, 0.05, materials.c05WeatheredWood, 0, -gh * 0.5 + 0.02, 0);
          for (const hy of [-paneInnerH * 0.5 - 0.016, paneInnerH * 0.5 + 0.016]) {
            addBox(leafGrp, colW - 0.03, 0.032, 0.046, materials.c05WeatheredWood, 0, hy, 0);
          }
          for (let r = 0; r < 3; r++) {
            if (c === 0 && r === 1) continue; // open/dark pane matching reference photo
            const py = (r - 1) * (paneInnerH + 0.032);
            const gMat = (c + r) % 2 === 0 ? materials.c05GalleryGlass : materials.c05GalleryGlassAlt;
            addBox(leafGrp, colW - 0.07, paneInnerH, 0.02, gMat, 0, py, -0.008);
          }
        }
        galH.add(leafGrp);
      }

      // Plastered horizontal apron band (antepecho) + drip ledge directly beneath gallery sill
      addBox(galH, gw + 0.10, 0.44, 0.06, materials.c05GalleryApronPlaster, 0, -gh * 0.5 - 0.31, 0.03, false, true);
      addBox(galH, gw + 0.16, 0.07, 0.12, materials.lintelStone, 0, -gh * 0.5 - 0.565, 0.045, true, true);
      p2e0.decGroup.add(galH);

      // Mid floor: recessed rustic 4-pane (2x2) casement window (s=0.46, clear below apron drip ledge)
      const midWH = placer.placeOnFacade(0.46, p2TopY - 3.15, 0.02);
      addC05CasementWindow(midWH, 1.04, 0.94, {
        lintelMat: materials.c05WeatheredWood,
        lintelH: 0.13,
        lintelOver: 0.11,
      });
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

    // Mid-level recessed 4-pane casement window on tower (s=0.36)
    const tG = tPlacer.groundAtS(0.36);
    const tMidWH = tPlacer.placeOnFacade(0.36, tG + 2.55, 0.02);
    addC05CasementWindow(tMidWH, 0.90, 1.00, {
      lintelMat: materials.lintelStone,
      lintelH: 0.12,
      lintelOver: 0.09,
    });
    towerWestEntry.decGroup.add(tMidWH);

    // Upper recessed 4-pane casement window on tower (s=0.36)
    const tTopWH = tPlacer.placeOnFacade(0.36, p2TopY - 1.35, 0.02);
    addC05CasementWindow(tTopWH, 0.74, 0.88, {
      lintelMat: materials.c05WeatheredWood,
      lintelH: 0.11,
      lintelOver: 0.09,
    });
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

  // --- 4. STRAIGHT GARDEN STONE WALL (P0 -> P1) + 2-BAY BLACK WIRE-MESH FENCE (P1 -> P2) TO C-13 STAIRS ---
  const P0 = [-8.50, 25.46]; // C-05 SW tower corner
  const P1 = [-6.68, 30.85]; // Wall-to-fence junction
  const P2 = [-4.86, 36.24]; // C-13 exterior barn staircase stone newel post

  const registerThinWallCol = (a, c, halfW, extra = null) => {
    const dx = c[0] - a[0];
    const dz = c[1] - a[1];
    const l = Math.hypot(dx, dz) || 1;
    const nx = (-dz / l) * halfW;
    const nz = (dx / l) * halfW;
    registerCollisionPoly(
      collisionPolys,
      b.id,
      {
        exterior: [
          [a[0] + nx, a[1] + nz],
          [c[0] + nx, c[1] + nz],
          [c[0] - nx, c[1] - nz],
          [a[0] - nx, a[1] - nz],
        ],
        holes: [],
      },
      { jumpable: true, ...(extra || {}) }
    );
  };

  // 4A. Straight terrain-following dry-stone garden wall (P0 -> P1, 5.69 m) with coping cap & end faces
  const wallMat = new THREE.MeshStandardMaterial({
    map: materials.entranceDryStone.map,
    bumpMap: materials.entranceDryStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    side: THREE.DoubleSide,
  });
  const copingMat = materials.lintelStone.clone();
  copingMat.side = THREE.DoubleSide;

  const wDx = P1[0] - P0[0];
  const wDz = P1[1] - P0[1];
  const wTotalLen = Math.hypot(wDx, wDz);
  const wNx = -wDz / wTotalLen;
  const wNz = wDx / wTotalLen;
  const wHalf = 0.24;
  const cHalf = 0.28;
  const segs = 5;
  const wVerts = [];
  const wUvs = [];
  const cVerts = [];
  const cUvs = [];
  const pushQuad = (verts, uvs, a, c, d, e, u0, v0, u1, v1) => {
    verts.push(...a, ...c, ...d, ...a, ...d, ...e);
    uvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
  };
  const samples = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = P0[0] + wDx * t;
    const z = P0[1] + wDz * t;
    const gy = getElevation(x, z);
    samples.push({ x, z, bot: gy - 0.85, top: gy + 1.18, u: (t * wTotalLen) / 2.6 });
  }
  for (let i = 0; i < segs; i++) {
    const s0 = samples[i];
    const s1 = samples[i + 1];
    // Both side faces
    for (const side of [1, -1]) {
      const f0 = [s0.x + wNx * wHalf * side, s0.bot, s0.z + wNz * wHalf * side];
      const f1 = [s1.x + wNx * wHalf * side, s1.bot, s1.z + wNz * wHalf * side];
      const f2 = [s1.x + wNx * wHalf * side, s1.top, s1.z + wNz * wHalf * side];
      const f3 = [s0.x + wNx * wHalf * side, s0.top, s0.z + wNz * wHalf * side];
      pushQuad(wVerts, wUvs, f0, f1, f2, f3, s0.u, 0, s1.u, (s0.top - s0.bot) / 2.2);

      // Coping side skirt (0.11 m thick)
      const cf0 = [s0.x + wNx * cHalf * side, s0.top, s0.z + wNz * cHalf * side];
      const cf1 = [s1.x + wNx * cHalf * side, s1.top, s1.z + wNz * cHalf * side];
      const cf2 = [s1.x + wNx * cHalf * side, s1.top + 0.11, s1.z + wNz * cHalf * side];
      const cf3 = [s0.x + wNx * cHalf * side, s0.top + 0.11, s0.z + wNz * cHalf * side];
      pushQuad(cVerts, cUvs, cf0, cf1, cf2, cf3, s0.u, 0, s1.u, 0.25);
    }
    // Coping top surface
    pushQuad(
      cVerts, cUvs,
      [s0.x + wNx * cHalf, s0.top + 0.11, s0.z + wNz * cHalf],
      [s1.x + wNx * cHalf, s1.top + 0.11, s1.z + wNz * cHalf],
      [s1.x - wNx * cHalf, s1.top + 0.11, s1.z - wNz * cHalf],
      [s0.x - wNx * cHalf, s0.top + 0.11, s0.z - wNz * cHalf],
      s0.u, 0, s1.u, 0.5
    );
  }
  // End caps closing P0 & P1 cleanly (so P1 shows a solid vertical stone face meeting the fence)
  for (const sEnd of [samples[0], samples[segs]]) {
    pushQuad(
      wVerts, wUvs,
      [sEnd.x - wNx * wHalf, sEnd.bot, sEnd.z - wNz * wHalf],
      [sEnd.x + wNx * wHalf, sEnd.bot, sEnd.z + wNz * wHalf],
      [sEnd.x + wNx * wHalf, sEnd.top, sEnd.z + wNz * wHalf],
      [sEnd.x - wNx * wHalf, sEnd.top, sEnd.z - wNz * wHalf],
      0, 0, 0.35, 1.0
    );
    pushQuad(
      cVerts, cUvs,
      [sEnd.x - wNx * cHalf, sEnd.top, sEnd.z - wNz * cHalf],
      [sEnd.x + wNx * cHalf, sEnd.top, sEnd.z + wNz * cHalf],
      [sEnd.x + wNx * cHalf, sEnd.top + 0.11, sEnd.z + wNz * cHalf],
      [sEnd.x - wNx * cHalf, sEnd.top + 0.11, sEnd.z - wNz * cHalf],
      0, 0, 0.4, 0.25
    );
  }
  const gwGeo = new THREE.BufferGeometry();
  gwGeo.setAttribute('position', new THREE.Float32BufferAttribute(wVerts, 3));
  gwGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wUvs, 2));
  gwGeo.computeVertexNormals();
  const gwMesh = new THREE.Mesh(gwGeo, wallMat);
  gwMesh.castShadow = true;
  gwMesh.receiveShadow = true;
  group.add(gwMesh);

  const gcGeo = new THREE.BufferGeometry();
  gcGeo.setAttribute('position', new THREE.Float32BufferAttribute(cVerts, 3));
  gcGeo.setAttribute('uv', new THREE.Float32BufferAttribute(cUvs, 2));
  gcGeo.computeVertexNormals();
  const gcMesh = new THREE.Mesh(gcGeo, copingMat);
  gcMesh.castShadow = true;
  gcMesh.receiveShadow = true;
  group.add(gcMesh);
  registerThinWallCol(P0, P1, 0.24);

  // 4B. 2-bay black steel-frame + welded wire-mesh fence spanning P1 -> P2 directly to C-13 stairs
  const fDx = P2[0] - P1[0];
  const fDz = P2[1] - P1[1];
  const fPtAt = (t) => {
    const x = P1[0] + fDx * t;
    const z = P1[1] + fDz * t;
    return [x, getElevation(x, z), z];
  };
  const postTs = [0.015, 0.50, 0.985];
  for (const t of postTs) {
    const [px, py, pz] = fPtAt(t);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.068, 1.24, 0.068), materials.iron);
    post.position.set(px, py + 0.46, pz); // buried 0.16 m into ground, rises 1.08 m above
    post.castShadow = true;
    post.receiveShadow = true;
    group.add(post);
  }
  const addFenceRail = (t0, t1, hOff) => {
    const a = fPtAt(t0);
    const c = fPtAt(t1);
    const vA = new THREE.Vector3(a[0], a[1] + hOff, a[2]);
    const vC = new THREE.Vector3(c[0], c[1] + hOff, c[2]);
    const dir = new THREE.Vector3().subVectors(vC, vA);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(dir.length(), 0.045, 0.045), materials.iron);
    rail.position.copy(vA).add(vC).multiplyScalar(0.5);
    rail.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.normalize());
    rail.castShadow = true;
    group.add(rail);
  };
  for (const hOff of [1.06, 0.56, 0.12]) {
    addFenceRail(0.0, 1.0, hOff);
  }
  // 2 welded black wire-mesh panels (one per bay) letting the green meadow show right through
  const meshVerts = [];
  const meshUvs = [];
  for (const [ta, tb] of [[0.015, 0.50], [0.50, 0.985]]) {
    const a = fPtAt(ta);
    const c = fPtAt(tb);
    pushQuad(
      meshVerts, meshUvs,
      [a[0], a[1] + 0.12, a[2]],
      [c[0], c[1] + 0.12, c[2]],
      [c[0], c[1] + 1.06, c[2]],
      [a[0], a[1] + 1.06, a[2]],
      0, 0, 1, 1
    );
  }
  const meshGeo = new THREE.BufferGeometry();
  meshGeo.setAttribute('position', new THREE.Float32BufferAttribute(meshVerts, 3));
  meshGeo.setAttribute('uv', new THREE.Float32BufferAttribute(meshUvs, 2));
  meshGeo.computeVertexNormals();
  const fenceMesh = new THREE.Mesh(meshGeo, materials.c05WireMeshMat);
  fenceMesh.castShadow = true;
  group.add(fenceMesh);
  registerThinWallCol(P1, P2, 0.06, { maxRadius: 0.34 });

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: buildingMaxY + 0.6,
    lanternRefs,
    customStyleLabel:
      'Arquitectura real modelada en 3D (mampostería, galería acristalada de 18 cristales, ventanas con cuarterones, persiana verde, murete recto y vallado metálico de jardín)',
  };
}
