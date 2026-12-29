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
 * Adds a simple stone-framed dark-wood window to C-12 rear/secondary stone walls.
 */
function decorateC12SecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 3.6 || floors < 1) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);

  const numCols = Math.max(1, Math.min(3, Math.floor((len - 1.6) / 4.2)));
  for (let f = 1; f < Math.min(floors, 3); f++) {
    const wy = eGroundY + f * 2.95 + 0.6;
    if (wy + 0.95 > wallTopY) continue;
    for (let c = 0; c < numCols; c++) {
      const t = (c + 1) / (numCols + 1);
      const holder = new THREE.Group();
      holder.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      holder.rotation.y = yaw;
      addBox(holder, 1.0, 1.38, 0.08, materials.c12DoorStone, 0, 0, 0.03);
      addBox(holder, 0.74, 1.12, 0.05, materials.c12DarkTimber, 0, 0, 0.06);
      addBox(holder, 0.58, 0.92, 0.04, materials.darkGlass, 0, 0, 0.078);
      decGroup.add(holder);
    }
  }
}

/**
 * Builds a C-12 window with crisp white surround, gentle segmental-arched top,
 * cool blue-grey recessed interior reveal, dark timber casement frame, and optional
 * low black wrought-iron railing (antepecho).
 */
function buildC12Window(holder, outerW, outerH, hasAntepecho, materials) {
  const frameT = 0.14;
  const archRise = 0.11;
  const halfW = outerW * 0.5;
  const halfH = outerH * 0.5;
  const inW = outerW - frameT * 2;
  const inH = outerH - frameT * 2;

  // White jambs & sill
  addBox(holder, frameT, outerH - frameT, 0.09, materials.c12WhiteTrim, -halfW + frameT * 0.5, -frameT * 0.5, 0.055, true);
  addBox(holder, frameT, outerH - frameT, 0.09, materials.c12WhiteTrim, halfW - frameT * 0.5, -frameT * 0.5, 0.055, true);
  addBox(holder, outerW + 0.04, frameT, 0.11, materials.c12WhiteTrim, 0, -halfH + frameT * 0.5, 0.065, true);

  // Explicit segmental-arched white top lintel
  const headShape = new THREE.Shape();
  headShape.moveTo(-halfW, 0);
  headShape.quadraticCurveTo(0, archRise, halfW, 0);
  headShape.lineTo(halfW, frameT + 0.02);
  headShape.quadraticCurveTo(0, archRise + frameT + 0.02, -halfW, frameT + 0.02);
  headShape.closePath();
  const headMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(headShape, { depth: 0.09, bevelEnabled: false, curveSegments: 14 }),
    materials.c12WhiteTrim
  );
  headMesh.position.set(0, halfH - frameT, 0.01);
  headMesh.castShadow = true;
  holder.add(headMesh);

  // Cool pale blue-grey recessed interior reveal backdrop + side cheeks
  const revShape = new THREE.Shape();
  revShape.moveTo(-inW * 0.5, -inH * 0.5);
  revShape.lineTo(inW * 0.5, -inH * 0.5);
  revShape.lineTo(inW * 0.5, inH * 0.5);
  revShape.quadraticCurveTo(0, inH * 0.5 + archRise, -inW * 0.5, inH * 0.5);
  revShape.closePath();
  const revMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(revShape, 12),
    materials.c12RevealBlueGrey
  );
  revMesh.position.set(0, 0, 0.032);
  holder.add(revMesh);

  // Angled/recessed cheek strips framing the blue-grey embrasure
  addBox(holder, 0.11, inH, 0.065, materials.c12RevealBlueGrey, -inW * 0.5 + 0.055, 0, 0.058);
  addBox(holder, 0.11, inH, 0.065, materials.c12RevealBlueGrey, inW * 0.5 - 0.055, 0, 0.058);
  addBox(holder, inW, 0.09, 0.065, materials.c12RevealBlueGrey, 0, -inH * 0.5 + 0.045, 0.058);

  // Dark timber window casing & reflective glass set slightly deeper inside blue-grey reveal
  const winW = inW - 0.18;
  const winH = inH - 0.14;
  addBox(holder, winW, winH, 0.035, materials.c12DarkTimber, 0, -0.02, 0.048);
  const paneW = (winW - 0.11) * 0.5;
  const paneH = winH - 0.14;
  addBox(holder, paneW, paneH, 0.028, materials.darkGlass, -paneW * 0.5 - 0.018, -0.02, 0.06);
  addBox(holder, paneW, paneH, 0.028, materials.darkGlass, paneW * 0.5 + 0.018, -0.02, 0.06);
  // Subtle vertical center mullion
  addBox(holder, 0.04, winH - 0.04, 0.042, materials.c12DarkTimber, 0, -0.02, 0.068);
  // Subtle upper transom line
  addBox(holder, winW - 0.04, 0.04, 0.04, materials.c12DarkTimber, 0, winH * 0.22, 0.068);

  // Low black wrought-iron antepecho railing on 1st & 2nd floor windows
  if (hasAntepecho) {
    const railH = Math.min(0.56, winH * 0.34);
    const railBot = -inH * 0.5 + 0.04;
    const railZ = 0.115;
    addBox(holder, inW - 0.02, 0.032, 0.032, materials.iron, 0, railBot + railH, railZ);
    addBox(holder, inW - 0.02, 0.026, 0.026, materials.iron, 0, railBot + 0.04, railZ);
    const numBars = Math.max(5, Math.round(inW * 6.5));
    for (let i = 0; i < numBars; i++) {
      const t = i / (numBars - 1);
      const bx = (t - 0.5) * (inW - 0.14);
      addBox(holder, 0.02, railH, 0.02, materials.iron, bx, railBot + railH * 0.5, railZ);
    }
  }
}

/**
 * Builds the center 1st-floor tall recessed Juliet balcony door with projecting stone sill
 * and vertical-bar black wrought-iron railing.
 */
function buildC12CenterJulietBalcony(holder, outerW, outerH, materials) {
  const frameT = 0.14;
  const archRise = 0.14;
  const halfW = outerW * 0.5;
  const halfH = outerH * 0.5;
  const inW = outerW - frameT * 2;
  const inH = outerH - frameT;

  // White surround jambs
  addBox(holder, frameT, outerH - frameT, 0.095, materials.c12WhiteTrim, -halfW + frameT * 0.5, -frameT * 0.5, 0.055, true);
  addBox(holder, frameT, outerH - frameT, 0.095, materials.c12WhiteTrim, halfW - frameT * 0.5, -frameT * 0.5, 0.055, true);

  // White segmental-arched head
  const headShape = new THREE.Shape();
  headShape.moveTo(-halfW, 0);
  headShape.quadraticCurveTo(0, archRise, halfW, 0);
  headShape.lineTo(halfW, frameT + 0.03);
  headShape.quadraticCurveTo(0, archRise + frameT + 0.03, -halfW, frameT + 0.03);
  headShape.closePath();
  const headMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(headShape, { depth: 0.095, bevelEnabled: false, curveSegments: 16 }),
    materials.c12WhiteTrim
  );
  headMesh.position.set(0, halfH - frameT, 0.01);
  headMesh.castShadow = true;
  holder.add(headMesh);

  // Deep blue-grey recessed interior reveal
  const revShape = new THREE.Shape();
  revShape.moveTo(-inW * 0.5, -halfH);
  revShape.lineTo(inW * 0.5, -halfH);
  revShape.lineTo(inW * 0.5, halfH - frameT);
  revShape.quadraticCurveTo(0, halfH - frameT + archRise, -inW * 0.5, halfH - frameT);
  revShape.closePath();
  const revMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(revShape, 14),
    materials.c12RevealBlueGrey
  );
  revMesh.position.set(0, 0, 0.032);
  holder.add(revMesh);

  // Cheek panels for extra recessed depth
  addBox(holder, 0.14, inH, 0.075, materials.c12RevealBlueGrey, -inW * 0.5 + 0.07, -frameT * 0.5, 0.06);
  addBox(holder, 0.14, inH, 0.075, materials.c12RevealBlueGrey, inW * 0.5 - 0.07, -frameT * 0.5, 0.06);

  // Dark wood French balcony doors inside reveal
  const dW = inW - 0.24;
  const dH = inH - 0.12;
  addBox(holder, dW, dH, 0.04, materials.c12DarkTimber, 0, -frameT * 0.5 - 0.04, 0.048);
  const pW = (dW - 0.12) * 0.5;
  addBox(holder, pW, dH * 0.62, 0.03, materials.darkGlass, -pW * 0.5 - 0.018, 0.14, 0.062);
  addBox(holder, pW, dH * 0.62, 0.03, materials.darkGlass, pW * 0.5 + 0.018, 0.14, 0.062);
  addBox(holder, 0.04, dH, 0.045, materials.c12DarkTimber, 0, -frameT * 0.5 - 0.04, 0.07);

  // Projecting stone balcony sill slab
  const slabW = outerW + 0.14;
  const slabD = 0.36;
  addBox(holder, slabW, 0.11, slabD, materials.c12DoorStone, 0, -halfH - 0.04, slabD * 0.5 + 0.02, true);

  // Vertical-bar black wrought-iron Juliet railing
  const railH = 1.0;
  const railBot = -halfH + 0.02;
  const frontZ = slabD - 0.03;
  addBox(holder, slabW - 0.04, 0.038, 0.038, materials.iron, 0, railBot + railH, frontZ);
  addBox(holder, slabW - 0.04, 0.03, 0.03, materials.iron, 0, railBot + 0.09, frontZ);
  const numBars = 11;
  for (let i = 0; i < numBars; i++) {
    const bx = ((i / (numBars - 1)) - 0.5) * (slabW - 0.14);
    addBox(holder, 0.022, railH, 0.022, materials.iron, bx, railBot + railH * 0.5, frontZ);
  }
  for (const sx of [-(slabW * 0.5 - 0.03), slabW * 0.5 - 0.03]) {
    addBox(holder, 0.032, 0.038, slabD - 0.05, materials.iron, sx, railBot + railH, slabD * 0.5 + 0.01);
    addBox(holder, 0.028, 0.028, slabD - 0.05, materials.iron, sx, railBot + 0.09, slabD * 0.5 + 0.01);
  }
}

/**
 * Builds the signature 2nd-floor wide recessed basket-handle arched loggia gallery
 * (arco carpanel) with vaulted blue-grey backdrop, 7 sculpted stone corbels (ménsulas),
 * stone balcony slab, and ornate bowed/scrolled black wrought-iron railing.
 */
function buildC12ArchedLoggia(holder, materials) {
  const outerW = 3.04;
  const outerH = 2.28;
  const trimT = 0.16;
  const halfOW = outerW * 0.5;
  const halfOH = outerH * 0.5;
  const inW = outerW - trimT * 2;
  const halfIW = inW * 0.5;
  const springY = halfOH - 0.72; // where straight jambs curve into basket-handle arch
  const archTopY = halfOH - trimT;

  // 1. White carpanel arch surround (extruded hollow frame)
  const frameShape = new THREE.Shape();
  frameShape.moveTo(-halfOW, -halfOH);
  frameShape.lineTo(-halfOW, springY + 0.04);
  frameShape.bezierCurveTo(-halfOW, halfOH + 0.06, -halfOW * 0.45, halfOH + 0.14, 0, halfOH + 0.14);
  frameShape.bezierCurveTo(halfOW * 0.45, halfOH + 0.14, halfOW, halfOH + 0.06, halfOW, springY + 0.04);
  frameShape.lineTo(halfOW, -halfOH);
  frameShape.lineTo(halfIW, -halfOH);
  frameShape.lineTo(halfIW, springY);
  frameShape.bezierCurveTo(halfIW, archTopY - 0.02, halfIW * 0.44, archTopY + 0.12, 0, archTopY + 0.12);
  frameShape.bezierCurveTo(-halfIW * 0.44, archTopY + 0.12, -halfIW, archTopY - 0.02, -halfIW, springY);
  frameShape.lineTo(-halfIW, -halfOH);
  frameShape.closePath();

  const frameMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(frameShape, { depth: 0.1, bevelEnabled: false, curveSegments: 22 }),
    materials.c12WhiteTrim
  );
  frameMesh.position.set(0, 0, 0.02);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  holder.add(frameMesh);

  // 2. Vaulted blue-grey loggia backdrop with normalized UVs mapped to the opening shape
  const innerShape = new THREE.Shape();
  innerShape.moveTo(-halfIW, -halfOH);
  innerShape.lineTo(halfIW, -halfOH);
  innerShape.lineTo(halfIW, springY);
  innerShape.bezierCurveTo(halfIW, archTopY - 0.02, halfIW * 0.44, archTopY + 0.12, 0, archTopY + 0.12);
  innerShape.bezierCurveTo(-halfIW * 0.44, archTopY + 0.12, -halfIW, archTopY - 0.02, -halfIW, springY);
  innerShape.closePath();

  const vaultGeo = new THREE.ShapeGeometry(innerShape, 22);
  const vPos = vaultGeo.attributes.position;
  const vUv = vaultGeo.attributes.uv;
  const totalVH = (archTopY + 0.12) - (-halfOH);
  for (let i = 0; i < vPos.count; i++) {
    const ux = (vPos.getX(i) + halfIW) / inW;
    const uy = (vPos.getY(i) + halfOH) / totalVH;
    vUv.setXY(i, ux, uy);
  }
  vUv.needsUpdate = true;
  const vaultMesh = new THREE.Mesh(vaultGeo, materials.c12LoggiaVaultMat);
  vaultMesh.position.set(0, 0, 0.036);
  holder.add(vaultMesh);

  // 3. Subtle recessed side jambs in cool blue-grey
  addBox(holder, 0.09, springY + halfOH, 0.12, materials.c12RevealBlueGrey, -halfIW + 0.045, (-halfOH + springY) * 0.5, 0.068);
  addBox(holder, 0.09, springY + halfOH, 0.12, materials.c12RevealBlueGrey, halfIW - 0.045, (-halfOH + springY) * 0.5, 0.068);

  // 4. Projecting molded stone balcony slab
  const slabW = 3.14;
  const slabD = 0.62;
  addBox(holder, slabW, 0.14, slabD, materials.c12DoorStone, 0, -halfOH - 0.05, slabD * 0.5 + 0.02, true);
  addBox(holder, slabW + 0.06, 0.06, slabD + 0.04, materials.c12DoorStone, 0, -halfOH - 0.02, slabD * 0.5 + 0.02, true);

  // 5. 7 sculpted stepped stone corbels (ménsulas) under slab
  const numCorbels = 7;
  for (let i = 0; i < numCorbels; i++) {
    const t = i / (numCorbels - 1);
    const cx = -1.36 + t * 2.72;
    addBox(holder, 0.16, 0.16, 0.46, materials.c12DoorStone, cx, -halfOH - 0.18, 0.25, true);
    addBox(holder, 0.14, 0.16, 0.28, materials.c12DoorStone, cx, -halfOH - 0.30, 0.16, true);
  }

  // 6. Ornate bowed black wrought-iron railing with decorative central rings
  const railH = 0.96;
  const railBot = -halfOH + 0.02;
  const frontZ = slabD - 0.05;
  addBox(holder, slabW - 0.06, 0.042, 0.042, materials.iron, 0, railBot + railH, frontZ);
  addBox(holder, slabW - 0.06, 0.032, 0.032, materials.iron, 0, railBot + railH - 0.15, frontZ);
  addBox(holder, slabW - 0.06, 0.032, 0.032, materials.iron, 0, railBot + 0.12, frontZ);

  const numBars = 17;
  for (let i = 0; i < numBars; i++) {
    const t = i / (numBars - 1);
    const bx = (t - 0.5) * (slabW - 0.16);
    const bulge = Math.sin(t * Math.PI) * 0.065;
    addBox(holder, 0.024, railH, 0.024, materials.iron, bx, railBot + railH * 0.5, frontZ + bulge);
    if (i % 2 === 1 && i < numBars - 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.068, 0.012, 6, 12),
        materials.iron
      );
      ring.position.set(bx, railBot + railH - 0.075, frontZ + bulge);
      holder.add(ring);
    }
  }

  // Center oval medallion scroll on railing front
  const centerScroll = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.016, 6, 16),
    materials.iron
  );
  centerScroll.position.set(0, railBot + railH * 0.52, frontZ + 0.075);
  holder.add(centerScroll);

  // Side return railings back into wall
  for (const sx of [-(slabW * 0.5 - 0.04), slabW * 0.5 - 0.04]) {
    addBox(holder, 0.038, 0.042, slabD - 0.06, materials.iron, sx, railBot + railH, slabD * 0.5 + 0.01);
    addBox(holder, 0.032, 0.032, slabD - 0.06, materials.iron, sx, railBot + 0.12, slabD * 0.5 + 0.01);
    addBox(holder, 0.024, railH, 0.024, materials.iron, sx, railBot + railH * 0.5, slabD * 0.5 + 0.01);
  }
}

/**
 * Adds a prominent Pyrenean wooden gable dormer (buhardilla) rising from the South roof slope.
 */
function addC12Dormer(group, mainOBB, uOffset, unifiedEaveY, ridgeH, warmStoneMat, clayRoofMat, materials, fYaw) {
  const vFront = -mainOBB.lenV * 0.5 + 0.92;
  const vBack = -0.35;
  const bodyDepth = vBack - vFront;
  const vMid = (vFront + vBack) * 0.5;
  const bodyW = 1.56;
  const bodyBotY = unifiedEaveY + 0.05;
  const eaveY = unifiedEaveY + 1.88;
  const peakY = unifiedEaveY + Math.min(ridgeH - 0.55, 2.78);
  const bodyH = eaveY - bodyBotY;

  const dGroup = new THREE.Group();
  dGroup.position.set(
    mainOBB.cx + uOffset * mainOBB.ux + vMid * mainOBB.vx,
    0,
    mainOBB.cz + uOffset * mainOBB.uz + vMid * mainOBB.vz
  );
  // Local +Z faces outward South (-v); local +X goes along +u (viewer's right / East)
  dGroup.rotation.y = fYaw;

  const frontZ = bodyDepth * 0.5;

  // Stone side cheeks & core deeply embedded into main roof slope
  addBox(dGroup, bodyW, bodyH, bodyDepth, warmStoneMat, 0, bodyBotY + bodyH * 0.5, 0, true, true);

  // Dark timber window framing & glass centered on front gable face
  const winW = 1.24;
  const winH = 1.06;
  const winY = unifiedEaveY + 1.28;
  addBox(dGroup, winW + 0.16, winH + 0.16, 0.1, materials.c12DarkTimber, 0, winY, frontZ + 0.04, true);
  addBox(dGroup, winW, winH, 0.06, materials.darkGlass, 0, winY, frontZ + 0.08);
  addBox(dGroup, 0.05, winH, 0.075, materials.c12DarkTimber, 0, winY, frontZ + 0.095);
  addBox(dGroup, winW + 0.22, 0.1, 0.14, materials.c12DarkTimber, 0, winY - winH * 0.5 - 0.05, frontZ + 0.08);

  // Closed triangular dark-timber gable pediment above dormer window
  const gHalfW = bodyW * 0.5 + 0.04;
  const gGeo = new THREE.ShapeGeometry(
    (() => {
      const sh = new THREE.Shape();
      sh.moveTo(-gHalfW, eaveY - 0.04);
      sh.lineTo(gHalfW, eaveY - 0.04);
      sh.lineTo(0, peakY);
      sh.closePath();
      return sh;
    })()
  );
  const gMat = materials.c12DarkTimber.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(gGeo, gMat);
  gMesh.position.z = frontZ + 0.05;
  gMesh.castShadow = true;
  dGroup.add(gMesh);

  // Back gable closure inside roof slope
  const gBack = gMesh.clone();
  gBack.position.z = -bodyDepth * 0.5;
  dGroup.add(gBack);

  // Mini pitched clay-tile roof with generous front & side timber overhang
  const roofOverFront = 0.62;
  const roofHalfW = 1.18;
  const roofEaveY = eaveY - 0.12;
  const zF = frontZ + roofOverFront;
  const zB = -bodyDepth * 0.5 - 0.18;
  const rGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    // Left slope (-x)
    -roofHalfW, roofEaveY, zB,
    -roofHalfW, roofEaveY, zF,
    0, peakY + 0.08, zF,
    -roofHalfW, roofEaveY, zB,
    0, peakY + 0.08, zF,
    0, peakY + 0.08, zB,
    // Right slope (+x)
    roofHalfW, roofEaveY, zF,
    roofHalfW, roofEaveY, zB,
    0, peakY + 0.08, zB,
    roofHalfW, roofEaveY, zF,
    0, peakY + 0.08, zB,
    0, peakY + 0.08, zF,
  ]);
  const rUv = new Float32Array([
    0, 0, 1.2, 0, 1.2, 0.7,
    0, 0, 1.2, 0.7, 0, 0.7,
    0, 0, 1.2, 0, 1.2, 0.7,
    0, 0, 1.2, 0.7, 0, 0.7,
  ]);
  rGeo.setAttribute('position', new THREE.BufferAttribute(rPos, 3));
  rGeo.setAttribute('uv', new THREE.BufferAttribute(rUv, 2));
  rGeo.computeVertexNormals();
  const mRoofMat = clayRoofMat.clone();
  mRoofMat.side = THREE.DoubleSide;
  const mRoofMesh = new THREE.Mesh(rGeo, mRoofMat);
  mRoofMesh.castShadow = true;
  mRoofMesh.receiveShadow = true;
  dGroup.add(mRoofMesh);

  // Timber ridge beam, bargeboards & projecting eave brackets
  const rLen = zF - zB;
  const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, rLen + 0.14, 6), materials.c12DarkTimber);
  ridgeCap.rotation.x = Math.PI / 2;
  ridgeCap.position.set(0, peakY + 0.12, (zF + zB) * 0.5);
  dGroup.add(ridgeCap);

  // Slanted front timber bargeboards (tableros de borde)
  const bargeLen = Math.hypot(roofHalfW, (peakY + 0.08) - roofEaveY);
  const bargeAng = Math.atan2((peakY + 0.08) - roofEaveY, roofHalfW);
  for (const sx of [-1, 1]) {
    const barge = new THREE.Mesh(new THREE.BoxGeometry(bargeLen + 0.08, 0.14, 0.08), materials.c12DarkTimber);
    barge.position.set(sx * roofHalfW * 0.5, (roofEaveY + peakY + 0.08) * 0.5 - 0.04, zF + 0.01);
    barge.rotation.z = -sx * bargeAng;
    barge.castShadow = true;
    dGroup.add(barge);

    // Timber eave bracket (canecillo / ménsula de madera) under side overhang
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.58), materials.c12DarkTimber);
    bracket.position.set(sx * (bodyW * 0.5 + 0.12), eaveY - 0.18, frontZ + 0.28);
    bracket.castShadow = true;
    dGroup.add(bracket);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.11), materials.c12DarkTimber);
    strut.position.set(sx * (bodyW * 0.5 + 0.08), eaveY - 0.42, frontZ + 0.18);
    strut.rotation.x = -0.58;
    dGroup.add(strut);
  }

  group.add(dGroup);
}

/**
 * Helper to add a vintage black wrought-iron wall lantern with emissive glass + point light.
 */
function addWallLantern(parent, armOffsetX, armDirX, armLen, y, z, materials) {
  const lampGroup = new THREE.Group();
  lampGroup.position.set(armOffsetX, y, z);

  addBox(lampGroup, 0.05, 0.26, 0.05, materials.iron, 0, -0.04, 0.03);
  addBox(lampGroup, 0.04, 0.04, armLen, materials.iron, armDirX * 0.06, 0.06, armLen * 0.5);
  const strut = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.24, 0.03), materials.iron);
  strut.position.set(armDirX * 0.04, -0.03, armLen * 0.36);
  strut.rotation.x = 0.72;
  lampGroup.add(strut);

  const headX = armDirX * 0.06;
  const headZ = armLen - 0.04;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.14, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(headX, 0.0, headZ);
  lampGroup.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.21, 0.16), glassMat);
  glass.position.set(headX, -0.15, headZ);
  lampGroup.add(glass);

  const light = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
  light.position.set(headX, -0.19, headZ + 0.14);
  lampGroup.add(light);

  parent.add(lampGroup);
  return { glassMat, light };
}

/**
 * Casa C-12 (C/ Única, nº 11): fachada principal Sur en revoco ocre-crema con esquinales
 * bicolor rojo/blanco, dos impostas blancas, cornisa con dientecillos, 5 vanos con derrames
 * gris-azulados, portada en piedra con placa "11A", gran galería en arco carpanel sobre
 * 7 ménsulas, 2 buhardillas de madera en cubierta unificada de teja árabe, hastial Este y
 * ala Oeste de piedra cálida vista con verja de patio y faroles de pared.
 */
export function buildHouseC12(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4')) || b.parts[0];
  const part5 = b.parts.find((p) => p.id.endsWith('_part5'));
  const part6 = b.parts.find((p) => p.id.endsWith('_part6'));
  const mainSet = new Set([part4, part5, part6].filter(Boolean));

  // Locate part4's exact South street-facing facade (nz > 0.7, length ~16.10 m)
  let frontIdx = -1;
  let frontLen = -1;
  for (let i = 0; i < part4.exterior.length; i++) {
    const p1 = part4.exterior[i];
    const p2 = part4.exterior[(i + 1) % part4.exterior.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz);
    const nz = -dx / (len || 1);
    if (nz > 0.7 && len > frontLen) {
      frontLen = len;
      frontIdx = i;
    }
  }
  const fp1 = part4.exterior[frontIdx]; // SE corner (viewer's RIGHT, s=1)
  const fp2 = part4.exterior[(frontIdx + 1) % part4.exterior.length]; // SW corner (viewer's LEFT, s=0)
  const fdx = fp2[0] - fp1[0];
  const fdz = fp2[1] - fp1[1];
  const flen = Math.hypot(fdx, fdz);
  const fnx = fdz / flen;
  const fnz = -fdx / flen;

  const leftGroundY = getElevation(fp2[0], fp2[1]);
  const rightGroundY = getElevation(fp1[0], fp1[1]);
  const unifiedEaveY = Math.max(leftGroundY, rightGroundY) + 9.55;

  const mainMinGroundY = Math.min(
    ...[...mainSet].flatMap((p) => p.exterior.map(([x, z]) => getElevation(x, z)))
  );
  const mainBaseY = mainMinGroundY - 3.6;

  const part2MaxG = part2 ? Math.max(...part2.exterior.map(([x, z]) => getElevation(x, z))) : 8.73;
  const part2WallTopY = part2MaxG + 5.75;
  const part3MaxG = part3 ? Math.max(...part3.exterior.map(([x, z]) => getElevation(x, z))) : 8.89;
  const part3WallTopY = part3MaxG + 1.55;
  const part1MaxG = part1 ? Math.max(...part1.exterior.map(([x, z]) => getElevation(x, z))) : 7.99;
  const part1WallTopY = part1MaxG + 4.9;

  const ochrePlasterMat = new THREE.MeshStandardMaterial({
    map: materials.c12OchrePlaster.map,
    bumpMap: materials.c12OchrePlaster.bumpMap,
    bumpScale: 0.055,
    roughness: 0.9,
    metalness: 0.01,
  });
  const warmStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c12WarmStone.map,
    bumpMap: materials.c12WarmStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const clayRoofMat = createRoofMaterial(materials.roofs[1], 1.0, 1.0);

  // Build walls for all 6 Catastro parts
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const isMain = mainSet.has(part);
    const baseY = isMain ? mainBaseY : minGroundY - 3.6;

    let wallTopY;
    if (isMain) wallTopY = unifiedEaveY;
    else if (part === part2) wallTopY = part2WallTopY;
    else if (part === part3) wallTopY = part3WallTopY;
    else if (part === part1) wallTopY = part1WallTopY;
    else wallTopY = minGroundY + 4.5;

    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;
    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFrontFacade = part === part4 && i === frontIdx;
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const tileM = isFrontFacade ? 3.2 : 3.6;
      const wallMat = isFrontFacade ? ochrePlasterMat : warmStoneMat;
      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, tileM, false);
      const mesh = new THREE.Mesh(wGeo, wallMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFrontFacade };
      group.add(mesh);
      clickableMeshes.push(mesh);

      // Per-wall photo preview overlay
      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, tileM, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontFacade };

      // Skip secondary windows on seams and hand-modeled walls
      const isSeam =
        (part === part4 && i === 3) ||
        (part === part5 && (i === 0 || i === 2)) ||
        (part === part6 && i === 0) ||
        (part === part3 && (i === 1 || i === 2 || i === 3)) ||
        (part === part2 && (i === 4 || i === 5)) ||
        (part === part1 && (i === 1 || i === 2 || i === 3));
      const isHandEast =
        (part === part4 && i === 0) ||
        (part === part5 && i === 3) ||
        (part === part6 && i === 3);
      const isHandWestWing = part === part2 && i === 1;
      const isPart3Front = part === part3 && i === 0;
      const isPart4West = part === part4 && i === 2;

      if (!isFrontFacade && !isSeam && !isHandEast && !isHandWestWing && !isPart3Front && !isPart4West && edgeLen >= 3.8 && part !== part3) {
        const eGroundY = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        decorateC12SecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, Math.min(part.floors, 3), materials);
      }

      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isFrontFacade
          ? `Fachada principal (Sur) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen),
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

  // --- SOUTH MAIN OCHRE FACADE (part4 e1, 16.10 m) ---
  const frontDec = mainFacadeInfo.decGroup;
  const { fYaw, placeOnFacade, groundAtS } = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);

  // 1. Iconic alternating terracotta-red & crisp white corner quoins up BOTH West & East corners
  const qBase = Math.min(leftGroundY, rightGroundY) - 0.55;
  const qTop = unifiedEaveY - 0.36;
  const qCount = 24;
  const qStep = (qTop - qBase) / qCount;
  for (let i = 0; i < qCount; i++) {
    const qMat = i % 2 === 0 ? materials.c12QuoinRed : materials.c12WhiteTrim;
    const qy = qBase + (i + 0.5) * qStep;
    const qH = qStep * 0.99;
    // Left (SW) corner wrapping slightly onto West wall
    const qLeft = placeOnFacade(0, qy, 0);
    addBox(qLeft, 0.62, qH, 0.09, qMat, 0.31, 0, 0.04, true);
    addBox(qLeft, 0.09, qH, 0.30, qMat, -0.02, 0, -0.10, true);
    frontDec.add(qLeft);
    // Right (SE) corner wrapping slightly onto East stone gable wall
    const qRight = placeOnFacade(1, qy, 0);
    addBox(qRight, 0.62, qH, 0.09, qMat, -0.31, 0, 0.04, true);
    addBox(qRight, 0.09, qH, 0.30, qMat, 0.02, 0, -0.10, true);
    frontDec.add(qRight);
  }

  // 2. Two crisp white decorative horizontal imposta bands (between PB↔P1 and P1↔P2)
  const imposta1Y = unifiedEaveY - 6.32;
  const imposta2Y = unifiedEaveY - 3.22;
  const imp1H = placeOnFacade(0.5, imposta1Y, 0.035);
  addBox(imp1H, flen - 1.2, 0.22, 0.06, materials.c12ImpostaMat, 0, 0, 0);
  frontDec.add(imp1H);
  const imp2H = placeOnFacade(0.5, imposta2Y, 0.035);
  addBox(imp2H, flen - 1.2, 0.22, 0.06, materials.c12ImpostaMat, 0, 0, 0);
  frontDec.add(imp2H);

  // 3. White eaves soffit / cornice & dentil frieze (cenefa de dientecillos)
  const soffitH = placeOnFacade(0.5, unifiedEaveY - 0.14, 0.24);
  addBox(soffitH, flen + 0.88, 0.16, 0.56, materials.c12WhiteTrim, 0, 0, 0);
  frontDec.add(soffitH);

  const dentilH = placeOnFacade(0.5, unifiedEaveY - 0.42, 0.06);
  const dentilPlane = new THREE.Mesh(new THREE.PlaneGeometry(flen - 0.1, 0.3), materials.c12DentilMat);
  dentilH.add(dentilPlane);
  frontDec.add(dentilH);

  // 4. Pale zinc rain gutter + vertical downspouts
  const gutterH = placeOnFacade(0.5, unifiedEaveY - 0.18, 0.48);
  const gutterCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, flen + 0.96, 8), materials.c12GutterMetal);
  gutterCyl.rotation.z = Math.PI / 2;
  gutterH.add(gutterCyl);
  frontDec.add(gutterH);

  // Prominent right downspout just inside the SE red/white quoins
  const rPipeG = groundAtS(0.946);
  const rPipeTop = unifiedEaveY - 0.36;
  const rPipeLen = rPipeTop - (rPipeG - 0.1);
  const rPipeH = placeOnFacade(0.946, (rPipeTop + rPipeG - 0.1) * 0.5, 0.11);
  rPipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, rPipeLen, 8), materials.c12GutterMetal));
  frontDec.add(rPipeH);
  const rElbowH = placeOnFacade(0.946, unifiedEaveY - 0.27, 0.29);
  const rElbow = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.42, 8), materials.c12GutterMetal);
  rElbow.rotation.x = 1.12;
  rElbowH.add(rElbow);
  frontDec.add(rElbowH);

  // Slender left downspout tucked along far-left edge
  const lPipeG = groundAtS(0.015);
  const lPipeLen = rPipeTop - (lPipeG - 0.1);
  const lPipeH = placeOnFacade(0.015, (rPipeTop + lPipeG - 0.1) * 0.5, 0.1);
  lPipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, lPipeLen, 8), materials.c12GutterMetal));
  frontDec.add(lPipeH);

  // 5. Symmetrical 5-bay layout across 3 floors
  const yFloor1 = unifiedEaveY - 4.76;
  const yFloor2 = unifiedEaveY - 1.78;
  const sideBays = [
    { s: 0.13, gw: 1.04, gh: 1.46, uw: 1.04, uh: 1.96 },
    { s: 0.265, gw: 1.04, gh: 1.46, uw: 1.04, uh: 1.96 },
    { s: 0.685, gw: 1.12, gh: 1.48, uw: 1.12, uh: 1.96 },
    { s: 0.84, gw: 1.44, gh: 1.52, uw: 1.46, uh: 2.02 },
  ];

  for (const bay of sideBays) {
    // Ground floor rectangular white-trimmed window
    const gH = placeOnFacade(bay.s, groundAtS(bay.s) + 1.48, 0.02);
    buildC12Window(gH, bay.gw, bay.gh, false, materials);
    frontDec.add(gH);

    // 1st floor tall window with iron antepecho
    const f1H = placeOnFacade(bay.s, yFloor1, 0.02);
    buildC12Window(f1H, bay.uw, bay.uh, true, materials);
    frontDec.add(f1H);

    // 2nd floor tall window with iron antepecho
    const f2H = placeOnFacade(bay.s, yFloor2, 0.02);
    buildC12Window(f2H, bay.uw, bay.uh, true, materials);
    frontDec.add(f2H);
  }

  // Center Bay 3 — Ground floor stone-framed doorway with "11A" plaque
  const doorS = 0.475;
  const doorG = groundAtS(doorS);
  const doorHld = placeOnFacade(doorS, doorG, 0.02);
  const dOpenW = 1.22;
  const dOpenH = 2.34;
  // Stone surround jambs & header
  addBox(doorHld, 0.2, dOpenH + 0.14, 0.14, materials.c12DoorStone, -dOpenW * 0.5 - 0.1, (dOpenH + 0.14) * 0.5 - 0.12, 0.06, true);
  addBox(doorHld, 0.2, dOpenH + 0.14, 0.14, materials.c12DoorStone, dOpenW * 0.5 + 0.1, (dOpenH + 0.14) * 0.5 - 0.12, 0.06, true);
  addBox(doorHld, dOpenW + 0.4, 0.22, 0.15, materials.c12DoorStone, 0, dOpenH + 0.02, 0.065, true);
  // Recessed dark double door + threshold step
  addBox(doorHld, dOpenW, dOpenH, 0.05, materials.belfryDark, 0, dOpenH * 0.5 - 0.1, 0.032);
  addBox(doorHld, dOpenW - 0.1, dOpenH - 0.08, 0.05, materials.c12DarkTimber, 0, dOpenH * 0.5 - 0.1, 0.045);
  addBox(doorHld, dOpenW * 0.5 - 0.12, dOpenH * 0.42, 0.03, materials.belfryDark, -dOpenW * 0.24, dOpenH * 0.65, 0.062);
  addBox(doorHld, dOpenW * 0.5 - 0.12, dOpenH * 0.42, 0.03, materials.belfryDark, dOpenW * 0.24, dOpenH * 0.65, 0.062);
  addBox(doorHld, dOpenW + 0.46, 0.18, 0.34, materials.c12DoorStone, 0, 0.02, 0.14, true);
  // Small dark "11A" house-number plaque centered above lintel
  addBox(doorHld, 0.36, 0.18, 0.04, materials.c12Plaque11A, 0, dOpenH + 0.28, 0.055);
  frontDec.add(doorHld);

  // Center Bay 3 — 1st floor Juliet balcony door
  const jBalH = placeOnFacade(doorS, imposta1Y + 1.38, 0.02);
  buildC12CenterJulietBalcony(jBalH, 1.46, 2.46, materials);
  frontDec.add(jBalH);

  // Center Bay 3 — 2nd floor signature wide arched loggia gallery with 7 corbels
  const loggiaH = placeOnFacade(doorS, imposta2Y + 1.32, 0.02);
  buildC12ArchedLoggia(loggiaH, materials);
  frontDec.add(loggiaH);

  // --- UNIFIED CLAY-TILE GABLE ROOF + TWO WOODEN DORMERS ---
  const ux = (fp1[0] - fp2[0]) / flen; // East-Southeast
  const uz = (fp1[1] - fp2[1]) / flen;
  const vx = -fnx; // North-Northeast (into house)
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
  const mainRidgeH = Math.min(3.5, Math.max(1.5, mainOBB.lenV * 0.5 * 0.64));
  addUnifiedGableRoof(group, mainOBB, unifiedEaveY, 0.64, clayRoofMat, warmStoneMat, materials, -1, false);

  // Two prominent wooden gable dormers (buhardillas) on South roof slope
  addC12Dormer(group, mainOBB, (0.24 - 0.5) * mainOBB.lenU, unifiedEaveY, mainRidgeH, warmStoneMat, clayRoofMat, materials, fYaw);
  addC12Dormer(group, mainOBB, (0.77 - 0.5) * mainOBB.lenU, unifiedEaveY, mainRidgeH, warmStoneMat, clayRoofMat, materials, fYaw);

  // --- EAST EXPOSED STONE GABLE END WALL (ep1 NE -> ep2 SE) ---
  const eastWallEntry = (part5 && wallsMap.get(`${part5.id}_e3`)) || mainFacadeInfo;
  const eastDec = eastWallEntry.decGroup;
  const ep1 = [33.54, -37.32]; // NE corner (viewer's RIGHT, s=1)
  const ep2 = [31.21, -27.17]; // SE corner (viewer's LEFT, s=0)
  const elen = Math.hypot(ep2[0] - ep1[0], ep2[1] - ep1[1]);
  const enx = (ep2[1] - ep1[1]) / elen;
  const enz = -(ep2[0] - ep1[0]) / elen;
  const eastPlacer = createFacadePlacer(ep1, ep2, enx, enz, getElevation);

  // 1. Vertical grey zinc downspout left-of-center (s=0.42)
  const ePipeG = eastPlacer.groundAtS(0.42);
  const ePipeTop = unifiedEaveY + 2.45;
  const ePipeH = eastPlacer.placeOnFacade(0.42, (ePipeTop + ePipeG - 0.1) * 0.5, 0.1);
  ePipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, ePipeTop - (ePipeG - 0.1), 8), materials.c12GutterMetal));
  eastDec.add(ePipeH);

  // 2. Vertical column of East stone wall openings (s=0.62)
  const eColS = 0.62;
  // Ground floor rustic doorway
  const eDoorG = eastPlacer.groundAtS(eColS);
  const eDoorH = eastPlacer.placeOnFacade(eColS, eDoorG, 0.03);
  addBox(eDoorH, 1.32, 0.2, 0.16, materials.c12DoorStone, 0, 2.18, 0.05, true);
  addBox(eDoorH, 1.04, 2.12, 0.08, materials.belfryDark, 0, 1.02, 0.03);
  addBox(eDoorH, 0.96, 2.04, 0.05, materials.c12DarkTimber, 0, 1.0, 0.045);
  eastDec.add(eDoorH);

  // Ground floor tiny vertical slit window to the right of doorway (s=0.77)
  const eSlitG = eastPlacer.groundAtS(0.77);
  const eSlitH = eastPlacer.placeOnFacade(0.77, eSlitG + 1.35, 0.03);
  addBox(eSlitH, 0.4, 0.9, 0.08, materials.c12DoorStone, 0, 0, 0.02);
  addBox(eSlitH, 0.26, 0.78, 0.08, materials.belfryDark, 0, 0, 0.035);
  eastDec.add(eSlitH);

  // 1st floor tall recessed window with low iron bar
  const eW1H = eastPlacer.placeOnFacade(eColS, yFloor1, 0.03);
  addBox(eW1H, 1.12, 0.16, 0.14, materials.c12DoorStone, 0, 0.9, 0.05, true);
  addBox(eW1H, 1.12, 0.14, 0.18, materials.c12DoorStone, 0, -0.88, 0.06, true);
  addBox(eW1H, 0.88, 1.66, 0.07, materials.belfryDark, 0, 0, 0.025);
  addBox(eW1H, 0.78, 1.56, 0.04, materials.darkGlass, 0, 0, 0.04);
  addBox(eW1H, 0.92, 0.03, 0.03, materials.iron, 0, -0.45, 0.1);
  eastDec.add(eW1H);

  // 2nd floor tall recessed balcony doorway with protruding black wrought-iron railing
  const eBalH = eastPlacer.placeOnFacade(eColS, yFloor2 - 0.1, 0.03);
  addBox(eBalH, 1.32, 0.18, 0.15, materials.c12DoorStone, 0, 1.08, 0.05, true);
  addBox(eBalH, 1.1, 2.04, 0.07, materials.belfryDark, 0, 0, 0.025);
  addBox(eBalH, 1.0, 1.94, 0.04, materials.c12DarkTimber, 0, 0, 0.042);
  addBox(eBalH, 1.32, 0.11, 0.4, materials.c12DoorStone, 0, -1.04, 0.2, true);
  addBox(eBalH, 1.26, 0.036, 0.036, materials.iron, 0, -0.06, 0.36);
  addBox(eBalH, 1.26, 0.03, 0.03, materials.iron, 0, -0.92, 0.36);
  for (let i = 0; i < 9; i++) {
    const bx = ((i / 8) - 0.5) * 1.18;
    addBox(eBalH, 0.022, 0.94, 0.022, materials.iron, bx, -0.52, 0.36);
  }
  for (const sx of [-0.61, 0.61]) {
    addBox(eBalH, 0.03, 0.036, 0.36, materials.iron, sx, -0.06, 0.18);
  }
  eastDec.add(eBalH);

  // Attic gable small dark rectangular window (s=0.56)
  const eAtticH = eastPlacer.placeOnFacade(0.56, unifiedEaveY + 1.25, 0.03);
  addBox(eAtticH, 0.78, 0.14, 0.12, materials.c12DoorStone, 0, 0.55, 0.04);
  addBox(eAtticH, 0.6, 0.98, 0.07, materials.belfryDark, 0, 0, 0.03);
  eastDec.add(eAtticH);

  // 3. Vintage wall lantern on NE far-right corner (lights up at dawn/dusk)
  const neLampHolder = eastPlacer.placeOnFacade(0.96, eastPlacer.groundAtS(0.96) + 3.45, 0.04);
  lanternRefs.push(addWallLantern(neLampHolder, 0, 1, 0.58, 0, 0, materials));
  eastDec.add(neLampHolder);

  // --- WEST WALL LANTERN (part4 e2, visible left corner of ochre block in photo) ---
  const westEdgeEntry = wallsMap.get(`${part4.id}_e2`);
  if (westEdgeEntry) {
    const wp1 = part4.exterior[2];
    const wp2 = part4.exterior[3];
    const wLen = Math.hypot(wp2[0] - wp1[0], wp2[1] - wp1[1]);
    const wPlacer = createFacadePlacer(wp1, wp2, (wp2[1] - wp1[1]) / wLen, -(wp2[0] - wp1[0]) / wLen, getElevation);
    const wLampH = wPlacer.placeOnFacade(0.75, wPlacer.groundAtS(0.75) + 3.85, 0.04);
    lanternRefs.push(addWallLantern(wLampH, 0, -1, 0.56, 0, 0, materials));
    westEdgeEntry.decGroup.add(wLampH);
  }

  // --- WEST LOWER STONE WING (part2, South-facing stone gable) ---
  if (part2) {
    const p2e5a = part2.exterior[5]; // (13.73, -43.35)
    const p2e5b = part2.exterior[0]; // (12.91, -35.08)
    const p2Len = Math.hypot(p2e5b[0] - p2e5a[0], p2e5b[1] - p2e5a[1]);
    const p2ux = (p2e5b[0] - p2e5a[0]) / p2Len;
    const p2uz = (p2e5b[1] - p2e5a[1]) / p2Len;
    const p2vx = -p2uz;
    const p2vz = p2ux;
    let p2MinU = Infinity,
      p2MaxU = -Infinity,
      p2MinV = Infinity,
      p2MaxV = -Infinity;
    for (const [px, pz] of part2.exterior) {
      const u = px * p2ux + pz * p2uz;
      const v = px * p2vx + pz * p2vz;
      if (u < p2MinU) p2MinU = u;
      if (u > p2MaxU) p2MaxU = u;
      if (v < p2MinV) p2MinV = v;
      if (v > p2MaxV) p2MaxV = v;
    }
    const part2OBB = {
      cx: ((p2MinU + p2MaxU) * 0.5) * p2ux + ((p2MinV + p2MaxV) * 0.5) * p2vx,
      cz: ((p2MinU + p2MaxU) * 0.5) * p2uz + ((p2MinV + p2MaxV) * 0.5) * p2vz,
      ux: p2ux,
      uz: p2uz,
      vx: p2vx,
      vz: p2vz,
      lenU: p2MaxU - p2MinU,
      lenV: p2MaxV - p2MinV,
    };
    addUnifiedGableRoof(group, part2OBB, part2WallTopY, 0.62, clayRoofMat, warmStoneMat, materials, -1, false);

    // Decorate South gable wall part2 e1 (8.00 m)
    const p2SouthEntry = wallsMap.get(`${part2.id}_e1`);
    if (p2SouthEntry) {
      const sp1 = part2.exterior[1];
      const sp2 = part2.exterior[2];
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const p2Placer = createFacadePlacer(sp1, sp2, (sp2[1] - sp1[1]) / sLen, -(sp2[0] - sp1[0]) / sLen, getElevation);
      for (const s of [0.28, 0.72]) {
        const gY = p2Placer.groundAtS(s);
        // Tall dark shuttered upper opening
        const uH = p2Placer.placeOnFacade(s, gY + 3.05, 0.03);
        addBox(uH, 1.06, 0.16, 0.12, materials.c12DoorStone, 0, 1.0, 0.04);
        addBox(uH, 0.94, 1.85, 0.07, materials.belfryDark, 0, 0, 0.03);
        addBox(uH, 0.88, 1.78, 0.05, materials.c12DarkTimber, 0, 0, 0.045);
        p2SouthEntry.decGroup.add(uH);
        // Low cellar opening
        const lH = p2Placer.placeOnFacade(s, gY + 0.9, 0.03);
        addBox(lH, 0.94, 1.45, 0.07, materials.belfryDark, 0, 0, 0.03);
        p2SouthEntry.decGroup.add(lH);
      }
      // Small vertical slit high in triangular stone gable
      const gableSlit = p2Placer.placeOnFacade(0.5, part2WallTopY + 0.85, 0.03);
      addBox(gableSlit, 0.28, 0.72, 0.07, materials.belfryDark, 0, 0, 0.03);
      p2SouthEntry.decGroup.add(gableSlit);

      // Low wrought-iron railing in front of part2 ground floor
      const railHld = p2Placer.placeOnFacade(0.5, p2Placer.groundAtS(0.5) + 0.65, 0.35);
      addBox(railHld, sLen * 0.82, 0.04, 0.04, materials.iron, 0, 0.5, 0);
      addBox(railHld, sLen * 0.82, 0.035, 0.035, materials.iron, 0, -0.35, 0);
      for (let i = 0; i < 19; i++) {
        const bx = ((i / 18) - 0.5) * (sLen * 0.8);
        addBox(railHld, 0.022, 0.88, 0.022, materials.iron, bx, 0.08, 0);
      }
      p2SouthEntry.decGroup.add(railHld);
    }
  }

  // --- RECESSED COURTYARD / GATE BETWEEN MAIN BLOCK AND WEST WING (part3) ---
  if (part3) {
    // Stone coping cap on low wall so open sky shows behind gate
    const capShape = new THREE.Shape();
    part3.exterior.forEach(([x, z], idx) => {
      if (idx === 0) capShape.moveTo(x, -z);
      else capShape.lineTo(x, -z);
    });
    capShape.closePath();
    const capGeo = new THREE.ShapeGeometry(capShape);
    capGeo.rotateX(-Math.PI / 2);
    const capMesh = new THREE.Mesh(capGeo, materials.c12DoorStone);
    capMesh.position.y = part3WallTopY + 0.02;
    capMesh.receiveShadow = true;
    group.add(capMesh);

    const p3Entry = wallsMap.get(`${part3.id}_e0`);
    if (p3Entry) {
      const gp1 = part3.exterior[0];
      const gp2 = part3.exterior[1];
      const gLen = Math.hypot(gp2[0] - gp1[0], gp2[1] - gp1[1]);
      const gPlacer = createFacadePlacer(gp1, gp2, (gp2[1] - gp1[1]) / gLen, -(gp2[0] - gp1[0]) / gLen, getElevation);
      const fenceH = gPlacer.placeOnFacade(0.5, part3WallTopY + 0.56, 0.08);
      addBox(fenceH, gLen - 0.14, 0.04, 0.04, materials.iron, 0, 0.52, 0);
      addBox(fenceH, gLen - 0.14, 0.035, 0.035, materials.iron, 0, -0.46, 0);
      const numPickets = 15;
      for (let i = 0; i < numPickets; i++) {
        const bx = ((i / (numPickets - 1)) - 0.5) * (gLen - 0.24);
        addBox(fenceH, 0.024, 1.06, 0.024, materials.iron, bx, 0.02, 0);
      }
      p3Entry.decGroup.add(fenceH);
    }
  }

  // --- REAR NORTH BARN WING (part1) ---
  if (part1) {
    addFlatWingRoofCap(group, part1.exterior, part1WallTopY, clayRoofMat, 3.2);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: Math.max(buildingMaxY, unifiedEaveY + 3.4),
    lanternRefs,
    customFocus: {
      x: 30.8,
      z: -18.5,
      lookX: 24.0,
      lookZ: -30.5,
      pitch: 0.26,
    },
    customStyleLabel: 'Arquitectura real modelada en 3D (fachada ocre, esquinales rojo/blanco, galería y buhardillas)',
  };
}
