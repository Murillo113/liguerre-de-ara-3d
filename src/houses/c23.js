import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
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
 * Vintage black wrought-iron wall lantern with warm glowing glass + point light.
 */
function addC23WallLantern(parent, armLen, materials) {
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
 * Adds a row of barrel roof tile noses (tejas curvas) along a Z-spanning East-facing eave.
 */
function addBarrelEaveRow(parent, xCenter, yCenter, zStart, zEnd, depth, pitchZ, mat) {
  const span = Math.abs(zEnd - zStart);
  const count = Math.max(2, Math.round(span / 0.20));
  const step = (zEnd - zStart) / count;
  const geo = new THREE.CylinderGeometry(0.068, 0.074, depth, 7, 1, false, 0, Math.PI);
  for (let i = 0; i <= count; i++) {
    const z = zStart + i * step;
    const tile = new THREE.Mesh(geo, mat);
    tile.rotation.z = -Math.PI / 2 + pitchZ;
    tile.rotation.x = 0;
    tile.position.set(xCenter, yCenter, z);
    tile.castShadow = true;
    tile.receiveShadow = true;
    parent.add(tile);
  }
}

/**
 * Adds a terrain-conforming subdivided slab for concrete yards/drives.
 */
function addTerrainSheet(parent, x0, x1, z0, z1, nx, nz, yOffset, mat, getElevation) {
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iz = 0; iz <= nz; iz++) {
    const tz = iz / nz;
    const z = z0 + (z1 - z0) * tz;
    for (let ix = 0; ix <= nx; ix++) {
      const tx = ix / nx;
      const x = x0 + (x1 - x0) * tx;
      positions.push(x, getElevation(x, z) + yOffset, z);
      uvs.push(tx * 2, tz * 2);
    }
  }
  const stride = nx + 1;
  for (let iz = 0; iz < nz; iz++) {
    for (let ix = 0; ix < nx; ix++) {
      const a = iz * stride + ix;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a small clustered leafy card bush with optional flower blooms.
 */
function addFoliageCluster(parent, cx, cy, cz, scaleW, scaleH, cards, cardMat, flowerMats = [], seedOffset = 0) {
  for (let i = 0; i < cards; i++) {
    const ang = (i / cards) * Math.PI + seedOffset;
    const card = new THREE.Mesh(new THREE.PlaneGeometry(scaleW, scaleH), cardMat);
    card.position.set(
      cx + Math.cos(ang * 2.1) * scaleW * 0.14,
      cy + (i % 2 === 0 ? 0.04 : -0.04) * scaleH,
      cz + Math.sin(ang * 1.7) * scaleW * 0.14
    );
    card.rotation.y = ang;
    card.rotation.x = (i % 3 - 1) * 0.14;
    card.castShadow = true;
    card.receiveShadow = true;
    parent.add(card);
  }
  if (flowerMats.length > 0) {
    const fCount = Math.max(4, Math.round(scaleW * 6));
    for (let k = 0; k < fCount; k++) {
      const t = (k + 0.5) / fCount;
      const a = t * Math.PI * 5.1 + seedOffset;
      const rad = (0.18 + ((k * 37) % 100) / 100 * 0.34) * scaleW;
      const fx = cx + Math.cos(a) * rad;
      const fz = cz + Math.sin(a) * rad;
      const fy = cy + (((k * 53) % 100) / 100 - 0.5) * scaleH * 0.65;
      const fMat = flowerMats[k % flowerMats.length];
      const blossom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.065 + (k % 3) * 0.02, 0), fMat);
      blossom.position.set(fx, fy, fz);
      parent.add(blossom);
    }
  }
}

/**
 * Adds a potted terracotta plant.
 */
function addTerracottaPot(parent, x, y, z, potScale, potMat, leafMat, flowerMat = null) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const potH = 0.28 * potScale;
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15 * potScale, 0.105 * potScale, potH, 10),
    potMat
  );
  pot.position.y = potH * 0.5;
  pot.castShadow = true;
  pot.receiveShadow = true;
  g.add(pot);
  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165 * potScale, 0.155 * potScale, 0.045 * potScale, 10),
    potMat
  );
  rim.position.y = potH;
  g.add(rim);
  addFoliageCluster(
    g,
    0,
    potH + 0.19 * potScale,
    0,
    0.42 * potScale,
    0.40 * potScale,
    3,
    leafMat,
    flowerMat ? [flowerMat] : [],
    x + z
  );
  parent.add(g);
}

/**
 * Adds a wrought-iron railing section between two points along Z (fixed X) or along X (fixed Z).
 */
function addIronRailingZ(parent, x, z0, z1, yBase, height, mat, spacing = 0.16, topRings = false) {
  const len = Math.abs(z1 - z0);
  const zMid = (z0 + z1) * 0.5;
  // Top and bottom rails
  addBox(parent, 0.036, 0.036, len, mat, x, yBase + height, zMid, true);
  addBox(parent, 0.03, 0.03, len, mat, x, yBase + 0.08, zMid, true);
  if (topRings) {
    addBox(parent, 0.028, 0.028, len, mat, x, yBase + height - 0.17, zMid);
  }
  const n = Math.max(2, Math.round(len / spacing));
  for (let i = 0; i <= n; i++) {
    const z = z0 + (z1 - z0) * (i / n);
    addBox(parent, 0.02, height, 0.02, mat, x, yBase + height * 0.5, z);
    if (topRings && i < n && i % 3 === 1) {
      const rz = z + ((z1 - z0) / n) * 0.5;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.012, 6, 12), mat);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(x, yBase + height - 0.085, rz);
      parent.add(ring);
    }
  }
}

/**
 * Adds a framed window with optional rough white-lime surround (recercado blanco).
 */
function addEastWindow(parent, x, y, z, w, h, frameMat, glassMat, trimMat = null, hasBox = false, ivyMat = null) {
  if (trimMat) {
    // Slightly irregular thick lime-washed surround
    addBox(parent, 0.055, h + 0.28, w + 0.30, trimMat, x + 0.015, y, z, false, true);
    addBox(parent, 0.085, 0.16, w + 0.36, trimMat, x + 0.025, y + h * 0.5 + 0.12, z, true, true);
    addBox(parent, 0.09, 0.10, w + 0.34, trimMat, x + 0.03, y - h * 0.5 - 0.06, z, true, true);
  }
  // Outer dark wooden frame & recessed glass
  addBox(parent, 0.09, h, w, frameMat, x + 0.03, y, z, true);
  addBox(parent, 0.04, h - 0.14, w - 0.14, glassMat, x + 0.062, y, z);
  // Central mullion & cross bar
  addBox(parent, 0.045, h - 0.12, 0.045, frameMat, x + 0.075, y, z);
  addBox(parent, 0.045, 0.04, w - 0.12, frameMat, x + 0.075, y + 0.06, z);

  if (hasBox && ivyMat) {
    addBox(parent, 0.20, 0.18, w + 0.14, frameMat, x + 0.14, y - h * 0.5 - 0.02, z, true);
    addFoliageCluster(parent, x + 0.21, y - h * 0.5 - 0.10, z, w * 0.95, 0.52, 4, ivyMat, [], z);
  }
}

/**
 * Casa C-23 (C/ Única, nº 10 — "Borda Diego"):
 * - Bloque derecho (part2) escalonado en dos niveles: cuerpo superior retrasado de piedra dorada
 *   con cubierta a dos aguas de teja gris-arena, ventanuco de buhardilla y porche cubierto con balconeras;
 *   bloque delantero inferior de sillería gris-azulada/ocre con puerta de garaje marrón seccional,
 *   letrero colgante "BORDA DIEGO", cochera/hueco abierto al Norte, arbusto trepador y tejadillos.
 * - Escalera exterior transitable de 13 peldaños de piedra gris con enjuta y antepecho de revoco crema
 *   y barandilla de forja negra hasta el porche superior (sin colisión sobre la escalera).
 * - Ala trasera izquierda (part3) de 2 plantas en piedra dorada con cubierta a dos aguas N-S,
 *   chimenea cuadrada gris con remate cerámico y recercados blancos en ventanas y puerta.
 * - Patio empedrado/hormigonado cerrado por cancela de forja negra con volutas en S y
 *   jardín delantero (part1) con murete de piedra, malla metálica verde, pérgola y arbustos en flor.
 */
export function buildHouseC23(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];

  const goldStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c23GoldStone.map,
    bumpMap: materials.c23GoldStone.bumpMap,
    bumpScale: 0.13,
    roughness: 0.93,
    metalness: 0.02,
  });
  const garageStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c23GarageStone.map,
    bumpMap: materials.c23GarageStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.91,
    metalness: 0.02,
  });
  const roofMat = createRoofMaterial(materials.c23TileRoof, 1.0, 1.0);
  const barrelTileMat = new THREE.MeshStandardMaterial({
    color: 0xa4927f,
    roughness: 0.88,
    metalness: 0.02,
  });
  const flowerPinkMat = new THREE.MeshStandardMaterial({ color: 0xc93179, roughness: 0.82 });
  const flowerMagentaMat = new THREE.MeshStandardMaterial({ color: 0xb8186c, roughness: 0.82 });
  const flowerRedMat = new THREE.MeshStandardMaterial({ color: 0xd4382c, roughness: 0.82 });
  const flowerOrangeMat = new THREE.MeshStandardMaterial({ color: 0xdf5826, roughness: 0.82 });

  const registerWallQuad = (wallKey, p1, p2, baseY, topY, mat, label, isMain = false, tileM = 3.4) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);

    const wGeo = buildWallQuad(p1, p2, baseY, topY, tileM, false);
    const mesh = new THREE.Mesh(wGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, topY, tileM, true);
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
      label: label || getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: topY - (midGroundY - 0.15),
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
  };

  // =========================================================================
  // 1. Concrete yard & garage apron conforming to real terrain
  // =========================================================================
  addTerrainSheet(group, -42.85, -30.40, 69.90, 74.75, 8, 4, 0.045, materials.c23ConcreteYard, getElevation);
  addTerrainSheet(group, -32.45, -29.80, 61.70, 74.75, 3, 8, 0.045, materials.c23ConcreteYard, getElevation);

  // =========================================================================
  // 2. Left 2-story golden stone wing — part3 (clean 4-corner envelope)
  // =========================================================================
  const p3Id = `${b.id}_part3`;
  const P3_SW = [-51.55, 83.38];
  const P3_NW = [-51.26, 70.20];
  const P3_NE = [-42.77, 70.44];
  const P3_SE = [-42.96, 83.67];
  const p3Ring = [P3_SW, P3_NW, P3_NE, P3_SE];
  const p3MinG = Math.min(...p3Ring.map(([x, z]) => getElevation(x, z)));
  const p3BaseY = p3MinG - 3.6;
  const p3EaveY = 24.30;

  registerCollisionPoly(collisionPolys, b.id, { exterior: p3Ring, holes: [] });
  for (let i = 0; i < 4; i++) {
    const p1 = p3Ring[i];
    const p2 = p3Ring[(i + 1) % 4];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const lbl = i === 2
      ? `Ala izquierda (Este · patio) · ${edgeLen.toFixed(1).replace('.', ',')} m`
      : getCardinalLabel(nx, nz, edgeLen);
    registerWallQuad(`${p3Id}_e${i}`, p1, p2, p3BaseY, p3EaveY, goldStoneMat, lbl, false, 3.2);
  }

  // Unified gable roof on part3 — ridge running N-S
  const p3dx = P3_SE[0] - P3_NE[0];
  const p3dz = P3_SE[1] - P3_NE[1];
  const p3LenU = Math.hypot(p3dx, p3dz);
  const p3Ux = p3dx / p3LenU;
  const p3Uz = p3dz / p3LenU;
  const p3Obb = {
    cx: (P3_SW[0] + P3_NW[0] + P3_NE[0] + P3_SE[0]) * 0.25,
    cz: (P3_SW[1] + P3_NW[1] + P3_NE[1] + P3_SE[1]) * 0.25,
    ux: p3Ux,
    uz: p3Uz,
    vx: -p3Uz,
    vz: p3Ux,
    lenU: 13.10,
    lenV: 8.54,
  };
  addUnifiedGableRoof(group, p3Obb, p3EaveY, 0.50, roofMat, goldStoneMat, materials, -1, false);

  // Tall weathered grey square chimney + terracotta finial on East roof slope of part3
  const chGroup = new THREE.Group();
  chGroup.position.set(-44.20, 25.40, 71.75);
  addBox(chGroup, 0.52, 2.15, 0.52, materials.c23ChimneyPlaster, 0, 0.72, 0, true, true);
  addBox(chGroup, 0.68, 0.11, 0.68, materials.darkTimber, 0, 1.82, 0, true, true);
  addBox(chGroup, 0.44, 0.22, 0.44, materials.c23ChimneyPlaster, 0, 1.98, 0, true);
  const chFinial = new THREE.Mesh(
    new THREE.ConeGeometry(0.11, 0.26, 8),
    materials.c23TerracottaFinial
  );
  chFinial.position.y = 2.22;
  chFinial.castShadow = true;
  chGroup.add(chFinial);
  group.add(chGroup);

  // Slender metal vent pipe further left near ridge
  const flueGroup = new THREE.Group();
  flueGroup.position.set(-47.00, 26.25, 77.10);
  const fluePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.95, 8), materials.c14SteelFlue);
  fluePipe.position.y = 0.47;
  fluePipe.castShadow = true;
  flueGroup.add(fluePipe);
  const flueCap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.14, 8), materials.iron);
  flueCap.position.y = 0.98;
  flueGroup.add(flueCap);
  group.add(flueGroup);

  // Details on part3 East facade (facing courtyard)
  const p3EastDec = wallsMap.get(`${p3Id}_e2`).decGroup;
  // Narrow honey-wood side yard door tucked into gap between part3 and part2
  addBox(p3EastDec, 0.08, 1.80, 0.56, materials.c23HoneyWood, -42.75, 20.15, 70.12, true, true);
  addBox(p3EastDec, 0.10, 0.06, 0.58, materials.darkTimber, -42.75, 21.05, 70.12);

  // Ground-floor dark mahogany entrance door with white-lime surround + wooden plaque
  const p3DoorX = -42.80;
  const p3DoorZ = 72.10;
  addBox(p3EastDec, 0.055, 2.22, 1.48, materials.c23LimeTrim, p3DoorX + 0.015, 20.42, p3DoorZ, false, true);
  addBox(p3EastDec, 0.085, 0.20, 1.56, materials.c23LimeTrim, p3DoorX + 0.025, 21.48, p3DoorZ, true, true);
  addBox(p3EastDec, 0.09, 2.00, 1.10, materials.c23DoorMahogany, p3DoorX + 0.035, 20.35, p3DoorZ, true);
  addBox(p3EastDec, 0.04, 0.18, 0.06, materials.darkTimber, p3DoorX + 0.09, 20.28, p3DoorZ - 0.34);
  addBox(p3EastDec, 0.06, 0.28, 0.42, materials.c23WoodTrim, p3DoorX + 0.04, 20.95, 71.15, true);
  // Low stone bench & terracotta pots next to entrance door
  addBox(p3EastDec, 0.44, 0.46, 0.92, garageStoneMat, p3DoorX + 0.26, 19.55, 70.95, true, true);
  addTerracottaPot(p3EastDec, p3DoorX + 0.28, 19.78, 70.72, 0.72, materials.c23TerracottaFinial, materials.c14GardenIvyCard, flowerRedMat);
  addTerracottaPot(p3EastDec, p3DoorX + 0.36, 19.36, 71.50, 0.65, materials.c23TerracottaFinial, materials.c14GardenIvyCard);

  // Ground-floor left small dark window framed by greenery
  addEastWindow(p3EastDec, -42.82, 20.85, 74.00, 0.58, 0.90, materials.c23WoodTrim, materials.darkGlass, null);
  addFoliageCluster(p3EastDec, -42.60, 21.05, 74.45, 1.25, 1.65, 4, materials.c14GardenIvyCard, [flowerPinkMat, flowerRedMat], 1.2);

  // 1st-floor center window with white-lime surround & cascading green flower box
  addEastWindow(
    p3EastDec,
    -42.80,
    22.65,
    72.10,
    0.95,
    1.18,
    materials.c23WoodTrim,
    materials.darkGlass,
    materials.c23LimeTrim,
    true,
    materials.c14GardenIvyCard
  );
  // 1st-floor left smaller window with white-lime surround
  addEastWindow(
    p3EastDec,
    -42.82,
    22.60,
    73.95,
    0.62,
    0.92,
    materials.c23WoodTrim,
    materials.darkGlass,
    materials.c23LimeTrim
  );

  // Subtle rear secondary windows on part3 West & South faces
  const p3WestDec = wallsMap.get(`${p3Id}_e0`).decGroup;
  for (const wz of [73.5, 78.5]) {
    addBox(p3WestDec, 0.08, 1.05, 0.85, materials.c23WoodTrim, -51.40, 22.40, wz);
    addBox(p3WestDec, 0.04, 0.85, 0.65, materials.darkGlass, -51.45, 22.40, wz);
  }
  const p3SouthDec = wallsMap.get(`${p3Id}_e3`).decGroup;
  addBox(p3SouthDec, 0.85, 1.05, 0.08, materials.c23WoodTrim, -47.20, 22.80, 83.55);
  addBox(p3SouthDec, 0.65, 0.85, 0.04, materials.darkGlass, -47.20, 22.80, 83.59);

  // =========================================================================
  // 3. Right building "Borda Diego" — part2 (two stepped levels)
  // =========================================================================
  const p2Id = `${b.id}_part2`;
  const xSplit = -36.50;
  const terraceDeckY = 22.05;
  const p2UpperEaveY = 24.85;

  // 3A. Upper recessed main gable body (x = -49.90..-36.50)
  const U_SW = [-49.90, 69.49];
  const U_NW = [-49.79, 61.34];
  const U_NE = [xSplit, 61.66];
  const U_SE = [xSplit, 69.84];
  const uRing = [U_SW, U_NW, U_NE, U_SE];
  const uMinG = Math.min(...uRing.map(([x, z]) => getElevation(x, z)));
  const uBaseY = uMinG - 3.6;

  registerCollisionPoly(collisionPolys, b.id, { exterior: uRing, holes: [] });
  for (let i = 0; i < 4; i++) {
    const p1 = uRing[i];
    const p2 = uRing[(i + 1) % 4];
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    registerWallQuad(`${p2Id}_u${i}`, p1, p2, uBaseY, p2UpperEaveY, goldStoneMat, getCardinalLabel(nx, nz, edgeLen), false, 3.2);
  }

  // Unified gable roof on part2 upper body — ridge running E-W
  const udx = U_NE[0] - U_NW[0];
  const udz = U_NE[1] - U_NW[1];
  const uLenU = Math.hypot(udx, udz);
  const uUx = udx / uLenU;
  const uUz = udz / uLenU;
  const uObb = {
    cx: (U_SW[0] + U_NW[0] + U_NE[0] + U_SE[0]) * 0.25,
    cz: (U_SW[1] + U_NW[1] + U_NE[1] + U_SE[1]) * 0.25,
    ux: uUx,
    uz: uUz,
    vx: -uUz,
    vz: uUx,
    lenU: 13.35,
    lenV: 8.17,
  };
  addUnifiedGableRoof(group, uObb, p2UpperEaveY, 0.65, roofMat, goldStoneMat, materials, 1, false);

  // Centered vertical attic window high in the East stone gable triangle
  const p2UpperEast = wallsMap.get(`${p2Id}_u2`).decGroup;
  addEastWindow(p2UpperEast, -36.54, 26.42, 65.75, 0.42, 0.62, materials.darkTimber, materials.darkGlass, null);
  addBox(p2UpperEast, 0.14, 0.10, 0.56, materials.c23WoodTrim, -36.51, 26.78, 65.75, true);
  addBox(p2UpperEast, 0.14, 0.08, 0.54, materials.c23WoodTrim, -36.51, 26.07, 65.75, true);

  // Upper covered timber porch (porche cubierto: x = -36.50..-34.72, z = 61.66..69.86)
  const porchGroup = new THREE.Group();
  const porchW = 8.20;
  const porchZMid = 65.76;
  const porchSlope = 0.28; // drops 0.55m across ~1.9m
  const porchRoofGeo = new THREE.BoxGeometry(2.05, 0.12, porchW + 0.18);
  const porchRoof = new THREE.Mesh(porchRoofGeo, roofMat);
  porchRoof.position.set(-35.58, 24.48, porchZMid);
  porchRoof.rotation.z = -porchSlope;
  porchRoof.castShadow = true;
  porchRoof.receiveShadow = true;
  porchGroup.add(porchRoof);
  addBarrelEaveRow(porchGroup, -34.70, 24.22, 61.75, 69.78, 0.46, -porchSlope, barrelTileMat);

  // Dark timber front beam & 3 support posts
  addBox(porchGroup, 0.14, 0.16, porchW + 0.12, materials.darkTimber, -34.76, 24.16, porchZMid, true);
  for (const pz of [69.75, 65.75, 61.85]) {
    addBox(porchGroup, 0.14, 2.20, 0.14, materials.darkTimber, -34.76, terraceDeckY + 1.10, pz, true, true);
  }
  // Glazed double French door at top of exterior staircase (with blue-sky glass reflection)
  addBox(porchGroup, 0.11, 2.12, 1.56, materials.c23WoodTrim, -36.44, terraceDeckY + 1.06, 68.90, true);
  addBox(porchGroup, 0.05, 1.94, 0.54, materials.c23PorchGlass, -36.40, terraceDeckY + 1.06, 69.25);
  addBox(porchGroup, 0.05, 1.94, 0.54, materials.c23PorchGlass, -36.40, terraceDeckY + 1.06, 68.55);
  addBox(porchGroup, 0.06, 0.05, 1.50, materials.c23WoodTrim, -36.38, terraceDeckY + 0.85, 68.90);
  // Porch white globe ceiling light at top of stairs
  const globeGlassMat = new THREE.MeshStandardMaterial({
    color: 0xfefaf0,
    emissive: 0xffcf7e,
    emissiveIntensity: 0.18,
    roughness: 0.25,
  });
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), globeGlassMat);
  globe.position.set(-35.85, 24.12, 68.90);
  porchGroup.add(globe);
  const globeLight = new THREE.PointLight(0xffd080, 0.0, 10, 1.8);
  globeLight.position.set(-35.85, 23.95, 68.90);
  porchGroup.add(globeLight);
  lanternRefs.push({ glassMat: globeGlassMat, light: globeLight });

  // Second upper terrace glazed opening to the right (North side)
  addBox(porchGroup, 0.11, 2.06, 1.26, materials.c23WoodTrim, -36.44, terraceDeckY + 1.03, 63.35, true);
  addBox(porchGroup, 0.05, 1.88, 1.04, materials.c23PorchGlass, -36.40, terraceDeckY + 1.03, 63.35);
  addBox(porchGroup, 0.06, 1.90, 0.05, materials.c23WoodTrim, -36.38, terraceDeckY + 1.03, 63.35);
  group.add(porchGroup);

  // Vintage black wall lantern on SE corner of part2 upper body overhanging gap
  const lanternHolder = new THREE.Group();
  lanternHolder.position.set(-36.42, 23.25, 69.92);
  lanternHolder.rotation.y = Math.PI * 0.25;
  group.add(lanternHolder);
  lanternRefs.push(addC23WallLantern(lanternHolder, 0.44, materials));

  // Subtle rear West window on part2 upper body
  const p2UpperWest = wallsMap.get(`${p2Id}_u0`).decGroup;
  addBox(p2UpperWest, 0.08, 1.05, 0.85, materials.c23WoodTrim, -49.84, 22.80, 65.40);
  addBox(p2UpperWest, 0.04, 0.85, 0.65, materials.darkGlass, -49.89, 22.80, 65.40);

  // 3B. Lower foreground garage + covered North carport nook + upper terrace
  // CRITICAL: collisionPoly ends strictly at z = 68.30 so staircase (z = 68.55..69.92) stays walkable!
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [xSplit, 68.30],
      [xSplit, 61.66],
      [-32.42, 61.66],
      [-32.42, 68.30],
    ],
    holes: [],
  });

  const garageGroup = new THREE.Group();
  const mainWallKey = `${p2Id}_e3`;
  const garageBaseY = 17.60;

  // Upper terrace floor deck (y = 22.05) covering both garage and carport bays
  addBox(garageGroup, 4.10, 0.26, 6.84, materials.c23StairStone, -34.47, terraceDeckY - 0.13, 65.17, true, true);

  // North outer wall of lower block (z = 61.76, borders C-18)
  addBox(garageGroup, 4.10, 22.50 - garageBaseY, 0.34, garageStoneMat, -34.47, (22.50 + garageBaseY) * 0.5, 61.82, true, true);

  // Recessed rear walls of garage and open carport nook (placed behind the -32.68 garage door)
  addBox(garageGroup, 0.25, terraceDeckY - garageBaseY, 4.45, garageStoneMat, -32.92, (terraceDeckY + garageBaseY) * 0.5, 66.35, true, true);
  addBox(garageGroup, 0.25, terraceDeckY - garageBaseY, 2.50, materials.darkTimber, -34.95, (terraceDeckY + garageBaseY) * 0.5, 62.95, false, true);
  // Dark shadowed side interior panel inside carport
  addBox(garageGroup, 2.55, terraceDeckY - garageBaseY, 0.28, garageStoneMat, -33.75, (terraceDeckY + garageBaseY) * 0.5, 64.15, true, true);

  // Helper to mark clickable garage facade meshes under mainWallKey
  const makeGarageFrontMesh = (w, h, d, mat, x, y, z) => {
    const m = addBox(garageGroup, w, h, d, mat, x, y, z, true, true);
    m.userData = { buildingId: b.id, wallKey: mainWallKey, isMainFacade: true };
    clickableMeshes.push(m);
    return m;
  };

  // Three chunky square stone piers rising above the parapet: left (68.22), middle (64.45), right (61.98)
  makeGarageFrontMesh(0.66, 23.48 - garageBaseY, 0.66, garageStoneMat, -32.68, (23.48 + garageBaseY) * 0.5, 68.22);
  addBox(garageGroup, 0.76, 0.12, 0.76, materials.c23StairStone, -32.68, 23.54, 68.22, true, true);

  makeGarageFrontMesh(0.66, 23.48 - garageBaseY, 0.66, garageStoneMat, -32.68, (23.48 + garageBaseY) * 0.5, 64.45);
  addBox(garageGroup, 0.76, 0.12, 0.76, materials.c23StairStone, -32.68, 23.54, 64.45, true, true);

  makeGarageFrontMesh(0.55, 22.52 - garageBaseY, 0.55, garageStoneMat, -32.68, (22.52 + garageBaseY) * 0.5, 61.98);
  addBox(garageGroup, 0.64, 0.10, 0.64, materials.c23StairStone, -32.68, 22.57, 61.98, true, true);

  // Center garage bay front masonry header above lintel (z = 64.45..68.22, y = 21.34..22.92)
  const garHeaderMesh = makeGarageFrontMesh(0.46, 22.92 - 21.34, 3.30, garageStoneMat, -32.60, (22.92 + 21.34) * 0.5, 66.34);
  // Dark steel/timber garage lintel beam
  addBox(garageGroup, 0.52, 0.18, 3.76, materials.iron, -32.60, 21.28, 66.34, true, true);
  // Recessed chocolate-brown horizontal-paneled sectional garage door (0.26m inset)
  addBox(garageGroup, 0.08, 2.60, 3.08, materials.c23GarageDoorMat, -32.68, 19.90, 66.34, false, true);
  // Side reveals framing the recessed garage door
  addBox(garageGroup, 0.34, 2.66, 0.12, garageStoneMat, -32.56, 19.92, 67.89, true, true);
  addBox(garageGroup, 0.34, 2.66, 0.12, garageStoneMat, -32.56, 19.92, 64.79, true, true);

  // Hanging carved wooden sign "BORDA DIEGO" with horseshoes & iron chains
  const signMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.68, 0.63), materials.c23SignMat);
  signMesh.position.set(-32.24, 22.02, 66.34);
  signMesh.rotation.y = Math.PI / 2;
  signMesh.castShadow = true;
  garageGroup.add(signMesh);
  // Two converging dark iron chains/rods up to wall bracket
  for (const szOff of [-0.34, 0.34]) {
    const rodLen = Math.hypot(0.34, 0.42);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, rodLen, 6), materials.iron);
    rod.position.set(-32.28, 22.42, 66.34 + szOff * 0.5);
    rod.rotation.x = szOff > 0 ? -0.68 : 0.68;
    garageGroup.add(rod);
  }
  addBox(garageGroup, 0.18, 0.06, 0.08, materials.iron, -32.33, 22.62, 66.34);

  // Curved clay-tile mini-eave cornice (tejadillo) capping the center garage parapet
  const cEave = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.09, 3.22), roofMat);
  cEave.position.set(-32.42, 22.97, 66.34);
  cEave.rotation.z = -0.22;
  cEave.castShadow = true;
  cEave.receiveShadow = true;
  garageGroup.add(cEave);
  addBarrelEaveRow(garageGroup, -32.22, 22.94, 64.80, 67.86, 0.40, -0.22, barrelTileMat);

  // Upper terrace wrought-iron railing spanning between left and middle stone piers
  addIronRailingZ(garageGroup, -32.68, 64.78, 67.89, 22.92, 0.60, materials.iron, 0.15);

  // Right / North open covered nook bay (z = 61.76..64.15)
  addBox(garageGroup, 0.44, 22.46 - 21.34, 2.38, garageStoneMat, -32.60, (22.46 + 21.34) * 0.5, 63.16, true, true);
  addBox(garageGroup, 0.50, 0.18, 2.52, materials.iron, -32.60, 21.28, 63.16, true, true);
  // Low wrought-iron gate/railing inside the open ground-floor carport nook
  addIronRailingZ(garageGroup, -33.20, 62.10, 64.15, 18.48, 1.05, materials.iron, 0.16);
  // Lower stepped clay-tile mini-eave cornice (tejadillo)
  const nEave = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.09, 2.15), roofMat);
  nEave.position.set(-32.44, 22.51, 63.18);
  nEave.rotation.z = -0.22;
  nEave.castShadow = true;
  nEave.receiveShadow = true;
  garageGroup.add(nEave);
  addBarrelEaveRow(garageGroup, -32.26, 22.48, 62.20, 64.12, 0.38, -0.22, barrelTileMat);
  // Upper terrace railing above the North nook bay
  addIronRailingZ(garageGroup, -32.68, 62.22, 64.12, 22.52, 0.74, materials.iron, 0.15);

  // Tall leafy climbing bush with pink/red flowers in front of the middle stone pier
  addFoliageCluster(garageGroup, -32.02, 20.15, 64.28, 1.38, 2.75, 5, materials.c14GardenIvyCard, [], 0.7);
  addFoliageCluster(garageGroup, -31.86, 18.92, 64.22, 1.15, 0.85, 4, materials.c14GardenIvyCard, [flowerPinkMat, flowerRedMat], 2.1);

  // Register photo overlay & mainFacadeInfo for C-23 East garage facade
  const mainPhotoGeo = buildWallQuad([-32.42, 61.76], [-32.42, 68.55], 18.62, 23.48, 3.4, true);
  const mainPhotoOverlay = new THREE.Mesh(mainPhotoGeo, new THREE.MeshStandardMaterial({ visible: false }));
  mainPhotoOverlay.position.set(0.08, 0, 0);
  mainPhotoOverlay.visible = false;
  mainPhotoOverlay.userData = { buildingId: b.id, wallKey: mainWallKey, isPhotoOverlay: true };
  garageGroup.add(mainPhotoOverlay);

  const mainDecGroup = new THREE.Group();
  mainDecGroup.userData = { buildingId: b.id, wallKey: mainWallKey, isFacadeDetail: true, isMainDetail: true };
  garageGroup.add(mainDecGroup);

  mainFacadeInfo = {
    wallKey: mainWallKey,
    label: 'Fachada principal (Borda Diego · Este) · 6,8 m',
    mesh: garHeaderMesh,
    overlayMesh: mainPhotoOverlay,
    decGroup: mainDecGroup,
    width: 6.79,
    height: 4.86,
    midX: -32.42,
    midZ: 65.16,
    midGroundY: 18.62,
    nx: 1,
    nz: 0,
    hasPhoto: false,
    photoDataUrl: null,
  };
  wallsMap.set(mainWallKey, mainFacadeInfo);
  group.add(garageGroup);

  // 3C. Walkable exterior grey-stone staircase & cream plaster spandrel (NO collisionPoly!)
  const stairGroup = new THREE.Group();
  const xFoot = -31.65;
  const xTopStep = -35.55;
  const footY = getElevation(xFoot, 69.24);
  const topY = terraceDeckY;
  const steps = 13;
  const stairRun = xFoot - xTopStep; // 3.90 m
  const stepD = stairRun / steps;
  const stepRise = (topY - footY) / steps;
  const stairZ0 = 68.55;
  const stairZ1 = 69.84;
  const stairZMid = (stairZ0 + stairZ1) * 0.5;
  const stairW = stairZ1 - stairZ0;

  // Solid grey stone treads + supporting masonry riser base under the steps
  for (let k = 0; k < steps; k++) {
    const sy = topY - (k + 1) * stepRise;
    const cx = xTopStep + (k + 0.5) * stepD;
    const subH = Math.max(0.2, sy - (footY - 1.2));
    addBox(stairGroup, stepD + 0.04, subH, stairW, materials.c23StairStone, cx, footY - 1.2 + subH * 0.5, stairZMid, true, true);
    addBox(stairGroup, stepD + 0.08, 0.065, stairW + 0.04, materials.c23StairStone, cx, sy + 0.02, stairZMid, true, true);
  }
  // Top landing slab reaching the French double doors (x = -36.50..-35.55)
  addBox(stairGroup, 0.98, topY - (footY - 1.2), stairW, materials.c23StairPlaster, -36.02, (topY + footY - 1.2) * 0.5, stairZMid, true, true);
  addBox(stairGroup, 1.02, 0.08, stairW + 0.04, materials.c23StairStone, -36.02, topY - 0.02, stairZMid, true, true);

  // Smooth pale cream-plastered triangular spandrel wall on South side (z = 69.80..69.98)
  const spandrelShape = new THREE.Shape();
  spandrelShape.moveTo(0, footY - 0.6); // x = -36.50
  spandrelShape.lineTo(xFoot - xSplit, footY - 0.6); // x = -31.65
  spandrelShape.lineTo(xFoot - xSplit, footY + 0.08);
  spandrelShape.lineTo(xTopStep - xSplit, topY + 0.08);
  spandrelShape.lineTo(0, topY + 0.08);
  spandrelShape.closePath();
  const spandrelGeo = new THREE.ExtrudeGeometry(spandrelShape, { depth: 0.18, bevelEnabled: false });
  const spandrelMesh = new THREE.Mesh(spandrelGeo, materials.c23StairPlaster);
  spandrelMesh.position.set(xSplit, 0, 69.80);
  spandrelMesh.castShadow = true;
  spandrelMesh.receiveShadow = true;
  stairGroup.add(spandrelMesh);

  // Small recessed niche / door under high end of staircase
  addBox(stairGroup, 0.52, 1.52, 0.06, materials.darkTimber, -35.85, 19.95, 69.98);
  addBox(stairGroup, 0.66, 1.66, 0.04, materials.c23LimeTrim, -35.85, 19.98, 69.97);

  // Cream-plastered inner stair parapet wall on North side (z = 68.42..68.60)
  // Rises along the stair flight and matches the chunky left stone pier (y = 23.48)
  const parapetShape = new THREE.Shape();
  parapetShape.moveTo(0, footY - 0.6);
  parapetShape.lineTo(-32.42 - xSplit, footY - 0.6);
  parapetShape.lineTo(-32.42 - xSplit, 23.48);
  parapetShape.lineTo(-33.35 - xSplit, 23.48);
  parapetShape.lineTo(-33.35 - xSplit, 22.90);
  parapetShape.lineTo(-35.40 - xSplit, topY + 0.12);
  parapetShape.lineTo(0, topY + 0.12);
  parapetShape.closePath();
  const parapetGeo = new THREE.ExtrudeGeometry(parapetShape, { depth: 0.18, bevelEnabled: false });
  const parapetMesh = new THREE.Mesh(parapetGeo, materials.c23StairPlaster);
  parapetMesh.position.set(xSplit, 0, 68.42);
  parapetMesh.castShadow = true;
  parapetMesh.receiveShadow = true;
  stairGroup.add(parapetMesh);

  // Sloped black wrought-iron handrail on South side & level rail on upper landing
  const diagLen = Math.hypot(stairRun, topY - footY);
  const diagAng = Math.atan2(topY - footY, stairRun);
  const midX = (xTopStep + xFoot) * 0.5;
  const midY = (topY + footY) * 0.5;
  for (const hOff of [0.92, 0.16]) {
    const sBar = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.036, 0.036), materials.iron);
    sBar.position.set(midX, midY + hOff, 69.89);
    sBar.rotation.z = -diagAng;
    stairGroup.add(sBar);
  }
  const nBal = 11;
  for (let i = 0; i <= nBal; i++) {
    const f = i / nBal;
    const bx = xTopStep + f * stairRun;
    const by = topY - f * (topY - footY);
    addBox(stairGroup, 0.022, 0.92, 0.022, materials.iron, bx, by + 0.46, 69.89);
  }
  // Upper landing South rail
  addBox(stairGroup, 0.96, 0.036, 0.036, materials.iron, -36.02, topY + 0.92, 69.89);
  addBox(stairGroup, 0.96, 0.03, 0.03, materials.iron, -36.02, topY + 0.16, 69.89);
  for (const bx of [-36.46, -36.14, -35.82]) {
    addBox(stairGroup, 0.022, 0.92, 0.022, materials.iron, bx, topY + 0.46, 69.89);
  }
  // Upper inner North wrought-iron railing above cream parapet (from porch to stone pier)
  addBox(stairGroup, 2.25, 0.036, 0.036, materials.iron, -35.38, topY + 0.92, 68.51);
  for (let bx = -36.44; bx <= -34.30; bx += 0.18) {
    addBox(stairGroup, 0.02, 0.92, 0.02, materials.iron, bx, topY + 0.46, 68.51);
  }
  // Decorative low iron top-ring railing / gate section at foot of stairs
  const footRailZ = 68.55;
  addBox(stairGroup, 1.05, 0.036, 0.036, materials.iron, -32.22, footY + 1.02, footRailZ);
  addBox(stairGroup, 1.05, 0.03, 0.03, materials.iron, -32.22, footY + 0.16, footRailZ);
  for (let i = 0; i <= 6; i++) {
    const bx = -32.72 + i * 0.17;
    addBox(stairGroup, 0.02, 1.02, 0.02, materials.iron, bx, footY + 0.51, footRailZ);
    if (i < 6 && i % 2 === 0) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.012, 6, 12), materials.iron);
      ring.position.set(bx + 0.085, footY + 0.92, footRailZ);
      stairGroup.add(ring);
    }
  }

  // Low stone herb planter box at foot-right of stairs + orange/red potted flowers
  addBox(stairGroup, 0.68, 0.34, 0.72, garageStoneMat, -32.02, footY + 0.14, 68.38, true, true);
  addFoliageCluster(stairGroup, -32.02, footY + 0.42, 68.38, 0.68, 0.36, 3, materials.c14GardenIvyCard, [], 3.1);
  addTerracottaPot(stairGroup, -32.06, footY + 0.32, 68.84, 0.72, materials.c23TerracottaFinial, materials.c14GardenIvyCard, flowerOrangeMat);
  addTerracottaPot(stairGroup, -31.78, footY + 0.04, 69.52, 0.56, materials.c23TerracottaFinial, materials.c14GardenIvyCard, flowerRedMat);

  // Rustic wooden garden bench & green potted plants tucked beside the cream stair spandrel
  const benchG = new THREE.Group();
  benchG.position.set(-34.00, getElevation(-34.00, 70.35), 70.35);
  addBox(benchG, 1.18, 0.06, 0.42, materials.c23HoneyWood, 0, 0.44, 0, true);
  addBox(benchG, 1.18, 0.36, 0.05, materials.c23HoneyWood, 0, 0.72, -0.18, true);
  addBox(benchG, 0.06, 0.46, 0.38, materials.darkTimber, -0.50, 0.23, 0, true);
  addBox(benchG, 0.06, 0.46, 0.38, materials.darkTimber, 0.50, 0.23, 0, true);
  stairGroup.add(benchG);
  addTerracottaPot(stairGroup, -34.82, getElevation(-34.82, 70.32), 70.32, 0.80, materials.c23TerracottaFinial, materials.c14GardenIvyCard);
  addTerracottaPot(stairGroup, -33.25, getElevation(-33.25, 70.25), 70.25, 0.68, materials.c23TerracottaFinial, materials.c14GardenIvyCard);

  group.add(stairGroup);

  // Register height-aware walkable surface covering steps + top landing
  walkSurfaces.push(
    makeWalkQuad(
      [
        [-36.55, 68.48],
        [-31.40, 68.48],
        [-31.40, 70.00],
        [-36.55, 70.00],
      ],
      (wx) => {
        if (wx <= xTopStep) return topY;
        const t = Math.max(0, Math.min(1, (wx - xTopStep) / stairRun));
        return topY - t * (topY - footY);
      }
    )
  );

  // =========================================================================
  // 4. Black wrought-iron courtyard gate (cancela) — non-blocking
  // =========================================================================
  const gateGroup = new THREE.Group();
  const gateX = -33.15;
  const gateBaseY = getElevation(gateX, 72.30);
  // Wide left leaf (z = 71.15..74.65) with top rings
  addIronRailingZ(gateGroup, gateX, 71.15, 74.65, gateBaseY, 1.22, materials.iron, 0.15, true);
  // Gate posts
  addBox(gateGroup, 0.06, 1.32, 0.06, materials.iron, gateX, gateBaseY + 0.66, 74.65, true);
  addBox(gateGroup, 0.06, 1.32, 0.06, materials.iron, gateX, gateBaseY + 0.66, 71.15, true);
  addBox(gateGroup, 0.06, 1.32, 0.06, materials.iron, gateX, gateBaseY + 0.66, 70.00, true);
  // Narrower right pedestrian leaf (z = 70.00..71.15) with ornate double S-scrollwork
  addIronRailingZ(gateGroup, gateX, 70.00, 71.15, gateBaseY, 1.22, materials.iron, 0.16, false);
  for (const sy of [0.36, 0.68, 1.00, 1.32]) {
    for (const sz of [70.36, 70.78]) {
      const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.013, 6, 12), materials.iron);
      scroll.rotation.y = Math.PI / 2;
      scroll.position.set(gateX, gateBaseY + sy, sz);
      gateGroup.add(scroll);
    }
  }
  group.add(gateGroup);

  // =========================================================================
  // 5. Left foreground garden terrace, wire fence, pergola & flowers — part1
  // =========================================================================
  const p1Id = `${b.id}_part1`;
  const gardenGroup = new THREE.Group();

  // Collision polygons keeping courtyard open
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [-42.75, 80.92],
      [-42.75, 74.67],
      [-34.80, 74.67],
      [-34.80, 80.92],
    ],
    holes: [],
  });
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      [-34.80, 75.15],
      [-34.80, 74.50],
      [-30.50, 74.50],
      [-30.50, 75.15],
    ],
    holes: [],
  }, { jumpable: true });

  // Low rustic stone retaining wall along z = 74.67 (x = -42.80..-30.50)
  const wallSegs = 6;
  let gardenWallRefMesh = null;
  for (let i = 0; i < wallSegs; i++) {
    const x0 = -42.80 + (i / wallSegs) * 12.30;
    const x1 = -42.80 + ((i + 1) / wallSegs) * 12.30;
    const mx = (x0 + x1) * 0.5;
    const gY = getElevation(mx, 74.67);
    const segLen = x1 - x0;
    const wm = addBox(gardenGroup, segLen + 0.04, 1.45, 0.46, garageStoneMat, mx, gY + 0.85 - 0.725, 74.67, true, true);
    addBox(gardenGroup, segLen + 0.04, 0.09, 0.54, materials.c23StairStone, mx, gY + 0.88, 74.67, true, true);
    wm.userData = { buildingId: b.id, wallKey: `${p1Id}_e0`, isMainFacade: false };
    clickableMeshes.push(wm);
    if (i === 0) gardenWallRefMesh = wm;
  }

  // Register part1 retaining wall in wallsMap (North-facing normal toward courtyard)
  const p1PhotoGeo = buildWallQuad([-42.80, 74.44], [-30.50, 74.44], 19.3, 20.6, 3.2, true);
  const p1PhotoOverlay = new THREE.Mesh(p1PhotoGeo, new THREE.MeshStandardMaterial({ visible: false }));
  p1PhotoOverlay.visible = false;
  p1PhotoOverlay.userData = { buildingId: b.id, wallKey: `${p1Id}_e0`, isPhotoOverlay: true };
  gardenGroup.add(p1PhotoOverlay);
  const p1DecGroup = new THREE.Group();
  gardenGroup.add(p1DecGroup);
  wallsMap.set(`${p1Id}_e0`, {
    wallKey: `${p1Id}_e0`,
    label: 'Murete de jardín y pérgola (Norte) · 12,3 m',
    mesh: gardenWallRefMesh,
    overlayMesh: p1PhotoOverlay,
    decGroup: p1DecGroup,
    width: 12.3,
    height: 1.3,
    midX: -36.65,
    midZ: 74.67,
    midGroundY: getElevation(-36.65, 74.67),
    nx: 0,
    nz: -1,
    hasPhoto: false,
    photoDataUrl: null,
  });

  // Back stone courtyard closure wall against C-25 & short return segment
  const c25G = getElevation(-38.5, 80.85);
  addBox(gardenGroup, 8.10, 2.85, 0.44, goldStoneMat, -38.80, c25G + 1.0, 80.82, true, true);
  const shortG = getElevation(-40.6, 74.67);
  addBox(gardenGroup, 4.30, 2.35, 0.42, goldStoneMat, -40.65, shortG + 0.90, 74.75, true, true);

  // Dark-green wire mesh garden fence above retaining wall (x = -38.50..-30.50)
  const fenceH = 1.15;
  const fenceSegs = 4;
  for (let i = 0; i < fenceSegs; i++) {
    const x0 = -38.50 + i * 2.0;
    const x1 = x0 + 2.0;
    const mx = (x0 + x1) * 0.5;
    const gy = getElevation(mx, 74.67) + 0.92;
    const meshGeo = new THREE.PlaneGeometry(2.0, fenceH);
    const uvAttr = meshGeo.attributes.uv;
    for (let u = 0; u < uvAttr.count; u++) {
      uvAttr.setXY(u, uvAttr.getX(u) * 3.0, uvAttr.getY(u) * 1.8);
    }
    const fm = new THREE.Mesh(meshGeo, materials.c23GreenMesh);
    fm.position.set(mx, gy + fenceH * 0.5, 74.67);
    gardenGroup.add(fm);
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, fenceH + 0.08, 6),
      new THREE.MeshStandardMaterial({ color: 0x1e5c3e, roughness: 0.5, metalness: 0.4 })
    );
    post.position.set(x0, gy + fenceH * 0.5, 74.67);
    gardenGroup.add(post);
  }
  const endPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, fenceH + 0.1, 6),
    new THREE.MeshStandardMaterial({ color: 0x1e5c3e, roughness: 0.5, metalness: 0.4 })
  );
  endPost.position.set(-30.50, getElevation(-30.50, 74.67) + 0.92 + fenceH * 0.5, 74.67);
  gardenGroup.add(endPost);

  // Rustic wooden pergola inside garden area (x = -42.2..-35.8, z = 75.0..79.4, top y = 22.35)
  const pergTopY = 22.35;
  for (const px of [-42.0, -36.0]) {
    for (const pz of [75.1, 79.3]) {
      const gy = getElevation(px, pz);
      addBox(gardenGroup, 0.14, pergTopY - gy, 0.14, materials.c23WoodTrim, px, (pergTopY + gy) * 0.5, pz, true, true);
    }
    addBox(gardenGroup, 0.14, 0.16, 4.65, materials.c23WoodTrim, px, pergTopY, 77.20, true);
  }
  for (let i = 0; i < 6; i++) {
    const rz = 75.0 + i * 0.88;
    addBox(gardenGroup, 6.50, 0.11, 0.09, materials.c23WoodTrim, -39.00, pergTopY + 0.12, rz, true);
  }

  // Terracotta pots resting on the low garden retaining wall
  for (const [tx, col] of [[-35.2, flowerPinkMat], [-33.6, flowerMagentaMat], [-31.8, flowerRedMat]]) {
    const ty = getElevation(tx, 74.67) + 0.92;
    addTerracottaPot(gardenGroup, tx, ty, 74.67, 0.65, materials.c23TerracottaFinial, materials.c14GardenIvyCard, col);
  }

  // Lush volumetric climbing shrubs, leafy vines & pink/magenta/red flower clusters
  addFoliageCluster(gardenGroup, -39.5, 21.65, 76.2, 3.1, 2.3, 6, materials.c14TreeLeafCard, [flowerMagentaMat, flowerPinkMat], 0.4);
  addFoliageCluster(gardenGroup, -36.8, 21.10, 75.5, 2.6, 2.0, 5, materials.c14GardenIvyCard, [flowerPinkMat, flowerRedMat], 1.5);
  addFoliageCluster(gardenGroup, -34.2, 20.65, 75.2, 2.2, 1.8, 5, materials.c14GardenIvyCard, [flowerMagentaMat, flowerPinkMat], 2.7);
  addFoliageCluster(gardenGroup, -32.2, 20.45, 75.3, 2.0, 1.45, 4, materials.c14GardenIvyCard, [flowerMagentaMat, flowerPinkMat, flowerRedMat], 3.9);
  addFoliageCluster(gardenGroup, -38.8, 22.35, 78.0, 3.4, 1.6, 5, materials.c14TreeLeafCard, [], 4.8);

  group.add(gardenGroup);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 27.8,
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: -20.5,
      z: 69.2,
      lookX: -36.5,
      lookZ: 68.8,
      pitch: 0.08,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (Borda Diego: garaje de piedra gris-ocre con cartel colgante, escalera exterior transitable de revoco crema, porche cubierto, ala de piedra dorada con chimenea y jardín con pérgola)',
  };
}
