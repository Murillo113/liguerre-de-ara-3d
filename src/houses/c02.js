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

/**
 * Deterministic pseudo-random helper for repeatable foliage/ivy placement.
 */
function seededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Adds a simple stone-framed dark-wood window to rear stone walls.
 */
function decorateC02RearWindowRow(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 4.5) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);
  const cols = len > 12 ? 4 : Math.max(1, Math.floor((len - 1.5) / 4.2));

  for (let f = 1; f < Math.min(floors, 2); f++) {
    const wy = eGroundY + f * 3.05 + 0.55;
    if (wy + 0.9 > wallTopY) continue;
    for (let c = 0; c < cols; c++) {
      const t = (c + 1) / (cols + 1);
      const h = new THREE.Group();
      h.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      h.rotation.y = yaw;
      addBox(h, 1.0, 1.38, 0.08, materials.lintelStone, 0, 0, 0.03);
      addBox(h, 0.76, 1.12, 0.05, materials.c02DarkWood, 0, 0, 0.055);
      addBox(h, 0.6, 0.94, 0.04, materials.darkGlass, 0, 0, 0.072);
      decGroup.add(h);
    }
  }
}

/**
 * Builds an extruded segmental arch beam spanning between x0 and x1 at bottom y0..top y1.
 */
function addSegmentalArchBeam(parent, spanW, riseH, sideH, thickness, mat, x, y, z) {
  const half = spanW * 0.5;
  const sh = new THREE.Shape();
  sh.moveTo(-half, 0);
  sh.quadraticCurveTo(0, riseH * 2.0, half, 0);
  sh.lineTo(half, sideH);
  sh.lineTo(-half, sideH);
  sh.closePath();

  const geo = new THREE.ExtrudeGeometry(sh, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 16,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z - thickness * 0.5);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

/**
 * Adds a slate-blue dormer (buhardilla) with pitched beige-terracotta clay tile roof
 * embedded solidly into the South slope of C-02's main roof.
 */
function addC02Dormer(group, mainOBB, uOffset, eaveY, ridgeH, roofMat, slateMat, materials, fYaw) {
  const vFront = -mainOBB.lenV * 0.5 + 1.05;
  const vBack = -0.5;
  const bodyDepth = vBack - vFront;
  const vMid = (vFront + vBack) * 0.5;
  const bodyW = 1.48;
  const bodyBotY = eaveY + 0.05;
  const dEaveY = eaveY + 1.72;
  const dPeakY = eaveY + Math.min(ridgeH - 0.52, 2.48);
  const bodyH = dEaveY - bodyBotY;

  const dg = new THREE.Group();
  dg.position.set(
    mainOBB.cx + uOffset * mainOBB.ux + vMid * mainOBB.vx,
    0,
    mainOBB.cz + uOffset * mainOBB.uz + vMid * mainOBB.vz
  );
  dg.rotation.y = fYaw;
  const fz = bodyDepth * 0.5;

  // Slate-blue plaster dormer body buried into roof slope
  addBox(dg, bodyW, bodyH, bodyDepth, slateMat, 0, bodyBotY + bodyH * 0.5, 0, true, true);

  // Square dark recessed window + rolled shutter box
  const winW = 0.96;
  const winH = 0.92;
  const winY = eaveY + 1.12;
  addBox(dg, winW + 0.14, winH + 0.14, 0.08, materials.c02DarkWood, 0, winY, fz + 0.03);
  addBox(dg, winW, winH, 0.06, materials.darkGlass, 0, winY, fz + 0.06);
  addBox(dg, winW, 0.18, 0.07, materials.c02DarkWood, 0, winY + winH * 0.5 - 0.09, fz + 0.072);

  // Triangular slate-blue gable pediment
  const gShape = new THREE.Shape();
  gShape.moveTo(-bodyW * 0.5 - 0.02, dEaveY - 0.03);
  gShape.lineTo(bodyW * 0.5 + 0.02, dEaveY - 0.03);
  gShape.lineTo(0, dPeakY);
  gShape.closePath();
  const gMat = slateMat.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(new THREE.ShapeGeometry(gShape), gMat);
  gMesh.position.z = fz + 0.04;
  gMesh.castShadow = true;
  dg.add(gMesh);

  // Mini pitched clay-tile roof with crisp overhang
  const rHalfW = bodyW * 0.5 + 0.28;
  const zF = fz + 0.34;
  const zB = -bodyDepth * 0.5 - 0.12;
  const rEaveY = dEaveY - 0.08;
  const rGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    -rHalfW, rEaveY, zB, -rHalfW, rEaveY, zF, 0, dPeakY + 0.06, zF,
    -rHalfW, rEaveY, zB, 0, dPeakY + 0.06, zF, 0, dPeakY + 0.06, zB,
    rHalfW, rEaveY, zF, rHalfW, rEaveY, zB, 0, dPeakY + 0.06, zB,
    rHalfW, rEaveY, zF, 0, dPeakY + 0.06, zB, 0, dPeakY + 0.06, zF,
  ]);
  const rUv = new Float32Array([
    0, 0, 1.0, 0, 1.0, 0.55,
    0, 0, 1.0, 0.55, 0, 0.55,
    0, 0, 1.0, 0, 1.0, 0.55,
    0, 0, 1.0, 0.55, 0, 0.55,
  ]);
  rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  rGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
  rGeo.computeVertexNormals();
  const mRoofMat = roofMat.clone();
  mRoofMat.side = THREE.DoubleSide;
  const rMesh = new THREE.Mesh(rGeo, mRoofMat);
  rMesh.castShadow = true;
  rMesh.receiveShadow = true;
  dg.add(rMesh);

  // Dark ridge beam & slanted trim
  const ridge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, zF - zB + 0.08, 6),
    materials.iron
  );
  ridge.rotation.x = Math.PI / 2;
  ridge.position.set(0, dPeakY + 0.09, (zF + zB) * 0.5);
  dg.add(ridge);

  group.add(dg);
}

/**
 * Builds a unified clay-tile gable roof with distinct East (golden-ochre) and West (stone)
 * gable end triangles.
 */
function addC02MainRoof(group, obb, eaveY, ridgeH, roofMat, eastGableMat, westGableMat, materials) {
  const eave = 0.55;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.14);
  const a1 = pt(+halfL, -halfW, eaveY - 0.14);
  const b0 = pt(-halfL, +halfW, eaveY - 0.14);
  const b1 = pt(+halfL, +halfW, eaveY - 0.14);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.14);
  const roofU = (halfL * 2) / 3.0;
  const roofV = slopeLen / 2.4;

  const roofGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    ...a0, ...a1, ...r1,
    ...a0, ...r1, ...r0,
    ...b1, ...b0, ...r0,
    ...b1, ...r0, ...r1,
  ]);
  const rUv = new Float32Array([
    0, 0, roofU, 0, roofU, roofV,
    0, 0, roofU, roofV, 0, roofV,
    0, 0, roofU, 0, roofU, roofV,
    0, 0, roofU, roofV, 0, roofV,
  ]);
  roofGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  roofGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
  roofGeo.computeVertexNormals();
  const mat = roofMat.clone();
  mat.side = THREE.DoubleSide;
  const roofMesh = new THREE.Mesh(roofGeo, mat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Ridge beam cap
  const ridgeGeo = new THREE.CylinderGeometry(0.11, 0.11, halfL * 2 + 0.12, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, materials.c02DarkWood);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.05, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // West (-u) gable triangle in Sobrarbe stone
  const gL = obb.lenU * 0.5 - 0.02;
  const gW = obb.lenV * 0.5;
  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        ...pt(-gL, +gW, eaveY),
        ...pt(-gL, -gW, eaveY),
        ...pt(-gL, 0, eaveY + ridgeH),
      ]),
      3
    )
  );
  wGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5]), 2));
  wGeo.computeVertexNormals();
  const wMat = westGableMat.clone();
  wMat.side = THREE.DoubleSide;
  const wMesh = new THREE.Mesh(wGeo, wMat);
  wMesh.castShadow = true;
  wMesh.receiveShadow = true;
  group.add(wMesh);

  // East (+u) gable triangle in warm golden-ochre stucco
  const eGeo = new THREE.BufferGeometry();
  eGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        ...pt(+gL, -gW, eaveY),
        ...pt(+gL, +gW, eaveY),
        ...pt(+gL, 0, eaveY + ridgeH),
      ]),
      3
    )
  );
  eGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5]), 2));
  eGeo.computeVertexNormals();
  const eMat = eastGableMat.clone();
  eMat.side = THREE.DoubleSide;
  const eMesh = new THREE.Mesh(eGeo, eMat);
  eMesh.castShadow = true;
  eMesh.receiveShadow = true;
  group.add(eMesh);

  // Front rain gutter
  const gPos = pt(0, -(halfW - 0.04), eaveY - 0.16);
  const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, halfL * 2, 8), materials.iron);
  gutter.rotation.z = Math.PI / 2;
  gutter.rotation.y = Math.atan2(-obb.uz, obb.ux);
  gutter.position.set(...gPos);
  group.add(gutter);
}

/**
 * Adds a vintage black wall lantern with warm glowing glass + point light.
 */
function addC02WallLantern(parent, armLen, materials) {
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
 * Adds a freestanding black pole streetlamp in front of the garden wall (part3).
 */
function addC02PoleLamp(parent, x, y, z, materials) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.65, 8), materials.iron);
  base.position.y = 0.32;
  base.castShadow = true;
  g.add(base);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.05, 8), materials.iron);
  pole.position.y = 2.15;
  pole.castShadow = true;
  g.add(pole);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.14, 0.34, 4), glassMat);
  head.rotation.y = Math.PI / 4;
  head.position.y = 3.82;
  g.add(head);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.18, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.y = 4.08;
  g.add(cap);

  const light = new THREE.PointLight(0xffb860, 0.0, 20, 1.7);
  light.position.set(0, 3.72, 0);
  g.add(light);

  parent.add(g);
  return { glassMat, light };
}

/**
 * Adds a simple wrought-iron patio chair.
 */
function addPatioChair(parent, x, y, z, rotY, mat) {
  const c = new THREE.Group();
  c.position.set(x, y, z);
  c.rotation.y = rotY;
  addBox(c, 0.42, 0.035, 0.4, mat, 0, 0.44, 0);
  addBox(c, 0.42, 0.38, 0.035, mat, 0, 0.65, -0.18);
  for (const lx of [-0.18, 0.18]) {
    for (const lz of [-0.17, 0.17]) {
      addBox(c, 0.03, 0.44, 0.03, mat, lx, 0.22, lz);
    }
  }
  parent.add(c);
}

/**
 * Parcela C-02 (C/ Única, nº 7): casona pirenaica con doble galería porticada de 5 arcos
 * (columnas de piedra abajo, madera y enfoscado gris pizarra arriba con 5 cartelas),
 * 5 buhardillas, fachada lateral Este ocre-dorada con parra/enredadera y farol SE,
 * murete de jardín delantero con hiedra, flores y farola de pie, y borda izquierda de piedra
 * con portón de madera y GRAN MANTO DE HIEDRA verde (SIN montón de madera ni coches).
 */
export function buildHouseC02(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));
  const part5 = b.parts.find((p) => p.id.endsWith('_part5'));
  const part6 = b.parts.find((p) => p.id.endsWith('_part6')) || b.parts[0];
  const part7 = b.parts.find((p) => p.id.endsWith('_part7'));

  // Shared materials
  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c02Stone.map,
    bumpMap: materials.c02Stone.bumpMap,
    bumpScale: 0.12,
    roughness: 0.92,
    metalness: 0.02,
  });
  const slateMat = new THREE.MeshStandardMaterial({
    map: materials.c02SlatePlaster.map,
    bumpMap: materials.c02SlatePlaster.bumpMap,
    bumpScale: 0.06,
    roughness: 0.88,
    metalness: 0.02,
  });
  const eastOchreMat = new THREE.MeshStandardMaterial({
    map: materials.c02EastOchre.map,
    bumpMap: materials.c02EastOchre.bumpMap,
    bumpScale: 0.05,
    roughness: 0.88,
    metalness: 0.01,
  });
  const mainRoofMat = createRoofMaterial(materials.c02TileRoof, 1.0, 1.0);
  const slateRoofMat = createRoofMaterial(materials.roofs[0], 1.0, 1.0);

  // Locate main house inner South wall (part6 e0, ~18.11 m, nz > 0.7)
  let frontIdx = -1;
  let frontLen = -1;
  for (let i = 0; i < part6.exterior.length; i++) {
    const p1 = part6.exterior[i];
    const p2 = part6.exterior[(i + 1) % part6.exterior.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz);
    const nz = -dx / (len || 1);
    if (nz > 0.7 && len > frontLen) {
      frontLen = len;
      frontIdx = i;
    }
  }
  const fp1 = part6.exterior[frontIdx]; // SE/East end (viewer's RIGHT, s=1)
  const fp2 = part6.exterior[(frontIdx + 1) % part6.exterior.length]; // SW/West end (viewer's LEFT, s=0)
  const fnx = (fp2[1] - fp1[1]) / frontLen;
  const fnz = -(fp2[0] - fp1[0]) / frontLen;

  const porchFloorY = 10.58;
  const galleryDeckY = 13.78;
  const unifiedEaveY = 17.28;
  const mainMinG = Math.min(
    ...[part5, part6].filter(Boolean).flatMap((p) => p.exterior.map(([x, z]) => getElevation(x, z)))
  );
  const mainBaseY = mainMinG - 3.6;
  buildingMaxY = Math.max(buildingMaxY, unifiedEaveY);

  // Register collision polygons for main house + gallery (part5, part6, part7)
  for (const p of [part5, part6, part7].filter(Boolean)) {
    registerCollisionPoly(collisionPolys, b.id, p);
  }

  // --- MAIN HOUSE WALLS (part6 & part5 — part7 stays open for real 3D double gallery!) ---
  for (const part of [part6, part5].filter(Boolean)) {
    const ext = part.exterior;
    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFrontInner = part === part6 && i === frontIdx;
      const isEastOchre =
        (part === part6 && (i === 3 || i === 4)) ||
        (part === part5 && i === 3);
      const isNorthPlaster = part === part5 && i === 2;
      const isSeam = (part === part6 && i === 2) || (part === part5 && i === 0);

      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      let mesh;
      if (isFrontInner) {
        // Lower stone wall inside arcade + upper luminous cream wall behind upper gallery
        const lowGeo = buildWallQuad(p1, p2, mainBaseY, galleryDeckY, 3.4, false);
        mesh = new THREE.Mesh(lowGeo, stoneMat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { buildingId: b.id, wallKey, isMainFacade: true };
        group.add(mesh);
        clickableMeshes.push(mesh);

        const upGeo = buildWallQuad(p1, p2, galleryDeckY, unifiedEaveY, 3.4, false);
        const upMesh = new THREE.Mesh(upGeo, materials.c02GalleryCream);
        upMesh.castShadow = true;
        upMesh.receiveShadow = true;
        upMesh.userData = { buildingId: b.id, wallKey, isMainFacade: true };
        group.add(upMesh);
        clickableMeshes.push(upMesh);
      } else {
        const wMat = isEastOchre ? eastOchreMat : isNorthPlaster ? materials.c02GalleryCream : stoneMat;
        const wGeo = buildWallQuad(p1, p2, mainBaseY, unifiedEaveY, 3.5, false);
        mesh = new THREE.Mesh(wGeo, wMat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
        group.add(mesh);
        clickableMeshes.push(mesh);
      }

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, unifiedEaveY, 3.5, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontInner };
      if (!isFrontInner && !isEastOchre && !isNorthPlaster && !isSeam && edgeLen >= 4.5) {
        const eG = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        decorateC02RearWindowRow(decGroup, p1, p2, eG, unifiedEaveY, 2, materials);
      }
      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isFrontInner
          ? `Fachada principal (Sur) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: unifiedEaveY - (midGroundY - 0.15),
        midX,
        midZ,
        midGroundY,
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      };
      wallsMap.set(wallKey, wallInfo);
      if (isFrontInner) mainFacadeInfo = wallInfo;
    }
  }

  // --- DOUBLE 5-ARCH GALLERY & ARCADE (part6 e0, depthOut 0..1.34m) ---
  const frontDec = mainFacadeInfo.decGroup;
  const { fYaw, placeOnFacade } = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);
  const colS = [0.205, 0.4, 0.6, 0.795];
  const bayS = [0.115, 0.302, 0.5, 0.698, 0.885];
  const arcadeZ = 1.18;

  // Ground-floor porch slab & upper gallery deck + ceiling
  const pFloorH = placeOnFacade(0.5, porchFloorY - 0.75, 0.68);
  addBox(pFloorH, frontLen + 0.12, 1.5, 1.48, materials.lintelStone, 0, 0, 0, false, true);
  frontDec.add(pFloorH);

  const deckH = placeOnFacade(0.5, galleryDeckY, 0.68);
  addBox(deckH, frontLen + 0.16, 0.24, 1.48, stoneMat, 0, 0, 0, true, true);
  frontDec.add(deckH);

  const ceilH = placeOnFacade(0.5, unifiedEaveY - 0.12, 0.68);
  addBox(ceilH, frontLen + 0.16, 0.14, 1.46, materials.c02GalleryCream, 0, 0, 0);
  frontDec.add(ceilH);

  // Left (West) and Right (East) corner stone piers framing the double gallery
  const leftPierH = placeOnFacade(0.025, (porchFloorY + galleryDeckY) * 0.5, arcadeZ * 0.5 + 0.08);
  addBox(leftPierH, 0.92, galleryDeckY - porchFloorY + 0.1, arcadeZ + 0.18, stoneMat, 0, 0, 0, true, true);
  frontDec.add(leftPierH);

  const leftUpPierH = placeOnFacade(0.025, (galleryDeckY + unifiedEaveY) * 0.5, arcadeZ * 0.5 + 0.08);
  addBox(leftUpPierH, 0.88, unifiedEaveY - galleryDeckY, 0.42, slateMat, 0, 0, arcadeZ * 0.5 - 0.08, true, true);
  frontDec.add(leftUpPierH);

  // Wide right (East) stone corner pier climbing full height up to upper slate arch frieze
  const rightPierH = placeOnFacade(0.972, (porchFloorY + unifiedEaveY - 1.35) * 0.5, arcadeZ * 0.5 + 0.1);
  addBox(
    rightPierH,
    1.08,
    unifiedEaveY - 1.35 - porchFloorY,
    arcadeZ + 0.2,
    stoneMat,
    0,
    0,
    0,
    true,
    true
  );
  // Subtle ribbed slate upper cap above stone corner pier + vertical grey downspout
  addBox(rightPierH, 1.08, 1.35, 0.34, slateMat, 0, (unifiedEaveY - porchFloorY - 1.35) * 0.5, arcadeZ * 0.5 - 0.04, true);
  const downspout = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, unifiedEaveY - porchFloorY, 8),
    materials.iron
  );
  downspout.position.set(0.42, 0.68, arcadeZ * 0.5 + 0.14);
  rightPierH.add(downspout);
  frontDec.add(rightPierH);

  // 4 cylindrical lower stone columns + 4 slender upper dark-wood posts
  for (let idx = 0; idx < colS.length; idx++) {
    const cs = colS[idx];
    const lColH = placeOnFacade(cs, porchFloorY, arcadeZ);
    addBox(lColH, 0.52, 0.18, 0.52, materials.lintelStone, 0, 0.09, 0, true);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 2.02, 12), stoneMat);
    shaft.position.y = 1.19;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    lColH.add(shaft);
    addBox(lColH, 0.5, 0.16, 0.5, materials.lintelStone, 0, 2.28, 0, true);
    // Tiny light stone shield plaque above central two columns
    if (idx === 1 || idx === 2) {
      addBox(lColH, 0.26, 0.28, 0.06, materials.c02GalleryCream, 0, 2.95, 0.19);
    }
    frontDec.add(lColH);

    // Upper slender dark timber post + capital corbel
    const uPostH = placeOnFacade(cs, galleryDeckY + 0.12, arcadeZ);
    const woodPost = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.98, 10), materials.c02DarkWood);
    woodPost.position.y = 0.99;
    woodPost.castShadow = true;
    uPostH.add(woodPost);
    addBox(uPostH, 0.34, 0.14, 0.22, materials.c02DarkWood, 0, 1.98, 0, true);
    frontDec.add(uPostH);
  }

  // Lower 5 stone segmental arches & upper 5 slate-blue plaster arches + terracotta spandrel plaques
  const pierBounds = [0.045, ...colS, 0.955];
  for (let bIdx = 0; bIdx < 5; bIdx++) {
    const sA = pierBounds[bIdx];
    const sB = pierBounds[bIdx + 1];
    const sMid = (sA + sB) * 0.5;
    const spanW = (sB - sA) * frontLen + 0.08;

    // Lower stone arch beam (springing from column capitals up to deck)
    const lArchH = placeOnFacade(sMid, porchFloorY + 2.34, arcadeZ);
    addSegmentalArchBeam(lArchH, spanW, 0.22, 0.86, 0.34, stoneMat, 0, 0, 0);
    frontDec.add(lArchH);

    // Upper slate-blue plaster arch frieze + centered terracotta plaque
    const uArchH = placeOnFacade(sMid, galleryDeckY + 2.02, arcadeZ);
    addSegmentalArchBeam(uArchH, spanW + 0.02, 0.28, 1.48, 0.28, slateMat, 0, 0, 0);
    // Terracotta-mahogany rectangular spandrel plaque
    addBox(uArchH, 1.12, 0.24, 0.05, materials.c02SpandrelPlaque, 0, 1.06, 0.155);
    frontDec.add(uArchH);

    // Continuous ornate wrought-iron upper gallery railing + red geranium planter boxes
    const railHld = placeOnFacade(sMid, galleryDeckY + 0.12, arcadeZ + 0.02);
    const rw = spanW - 0.16;
    const rH = 0.96;
    addBox(railHld, rw, 0.038, 0.038, materials.iron, 0, rH, 0);
    addBox(railHld, rw, 0.03, 0.03, materials.iron, 0, 0.1, 0);
    const nBars = Math.max(9, Math.round(rw * 4.5));
    for (let k = 0; k < nBars; k++) {
      const bx = ((k / (nBars - 1)) - 0.5) * (rw - 0.08);
      addBox(railHld, 0.02, rH, 0.02, materials.iron, bx, rH * 0.5, 0);
      if (k % 2 === 1 && k < nBars - 1) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.011, 6, 10), materials.iron);
        ring.position.set(bx, 0.24, 0);
        railHld.add(ring);
      }
    }
    // Red geranium flower boxes on bays 0..3
    if (bIdx < 4) {
      for (const fx of [-rw * 0.24, rw * 0.24]) {
        addBox(railHld, 0.58, 0.16, 0.18, materials.c15PotClay, fx, rH - 0.06, 0.08);
        for (let fl = -2; fl <= 2; fl++) {
          const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), materials.c02IvyClusterMat);
          leaf.position.set(fx + fl * 0.1, rH + 0.06, 0.09);
          railHld.add(leaf);
          if (Math.abs(fl) <= 1) {
            const bloom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.048, 0), materials.c02GeraniumRedMat);
            bloom.position.set(fx + fl * 0.13, rH + 0.12, 0.12);
            railHld.add(bloom);
          }
        }
      }
    }
    // Light patio chairs inside upper gallery bays 3 & 4
    if (bIdx >= 3) {
      addPatioChair(railHld, 0.25, 0, -0.45, -0.35, materials.c02GalleryCream);
    }
    frontDec.add(railHld);
  }

  // Interior walls under arcade & upper gallery: doors, windows, chairs
  for (let bIdx = 0; bIdx < bayS.length; bIdx++) {
    const s = bayS[bIdx];
    // Upper gallery tall dark-wood French balcony double door against cream wall
    const uDoorH = placeOnFacade(s, galleryDeckY + 1.28, 0.02);
    addBox(uDoorH, 1.38, 2.28, 0.06, materials.c02DarkWood, 0, 0, 0.03);
    addBox(uDoorH, 0.56, 1.68, 0.04, materials.darkGlass, -0.32, 0.14, 0.055);
    addBox(uDoorH, 0.56, 1.68, 0.04, materials.darkGlass, 0.32, 0.14, 0.055);
    addBox(uDoorH, 1.32, 0.04, 0.05, materials.c02DarkWood, 0, 0.2, 0.072);
    addBox(uDoorH, 0.05, 2.2, 0.055, materials.c02DarkWood, 0, 0, 0.072);
    frontDec.add(uDoorH);

    // Lower arcade inner openings against stone wall
    const lH = placeOnFacade(s, porchFloorY, 0.02);
    if (bIdx === 2) {
      // Center arched main entrance doorway with pale curtain + dark double door
      const archSh = new THREE.Shape();
      archSh.moveTo(-0.68, 0);
      archSh.lineTo(-0.68, 1.65);
      archSh.absarc(0, 1.65, 0.68, Math.PI, 0, true);
      archSh.lineTo(0.68, 0);
      archSh.closePath();
      const dMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(archSh, { depth: 0.08, bevelEnabled: false, curveSegments: 14 }),
        materials.c02DarkWood
      );
      dMesh.position.z = 0.01;
      lH.add(dMesh);
      addBox(lH, 1.0, 0.45, 0.03, materials.c02GalleryCream, 0, 1.85, 0.095);
    } else if (bIdx === 0) {
      addBox(lH, 1.08, 1.98, 0.06, materials.belfryDark, 0, 1.02, 0.03);
    } else {
      // Stone-trimmed window with wrought-iron grille
      addBox(lH, 1.02, 1.56, 0.08, materials.c02DarkWood, 0, 1.48, 0.035);
      addBox(lH, 0.84, 1.38, 0.04, materials.darkGlass, 0, 1.48, 0.065);
      for (let gi = -2; gi <= 2; gi++) {
        addBox(lH, 0.02, 1.42, 0.02, materials.iron, gi * 0.17, 1.48, 0.1);
      }
      addPatioChair(lH, 0.72, 0, 0.46, 0.25, materials.iron);
    }
    frontDec.add(lH);
  }

  // SE Corner cobbled semicircular planter bed + climbing grapevine + wall lantern
  const seVineH = placeOnFacade(0.96, porchFloorY, arcadeZ + 0.26);
  const bed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.65, 0.36, 12, 1, false, -Math.PI * 0.5, Math.PI),
    stoneMat
  );
  bed.position.y = 0.16;
  bed.castShadow = true;
  seVineH.add(bed);
  // Twisted vine trunk & branches climbing up around the SE wall lantern
  const vineRng = seededRng(20207);
  const addLeafyTuft = (parent, x, y, z, size, mat, rotZ = 0) => {
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(size, size * 0.92), mat);
    p1.position.set(x, y, z);
    p1.rotation.set((vineRng() - 0.5) * 0.35, (vineRng() - 0.5) * 0.55, rotZ);
    p1.castShadow = true;
    parent.add(p1);
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(size * 0.85, size * 0.85), mat);
    p2.position.set(x, y, z + 0.05);
    p2.rotation.set(0.32 + (vineRng() - 0.5) * 0.35, 0.72 + (vineRng() - 0.5) * 0.5, rotZ + 0.6);
    parent.add(p2);
  };
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 3.35, 7), materials.c02VineWoodMat);
  trunk.position.set(0.12, 1.78, 0.04);
  trunk.rotation.z = 0.12;
  seVineH.add(trunk);
  const branchLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.055, 4.8, 6), materials.c02VineWoodMat);
  branchLeft.position.set(-2.05, 3.62, 0.06);
  branchLeft.rotation.z = Math.PI * 0.5 - 0.06;
  seVineH.add(branchLeft);
  for (let vi = 0; vi < 28; vi++) {
    const lx = -0.55 - vi * 0.21 + (vineRng() - 0.5) * 0.28;
    const ly = 3.55 + Math.sin(vi * 0.7) * 0.36 + (vi < 5 ? -vi * 0.18 : 0);
    const lz = 0.08 + (vineRng() - 0.5) * 0.14;
    addLeafyTuft(seVineH, lx, ly, lz, 0.78 + vineRng() * 0.42, materials.c02IvyMat, vineRng() * Math.PI);
  }
  // Vertical leafy vine climbing up the stone pier around/below the lantern
  for (let ci = 0; ci < 18; ci++) {
    const vy = 0.55 + ci * 0.2;
    const vx = 0.2 + (vineRng() - 0.5) * 0.4;
    addLeafyTuft(seVineH, vx, vy, 0.1 + (vineRng() - 0.5) * 0.1, 0.65 + vineRng() * 0.38, materials.c02IvyMat, vineRng() * Math.PI);
  }
  // SE corner vintage wall lantern mounted cleanly forward of climbing vine
  const seLampH = placeOnFacade(0.98, porchFloorY + 3.52, arcadeZ + 0.32);
  lanternRefs.push(addC02WallLantern(seLampH, 0.62, materials));
  frontDec.add(seLampH);
  frontDec.add(seVineH);

  // --- UNIFIED MAIN ROOF (beige-terracotta clay tile) + 5 SLATE-BLUE DORMERS ---
  const ux = (fp1[0] - fp2[0]) / frontLen; // West -> East
  const uz = (fp1[1] - fp2[1]) / frontLen;
  const vx = -fnx; // South -> North (into house)
  const vz = -fnz;
  const mainPts = [part5, part6, part7].filter(Boolean).flatMap((p) => p.exterior);
  let minU = Infinity,
    maxU = -Infinity,
    minV = Infinity,
    maxV = -Infinity;
  for (const [px, pz] of mainPts) {
    const u = px * ux + pz * uz;
    const v = px * vx + pz * vz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const mainOBB = {
    cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
    cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  const mainRidgeH = 3.45;
  addC02MainRoof(group, mainOBB, unifiedEaveY, mainRidgeH, mainRoofMat, eastOchreMat, stoneMat, materials);

  // 5 dormers aligned cleanly over the 5 gallery arches
  for (const s of bayS) {
    addC02Dormer(group, mainOBB, (s - 0.5) * frontLen, unifiedEaveY, mainRidgeH, mainRoofMat, slateMat, materials, fYaw);
  }

  // --- EAST GOLDEN-OCHRE LATERAL FACADE (part6 e4/e3 + part5 e3) ---
  const eastWallEntry = wallsMap.get(`${part6.id}_e4`) || mainFacadeInfo;
  const eastDec = eastWallEntry.decGroup;
  const ep1 = [13.53, -24.11]; // NE (viewer's RIGHT, s=1)
  const ep2 = [10.98, -13.51]; // SE (viewer's LEFT, s=0)
  const eLen = Math.hypot(ep2[0] - ep1[0], ep2[1] - ep1[1]);
  const ePlacer = createFacadePlacer(ep1, ep2, (ep2[1] - ep1[1]) / eLen, -(ep2[0] - ep1[0]) / eLen, getElevation);

  // Alternating stone corner quoins on left SE edge transitioning into golden-ochre stucco
  for (let i = 0; i < 14; i++) {
    const qH = ePlacer.placeOnFacade(0.025, porchFloorY + 0.3 + i * 0.48, 0.04);
    addBox(qH, i % 2 === 0 ? 0.5 : 0.32, 0.42, 0.08, stoneMat, 0, 0, 0, true);
    eastDec.add(qH);
  }

  // 2 columns of stone-framed arched windows + attic openings
  for (const [colS, isRight] of [[0.28, false], [0.56, true]]) {
    const gwH = ePlacer.placeOnFacade(colS, porchFloorY + 1.55, 0.03);
    addBox(gwH, 1.06, 1.62, 0.09, stoneMat, 0, 0, 0.03);
    addBox(gwH, 0.82, 1.38, 0.05, materials.darkGlass, 0, 0, 0.06);
    for (let gi = -2; gi <= 2; gi++) addBox(gwH, 0.02, 1.38, 0.02, materials.iron, gi * 0.16, 0, 0.095);
    eastDec.add(gwH);

    const uwH = ePlacer.placeOnFacade(colS, galleryDeckY + 1.48, 0.03);
    addBox(uwH, 1.08, 1.88, 0.09, stoneMat, 0, 0, 0.03);
    addBox(uwH, 0.84, 1.64, 0.05, materials.darkGlass, 0, 0, 0.06);
    addBox(uwH, 1.06, 0.04, 0.04, materials.iron, 0, -0.35, 0.1);
    for (let gi = -2; gi <= 2; gi++) addBox(uwH, 0.02, 0.5, 0.02, materials.iron, gi * 0.18, -0.6, 0.1);
    eastDec.add(uwH);

    // Attic gable openings
    const aH = ePlacer.placeOnFacade(isRight ? 0.52 : 0.34, unifiedEaveY + 1.35, 0.03);
    if (!isRight) {
      addBox(aH, 0.72, 1.02, 0.08, stoneMat, 0, 0, 0.03);
      addBox(aH, 0.52, 0.84, 0.05, materials.darkGlass, 0, 0, 0.055);
    } else {
      addBox(aH, 1.08, 1.72, 0.08, stoneMat, 0, 0, 0.03);
      addBox(aH, 0.86, 1.5, 0.05, materials.c02DarkWood, 0, 0, 0.055);
      addBox(aH, 1.24, 0.12, 0.44, materials.lintelStone, 0, -0.88, 0.2, true);
      addBox(aH, 1.2, 0.035, 0.035, materials.iron, 0, -0.02, 0.38);
      for (let bi = -4; bi <= 4; bi++) addBox(aH, 0.02, 0.88, 0.02, materials.iron, bi * 0.13, -0.45, 0.38);
    }
    eastDec.add(aH);
  }

  // Ivy/grapevine wrapping onto left third of East golden-ochre facade + low iron side gate
  for (let i = 0; i < 18; i++) {
    const sPos = 0.02 + (i % 6) * 0.055;
    const yPos = porchFloorY + 3.1 + Math.floor(i / 6) * 0.52 + (vineRng() - 0.5) * 0.26;
    const vh = ePlacer.placeOnFacade(sPos, yPos, 0.12);
    addLeafyTuft(vh, 0, 0, 0, 0.72 + vineRng() * 0.36, materials.c02IvyMat, vineRng() * Math.PI);
    eastDec.add(vh);
  }
  const eastFenceH = ePlacer.placeOnFacade(-0.14, porchFloorY + 0.65, 1.55);
  eastFenceH.rotation.y += Math.PI * 0.5;
  addBox(eastFenceH, 3.0, 0.04, 0.04, materials.iron, 0, 0.5, 0);
  addBox(eastFenceH, 3.0, 0.035, 0.035, materials.iron, 0, -0.45, 0);
  for (let i = 0; i < 15; i++) {
    addBox(eastFenceH, 0.022, 1.0, 0.022, materials.iron, ((i / 14) - 0.5) * 2.85, 0.02, 0);
  }
  for (let i = 0; i < 14; i++) {
    addLeafyTuft(
      eastFenceH,
      ((i / 13) - 0.5) * 2.75,
      0.16 + (vineRng() - 0.5) * 0.28,
      (vineRng() - 0.5) * 0.12,
      0.72 + vineRng() * 0.3,
      materials.c02IvyMat,
      vineRng() * Math.PI
    );
  }
  eastDec.add(eastFenceH);

  // --- NORTH CREAM-PLASTER FACADE (part5 e2: s=0 NE/left .. s=1 NW/right) ---
  const northWallEntry = part5 && wallsMap.get(`${part5.id}_e2`);
  if (northWallEntry) {
    const northDec = northWallEntry.decGroup;
    const np1 = part5.exterior[2]; // (-3.69, -28.92) NW (s=1)
    const np2 = part5.exterior[3]; // (13.53, -24.11) NE (s=0)
    const nLen = Math.hypot(np2[0] - np1[0], np2[1] - np1[1]);
    const nPlacer = createFacadePlacer(np1, np2, (np2[1] - np1[1]) / nLen, -(np2[0] - np1[0]) / nLen, getElevation);

    const addNorthWindow = (s, y, w, h) => {
      const wh = nPlacer.placeOnFacade(s, y, 0.025);
      addBox(wh, w + 0.16, h + 0.16, 0.07, materials.lintelStone, 0, 0, 0.025, true);
      addBox(wh, w, h, 0.05, materials.c02DarkWood, 0, 0, 0.048);
      addBox(wh, w - 0.14, h - 0.14, 0.04, materials.darkGlass, 0, 0, 0.064);
      addBox(wh, w + 0.22, 0.09, 0.14, materials.lintelStone, 0, -h * 0.5 - 0.04, 0.05, true);
      northDec.add(wh);
    };

    // Left pair (s=0.14, 0.25) & Right pair (s=0.56, 0.67)
    for (const ws of [0.14, 0.25, 0.56, 0.67]) {
      const wg = nPlacer.groundAtS(ws);
      addNorthWindow(ws, wg + 1.75, 0.88, 1.38);
      addNorthWindow(ws, galleryDeckY + 1.35, 0.88, 1.48);
    }
    // Central upper attic window (s=0.41)
    addNorthWindow(0.41, unifiedEaveY - 1.15, 0.78, 1.12);

    // Tall metal chimney pipe at NW corner (s=0.95)
    const pipeBaseY = unifiedEaveY - 0.5;
    const pipeH = 3.2;
    const nPipeH = nPlacer.placeOnFacade(0.95, pipeBaseY + pipeH * 0.5, 0.12);
    const flue = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, pipeH, 10), materials.iron);
    flue.castShadow = true;
    nPipeH.add(flue);
    northDec.add(nPipeH);
  }

  // --- BACKGROUND IVY-COVERED WALL, WIRE FENCE & CYPRESS (between C-02 NE and C-12 SW) ---
  const bgWallPts = [
    [12.5, -24.6],
    [10.4, -28.0],
    [11.8, -33.2],
  ];
  const bgRng = seededRng(20299);
  for (let seg = 0; seg < bgWallPts.length - 1; seg++) {
    const [ax, az] = bgWallPts[seg];
    const [bx, bz] = bgWallPts[seg + 1];
    const segLen = Math.hypot(bx - ax, bz - az);
    const midX = (ax + bx) * 0.5;
    const midZ = (az + bz) * 0.5;
    const baseG = getElevation(midX, midZ);
    const wallH = seg === 0 ? 2.25 : 1.75;
    const wHolder = new THREE.Group();
    wHolder.position.set(midX, baseG + wallH * 0.5 - 0.1, midZ);
    wHolder.rotation.y = Math.atan2(-(bz - az), bx - ax);

    if (seg === 0) {
      // Solid stone wall covered in dense green ivy
      addBox(wHolder, segLen, wallH, 0.45, materials.c14IvyWallMat, 0, 0, 0, true, true);
      for (let k = 0; k < 22; k++) {
        const lx = (bgRng() - 0.5) * segLen;
        const ly = (bgRng() - 0.35) * wallH;
        const lz = (bgRng() - 0.5) * 0.42;
        addLeafyTuft(wHolder, lx, ly, lz, 0.72 + bgRng() * 0.45, materials.c02IvyMat, bgRng() * Math.PI);
      }
    } else {
      // Wire mesh fence with metal posts
      const numPosts = 4;
      for (let p = 0; p < numPosts; p++) {
        const px = ((p / (numPosts - 1)) - 0.5) * segLen;
        addBox(wHolder, 0.05, wallH, 0.05, materials.iron, px, 0, 0, true);
      }
      for (const ry of [-wallH * 0.35, 0, wallH * 0.38]) {
        addBox(wHolder, segLen, 0.025, 0.025, materials.iron, 0, ry, 0);
      }
      // Partial ivy creeping onto first half of fence
      for (let k = 0; k < 10; k++) {
        const lx = -segLen * 0.5 + bgRng() * (segLen * 0.45);
        const ly = (bgRng() - 0.4) * wallH * 0.85;
        addLeafyTuft(wHolder, lx, ly, (bgRng() - 0.5) * 0.18, 0.65 + bgRng() * 0.35, materials.c02IvyMat, bgRng() * Math.PI);
      }
    }
    group.add(wHolder);
  }

  // Tall cypress/evergreen tree behind the ivy wall
  const cypX = 9.4;
  const cypZ = -29.8;
  const cypG = getElevation(cypX, cypZ);
  const cypGroup = new THREE.Group();
  cypGroup.position.set(cypX, cypG - 0.1, cypZ);
  const cypTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 2.2, 7), materials.c02VineWoodMat);
  cypTrunk.position.y = 1.1;
  cypTrunk.castShadow = true;
  cypGroup.add(cypTrunk);
  const cypCrown1 = new THREE.Mesh(new THREE.ConeGeometry(1.55, 5.2, 8), materials.c02IvyClusterMat);
  cypCrown1.position.y = 4.2;
  cypCrown1.castShadow = true;
  cypGroup.add(cypCrown1);
  const cypCrown2 = new THREE.Mesh(new THREE.ConeGeometry(1.15, 3.8, 8), materials.c02IvyBrightMat);
  cypCrown2.position.y = 6.4;
  cypCrown2.castShadow = true;
  cypGroup.add(cypCrown2);
  group.add(cypGroup);

  // --- GARDEN RETAINING WALL (part3, lush ivy & flowers, pole streetlamp, NO woodpile!) ---
  if (part3) {
    const ext = part3.exterior;
    const minG = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
    const part3TopY = 12.6;
    registerCollisionPoly(collisionPolys, b.id, part3);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part3.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 2.6, part3TopY, 3.0, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, part3TopY, 3.0, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup: new THREE.Group(),
        width: edgeLen,
        height: part3TopY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }

    // Lush green lawn/ivy cap filling top of garden wall
    const gShape = new THREE.Shape();
    ext.forEach(([x, z], idx) => {
      if (idx === 0) gShape.moveTo(x, -z);
      else gShape.lineTo(x, -z);
    });
    gShape.closePath();
    const gCap = new THREE.Mesh(new THREE.ShapeGeometry(gShape), materials.c02IvyClusterMat);
    gCap.rotation.x = -Math.PI / 2;
    gCap.position.y = part3TopY + 0.04;
    gCap.receiveShadow = true;
    group.add(gCap);

    // Dense cascading ivy & bushes hugging crown of South/East stone garden wall
    const gRng = seededRng(33007);
    for (let gi = 0; gi < 54; gi++) {
      const edgeIdx = gi < 34 ? 3 : 0; // e3 = East side facing courtyard, e0 = South front
      const epA = ext[edgeIdx];
      const epB = ext[(edgeIdx + 1) % ext.length];
      const t = gRng();
      const bx = epA[0] + (epB[0] - epA[0]) * t + (gRng() - 0.5) * 0.28;
      const bz = epA[1] + (epB[1] - epA[1]) * t + (gRng() - 0.5) * 0.28;
      const by = part3TopY - 0.06 + gRng() * 0.42;
      addLeafyTuft(group, bx, by, bz, 0.68 + gRng() * 0.46, materials.c02IvyMat, gRng() * Math.PI);
    }

    // Vibrant orange-red trumpet vine (bignonia) flowers on left/NE corner of garden wall
    for (let fi = 0; fi < 16; fi++) {
      const fx = 1.65 + (gRng() - 0.5) * 1.3;
      const fz = -7.8 + (gRng() - 0.5) * 1.7;
      const fy = part3TopY + 0.35 + gRng() * 1.05;
      addLeafyTuft(group, fx, fy, fz, 0.66 + gRng() * 0.34, materials.c02IvyMat, gRng() * Math.PI);
      const fl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.08 + gRng() * 0.04, 1), materials.c02TrumpetRedMat);
      fl.position.set(fx + 0.14, fy + 0.08, fz + 0.12);
      group.add(fl);
    }

    // Vintage black freestanding pole lamp right outside part3 SE edge
    const lampGround = getElevation(2.8, -3.5);
    lanternRefs.push(addC02PoleLamp(group, 2.8, lampGround - 0.15, -3.5, materials));

    // Low black iron garden fence running West across the meadow (NO woodpile!)
    const fStart = [-3.62, -2.53];
    const fEnd = [-10.0, -3.6];
    const fLen = Math.hypot(fEnd[0] - fStart[0], fEnd[1] - fStart[1]);
    const fg = new THREE.Group();
    const fMidX = (fStart[0] + fEnd[0]) * 0.5;
    const fMidZ = (fStart[1] + fEnd[1]) * 0.5;
    const fBaseY = getElevation(fMidX, fMidZ);
    fg.position.set(fMidX, fBaseY + 0.55, fMidZ);
    fg.rotation.y = Math.atan2(-(fEnd[1] - fStart[1]), fEnd[0] - fStart[0]);
    addBox(fg, fLen, 0.04, 0.04, materials.iron, 0, 0.45, 0);
    addBox(fg, fLen, 0.035, 0.035, materials.iron, 0, -0.35, 0);
    for (let k = 0; k < 24; k++) {
      addBox(fg, 0.022, 0.96, 0.022, materials.iron, ((k / 23) - 0.5) * fLen, 0.02, 0);
    }
    for (const px of [-fLen * 0.5, 0, fLen * 0.5]) {
      addBox(fg, 0.09, 1.25, 0.09, materials.c02DarkWood, px, -0.05, 0, true);
    }
    group.add(fg);
  }

  // --- LEFT STONE BORDA (part4) WITH LUSH IVY & OLD BARN DOOR (NO WOODPILE!) ---
  if (part4) {
    const ext = part4.exterior;
    const minG = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
    const maxG = Math.max(...ext.map(([x, z]) => getElevation(x, z)));
    const p4TopY = maxG + 4.25; // ~16.72 m (lower than main house eave 17.28)
    buildingMaxY = Math.max(buildingMaxY, p4TopY);
    registerCollisionPoly(collisionPolys, b.id, part4);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part4.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 3.6, p4TopY, 3.3, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, p4TopY, 3.3, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: false };
      group.add(decGroup);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: p4TopY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }

    // Aged slate gable roof aligned along part4 e5 (ridge N-S, triangular stone gable facing South)
    const p4a = ext[5]; // (-8.32, -17.61) North
    const p4b = ext[0]; // (-11.84, -4.77) South
    const p4Len = Math.hypot(p4b[0] - p4a[0], p4b[1] - p4a[1]);
    const p4ux = (p4b[0] - p4a[0]) / p4Len;
    const p4uz = (p4b[1] - p4a[1]) / p4Len;
    const p4vx = -p4uz;
    const p4vz = p4ux;
    let bMinU = Infinity,
      bMaxU = -Infinity,
      bMinV = Infinity,
      bMaxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * p4ux + pz * p4uz;
      const v = px * p4vx + pz * p4vz;
      if (u < bMinU) bMinU = u;
      if (u > bMaxU) bMaxU = u;
      if (v < bMinV) bMinV = v;
      if (v > bMaxV) bMaxV = v;
    }
    const part4OBB = {
      cx: ((bMinU + bMaxU) * 0.5) * p4ux + ((bMinV + bMaxV) * 0.5) * p4vx,
      cz: ((bMinU + bMaxU) * 0.5) * p4uz + ((bMinV + bMaxV) * 0.5) * p4vz,
      ux: p4ux,
      uz: p4uz,
      vx: p4vx,
      vz: p4vz,
      lenU: bMaxU - bMinU,
      lenV: bMaxV - bMinV,
    };
    addUnifiedGableRoof(group, part4OBB, p4TopY, 0.56, slateRoofMat, stoneMat, materials, -1, false);

    // Courtyard-facing East facade of borda (part4 e5: s=0 South/left, s=1 North/right)
    const bordaEast = wallsMap.get(`${part4.id}_e5`);
    if (bordaEast) {
      const bDec = bordaEast.decGroup;
      const bPlacer = createFacadePlacer(p4a, p4b, (p4b[1] - p4a[1]) / p4Len, -(p4b[0] - p4a[0]) / p4Len, getElevation);

      // 1. Old weathered plank double barn door at s=0.14 (left foreground end)
      const doorG = bPlacer.groundAtS(0.14);
      const bDoorH = bPlacer.placeOnFacade(0.14, doorG, 0.03);
      addBox(bDoorH, 2.32, 0.24, 0.14, materials.c02DarkWood, 0, 2.52, 0.04, true);
      addBox(bDoorH, 2.05, 2.48, 0.07, materials.c02BarnDoor, 0, 1.22, 0.03, true);
      bDec.add(bDoorH);

      // 2. SIGNATURE LUSH CLIMBING IVY CURTAIN ON BORDA FACADE (s=0.16..0.64, soil to eave!)
      const ivyMidG = bPlacer.groundAtS(0.4);
      const ivyH = p4TopY - (ivyMidG - 0.15);
      const ivyW = p4Len * 0.5;
      const ivyPlaneH = bPlacer.placeOnFacade(0.4, ivyMidG - 0.1 + ivyH * 0.5, 0.065);
      const ivySheet = new THREE.Mesh(new THREE.PlaneGeometry(ivyW, ivyH + 0.15), materials.c02IvyMat);
      ivySheet.receiveShadow = true;
      ivyPlaneH.add(ivySheet);
      bDec.add(ivyPlaneH);

      // Layered relief ivy leaf cards for natural depth & shadows (NO woodpile, NO faceted blobs!)
      const ivyRng = seededRng(44007);
      for (let i = 0; i < 28; i++) {
        const sPos = 0.18 + ivyRng() * 0.44;
        const gAtS = bPlacer.groundAtS(sPos);
        const hFrac = 0.1 + ivyRng() * 0.85;
        if (sPos < 0.27 && hFrac < 0.52 && ivyRng() > 0.35) continue;
        const ly = gAtS + hFrac * (p4TopY - gAtS);
        const cH = bPlacer.placeOnFacade(sPos, ly, 0.09 + ivyRng() * 0.11);
        const leafCard = new THREE.Mesh(
          new THREE.PlaneGeometry(0.95 + ivyRng() * 0.45, 0.9 + ivyRng() * 0.45),
          materials.c02IvyMat
        );
        leafCard.rotation.set((ivyRng() - 0.5) * 0.24, (ivyRng() - 0.5) * 0.38, ivyRng() * Math.PI);
        leafCard.castShadow = true;
        leafCard.receiveShadow = true;
        cH.add(leafCard);
        bDec.add(cH);
      }

      // 3. Small high hayloft window at far right (s=0.84)
      const hWinH = bPlacer.placeOnFacade(0.84, p4TopY - 1.15, 0.03);
      addBox(hWinH, 0.78, 0.14, 0.12, materials.lintelStone, 0, 0.38, 0.04);
      addBox(hWinH, 0.6, 0.66, 0.07, materials.belfryDark, 0, 0, 0.03);
      bDec.add(hWinH);
    }
  }

  // --- MINOR REAR ANNEXES (part1 & part2) ---
  for (const part of [part1, part2].filter(Boolean)) {
    const ext = part.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minG = Math.min(...elevs);
    const maxG = Math.max(...elevs);
    const topY = maxG + 2.85;
    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const wallKey = `${part.id}_e${i}`;
      const wGeo = buildWallQuad(p1, p2, minG - 3.0, topY, 3.4, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, minG, topY, 3.4, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup: new THREE.Group(),
        width: edgeLen,
        height: topY - minG,
        midX: (p1[0] + p2[0]) * 0.5,
        midZ: (p1[1] + p2[1]) * 0.5,
        midGroundY: getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5),
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      });
    }
    addFlatWingRoofCap(group, ext, topY, slateRoofMat, 3.2);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: Math.max(buildingMaxY, unifiedEaveY + 3.6),
    lanternRefs,
    customFocus: {
      x: 8.5,
      z: 1.5,
      lookX: -2.5,
      lookZ: -14.0,
      pitch: 0.13,
    },
    customStyleLabel: 'Arquitectura real modelada en 3D (galería de 5 arcos, 5 buhardillas, fachada Este ocre y borda con hiedra)',
  };
}
