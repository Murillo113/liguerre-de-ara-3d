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
 * Adds a weathered pale silver-grey slate gable roof with dark timber eave rafters/fascia overhang.
 */
function addC34SlateGableRoof(group, obb, eaveY, pitchSlope, roofMat, gableMat, timberMat) {
  const eave = 0.50;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeH = Math.min(3.2, Math.max(1.4, obb.lenV * 0.5 * pitchSlope));

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.16);
  const a1 = pt(+halfL, -halfW, eaveY - 0.16);
  const b0 = pt(-halfL, +halfW, eaveY - 0.16);
  const b1 = pt(+halfL, +halfW, eaveY - 0.16);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.16);
  const roofU = (halfL * 2) / 3.0;
  const roofV = slopeLen / 2.2;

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

  // Subtle pale slate ridge cap
  const ridgeGeo = new THREE.CylinderGeometry(0.095, 0.095, halfL * 2 + 0.06, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMat = new THREE.MeshStandardMaterial({ color: 0xa2a7ab, roughness: 0.90 });
  const ridgeMesh = new THREE.Mesh(ridgeGeo, ridgeMat);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.03, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // Closed triangular gable end walls
  const gL = obb.lenU * 0.5 - 0.02;
  const gW = obb.lenV * 0.5;
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        ...pt(-gL, +gW, eaveY),
        ...pt(-gL, -gW, eaveY),
        ...pt(-gL, 0, eaveY + ridgeH),
        ...pt(+gL, -gW, eaveY),
        ...pt(+gL, +gW, eaveY),
        ...pt(+gL, 0, eaveY + ridgeH),
      ]),
      3
    )
  );
  gGeo.setAttribute(
    'uv',
    new THREE.BufferAttribute(
      new Float32Array([
        0, 0, (gW * 2) / 3.0, 0, gW / 3.0, ridgeH / 3.0,
        0, 0, (gW * 2) / 3.0, 0, gW / 3.0, ridgeH / 3.0,
      ]),
      2
    )
  );
  gGeo.computeVertexNormals();
  const gMat = gableMat.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(gGeo, gMat);
  gMesh.castShadow = true;
  gMesh.receiveShadow = true;
  group.add(gMesh);

  // Dark timber eave fascia & projecting gable verge rafters casting crisp overhang shadow
  const addBeam = (pA, pB, h, thick) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = vB.clone().sub(vA);
    const len = dir.length();
    if (len < 0.05) return;
    const horiz = Math.hypot(dir.x, dir.z);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, h, thick), timberMat);
    mesh.position.copy(vA).addScaledVector(dir, 0.5);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = Math.atan2(-dir.z, dir.x);
    mesh.rotation.z = Math.atan2(dir.y, horiz);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  for (const [endA, endB, endR] of [[a0, b0, r0], [a1, b1, r1]]) {
    addBeam([endA[0], endA[1] - 0.05, endA[2]], [endR[0], endR[1] - 0.05, endR[2]], 0.13, 0.10);
    addBeam([endB[0], endB[1] - 0.05, endB[2]], [endR[0], endR[1] - 0.05, endR[2]], 0.13, 0.10);
  }
  addBeam([a0[0], a0[1] - 0.06, a0[2]], [a1[0], a1[1] - 0.06, a1[2]], 0.12, 0.08);
  addBeam([b0[0], b0[1] - 0.06, b0[2]], [b1[0], b1[1] - 0.06, b1[2]], 0.12, 0.08);
  return ridgeH;
}

/**
 * Borda / Casa C-34 (22152B00500396):
 * pequeña borda tradicional de piedra gris-beige suave con cubierta de losa de pizarra
 * gris plateada envejecida a dos aguas, alero de madera oscura y portalón bajo en arco de piedra.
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
  const eaveY = maxG + 2.25;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c34Stone.map,
    bumpMap: materials.c34Stone.bumpMap,
    bumpScale: 0.12,
    roughness: 0.94,
    metalness: 0.01,
  });
  const archStoneMat = new THREE.MeshStandardMaterial({
    color: 0xa49e92,
    roughness: 0.92,
    metalness: 0.01,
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

  // Sun-bleached pale silver-grey slate gable roof aligned along e0 (SW-NE ridge)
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
  const ridgeH = addC34SlateGableRoof(group, obb, eaveY, 0.68, slateRoofMat, stoneMat, materials.darkTimber);

  // SW gable entrance facade (e1): low-spring arch, flush rustic stone surround, plank barn door & shelf
  if (mainFacadeInfo) {
    const fp1 = ext[1]; // [38.57, -120.87]
    const fp2 = ext[2]; // [34.69, -124.41]
    const fLen = Math.hypot(fp2[0] - fp1[0], fp2[1] - fp1[1]);
    const fPlacer = createFacadePlacer(fp1, fp2, (fp2[1] - fp1[1]) / fLen, -(fp2[0] - fp1[0]) / fLen, getElevation);
    const doorG = fPlacer.groundAtS(0.50);
    const dHolder = fPlacer.placeOnFacade(0.50, doorG, 0.02);

    const openW = 1.85;
    const halfW = openW * 0.5;
    const springY = 1.08;
    const archR = 0.92;

    // Dark recessed interior shadow inside arch
    const archShape = new THREE.Shape();
    archShape.moveTo(-halfW, 0);
    archShape.lineTo(-halfW, springY);
    archShape.absarc(0, springY, archR, Math.PI, 0, true);
    archShape.lineTo(halfW, 0);
    archShape.closePath();
    const archDark = new THREE.Mesh(
      new THREE.ExtrudeGeometry(archShape, { depth: 0.06, bevelEnabled: false, curveSegments: 18 }),
      materials.belfryDark
    );
    archDark.position.z = 0.0;
    dHolder.add(archDark);

    // Flush rustic stone arch surround ring (subtle depth = 0.06 m)
    const ringOuter = new THREE.Shape();
    ringOuter.moveTo(-(halfW + 0.19), 0);
    ringOuter.lineTo(-(halfW + 0.19), springY);
    ringOuter.absarc(0, springY, archR + 0.19, Math.PI, 0, true);
    ringOuter.lineTo(halfW + 0.19, 0);
    ringOuter.lineTo(halfW, 0);
    ringOuter.lineTo(halfW, springY);
    ringOuter.absarc(0, springY, archR, 0, Math.PI, false);
    ringOuter.lineTo(-halfW, 0);
    ringOuter.closePath();
    const ringMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(ringOuter, { depth: 0.06, bevelEnabled: false, curveSegments: 18 }),
      archStoneMat
    );
    ringMesh.position.z = 0.012;
    ringMesh.castShadow = false;
    ringMesh.receiveShadow = true;
    dHolder.add(ringMesh);

    // Weathered wooden plank barn door leaf on left side of doorway
    addBox(dHolder, 0.62, springY + 0.14, 0.055, materials.c02BarnDoor, -halfW - 0.34, (springY + 0.14) * 0.5, 0.055, true);
    addBox(dHolder, 0.58, 0.08, 0.075, materials.darkTimber, -halfW - 0.34, 0.32, 0.075);
    addBox(dHolder, 0.58, 0.08, 0.075, materials.darkTimber, -halfW - 0.34, 0.96, 0.075);

    // Subtle small potted shelf detail to the right of the arch
    const shX = halfW + 0.54;
    addBox(dHolder, 0.44, 0.05, 0.18, materials.c31SleeperWood, shX, 0.96, 0.09, true);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.12, 8), materials.c15PotClay);
    pot.position.set(shX - 0.08, 1.045, 0.10);
    dHolder.add(pot);
    const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), materials.c27IvyGreen);
    tuft.position.set(shX - 0.08, 1.15, 0.10);
    dHolder.add(tuft);

    mainFacadeInfo.decGroup.add(dHolder);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: eaveY + ridgeH + 0.3,
    lanternRefs: [],
    customFocus: {
      x: 31.5,
      z: -116.5,
      lookX: 38.0,
      lookZ: -124.5,
      pitch: 0.12,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (borda de piedra gris-beige suave, cubierta de pizarra plateada con alero de madera y portalón bajo en arco)',
  };
}
