/**
 * Plantilla de ejemplo para modelar una nueva casa de Ligüerre de Ara en 3D.
 *
 * Pasos rápidos:
 * 1. Copia este archivo como `src/houses/cXX.js` (sustituyendo XX por el código, ej. `c07.js`).
 * 2. Renombra la función exportada a `buildHouseCXX`.
 * 3. Consulta las partes (`_part1`, `_part2`...) y la orientación en `public/data/village.json`.
 * 4. Registra la casa en `src/houses/index.js`.
 */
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

export function buildHouseTemplate(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  let buildingMaxY = -Infinity;

  // 1. Elige la parte principal que da a la calle y localiza su arista frontal
  const mainPart = b.parts[0];
  let frontIdx = 0;
  let longest = -1;
  for (let i = 0; i < mainPart.exterior.length; i++) {
    const p1 = mainPart.exterior[i];
    const p2 = mainPart.exterior[(i + 1) % mainPart.exterior.length];
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    if (len > longest) {
      longest = len;
      frontIdx = i;
    }
  }

  const fp1 = mainPart.exterior[frontIdx]; // derecha del observador
  const fp2 = mainPart.exterior[(frontIdx + 1) % mainPart.exterior.length]; // izquierda del observador
  const flen = Math.hypot(fp2[0] - fp1[0], fp2[1] - fp1[1]);
  const fnx = (fp2[1] - fp1[1]) / flen;
  const fnz = -(fp2[0] - fp1[0]) / flen;

  const leftG = getElevation(fp2[0], fp2[1]);
  const rightG = getElevation(fp1[0], fp1[1]);
  const eaveY = Math.max(leftG, rightG) + 8.8;

  // 2. Elige material de fachada y cubierta (o crea uno nuevo en src/textures.js)
  const wallPair = materials.stones[b.stoneVariant % materials.stones.length];
  const wallMat = new THREE.MeshStandardMaterial({
    map: wallPair.map,
    bumpMap: wallPair.bumpMap,
    bumpScale: 0.1,
    roughness: 0.92,
  });
  const roofMat = createRoofMaterial(materials.roofs[0], 1.0, 1.0);

  // 3. Levanta todas las partes del Catastro y registra colisiones
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const baseY = Math.min(...elevs) - 3.6;
    const wallTopY = part === mainPart ? eaveY : Math.min(eaveY - 0.5, Math.max(...elevs) + 0.35 + Math.max(1, part.floors) * 2.7);
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFront = part === mainPart && i === frontIdx;
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const mesh = new THREE.Mesh(buildWallQuad(p1, p2, baseY, wallTopY, 3.5, false), wallMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFront };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoOverlay = new THREE.Mesh(
        buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.5, true),
        new THREE.MeshStandardMaterial({ visible: false })
      );
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFront };
      group.add(decGroup);

      const info = {
        wallKey,
        label: isFront ? `Fachada principal · ${getCardinalLabel(nx, nz, edgeLen)}` : getCardinalLabel(nx, nz, edgeLen),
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
      wallsMap.set(wallKey, info);
      if (isFront) mainFacadeInfo = info;
    }

    if (part !== mainPart) {
      addFlatWingRoofCap(group, ext, wallTopY, roofMat, 3.4);
    }
  }

  // 4. Añade puerta, ventanas y balcones sobre la fachada principal (s = 0 izquierda -> 1 derecha)
  const { placeOnFacade, groundAtS } = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);
  const doorHolder = placeOnFacade(0.5, groundAtS(0.5), 0.04);
  addBox(doorHolder, 1.2, 2.2, 0.12, materials.oakDoor, 0, 1.0, 0.04, true);
  mainFacadeInfo.decGroup.add(doorHolder);

  // 5. Añade la cubierta unificada a dos aguas
  const ux = (fp1[0] - fp2[0]) / flen;
  const uz = (fp1[1] - fp2[1]) / flen;
  const vx = -fnx;
  const vz = -fnz;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [px, pz] of mainPart.exterior) {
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
    ux, uz, vx, vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  addUnifiedGableRoof(group, obb, eaveY, 0.44, roofMat, wallMat, materials, -1, false);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRef: null, // opcional: { glassMat, light } si tiene farol de pared
    customStyleLabel: 'Arquitectura real modelada en 3D',
  };
}
