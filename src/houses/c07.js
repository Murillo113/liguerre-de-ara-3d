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
 * Builds a vertical wall quad whose top edge slopes linearly from topY1 to topY2.
 */
function buildSlopedWallSegment(p1, p2, baseY, topY1, topY2, tileMeters = 3.2, fullUV = false, u1 = 1, u2 = 0) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const maxU = len / tileMeters;
  const v1 = (topY1 - baseY) / tileMeters;
  const v2 = (topY2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    x1, baseY, z1,
    x1, topY1, z1,
    x2, topY2, z2,
    x1, baseY, z1,
    x2, topY2, z2,
    x2, baseY, z2,
  ]);
  const uvs = fullUV
    ? new Float32Array([u1, 0, u1, 1, u2, 1, u1, 0, u2, 1, u2, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a vertical wall geometry fitted beneath a symmetric gable roof ridge at vMid,
 * splitting cleanly at the peak whenever an edge crosses the ridge line.
 */
function buildRoofFittedWall(p1, p2, baseY, lv1, lv2, vMid, roofYFn, tileMeters = 3.2, fullUV = false) {
  const crossesRidge = (lv1 - vMid) * (lv2 - vMid) < -1e-6;
  if (!crossesRidge) {
    return buildSlopedWallSegment(p1, p2, baseY, roofYFn(lv1), roofYFn(lv2), tileMeters, fullUV, 1, 0);
  }
  const t = (vMid - lv1) / (lv2 - lv1);
  const pm = [p1[0] + (p2[0] - p1[0]) * t, p1[1] + (p2[1] - p1[1]) * t];
  const ym = roofYFn(vMid);
  const y1 = roofYFn(lv1);
  const y2 = roofYFn(lv2);

  const l1 = Math.hypot(pm[0] - p1[0], pm[1] - p1[1]);
  const l2 = Math.hypot(p2[0] - pm[0], p2[1] - pm[1]);
  const lenTot = l1 + l2;
  const um = fullUV ? 1 - t : l1 / tileMeters;
  const uEnd = fullUV ? 0 : lenTot / tileMeters;
  const uStart = fullUV ? 1 : 0;

  const v1t = fullUV ? 1 : (y1 - baseY) / tileMeters;
  const vmt = fullUV ? 1 : (ym - baseY) / tileMeters;
  const v2t = fullUV ? 1 : (y2 - baseY) / tileMeters;

  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    p1[0], baseY, p1[1], p1[0], y1, p1[1], pm[0], ym, pm[1],
    p1[0], baseY, p1[1], pm[0], ym, pm[1], pm[0], baseY, pm[1],
    pm[0], baseY, pm[1], pm[0], ym, pm[1], p2[0], y2, p2[1],
    pm[0], baseY, pm[1], p2[0], y2, p2[1], p2[0], baseY, p2[1],
  ]);
  const uvs = new Float32Array([
    uStart, 0, uStart, v1t, um, vmt,
    uStart, 0, um, vmt, um, 0,
    um, 0, um, vmt, uEnd, v2t,
    um, 0, uEnd, v2t, uEnd, 0,
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a tall recessed French balcony bay with deep stone reveal, bold pale cut-stone
 * lintel & sill, warm chestnut double doors, and flush wrought-iron antepecho with ring band.
 */
function addFrenchBalconyBay(holder, w, h, recessD, materials) {
  const frameT = 0.14;
  // Darkened stone reveal box giving deep shadow pocket without cutting wall triangles
  const revealCheekMat = new THREE.MeshStandardMaterial({ color: 0x6e6a61, roughness: 0.94 });
  addBox(holder, w, h, 0.04, materials.c07WarmTimber, 0, 0, 0.015);
  // Warm chestnut double French casement doors with dark glass panes
  const paneW = (w - 0.24) * 0.5;
  const paneH = h - 0.34;
  addBox(holder, paneW, paneH, 0.03, materials.darkGlass, -paneW * 0.5 - 0.03, 0.02, 0.038);
  addBox(holder, paneW, paneH, 0.03, materials.darkGlass, paneW * 0.5 + 0.03, 0.02, 0.038);
  // Center vertical mullion & horizontal transom bars
  addBox(holder, 0.055, h - 0.10, 0.05, materials.c07WarmTimber, 0, 0, 0.048);
  for (const ty of [-0.36, 0.24, 0.62]) {
    addBox(holder, w - 0.14, 0.045, 0.045, materials.c07WarmTimber, 0, ty, 0.048);
  }

  // Deep reveal cheeks & soffit
  addBox(holder, 0.09, h, recessD, revealCheekMat, -w * 0.5 - 0.01, 0, recessD * 0.5, true);
  addBox(holder, 0.09, h, recessD, revealCheekMat, w * 0.5 + 0.01, 0, recessD * 0.5, true);
  addBox(holder, w + 0.12, 0.09, recessD, revealCheekMat, 0, h * 0.5 + 0.01, recessD * 0.5, true);

  // Bold pale dressed limestone lintel & projecting sill
  addBox(holder, w + 0.34, 0.22, 0.16, materials.c07WhiteStone, 0, h * 0.5 + 0.11, recessD * 0.45 + 0.04, true);
  addBox(holder, w + 0.16, 0.09, 0.18, materials.c07WhiteStone, 0, -h * 0.5 - 0.045, recessD * 0.45 + 0.05, true);

  // Flush dark wrought-iron safety railing (antepecho) with ring band
  const railH = Math.min(0.84, h * 0.42);
  const rBot = -h * 0.5 + 0.03;
  const rTop = rBot + railH;
  const rMid = rTop - 0.18;
  const rz = recessD - 0.035;
  addBox(holder, w - frameT * 0.15, 0.032, 0.032, materials.iron, 0, rTop, rz);
  addBox(holder, w - frameT * 0.15, 0.026, 0.026, materials.iron, 0, rMid, rz);
  addBox(holder, w - frameT * 0.15, 0.028, 0.028, materials.iron, 0, rBot, rz);

  const spindles = 6;
  for (let i = 0; i < spindles; i++) {
    const sx = -(w * 0.5 - 0.09) + (i / (spindles - 1)) * (w - 0.18);
    addBox(holder, 0.022, railH, 0.022, materials.iron, sx, (rBot + rTop) * 0.5, rz);
  }
  const ringGeo = new THREE.TorusGeometry(0.056, 0.010, 6, 12);
  for (let i = 0; i < spindles - 1; i++) {
    const rx = -(w * 0.5 - 0.09) + ((i + 0.5) / (spindles - 1)) * (w - 0.18);
    const ring = new THREE.Mesh(ringGeo, materials.iron);
    ring.position.set(rx, (rTop + rMid) * 0.5, rz);
    holder.add(ring);
  }
}

/**
 * Adds a modest secondary Pyrenean window (pale lintel/sill + chestnut frame + dark glass).
 */
function addSecondaryWindow(holder, w, h, materials) {
  addBox(holder, w, h, 0.05, materials.darkGlass, 0, 0, 0.02);
  addBox(holder, w + 0.08, 0.07, 0.08, materials.c07WarmTimber, 0, h * 0.5 - 0.02, 0.04);
  addBox(holder, w + 0.08, 0.07, 0.08, materials.c07WarmTimber, 0, -h * 0.5 + 0.02, 0.04);
  addBox(holder, 0.07, h, 0.08, materials.c07WarmTimber, -w * 0.5 + 0.02, 0, 0.04);
  addBox(holder, 0.07, h, 0.08, materials.c07WarmTimber, w * 0.5 - 0.02, 0, 0.04);
  addBox(holder, w + 0.26, 0.14, 0.14, materials.c07WhiteStone, 0, h * 0.5 + 0.07, 0.06, true);
  addBox(holder, w + 0.14, 0.08, 0.15, materials.c07WhiteStone, 0, -h * 0.5 - 0.04, 0.065, true);
}

/**
 * Adds a solid dark fascia / bargeboard strip between two world-space [x, y, z] endpoints.
 */
function addVergeStrip(parent, a, b, thick, depth, mat) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz);
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, depth, thick), mat);
  m.position.set((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, (a[2] + b[2]) * 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), new THREE.Vector3(dx, dy, dz).normalize());
  m.castShadow = true;
  parent.add(m);
}

/**
 * Casa C-07 (C/ Única, nº 24, ref. 0367202YN4060N, año 1894):
 * mampostería pirenaica clara, cubierta unificada de losa sobre los cuerpos centrales (part2+part3)
 * con 16 canecillos de madera, portada en arco de medio punto con dovelas claras y clave,
 * tres balconeras en planta primera y balcón remetido + ventana enmarcada en blanco en planta segunda,
 * farol de forja ornamental, sillares en esquina NO, bajante metálica galvanizada con base de fundición
 * y fachada Oeste ciega con parche antiguo de revoco junto a C-01.
 */
export function buildHouseC07(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  const part2 = b.parts.find((p) => p.id.endsWith('_part2')) || b.parts[0];
  const part3 = b.parts.find((p) => p.id.endsWith('_part3')) || b.parts[0];
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));

  // Anchor local orthonormal frame on part3 North street facade (e3: [15.24,12.95] -> [22.49,16.48])
  const fp1 = part3.exterior[3]; // viewer RIGHT (West, near C-01)
  const fp2 = part3.exterior[0]; // viewer LEFT (East)
  const fdx = fp2[0] - fp1[0];
  const fdz = fp2[1] - fp1[1];
  const flen = Math.hypot(fdx, fdz);
  const ux = fdx / flen; // +u West -> East
  const uz = fdz / flen;
  const fnx = fdz / flen; // +v outward NNE toward street 2C (+0.44, -0.90)
  const fnz = -fdx / flen;
  const cx = (fp1[0] + fp2[0]) * 0.5;
  const cz = (fp1[1] + fp2[1]) * 0.5;

  const toLocal = (x, z) => [(x - cx) * ux + (z - cz) * uz, (x - cx) * fnx + (z - cz) * fnz];
  const toWorld = (u, v) => [cx + u * ux + v * fnx, cz + u * uz + v * fnz];

  const rightG = getElevation(fp1[0], fp1[1]);
  const leftG = getElevation(fp2[0], fp2[1]);
  const baseRefY = (leftG + rightG) * 0.5;

  // Unified 3-story pitched gable profile over part2 + part3 (no generic 4F tower box)
  const eaveY = Math.max(rightG, leftG) + 9.25;
  const vMid = -4.40;
  const halfSpanV = 4.40;
  const ridgeH = 2.45;
  const roofY = (v) => eaveY + ridgeH * (1 - Math.abs(v - vMid) / halfSpanV);
  const part1EaveY = eaveY - 0.40;
  const part4EaveY = Math.max(getElevation(22.49, 16.48), getElevation(29.51, 20.19)) + 6.15;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c07Stone.map,
    bumpMap: materials.c07Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const slateRoofMat = createRoofMaterial(materials.c27LosaRoof, 1.0, 1.0);
  slateRoofMat.side = THREE.DoubleSide;

  // Register collisions for all 4 Catastro parts
  for (const part of b.parts) registerCollisionPoly(collisionPolys, b.id, part);

  // --- 1. WALLS FOR ALL 4 PARTS (part2+part3 roof-fitted, part1 & part4 flat-capped wings) ---
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;
    const isMainBlock = part === part2 || part === part3;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const baseY = Math.min(...elevs) - 3.6;
    const wingTopY = part === part1 ? part1EaveY : part === part4 ? part4EaveY : eaveY;
    if (isMainBlock) {
      if (eaveY + ridgeH > buildingMaxY) buildingMaxY = eaveY + ridgeH;
    } else if (wingTopY > buildingMaxY) {
      buildingMaxY = wingTopY;
    }

    for (let i = 0; i < ext.length; i++) {
      // Skip shared internal seam between part2 (e0) and part3 (e1)
      if ((part === part3 && i === 1) || (part === part2 && i === 0)) continue;

      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);
      const isMain = part === part3 && i === 3;
      const wallKey = `${part.id}_e${i}`;

      let wGeo;
      let photoGeo;
      let wallHeightEst;
      if (isMainBlock) {
        const [, lv1] = toLocal(p1[0], p1[1]);
        const [, lv2] = toLocal(p2[0], p2[1]);
        wGeo = buildRoofFittedWall(p1, p2, baseY, lv1, lv2, vMid, roofY, 3.2, false);
        photoGeo = buildRoofFittedWall(p1, p2, midGroundY - 0.15, lv1, lv2, vMid, roofY, 3.2, true);
        wallHeightEst = (roofY(lv1) + roofY(lv2)) * 0.5 - (midGroundY - 0.15);
      } else {
        wGeo = buildWallQuad(p1, p2, baseY, wingTopY, 3.2, false);
        photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wingTopY, 3.2, true);
        wallHeightEst = wingTopY - (midGroundY - 0.15);
      }

      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
      group.add(mesh);
      clickableMeshes.push(mesh);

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
        label: isMain
          ? `Fachada principal (Norte) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: wallHeightEst,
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

      // Secondary windows ONLY on exposed non-seam exterior walls of part1 & part4 (West gable stays BLIND)
      const isPart1Exposed = part === part1 && [0, 2, 8, 9].includes(i) && edgeLen >= 4.5;
      const isPart4Exposed = part === part4 && [4, 5].includes(i) && edgeLen >= 4.5;
      if (isPart1Exposed || isPart4Exposed) {
        const placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const bays = edgeLen > 7.0 ? [0.28, 0.72] : [0.5];
        const maxFloors = part === part4 ? 1 : 2;
        for (let fl = 0; fl < maxFloors; fl++) {
          const wy = midGroundY + 2.75 + fl * 2.95;
          if (wy + 0.85 > wingTopY - 0.35) continue;
          for (const s of bays) {
            const wh = placer.placeOnFacade(s, wy, 0.02);
            addSecondaryWindow(wh, 0.86, 1.12, materials);
            decGroup.add(wh);
          }
        }
      }
    }

    // Subtle weathered lime-render patch low on rear half of blind West gable wall (part2 e8)
    if (part === part2) {
      const weInfo = wallsMap.get(`${part2.id}_e8`);
      if (weInfo) {
        const p1 = ext[8]; // [11.52, 19.23] rear
        const p2 = ext[0]; // [13.91, 15.19] front
        const wPlacer = createFacadePlacer(p1, p2, weInfo.nx, weInfo.nz, getElevation);
        const gRear = wPlacer.groundAtS(0.72);
        const patchH = 2.1;
        const pHold = wPlacer.placeOnFacade(0.72, gRear - 0.15 + patchH * 0.5, 0.022);
        addBox(pHold, 2.3, patchH, 0.035, materials.c07OldPlasterPatch, 0, 0, 0, false, true);
        weInfo.decGroup.add(pHold);
      }
    }
  }

  // Flat-pitched slate wing caps for part1 (3F rear SW) and part4 (2F East)
  addFlatWingRoofCap(group, part1.exterior, part1EaveY, slateRoofMat, materials, 1.55);
  if (part4) addFlatWingRoofCap(group, part4.exterior, part4EaveY, slateRoofMat, materials, 1.45);

  // --- 2. UNIFIED TAPERED SLATE GABLE ROOF OVER part2 + part3 ---
  const vFront = 0.55;
  const vBack = -9.15;
  const tOfV = (v) => (v - vFront) / (vBack - vFront);
  const uWest = (v) => -4.20 + (-4.82 - -4.20) * tOfV(v);
  const uEast = (v) => 4.38 + (5.70 - 4.38) * tOfV(v);
  const pt3 = (u, v, yOff = 0) => {
    const [wx, wz] = toWorld(u, v);
    return [wx, roofY(v) + yOff, wz];
  };

  const wFront = pt3(uWest(vFront), vFront, 0.04);
  const eFront = pt3(uEast(vFront), vFront, 0.04);
  const wMid = pt3(uWest(vMid), vMid, 0.04);
  const eMid = pt3(uEast(vMid), vMid, 0.04);
  const wBack = pt3(uWest(vBack), vBack, 0.04);
  const eBack = pt3(uEast(vBack), vBack, 0.04);

  const avgSpanU = (uEast(vMid) - uWest(vMid)) / 3.0;
  const fSlopeV = Math.hypot(vFront - vMid, ridgeH + (eaveY - roofY(vFront))) / 2.4;
  const bSlopeV = Math.hypot(vMid - vBack, ridgeH + (eaveY - roofY(vBack))) / 2.4;

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([
      // Front slope (vMid -> vFront)
      ...wMid, ...eMid, ...eFront,
      ...wMid, ...eFront, ...wFront,
      // Rear slope (vMid -> vBack)
      ...eMid, ...wMid, ...wBack,
      ...eMid, ...wBack, ...eBack,
    ], 3)
  );
  roofGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([
      0, 0, avgSpanU, 0, avgSpanU, fSlopeV,
      0, 0, avgSpanU, fSlopeV, 0, fSlopeV,
      0, 0, avgSpanU, 0, avgSpanU, bSlopeV,
      0, 0, avgSpanU, bSlopeV, 0, bSlopeV,
    ], 2)
  );
  roofGeo.computeVertexNormals();
  const roofMesh = new THREE.Mesh(roofGeo, slateRoofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Dark ridge cap beam along vMid
  const rLen = Math.hypot(eMid[0] - wMid[0], eMid[2] - wMid[2]);
  const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, rLen + 0.12, 8), materials.darkTimber);
  ridgeCap.rotation.z = Math.PI * 0.5;
  ridgeCap.rotation.y = Math.atan2(-uz, ux);
  ridgeCap.position.set((wMid[0] + eMid[0]) * 0.5, roofY(vMid) + 0.08, (wMid[2] + eMid[2]) * 0.5);
  ridgeCap.castShadow = true;
  group.add(ridgeCap);

  // Dark timber fascia / bargeboards along West & East verges
  addVergeStrip(group, wFront, wMid, 0.10, 0.16, materials.darkTimber);
  addVergeStrip(group, wMid, wBack, 0.10, 0.16, materials.darkTimber);
  addVergeStrip(group, eFront, eMid, 0.10, 0.16, materials.darkTimber);
  addVergeStrip(group, eMid, eBack, 0.10, 0.16, materials.darkTimber);

  // Rustic stone Pyrenean chimney on rear slope around (u=+1.8, v=-5.8)
  const [chX, chZ] = toWorld(1.8, -5.8);
  const chBaseY = roofY(-5.8) - 0.35;
  const chGrp = new THREE.Group();
  chGrp.position.set(chX, chBaseY, chZ);
  chGrp.rotation.y = Math.atan2(-uz, ux);
  addBox(chGrp, 0.72, 1.35, 0.62, stoneMat, 0, 0.675, 0, true, true);
  addBox(chGrp, 0.88, 0.11, 0.78, slateRoofMat, 0, 1.40, 0, true, true);
  group.add(chGrp);

  // Timber eaves soffit & 16 projecting dark timber rafter tails (canecillos) under North overhang
  const frontRotY = Math.atan2(fnx, fnz);
  const [sfX, sfZ] = toWorld(0.08, 0.28);
  const soffit = new THREE.Mesh(new THREE.BoxGeometry(8.56, 0.07, 0.56), materials.darkTimber);
  soffit.position.set(sfX, eaveY - 0.06, sfZ);
  soffit.rotation.y = frontRotY;
  soffit.receiveShadow = true;
  group.add(soffit);

  for (let i = 0; i < 16; i++) {
    const u = -3.90 + (i / 15) * 7.80;
    const [rx, rz] = toWorld(u, 0.28);
    const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.58), materials.darkTimber);
    rafter.position.set(rx, eaveY - 0.18, rz);
    rafter.rotation.y = frontRotY;
    rafter.castShadow = true;
    group.add(rafter);
  }

  // --- 3. EXACT NORTH STREET FACADE (part3 e3) DETAILS ---
  const frontDec = mainFacadeInfo.decGroup;
  const placer = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);

  // 3a. Alternating pale limestone corner quoins (sillares) at NW corner (s = 0.985)
  const quoinH = 0.34;
  const quoinCourses = Math.floor((eaveY - 0.35 - (rightG - 0.4)) / quoinH);
  for (let k = 0; k < quoinCourses; k++) {
    const qy = rightG - 0.4 + k * quoinH + quoinH * 0.5;
    const even = k % 2 === 0;
    const wN = even ? 0.42 : 0.24;
    const dW = even ? 0.24 : 0.38;
    const qh = placer.placeOnFacade(0.985, qy, 0.015);
    addBox(qh, wN, quoinH - 0.03, 0.06, materials.c07WhiteStone, (0.42 - wN) * 0.5 - 0.06, 0, 0.025, true);
    addBox(qh, 0.06, quoinH - 0.03, dW, materials.c07WhiteStone, 0.14, 0, -dW * 0.5 + 0.04, true);
    frontDec.add(qh);
  }

  // 3b. Ground floor arched wooden doorway (s = 0.19) with pale voussoir arch & keystone
  {
    const dG = placer.groundAtS(0.19);
    const dW = 1.38;
    const dR = dW * 0.5;
    const dStraight = 1.32;
    const dH = placer.placeOnFacade(0.19, dG, 0.0);

    // Arched door slab buried -0.30 m into street grade
    const doorShape = new THREE.Shape();
    doorShape.moveTo(-dR, -0.30);
    doorShape.lineTo(dR, -0.30);
    doorShape.lineTo(dR, dStraight);
    doorShape.absarc(0, dStraight, dR, 0, Math.PI, false);
    doorShape.closePath();
    const doorGeo = new THREE.ExtrudeGeometry(doorShape, { depth: 0.08, bevelEnabled: false, curveSegments: 16 });
    const dUv = doorGeo.attributes.uv;
    for (let i = 0; i < dUv.count; i++) dUv.setXY(i, dUv.getX(i) / 1.4, dUv.getY(i) / 2.2);
    dUv.needsUpdate = true;
    const doorMesh = new THREE.Mesh(doorGeo, materials.c07WarmTimber);
    doorMesh.position.z = -0.02;
    doorMesh.receiveShadow = true;
    dH.add(doorMesh);

    // Dark recessed cheek shadow ring
    const revealShape = new THREE.Shape();
    revealShape.moveTo(-(dR + 0.05), -0.30);
    revealShape.lineTo(dR + 0.05, -0.30);
    revealShape.lineTo(dR + 0.05, dStraight);
    revealShape.absarc(0, dStraight, dR + 0.05, 0, Math.PI, false);
    revealShape.closePath();
    revealShape.holes.push(doorShape);
    const revealMesh = new THREE.Mesh(
      new THREE.ExtrudeGeometry(revealShape, { depth: 0.14, bevelEnabled: false, curveSegments: 16 }),
      new THREE.MeshStandardMaterial({ color: 0x4b4740, roughness: 0.94 })
    );
    revealMesh.position.z = -0.02;
    dH.add(revealMesh);

    // Pale limestone voussoir arch ring & jamb blocks
    const archOuter = new THREE.Shape();
    archOuter.moveTo(-(dR + 0.22), -0.30);
    archOuter.lineTo(dR + 0.22, -0.30);
    archOuter.lineTo(dR + 0.22, dStraight);
    archOuter.absarc(0, dStraight, dR + 0.22, 0, Math.PI, false);
    archOuter.closePath();
    const archHole = new THREE.Path();
    archHole.moveTo(-dR, -0.30);
    archHole.lineTo(dR, -0.30);
    archHole.lineTo(dR, dStraight);
    archHole.absarc(0, dStraight, dR, 0, Math.PI, false);
    archHole.closePath();
    archOuter.holes.push(archHole);
    const archRing = new THREE.Mesh(
      new THREE.ExtrudeGeometry(archOuter, { depth: 0.11, bevelEnabled: false, curveSegments: 18 }),
      materials.c07WhiteStone
    );
    archRing.position.z = 0.01;
    archRing.castShadow = true;
    archRing.receiveShadow = true;
    dH.add(archRing);

    // Slightly proud carved keystone (clave) at top center
    addBox(dH, 0.24, 0.30, 0.15, materials.c07WhiteStone, 0, dStraight + dR + 0.11, 0.08, true);
    frontDec.add(dH);
  }

  // 3c. Small recessed dark arched peep-window (s = 0.57)
  {
    const pG = placer.groundAtS(0.57);
    const pH = placer.placeOnFacade(0.57, pG + 2.05, 0.02);
    const pr = 0.21;
    const pRect = 0.41;
    const hole = new THREE.Path();
    hole.moveTo(-pr, -pRect * 0.5);
    hole.lineTo(pr, -pRect * 0.5);
    hole.lineTo(pr, pRect * 0.5);
    hole.absarc(0, pRect * 0.5, pr, 0, Math.PI, false);
    hole.closePath();
    const trimShape = new THREE.Shape();
    trimShape.moveTo(-(pr + 0.09), -pRect * 0.5 - 0.06);
    trimShape.lineTo(pr + 0.09, -pRect * 0.5 - 0.06);
    trimShape.lineTo(pr + 0.09, pRect * 0.5);
    trimShape.absarc(0, pRect * 0.5, pr + 0.09, 0, Math.PI, false);
    trimShape.closePath();
    trimShape.holes.push(hole);
    const trim = new THREE.Mesh(
      new THREE.ExtrudeGeometry(trimShape, { depth: 0.09, bevelEnabled: false, curveSegments: 12 }),
      materials.c07WhiteStone
    );
    trim.castShadow = true;
    pH.add(trim);
    const darkIn = new THREE.Mesh(new THREE.ShapeGeometry(hole, 12), materials.belfryDark);
    darkIn.position.z = 0.03;
    pH.add(darkIn);
    frontDec.add(pH);
  }

  // 3d. First floor: THREE tall recessed French balcony windows (s = 0.18, 0.45, 0.72)
  for (const s of [0.18, 0.45, 0.72]) {
    const bay = placer.placeOnFacade(s, baseRefY + 4.35, 0.01);
    addFrenchBalconyBay(bay, 1.12, 2.05, 0.22, materials);
    frontDec.add(bay);
  }

  // 3e. Second floor: Left white-framed window (s = 0.19), blank center, Right deep balcony (s = 0.72)
  {
    const wH = placer.placeOnFacade(0.19, baseRefY + 7.20, 0.015);
    const ww = 0.90;
    const wh = 1.16;
    const ft = 0.15;
    addBox(wH, ww, wh, 0.04, materials.darkGlass, 0, 0, 0.02);
    addBox(wH, ww - 0.08, 0.045, 0.05, materials.c07WarmTimber, 0, 0.04, 0.042);
    addBox(wH, 0.045, wh - 0.08, 0.05, materials.c07WarmTimber, 0, 0, 0.042);
    // Bold 4-sided pale-white cut-stone surround
    addBox(wH, ww + ft * 2, ft, 0.11, materials.c07WhiteStone, 0, wh * 0.5 + ft * 0.5, 0.06, true);
    addBox(wH, ww + ft * 2 + 0.08, ft, 0.16, materials.c07WhiteStone, 0, -wh * 0.5 - ft * 0.5, 0.08, true);
    addBox(wH, ft, wh, 0.11, materials.c07WhiteStone, -ww * 0.5 - ft * 0.5, 0, 0.06, true);
    addBox(wH, ft, wh, 0.11, materials.c07WhiteStone, ww * 0.5 + ft * 0.5, 0, 0.06, true);
    frontDec.add(wH);
  }
  {
    const rBay = placer.placeOnFacade(0.72, baseRefY + 7.35, 0.01);
    addFrenchBalconyBay(rBay, 1.16, 2.02, 0.26, materials);
    frontDec.add(rBay);
  }

  // 3f. Ornate vintage wrought-iron wall lantern (s = 0.28, y = baseRefY + 4.45)
  {
    const lHold = placer.placeOnFacade(0.28, baseRefY + 4.45, 0.02);
    // Wall plate + projecting arm angling outward & slightly left
    addBox(lHold, 0.08, 0.44, 0.04, materials.iron, 0, 0, 0.02);
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.78), materials.iron);
    arm.position.set(-0.12, 0.14, 0.36);
    arm.rotation.y = -0.28;
    arm.castShadow = true;
    lHold.add(arm);
    // Scrolled diagonal bracket brace
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.024, 0.62), materials.iron);
    brace.position.set(-0.08, -0.02, 0.24);
    brace.rotation.set(-0.55, -0.28, 0);
    lHold.add(brace);
    const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.013, 6, 12), materials.iron);
    scroll.position.set(-0.06, 0.01, 0.22);
    scroll.rotation.y = Math.PI * 0.5 - 0.28;
    lHold.add(scroll);

    // Hexagonal lantern head
    const lx = -0.22;
    const ly = 0.12;
    const lz = 0.72;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 6), materials.iron);
    cap.position.set(lx, ly + 0.26, lz);
    lHold.add(cap);
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xfff0d0,
      emissive: 0xffb858,
      emissiveIntensity: 0.18,
      roughness: 0.28,
      metalness: 0.05,
    });
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.10, 0.28, 6), glassMat);
    glass.position.set(lx, ly + 0.06, lz);
    lHold.add(glass);
    const botCup = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.10, 6), materials.iron);
    botCup.rotation.x = Math.PI;
    botCup.position.set(lx, ly - 0.12, lz);
    lHold.add(botCup);

    const ptLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.6);
    ptLight.position.set(lx, ly + 0.04, lz);
    lHold.add(ptLight);
    lanternRefs.push({ glassMat, light: ptLight });
    frontDec.add(lHold);
  }

  // 3g. Galvanized eaves gutter & vertical downspout with black cast-iron lower boot (s = 0.93)
  {
    const galvMat = new THREE.MeshStandardMaterial({ color: 0xa8b0b6, roughness: 0.42, metalness: 0.55 });
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x1e2022, roughness: 0.58, metalness: 0.62 });

    const gHold = placer.placeOnFacade(0.5, eaveY - 0.16, 0.52);
    const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, flen + 0.30, 8), galvMat);
    gutter.rotation.z = Math.PI * 0.5;
    gutter.castShadow = true;
    gHold.add(gutter);
    frontDec.add(gHold);

    const dsG = placer.groundAtS(0.93);
    const dsTopY = eaveY - 0.18;
    const bootTopY = dsG + 1.65;
    const dsHold = placer.placeOnFacade(0.93, 0, 0.11);

    // Swan-neck offset connecting eave gutter to facade pipe
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.42), galvMat);
    neck.position.set(0, dsTopY - 0.06, 0.21);
    dsHold.add(neck);

    const upperLen = Math.max(0.5, dsTopY - bootTopY);
    const upperPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, upperLen, 8), galvMat);
    upperPipe.position.set(0, bootTopY + upperLen * 0.5, 0);
    upperPipe.castShadow = true;
    dsHold.add(upperPipe);

    const bootLen = bootTopY - (dsG - 0.35);
    const bootPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.060, bootLen, 8), bootMat);
    bootPipe.position.set(0, dsG - 0.35 + bootLen * 0.5, 0);
    bootPipe.castShadow = true;
    dsHold.add(bootPipe);

    for (const frac of [0.20, 0.45, 0.70, 0.90]) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.012, 6, 12), bootMat);
      collar.rotation.x = Math.PI * 0.5;
      collar.position.set(0, dsG + 0.5 + (dsTopY - dsG - 0.8) * frac, 0);
      dsHold.add(collar);
    }
    frontDec.add(dsHold);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    customStyleLabel:
      'Arquitectura real modelada en 3D (mampostería pirenaica clara, portada en arco de medio punto, balconeras con dinteles claros y forja, ventana superior enmarcada en blanco, canecillos, farol de forja y bajante metálica)',
    customFocus: {
      x: 22.8,
      z: 7.4,
      lookX: 18.6,
      lookZ: 14.8,
      pitch: 0.16,
    },
  };
}
