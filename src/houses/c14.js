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
 * Adds a simple stone-framed Pyrenean window to C-14 secondary walls so sides/rear look complete.
 */
function decorateC14SecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 3.6 || floors < 1) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);

  const numCols = Math.max(1, Math.min(3, Math.floor((len - 1.6) / 3.8)));
  for (let f = 1; f < Math.min(floors, 3); f++) {
    const wy = eGroundY + f * 2.95 + 0.65;
    if (wy + 0.95 > wallTopY) continue;
    for (let c = 0; c < numCols; c++) {
      const t = (c + 1) / (numCols + 1);
      const holder = new THREE.Group();
      holder.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      holder.rotation.y = yaw;
      addBox(holder, 1.02, 1.32, 0.08, materials.c14CutStone, 0, 0, 0.03);
      addBox(holder, 0.78, 1.06, 0.06, materials.c14WarmSlats, 0, 0, 0.06);
      decGroup.add(holder);
    }
  }
}

/**
 * Builds the iconic monumental conical Sobrarbe stone chimney ("espantabrujas")
 * with lattice collar vent (celosía), thick projecting cap, and tall sculpted finial.
 */
function addC14EspantabrujasChimney(parent, x, y, z, cutStoneMat, darkMat) {
  const ch = new THREE.Group();
  ch.position.set(x, y, z);

  // Tapered thick stone shaft buried cleanly into roof slope
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.72, 3.2, 14), cutStoneMat);
  shaft.position.y = 1.1;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  ch.add(shaft);

  // Dark inner vent collar (recessed band)
  const collarDark = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.44, 12), darkMat);
  collarDark.position.y = 2.86;
  ch.add(collarDark);

  // Small projecting base ring under vent
  const lowerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.50, 0.14, 14), cutStoneMat);
  lowerRing.position.y = 2.64;
  ch.add(lowerRing);

  // 6 angled stone/brick X-lattice struts (celosía) around collar
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rx = Math.cos(ang) * 0.47;
    const rz = Math.sin(ang) * 0.47;
    for (const tilt of [-0.42, 0.42]) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.08), cutStoneMat);
      strut.position.set(rx, 2.86, rz);
      strut.rotation.y = -ang;
      strut.rotation.x = tilt;
      ch.add(strut);
    }
  }

  // Thick projecting flat-domed circular stone cap
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.84, 0.18, 14), cutStoneMat);
  cap.position.y = 3.16;
  cap.castShadow = true;
  ch.add(cap);

  const capSlope = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.78, 0.22, 14), cutStoneMat);
  capSlope.position.y = 3.34;
  capSlope.castShadow = true;
  ch.add(capSlope);

  // Tall sculpted conical/baluster espantabrujas finial spire
  const baseFin = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.24, 10), cutStoneMat);
  baseFin.position.y = 3.55;
  ch.add(baseFin);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.12, 0.26, 10), cutStoneMat);
  neck.position.y = 3.78;
  ch.add(neck);

  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.36, 10), cutStoneMat);
  tip.position.y = 4.06;
  ch.add(tip);

  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), cutStoneMat);
  knob.position.y = 4.24;
  ch.add(knob);

  parent.add(ch);
}

/**
 * Casa C-14 (C/ Única, nº 21): mampostería irregular del Sobrarbe, 18 canecillos de piedra,
 * portada adovelada con dos pináculos piramidales, ventana con persiana verde salvia,
 * ventanuco del ático, balcón en arco rebajado con barandilla, banco corrido escalonado,
 * gran chimenea espantabrujas con celosía, tubo metálico y cubierta oscura unificada.
 */
export function buildHouseC14(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));
  const part5 = b.parts.find((p) => p.id.endsWith('_part5'));
  const part6 = b.parts.find((p) => p.id.endsWith('_part6'));
  const part7 = b.parts.find((p) => p.id.endsWith('_part7'));
  const mainSet = new Set([part1, part2, part3].filter(Boolean));

  // Identify part1's exact West street-facing edge (nx < -0.7, length ~13.49m)
  let frontIdx = -1;
  let frontLen = -1;
  for (let i = 0; i < part1.exterior.length; i++) {
    const p1 = part1.exterior[i];
    const p2 = part1.exterior[(i + 1) % part1.exterior.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz);
    const nx = dz / (len || 1);
    if (nx < -0.7 && len > frontLen) {
      frontLen = len;
      frontIdx = i;
    }
  }
  const fp1 = part1.exterior[frontIdx]; // viewer's RIGHT (south end, ~[32.92, -14.17])
  const fp2 = part1.exterior[(frontIdx + 1) % part1.exterior.length]; // viewer's LEFT (north end, ~[36.24, -27.25])
  const fdx = fp2[0] - fp1[0];
  const fdz = fp2[1] - fp1[1];
  const flen = Math.hypot(fdx, fdz);
  const fnx = fdz / flen; // outward normal (-0.969, -0.246)
  const fnz = -fdx / flen;

  const leftGroundY = getElevation(fp2[0], fp2[1]);
  const rightGroundY = getElevation(fp1[0], fp1[1]);
  const unifiedEaveY = Math.max(leftGroundY, rightGroundY) + 9.15;

  // East wing / bridge heights
  const bridgeClearY = 12.15; // ~2.95 m clear walkable height under part5!
  const part4TopY = 14.95;
  const part6EaveY = 15.58;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c14Stone.map,
    bumpMap: materials.c14Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const darkRoofMat = createRoofMaterial(materials.c14DarkRoof, 1.0, 1.0);
  const bridgeClayRoofMat = createRoofMaterial(materials.roofs[1], 1.0, 1.0);

  // Build walls for all 7 Catastro parts with unified Sobrarbe rubble stone masonry
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const maxGroundY = Math.max(...elevs);
    const isBridge = part === part5;
    const baseY = isBridge ? bridgeClearY : minGroundY - 3.6;

    // Unify part1 + part2 + part3 to clean 3-story eaveY (eliminates protruding 4th-story box!)
    let wallTopY;
    if (mainSet.has(part)) {
      wallTopY = unifiedEaveY;
    } else if (part === part4 || isBridge) {
      wallTopY = part4TopY;
    } else if (part === part6) {
      wallTopY = part6EaveY;
    } else {
      wallTopY = maxGroundY + 3.0;
    }
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    // Keep part5 out of collisionPolys so the player can walk straight underneath the bridge!
    if (!isBridge) {
      registerCollisionPoly(collisionPolys, b.id, part);
    }

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      // Skip side seams of part5 bridge so tunnel stays cleanly open between part4 and part6
      if (isBridge && (i === 1 || i === 3)) continue;

      const isFrontFacade = part === part1 && i === frontIdx;
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.6, false);
      const mesh = new THREE.Mesh(wGeo, stoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFrontFacade };
      group.add(mesh);
      clickableMeshes.push(mesh);

      // Per-wall photo overlay mesh (hidden until user previews a photo on this wall)
      const photoGeo = buildWallQuad(p1, p2, isBridge ? bridgeClearY : midGroundY - 0.15, wallTopY, 3.6, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontFacade };
      if (!isFrontFacade && !isBridge && edgeLen >= 3.6) {
        const isInternalSeam =
          (part === part1 && i === 4) ||
          (part === part2 && (i === 1 || i === 3)) ||
          (part === part3 && i === 2) ||
          (part === part4 && (i === 0 || i === 1 || i === 3)) ||
          (part === part6 && (i === 2 || i === 4 || i === 5)) ||
          (part === part7 && i === 0);
        if (!isInternalSeam) {
          const eGroundY = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
          decorateC14SecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, Math.min(part.floors, 3), materials);
        }
      }
      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isFrontFacade ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m` : getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: wallTopY - (isBridge ? bridgeClearY : midGroundY - 0.15),
        midX,
        midZ,
        midGroundY,
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      };
      wallsMap.set(wallKey, wallInfo);
      if (isFrontFacade) mainFacadeInfo = wallInfo;
    }
  }

  // s=0 is fp2 (viewer's LEFT / North), s=1 is fp1 (viewer's RIGHT / South)
  const frontDec = mainFacadeInfo.decGroup;
  const { placeOnFacade, groundAtS } = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);

  // Far-left corner staggered quoins + dark rain downspout
  const qBase = leftGroundY - 0.3;
  const qTop = unifiedEaveY - 0.35;
  const qCount = 13;
  const qStep = (qTop - qBase) / qCount;
  for (let i = 0; i < qCount; i++) {
    const qw = i % 2 === 0 ? 0.44 : 0.28;
    const qy = qBase + (i + 0.5) * qStep;
    const qHld = placeOnFacade(0.018, qy, 0.035);
    addBox(qHld, qw, qStep * 0.86, 0.08, materials.c14CutStone, 0, 0, 0, true);
    frontDec.add(qHld);
  }
  const pipeH = qTop - qBase;
  const pipeHolder = placeOnFacade(0.015, (qBase + qTop) * 0.5, 0.12);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, pipeH, 8), materials.iron);
  pipeHolder.add(pipe);
  frontDec.add(pipeHolder);

  // Corner rustic wall-mounted metal lantern on far-left corner (lights up at dawn/dusk)
  const lampHolder = placeOnFacade(0.03, unifiedEaveY - 3.55, 0.05);
  addBox(lampHolder, 0.05, 0.24, 0.05, materials.iron, 0, -0.04, 0.04);
  addBox(lampHolder, 0.04, 0.04, 0.56, materials.iron, -0.08, 0.06, 0.28);
  const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.14, 4), materials.iron);
  lCap.rotation.y = Math.PI / 4;
  lCap.position.set(-0.08, 0.0, 0.52);
  lampHolder.add(lCap);
  const lGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const lGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, 0.16), lGlassMat);
  lGlass.position.set(-0.08, -0.14, 0.52);
  lampHolder.add(lGlass);
  const lLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
  lLight.position.set(-0.08, -0.18, 0.65);
  lampHolder.add(lLight);
  frontDec.add(lampHolder);
  lanternRefs.push({ glassMat: lGlassMat, light: lLight });

  // Row of 18 sculpted grey stone eave corbels (canecillos de piedra) under front overhang
  for (let i = 0; i < 18; i++) {
    const cs = 0.04 + (i / 17) * 0.92;
    const ch = placeOnFacade(cs, unifiedEaveY - 0.28, 0.18);
    addBox(ch, 0.17, 0.18, 0.44, materials.c14CutStone, 0, 0.06, 0.02, true);
    addBox(ch, 0.16, 0.14, 0.28, materials.c14CutStone, 0, -0.08, -0.05, true);
    frontDec.add(ch);
  }

  const yFloor1 = unifiedEaveY - 4.70;
  const yFloor2 = unifiedEaveY - 1.85;

  // --- COLUMN 1 (Left, s=0.14) ---
  const slitG = groundAtS(0.19);
  const slitH = placeOnFacade(0.19, slitG + 1.15, 0.03);
  addBox(slitH, 0.22, 0.62, 0.08, materials.c14CutStone, 0, 0, 0.01);
  addBox(slitH, 0.12, 0.50, 0.09, materials.belfryDark, 0, 0, 0.02);
  frontDec.add(slitH);

  const w1H = placeOnFacade(0.14, yFloor1, 0.02);
  addBox(w1H, 1.06, 0.22, 0.16, materials.c14CutStone, 0, 0.88, 0.05, true);
  addBox(w1H, 1.04, 0.12, 0.2, materials.c14CutStone, 0, -0.84, 0.07, true);
  addBox(w1H, 0.88, 1.58, 0.06, materials.c14WarmSlats, 0, 0, 0.03);
  frontDec.add(w1H);

  // --- COLUMN 2 (Center-Left Monumental Axis, s=0.40) ---
  const doorG = groundAtS(0.40);
  const doorHld = placeOnFacade(0.40, doorG, 0.03);
  addBox(doorHld, 1.52, 2.24, 0.08, materials.belfryDark, 0, 1.02, 0.02);
  addBox(doorHld, 0.32, 1.52, 0.26, materials.c14CutStone, -0.90, 0.72, 0.08, true);
  addBox(doorHld, 0.32, 1.52, 0.26, materials.c14CutStone, 0.90, 0.72, 0.08, true);
  addBox(doorHld, 0.42, 0.15, 0.32, materials.c14CutStone, -0.90, 1.50, 0.09, true);
  addBox(doorHld, 0.42, 0.15, 0.32, materials.c14CutStone, 0.90, 1.50, 0.09, true);

  const archShape = new THREE.Shape();
  archShape.absarc(0, 0, 1.06, 0, Math.PI, false);
  archShape.lineTo(-0.74, 0);
  archShape.absarc(0, 0, 0.74, Math.PI, 0, true);
  archShape.closePath();
  const archGeo = new THREE.ExtrudeGeometry(archShape, { depth: 0.26, bevelEnabled: false, curveSegments: 20 });
  const archMesh = new THREE.Mesh(archGeo, materials.c14CutStone);
  archMesh.position.set(0, 1.52, -0.05);
  archMesh.castShadow = true;
  archMesh.receiveShadow = true;
  doorHld.add(archMesh);

  addBox(doorHld, 2.26, 0.18, 0.30, materials.c14CutStone, 0, 2.66, 0.10, true);
  for (const fx of [-0.90, 0.90]) {
    addBox(doorHld, 0.32, 0.16, 0.28, materials.c14CutStone, fx, 2.82, 0.09, true);
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.62, 4), materials.c14CutStone);
    fin.rotation.y = Math.PI / 4;
    fin.position.set(fx, 3.20, 0.09);
    fin.castShadow = true;
    doorHld.add(fin);
    const fCap = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 7), materials.c14CutStone);
    fCap.position.set(fx, 3.53, 0.09);
    doorHld.add(fCap);
  }
  addBox(doorHld, 0.34, 0.34, 0.14, materials.c14CutStone, 0, 2.98, 0.08, true);
  frontDec.add(doorHld);

  // 1st floor: Recessed wooden casement window + pale sage-green rolled blind covering upper 35%
  const w2H = placeOnFacade(0.40, yFloor1, 0.02);
  addBox(w2H, 1.40, 0.22, 0.16, materials.c14CutStone, 0, 0.92, 0.05, true);
  addBox(w2H, 1.40, 0.14, 0.22, materials.c14CutStone, 0, -0.88, 0.07, true);
  addBox(w2H, 1.22, 1.66, 0.05, materials.c01WarmWood, 0, 0, 0.025);
  addBox(w2H, 0.48, 0.96, 0.04, materials.darkGlass, -0.28, -0.26, 0.042);
  addBox(w2H, 0.48, 0.96, 0.04, materials.darkGlass, 0.28, -0.26, 0.042);
  addBox(w2H, 0.06, 1.04, 0.06, materials.c01WarmWood, 0, -0.26, 0.05);
  addBox(w2H, 1.20, 0.56, 0.065, materials.c14SageBlind, 0, 0.50, 0.06);
  addBox(w2H, 1.22, 0.032, 0.032, materials.iron, 0, -0.58, 0.11);
  frontDec.add(w2H);

  // 2nd floor: Small square attic window (ventanuco) with chunky pale cut-stone surround
  const atticH = placeOnFacade(0.40, yFloor2, 0.02);
  const aOutW = 1.26,
    aOutH = 1.20,
    aFr = 0.24;
  addBox(atticH, aOutW, aFr, 0.14, materials.c14CutStone, 0, aOutH * 0.5 - aFr * 0.5, 0.05, true);
  addBox(atticH, aOutW, aFr, 0.16, materials.c14CutStone, 0, -aOutH * 0.5 + aFr * 0.5, 0.06, true);
  addBox(atticH, aFr, aOutH - aFr * 2, 0.14, materials.c14CutStone, -aOutW * 0.5 + aFr * 0.5, 0, 0.05, true);
  addBox(atticH, aFr, aOutH - aFr * 2, 0.14, materials.c14CutStone, aOutW * 0.5 - aFr * 0.5, 0, 0.05, true);
  addBox(atticH, 0.78, 0.72, 0.04, materials.darkGlass, 0, 0, 0.03);
  addBox(atticH, 0.05, 0.72, 0.055, materials.c01WarmWood, 0, 0, 0.048);
  addBox(atticH, 0.78, 0.05, 0.055, materials.c01WarmWood, 0, 0, 0.048);
  addBox(atticH, 0.58, 0.16, 0.09, materials.c14CutStone, 0, -0.92, 0.04);
  frontDec.add(atticH);

  // --- COLUMN 3 (Right-Center, s=0.77) ---
  const benchSegs = 4;
  const bsStart = 0.50;
  const bsEnd = 0.98;
  const segLen = ((bsEnd - bsStart) / benchSegs) * flen;
  for (let i = 0; i < benchSegs; i++) {
    const sMid = bsStart + ((i + 0.5) / benchSegs) * (bsEnd - bsStart);
    const bG = groundAtS(sMid);
    const bH = placeOnFacade(sMid, bG, 0.25);
    addBox(bH, segLen + 0.06, 0.62, 0.46, stoneMat, 0, 0.16, 0, true);
    addBox(bH, segLen + 0.08, 0.10, 0.52, materials.c14CutStone, 0, 0.50, 0.02, true);
    frontDec.add(bH);
  }

  const w3H = placeOnFacade(0.77, yFloor1, 0.02);
  addBox(w3H, 1.14, 0.22, 0.16, materials.c14CutStone, 0, 0.88, 0.05, true);
  addBox(w3H, 1.12, 0.12, 0.20, materials.c14CutStone, 0, -0.84, 0.07, true);
  addBox(w3H, 0.96, 1.58, 0.06, materials.c14WarmSlats, 0, 0, 0.03);
  addBox(w3H, 0.98, 0.032, 0.032, materials.iron, 0, -0.58, 0.11);
  frontDec.add(w3H);

  // 2nd floor: Tall segmental-arched flush balcony opening with vertical-bar iron railing
  const balH = placeOnFacade(0.77, yFloor2 - 0.05, 0.02);
  const bW = 1.52,
    bHgt = 2.18;
  addBox(balH, 0.16, bHgt - 0.25, 0.14, materials.c14CutStone, -bW * 0.5 - 0.04, -0.10, 0.05, true);
  addBox(balH, 0.16, bHgt - 0.25, 0.14, materials.c14CutStone, bW * 0.5 + 0.04, -0.10, 0.05, true);
  const bArchShape = new THREE.Shape();
  bArchShape.moveTo(-(bW * 0.5 + 0.12), 0);
  bArchShape.quadraticCurveTo(0, 0.34, bW * 0.5 + 0.12, 0);
  bArchShape.lineTo(bW * 0.5 + 0.12, 0.22);
  bArchShape.quadraticCurveTo(0, 0.56, -(bW * 0.5 + 0.12), 0.22);
  bArchShape.closePath();
  const bArchMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(bArchShape, { depth: 0.16, bevelEnabled: false }),
    materials.c14CutStone
  );
  bArchMesh.position.set(0, bHgt * 0.5 - 0.24, -0.02);
  bArchMesh.castShadow = true;
  balH.add(bArchMesh);
  addBox(balH, bW - 0.08, bHgt - 0.12, 0.06, materials.c14WarmSlats, 0, -0.06, 0.03);
  addBox(balH, bW + 0.24, 0.12, 0.24, materials.c14CutStone, 0, -bHgt * 0.5, 0.09, true);
  const railH = 1.02;
  const railBot = -bHgt * 0.5 + 0.06;
  addBox(balH, bW + 0.04, 0.04, 0.04, materials.iron, 0, railBot + railH, 0.12);
  addBox(balH, bW + 0.04, 0.035, 0.035, materials.iron, 0, railBot + 0.08, 0.12);
  for (let i = 0; i < 11; i++) {
    const bx = ((i / 10) - 0.5) * (bW - 0.08);
    addBox(balH, 0.024, railH, 0.024, materials.iron, bx, railBot + railH * 0.5, 0.12);
  }
  frontDec.add(balH);

  // Unified dark blue-grey pitched gable roof covering part1 + part2 + part3
  const ux = (fp1[0] - fp2[0]) / flen; // viewer's RIGHT (south)
  const uz = (fp1[1] - fp2[1]) / flen;
  const vx = -fnx; // East (into house)
  const vz = -fnz;
  const mainPts = [...mainSet].flatMap((p) => p.exterior);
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
  addUnifiedGableRoof(group, mainOBB, unifiedEaveY, 0.44, darkRoofMat, stoneMat, materials, -1, false);

  // Dark rain gutter along front West eave
  const rHalfW = mainOBB.lenV * 0.5 + 0.48;
  const rHalfL = mainOBB.lenU * 0.5 + 0.48;
  const ridgeH = Math.min(3.5, Math.max(1.5, mainOBB.lenV * 0.5 * 0.44));
  const ptOBB = (u, v, y) => [
    mainOBB.cx + u * ux + v * vx,
    y,
    mainOBB.cz + u * uz + v * vz,
  ];
  const gutPos = ptOBB(0, -rHalfW + 0.02, unifiedEaveY - 0.14);
  const gutter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, rHalfL * 2, 8),
    materials.iron
  );
  gutter.rotation.z = Math.PI / 2;
  gutter.rotation.y = Math.atan2(-uz, ux);
  gutter.position.set(gutPos[0], gutPos[1], gutPos[2]);
  group.add(gutter);

  // 1) Iconic monumental conical Sobrarbe stone espantabrujas chimney on LEFT roof slope (s ~ 0.21)
  const chU = -mainOBB.lenU * 0.29;
  const chV = -mainOBB.lenV * 0.24;
  const chPos = ptOBB(chU, chV, unifiedEaveY + ridgeH * 0.46);
  addC14EspantabrujasChimney(group, chPos[0], chPos[1], chPos[2], materials.c14CutStone, materials.belfryDark);

  // 2) Slender brushed stainless steel stove flue pipe on RIGHT roof slope (s ~ 0.67)
  const flU = mainOBB.lenU * 0.17;
  const flV = -mainOBB.lenV * 0.22;
  const flPos = ptOBB(flU, flV, unifiedEaveY + ridgeH * 0.50);
  const flueGroup = new THREE.Group();
  flueGroup.position.set(flPos[0], flPos[1], flPos[2]);
  const fluePipe = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 2.85, 10), materials.c14SteelFlue);
  fluePipe.position.y = 1.1;
  fluePipe.castShadow = true;
  flueGroup.add(fluePipe);
  const flueCap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.16, 10), materials.c14SteelFlue);
  flueCap.position.y = 2.66;
  flueGroup.add(flueCap);
  group.add(flueGroup);

  // --- PART 4 + PART 5 (LINK WING + OPEN WALKABLE BRIDGE PASSAGE) ---
  if (part4 && part5) {
    // 1. Part 4 South face: small high square window + subtle terrace railing hint
    const p4South = wallsMap.get(`${part4.id}_e0`);
    if (p4South) {
      const sp1 = part4.exterior[0];
      const sp2 = part4.exterior[1];
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const p4Placer = createFacadePlacer(sp1, sp2, (sp2[1] - sp1[1]) / sLen, -(sp2[0] - sp1[0]) / sLen, getElevation);
      const winH = p4Placer.placeOnFacade(0.55, part4TopY - 1.35, 0.03);
      addBox(winH, 0.72, 0.76, 0.1, materials.c14CutStone, 0, 0, 0.03);
      addBox(winH, 0.54, 0.58, 0.07, materials.belfryDark, 0, 0, 0.05);
      p4South.decGroup.add(winH);

      const railH = p4Placer.placeOnFacade(0.32, bridgeClearY - 0.12, 0.35);
      addBox(railH, sLen * 0.65, 0.035, 0.035, materials.iron, 0, 0.88, 0);
      for (let bi = 0; bi < 12; bi++) {
        addBox(railH, 0.022, 0.9, 0.022, materials.iron, ((bi / 11) - 0.5) * (sLen * 0.62), 0.44, 0);
      }
      p4South.decGroup.add(railH);
    }

    // 2. Part 5 open bridge ceiling, timber lintels & stone walkway floor (WALKABLE UNDERNEATH!)
    const bPts = part5.exterior;
    const bpS1 = bPts[0]; // (50.29,-17.94) SE corner
    const bpS2 = bPts[1]; // (47.65,-18.78) SW corner
    const bpN1 = bPts[2]; // (48.76,-23.67) NW corner
    const bpN2 = bPts[3]; // (51.40,-22.82) NE corner
    const bWidth = Math.hypot(bpS2[0] - bpS1[0], bpS2[1] - bpS1[1]);
    const bDepth = Math.hypot(bpN1[0] - bpS2[0], bpN1[1] - bpS2[1]);
    const bCx = (bpS1[0] + bpS2[0] + bpN1[0] + bpN2[0]) * 0.25;
    const bCz = (bpS1[1] + bpS2[1] + bpN1[1] + bpN2[1]) * 0.25;
    const bYaw = Math.atan2(-(bpS1[1] - bpS2[1]), bpS1[0] - bpS2[0]);

    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(bCx, 0, bCz);
    bridgeGroup.rotation.y = bYaw;

    // Solid underside soffit slab closing bottom of bridge room above clear walkway
    addBox(bridgeGroup, bWidth + 0.2, 0.16, bDepth + 0.15, materials.c14TimberLintel, 0, bridgeClearY + 0.04, 0, true, true);
    // 5 transverse exposed timber joists underneath ceiling
    for (let j = 0; j < 5; j++) {
      const bz = ((j / 4) - 0.5) * (bDepth - 0.45);
      addBox(bridgeGroup, bWidth + 0.22, 0.2, 0.18, materials.darkTimber, 0, bridgeClearY - 0.08, bz, true);
    }
    // Front & back heavy timber lintel beams over both open mouths
    addBox(bridgeGroup, bWidth + 0.26, 0.26, 0.24, materials.c14TimberLintel, 0, bridgeClearY + 0.14, bDepth * 0.5 - 0.06, true);
    addBox(bridgeGroup, bWidth + 0.26, 0.26, 0.24, materials.c14TimberLintel, 0, bridgeClearY + 0.14, -bDepth * 0.5 + 0.06, true);
    // Subtle flat stone paving strip along walkway floor inside passage
    addBox(bridgeGroup, bWidth + 0.4, 0.18, bDepth + 1.2, materials.c14CutStone, 0, 9.0, 0, false, true);
    group.add(bridgeGroup);

    // 3. Unified brown clay-tile gable roof spanning part4 + part5 meeting part6 West gable
    const rux = (bpS1[0] - bpS2[0]) / bWidth;
    const ruz = (bpS1[1] - bpS2[1]) / bWidth;
    const rvx = -ruz;
    const rvz = rux;
    let lMinU = Infinity,
      lMaxU = -Infinity,
      lMinV = Infinity,
      lMaxV = -Infinity;
    for (const [px, pz] of [...part4.exterior, ...part5.exterior]) {
      const u = px * rux + pz * ruz;
      const v = px * rvx + pz * rvz;
      if (u < lMinU) lMinU = u;
      if (u > lMaxU) lMaxU = u;
      if (v < lMinV) lMinV = v;
      if (v > lMaxV) lMaxV = v;
    }
    const linkOBB = {
      cx: ((lMinU + lMaxU) * 0.5) * rux + ((lMinV + lMaxV) * 0.5) * rvx,
      cz: ((lMinU + lMaxU) * 0.5) * ruz + ((lMinV + lMaxV) * 0.5) * rvz,
      ux: rux,
      uz: ruz,
      vx: rvx,
      vz: rvz,
      lenU: lMaxU - lMinU + 0.35,
      lenV: lMaxV - lMinV,
    };
    addUnifiedGableRoof(group, linkOBB, part4TopY, 0.48, bridgeClayRoofMat, stoneMat, materials, -1, false);
  }

  // --- PART 6: EAST/SOUTH RURAL APARTMENTS WING (19.65 m, BLUE TERRACE + 4 VELUX) ---
  if (part6) {
    const ext = part6.exterior;
    const sp1 = ext[2]; // (68.60, -9.93) SE corner (viewer's RIGHT, s=1)
    const sp2 = ext[3]; // (49.69, -15.29) SW corner (viewer's LEFT, s=0)
    const sdx = sp2[0] - sp1[0];
    const sdz = sp2[1] - sp1[1];
    const sLen = Math.hypot(sdx, sdz);
    const snx = sdz / sLen;
    const snz = -sdx / sLen;
    const sYaw = Math.atan2(snx, snz);
    const sPlacer = createFacadePlacer(sp1, sp2, snx, snz, getElevation);
    const p6Dec = wallsMap.get(`${part6.id}_e2`).decGroup;

    const patioY = 9.52;
    const porchDeckY = 12.02;

    // 1. Dark-slate pitched gable roof over part6 + gutter + downspout + 4 Velux skylights
    const pux = (sp1[0] - sp2[0]) / sLen; // West -> East
    const puz = (sp1[1] - sp2[1]) / sLen;
    const pvx = -snx; // South -> North (into house)
    const pvz = -snz;
    let pMinU = Infinity,
      pMaxU = -Infinity,
      pMinV = Infinity,
      pMaxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * pux + pz * puz;
      const v = px * pvx + pz * pvz;
      if (u < pMinU) pMinU = u;
      if (u > pMaxU) pMaxU = u;
      if (v < pMinV) pMinV = v;
      if (v > pMaxV) pMaxV = v;
    }
    const p6OBB = {
      cx: ((pMinU + pMaxU) * 0.5) * pux + ((pMinV + pMaxV) * 0.5) * pvx,
      cz: ((pMinU + pMaxU) * 0.5) * puz + ((pMinV + pMaxV) * 0.5) * pvz,
      ux: pux,
      uz: puz,
      vx: pvx,
      vz: pvz,
      lenU: pMaxU - pMinU,
      lenV: pMaxV - pMinV,
    };
    const p6HalfW = p6OBB.lenV * 0.5 + 0.48;
    const p6RidgeH = Math.min(3.5, Math.max(1.5, p6OBB.lenV * 0.5 * 0.58));
    addUnifiedGableRoof(group, p6OBB, part6EaveY, 0.58, darkRoofMat, stoneMat, materials, -1, false);

    // Front gutter & left vertical downspout
    const gPos = [
      p6OBB.cx + (-p6HalfW + 0.03) * pvx,
      part6EaveY - 0.16,
      p6OBB.cz + (-p6HalfW + 0.03) * pvz,
    ];
    const p6Gutter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, p6OBB.lenU + 0.96, 8),
      materials.iron
    );
    p6Gutter.rotation.z = Math.PI / 2;
    p6Gutter.rotation.y = Math.atan2(-puz, pux);
    p6Gutter.position.set(...gPos);
    group.add(p6Gutter);

    const dsH = sPlacer.placeOnFacade(0.018, (part6EaveY + patioY) * 0.5, 0.12);
    dsH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, part6EaveY - patioY, 8), materials.iron));
    p6Dec.add(dsH);

    // 4 Velux skylights on South roof slope (3 large + 1 small)
    const slopeAng = Math.atan2(p6RidgeH + 0.14, p6HalfW);
    const veluxSpecs = [
      { s: 0.16, w: 1.05, h: 1.15 },
      { s: 0.3, w: 1.05, h: 1.15 },
      { s: 0.5, w: 1.05, h: 1.15 },
      { s: 0.65, w: 0.66, h: 0.72 },
    ];
    for (const vx of veluxSpecs) {
      const uPos = (vx.s - 0.5) * sLen;
      const vPos = -p6HalfW * 0.44;
      const roofY = part6EaveY - 0.14 + (p6RidgeH + 0.14) * (1 - Math.abs(vPos) / p6HalfW);
      const sk = new THREE.Group();
      sk.position.set(
        p6OBB.cx + uPos * pux + vPos * pvx,
        roofY + 0.06,
        p6OBB.cz + uPos * puz + vPos * pvz
      );
      sk.rotation.order = 'YXZ';
      sk.rotation.y = sYaw;
      sk.rotation.x = slopeAng;
      addBox(sk, vx.w + 0.16, 0.1, vx.h + 0.16, materials.iron, 0, 0, 0);
      addBox(sk, vx.w, 0.08, vx.h, materials.c14SkylightGlass, 0, 0.04, 0);
      group.add(sk);
    }

    // 2. Elevated terrace deck with iconic lavender-blue edge beam (4 segments between 2 stairs)
    const deckSegs = [
      [0.015, 0.155],
      [0.225, 0.415],
      [0.415, 0.605],
      [0.675, 0.975],
    ];
    for (const [sa, sb] of deckSegs) {
      const sMid = (sa + sb) * 0.5;
      const w = (sb - sa) * sLen;
      const dH = sPlacer.placeOnFacade(sMid, porchDeckY, 1.04);
      addBox(dH, w, 0.16, 2.08, materials.c14CutStone, 0, 0, 0, true, true);
      // Blue underside ceiling soffit
      addBox(dH, w - 0.04, 0.06, 2.0, materials.c14BlueUnderside, 0, -0.1, 0);
      // Stepped molded lavender-blue front fascia beam
      addBox(dH, w + 0.04, 0.24, 0.16, materials.c14BlueBeam, 0, -0.06, 1.04, true);
      addBox(dH, w + 0.06, 0.08, 0.2, materials.c14BlueBeam, 0, 0.02, 1.05, true);
      p6Dec.add(dH);
    }
    // Bridge landing slabs behind top of the two staircases (s=0.19 and s=0.64)
    for (const stS of [0.19, 0.64]) {
      const lH = sPlacer.placeOnFacade(stS, porchDeckY, 0.95);
      addBox(lH, 1.44, 0.16, 1.9, materials.c14CutStone, 0, 0, 0, true, true);
      addBox(lH, 1.44, 0.06, 1.84, materials.c14BlueUnderside, 0, -0.1, 0);
      p6Dec.add(lH);
    }

    // 3. 7 Square stone pillars supporting terrace and acting as upper balustrade piers
    const pillarS = [0.025, 0.155, 0.225, 0.415, 0.605, 0.675, 0.965];
    const flowerPot = (parent, x, y, z, scale = 1.0, flowerMat = materials.c14FlowerMix) => {
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15 * scale, 0.11 * scale, 0.22 * scale, 8),
        materials.c15PotClay
      );
      pot.position.set(x, y + 0.11 * scale, z);
      pot.castShadow = true;
      parent.add(pot);
      const leaf = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.18 * scale, 0),
        materials.c14CypressGreen
      );
      leaf.position.set(x, y + 0.28 * scale, z);
      parent.add(leaf);
      const bloom = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.09 * scale, 0),
        flowerMat
      );
      bloom.position.set(x + 0.06 * scale, y + 0.36 * scale, z + 0.06 * scale);
      parent.add(bloom);
    };
    for (let i = 0; i < pillarS.length; i++) {
      const ps = pillarS[i];
      const pH = sPlacer.placeOnFacade(ps, patioY - 0.35, 1.86);
      const fullH = porchDeckY + 1.04 - (patioY - 0.35);
      addBox(pH, 0.46, fullH, 0.46, stoneMat, 0, fullH * 0.5, 0, true, true);
      addBox(pH, 0.54, 0.1, 0.54, materials.c14CutStone, 0, fullH + 0.04, 0, true);
      flowerPot(pH, 0, fullH + 0.09, 0, 0.92, i % 2 === 0 ? materials.c14FlowerMix : materials.c14FlowerViolet);
      p6Dec.add(pH);
    }

    // 4. Black wrought-iron terrace railings, hanging flower boxes & bistro tables/chairs
    const railSpans = [
      [0.025, 0.155],
      [0.225, 0.415],
      [0.415, 0.605],
      [0.675, 0.965],
    ];
    for (const [ra, rb] of railSpans) {
      const rMid = (ra + rb) * 0.5;
      const rw = (rb - ra) * sLen - 0.44;
      const rHld = sPlacer.placeOnFacade(rMid, porchDeckY + 0.08, 1.9);
      const rH = 0.96;
      addBox(rHld, rw, 0.038, 0.038, materials.iron, 0, rH, 0);
      addBox(rHld, rw, 0.03, 0.03, materials.iron, 0, 0.08, 0);
      const nBars = Math.max(8, Math.round(rw * 4.8));
      for (let k = 0; k < nBars; k++) {
        const bx = ((k / (nBars - 1)) - 0.5) * (rw - 0.08);
        addBox(rHld, 0.02, rH, 0.02, materials.iron, bx, rH * 0.5, 0);
      }
      // Hanging geranium planter box per span
      addBox(rHld, 0.62, 0.16, 0.18, materials.c15PotClay, 0, rH - 0.05, 0.1);
      for (let f = -2; f <= 2; f++) {
        const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(0.09, 0), materials.c14CypressGreen);
        leaf.position.set(f * 0.11, rH + 0.06, 0.1);
        rHld.add(leaf);
        if (Math.abs(f) <= 1) {
          const bl = new THREE.Mesh(new THREE.IcosahedronGeometry(0.055, 0), materials.c14FlowerMix);
          bl.position.set(f * 0.14, rH + 0.12, 0.13);
          rHld.add(bl);
        }
      }
      // Small dark round bistro table & two chairs inside terrace
      const tMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.04, 10), materials.iron);
      tMesh.position.set(0, 0.72, -0.78);
      rHld.add(tMesh);
      const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.72, 6), materials.iron);
      tLeg.position.set(0, 0.36, -0.78);
      rHld.add(tLeg);
      for (const sx of [-0.55, 0.55]) {
        addBox(rHld, 0.38, 0.035, 0.36, materials.iron, sx, 0.44, -0.78);
        addBox(rHld, 0.38, 0.38, 0.035, materials.iron, sx, 0.64, -0.95);
      }
      p6Dec.add(rHld);
    }
    // End return railings at West (s=0.025) & East (s=0.965)
    for (const endS of [0.025, 0.965]) {
      const er = sPlacer.placeOnFacade(endS, porchDeckY + 0.08, 0.95);
      addBox(er, 0.038, 0.038, 1.85, materials.iron, 0, 0.96, 0);
      addBox(er, 0.03, 0.03, 1.85, materials.iron, 0, 0.08, 0);
      for (let k = 0; k < 7; k++) {
        addBox(er, 0.02, 0.96, 0.02, materials.iron, 0, 0.48, ((k / 6) - 0.5) * 1.75);
      }
      p6Dec.add(er);
    }

    // 5. Two exterior stone staircases descending from terrace (s=0.19 & s=0.64)
    const stairRise = porchDeckY - patioY;
    const stairRun = 1.48;
    const numSteps = 11;
    for (const stS of [0.19, 0.64]) {
      const stH = sPlacer.placeOnFacade(stS, patioY, 1.88);
      for (let k = 0; k < numSteps; k++) {
        const frac = k / (numSteps - 1);
        const sy = (numSteps - k) * (stairRise / numSteps) - 0.08;
        const sz = frac * stairRun;
        addBox(stH, 1.24, sy + 0.12, stairRun / numSteps + 0.06, stoneMat, 0, (sy - 0.06) * 0.5, sz, true, true);
        addBox(stH, 1.28, 0.07, stairRun / numSteps + 0.08, materials.c14CutStone, 0, sy, sz, true, true);
      }
      // Subtle blue diagonal side trim & iron handrails along stairs
      const diagLen = Math.hypot(stairRise, stairRun);
      const diagAng = Math.atan2(stairRise, stairRun);
      for (const sx of [-0.63, 0.63]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.038, diagLen), materials.iron);
        rail.position.set(sx, stairRise * 0.5 + 0.9, stairRun * 0.5);
        rail.rotation.x = diagAng;
        stH.add(rail);
        const blueTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.16, diagLen), materials.c14BlueBeam);
        blueTrim.position.set(sx, stairRise * 0.5 - 0.06, stairRun * 0.5);
        blueTrim.rotation.x = diagAng;
        stH.add(blueTrim);
        for (let p = 0; p <= 3; p++) {
          const pf = p / 3;
          addBox(stH, 0.028, 0.92, 0.028, materials.iron, sx, stairRise * (1 - pf) + 0.45, pf * stairRun);
        }
      }
      p6Dec.add(stH);
    }

    // 6. Upper floor 5 honey-wood openings (4 balcony doors + 1 double window over right stair)
    for (const ds of [0.145, 0.32, 0.505, 0.87]) {
      const dh = sPlacer.placeOnFacade(ds, porchDeckY, 0.02);
      // Timber lintel
      addBox(dh, 1.85, 0.18, 0.14, materials.c14TimberLintel, 0, 2.22, 0.04, true);
      // Recessed door frame & glazed double doors
      addBox(dh, 1.18, 2.12, 0.06, materials.c14HoneyWood, 0, 1.06, 0.03);
      addBox(dh, 0.46, 1.56, 0.04, materials.darkGlass, -0.26, 1.16, 0.055);
      addBox(dh, 0.46, 1.56, 0.04, materials.darkGlass, 0.26, 1.16, 0.055);
      // Open folded honey-orange wooden shutters flanking door
      addBox(dh, 0.48, 2.05, 0.06, materials.c14HoneyWood, -0.84, 1.06, 0.065, true);
      addBox(dh, 0.48, 2.05, 0.06, materials.c14HoneyWood, 0.84, 1.06, 0.065, true);
      p6Dec.add(dh);
    }
    // Double rectangular window above right staircase (s=0.66)
    const rwH = sPlacer.placeOnFacade(0.66, porchDeckY + 1.42, 0.02);
    addBox(rwH, 1.52, 0.16, 0.14, materials.c14TimberLintel, 0, 0.68, 0.04, true);
    addBox(rwH, 1.28, 1.14, 0.06, materials.c14HoneyWood, 0, 0, 0.03);
    addBox(rwH, 0.5, 0.96, 0.04, materials.darkGlass, -0.29, 0, 0.055);
    addBox(rwH, 0.5, 0.96, 0.04, materials.darkGlass, 0.29, 0, 0.055);
    addBox(rwH, 1.38, 0.1, 0.16, materials.c14CutStone, 0, -0.6, 0.06);
    p6Dec.add(rwH);

    // 7. 6 Vintage black wall lanterns (shared emissive mat + 3 warm PointLights)
    const aptGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: 0xffb347,
      emissiveIntensity: 0.18,
      roughness: 0.28,
    });
    const aptLights = [];
    for (const ls of [0.06, 0.24, 0.42, 0.59, 0.76, 0.94]) {
      const lh = sPlacer.placeOnFacade(ls, porchDeckY + 2.05, 0.04);
      addBox(lh, 0.05, 0.24, 0.05, materials.iron, 0, -0.04, 0.03);
      addBox(lh, 0.04, 0.04, 0.34, materials.iron, 0, 0.06, 0.17);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.12, 4), materials.iron);
      cap.rotation.y = Math.PI / 4;
      cap.position.set(0, 0.0, 0.32);
      lh.add(cap);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.18, 0.13), aptGlassMat);
      glass.position.set(0, -0.13, 0.32);
      lh.add(glass);
      p6Dec.add(lh);
    }
    for (const ptS of [0.16, 0.5, 0.84]) {
      const l = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
      const ph = sPlacer.placeOnFacade(ptS, porchDeckY + 1.85, 0.7);
      ph.add(l);
      p6Dec.add(ph);
      aptLights.push(l);
      lanternRefs.push({ glassMat: aptGlassMat, light: l });
    }

    // 8. Shaded lower porch inner doors, benches, blue doghouse & paved patio deck
    const patioDeckH = sPlacer.placeOnFacade(0.5, patioY - 0.75, 1.78);
    addBox(patioDeckH, sLen + 0.25, 1.5, 3.6, stoneMat, 0, 0, 0, false, true);
    addBox(patioDeckH, sLen + 0.3, 0.12, 3.64, materials.c14CutStone, 0, 0.72, 0, false, true);
    p6Dec.add(patioDeckH);

    for (const ds of [0.28, 0.49, 0.77]) {
      const ld = sPlacer.placeOnFacade(ds, patioY, 0.02);
      addBox(ld, 1.06, 2.08, 0.06, materials.c14TimberLintel, 0, 1.04, 0.03);
      addBox(ld, 0.88, 1.98, 0.05, materials.c14HoneyWood, 0, 1.0, 0.048);
      p6Dec.add(ld);
    }
    // Small wooden doghouse with blue pitched roof at right edge under porch (s=0.89)
    const dogH = sPlacer.placeOnFacade(0.89, patioY, 0.52);
    addBox(dogH, 0.82, 0.62, 0.76, materials.c14CutStone, 0, 0.31, 0, true);
    addBox(dogH, 0.34, 0.44, 0.08, materials.belfryDark, 0, 0.22, 0.38);
    const dRoof = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.36, 4), materials.c14DoghouseBlue);
    dRoof.rotation.y = Math.PI / 4;
    dRoof.scale.set(1.12, 1, 1.0);
    dRoof.position.y = 0.78;
    dogH.add(dRoof);
    p6Dec.add(dogH);

    // 9. Low stone garden retaining wall with flowers, cypresses & 3 bollard lamps
    const lowWallSpans = [
      [0.015, 0.15],
      [0.23, 0.6],
      [0.68, 0.98],
    ];
    for (const [wa, wb] of lowWallSpans) {
      const wMid = (wa + wb) * 0.5;
      const ww = (wb - wa) * sLen;
      const wh = sPlacer.placeOnFacade(wMid, patioY + 0.38, 3.45);
      addBox(wh, ww, 0.76, 0.36, stoneMat, 0, 0, 0, true, true);
      addBox(wh, ww + 0.08, 0.1, 0.44, materials.c14CutStone, 0, 0.42, 0, true, true);
      flowerPot(wh, -ww * 0.25, 0.47, 0, 1.05, materials.c14FlowerMix);
      flowerPot(wh, ww * 0.22, 0.47, 0, 0.95, materials.c14FlowerViolet);
      p6Dec.add(wh);
    }
    // 2 small conical cypress shrubs flanking staircases
    for (const cypS of [0.145, 0.59]) {
      const ch = sPlacer.placeOnFacade(cypS, patioY, 1.15);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.55, 8), materials.c14CypressGreen);
      cone.position.y = 0.85;
      cone.castShadow = true;
      ch.add(cone);
      p6Dec.add(ch);
    }
    // 3 low black bollard lamps on low stone wall
    for (const blS of [0.05, 0.44, 0.93]) {
      const bh = sPlacer.placeOnFacade(blS, patioY + 0.95, 3.45);
      addBox(bh, 0.1, 0.28, 0.1, materials.iron, 0, 0, 0);
      const bg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.16), aptGlassMat);
      bg.position.y = 0.22;
      bh.add(bg);
      const bc = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.12, 4), materials.iron);
      bc.rotation.y = Math.PI / 4;
      bc.position.y = 0.36;
      bh.add(bc);
      p6Dec.add(bh);
    }
  }

  // --- PART 7: REAR LOW ANNEX BEHIND PART6 ---
  if (part7) {
    const elevs = part7.exterior.map(([x, z]) => getElevation(x, z));
    const wingTopY = Math.max(...elevs) + 3.0;
    addFlatWingRoofCap(group, part7.exterior, wingTopY, darkRoofMat, 3.4);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    customStyleLabel: 'Arquitectura real modelada en 3D (portada espantabrujas, apartamentos y pasadizo)',
  };
}
