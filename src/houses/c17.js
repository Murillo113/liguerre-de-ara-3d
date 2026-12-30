import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

/**
 * Builds a vertical wall quad whose top edge slopes smoothly between topY1 and topY2
 * so side cheek walls meet a mono-pitch roof with zero gaps.
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileMeters = 3.2, fullUV = false) {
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
  const maxU = fullUV ? 1.0 : len / tileMeters;
  const v1 = fullUV ? 1.0 : (topY1 - baseY) / tileMeters;
  const v2 = fullUV ? 1.0 : (topY2 - baseY) / tileMeters;
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Borda C-17 (C/ Única, nº 19): mampostería oscura de lajas horizontales de pizarra,
 * fachada Norte ciega hacia la plaza (sin cartel de prohibido aparcar), cubierta a un agua
 * de losa oscura vertiendo hacia la plaza y portón de madera envejecida en la cara Oeste.
 */
export function buildHouseC17(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  const part1 = b.parts[0];
  const ext = part1.exterior;
  const elevs = ext.map(([x, z]) => getElevation(x, z));
  const minGroundY = Math.min(...elevs);
  const baseY = minGroundY - 3.6;

  // Compute South-pointing slope axis perpendicular to North plaza wall e3: (43.47,-45.27) -> (52.73,-43.89)
  const nA = ext[3]; // (43.47, -45.27)
  const nB = ext[4]; // (52.73, -43.89)
  const nLen = Math.hypot(nB[0] - nA[0], nB[1] - nA[1]);
  const nOutX = (nB[1] - nA[1]) / nLen; // outward North (~+0.147)
  const nOutZ = -(nB[0] - nA[0]) / nLen; // outward North (~-0.989)
  const dirSX = -nOutX; // pointing South (upward slope)
  const dirSZ = -nOutZ;

  const projs = ext.map(([x, z]) => x * dirSX + z * dirSZ);
  const minProj = Math.min(...projs);
  const maxProj = Math.max(...projs);
  const northEaveY = 11.72;
  const southTopY = 12.68;
  const spanProj = Math.max(1e-6, maxProj - minProj);
  const topYAt = (x, z) => {
    const p = x * dirSX + z * dirSZ;
    const t = (p - minProj) / spanProj;
    return northEaveY + t * (southTopY - northEaveY);
  };

  const slateStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c17DarkSlateStone.map,
    bumpMap: materials.c17DarkSlateStone.bumpMap,
    bumpScale: 0.16,
    roughness: 0.94,
    metalness: 0.03,
  });
  const roofMat = createRoofMaterial(materials.c17DarkRoofSlate, 1.0, 1.0);
  roofMat.side = THREE.DoubleSide;

  registerCollisionPoly(collisionPolys, b.id, part1);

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
    const ty1 = topYAt(p1[0], p1[1]);
    const ty2 = topYAt(p2[0], p2[1]);
    const isMain = i === 3;
    const wallKey = `${part1.id}_e${i}`;

    const wGeo = buildSlopedWallQuad(p1, p2, baseY, ty1, ty2, 3.0, false);
    const mesh = new THREE.Mesh(wGeo, slateStoneMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildSlopedWallQuad(p1, p2, midGroundY - 0.15, ty1, ty2, 3.0, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    // Modest weathered rustic barn door on West street wall (e2, facing Calle Única)
    if (i === 2) {
      const wPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
      const dG = wPlacer.groundAtS(0.5);
      const dH = wPlacer.placeOnFacade(0.5, dG, 0.03);
      addBox(dH, 1.54, 0.18, 0.14, materials.darkTimber, 0, 2.15, 0.05, true);
      addBox(dH, 1.35, 2.1, 0.07, materials.c17BarnWood, 0, 1.05, 0.03, true);
      decGroup.add(dH);
    }

    const info = {
      wallKey,
      label: isMain
        ? `Fachada principal (Norte) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: (ty1 + ty2) * 0.5 - (midGroundY - 0.15),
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

  // Mono-pitch dark slate roof slab sloping North toward plaza with overhangs on N, W, S
  const ux = (nB[0] - nA[0]) / nLen; // West -> East
  const uz = (nB[1] - nA[1]) / nLen;
  let minU = Infinity, maxU = -Infinity;
  for (const [px, pz] of ext) {
    const u = px * ux + pz * uz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
  }
  const u0 = minU - 0.34; // West overhang
  const u1 = maxU + 0.08; // tucks cleanly against C-20 West wall
  const s0 = minProj - 0.36; // North plaza eave overhang
  const s1 = maxProj + 0.32; // South rear overhang
  const ptRoof = (u, s) => {
    const x = u * ux + s * dirSX;
    const z = u * uz + s * dirSZ;
    const y = topYAt(x, z) + 0.05;
    return [x, y, z];
  };

  const cNW = ptRoof(u0, s0);
  const cNE = ptRoof(u1, s0);
  const cSE = ptRoof(u1, s1);
  const cSW = ptRoof(u0, s1);
  const roofW = u1 - u0;
  const roofD = s1 - s0;
  const rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [...cNW, ...cSW, ...cSE, ...cNW, ...cSE, ...cNE],
      3
    )
  );
  rGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [0, 0, 0, roofD / 2.4, roofW / 2.8, roofD / 2.4, 0, 0, roofW / 2.8, roofD / 2.4, roofW / 2.8, 0],
      2
    )
  );
  rGeo.computeVertexNormals();
  const rMesh = new THREE.Mesh(rGeo, roofMat);
  rMesh.castShadow = true;
  rMesh.receiveShadow = true;
  group.add(rMesh);

  // Subtle dark timber fascia / eave lip along North plaza edge
  const fMidX = (cNW[0] + cNE[0]) * 0.5;
  const fMidZ = (cNW[2] + cNE[2]) * 0.5;
  const fMidY = (cNW[1] + cNE[1]) * 0.5 - 0.09;
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(roofW, 0.16, 0.1), materials.darkTimber);
  fascia.position.set(fMidX, fMidY, fMidZ);
  fascia.rotation.y = Math.atan2(-uz, ux);
  group.add(fascia);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 12.9,
    customFocus: {
      x: 46.5,
      z: -53.8,
      lookX: 48.2,
      lookZ: -44.2,
      pitch: 0.05,
    },
    customStyleLabel: 'Arquitectura real modelada en 3D (borda de mampostería oscura de pizarra y cubierta a un agua)',
  };
}
