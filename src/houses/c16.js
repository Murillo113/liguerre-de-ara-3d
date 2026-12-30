import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  getCardinalLabel,
  registerCollisionPoly,
} from './helpers.js';

/**
 * Vertical wall quad whose top edge slopes linearly from topY1 (at p1) to topY2 (at p2).
 * Outward normal matches buildWallQuad: (p2.z - p1.z, 0, -(p2.x - p1.x)).
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileM = 3.4, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    x1, baseY, z1,
    x1, topY1, z1,
    x2, topY2, z2,
    x1, baseY, z1,
    x2, topY2, z2,
    x2, baseY, z2,
  ]);
  const maxU = fullUV ? 1.0 : len / tileM;
  const v1 = fullUV ? 1.0 : (topY1 - baseY) / tileM;
  const v2 = fullUV ? 1.0 : (topY2 - baseY) / tileM;
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a double-sided tiled roof quad with metric UVs.
 */
function addRoofQuad(group, a, b, c, d, mat, scaleU = 3.0, scaleV = 2.6) {
  const lenU = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const lenV = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
  const uMax = lenU / scaleU;
  const vMax = lenV / scaleV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vMax, 0, 0, uMax, vMax, 0, vMax], 2)
  );
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

/**
 * Adds a slim recessed dark-wood/plaster window on C-16 facades.
 */
function addRecessedWindow(parent, w, h, depth, plasterMat, timberMat, glassMat, x, y, z, revealMat = null) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  const jambMat = revealMat || plasterMat;
  // Dark interior backing & recessed plastered reveal cheeks
  addBox(grp, w, h, 0.04, glassMat, 0, 0, 0.02);
  addBox(grp, 0.06, h, depth, jambMat, -w * 0.5 + 0.03, 0, depth * 0.5, true);
  addBox(grp, 0.06, h, depth, jambMat, w * 0.5 - 0.03, 0, depth * 0.5, true);
  addBox(grp, w, 0.06, depth, jambMat, 0, h * 0.5 - 0.03, depth * 0.5, true);
  addBox(grp, w, 0.07, depth + 0.04, jambMat, 0, -h * 0.5 + 0.02, depth * 0.5 + 0.02, true);
  // Inner wood window frame & center mullion
  addBox(grp, w - 0.14, 0.05, 0.05, timberMat, 0, h * 0.5 - 0.08, 0.06);
  addBox(grp, w - 0.14, 0.05, 0.05, timberMat, 0, -h * 0.5 + 0.08, 0.06);
  addBox(grp, 0.05, h - 0.12, 0.05, timberMat, -w * 0.5 + 0.08, 0, 0.06);
  addBox(grp, 0.05, h - 0.12, 0.05, timberMat, w * 0.5 - 0.08, 0, 0.06);
  addBox(grp, 0.035, h - 0.16, 0.04, timberMat, 0, 0, 0.06);
  parent.add(grp);
}

/**
 * Adds a deeply recessed traditional wooden plank doorway with shadowed plaster reveals,
 * frame seam, iron handle, and low stone/concrete threshold step.
 */
function addRecessedDoorway(parent, w, h, depth, plasterMat, revealMat, doorMat, thresholdMat, x, y, z) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  const darkRecessMat = new THREE.MeshStandardMaterial({ color: 0x1c120c, roughness: 0.96, metalness: 0.01 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.62, metalness: 0.55 });
  // Deep recessed door leaf & shadow backing
  addBox(grp, w - 0.12, h - 0.10, 0.05, darkRecessMat, 0, -0.02, 0.015);
  addBox(grp, w - 0.20, h - 0.16, 0.045, doorMat, 0, -0.03, 0.042);
  // Subtle vertical plank seam & iron handle
  addBox(grp, 0.022, h - 0.20, 0.02, darkRecessMat, 0, -0.03, 0.066);
  addBox(grp, 0.035, 0.13, 0.035, ironMat, -0.24, -0.06, 0.078);
  // Shadowed plaster reveal cheeks & top soffit
  addBox(grp, 0.08, h, depth, revealMat, -w * 0.5 + 0.04, 0, depth * 0.5, true);
  addBox(grp, 0.08, h, depth, revealMat, w * 0.5 - 0.04, 0, depth * 0.5, true);
  addBox(grp, w, 0.08, depth, revealMat, 0, h * 0.5 - 0.04, depth * 0.5, true);
  // Slim outer plaster frame edge flush against the wall facade
  addBox(grp, 0.06, h + 0.06, 0.06, plasterMat, -w * 0.5 - 0.02, 0.02, depth - 0.02, true);
  addBox(grp, 0.06, h + 0.06, 0.06, plasterMat, w * 0.5 + 0.02, 0.02, depth - 0.02, true);
  addBox(grp, w + 0.16, 0.08, 0.06, plasterMat, 0, h * 0.5 + 0.03, depth - 0.02, true);
  // Low concrete/stone threshold step anchored cleanly down into terrain
  addBox(grp, w + 0.12, 0.28, depth + 0.08, thresholdMat, 0, -h * 0.5 - 0.06, depth * 0.5 + 0.02, true, true);
  parent.add(grp);
}

/**
 * Adds a traditional black wrought-iron wall lantern (farol de pared)
 * returning { glassMat, light } for dusk/dawn glow.
 */
function addC16WallLantern(parent, materials) {
  const lamp = new THREE.Group();
  const armLen = 0.58;
  addBox(lamp, 0.06, 0.34, 0.05, materials.iron, 0, -0.04, 0.025);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, 0, 0.08, armLen * 0.5);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.30, 0.026), materials.iron);
  brace.position.set(0, -0.04, armLen * 0.36);
  brace.rotation.x = 0.76;
  lamp.add(brace);

  const curl = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.012, 6, 12), materials.iron);
  curl.rotation.y = Math.PI / 2;
  curl.position.set(0, -0.01, armLen * 0.52);
  lamp.add(curl);

  const hz = armLen - 0.04;
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4aa,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.24,
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.22, 6), glassMat);
  glass.position.set(0, -0.07, hz);
  lamp.add(glass);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 6), materials.iron);
  cap.position.set(0, 0.10, hz);
  cap.castShadow = true;
  lamp.add(cap);

  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), materials.iron);
  finial.position.set(0, 0.17, hz);
  lamp.add(finial);

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.045, 0.06, 6), materials.iron);
  base.position.set(0, -0.20, hz);
  lamp.add(base);

  const light = new THREE.PointLight(0xffb454, 0.0, 14, 1.8);
  light.position.set(0, -0.07, hz);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a 3D beam aligned exactly between two 3D endpoints pA and pB using a quaternion.
 */
function addBeamBetween(parent, pA, pB, thickY, thickZ, mat, cast = true) {
  const a = new THREE.Vector3(...pA);
  const b = new THREE.Vector3(...pB);
  const diff = new THREE.Vector3().subVectors(b, a);
  const len = diff.length();
  if (len < 1e-3) return null;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, thickY, thickZ), mat);
  mesh.position.copy(a).addScaledVector(diff, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), diff.normalize());
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Casa C-16 (C/ Única, nº 14, 0367204YN4060N):
 * - Revoco arenoso-ocre cálido en todo el cuerpo principal (`part2`) con cubierta asimétrica.
 * - Porche abierto en planta baja (`part1`) con pilar oeste en arco semicircular y escalera
 *   exterior de 7 peldaños con barandilla tubular color óxido y manguera enrollada.
 * - Balcón volado con antepecho de ladrillo hueco visto, machones y barandilla superior óxido.
 * - Ventana de buhardilla y lateral remetidas, chimenea gris oscura y antena TV Yagi en SW.
 * - Murete de esquina con albardilla de hormigón y valla metálica óxido delantera.
 */
export function buildHouseC16(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2')) || b.parts[0];

  // Register main house body collision (keep porch stairs open for visual fidelity)
  if (part2) registerCollisionPoly(collisionPolys, b.id, part2);

  // Local orthonormal frame anchored at SW corner of main body (v0 = [-19.75, 59.43])
  const v0 = [-19.75, 59.43];
  const pEast = [-14.48, 59.47];
  const fL = Math.hypot(pEast[0] - v0[0], pEast[1] - v0[1]);
  const ux = (pEast[0] - v0[0]) / fL; // +u East
  const uz = (pEast[1] - v0[1]) / fL;
  const vx = -uz; // +v South outward
  const vz = ux;
  const toW = (u, v) => [v0[0] + u * ux + v * vx, v0[1] + u * uz + v * vz];
  const toW3 = (u, v, y) => [v0[0] + u * ux + v * vx, y, v0[1] + u * uz + v * vz];
  const toU = (pt) => (pt[0] - v0[0]) * ux + (pt[1] - v0[1]) * uz;
  const frameYaw = Math.atan2(vx, vz); // local +Z = +v South, local +X = +u East

  const baseG = getElevation(-17.0, 59.5); // ~17.55 m
  const baseY = baseG - 3.6;

  // Asymmetric pitched roof profile
  const uRidge = 4.55;
  const peakY = baseG + 9.10; // ~26.65 m
  const c16RoofY = (u) =>
    u <= uRidge ? peakY - (uRidge - u) * 0.132 : peakY - (u - uRidge) * 0.80;

  buildingMaxY = peakY + 2.4;

  const sandyMat = new THREE.MeshStandardMaterial({
    map: materials.c16SandyPlaster.map,
    bumpMap: materials.c16SandyPlaster.bumpMap,
    bumpScale: 0.032,
    roughness: 0.92,
    metalness: 0.01,
  });
  const brickMat = new THREE.MeshStandardMaterial({
    map: materials.c16ExposedBrick.map,
    bumpMap: materials.c16ExposedBrick.bumpMap,
    bumpScale: 0.12,
    roughness: 0.92,
    metalness: 0.01,
  });
  const roofMat = createRoofMaterial(materials.roofs[1], 1.0, 1.0);
  roofMat.side = THREE.DoubleSide;
  const darkTimberMat = new THREE.MeshStandardMaterial({
    color: 0x4c3422,
    roughness: 0.84,
    metalness: 0.02,
  });
  const creamDoorMat = new THREE.MeshStandardMaterial({
    color: 0xded6c5,
    roughness: 0.80,
    metalness: 0.02,
  });
  const chimneyMat = new THREE.MeshStandardMaterial({
    color: 0x5c5b57,
    roughness: 0.92,
    metalness: 0.04,
  });
  const metalSilverMat = new THREE.MeshStandardMaterial({
    color: 0xc2c6ca,
    roughness: 0.36,
    metalness: 0.72,
  });
  const hoseMat = new THREE.MeshStandardMaterial({
    color: 0x9b9e96,
    roughness: 0.75,
    metalness: 0.08,
  });
  const revealShadowMat = new THREE.MeshStandardMaterial({
    color: 0x9c8b68,
    roughness: 0.94,
    metalness: 0.01,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x4f2c1f,
    roughness: 0.94,
    metalness: 0.02,
  });
  const doorWoodMat = new THREE.MeshStandardMaterial({
    color: 0x3b2314,
    roughness: 0.88,
    metalness: 0.02,
  });

  // Helper to build and optionally register a roof-fitted wall quad
  const addWall = (p1, p2, topY1, topY2, wallKey = null, label = null, isMain = false, mat = sandyMat) => {
    const mesh = new THREE.Mesh(buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, 3.8, false), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    if (wallKey) {
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
      clickableMeshes.push(mesh);
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);
      const nx = (p2[1] - p1[1]) / (edgeLen || 1);
      const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
      const photoOverlay = new THREE.Mesh(
        buildSlopedWallQuad(p1, p2, midGroundY - 0.15, topY1, topY2, 3.8, true),
        new THREE.MeshStandardMaterial({ visible: false })
      );
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);
      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
      group.add(decGroup);
      const info = {
        wallKey,
        label: label || getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: Math.max(topY1, topY2) - (midGroundY - 0.15),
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
    }
    return null;
  };

  // --- 1. MAIN HOUSE BODY (part2, roof-fitted sandy-ochre plaster walls) ---
  const ext = part2.exterior;
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const u1 = toU(p1);
    const u2 = toU(p2);
    if (i === 7) {
      // Split South front gable wall (u = 5.27 -> 0.00) cleanly at ridge peak u = uRidge = 4.55
      const pm = toW(uRidge, 0.0);
      addWall(p1, pm, c16RoofY(u1), peakY, null, null, false, sandyMat);
      addWall(pm, p2, peakY, c16RoofY(u2), `${part2.id}_e7`, 'Fachada principal (Sur) · 7,3 m', true, sandyMat);
      continue;
    }
    const registerKey = i === 0 || i === 1 || i === 4 || i === 5 || i === 6 ? `${part2.id}_e${i}` : null;
    addWall(p1, p2, c16RoofY(u1), c16RoofY(u2), registerKey, null, false, sandyMat);
  }

  // Helper to place recessed openings & fixtures cleanly on any edge's decGroup
  const placeOnEdge = (edgeIdx, s, y, outOffset = 0.02) => {
    const p1 = ext[edgeIdx];
    const p2 = ext[(edgeIdx + 1) % ext.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const elen = Math.hypot(dx, dz) || 1;
    const nx = dz / elen;
    const nz = -dx / elen;
    const wx = p1[0] + dx * s + nx * outOffset;
    const wz = p1[1] + dz * s + nz * outOffset;
    const holder = new THREE.Group();
    holder.position.set(wx, y, wz);
    holder.rotation.y = Math.atan2(nx, nz);
    const info = wallsMap.get(`${part2.id}_e${edgeIdx}`);
    const decTarget = info ? info.decGroup : group;
    decTarget.add(holder);
    return { holder, localGroundY: getElevation(wx, wz), edgeLen: elen, decTarget, nx, nz };
  };

  // Helper to add a terrain-following terracotta-brown base plinth strip along an edge segment
  const addPlinthStrip = (edgeIdx, s0, s1, heightAboveG = 0.62) => {
    const p1 = ext[edgeIdx];
    const p2 = ext[(edgeIdx + 1) % ext.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const elen = Math.hypot(dx, dz) || 1;
    const nx = dz / elen;
    const nz = -dx / elen;
    const a = [p1[0] + dx * s0 + nx * 0.025, p1[1] + dz * s0 + nz * 0.025];
    const c = [p1[0] + dx * s1 + nx * 0.025, p1[1] + dz * s1 + nz * 0.025];
    const gA = getElevation(a[0], a[1]);
    const gC = getElevation(c[0], c[1]);
    const pMesh = new THREE.Mesh(
      buildSlopedWallQuad(a, c, Math.min(gA, gC) - 0.8, gA + heightAboveG, gC + heightAboveG, 3.0, false),
      plinthMat
    );
    pMesh.receiveShadow = true;
    const info = wallsMap.get(`${part2.id}_e${edgeIdx}`);
    (info ? info.decGroup : group).add(pMesh);
  };

  // West facet e0 (2.94 m, beside SW corner & arched porch): 2 stacked windows, ground doorway, plinth & lantern
  {
    const w2 = placeOnEdge(0, 0.56, baseG + 6.35, 0.015);
    addRecessedWindow(w2.holder, 0.78, 1.10, 0.18, sandyMat, darkTimberMat, materials.darkGlass, 0, 0, 0, revealShadowMat);

    const w1 = placeOnEdge(0, 0.56, baseG + 3.65, 0.015);
    addRecessedWindow(w1.holder, 0.80, 1.14, 0.18, sandyMat, darkTimberMat, materials.darkGlass, 0, 0, 0, revealShadowMat);

    const doorPt = placeOnEdge(0, 0.58, 0, 0.015);
    doorPt.holder.position.y = doorPt.localGroundY + 0.99;
    addRecessedDoorway(
      doorPt.holder,
      1.04,
      1.98,
      0.20,
      sandyMat,
      revealShadowMat,
      doorWoodMat,
      materials.c16ConcreteMat,
      0,
      0,
      0
    );

    addPlinthStrip(0, 0.00, 0.38, 0.62);
    addPlinthStrip(0, 0.78, 1.00, 0.62);

    const lampPt = placeOnEdge(0, 0.94, baseG + 4.10, 0.02);
    lanternRefs.push(addC16WallLantern(lampPt.holder, materials));
  }

  // West facet e1 (5.22 m, angling North toward C-13): 3 stacked slim vertical windows & continuous plinth
  {
    const w2 = placeOnEdge(1, 0.36, baseG + 6.15, 0.015);
    addRecessedWindow(w2.holder, 0.46, 1.04, 0.16, sandyMat, darkTimberMat, materials.darkGlass, 0, 0, 0, revealShadowMat);

    const w1 = placeOnEdge(1, 0.36, baseG + 3.55, 0.015);
    addRecessedWindow(w1.holder, 0.46, 1.00, 0.16, sandyMat, darkTimberMat, materials.darkGlass, 0, 0, 0, revealShadowMat);

    const w0 = placeOnEdge(1, 0.36, 0, 0.015);
    w0.holder.position.y = w0.localGroundY + 1.08;
    addRecessedWindow(w0.holder, 0.46, 0.82, 0.16, sandyMat, darkTimberMat, materials.darkGlass, 0, 0, 0, revealShadowMat);

    addPlinthStrip(1, 0.00, 1.00, 0.62);
  }

  // Keep existing subtle East side window on e5
  {
    const e5w = placeOnEdge(5, 0.45, baseG + 4.15, 0.02);
    addRecessedWindow(e5w.holder, 0.72, 0.98, 0.16, sandyMat, darkTimberMat, materials.darkGlass, 0, 0, 0);
  }

  // --- 2. ASYMMETRIC TERRACOTTA ROOF, CHIMNEY, DOWNSPOUT & YAGI TV ANTENNA ---
  const vBack = -8.15;
  const vFront = 0.42;
  // Gentle West roof slope + steeper West eave drop fascia
  addRoofQuad(
    group,
    toW3(uRidge, vBack, peakY),
    toW3(uRidge, vFront, peakY),
    toW3(-0.35, vFront, c16RoofY(-0.35) - 0.10),
    toW3(-0.35, vBack, c16RoofY(-0.35) - 0.10),
    roofMat
  );
  addRoofQuad(
    group,
    toW3(-0.35, vBack, c16RoofY(-0.35) - 0.10),
    toW3(-0.35, vFront, c16RoofY(-0.35) - 0.10),
    toW3(-0.62, vFront, c16RoofY(-0.35) - 0.48),
    toW3(-0.62, vBack, c16RoofY(-0.35) - 0.48),
    roofMat
  );
  // Steep East roof slope covering wider NE corner cleanly
  addRoofQuad(
    group,
    toW3(uRidge, vFront, peakY),
    toW3(uRidge, vBack, peakY),
    toW3(8.45, vBack, c16RoofY(8.45)),
    toW3(8.45, vFront, c16RoofY(8.45)),
    roofMat
  );

  // South gable verge row of terracotta tiles (exact 3D vector alignment)
  const pApex = toW3(uRidge, vFront - 0.04, peakY + 0.05);
  addBeamBetween(group, toW3(-0.35, vFront - 0.04, c16RoofY(-0.35) - 0.05), pApex, 0.16, 0.24, roofMat);
  addBeamBetween(group, pApex, toW3(7.65, vFront - 0.04, c16RoofY(7.65) + 0.05), 0.16, 0.24, roofMat);
  // Ridge cap cylinder
  const ridgeGrp = new THREE.Group();
  const rMid = toW(uRidge, (vBack + vFront) * 0.5);
  ridgeGrp.position.set(rMid[0], peakY + 0.06, rMid[1]);
  ridgeGrp.rotation.y = frameYaw;
  const rCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, vFront - vBack + 0.1, 8), roofMat);
  rCyl.rotation.x = Math.PI / 2;
  ridgeGrp.add(rCyl);
  group.add(ridgeGrp);

  // SW vertical pale-beige zinc downspout & short West gutter
  const swG = getElevation(...toW(-0.05, 0.06));
  const swTop = c16RoofY(-0.35) - 0.42;
  const swWrap = new THREE.Group();
  swWrap.position.set(...toW3(-0.05, 0.06, 0));
  swWrap.rotation.y = frameYaw;
  const swPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, swTop - swG + 0.1, 8), materials.c12GutterMetal);
  swPipe.position.y = (swTop + swG - 0.1) * 0.5;
  swWrap.add(swPipe);
  const wGutter = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, vFront - vBack, 8), materials.c12GutterMetal);
  wGutter.rotation.x = Math.PI / 2;
  wGutter.position.set(-0.56, swTop, (vBack + vFront) * 0.5);
  swWrap.add(wGutter);
  group.add(swWrap);

  // Dark grey rectangular rooftop chimney (image.png)
  const chGrp = new THREE.Group();
  chGrp.position.set(...toW3(2.95, -1.55, peakY - 0.9));
  chGrp.rotation.y = frameYaw;
  addBox(chGrp, 0.62, 2.05, 0.50, chimneyMat, 0, 1.025, 0, true, true);
  addBox(chGrp, 0.72, 0.10, 0.60, materials.c16ConcreteMat, 0, 2.08, 0, true, true);
  group.add(chGrp);

  // Galvanized Yagi TV antenna on SW upper corner
  const antGrp = new THREE.Group();
  antGrp.position.set(...toW3(0.42, 0.08, 24.3));
  antGrp.rotation.y = frameYaw;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 4.1, 6), metalSilverMat);
  mast.position.y = 2.05;
  antGrp.add(mast);
  // Wall mounting brackets
  addBox(antGrp, 0.05, 0.05, 0.22, metalSilverMat, 0, 0.45, -0.09);
  addBox(antGrp, 0.05, 0.05, 0.22, metalSilverMat, 0, 1.85, -0.09);
  // Angled horizontal boom + 6 slender aluminum dipole/director cross-elements
  const boom = new THREE.Group();
  boom.position.set(0, 3.85, 0);
  boom.rotation.y = -0.35;
  boom.rotation.z = 0.08;
  addBox(boom, 1.35, 0.02, 0.02, metalSilverMat, -0.35, 0, 0);
  for (let i = 0; i < 6; i++) {
    const ex = -0.92 + i * 0.22;
    const elLen = 0.48 + (5 - i) * 0.06;
    addBox(boom, 0.015, 0.015, elLen, metalSilverMat, ex, 0, 0);
  }
  antGrp.add(boom);
  group.add(antGrp);

  // --- 3. OPEN RECESSED PORCH, STAIRCASE & EXPOSED-BRICK BALCONY (part1) ---
  const porchCeilY = baseG + 3.65; // ~21.20 m
  const landingY = baseG + 1.55; // ~19.10 m
  const pGrp = new THREE.Group();
  pGrp.position.set(v0[0], 0, v0[1]);
  pGrp.rotation.y = frameYaw; // local X = u, local Z = v

  // West thick plastered pier + semicircular arched side opening (far left of image.png)
  const pierH = porchCeilY - baseY;
  addBox(pGrp, 0.56, pierH, 0.48, sandyMat, 0.28, baseY + pierH * 0.5, 1.24, true, true);
  // Extruded arched side opening along v = 0.00..1.24
  const archShape = new THREE.Shape();
  archShape.moveTo(0.0, baseY);
  archShape.lineTo(1.24, baseY);
  archShape.lineTo(1.24, porchCeilY);
  archShape.lineTo(0.0, porchCeilY);
  archShape.closePath();
  const aCut = new THREE.Path();
  aCut.moveTo(0.10, baseY);
  aCut.lineTo(1.12, baseY);
  aCut.lineTo(1.12, 19.95);
  aCut.absarc(0.61, 19.95, 0.51, 0, Math.PI, false);
  aCut.closePath();
  archShape.holes.push(aCut);
  const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 0.56, bevelEnabled: false, curveSegments: 16 });
  const archMesh = new THREE.Mesh(archGeo, sandyMat);
  archMesh.rotation.y = -Math.PI / 2; // local X->+Z (+v), extrude Z->-X (-u)
  archMesh.position.set(0.56, 0, 0.0);
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  pGrp.add(archMesh);

  // East porch column (u = 5.00, v = 1.22)
  addBox(pGrp, 0.52, pierH, 0.52, sandyMat, 5.00, baseY + pierH * 0.5, 1.22, true, true);

  // Solid plastered under-landing base & concrete landing top slab
  const landH = landingY - baseY;
  addBox(pGrp, 1.79, landH, 1.44, sandyMat, 4.345, baseY + landH * 0.5, 0.72, true, true);
  addBox(pGrp, 1.84, 0.10, 1.50, materials.c16ConcreteMat, 4.345, landingY + 0.05, 0.72, true, true);

  // 7 climbing exterior steps (u = 1.25 -> 3.45, width v = 0.35..1.30)
  const numSteps = 7;
  const sStartU = 1.25;
  const sEndU = 3.45;
  const sRun = (sEndU - sStartU) / numSteps;
  const sBotY = baseG + 0.28;
  const sRise = (landingY - sBotY) / numSteps;
  for (let i = 0; i < numSteps; i++) {
    const sx = sStartU + (i + 0.5) * sRun;
    const syTop = sBotY + (i + 1) * sRise;
    const sh = syTop - baseY;
    addBox(pGrp, sRun + 0.02, sh, 0.96, sandyMat, sx, baseY + sh * 0.5, 0.82, true, true);
    addBox(pGrp, sRun + 0.05, 0.06, 1.02, materials.c16ConcreteMat, sx, syTop + 0.03, 0.82, true, true);
  }

  // Rust-brown tubular stair handrail & landing guardrail
  const rust = materials.c16RustIronMat;
  addBeamBetween(pGrp, [sStartU, sBotY + 0.95, 1.32], [sEndU, landingY + 0.95, 1.32], 0.038, 0.038, rust);
  addBeamBetween(pGrp, [sStartU, sBotY + 0.50, 1.32], [sEndU, landingY + 0.50, 1.32], 0.028, 0.028, rust);
  for (const frac of [0.0, 0.5, 1.0]) {
    const px = sStartU + (sEndU - sStartU) * frac;
    const py = sBotY + (landingY - sBotY) * frac;
    addBox(pGrp, 0.038, 0.98, 0.038, rust, px, py + 0.49, 1.32, true);
  }
  // Landing rail (u = 3.45..4.75, v = 1.34)
  addBox(pGrp, 1.30, 0.038, 0.038, rust, 4.10, landingY + 0.98, 1.34, true);
  addBox(pGrp, 1.30, 0.028, 0.028, rust, 4.10, landingY + 0.52, 1.34, true);
  addBox(pGrp, 0.038, 0.98, 0.038, rust, 4.74, landingY + 0.50, 1.34, true);

  // Coiled grey garden hose hanging below landing apron (image.png)
  for (const rOff of [0, 0.045]) {
    const hose = new THREE.Mesh(new THREE.TorusGeometry(0.28 + rOff, 0.022, 6, 18), hoseMat);
    hose.position.set(4.20, baseG + 0.72, 1.48 + rOff * 0.5);
    pGrp.add(hose);
  }
  addBox(pGrp, 0.08, 0.05, 0.12, rust, 4.20, baseG + 1.04, 1.47);

  // Main entrance doorway on back wall (u = 4.22, y_bot = landingY) with clean dark frame
  addBox(pGrp, 1.12, 2.12, 0.12, materials.c16ConcreteMat, 4.22, landingY + 1.06, 0.05, true);
  addBox(pGrp, 0.94, 2.02, 0.06, creamDoorMat, 4.22, landingY + 1.01, 0.09);
  addBox(pGrp, 0.06, 2.02, 0.09, darkTimberMat, 3.74, landingY + 1.01, 0.10);
  addBox(pGrp, 0.06, 2.02, 0.09, darkTimberMat, 4.70, landingY + 1.01, 0.10);
  addBox(pGrp, 1.02, 0.06, 0.09, darkTimberMat, 4.22, landingY + 2.02, 0.10);
  addBox(pGrp, 0.24, 1.56, 0.03, materials.darkGlass, 3.94, landingY + 1.12, 0.12);

  // Cantilevered balcony concrete floor slab
  addBox(pGrp, 5.36, 0.20, 1.62, materials.c16ConcreteMat, 2.64, porchCeilY + 0.10, 0.77, true, true);

  // Exposed hollow-brick balcony parapet + 3 brick piers (signature detail in image.png)
  const parBotY = porchCeilY + 0.20;
  const parH = 0.68;
  addBox(pGrp, 5.20, parH, 0.18, brickMat, 2.64, parBotY + parH * 0.5, 1.46, true, true);
  addBox(pGrp, 0.18, parH, 1.44, brickMat, 0.09, parBotY + parH * 0.5, 0.74, true, true);
  for (const bx of [0.14, 3.12, 5.14]) {
    addBox(pGrp, 0.32, 0.84, 0.24, brickMat, bx, parBotY + 0.42, 1.46, true, true);
  }

  // Slim rust-brown iron balcony railing above exposed-brick parapet
  const bTopY = parBotY + 1.12;
  const bMidY = parBotY + 0.86;
  addBox(pGrp, 5.16, 0.036, 0.036, rust, 2.64, bTopY, 1.46, true);
  addBox(pGrp, 5.16, 0.028, 0.028, rust, 2.64, bMidY, 1.46, true);
  for (const sx of [0.14, 1.62, 3.12, 5.14]) {
    addBox(pGrp, 0.034, 0.46, 0.034, rust, sx, parBotY + 0.90, 1.46, true);
  }
  addBox(pGrp, 0.036, 0.036, 1.44, rust, 0.09, bTopY, 0.74, true);
  addBox(pGrp, 0.028, 0.028, 1.44, rust, 0.09, bMidY, 0.74, true);

  // Balcony doorway with slatted wooden roll-up blind covering upper 55%
  addBox(pGrp, 1.18, 2.02, 0.08, creamDoorMat, 4.18, parBotY + 1.01, 0.03);
  addBox(pGrp, 1.02, 1.88, 0.06, materials.darkGlass, 4.18, parBotY + 0.96, 0.06);
  addBox(pGrp, 1.04, 1.04, 0.05, materials.c16ShutterBlindMat, 4.18, parBotY + 1.42, 0.09);
  addBox(pGrp, 0.10, 2.02, 0.22, sandyMat, 3.60, parBotY + 1.01, 0.10, true);
  addBox(pGrp, 0.10, 2.02, 0.22, sandyMat, 4.76, parBotY + 1.01, 0.10, true);
  addBox(pGrp, 1.26, 0.10, 0.24, sandyMat, 4.18, parBotY + 2.02, 0.11, true);

  // Attic deep-recessed square window & right-wing flush-strip 1st-floor window
  addRecessedWindow(pGrp, 0.86, 1.04, 0.24, sandyMat, darkTimberMat, materials.darkGlass, 4.15, baseG + 7.55, 0.02);
  addRecessedWindow(pGrp, 0.78, 0.96, 0.22, sandyMat, darkTimberMat, materials.darkGlass, 6.22, baseG + 2.65, 0.16);

  group.add(pGrp);

  // --- 4. SW CONCRETE-CAPPED CORNER WALL & RUST-BROWN FOREGROUND FENCE ---
  const wA = [-19.63, 61.01];
  const wB = [-19.45, 62.95];
  const wMidX = (wA[0] + wB[0]) * 0.5;
  const wMidZ = (wA[1] + wB[1]) * 0.5;
  const wLen = Math.hypot(wB[0] - wA[0], wB[1] - wA[1]);
  const wG = getElevation(wMidX, wMidZ);
  const wWrap = new THREE.Group();
  wWrap.position.set(wMidX, wG, wMidZ);
  wWrap.rotation.y = Math.atan2(-(wB[1] - wA[1]), wB[0] - wA[0]);
  addBox(wWrap, wLen + 0.06, 2.32, 0.42, materials.c16ConcreteMat, 0, 1.32 - 1.16, 0, true, true);
  addBox(wWrap, wLen + 0.14, 0.10, 0.50, materials.c16ConcreteMat, 0, 1.37, 0, true, true);
  group.add(wWrap);
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [wA[0] - 0.24, wA[1]],
      [wA[0] + 0.24, wA[1]],
      [wB[0] + 0.24, wB[1]],
      [wB[0] - 0.24, wB[1]],
    ],
    holes: [],
  }, { jumpable: true });

  // Rust-brown vertical-bar foreground fence running East from concrete corner wall
  const fA = [-19.45, 62.95];
  const fB = [-13.80, 64.60];
  const fDx = fB[0] - fA[0];
  const fDz = fB[1] - fA[1];
  const fLen = Math.hypot(fDx, fDz);
  const fYa = getElevation(fA[0], fA[1]);
  const fYb = getElevation(fB[0], fB[1]);
  // Grounded low concrete footing curb beneath the rust fence
  addBeamBetween(group, [fA[0], fYa - 0.16, fA[1]], [fB[0], fYb - 0.16, fB[1]], 0.36, 0.20, materials.c16ConcreteMat);
  addBeamBetween(group, [fA[0], fYa + 1.05, fA[1]], [fB[0], fYb + 1.05, fB[1]], 0.036, 0.036, rust);
  addBeamBetween(group, [fA[0], fYa + 0.16, fA[1]], [fB[0], fYb + 0.16, fB[1]], 0.030, 0.030, rust);
  addBox(group, 0.046, 1.06, 0.046, rust, fA[0], fYa + 0.56, fA[1], true);
  addBox(group, 0.046, 1.06, 0.046, rust, fB[0], fYb + 0.56, fB[1], true);
  const pCount = Math.max(4, Math.floor(fLen / 0.14));
  const picketGeo = new THREE.BoxGeometry(0.018, 0.92, 0.018);
  const picketInst = new THREE.InstancedMesh(picketGeo, rust, pCount + 1);
  picketInst.castShadow = true;
  const dummy = new THREE.Object3D();
  for (let i = 0; i <= pCount; i++) {
    const t = i / pCount;
    const px = fA[0] + fDx * t;
    const pz = fA[1] + fDz * t;
    const py = getElevation(px, pz);
    dummy.position.set(px, py + 0.60, pz);
    dummy.rotation.set(0, Math.atan2(-fDz, fDx), 0);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    picketInst.setMatrixAt(i, dummy.matrix);
  }
  picketInst.instanceMatrix.needsUpdate = true;
  group.add(picketInst);
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [fA[0], fA[1] - 0.15],
      [fB[0], fB[1] - 0.15],
      [fB[0], fB[1] + 0.15],
      [fA[0], fA[1] + 0.15],
    ],
    holes: [],
  }, { jumpable: true });

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    customFocus: {
      x: -21.2,
      z: 69.0,
      lookX: -16.8,
      lookZ: 58.8,
      pitch: 0.21,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (revoco arenoso-ocre, porche con arco, escalera exterior de 7 peldaños, balcón volado de ladrillo visto con barandilla óxido y antena TV)',
  };
}
