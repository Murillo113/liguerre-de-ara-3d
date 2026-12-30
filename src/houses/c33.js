import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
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
 * Builds a vertical wall quad whose top edge slopes linearly from topY1 to topY2.
 */
function buildSlopedWallSegment(p1, p2, baseY, topY1, topY2, tileMeters = 3.2, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const maxU = fullUV ? 1 : len / tileMeters;
  const v1 = fullUV ? 1 : (topY1 - baseY) / tileMeters;
  const v2 = fullUV ? 1 : (topY2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  geom.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        x1, baseY, z1,
        x1, topY1, z1,
        x2, topY2, z2,
        x1, baseY, z1,
        x2, topY2, z2,
        x2, baseY, z2,
      ],
      3
    )
  );
  geom.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      fullUV
        ? [1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0]
        : [0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0],
      2
    )
  );
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a vertical wall fitted cleanly beneath a gable roof ridge at ridgeR.
 */
function buildRoofFittedWall(p1, p2, baseY, r1, r2, ridgeR, roofYFn, tileMeters = 3.2, fullUV = false) {
  const crossesRidge = (r1 - ridgeR) * (r2 - ridgeR) < -1e-6;
  if (!crossesRidge) {
    return buildSlopedWallSegment(p1, p2, baseY, roofYFn(r1), roofYFn(r2), tileMeters, fullUV);
  }
  const t = (ridgeR - r1) / (r2 - r1);
  const pm = [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
  const ym = roofYFn(ridgeR);
  const y1 = roofYFn(r1);
  const y2 = roofYFn(r2);

  const l1 = Math.hypot(pm[0] - p1[0], pm[1] - p1[1]);
  const l2 = Math.hypot(p2[0] - pm[0], p2[1] - pm[1]);
  const uStart = fullUV ? 1 : 0;
  const um = fullUV ? 1 - t : l1 / tileMeters;
  const uEnd = fullUV ? 0 : (l1 + l2) / tileMeters;
  const v1t = fullUV ? 1 : (y1 - baseY) / tileMeters;
  const vmt = fullUV ? 1 : (ym - baseY) / tileMeters;
  const v2t = fullUV ? 1 : (y2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  geom.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        p1[0], baseY, p1[1], p1[0], y1, p1[1], pm[0], ym, pm[1],
        p1[0], baseY, p1[1], pm[0], ym, pm[1], pm[0], baseY, pm[1],
        pm[0], baseY, pm[1], pm[0], ym, pm[1], p2[0], y2, p2[1],
        pm[0], baseY, pm[1], p2[0], y2, p2[1], p2[0], baseY, p2[1],
      ],
      3
    )
  );
  geom.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        uStart, 0, uStart, v1t, um, vmt,
        uStart, 0, um, vmt, um, 0,
        um, 0, um, vmt, uEnd, v2t,
        um, 0, uEnd, v2t, uEnd, 0,
      ],
      2
    )
  );
  geom.computeVertexNormals();
  return geom;
}

/**
 * Clones a MeshStandardMaterial with physical meter-based texture repeat.
 */
function cloneTiledMat(baseMat, repeatU, repeatV) {
  const mat = baseMat.clone();
  if (baseMat.map) {
    mat.map = baseMat.map.clone();
    mat.map.repeat.set(repeatU, repeatV);
    mat.map.needsUpdate = true;
  }
  if (baseMat.bumpMap) {
    mat.bumpMap = baseMat.bumpMap.clone();
    mat.bumpMap.repeat.set(repeatU, repeatV);
    mat.bumpMap.needsUpdate = true;
  }
  return mat;
}

/**
 * Adds a recessed Pyrenean stone-framed dark-wood window with heavy timber lintel & pale stone sill.
 */
function addC33Window(holder, w, h, frameMat, lintelMat, sillMat, glassMat) {
  addBox(holder, w, h, 0.05, glassMat, 0, 0, 0.02);
  addBox(holder, w + 0.08, 0.07, 0.09, frameMat, 0, h * 0.5 - 0.02, 0.045);
  addBox(holder, w + 0.08, 0.07, 0.09, frameMat, 0, -h * 0.5 + 0.02, 0.045);
  addBox(holder, 0.07, h, 0.09, frameMat, -w * 0.5 + 0.02, 0, 0.045);
  addBox(holder, 0.07, h, 0.09, frameMat, w * 0.5 - 0.02, 0, 0.045);
  if (w > 0.65) {
    addBox(holder, 0.045, h - 0.08, 0.07, frameMat, 0, 0, 0.045);
  }
  addBox(holder, w + 0.32, 0.16, 0.16, lintelMat, 0, h * 0.5 + 0.08, 0.07, true);
  addBox(holder, w + 0.12, 0.08, 0.16, sillMat, 0, -h * 0.5 - 0.04, 0.07, true);
}

/**
 * Adds a slim dark-iron Juliet balcony with pale stone slab & paired stone corbels.
 */
function addJulietBalcony(holder, w, d, railH, stoneMat, ironMat) {
  addBox(holder, w, 0.11, d, stoneMat, 0, -0.055, d * 0.5, true, true);
  addBox(holder, 0.14, 0.18, d * 0.85, stoneMat, -w * 0.36, -0.19, d * 0.4, true);
  addBox(holder, 0.14, 0.18, d * 0.85, stoneMat, w * 0.36, -0.19, d * 0.4, true);

  const rz = d - 0.035;
  addBox(holder, w - 0.04, 0.034, 0.034, ironMat, 0, railH, rz);
  addBox(holder, w - 0.04, 0.028, 0.028, ironMat, 0, 0.09, rz);
  for (const sx of [-w * 0.5 + 0.035, w * 0.5 - 0.035]) {
    addBox(holder, 0.034, 0.034, d - 0.05, ironMat, sx, railH, d * 0.5);
    addBox(holder, 0.028, 0.028, d - 0.05, ironMat, sx, 0.09, d * 0.5);
    addBox(holder, 0.028, railH, 0.028, ironMat, sx, railH * 0.5, rz);
    addBox(holder, 0.018, railH - 0.08, 0.018, ironMat, sx, railH * 0.5 + 0.04, d * 0.52);
  }
  const nBars = Math.max(7, Math.round(w * 7.5));
  for (let i = 1; i < nBars; i++) {
    const bx = -w * 0.5 + (i / nBars) * w;
    addBox(holder, 0.018, railH - 0.08, 0.018, ironMat, bx, railH * 0.5 + 0.04, rz);
  }
}

/**
 * Adds a small black exterior sconce lamp registered for dusk illumination.
 */
function addWallSconce(holder, y, ironMat, glassMat, lanternRefs, addLight = false) {
  addBox(holder, 0.08, 0.14, 0.08, ironMat, 0, y, 0.06);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.06), glassMat);
  bulb.position.set(0, y - 0.02, 0.1);
  holder.add(bulb);
  if (addLight) {
    const light = new THREE.PointLight(0xffbe6b, 0.0, 14, 1.7);
    light.position.set(0, y - 0.05, 0.25);
    holder.add(light);
    lanternRefs.push({ glassMat, light });
  }
}

/**
 * Casa C-33 (Borda / Nave, Afueras, nº 1, ref. 22152B00500405, año 2004):
 * Borda pirenaica rehabilitada en piedra caliza miel-gris con tejado claro crema-arena,
 * dos balcones franceses gemelos de forja, portada de madera con vidrio esmerilado lateral,
 * chimenea tradicional con espantabrujas, anejo lateral Suroeste (part2) y explanada plana
 * Sur/Sureste transitable (grava gris con macetas de barril, patio empedrado con mobiliario
 * de mimbre, césped verde plano con cantos rodados, vallas y gran nogal).
 */
export function buildHouseC33(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  if (!part1) {
    return { walls: wallsMap, mainFacade: null, buildingMaxY: 40.0 };
  }

  // Exact local coordinate frame centered at front gable midpoint midE3
  const midE3 = [-62.27, 110.705];
  const fn = [0.8832, 0.469];   // Outward Front (ESE 118°)
  const rn = [0.469, -0.8832];  // Outward Right (NNE 28°, toward patio & walnut tree)
  const pt = (dF, dR) => [midE3[0] + dF * fn[0] + dR * rn[0], midE3[1] + dF * fn[1] + dR * rn[1]];
  const dRAt = (x, z) => (x - midE3[0]) * rn[0] + (z - midE3[1]) * rn[1];
  const boxYaw = Math.atan2(-fn[1], fn[0]);

  const floorY = 32.04;
  const gravelY = 32.16;
  const eaveY = 37.65;
  const ridgeY = 39.6;
  const halfSpanR = 2.745;
  const baseY = 28.5;
  const roofY = (r) => ridgeY - (Math.abs(r) / halfSpanR) * (ridgeY - eaveY);

  // Materials
  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c33Limestone.map,
    bumpMap: materials.c33Limestone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.91,
    metalness: 0.02,
  });
  const paleRoofMat = createRoofMaterial(materials.c33PaleTileRoof, 1.0, 1.0);
  paleRoofMat.side = THREE.DoubleSide;
  const trimStoneMat = new THREE.MeshStandardMaterial({ color: 0xe2ddd2, roughness: 0.85 });
  const lintelWoodMat = materials.darkTimber;
  const ironMat = materials.iron;
  const darkMetalFenceMat = new THREE.MeshStandardMaterial({ color: 0x3a403d, roughness: 0.62, metalness: 0.48 });
  const woodFenceMat = new THREE.MeshStandardMaterial({ color: 0x7c5a3b, roughness: 0.9 });

  const registerWall = (partId, i, p1, p2, wGeo, pGeo, mat, isMain, customLabel = null) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / Math.max(edgeLen, 1e-4);
    const nz = -(p2[0] - p1[0]) / Math.max(edgeLen, 1e-4);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const wallKey = `${partId}_e${i}`;

    const mesh = new THREE.Mesh(wGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoOverlay = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: customLabel || getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: eaveY - floorY,
      midX,
      midZ,
      midGroundY: floorY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
    return info;
  };

  const addLocalBox = (parent, dF0, dF1, dR0, dR1, yBot, yTop, mat, cast = false, receive = true) => {
    const lenF = Math.abs(dF1 - dF0);
    const lenR = Math.abs(dR1 - dR0);
    const h = Math.abs(yTop - yBot);
    const [cx, cz] = pt((dF0 + dF1) * 0.5, (dR0 + dR1) * 0.5);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(lenF, h, lenR), mat);
    mesh.position.set(cx, (yBot + yTop) * 0.5, cz);
    mesh.rotation.y = boxYaw;
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    parent.add(mesh);
    return mesh;
  };

  // =========================================================================
  // 1. MAIN 2-STORY STONE COTTAGE (part1)
  // =========================================================================
  const ext1 = part1.exterior;
  registerCollisionPoly(collisionPolys, b.id, part1);
  const p1Walls = [];
  for (let i = 0; i < ext1.length; i++) {
    const p1 = ext1[i];
    const p2 = ext1[(i + 1) % ext1.length];
    const wGeo = buildRoofFittedWall(p1, p2, baseY, dRAt(p1[0], p1[1]), dRAt(p2[0], p2[1]), 0, roofY, 3.1, false);
    const pGeo = buildRoofFittedWall(p1, p2, floorY, dRAt(p1[0], p1[1]), dRAt(p2[0], p2[1]), 0, roofY, 3.1, true);
    const isMain = i === 3;
    const label = isMain ? 'Fachada principal (Sureste) · 5,5 m' : null;
    p1Walls.push(registerWall(part1.id, i, p1, p2, wGeo, pGeo, stoneMat, isMain, label));
  }

  // Pale cream-sand barrel-tile gable roof (dF = -11.85..+0.55, dR = -3.20..+3.20)
  const fMin = -11.85;
  const fMax = 0.55;
  const rOut = 3.2;
  const pt3 = (dF, dR, dy = 0.05) => {
    const [wx, wz] = pt(dF, dR);
    return [wx, roofY(dR) + dy, wz];
  };
  const rRear = pt3(fMin, 0);
  const rFront = pt3(fMax, 0);
  const eFR = pt3(fMax, rOut);
  const eRR = pt3(fMin, rOut);
  const eFL = pt3(fMax, -rOut);
  const eRL = pt3(fMin, -rOut);

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        // Right slope (NNE)
        ...rRear, ...rFront, ...eFR,
        ...rRear, ...eFR, ...eRR,
        // Left slope (SSW)
        ...rFront, ...rRear, ...eRL,
        ...rFront, ...eRL, ...eFL,
      ],
      3
    )
  );
  const rU = (fMax - fMin) / 2.6;
  const rV = Math.hypot(rOut, ridgeY - roofY(rOut)) / 2.2;
  roofGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        0, 0, rU, 0, rU, rV,
        0, 0, rU, rV, 0, rV,
        0, 0, rU, 0, rU, rV,
        0, 0, rU, rV, 0, rV,
      ],
      2
    )
  );
  roofGeo.computeVertexNormals();
  const roofMesh = new THREE.Mesh(roofGeo, paleRoofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Ridge cap cylinder
  const [rcx, rcz] = pt((fMin + fMax) * 0.5, 0);
  const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, fMax - fMin + 0.08, 8), trimStoneMat);
  ridgeCap.rotation.z = Math.PI / 2;
  ridgeCap.rotation.y = boxYaw;
  ridgeCap.position.set(rcx, ridgeY + 0.09, rcz);
  ridgeCap.castShadow = true;
  group.add(ridgeCap);

  // Exposed dark-brown gable soffits, bargeboards & 5 pairs of projecting wooden purlins (correas)
  for (const [endF, outSign] of [[fMax, 1], [fMin, -1]]) {
    for (const sideR of [-1, 1]) {
      const pTop = new THREE.Vector3(...pt3(endF - outSign * 0.08, 0, -0.02));
      const pEave = new THREE.Vector3(...pt3(endF - outSign * 0.08, sideR * rOut, -0.02));
      const diff = new THREE.Vector3().subVectors(pEave, pTop);
      const bLen = diff.length();
      const barge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, bLen + 0.06), lintelWoodMat);
      barge.position.copy(pTop).addScaledVector(diff, 0.5);
      barge.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), diff.normalize());
      barge.castShadow = true;
      group.add(barge);
    }
    // 5 pairs of projecting wooden purlins supporting gable overhang
    for (const pr of [-2.45, -1.65, -0.82, 0, 0.82, 1.65, 2.45]) {
      const [px, pz] = pt(endF - outSign * 0.3, pr);
      const pMesh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.13, 0.13), lintelWoodMat);
      pMesh.position.set(px, roofY(pr) - 0.13, pz);
      pMesh.rotation.y = boxYaw;
      pMesh.castShadow = true;
      group.add(pMesh);
    }
  }

  // Dark half-round eave gutters + front-right corner downspout (v3)
  for (const sideR of [-rOut - 0.02, rOut + 0.02]) {
    const [gx, gz] = pt((fMin + fMax) * 0.5, sideR);
    const gut = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, fMax - fMin, 8), lintelWoodMat);
    gut.rotation.z = Math.PI / 2;
    gut.rotation.y = boxYaw;
    gut.position.set(gx, roofY(rOut) - 0.08, gz);
    group.add(gut);
  }
  const [dsX, dsZ] = pt(-0.08, 2.86);
  const dsTop = roofY(rOut) - 0.1;
  const dsH = dsTop - floorY;
  const dsPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, dsH, 8), lintelWoodMat);
  dsPipe.position.set(dsX, floorY + dsH * 0.5, dsZ);
  group.add(dsPipe);

  // Traditional Pyrenean stone chimney with espantabrujas (rear third, slightly toward NNE side)
  const [chX, chZ] = pt(-9.1, 0.55);
  const chGrp = new THREE.Group();
  chGrp.position.set(chX, roofY(0.55) - 0.2, chZ);
  chGrp.rotation.y = boxYaw;
  const chShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.44, 1.85, 8), stoneMat);
  chShaft.position.y = 0.72;
  chShaft.castShadow = true;
  chGrp.add(chShaft);
  addBox(chGrp, 0.86, 0.1, 0.86, trimStoneMat, 0, 1.66, 0, true);
  const chVent = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.3, 8), materials.belfryDark);
  chVent.position.y = 1.86;
  chGrp.add(chVent);
  addBox(chGrp, 0.82, 0.09, 0.82, trimStoneMat, 0, 2.04, 0, true);
  const espCap = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.62, 8), trimStoneMat);
  espCap.position.y = 2.38;
  espCap.castShadow = true;
  chGrp.add(espCap);
  group.add(chGrp);

  // --- MAIN FRONT GABLE FACADE (e3: v3 -> v4; s=0 v4 left, s=1 v3 right) ---
  const frontPlacer = createFacadePlacer(ext1[3], ext1[4], fn[0], fn[1], getElevation);
  const frontDec = p1Walls[3].decGroup;

  // Ground floor windows (left s=0.16, right s=0.84)
  for (const s of [0.16, 0.84]) {
    const wh = frontPlacer.placeOnFacade(s, floorY + 1.38, 0.02);
    addC33Window(wh, 0.72, 1.18, lintelWoodMat, lintelWoodMat, trimStoneMat, materials.darkGlass);
    frontDec.add(wh);
  }

  // Central entrance doorway (s=0.50): left 2/3 wooden door + right 1/3 frosted glass sidelight
  const doorH = frontPlacer.placeOnFacade(0.5, floorY, 0.02);
  addBox(doorH, 1.34, 2.18, 0.06, materials.belfryDark, 0, 1.09, 0.01);
  // Wooden door leaf (viewer left: x=-0.22, w=0.90)
  addBox(doorH, 0.9, 2.14, 0.08, materials.c33EntryDoor, -0.22, 1.07, 0.045, true);
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.036, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xc9a84c, roughness: 0.35, metalness: 0.8 })
  );
  knob.position.set(0.08, 1.02, 0.11);
  doorH.add(knob);
  // Frosted blue-white glass sidelight (viewer right: x=+0.46, w=0.38) with 3 slim horizontal muntins
  addBox(doorH, 0.38, 2.12, 0.06, materials.c33FrostedGlass, 0.46, 1.06, 0.04);
  for (const my of [0.54, 1.08, 1.62]) {
    addBox(doorH, 0.4, 0.045, 0.08, lintelWoodMat, 0.46, my, 0.055);
  }
  addBox(doorH, 0.05, 2.18, 0.09, lintelWoodMat, 0.25, 1.09, 0.055);
  // Heavy dark timber lintel & stone threshold step
  const sharedSconceMat = new THREE.MeshStandardMaterial({
    color: 0xfff0cc,
    emissive: 0xffb850,
    emissiveIntensity: 0.18,
    roughness: 0.35,
  });
  addBox(doorH, 1.74, 0.18, 0.18, lintelWoodMat, 0, 2.27, 0.08, true);
  addBox(doorH, 1.46, 0.08, 0.26, trimStoneMat, 0, 0.04, 0.11);
  addWallSconce(doorH, 2.52, ironMat, sharedSconceMat, lanternRefs, true);
  frontDec.add(doorH);

  // Upper floor twin Juliet balcony French doors (s=0.34 left, s=0.66 right)
  for (const s of [0.34, 0.66]) {
    const bh = frontPlacer.placeOnFacade(s, floorY + 3.98, 0.02);
    addBox(bh, 0.94, 1.92, 0.05, materials.darkGlass, 0, 0, 0.02);
    // Warm inner shutter hint
    addBox(bh, 0.38, 1.84, 0.055, materials.c33EntryDoor, -0.24, 0, 0.032);
    addBox(bh, 1.02, 0.07, 0.09, lintelWoodMat, 0, 0.94, 0.05);
    addBox(bh, 0.07, 1.92, 0.09, lintelWoodMat, -0.46, 0, 0.05);
    addBox(bh, 0.07, 1.92, 0.09, lintelWoodMat, 0.46, 0, 0.05);
    addBox(bh, 1.26, 0.18, 0.18, lintelWoodMat, 0, 1.05, 0.08, true);
    const balGrp = new THREE.Group();
    balGrp.position.y = -0.96;
    addJulietBalcony(balGrp, 1.22, 0.36, 0.95, trimStoneMat, ironMat);
    bh.add(balGrp);
    addWallSconce(bh, 1.28, ironMat, sharedSconceMat, lanternRefs, false);
    frontDec.add(bh);
  }

  // --- RIGHT LONG SIDE WALL (e2, NNE — windowless limestone with subtle exterior box) ---
  const rightPlacer = createFacadePlacer(ext1[2], ext1[3], rn[0], rn[1], getElevation);
  const rDec = p1Walls[2].decGroup;
  const rBox = rightPlacer.placeOnFacade(0.2, floorY + 2.35, 0.04);
  addBox(rBox, 0.24, 0.22, 0.12, ironMat, 0, 0, 0);
  rDec.add(rBox);

  // --- LEFT LONG SIDE WALL (e4: v4 -> v0, SSW) ---
  const leftPlacer = createFacadePlacer(ext1[4], ext1[0], -rn[0], -rn[1], getElevation);
  const lDec = p1Walls[4].decGroup;
  for (const wy of [floorY + 1.45, floorY + 4.15]) {
    const wh = leftPlacer.placeOnFacade(0.42, wy, 0.02);
    addC33Window(wh, 0.68, 0.95, lintelWoodMat, lintelWoodMat, trimStoneMat, materials.darkGlass);
    lDec.add(wh);
  }

  // --- REAR GABLE WALL (e1: v1 -> v2, WNW) ---
  const rearPlacer = createFacadePlacer(ext1[1], ext1[2], -fn[0], -fn[1], getElevation);
  const rearDec = p1Walls[1].decGroup;
  for (const wy of [floorY + 1.5, floorY + 4.2]) {
    const wh = rearPlacer.placeOnFacade(0.5, wy, 0.02);
    addC33Window(wh, 0.72, 1.02, lintelWoodMat, lintelWoodMat, trimStoneMat, materials.darkGlass);
    rearDec.add(wh);
  }

  // =========================================================================
  // 2. LOW 1-STORY STONE UTILITY LEAN-TO (part2, rear-left SSW side)
  // =========================================================================
  if (part2) {
    const ext2 = part2.exterior;
    registerCollisionPoly(collisionPolys, b.id, part2);
    const leanRoofY = (r) => 35.05 - ((Math.abs(r) - halfSpanR) / 1.6) * 0.65;
    for (let i = 0; i < ext2.length; i++) {
      const p1 = ext2[i];
      const p2 = ext2[(i + 1) % ext2.length];
      const wGeo = buildSlopedWallSegment(p1, p2, baseY, leanRoofY(dRAt(p1[0], p1[1])), leanRoofY(dRAt(p2[0], p2[1])), 3.0, false);
      const pGeo = buildSlopedWallSegment(p1, p2, floorY, leanRoofY(dRAt(p1[0], p1[1])), leanRoofY(dRAt(p2[0], p2[1])), 3.0, true);
      const info = registerWall(part2.id, i, p1, p2, wGeo, pGeo, stoneMat, false);
      if (i === 0) {
        const len0 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const dP = createFacadePlacer(p1, p2, (p2[1] - p1[1]) / len0, -(p2[0] - p1[0]) / len0, getElevation);
        const dh = dP.placeOnFacade(0.5, floorY, 0.02);
        addBox(dh, 0.78, 1.9, 0.08, materials.c33EntryDoor, 0, 0.95, 0.03, true);
        addBox(dh, 1.0, 0.14, 0.14, lintelWoodMat, 0, 1.96, 0.06);
        info.decGroup.add(dh);
      }
    }
    const lr0 = pt3(-11.45, -2.7, 0);
    const lr1 = pt3(-6.4, -2.7, 0);
    const lr2 = pt3(-6.4, -4.45, 0);
    const lr3 = pt3(-11.45, -4.45, 0);
    lr0[1] = leanRoofY(-2.7) + 0.04;
    lr1[1] = leanRoofY(-2.7) + 0.04;
    lr2[1] = leanRoofY(-4.45) + 0.04;
    lr3[1] = leanRoofY(-4.45) + 0.04;
    const lrg = new THREE.BufferGeometry();
    lrg.setAttribute('position', new THREE.Float32BufferAttribute([...lr0, ...lr1, ...lr2, ...lr0, ...lr2, ...lr3], 3));
    lrg.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2.1, 0, 2.1, 0.9, 0, 0, 2.1, 0.9, 0, 0.9], 2));
    lrg.computeVertexNormals();
    const lrm = new THREE.Mesh(lrg, paleRoofMat);
    lrm.castShadow = true;
    lrm.receiveShadow = true;
    group.add(lrm);
  }

  // =========================================================================
  // 3. FLAT SOUTH / SOUTH-EAST TERRACED ESPLANADE ("parte plana")
  // =========================================================================
  const skirtBotY = 29.0;
  const flagMat = cloneTiledMat(materials.c33Flagstone, 2.4, 2.2);
  const gravelMat = cloneTiledMat(materials.c33Gravel, 3.6, 4.1);
  const lawnRightMat = cloneTiledMat(materials.c33Lawn, 2.4, 1.8);
  const lawnLeftMat = cloneTiledMat(materials.c33Lawn, 4.0, 0.9);

  // Stone retaining wall skirts buried down to 29.0 m (zero floating!)
  addLocalBox(group, -5.2, 8.2, 2.75, 9.2, skirtBotY, floorY - 0.14, stoneMat, true, true);
  addLocalBox(group, -4.5, 7.8, -6.4, 2.75, skirtBotY, floorY - 0.14, stoneMat, true, true);

  // Pale-stone flagged patio (dF=-5.2..+1.2, dR=+2.75..+8.4)
  addLocalBox(group, -5.2, 1.2, 2.75, 8.4, floorY - 0.14, floorY, flagMat, false, true);

  // Stepped-up grey crushed gravel forecourt (dF=+0.02..+7.8, dR=-4.8..+4.2) + dressed stone curbs
  addLocalBox(group, 0.02, 7.8, -4.8, 4.2, floorY - 0.14, gravelY, gravelMat, false, true);
  addLocalBox(group, 7.64, 7.84, -4.84, 4.24, floorY - 0.04, gravelY + 0.02, trimStoneMat, true, true);
  addLocalBox(group, 0.02, 7.84, 4.06, 4.24, floorY - 0.04, gravelY + 0.02, trimStoneMat, true, true);
  addLocalBox(group, 0.02, 7.84, -4.84, -4.66, floorY - 0.04, gravelY + 0.02, trimStoneMat, true, true);

  // Flat green lawns: Right-front (NNE) & South/Left side strip (SSW)
  addLocalBox(group, 1.2, 8.2, 4.2, 9.2, floorY - 0.14, floorY, lawnRightMat, false, true);
  addLocalBox(group, -4.5, 7.8, -6.4, -4.8, floorY - 0.14, floorY, lawnLeftMat, false, true);

  // 4 dark wooden half-barrel planters along outer front edge of gravel forecourt
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b6e28, roughness: 0.9 });
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x3f3023, roughness: 0.98 });
  for (const [pf, pr] of [[6.6, -3.6], [6.8, -1.3], [6.8, -0.1], [6.5, 2.3]]) {
    const [bx, bz] = pt(pf, pr);
    const bar = new THREE.Group();
    bar.position.set(bx, gravelY, bz);
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.48, 12), materials.c33BarrelWood);
    tub.position.y = 0.24;
    tub.castShadow = true;
    tub.receiveShadow = true;
    bar.add(tub);
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 10), soilMat);
    soil.position.y = 0.46;
    bar.add(soil);
    const plant = new THREE.Mesh(new THREE.SphereGeometry(0.22, 7, 6), leafMat);
    plant.scale.set(1.0, 0.85, 1.0);
    plant.position.y = 0.6;
    plant.castShadow = true;
    bar.add(plant);
    group.add(bar);
  }

  // Wicker patio dining set on flagged patio (dF=-1.6, dR=+5.8)
  const [tx, tz] = pt(-1.6, 5.8);
  const patSet = new THREE.Group();
  patSet.position.set(tx, floorY, tz);
  patSet.rotation.y = boxYaw;
  const tblTop = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.05, 12), ironMat);
  tblTop.position.y = 0.68;
  tblTop.castShadow = true;
  patSet.add(tblTop);
  const tblLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.16, 0.66, 8), ironMat);
  tblLeg.position.y = 0.33;
  patSet.add(tblLeg);
  for (const ang of [0.2, 2.35, 4.25]) {
    const ch = new THREE.Group();
    ch.position.set(Math.cos(ang) * 0.88, 0, Math.sin(ang) * 0.88);
    ch.rotation.y = -ang + Math.PI * 0.5;
    addBox(ch, 0.54, 0.08, 0.52, materials.c33Wicker, 0, 0.42, 0, true);
    addBox(ch, 0.54, 0.46, 0.08, materials.c33Wicker, 0, 0.66, -0.22, true);
    addBox(ch, 0.08, 0.4, 0.48, materials.c33Wicker, -0.24, 0.2, 0, true);
    addBox(ch, 0.08, 0.4, 0.48, materials.c33Wicker, 0.24, 0.2, 0, true);
    patSet.add(ch);
  }
  group.add(patSet);

  // Curved row of 9 pale grey rounded river boulders along gravel-to-lawn border
  const boulderMat = new THREE.MeshStandardMaterial({ color: 0xb7b8b3, roughness: 0.9 });
  for (let i = 0; i < 9; i++) {
    const f = 1.45 + i * 0.78;
    const r = 4.28 + Math.sin(i * 0.7) * 0.12;
    const [rx, rz] = pt(f, r);
    const rad = 0.16 + (i % 3) * 0.04;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rad, 0), boulderMat);
    rock.scale.set(1.2, 0.68, 0.95);
    rock.position.set(rx, floorY + rad * 0.45, rz);
    rock.rotation.set(i * 0.4, i * 1.1, 0.1);
    rock.castShadow = true;
    rock.receiveShadow = true;
    group.add(rock);
  }

  // Dark metal picket fence along outer back-right drop-off edge of flagged patio (dF=-5.2..+1.2, dR=8.32)
  addLocalBox(group, -5.2, 1.2, 8.29, 8.35, floorY + 0.88, floorY + 0.93, darkMetalFenceMat, true);
  addLocalBox(group, -5.2, 1.2, 8.29, 8.35, floorY + 0.18, floorY + 0.23, darkMetalFenceMat);
  for (let f = -5.15; f <= 1.21; f += 0.35) {
    addLocalBox(group, f - 0.02, f + 0.02, 8.29, 8.35, floorY, floorY + 0.95, darkMetalFenceMat);
  }
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [pt(-5.25, 8.2), pt(1.25, 8.2), pt(1.25, 8.45), pt(-5.25, 8.45)],
    holes: [],
  }, { jumpable: true });

  // Rustic wooden 2-rail post-and-rail fence along outer NE lawn rim (dF=+1.2..+8.2, dR=9.10)
  for (const ry of [0.46, 0.92]) {
    addLocalBox(group, 1.2, 8.2, 9.06, 9.14, floorY + ry - 0.04, floorY + ry + 0.04, woodFenceMat, true);
  }
  for (let f = 1.2; f <= 8.21; f += 1.75) {
    addLocalBox(group, f - 0.06, f + 0.06, 9.04, 9.16, floorY - 0.1, floorY + 1.04, woodFenceMat, true);
  }
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [pt(1.15, 8.98), pt(8.25, 8.98), pt(8.25, 9.25), pt(1.15, 9.25)],
    holes: [],
  }, { jumpable: true });

  // Short decorative wrought-iron fence along front-left corner approach (dF=7.75, dR=-6.3..-2.8)
  addLocalBox(group, 7.72, 7.78, -6.3, -2.8, floorY + 0.85, floorY + 0.9, ironMat, true);
  addLocalBox(group, 7.72, 7.78, -6.3, -2.8, floorY + 0.22, floorY + 0.26, ironMat);
  for (let r = -6.28; r <= -2.8; r += 0.26) {
    addLocalBox(group, 7.73, 7.77, r - 0.016, r + 0.016, floorY, floorY + 0.93, ironMat);
  }

  // Giant Green Walnut Tree (nogal grande) outside flagged patio & wooden fence (dF=-1.6, dR=+10.2)
  const [wtX, wtZ] = pt(-1.6, 10.2);
  const wtBase = Math.min(getElevation(wtX, wtZ), floorY - 0.2);
  const walnut = new THREE.Group();
  walnut.position.set(wtX, wtBase, wtZ);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.56, 3.6, 9), materials.c33Bark);
  trunk.position.y = 1.8;
  trunk.castShadow = true;
  walnut.add(trunk);
  for (const [bx, bz, rx, rz, len] of [
    [-0.9, 0.4, 0.35, 0.55, 2.8],
    [0.85, -0.35, -0.32, -0.5, 2.9],
    [0.2, 0.85, 0.52, -0.18, 2.6],
  ]) {
    const br = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, len, 7), materials.c33Bark);
    br.position.set(bx * 0.6, 3.9, bz * 0.6);
    br.rotation.set(rx, 0, rz);
    br.castShadow = true;
    walnut.add(br);
  }
  const canopyLightMat = new THREE.MeshStandardMaterial({ color: 0x4f8431, roughness: 0.9 });
  for (const [ox, oy, oz, rad, light] of [
    [0.0, 6.2, 0.0, 3.1, false],
    [-2.0, 5.4, 1.0, 2.2, false],
    [1.9, 5.6, -0.8, 2.3, true],
    [0.6, 7.8, 0.6, 2.2, true],
    [-1.1, 7.4, -1.0, 2.1, true],
    [1.5, 4.9, 1.4, 1.9, false],
    [-1.6, 4.8, -1.5, 1.8, false],
  ]) {
    const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(rad, 1), light ? canopyLightMat : materials.c33WalnutLeaf);
    puff.scale.set(1.08, 0.9, 1.04);
    puff.position.set(ox, oy, oz);
    puff.castShadow = true;
    puff.receiveShadow = true;
    walnut.add(puff);
  }
  group.add(walnut);

  // Walkable terrace surfaces (open entry approach from ESE/South!)
  walkSurfaces.push(
    makeWalkQuad(
      [pt(-5.3, -6.5), pt(8.3, -6.5), pt(8.3, 9.3), pt(-5.3, 9.3)],
      () => floorY
    ),
    makeWalkQuad(
      [pt(-0.05, -4.85), pt(7.85, -4.85), pt(7.85, 4.25), pt(-0.05, 4.25)],
      () => gravelY
    )
  );

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 42.8,
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: -52.0,
      z: 117.5,
      lookX: -63.0,
      lookZ: 110.5,
      pitch: 0.04,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (borda rehabilitada en caliza miel, tejado crema-arena, balcones gemelos, espantabrujas y terraza plana Sur/Sureste con nogal)',
  };
}
