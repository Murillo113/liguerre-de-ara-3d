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
 * Adds a recessed warm-stone North window with slim dark frame, sky-reflecting glass,
 * optional center mullion (for wider windows), and optional low safety rail.
 */
function addNorthStoneWindow(holder, w, h, hasSillRail, materials) {
  const jT = 0.08;
  // Stone surround jambs, sill & lintel
  addBox(holder, jT, h + 0.04, 0.12, materials.c12DoorStone, -w * 0.5 - jT * 0.5, 0, 0.04, true);
  addBox(holder, jT, h + 0.04, 0.12, materials.c12DoorStone, w * 0.5 + jT * 0.5, 0, 0.04, true);
  addBox(holder, w + jT * 2 + 0.06, 0.09, 0.16, materials.c12DoorStone, 0, -h * 0.5 - 0.04, 0.06, true);
  addBox(holder, w + jT * 2 + 0.04, 0.11, 0.14, materials.c12DoorStone, 0, h * 0.5 + 0.05, 0.05, true);
  // Recessed dark interior shadow & slim charcoal steel frame
  addBox(holder, w, h, 0.05, materials.belfryDark, 0, 0, 0.025);
  const fT = 0.045;
  addBox(holder, w, fT, 0.055, materials.c12CurtainFrame, 0, h * 0.5 - fT * 0.5, 0.05);
  addBox(holder, w, fT, 0.055, materials.c12CurtainFrame, 0, -h * 0.5 + fT * 0.5, 0.05);
  addBox(holder, fT, h, 0.055, materials.c12CurtainFrame, -w * 0.5 + fT * 0.5, 0, 0.05);
  addBox(holder, fT, h, 0.055, materials.c12CurtainFrame, w * 0.5 - fT * 0.5, 0, 0.05);
  // Reflective glass pane
  addBox(holder, w - fT * 1.6, h - fT * 1.6, 0.025, materials.c12CurtainGlass, 0, 0, 0.045);
  if (w >= 0.8) {
    addBox(holder, 0.036, h - fT, 0.055, materials.c12CurtainFrame, 0, 0, 0.056);
  }
  if (hasSillRail) {
    const rY = -h * 0.5 + h * 0.28;
    addBox(holder, w - 0.02, 0.028, 0.028, materials.c12CurtainFrame, 0, rY, 0.095);
    addBox(holder, 0.022, h * 0.28, 0.022, materials.c12CurtainFrame, -w * 0.24, -h * 0.5 + h * 0.14, 0.095);
    addBox(holder, 0.022, h * 0.28, 0.022, materials.c12CurtainFrame, w * 0.24, -h * 0.5 + h * 0.14, 0.095);
  }
}

/**
 * Vertical wall quad whose top edge slopes linearly from topY1 (at p1) to topY2 (at p2).
 * Winding matches buildWallQuad: outward normal is (p2.z - p1.z, 0, -(p2.x - p1.x)).
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileM = 3.5, fullUV = false) {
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
  const maxU = fullUV ? 1.0 : len / tileM;
  const v1 = fullUV ? 1.0 : (topY1 - baseY) / tileM;
  const v2 = fullUV ? 1.0 : (topY2 - baseY) / tileM;
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Compact rectangular Pyrenean stone chimney stack with overhanging slab cap.
 */
function addPyreneanChimney(group, x, y, z, stoneMat, capMat) {
  const ch = new THREE.Group();
  ch.position.set(x, y, z);
  addBox(ch, 0.78, 1.55, 0.72, stoneMat, 0, 0.775, 0, true, true);
  addBox(ch, 0.88, 0.08, 0.82, capMat, 0, 1.56, 0, true, true);
  addBox(ch, 0.62, 0.16, 0.56, stoneMat, 0, 1.66, 0, true, true);
  addBox(ch, 0.96, 0.1, 0.9, capMat, 0, 1.78, 0, true, true);
  group.add(ch);
}

/**
 * Adds a terrain-following rustic stone courtyard wall with stone cap & collision strips.
 */
function addCourtyardWall(
  group,
  pts,
  wallH,
  thickness,
  buryDepth,
  wallMat,
  capMat,
  getElevation,
  collisionPolys,
  buildingId,
  fixedTopY = null
) {
  const halfT = thickness * 0.5;
  const tileM = 2.6;
  const verts = [];
  const uvs = [];
  const capVerts = [];
  const capUvs = [];
  const pushQuad = (vA, uA, a, b, c, d, u0, v0, u1, v1) => {
    vA.push(...a, ...b, ...c, ...a, ...c, ...d);
    uA.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
  };

  let flatBaseY = null;
  if (fixedTopY !== null) {
    let minG = Infinity;
    for (let i = 0; i < pts.length; i++) {
      minG = Math.min(minG, getElevation(pts[i][0], pts[i][1]));
      if (i < pts.length - 1) {
        const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
        const mz = (pts[i][1] + pts[i + 1][1]) * 0.5;
        minG = Math.min(minG, getElevation(mx, mz));
      }
    }
    flatBaseY = minG - buryDepth;
  }

  let acc = 0;
  const ct = 0.08;
  const endU = thickness / tileM;
  for (let i = 0; i < pts.length - 1; i++) {
    const pA = pts[i];
    const pB = pts[i + 1];
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.05) continue;
    const nx = -dz / len;
    const nz = dx / len;
    const steps = Math.max(2, Math.ceil(len / 1.8));
    for (let s = 0; s < steps; s++) {
      const f0 = s / steps;
      const f1 = (s + 1) / steps;
      const x0 = pA[0] + dx * f0;
      const z0 = pA[1] + dz * f0;
      const x1 = pA[0] + dx * f1;
      const z1 = pA[1] + dz * f1;
      const g0 = getElevation(x0, z0);
      const g1 = getElevation(x1, z1);
      const b0 = flatBaseY !== null ? flatBaseY : g0 - buryDepth;
      const b1 = flatBaseY !== null ? flatBaseY : g1 - buryDepth;
      const t0 = fixedTopY !== null ? fixedTopY : g0 + wallH;
      const t1 = fixedTopY !== null ? fixedTopY : g1 + wallH;
      const u0 = (acc + f0 * len) / tileM;
      const u1 = (acc + f1 * len) / tileM;
      const v0 = (t0 - b0) / tileM;
      const v1 = (t1 - b1) / tileM;
      const f0x = x0 + nx * halfT, f0z = z0 + nz * halfT;
      const f1x = x1 + nx * halfT, f1z = z1 + nz * halfT;
      const b0x = x0 - nx * halfT, b0z = z0 - nz * halfT;
      const b1x = x1 - nx * halfT, b1z = z1 - nz * halfT;
      pushQuad(verts, uvs, [f0x, b0, f0z], [f1x, b1, f1z], [f1x, t1, f1z], [f0x, t0, f0z], u0, 0, u1, v1);
      pushQuad(verts, uvs, [b1x, b1, b1z], [b0x, b0, b0z], [b0x, t0, b0z], [b1x, t1, b1z], u1, 0, u0, v0);
      const cf0x = x0 + nx * (halfT + 0.025), cf0z = z0 + nz * (halfT + 0.025);
      const cf1x = x1 + nx * (halfT + 0.025), cf1z = z1 + nz * (halfT + 0.025);
      const cb0x = x0 - nx * (halfT + 0.025), cb0z = z0 - nz * (halfT + 0.025);
      const cb1x = x1 - nx * (halfT + 0.025), cb1z = z1 - nz * (halfT + 0.025);
      pushQuad(capVerts, capUvs, [cf0x, t0 + ct, cf0z], [cf1x, t1 + ct, cf1z], [cb1x, t1 + ct, cb1z], [cb0x, t0 + ct, cb0z], u0, 0, u1, 0.3);
      pushQuad(capVerts, capUvs, [cf0x, t0, cf0z], [cf1x, t1, cf1z], [cf1x, t1 + ct, cf1z], [cf0x, t0 + ct, cf0z], u0, 0, u1, 0.1);
      pushQuad(capVerts, capUvs, [cb1x, t1, cb1z], [cb0x, t0, cb0z], [cb0x, t0 + ct, cb0z], [cb1x, t1 + ct, cb1z], u0, 0, u1, 0.1);

      // Solid vertical end-caps on open wall ends
      if (i === 0 && s === 0) {
        pushQuad(verts, uvs, [b0x, b0, b0z], [f0x, b0, f0z], [f0x, t0, f0z], [b0x, t0, b0z], 0, 0, endU, v0);
        pushQuad(capVerts, capUvs, [cb0x, t0, cb0z], [cf0x, t0, cf0z], [cf0x, t0 + ct, cf0z], [cb0x, t0 + ct, cb0z], 0, 0, 0.25, 0.1);
      }
      if (i === pts.length - 2 && s === steps - 1) {
        pushQuad(verts, uvs, [f1x, b1, f1z], [b1x, b1, b1z], [b1x, t1, b1z], [f1x, t1, f1z], 0, 0, endU, v1);
        pushQuad(capVerts, capUvs, [cf1x, t1, cf1z], [cb1x, t1, cb1z], [cb1x, t1 + ct, cb1z], [cf1x, t1 + ct, cf1z], 0, 0, 0.25, 0.1);
      }
    }
    const cH = halfT + 0.05;
    registerCollisionPoly(collisionPolys, buildingId, {
      exterior: [
        [pA[0] + nx * cH, pA[1] + nz * cH],
        [pB[0] + nx * cH, pB[1] + nz * cH],
        [pB[0] - nx * cH, pB[1] - nz * cH],
        [pA[0] - nx * cH, pA[1] - nz * cH],
      ],
      holes: [],
    }, { jumpable: true });
    acc += len;
  }
  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wGeo.computeVertexNormals();
  const wMesh = new THREE.Mesh(wGeo, wallMat);
  wMesh.castShadow = true;
  wMesh.receiveShadow = true;
  group.add(wMesh);

  const cGeo = new THREE.BufferGeometry();
  cGeo.setAttribute('position', new THREE.Float32BufferAttribute(capVerts, 3));
  cGeo.setAttribute('uv', new THREE.Float32BufferAttribute(capUvs, 2));
  cGeo.computeVertexNormals();
  const cMesh = new THREE.Mesh(cGeo, capMat);
  cMesh.castShadow = true;
  cMesh.receiveShadow = true;
  group.add(cMesh);
}

/**
 * Adds a double-sided tiled roof quad with metric UVs (u across slope, v down slope).
 */
function addRoofQuad(group, a, b, c, d, mat, scaleU = 3.2, scaleV = 2.6) {
  const lenU = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const lenV = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
  const uMax = lenU / scaleU;
  const vMax = lenV / scaleV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vMax, 0, 0, uMax, vMax, 0, vMax], 2)
  );
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

/**
 * Adds a prominent Pyrenean wooden gable dormer (buhardilla) rising from the South (sideSign=-1)
 * or North (sideSign=+1) roof slope.
 */
function addC12Dormer(group, mainOBB, uOffset, unifiedEaveY, ridgeH, warmStoneMat, clayRoofMat, materials, fYaw, sideSign = -1) {
  const vFront = sideSign > 0 ? mainOBB.lenV * 0.5 - 0.92 : -mainOBB.lenV * 0.5 + 0.92;
  const vBack = sideSign > 0 ? 0.35 : -0.35;
  const bodyDepth = Math.abs(vBack - vFront);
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
  // Local +Z faces outward South (sideSign=-1) or North (sideSign=+1)
  dGroup.rotation.y = sideSign > 0 ? fYaw + Math.PI : fYaw;

  const frontZ = bodyDepth * 0.5;

  // Stone side cheeks & core deeply embedded into main roof slope
  addBox(dGroup, bodyW, bodyH, bodyDepth, warmStoneMat, 0, bodyBotY + bodyH * 0.5, 0, true, true);

  // Dark timber window framing & glass centered on front gable face
  const winW = 1.24;
  const winH = 1.06;
  const winY = unifiedEaveY + 1.28;
  const paneMat = sideSign > 0 ? materials.c12CurtainGlass : materials.darkGlass;
  addBox(dGroup, winW + 0.16, winH + 0.16, 0.1, materials.c12DarkTimber, 0, winY, frontZ + 0.04, true);
  addBox(dGroup, winW, winH, 0.06, paneMat, 0, winY, frontZ + 0.08);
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
  const part2WallTopY = part2MaxG + 5.35;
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
  const northStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c12NorthStone.map,
    bumpMap: materials.c12NorthStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const weatheredRoofMat = new THREE.MeshStandardMaterial({
    map: materials.c12RoofTile.map,
    bumpMap: materials.c12RoofTile.bumpMap,
    bumpScale: 0.14,
    roughness: 0.88,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const clayRoofMat = weatheredRoofMat;

  // Build walls for all Catastro parts (part1 is custom-built with sloped gable, catslide & annex below)
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    registerCollisionPoly(collisionPolys, b.id, part);
    if (part === part1) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const isMain = mainSet.has(part);
    const baseY = isMain ? mainBaseY : minGroundY - 3.6;

    let wallTopY;
    if (isMain) wallTopY = unifiedEaveY;
    else if (part === part2) wallTopY = part2WallTopY;
    else if (part === part3) wallTopY = part3WallTopY;
    else wallTopY = minGroundY + 4.5;

    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFrontFacade = part === part4 && i === frontIdx;
      const isHandNorth = part === part6 && i === 2;
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const tileM = isFrontFacade ? 3.2 : 3.6;
      const wallMat = isFrontFacade ? ochrePlasterMat : isHandNorth ? northStoneMat : warmStoneMat;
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
        (part === part2 && (i === 4 || i === 5));
      const isHandEast =
        (part === part4 && i === 0) ||
        (part === part5 && i === 3) ||
        (part === part6 && i === 3);
      const isHandWestWing = part === part2 && i === 1;
      const isPart3Front = part === part3 && i === 0;
      const isPart4West = part === part4 && i === 2;

      if (!isFrontFacade && !isHandNorth && !isSeam && !isHandEast && !isHandWestWing && !isPart3Front && !isPart4West && edgeLen >= 3.8 && part !== part3) {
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

  // Ground floor dark garage door at NE corner (bottom-left of image_2.png)
  const neGarG = eastPlacer.groundAtS(0.91);
  const neGarH = eastPlacer.placeOnFacade(0.91, neGarG, 0.03);
  addBox(neGarH, 1.56, 0.18, 0.15, materials.c12DoorStone, 0, 2.12, 0.05, true);
  addBox(neGarH, 1.42, 2.08, 0.06, materials.belfryDark, 0, 1.0, 0.028);
  addBox(neGarH, 1.34, 2.0, 0.05, materials.c12CurtainFrame, 0, 1.0, 0.044);
  eastDec.add(neGarH);

  // 3. Vintage wall lantern on NE far-right corner (lights up at dawn/dusk)
  const neLampHolder = eastPlacer.placeOnFacade(0.96, eastPlacer.groundAtS(0.96) + 3.45, 0.04);
  lanternRefs.push(addWallLantern(neLampHolder, 0, 1, 0.58, 0, 0, materials));
  eastDec.add(neLampHolder);

  // --- NORTH MAIN STONE FACADE (part6 e2, 15.68 m — matching image_2.png) ---
  if (part6) {
    const nInfo = wallsMap.get(`${part6.id}_e2`);
    if (nInfo) {
      const nDec = nInfo.decGroup;
      const np1 = part6.exterior[2]; // [18.48, -41.68] West corner (viewer RIGHT, s=1)
      const np2 = part6.exterior[3]; // [33.54, -37.32] East corner (viewer LEFT, s=0)
      const nPlacer = createFacadePlacer(np1, np2, nInfo.nx, nInfo.nz, getElevation);
      const nLen = nPlacer.flen;

      // 19 staggered openings matching image_2.png
      const nWindows = [
        // Left pair (viewer left / East)
        { s: 0.125, y: unifiedEaveY - 1.70, w: 0.86, h: 1.18, rail: true },
        { s: 0.24, y: unifiedEaveY - 1.70, w: 0.86, h: 1.18, rail: true },
        { s: 0.125, y: unifiedEaveY - 4.45, w: 0.90, h: 1.44, rail: false },
        { s: 0.24, y: unifiedEaveY - 4.45, w: 0.90, h: 1.44, rail: false },
        { s: 0.16, y: unifiedEaveY - 7.35, w: 0.88, h: 1.18, rail: false },
        // Center-left column
        { s: 0.405, y: unifiedEaveY - 2.20, w: 0.58, h: 1.06, rail: false },
        { s: 0.405, y: unifiedEaveY - 4.90, w: 0.60, h: 1.18, rail: false },
        { s: 0.405, y: unifiedEaveY - 7.60, w: 0.58, h: 1.06, rail: false },
        // Staggered stairwell landing pair
        { s: 0.50, y: unifiedEaveY - 3.62, w: 0.58, h: 1.08, rail: false },
        { s: 0.50, y: unifiedEaveY - 6.28, w: 0.58, h: 1.08, rail: false },
        // Center-right column
        { s: 0.715, y: unifiedEaveY - 2.30, w: 0.56, h: 1.12, rail: false },
        { s: 0.715, y: unifiedEaveY - 4.95, w: 0.56, h: 1.16, rail: false },
        { s: 0.715, y: unifiedEaveY - 7.62, w: 0.56, h: 1.02, rail: false },
        // Right twin pair (viewer right / West)
        { s: 0.87, y: unifiedEaveY - 2.45, w: 0.48, h: 1.06, rail: false },
        { s: 0.945, y: unifiedEaveY - 2.45, w: 0.48, h: 1.06, rail: false },
        { s: 0.87, y: unifiedEaveY - 5.02, w: 0.48, h: 1.12, rail: false },
        { s: 0.945, y: unifiedEaveY - 5.02, w: 0.48, h: 1.12, rail: false },
        { s: 0.87, y: unifiedEaveY - 7.68, w: 0.46, h: 0.96, rail: false },
        { s: 0.945, y: unifiedEaveY - 7.68, w: 0.46, h: 0.96, rail: false },
      ];
      for (const win of nWindows) {
        const wh = nPlacer.placeOnFacade(win.s, win.y, 0.02);
        addNorthStoneWindow(wh, win.w, win.h, win.rail, materials);
        nDec.add(wh);
      }

      // Pale zinc North eave gutter & corner downspouts
      const nGutterH = nPlacer.placeOnFacade(0.5, unifiedEaveY - 0.18, 0.46);
      const nGutterCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, nLen + 0.8, 8), materials.c12GutterMetal);
      nGutterCyl.rotation.z = Math.PI / 2;
      nGutterH.add(nGutterCyl);
      nDec.add(nGutterH);

      for (const ps of [0.028, 0.992]) {
        const pg = nPlacer.groundAtS(ps);
        const pTop = unifiedEaveY - 0.34;
        const pLen = pTop - (pg - 0.1);
        const pH = nPlacer.placeOnFacade(ps, (pTop + pg - 0.1) * 0.5, 0.1);
        pH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, pLen, 8), materials.c12GutterMetal));
        nDec.add(pH);
        const eH = nPlacer.placeOnFacade(ps, unifiedEaveY - 0.25, 0.28);
        const elbow = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.4, 8), materials.c12GutterMetal);
        elbow.rotation.x = 1.12;
        eH.add(elbow);
        nDec.add(eH);
      }

      // Ground HVAC / aerotermia cabinet behind courtyard murete (raised cleanly on buried pad)
      const hvG = nPlacer.groundAtS(0.64);
      const hvBaseY = Math.max(hvG, 8.45);
      const hvH = nPlacer.placeOnFacade(0.64, hvBaseY, 0.42);
      const padH = hvBaseY - (hvG - 0.5);
      addBox(hvH, 1.54, padH, 0.8, materials.c12DoorStone, 0, -padH * 0.5, 0, true, true);
      addBox(hvH, 1.45, 1.28, 0.72, materials.c12HvacMat, 0, 0.64, 0, true, true);
      addBox(hvH, 1.5, 0.07, 0.77, materials.c12DoorStone, 0, 1.29, 0, true, true);
      nDec.add(hvH);
    }

    // 2 North roof dormers, dark flue pipe & 2 stone chimneys on mainOBB
    addC12Dormer(group, mainOBB, (0.76 - 0.5) * mainOBB.lenU, unifiedEaveY, mainRidgeH, northStoneMat, weatheredRoofMat, materials, fYaw, +1);
    addC12Dormer(group, mainOBB, (0.23 - 0.5) * mainOBB.lenU, unifiedEaveY, mainRidgeH, northStoneMat, weatheredRoofMat, materials, fYaw, +1);

    const flueU = (0.66 - 0.5) * mainOBB.lenU;
    const flueV = mainOBB.lenV * 0.28;
    const flueMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 2.35, 8), materials.c12CurtainFrame);
    flueMesh.position.set(
      mainOBB.cx + flueU * mainOBB.ux + flueV * mainOBB.vx,
      unifiedEaveY + mainRidgeH - 0.2 + 1.175,
      mainOBB.cz + flueU * mainOBB.uz + flueV * mainOBB.vz
    );
    flueMesh.castShadow = true;
    group.add(flueMesh);

    for (const [cu, cv] of [
      [(0.57 - 0.5) * mainOBB.lenU, 0.15],
      [(0.31 - 0.5) * mainOBB.lenU, 0.25],
    ]) {
      addPyreneanChimney(
        group,
        mainOBB.cx + cu * mainOBB.ux + cv * mainOBB.vx,
        unifiedEaveY + mainRidgeH - 0.7,
        mainOBB.cz + cu * mainOBB.uz + cv * mainOBB.vz,
        northStoneMat,
        materials.c12DoorStone
      );
    }

    // Level rustic stone courtyard wall (murete) + East corner pillar (clear of street 1B)
    addCourtyardWall(
      group,
      [
        [33.54, -37.32],
        [34.15, -39.55],
        [19.10, -43.90],
      ],
      1.08,
      0.44,
      1.5,
      northStoneMat,
      materials.c12DoorStone,
      getElevation,
      collisionPolys,
      b.id,
      9.05
    );
    const pilG = getElevation(34.15, -39.55);
    const pilBotY = pilG - 0.8;
    const pilTopY = 9.55;
    const pilH = pilTopY - pilBotY;
    addBox(group, 0.56, pilH, 0.56, northStoneMat, 34.15, pilBotY + pilH * 0.5, -39.55, true, true);
    addBox(group, 0.64, 0.1, 0.64, materials.c12DoorStone, 34.15, pilTopY + 0.05, -39.55, true, true);

    // Level lower continuation kerb skirting white East annex & glass barn front
    addCourtyardWall(
      group,
      [
        [19.10, -43.90],
        [18.80, -47.50],
        [11.60, -50.60],
        [4.50, -52.90],
      ],
      0.56,
      0.38,
      1.5,
      northStoneMat,
      materials.c12DoorStone,
      getElevation,
      collisionPolys,
      b.id,
      7.82
    );
  }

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

  // --- WEST LOWER STONE WING (part2 South facade — kept intact; roof unified with part1 below) ---
  if (part2) {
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

  // --- UNIFIED N-S GLASS-GABLE BARN (part1 + part2) WITH CATSLIDE & WHITE EAST ANNEX ---
  if (part1) {
    const bOrig = part1.exterior[3]; // [7.15, -45.54]
    const bP2 = part1.exterior[2]; // [13.73, -43.35]
    const bLen = Math.hypot(bP2[0] - bOrig[0], bP2[1] - bOrig[1]);
    const bux = (bP2[0] - bOrig[0]) / bLen; // ESE
    const buz = (bP2[1] - bOrig[1]) / bLen;
    const bvx = buz; // NNE outward North
    const bvz = -bux;
    const bPt = (u, v) => [bOrig[0] + u * bux + v * bvx, bOrig[1] + u * buz + v * bvz];
    const bPt3 = (u, v, y) => [bOrig[0] + u * bux + v * bvx, y, bOrig[1] + u * buz + v * bvz];

    const uRidge = 3.85;
    const barnPeakY = 17.25;
    const barnPitch = 0.65;
    const barnRoofY = (u) => barnPeakY - Math.abs(u - uRidge) * barnPitch;
    const barnBaseY = 4.0;
    const barnNorthV = 4.94;
    const annexHighY = 13.55;
    const annexLowY = 11.75;

    buildingMaxY = Math.max(buildingMaxY, barnPeakY + 1.8);

    const addBarnWall = (p1, p2, baseY, topY1, topY2, mat, wallKey = null, label = null) => {
      const mesh = new THREE.Mesh(buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, 3.6, false), mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      if (wallKey) {
        mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
        clickableMeshes.push(mesh);
        const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        const midX = (p1[0] + p2[0]) * 0.5;
        const midZ = (p1[1] + p2[1]) * 0.5;
        const midGroundY = getElevation(midX, midZ);
        const nx = (p2[1] - p1[1]) / (edgeLen || 1);
        const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
        const photoOverlay = new THREE.Mesh(
          buildSlopedWallQuad(p1, p2, midGroundY - 0.15, topY1, topY2, 3.6, true),
          new THREE.MeshStandardMaterial({ visible: false })
        );
        photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
        photoOverlay.visible = false;
        photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
        group.add(photoOverlay);
        const decGroup = new THREE.Group();
        decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: false };
        group.add(decGroup);
        wallsMap.set(wallKey, {
          wallKey,
          label: label || getCardinalLabel(nx, nz, edgeLen),
          mesh,
          overlayMesh: photoOverlay,
          decGroup,
          width: edgeLen,
          height: Math.max(topY1, topY2) - (midGroundY - 0.15),
          midX,
          midZ,
          midGroundY,
          nx,
          nz,
          hasPhoto: false,
          photoDataUrl: null,
        });
      }
      group.add(mesh);
      return mesh;
    };

    // 1. North Gable & West Catslide planar facade (v = 4.94, outward +v NNE)
    addBarnWall(bPt(-7.38, barnNorthV), bPt(uRidge, barnNorthV), barnBaseY, barnRoofY(-7.38), barnPeakY, northStoneMat, `${part1.id}_e5`, 'Fachada Norte (cristalera) · 14,1 m');
    addBarnWall(bPt(uRidge, barnNorthV), bPt(6.75, barnNorthV), barnBaseY, barnPeakY, barnRoofY(6.75), northStoneMat);

    // Two tiny staggered dark windows on West catslide shoulder
    const barnYaw = Math.atan2(bvx, bvz);
    for (const [wu, wy, ww, wh] of [
      [-3.85, 9.55, 0.56, 0.72],
      [-5.65, 8.45, 0.50, 0.62],
    ]) {
      const hld = new THREE.Group();
      const [wx, wz] = bPt(wu, barnNorthV);
      hld.position.set(wx + bvx * 0.03, wy, wz + bvz * 0.03);
      hld.rotation.y = barnYaw;
      addNorthStoneWindow(hld, ww, wh, false, materials);
      group.add(hld);
    }

    // 2. GIANT PENTAGONAL GLASS CURTAIN WALL ("CRISTALERA ENORME") centered at u = uRidge
    const cwW = 4.56;
    const cwHalf = cwW * 0.5;
    const cwBotY = 8.40;
    const cwPeakY = barnPeakY - 0.80; // 16.45
    const cwShoulderY = cwPeakY - cwHalf * barnPitch; // 14.97
    const curtainGrp = new THREE.Group();
    const [cwX, cwZ] = bPt(uRidge, barnNorthV);
    curtainGrp.position.set(cwX, 0, cwZ);
    curtainGrp.rotation.y = barnYaw;

    // Subtle stone perimeter reveal frame
    const revShape = new THREE.Shape();
    revShape.moveTo(-cwHalf - 0.16, cwBotY - 0.16);
    revShape.lineTo(cwHalf + 0.16, cwBotY - 0.16);
    revShape.lineTo(cwHalf + 0.16, cwShoulderY + 0.1);
    revShape.lineTo(0, cwPeakY + 0.18);
    revShape.lineTo(-cwHalf - 0.16, cwShoulderY + 0.1);
    revShape.closePath();
    const revHole = new THREE.Path();
    revHole.moveTo(-cwHalf, cwBotY);
    revHole.lineTo(cwHalf, cwBotY);
    revHole.lineTo(cwHalf, cwShoulderY);
    revHole.lineTo(0, cwPeakY);
    revHole.lineTo(-cwHalf, cwShoulderY);
    revHole.closePath();
    revShape.holes.push(revHole);
    const revGeo = new THREE.ExtrudeGeometry(revShape, { depth: 0.14, bevelEnabled: false });
    const revMesh = new THREE.Mesh(revGeo, materials.c12DoorStone);
    revMesh.position.z = -0.02;
    revMesh.castShadow = true;
    revMesh.receiveShadow = true;
    curtainGrp.add(revMesh);

    // Pentagonal sky-reflecting glass plane
    const gShape = new THREE.Shape();
    gShape.moveTo(-cwHalf, cwBotY);
    gShape.lineTo(cwHalf, cwBotY);
    gShape.lineTo(cwHalf, cwShoulderY);
    gShape.lineTo(0, cwPeakY);
    gShape.lineTo(-cwHalf, cwShoulderY);
    gShape.closePath();
    const glassGeo = new THREE.ShapeGeometry(gShape);
    const gPos = glassGeo.attributes.position;
    const gUv = glassGeo.attributes.uv;
    for (let i = 0; i < gPos.count; i++) {
      gUv.setXY(
        i,
        (gPos.getX(i) + cwHalf) / cwW,
        (gPos.getY(i) - cwBotY) / (cwPeakY - cwBotY)
      );
    }
    gUv.needsUpdate = true;
    const glassMesh = new THREE.Mesh(glassGeo, materials.c12CurtainGlass);
    glassMesh.position.z = 0.06;
    curtainGrp.add(glassMesh);

    // Dark charcoal-bronze steel perimeter frame
    const frMat = materials.c12CurtainFrame;
    addBox(curtainGrp, cwW + 0.16, 0.16, 0.16, frMat, 0, cwBotY, 0.10, true);
    const jambH = cwShoulderY - cwBotY;
    addBox(curtainGrp, 0.16, jambH, 0.16, frMat, -cwHalf, cwBotY + jambH * 0.5, 0.10, true);
    addBox(curtainGrp, 0.16, jambH, 0.16, frMat, cwHalf, cwBotY + jambH * 0.5, 0.10, true);
    const topSegLen = Math.hypot(cwHalf, cwPeakY - cwShoulderY) + 0.16;
    const topAng = Math.atan2(cwPeakY - cwShoulderY, cwHalf);
    for (const sx of [-1, 1]) {
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(topSegLen, 0.16, 0.16), frMat);
      topBar.position.set(sx * cwHalf * 0.5, (cwShoulderY + cwPeakY) * 0.5, 0.10);
      topBar.rotation.z = -sx * topAng;
      topBar.castShadow = true;
      curtainGrp.add(topBar);
    }

    // 3 full-height vertical mullions
    for (const mx of [-cwW * 0.25, 0, cwW * 0.25]) {
      const mTop = cwPeakY - Math.abs(mx) * barnPitch;
      const mH = mTop - cwBotY;
      addBox(curtainGrp, 0.085, mH, 0.14, frMat, mx, cwBotY + mH * 0.5, 0.10, true);
    }

    // 2 heavy floor-slab spandrel transoms + 3 slimmer glazing bars
    for (const ty of [10.45, 13.15]) {
      addBox(curtainGrp, cwW, 0.24, 0.15, frMat, 0, ty, 0.105, true);
    }
    for (const ty of [9.40, 11.80, 14.48]) {
      addBox(curtainGrp, cwW, 0.065, 0.11, frMat, 0, ty, 0.095);
    }

    // Interior 1st-floor dark metal guardrail across all 4 bays
    addBox(curtainGrp, cwW - 0.12, 0.032, 0.032, frMat, 0, 11.48, 0.085);
    for (let i = 0; i < 22; i++) {
      const bx = -cwHalf + 0.18 + (i / 21) * (cwW - 0.36);
      addBox(curtainGrp, 0.018, 0.94, 0.018, frMat, bx, 11.01, 0.085);
    }
    group.add(curtainGrp);

    // 3. West end wall (outward -u) & South catslide return wall (outward -v)
    addBarnWall(bPt(-7.38, 0.0), bPt(-7.38, barnNorthV), barnBaseY, barnRoofY(-7.38), barnRoofY(-7.38), northStoneMat);
    addBarnWall(bPt(0.0, 0.0), bPt(-7.38, 0.0), barnBaseY, barnRoofY(0.0), barnRoofY(-7.38), northStoneMat);

    // 4. Tall barn East upper clerestory (bright white plaster above annex roof) & step-back stone cheek
    addBarnWall(bPt(6.75, barnNorthV), bPt(6.75, 0.0), 13.20, barnRoofY(6.75), barnRoofY(6.75), materials.c12AnnexWhitePlaster);
    addBarnWall(bPt(6.75, barnNorthV), bPt(6.75, 4.42), barnBaseY, annexHighY, annexHighY, northStoneMat);

    // 5. Lower projecting East annex (North stone wall + white East wall + South seam + lean-to roof)
    const annexNE = part1.exterior[0]; // [17.90, -46.16]
    const annexSE = part1.exterior[1]; // [17.37, -42.14]
    addBarnWall(bPt(6.75, 4.42), annexNE, barnBaseY, annexHighY, annexLowY, northStoneMat, `${part1.id}_e8`, 'Anejo Norte · 3,6 m');
    addBarnWall(annexNE, annexSE, barnBaseY, annexLowY, annexLowY, materials.c12AnnexWhitePlaster, `${part1.id}_e0`, 'Anejo Este (cal) · 4,1 m');
    addBarnWall(annexSE, bPt(6.75, 0.0), barnBaseY, annexLowY, annexHighY, northStoneMat);

    // Two small recessed dark openings on annex North stone wall (matching image_2.png)
    const aNdx = annexNE[0] - bPt(6.75, 4.42)[0];
    const aNdz = annexNE[1] - bPt(6.75, 4.42)[1];
    const aNLen = Math.hypot(aNdx, aNdz);
    const aNnx = aNdz / aNLen;
    const aNnz = -aNdx / aNLen;
    const aNPlacer = createFacadePlacer(bPt(6.75, 4.42), annexNE, aNnx, aNnz, getElevation);
    for (const [s, wy, ww, wh] of [
      [0.65, 11.35, 0.72, 0.78],
      [0.22, 11.15, 0.34, 0.68],
    ]) {
      const awH = aNPlacer.placeOnFacade(s, wy, 0.03);
      addNorthStoneWindow(awH, ww, wh, false, materials);
      group.add(awH);
    }

    // Sloped lean-to tiled roof over lower East annex
    const ltA = bPt3(6.65, -0.22, annexHighY + 0.07);
    const ltB = bPt3(6.65, 4.68, annexHighY + 0.07);
    const ltC = bPt3(10.90, 4.68, annexLowY - 0.25);
    const ltD = bPt3(10.90, -0.22, annexLowY - 0.25);
    addRoofQuad(group, ltA, ltB, ltC, ltD, weatheredRoofMat);
    // Subtle dark timber fascia along lean-to outer eave
    const ltEaveLen = 4.90;
    const ltFascia = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, ltEaveLen), materials.c12DarkTimber);
    const ltMid = bPt3(10.90, 2.23, annexLowY - 0.32);
    ltFascia.position.set(ltMid[0], ltMid[1], ltMid[2]);
    ltFascia.rotation.y = Math.atan2(bvx, bvz);
    group.add(ltFascia);

    // 6. Unified continuous N-S barn + part2 roof (East slope + West slope + North catslide)
    const vSouth = -8.45;
    const vNorth = 5.38;
    // East slope (2 quads to widen smoothly over part2 SE corner)
    addRoofQuad(
      group,
      bPt3(uRidge, vSouth, barnPeakY),
      bPt3(uRidge, 0.0, barnPeakY),
      bPt3(7.18, 0.0, barnRoofY(7.18)),
      bPt3(8.95, vSouth, barnRoofY(8.95)),
      weatheredRoofMat
    );
    addRoofQuad(
      group,
      bPt3(uRidge, 0.0, barnPeakY),
      bPt3(uRidge, vNorth, barnPeakY),
      bPt3(7.18, vNorth, barnRoofY(7.18)),
      bPt3(7.18, 0.0, barnRoofY(7.18)),
      weatheredRoofMat
    );
    // West slope: South (part2) section + continuous North (part1 catslide) section
    addRoofQuad(
      group,
      bPt3(uRidge, 0.15, barnPeakY),
      bPt3(uRidge, vSouth, barnPeakY),
      bPt3(-0.45, vSouth, barnRoofY(-0.45)),
      bPt3(-0.45, 0.15, barnRoofY(-0.45)),
      weatheredRoofMat
    );
    addRoofQuad(
      group,
      bPt3(uRidge, vNorth, barnPeakY),
      bPt3(uRidge, -0.15, barnPeakY),
      bPt3(-7.75, -0.15, barnRoofY(-7.75)),
      bPt3(-7.75, vNorth, barnRoofY(-7.75)),
      weatheredRoofMat
    );

    // Ridge stone cap along u = uRidge
    const ridgeLen = vNorth - vSouth + 0.1;
    const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, ridgeLen, 8), materials.c12DoorStone);
    ridgeCap.rotation.x = Math.PI / 2;
    const rGrp = new THREE.Group();
    const rMid = bPt(uRidge, (vSouth + vNorth) * 0.5);
    rGrp.position.set(rMid[0], barnPeakY + 0.06, rMid[1]);
    rGrp.rotation.y = barnYaw;
    rGrp.add(ridgeCap);
    group.add(rGrp);

    // Subtle stone verge coping flush along North gable rakes
    const pRakeApex = new THREE.Vector3(...bPt3(uRidge, vNorth - 0.10, barnPeakY + 0.04));
    for (const [uEnd, yEnd] of [
      [-7.75, barnRoofY(-7.75) + 0.04],
      [7.18, barnRoofY(7.18) + 0.04],
    ]) {
      const pEnd = new THREE.Vector3(...bPt3(uEnd, vNorth - 0.10, yEnd));
      const diff = new THREE.Vector3().subVectors(pEnd, pRakeApex);
      const rakeL = diff.length();
      const rake = new THREE.Mesh(new THREE.BoxGeometry(rakeL + 0.12, 0.12, 0.24), materials.c12DoorStone);
      rake.position.copy(pRakeApex).addScaledVector(diff, 0.5);
      rake.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), diff.normalize());
      group.add(rake);
    }

    // Closed South gable triangle and East/West eave strips above part2 wall top
    if (part2) {
      addBarnWall(bPt(uRidge, -8.10), bPt(0.18, -8.10), part2WallTopY - 0.1, barnPeakY, barnRoofY(0.18), warmStoneMat);
      addBarnWall(bPt(8.18, -8.10), bPt(uRidge, -8.10), part2WallTopY - 0.1, barnRoofY(8.18), barnPeakY, warmStoneMat);
      addBarnWall(bPt(6.75, 0.0), bPt(8.77, -8.11), part2WallTopY - 0.1, barnRoofY(6.75), barnRoofY(8.77), warmStoneMat);
      addBarnWall(bPt(0.18, -8.11), bPt(0.0, 0.0), part2WallTopY - 0.1, barnRoofY(0.18), barnRoofY(0.0), warmStoneMat);
    }

    // Barn East roof stone chimney & dark metal peak flue pipe (image_2.png)
    const [chX, chZ] = bPt(5.05, 0.35);
    addPyreneanChimney(group, chX, barnRoofY(5.05) - 0.35, chZ, northStoneMat, materials.c12DoorStone);

    const [flX, flZ] = bPt(3.85, 4.35);
    const bFlue = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.45, 8), materials.c12CurtainFrame);
    bFlue.position.set(flX, barnRoofY(3.85) + 0.55, flZ);
    bFlue.castShadow = true;
    group.add(bFlue);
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
    customStyleLabel: 'Arquitectura real modelada en 3D (fachada Sur ocre con galería y buhardillas; fachada Norte de piedra con 2 buhardillas y borda trasera con gran cristalera pentagonal)',
  };
}
