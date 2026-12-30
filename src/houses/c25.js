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
 * Adds a double-sided sloped roof quad with metric UVs and guaranteed upward normals.
 */
function addRoofQuad(group, a, b, c, d, mat, scaleU = 2.8, scaleV = 2.4) {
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
 * Adds a closed triangular gable wall with metric UVs matching wall orientation.
 */
function addGableTriangle(group, p1, p2, pApex, baseY, mat, tileM = 3.2) {
  const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) || 1;
  const topH = pApex[1] - baseY;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [p1[0], baseY, p1[1], p2[0], baseY, p2[1], pApex[0], pApex[1], pApex[2]],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, len / tileM, 0, (len * 0.5) / tileM, topH / tileM], 2)
  );
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

/**
 * Deeply recessed rustic stone window with chunky lintel/jambs, reveal cheeks, flat sill, and dark interior.
 */
function addDeepStoneWindow(parent, w, h, depth, surroundMat, sillMat, backingMat, woodMat, options = {}) {
  const grp = new THREE.Group();
  const frameT = options.frameT ?? 0.14;
  const sillExtra = options.sillExtra ?? 0.08;
  // Dark interior backing & optional horizontal shutter slats
  addBox(grp, w, h, 0.04, backingMat, 0, 0, 0.015);
  if (options.shuttered) {
    const slatCount = 7;
    for (let i = 0; i < slatCount; i++) {
      const sy = -h * 0.40 + (i / (slatCount - 1)) * (h * 0.80);
      addBox(grp, w - 0.08, 0.035, 0.025, woodMat, 0, sy, 0.038);
    }
  } else {
    addBox(grp, w - 0.10, 0.045, 0.04, woodMat, 0, h * 0.5 - 0.04, 0.045);
    addBox(grp, w - 0.10, 0.045, 0.04, woodMat, 0, -h * 0.5 + 0.04, 0.045);
    addBox(grp, 0.045, h - 0.08, 0.04, woodMat, -w * 0.5 + 0.04, 0, 0.045);
    addBox(grp, 0.045, h - 0.08, 0.04, woodMat, w * 0.5 - 0.04, 0, 0.045);
    addBox(grp, 0.03, h - 0.12, 0.035, woodMat, 0, 0, 0.045);
  }
  // Recessed stone reveal cheeks projecting outward
  addBox(grp, frameT, h + frameT * 0.6, depth, surroundMat, -w * 0.5 - frameT * 0.42, 0.02, depth * 0.5, true, true);
  addBox(grp, frameT, h + frameT * 0.6, depth, surroundMat, w * 0.5 + frameT * 0.42, 0.02, depth * 0.5, true, true);
  addBox(grp, w + frameT * 2.1, frameT * 1.15, depth + 0.03, surroundMat, 0, h * 0.5 + frameT * 0.52, depth * 0.5 + 0.01, true, true);
  // Flat projecting cut-stone sill
  addBox(grp, w + frameT * 1.9, 0.09, depth + sillExtra, sillMat, 0, -h * 0.5 - 0.04, depth * 0.5 + sillExtra * 0.4, true, true);
  if (options.withPot) {
    const potMat = new THREE.MeshStandardMaterial({ color: 0xb85a3a, roughness: 0.84 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x38662a, roughness: 0.90 });
    const potX = -w * 0.30;
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.058, 0.15, 8), potMat);
    pot.position.set(potX, -h * 0.5 + 0.08, depth * 0.62);
    pot.castShadow = true;
    grp.add(pot);
    const tuft = new THREE.Mesh(new THREE.IcosahedronGeometry(0.095, 1), leafMat);
    tuft.position.set(potX, -h * 0.5 + 0.21, depth * 0.62);
    tuft.scale.set(1.1, 0.82, 1.0);
    grp.add(tuft);
  }
  parent.add(grp);
  return grp;
}

/**
 * Adds a sculpted stepped stone corbel (ménsula) supporting a cantilevered balcony slab.
 */
function addStoneCorbel(parent, x, yTop, mat) {
  const grp = new THREE.Group();
  grp.position.set(x, yTop, 0);
  addBox(grp, 0.20, 0.11, 0.46, mat, 0, -0.055, 0.23, true, true);
  addBox(grp, 0.18, 0.11, 0.35, mat, 0, -0.165, 0.175, true, true);
  addBox(grp, 0.16, 0.10, 0.22, mat, 0, -0.27, 0.11, true, true);
  parent.add(grp);
}

/**
 * Terrain-conforming Coons patch across four boundary polylines with guaranteed +Y normals.
 */
function buildGrassPatch(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffset, getElevation, mat, uvScale = 4.5) {
  const samplePoly = (pts, t) => {
    if (pts.length === 1) return pts[0];
    const lens = [];
    let tot = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
      lens.push(l);
      tot += l;
    }
    const target = Math.max(0, Math.min(1, t)) * (tot || 1);
    let acc = 0;
    for (let i = 0; i < lens.length; i++) {
      if (acc + lens[i] >= target || i === lens.length - 1) {
        const f = (target - acc) / (lens[i] || 1);
        return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
      }
      acc += lens[i];
    }
    return pts[0];
  };
  const c00 = topPoly[0];
  const c10 = topPoly[topPoly.length - 1];
  const c01 = botPoly[0];
  const c11 = botPoly[botPoly.length - 1];
  const verts = [];
  const uvs = [];
  const indices = [];
  for (let j = 0; j <= nz; j++) {
    const v = j / nz;
    const lv = samplePoly(leftPoly, v);
    const rv = samplePoly(rightPoly, v);
    for (let i = 0; i <= nx; i++) {
      const u = i / nx;
      const tu = samplePoly(topPoly, u);
      const bu = samplePoly(botPoly, u);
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
      const off = typeof yOffset === 'function' ? yOffset(u, v, x, z) : yOffset;
      verts.push(x, getElevation(x, z) + off, z);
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
      const ax = verts[i10 * 3] - verts[i00 * 3];
      const az = verts[i10 * 3 + 2] - verts[i00 * 3 + 2];
      const bx = verts[i01 * 3] - verts[i00 * 3];
      const bz = verts[i01 * 3 + 2] - verts[i00 * 3 + 2];
      if (bz * ax - bx * az >= 0) {
        indices.push(i00, i01, i11, i00, i11, i10);
      } else {
        indices.push(i00, i11, i01, i00, i10, i11);
      }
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
 * Generates a small ceramic plaque texture reading "10B".
 */
function createPlaque10BMaterial() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ece6d8';
  ctx.fillRect(0, 0, 128, 96);
  ctx.strokeStyle = '#3a4b5c';
  ctx.lineWidth = 6;
  ctx.strokeRect(5, 5, 118, 86);
  ctx.fillStyle = '#242b33';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('10B', 64, 50);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.72, metalness: 0.04 });
}

/**
 * Casa C-25 (C/ Única, nº 10B, ref. 0267910YN4060N):
 * - Hastial Este encalado sobre piedra con portada de entrada remetida, placa "10B",
 *   balcón volado de piedra sobre dos ménsulas escalonadas con barandilla de forja negra
 *   y pináculo de piedra en el vértice de la cumbrera.
 * - Fachada Sur de mampostería rústica con mortero ocre-verdoso envejecido, 4 huecos
 *   remetidos escalonados (maceta en alféizar superior izquierdo), farolillo blanco,
 *   parche de piedra gris vista y antena UHF de parrilla en la esquina SW.
 * - Cubierta a dos aguas de teja gris-parda con entrega limpia en el faldón Este de C-23
 *   part3, tubo metálico inoxidable de chimenea y pradera verde Sur con arbustos en flor.
 */
export function buildHouseC25(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  registerCollisionPoly(collisionPolys, b.id, part1);

  const ext = part1.exterior;
  const minGroundY = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
  const baseY = minGroundY - 3.6;
  const eaveY = 24.25;
  const ridgeY = 25.95; // 0.49 m below C-23 part3's peak (26.44 m)
  const buildingMaxY = ridgeY + 1.0;

  const whitewashMat = new THREE.MeshStandardMaterial({
    map: materials.c25WhitewashStone.map,
    bumpMap: materials.c25WhitewashStone.bumpMap,
    bumpScale: 0.09,
    roughness: 0.91,
    metalness: 0.01,
  });
  const rubbleMat = new THREE.MeshStandardMaterial({
    map: materials.c25RubbleMortar.map,
    bumpMap: materials.c25RubbleMortar.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.01,
  });
  const slatePatchMat = new THREE.MeshStandardMaterial({
    map: materials.stones[0].map,
    bumpMap: materials.stones[0].bumpMap,
    bumpScale: 0.12,
    color: 0xb2b0a6,
    roughness: 0.93,
    metalness: 0.02,
  });
  const roofMat = createRoofMaterial(materials.c25RoofTile, 1.0, 1.0);
  roofMat.side = THREE.DoubleSide;
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xc6cacf,
    roughness: 0.34,
    metalness: 0.65,
  });
  const whiteShadeMat = new THREE.MeshStandardMaterial({
    color: 0xebe8e0,
    roughness: 0.60,
    metalness: 0.08,
  });
  const flashingMat = new THREE.MeshStandardMaterial({
    color: 0x724938,
    roughness: 0.78,
    metalness: 0.12,
  });

  // Helper to build and register a wall quad
  const addWall = (p1, p2, mat, wallKey = null, label = null, isMain = false, tileM = 3.2) => {
    const mesh = new THREE.Mesh(buildWallQuad(p1, p2, baseY, eaveY, tileM, false), mat);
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
        buildWallQuad(p1, p2, midGroundY - 0.15, eaveY, tileM, true),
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
      return info;
    }
    return null;
  };

  // --- 1. WALLS (e0 East whitewashed, e1 South & rest ochre-mortar rubble) ---
  for (let i = 0; i < ext.length; i++) {
    const p1 = ext[i];
    const p2 = ext[(i + 1) % ext.length];
    const isEast = i === 0;
    const isSouth = i === 1;
    const wallKey = i === 0 || i === 1 || i === 2 || i === 5 ? `${part1.id}_e${i}` : null;
    const label = isEast
      ? 'Hastial encalado con balcón (Este) · 4,8 m'
      : isSouth
      ? 'Fachada principal (Sur) · 7,3 m'
      : null;
    addWall(p1, p2, isEast ? whitewashMat : rubbleMat, wallKey, label, isSouth, isEast ? 3.0 : 3.4);
  }

  // Local (u, v) roof & gable frame aligned with e1 South facade
  const e0a = ext[0]; // NE [-35.28, 80.92]
  const e0b = ext[1]; // SE [-35.41, 85.73]
  const e1b = ext[2]; // SW [-42.72, 85.49]
  const rLen = Math.hypot(e0b[0] - e1b[0], e0b[1] - e1b[1]);
  const ux = (e0b[0] - e1b[0]) / rLen; // +u East (~0.9995)
  const uz = (e0b[1] - e1b[1]) / rLen; // (~0.0328)
  const vx = -uz; // +v South (~-0.0328)
  const vz = ux; // (~0.9995)
  const rOrig = [(e0a[0] + e0b[0]) * 0.5, (e0a[1] + e0b[1]) * 0.5];
  const toW3 = (u, v, y) => [rOrig[0] + u * ux + v * vx, y, rOrig[1] + u * uz + v * vz];
  const frameYaw = Math.atan2(vx, vz);

  // East triangular whitewashed gable & West gable closure triangle (against C-23)
  const eastApex = [rOrig[0], ridgeY, rOrig[1]];
  addGableTriangle(group, e0b, e0a, eastApex, eaveY, whitewashMat, 3.0);
  const wA = [-42.91, 80.81];
  const wB = [-42.72, 85.49];
  const westApex = toW3(-7.45, 0, ridgeY);
  addGableTriangle(group, wB, wA, westApex, eaveY, rubbleMat, 3.4);

  // --- 2. EAST WHITEWASHED GABLE FACADE (e0: s=0 SE left, s=1 NE right) ---
  const eastInfo = wallsMap.get(`${part1.id}_e0`);
  const ePlacer = createFacadePlacer(e0a, e0b, eastInfo.nx, eastInfo.nz, getElevation);
  const eEdgeLen = Math.hypot(e0b[0] - e0a[0], e0b[1] - e0a[1]);

  // Low projecting rough rubble base plinth along East wall
  const egS = ePlacer.groundAtS(0.0);
  const egN = ePlacer.groundAtS(1.0);
  const egAvg = (egS + egN) * 0.5;
  const ePlinthH = ePlacer.placeOnFacade(0.5, egAvg + 0.14, 0.015);
  addBox(ePlinthH, eEdgeLen + 0.02, 0.56, 0.05, rubbleMat, 0, 0, 0, false, true);
  eastInfo.decGroup.add(ePlinthH);

  // Ground-floor recessed main entrance door (s=0.48) + pale stone doorstep + plaque "10B"
  const eDoorG = ePlacer.groundAtS(0.48);
  const eDoorH = ePlacer.placeOnFacade(0.48, eDoorG + 0.99, 0.01);
  addBox(eDoorH, 0.98, 1.98, 0.05, materials.c25DoorWood, 0, 0, 0.02);
  addBox(eDoorH, 0.04, 1.94, 0.02, materials.darkTimber, 0, 0, 0.05);
  addBox(eDoorH, 0.14, 2.02, 0.20, whitewashMat, -0.56, 0, 0.09, true, true);
  addBox(eDoorH, 0.14, 2.02, 0.20, whitewashMat, 0.56, 0, 0.09, true, true);
  addBox(eDoorH, 1.26, 0.16, 0.22, whitewashMat, 0, 1.07, 0.10, true, true);
  // 2-step pale cut-stone doorstep
  addBox(eDoorH, 1.28, 0.18, 0.42, materials.c25CutStone, 0, -0.90, 0.22, true, true);
  addBox(eDoorH, 1.42, 0.16, 0.62, materials.c25CutStone, 0, -1.04, 0.30, false, true);
  eastInfo.decGroup.add(eDoorH);

  const plaqueH = ePlacer.placeOnFacade(0.30, eDoorG + 1.65, 0.025);
  addBox(plaqueH, 0.24, 0.18, 0.025, createPlaque10BMaterial(), 0, 0, 0, false, true);
  eastInfo.decGroup.add(plaqueH);

  // Upper-floor cantilevered stone balcony (y=22.30) on 2 sculpted corbels + wrought-iron railing
  const balBaseY = 22.30;
  const balH = ePlacer.placeOnFacade(0.48, balBaseY, 0.01);
  // Recessed balcony doorway (wood shutters + dark glass panes)
  addBox(balH, 1.02, 2.02, 0.05, materials.darkGlass, 0, 1.06, 0.02);
  addBox(balH, 0.26, 1.98, 0.05, materials.c25DoorWood, -0.36, 1.06, 0.045);
  addBox(balH, 0.26, 1.98, 0.05, materials.c25DoorWood, 0.36, 1.06, 0.045);
  addBox(balH, 0.14, 2.04, 0.22, whitewashMat, -0.58, 1.06, 0.10, true, true);
  addBox(balH, 0.14, 2.04, 0.22, whitewashMat, 0.58, 1.06, 0.10, true, true);
  addBox(balH, 1.30, 0.15, 0.24, whitewashMat, 0, 2.13, 0.11, true, true);
  // Balcony slab + 2 stepped stone corbels
  addBox(balH, 1.48, 0.12, 0.48, materials.c25CutStone, 0, 0, 0.24, true, true);
  addStoneCorbel(balH, -0.42, -0.06, materials.c25CutStone);
  addStoneCorbel(balH, 0.42, -0.06, materials.c25CutStone);
  // 3-sided rustic black wrought-iron balcony railing
  const rH = 0.92;
  const rFrontZ = 0.45;
  addBox(balH, 1.44, 0.032, 0.032, materials.iron, 0, rH + 0.06, rFrontZ, true);
  addBox(balH, 1.44, 0.025, 0.025, materials.iron, 0, 0.16, rFrontZ);
  addBox(balH, 1.44, 0.022, 0.022, materials.iron, 0, rH - 0.12, rFrontZ);
  for (let bx = -0.68; bx <= 0.69; bx += 0.11) {
    addBox(balH, 0.018, rH, 0.018, materials.iron, bx, 0.06 + rH * 0.5, rFrontZ);
  }
  for (const sx of [-0.70, 0.70]) {
    addBox(balH, 0.032, 0.032, rFrontZ, materials.iron, sx, rH + 0.06, rFrontZ * 0.5);
    addBox(balH, 0.025, 0.025, rFrontZ, materials.iron, sx, 0.16, rFrontZ * 0.5);
    for (const sz of [0.11, 0.22, 0.33]) {
      addBox(balH, 0.018, rH, 0.018, materials.iron, sx, 0.06 + rH * 0.5, sz);
    }
  }
  // Subtle decorative mid-band ring scrolls on balcony front
  const scrollGeo = new THREE.TorusGeometry(0.052, 0.008, 6, 12);
  for (const sx of [-0.46, 0.0, 0.46]) {
    const ring = new THREE.Mesh(scrollGeo, materials.iron);
    ring.position.set(sx, rH - 0.03, rFrontZ);
    balH.add(ring);
  }
  eastInfo.decGroup.add(balH);

  // Subtle corner eave-return cornice blocks at SE and NE corners
  for (const cs of [0.02, 0.98]) {
    const cH = ePlacer.placeOnFacade(cs, eaveY - 0.09, 0.04);
    addBox(cH, 0.34, 0.10, 0.18, materials.c25CutStone, 0, 0, 0.04, true, true);
    eastInfo.decGroup.add(cH);
  }

  // --- 3. SOUTH OCHRE-MORTAR RUBBLE FACADE (e1: s=0 SW left, s=1 SE right) ---
  const southInfo = wallsMap.get(`${part1.id}_e1`);
  const sPlacer = createFacadePlacer(e0b, e1b, southInfo.nx, southInfo.nz, getElevation);
  const sEdgeLen = Math.hypot(e1b[0] - e0b[0], e1b[1] - e0b[1]);

  // Projecting rough dry-stone base plinth following South slope
  const sgW = sPlacer.groundAtS(0.0);
  const sgE = sPlacer.groundAtS(1.0);
  const sPlinthSegs = 6;
  for (let i = 0; i < sPlinthSegs; i++) {
    const sMid = (i + 0.5) / sPlinthSegs;
    const gMid = sPlacer.groundAtS(sMid);
    const pH = sPlacer.placeOnFacade(sMid, gMid + 0.12, 0.018);
    addBox(pH, sEdgeLen / sPlinthSegs + 0.04, 0.72, 0.06, slatePatchMat, 0, 0, 0, false, true);
    southInfo.decGroup.add(pH);
  }
  void sgW;
  void sgE;

  // 4 staggered deeply recessed openings matching image_3.png
  const w1H = sPlacer.placeOnFacade(0.22, 23.22, 0.01);
  addDeepStoneWindow(w1H, 1.04, 1.06, 0.24, slatePatchMat, materials.c25CutStone, materials.darkGlass, materials.c25DoorWood, {
    shuttered: true,
    withPot: true,
  });
  southInfo.decGroup.add(w1H);

  const w2H = sPlacer.placeOnFacade(0.22, 21.62, 0.01);
  addDeepStoneWindow(w2H, 1.04, 0.92, 0.24, slatePatchMat, materials.c25CutStone, materials.darkGlass, materials.c25DoorWood);
  southInfo.decGroup.add(w2H);

  const w3H = sPlacer.placeOnFacade(0.45, 22.65, 0.01);
  addDeepStoneWindow(w3H, 0.54, 0.62, 0.20, materials.c25CutStone, materials.c25CutStone, materials.darkGlass, materials.c25DoorWood, {
    frameT: 0.16,
  });
  southInfo.decGroup.add(w3H);

  const w4H = sPlacer.placeOnFacade(0.67, 21.38, 0.01);
  addDeepStoneWindow(w4H, 0.72, 0.86, 0.22, slatePatchMat, materials.c25CutStone, materials.darkGlass, materials.c25DoorWood);
  southInfo.decGroup.add(w4H);

  // Exposed grey-slate flat-stone masonry infill patch directly above lower-right window
  const patchH = sPlacer.placeOnFacade(0.65, 22.68, 0.015);
  addBox(patchH, 0.86, 1.02, 0.04, slatePatchMat, 0, 0, 0, false, true);
  southInfo.decGroup.add(patchH);

  // Tiny white bell-shaped outdoor wall sconce/lamp (s=0.50, y=22.12)
  const lampH = sPlacer.placeOnFacade(0.50, 22.12, 0.02);
  addBox(lampH, 0.05, 0.05, 0.16, materials.iron, 0, 0.06, 0.08);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.095, 0.13, 8), whiteShadeMat);
  shade.position.set(0, -0.01, 0.14);
  lampH.add(shade);
  southInfo.decGroup.add(lampH);

  // Galvanized UHF grid/bow-tie TV antenna (antena de parrilla) projecting SW at corner (s=0.025, y=23.38)
  const antH = sPlacer.placeOnFacade(0.025, 23.38, 0.02);
  const antArm = new THREE.Group();
  antArm.position.set(-0.24, 0, 0.28);
  antArm.rotation.y = -0.58;
  addBox(antArm, 0.03, 0.03, 0.50, silverMat, 0.12, 0, -0.22);
  // Rectangular wire reflector grid
  addBox(antArm, 0.02, 0.72, 0.02, silverMat, -0.28, 0, 0.04);
  addBox(antArm, 0.02, 0.72, 0.02, silverMat, 0.28, 0, 0.04);
  for (let i = 0; i < 6; i++) {
    const ry = -0.34 + (i / 5) * 0.68;
    addBox(antArm, 0.58, 0.015, 0.015, silverMat, 0, ry, 0.04);
  }
  // 4 silver bow-tie dipole cross-elements in front of grid
  for (const dy of [-0.24, -0.08, 0.08, 0.24]) {
    addBox(antArm, 0.34, 0.018, 0.018, silverMat, 0, dy, 0.14);
    addBox(antArm, 0.015, 0.015, 0.11, silverMat, 0, dy, 0.09);
  }
  antH.add(antArm);
  southInfo.decGroup.add(antH);

  // --- 4. E-W GABLE ROOF (c25RoofTile) + VALLEY TIE-IN TO C-23 part3 ---
  const uEast = 0.28;
  const uWestSouth = -7.52;
  const uWestValley = -10.85; // intersects C-23 part3 East roof slope at y=25.95
  const vSouthEave = 2.74;
  const vNorthEave = -2.70;
  const eaveDropS = 24.06;
  const eaveDropN = 24.08;
  const slopeS = (ridgeY - eaveDropS) / vSouthEave;

  // Continuous coplanar South roof slope trapezoid meeting C-23 part3 East slope cleanly along diagonal valley
  // Metric (u, v) UVs keep ribbed tile channels strictly vertical right up to the valley seam
  {
    const a = toW3(uWestValley, 0, ridgeY);
    const b = toW3(uEast, 0, ridgeY);
    const c = toW3(uEast, vSouthEave, eaveDropS);
    const d = toW3(uWestSouth, vSouthEave, eaveDropS);
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)
    );
    sGeo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute(
        [
          uWestValley / 2.8, 0,
          uEast / 2.8, 0,
          uEast / 2.8, vSouthEave / 2.4,
          uWestValley / 2.8, 0,
          uEast / 2.8, vSouthEave / 2.4,
          uWestSouth / 2.8, vSouthEave / 2.4,
        ],
        2
      )
    );
    sGeo.computeVertexNormals();
    const sMesh = new THREE.Mesh(sGeo, roofMat);
    sMesh.castShadow = true;
    sMesh.receiveShadow = true;
    group.add(sMesh);
  }
  // Full North roof slope (East gable all the way into C-23 part3 East roof)
  addRoofQuad(
    group,
    toW3(uEast, 0, ridgeY),
    toW3(uWestValley, 0, ridgeY),
    toW3(uWestValley, vNorthEave, eaveDropN),
    toW3(uEast, vNorthEave, eaveDropN),
    roofMat
  );

  // East gable verge tile rows (exact 3D vector alignment)
  const pEastApex = toW3(uEast - 0.04, 0, ridgeY + 0.04);
  addBeamBetween(group, pEastApex, toW3(uEast - 0.04, vSouthEave, eaveDropS + 0.04), 0.14, 0.22, roofMat);
  addBeamBetween(group, pEastApex, toW3(uEast - 0.04, vNorthEave, eaveDropN + 0.04), 0.14, 0.22, roofMat);
  // Dark timber fascia under South eave
  addBeamBetween(
    group,
    toW3(uWestSouth, vSouthEave - 0.08, eaveDropS - 0.05),
    toW3(uEast, vSouthEave - 0.08, eaveDropS - 0.05),
    0.10,
    0.08,
    materials.darkTimber
  );
  // Rounded ridge cap cylinder
  const ridgeLen = uEast - uWestValley;
  const rMid = toW3((uEast + uWestValley) * 0.5, 0, ridgeY + 0.06);
  const rGrp = new THREE.Group();
  rGrp.position.set(...rMid);
  rGrp.rotation.y = frameYaw;
  const rCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, ridgeLen + 0.06, 8), roofMat);
  rCyl.rotation.z = Math.PI / 2;
  rGrp.add(rCyl);
  group.add(rGrp);

  // Weathered stone pointed apex finial (pináculo) perched atop East gable apex
  const finGrp = new THREE.Group();
  finGrp.position.set(...toW3(uEast - 0.14, 0, ridgeY + 0.06));
  addBox(finGrp, 0.22, 0.14, 0.22, materials.c25CutStone, 0, 0.07, 0, true, true);
  const finCone = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.095, 0.42, 8), materials.c25CutStone);
  finCone.position.y = 0.34;
  finCone.castShadow = true;
  finGrp.add(finCone);
  group.add(finGrp);

  // Stainless-steel rooftop chimney flue on South roof slope (u=-4.75, v=0.78)
  const fluePos = toW3(-4.75, 0.78, ridgeY - 0.78 * slopeS);
  const flueGrp = new THREE.Group();
  flueGrp.position.set(...fluePos);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.14, 10), flashingMat);
  collar.position.y = 0.04;
  flueGrp.add(collar);
  const fPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.88, 10), materials.c14SteelFlue);
  fPipe.position.y = 0.48;
  fPipe.castShadow = true;
  flueGrp.add(fPipe);
  const fCap = new THREE.Mesh(new THREE.ConeGeometry(0.125, 0.11, 10), materials.c14SteelFlue);
  fCap.position.y = 0.96;
  flueGrp.add(fCap);
  group.add(flueGrp);

  // --- 5. CONTINUOUS SOUTH MEADOW GRASS SLOPE, BLOSSOM SHRUBS & IRIS CLUMPS ---
  // Taper East edge under src/streets.js C-25 lawn (0.055) at x=-35.2 -> -34.90 so zero hairline seam
  group.add(
    buildGrassPatch(
      [[-51.4, 83.5], [-42.6, 85.2], [-34.90, 85.5]],
      [[-51.4, 93.0], [-42.6, 92.2], [-34.90, 88.2]],
      [[-51.4, 83.5], [-51.4, 93.0]],
      [[-34.90, 85.5], [-34.90, 88.2]],
      20,
      14,
      (_u, _v, x) => {
        if (x <= -35.4) return 0.068;
        const t = Math.min(1, (x + 35.4) / 0.5);
        return 0.068 - t * 0.024;
      },
      getElevation,
      materials.entranceShortGrass,
      4.5
    )
  );

  // Natural multi-puff spring-blossom shrubs flanking East whitewashed gable (clear of doorway)
  const leafDark = new THREE.MeshStandardMaterial({ color: 0x3b6329, roughness: 0.94 });
  const leafMid = new THREE.MeshStandardMaterial({ color: 0x4f7c34, roughness: 0.92 });
  const whiteBlossom = new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.85 });
  const irisPurple = new THREE.MeshStandardMaterial({ color: 0x6b53a8, roughness: 0.88 });
  const puffGeo = new THREE.IcosahedronGeometry(1, 1);

  for (const [sx, sz, r] of [
    [-33.6, 85.2, 0.56],
    [-33.3, 81.8, 0.52],
  ]) {
    const sy = getElevation(sx, sz);
    for (const [ox, oy, oz, sr, m] of [
      [0, r * 0.72, 0, r * 0.96, leafDark],
      [r * 0.45, r * 1.12, -r * 0.2, r * 0.72, leafMid],
      [-r * 0.38, r * 1.02, r * 0.25, r * 0.68, leafMid],
      [r * 0.15, r * 1.46, r * 0.1, r * 0.56, leafDark],
      [-r * 0.25, r * 1.48, -r * 0.18, r * 0.28, whiteBlossom],
      [r * 0.32, r * 1.42, r * 0.18, r * 0.26, whiteBlossom],
      [r * 0.02, r * 1.82, r * 0.05, r * 0.28, whiteBlossom],
      [r * 0.56, r * 1.28, -r * 0.32, r * 0.24, whiteBlossom],
      [-r * 0.52, r * 1.22, r * 0.32, r * 0.23, whiteBlossom],
      [r * 0.18, r * 1.54, -r * 0.34, r * 0.22, whiteBlossom],
    ]) {
      const puff = new THREE.Mesh(puffGeo, m);
      puff.position.set(sx + ox, sy + oy, sz + oz);
      puff.scale.set(sr * 1.05, sr * 0.85, sr * 1.05);
      puff.castShadow = true;
      puff.receiveShadow = true;
      group.add(puff);
    }
  }

  // Low purple iris/lavender clumps near SE corner (matching image_3.png)
  for (const [ix, iz] of [
    [-36.1, 86.4],
    [-37.5, 86.3],
  ]) {
    const iy = getElevation(ix, iz);
    for (const [ox, oy, oz, sr, m] of [
      [0, 0.22, 0, 0.34, leafDark],
      [0.24, 0.18, 0.12, 0.26, leafMid],
      [-0.22, 0.20, -0.08, 0.24, leafMid],
      [0.06, 0.42, -0.04, 0.12, irisPurple],
      [-0.14, 0.38, 0.08, 0.10, irisPurple],
    ]) {
      const tuft = new THREE.Mesh(puffGeo, m);
      tuft.position.set(ix + ox, iy + oy, iz + oz);
      tuft.scale.set(sr * 1.1, sr * 0.78, sr * 1.1);
      group.add(tuft);
    }
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs: [],
    customFocus: {
      x: -31.2,
      z: 90.2,
      lookX: -38.8,
      lookZ: 83.4,
      pitch: 0.08,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (hastial Este encalado con balcón de forja sobre ménsulas y pináculo, fachada Sur de piedra con mortero ocre, 4 huecos remetidos, antena UHF y tubo inoxidable)',
  };
}
