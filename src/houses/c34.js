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

/**
 * Borda / Casa C-34 (22152B00500396):
 * pequeña borda tradicional de piedra gris-ocre con cubierta de losa de pizarra envejecida
 * a dos aguas y amplio portalón en arco de piedra en la fachada suroeste.
 */
export function buildHouseC34(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const part = b.parts[0];
  if (!part) return { walls: wallsMap, mainFacade: null, buildingMaxY: 0, lanternRefs: [] };

  registerCollisionPoly(collisionPolys, b.id, part);

  const ext = part.exterior;
  const elevs = ext.map(([x, z]) => getElevation(x, z));
  const minG = Math.min(...elevs);
  const maxG = Math.max(...elevs);
  const baseY = minG - 3.6;
  const eaveY = maxG + 2.55;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c34Stone.map,
    bumpMap: materials.c34Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.02,
  });
  const slateRoofMat = createRoofMaterial(materials.c34SlateRoof, 1.0, 1.0);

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
    const isFront = i === 1;
    const wallKey = `${part.id}_e${i}`;

    const mesh = new THREE.Mesh(buildWallQuad(p1, p2, baseY, eaveY, 3.0, false), stoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFront };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const overlay = new THREE.Mesh(
      buildWallQuad(p1, p2, midGroundY - 0.15, eaveY, 3.0, true),
      new THREE.MeshStandardMaterial({ visible: false })
    );
    overlay.position.set(nx * 0.04, 0, nz * 0.04);
    overlay.visible = false;
    overlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(overlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFront };
    group.add(decGroup);

    const info = {
      wallKey,
      label: isFront
        ? `Fachada principal (Suroeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: overlay,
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
    if (isFront) mainFacadeInfo = info;
  }

  // Pale weathered slate gable roof aligned along e0 (SW-NE ridge)
  const rp1 = ext[0]; // [43.83, -126.64] NE
  const rp2 = ext[1]; // [38.57, -120.87] SW
  const rLen = Math.hypot(rp1[0] - rp2[0], rp1[1] - rp2[1]);
  const ux = (rp1[0] - rp2[0]) / rLen; // SW -> NE
  const uz = (rp1[1] - rp2[1]) / rLen;
  const vx = uz;
  const vz = -ux;
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  for (const [px, pz] of ext) {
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
  addUnifiedGableRoof(group, obb, eaveY, 0.58, slateRoofMat, stoneMat, materials, 1, false);

  // SW gable entrance facade (e1): wide arched stone doorway + dark recess + plank door leaf on left
  if (mainFacadeInfo) {
    const fp1 = ext[1]; // [38.57, -120.87]
    const fp2 = ext[2]; // [34.69, -124.41]
    const fLen = Math.hypot(fp2[0] - fp1[0], fp2[1] - fp1[1]);
    const fPlacer = createFacadePlacer(fp1, fp2, (fp2[1] - fp1[1]) / fLen, -(fp2[0] - fp1[0]) / fLen, getElevation);
    const doorG = fPlacer.groundAtS(0.50);
    const dHolder = fPlacer.placeOnFacade(0.50, doorG, 0.02);

    const openW = 1.92;
    const halfW = openW * 0.5;
    const springY = 1.25;
    const archR = halfW * 0.96;

    // Dark recessed interior shadow inside arch
    const archShape = new THREE.Shape();
    archShape.moveTo(-halfW, 0);
    archShape.lineTo(-halfW, springY);
    archShape.absarc(0, springY, archR, Math.PI, 0, true);
    archShape.lineTo(halfW, 0);
    archShape.closePath();
    const archDark = new THREE.Mesh(
      new THREE.ExtrudeGeometry(archShape, { depth: 0.08, bevelEnabled: false, curveSegments: 16 }),
      materials.belfryDark
    );
    archDark.position.z = 0.0;
    dHolder.add(archDark);

    // Dressed stone voussoir ring around arch
    const vCount = 9;
    for (let k = 0; k < vCount; k++) {
      const ang = Math.PI - (k + 0.5) * (Math.PI / vCount);
      const rMid = archR + 0.14;
      const vxPos = Math.cos(ang) * rMid;
      const vyPos = springY + Math.sin(ang) * rMid;
      const vBlock = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.28, 0.14),
        materials.lintelStone
      );
      vBlock.position.set(vxPos, vyPos, 0.05);
      vBlock.rotation.z = ang - Math.PI * 0.5;
      vBlock.castShadow = true;
      dHolder.add(vBlock);
    }

    // Side stone jambs
    for (const sgn of [-1, 1]) {
      addBox(dHolder, 0.22, springY, 0.14, materials.lintelStone, sgn * (halfW + 0.11), springY * 0.5, 0.05, true);
    }

    // Weathered wooden plank door leaf tucked on left side of doorway
    addBox(dHolder, 0.62, springY + 0.12, 0.06, materials.c02BarnDoor, -halfW - 0.34, (springY + 0.12) * 0.5, 0.06, true);
    addBox(dHolder, 0.58, 0.10, 0.08, materials.darkTimber, -halfW - 0.34, 0.35, 0.085);
    addBox(dHolder, 0.58, 0.10, 0.08, materials.darkTimber, -halfW - 0.34, 1.05, 0.085);

    mainFacadeInfo.decGroup.add(dHolder);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: eaveY + 1.8,
    lanternRefs: [],
    customFocus: {
      x: 31.5,
      z: -116.5,
      lookX: 38.0,
      lookZ: -124.5,
      pitch: 0.12,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (borda de piedra gris-ocre, cubierta de losa de pizarra envejecida y portalón en arco)',
  };
}
