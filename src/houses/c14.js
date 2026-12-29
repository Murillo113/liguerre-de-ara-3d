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
  let lanternRef = null;
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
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

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c14Stone.map,
    bumpMap: materials.c14Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const darkRoofMat = createRoofMaterial(materials.c14DarkRoof, 1.0, 1.0);

  // Build walls for all 7 Catastro parts with unified Sobrarbe rubble stone masonry
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const maxGroundY = Math.max(...elevs);
    const baseY = minGroundY - 3.6;

    // Unify part1 + part2 + part3 to clean 3-story eaveY (eliminates protruding 4th-story box!)
    let wallTopY;
    if (mainSet.has(part)) {
      wallTopY = unifiedEaveY;
    } else {
      wallTopY = Math.min(unifiedEaveY - 0.55, maxGroundY + 0.35 + Math.max(1, part.floors) * 2.65);
    }
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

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
      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.6, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontFacade };
      if (!isFrontFacade && edgeLen >= 3.6) {
        const isInternalSeam =
          (part === part1 && i === 4) ||
          (part === part2 && (i === 1 || i === 3)) ||
          (part === part3 && i === 2);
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
        height: wallTopY - (midGroundY - 0.15),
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
  lanternRef = { glassMat: lGlassMat, light: lLight };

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

  // Secondary stepped rear barn wings (part4..part7) get neat dark-roof caps below main ridge
  for (const part of b.parts) {
    if (mainSet.has(part)) continue;
    const elevs = part.exterior.map(([x, z]) => getElevation(x, z));
    const maxG = Math.max(...elevs);
    const wingTopY = Math.min(unifiedEaveY - 0.55, maxG + 0.35 + Math.max(1, part.floors) * 2.65);
    addFlatWingRoofCap(group, part.exterior, wingTopY, darkRoofMat, 3.4);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRef,
    customStyleLabel: 'Arquitectura real modelada en 3D (portada de piedra y espantabrujas)',
  };
}
