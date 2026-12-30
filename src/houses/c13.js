import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

function makeWalkQuad(ring, heightAt) {
  return {
    ring,
    heightAt,
    minX: Math.min(...ring.map((p) => p[0])),
    maxX: Math.max(...ring.map((p) => p[0])),
    minZ: Math.min(...ring.map((p) => p[1])),
    maxZ: Math.max(...ring.map((p) => p[1])),
  };
}

/**
 * Adds a simple stone-framed recessed window on secondary C-13 stone walls.
 */
function decorateC13SecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 3.8 || floors < 1) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);

  const numCols = Math.max(1, Math.min(3, Math.floor((len - 1.8) / 4.2)));
  for (let f = 1; f < Math.min(floors, 3); f++) {
    const wy = eGroundY + f * 2.95 + 0.5;
    if (wy + 0.95 > wallTopY) continue;
    for (let c = 0; c < numCols; c++) {
      const t = (c + 1) / (numCols + 1);
      const holder = new THREE.Group();
      holder.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      holder.rotation.y = yaw;
      addBox(holder, 1.0, 1.32, 0.08, materials.c13CutStone, 0, 0, 0.02);
      addBox(holder, 0.74, 1.08, 0.05, materials.c13WoodFrame, 0, 0, 0.055);
      addBox(holder, 0.58, 0.92, 0.04, materials.darkGlass, 0, 0, 0.072);
      decGroup.add(holder);
    }
  }
}

/**
 * Builds a traditional black wrought-iron wall lantern (farol de pared)
 * returning { glassMat, light } for dusk/dawn illumination.
 */
function addC13WallLantern(parent, armDirX, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.06, 0.34, 0.05, materials.iron, 0, -0.05, 0.03);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, armDirX * 0.04, 0.08, armLen * 0.5);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.32, 0.028), materials.iron);
  brace.position.set(armDirX * 0.03, -0.05, armLen * 0.36);
  brace.rotation.x = 0.76;
  lamp.add(brace);

  const hx = armDirX * 0.04;
  const hz = armLen - 0.04;
  // Scroll curl accent
  const curl = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 12), materials.iron);
  curl.rotation.y = Math.PI / 2;
  curl.position.set(hx, -0.01, armLen * 0.24);
  lamp.add(curl);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.16, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(hx, 0.02, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.26, 4), glassMat);
  glass.rotation.y = Math.PI / 4;
  glass.position.set(hx, -0.15, hz);
  lamp.add(glass);

  const baseCap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.04, 0.06, 4), materials.iron);
  baseCap.rotation.y = Math.PI / 4;
  baseCap.position.set(hx, -0.30, hz);
  lamp.add(baseCap);

  const light = new THREE.PointLight(0xffb860, 0.0, 20, 1.65);
  light.position.set(hx, -0.22, hz + 0.2);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a sculpted stepped stone corbel (ménsula) under a balcony slab.
 */
function addStoneCorbel(parent, x, y, z, mat) {
  addBox(parent, 0.16, 0.10, 0.56, mat, x, y + 0.10, z, true);
  addBox(parent, 0.15, 0.10, 0.40, mat, x, y, z - 0.08, true);
  addBox(parent, 0.14, 0.09, 0.24, mat, x, y - 0.09, z - 0.16, true);
}

/**
 * Builds an upper-floor balcony with stone slab, stepped corbels, tall doorway with
 * rolled walnut-brown shutter (persiana), and ornate black wrought-iron railing.
 */
function buildC13Balcony(holder, slabW, slabD, doorW, doorH, numCorbels, materials) {
  // Slab sits at local y = 0
  addBox(holder, slabW, 0.12, slabD, materials.c13CutStone, 0, -0.06, slabD * 0.5 + 0.02, true, true);

  // Sculpted stone corbels beneath slab
  for (let i = 0; i < numCorbels; i++) {
    const cx = numCorbels === 2 ? (i === 0 ? -slabW * 0.31 : slabW * 0.31) : (i - 1) * (slabW * 0.33);
    addStoneCorbel(holder, cx, -0.26, slabD * 0.48, materials.c13CutStone);
  }

  // Tall recessed doorway with brown rolled persiana + subtle stone lintel
  const dCenterY = doorH * 0.5;
  addBox(holder, doorW + 0.22, 0.14, 0.12, materials.c13CutStone, 0, doorH + 0.06, 0.04, true);
  addBox(holder, doorW + 0.08, doorH + 0.04, 0.06, materials.belfryDark, 0, dCenterY, 0.025);
  // Warm walnut wood jamb frame
  addBox(holder, 0.06, doorH, 0.07, materials.c13WoodFrame, -doorW * 0.5 + 0.03, dCenterY, 0.04);
  addBox(holder, 0.06, doorH, 0.07, materials.c13WoodFrame, doorW * 0.5 - 0.03, dCenterY, 0.04);
  // Rolled slatted persiana filling upper ~78% or full opening
  const shH = doorH * 0.88;
  const shMat = materials.c13RolledShutter.clone();
  shMat.map = materials.c13RolledShutter.map.clone();
  shMat.map.repeat.set(1, 1.8);
  shMat.map.needsUpdate = true;
  addBox(holder, doorW - 0.1, shH, 0.05, shMat, 0, doorH - shH * 0.5, 0.045);
  // Lower dark glazed door peek under shutter
  addBox(holder, doorW - 0.1, doorH - shH + 0.04, 0.04, materials.darkGlass, 0, (doorH - shH) * 0.5, 0.042);

  // Ornate black wrought-iron railing
  const railH = 0.96;
  const fz = slabD - 0.02;
  const rw = slabW - 0.06;
  addBox(holder, rw, 0.034, 0.034, materials.iron, 0, railH, fz);
  addBox(holder, rw, 0.024, 0.024, materials.iron, 0, railH - 0.16, fz);
  addBox(holder, rw, 0.026, 0.026, materials.iron, 0, 0.19, fz);
  addBox(holder, rw, 0.028, 0.028, materials.iron, 0, 0.04, fz);

  const numBars = Math.max(9, Math.round(rw * 6.5));
  for (let i = 0; i < numBars; i++) {
    const bx = (i / (numBars - 1) - 0.5) * (rw - 0.06);
    addBox(holder, 0.018, railH - 0.04, 0.018, materials.iron, bx, railH * 0.5, fz);
    // Decorative lower scroll rings between vertical balusters
    if (i < numBars - 1 && i % 2 === 0) {
      const mx = bx + (rw - 0.06) / ((numBars - 1) * 2);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 5, 10), materials.iron);
      ring.position.set(mx, 0.115, fz);
      holder.add(ring);
    }
  }
  // Subtle curved iron side returns
  for (const sx of [-rw * 0.5 + 0.01, rw * 0.5 - 0.01]) {
    addBox(holder, 0.026, 0.032, slabD - 0.04, materials.iron, sx, railH, slabD * 0.5 + 0.01);
    addBox(holder, 0.022, 0.024, slabD - 0.04, materials.iron, sx, 0.19, slabD * 0.5 + 0.01);
    for (let j = 0; j < 4; j++) {
      const bz = 0.14 + (j / 3) * (slabD - 0.2);
      addBox(holder, 0.018, railH - 0.04, 0.018, materials.iron, sx, railH * 0.5, bz);
    }
  }
}

/**
 * Builds a traditional 2x2 wooden casement window with projecting stone sill and optional
 * lowered rolled wooden persiana over the top portion.
 */
function buildC13Window(holder, w, h, shutterFrac, materials) {
  addBox(holder, w + 0.18, 0.12, 0.16, materials.c13CutStone, 0, -h * 0.5 - 0.05, 0.06, true);
  addBox(holder, w + 0.18, 0.13, 0.11, materials.c13CutStone, 0, h * 0.5 + 0.06, 0.035, true);
  addBox(holder, w, h, 0.06, materials.belfryDark, 0, 0, 0.022);
  // Outer wooden casing
  addBox(holder, w - 0.04, 0.06, 0.06, materials.c13WoodFrame, 0, h * 0.5 - 0.03, 0.045);
  addBox(holder, w - 0.04, 0.06, 0.06, materials.c13WoodFrame, 0, -h * 0.5 + 0.03, 0.045);
  addBox(holder, 0.06, h - 0.06, 0.06, materials.c13WoodFrame, -w * 0.5 + 0.03, 0, 0.045);
  addBox(holder, 0.06, h - 0.06, 0.06, materials.c13WoodFrame, w * 0.5 - 0.03, 0, 0.045);
  // Glazing & 2x2 cross mullions
  addBox(holder, w - 0.14, h - 0.12, 0.03, materials.darkGlass, 0, 0, 0.04);
  addBox(holder, 0.04, h - 0.12, 0.045, materials.c13WoodFrame, 0, 0, 0.056);
  addBox(holder, w - 0.14, 0.036, 0.045, materials.c13WoodFrame, 0, -h * 0.08, 0.056);

  if (shutterFrac > 0) {
    const shH = h * shutterFrac;
    const shMat = materials.c13RolledShutter.clone();
    shMat.map = materials.c13RolledShutter.map.clone();
    shMat.map.repeat.set(1, Math.max(0.6, shutterFrac * 1.6));
    shMat.map.needsUpdate = true;
    addBox(holder, w - 0.08, shH, 0.045, shMat, 0, h * 0.5 - shH * 0.5, 0.064);
  }
}

/**
 * Adds a unified 4-slope hipped roof (cubierta a cuatro aguas) with dark timber soffit,
 * ridge/hip caps, front gutter, and centered terracotta attic dormer (buhardilla).
 */
function addC13HippedRoofAndDormer(group, obb, eaveY, ridgeH, roofMat, materials) {
  const eave = 0.58;
  const halfU = obb.lenU * 0.5 + eave; // depth NNE-SSW
  const halfV = obb.lenV * 0.5 + eave; // width along facade
  // Ridge runs along depth axis (U) because house depth (~14.6m) > facade width (~9.43m)
  const ridgeHalfU = Math.max(1.2, halfU - halfV);

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  // U points along facade normal (+U = SSW into house, -U = NNE front street)
  // V points along facade left-to-right (+V = toward fp1/West, -V = toward fp2/East)
  const rFront = pt(-ridgeHalfU, 0, eaveY + ridgeH);
  const rBack = pt(+ridgeHalfU, 0, eaveY + ridgeH);
  const fRight = pt(-halfU, +halfV, eaveY - 0.14); // NW corner
  const fLeft = pt(-halfU, -halfV, eaveY - 0.14);  // NE corner
  const bRight = pt(+halfU, +halfV, eaveY - 0.14); // SW corner
  const bLeft = pt(+halfU, -halfV, eaveY - 0.14);  // SE corner

  const slopeFront = Math.hypot(halfV, ridgeH + 0.14);
  const uWide = (halfU * 2) / 3.0;
  const uRidge = (ridgeHalfU * 2) / 3.0;
  const uSide = (halfV * 2) / 3.0;
  const vSlope = slopeFront / 2.4;
  const uOff = (uWide - uRidge) * 0.5;

  const roofGeo = new THREE.BufferGeometry();
  const pos = new Float32Array([
    // Front NNE hip triangle
    ...fLeft, ...fRight, ...rFront,
    // Back SSW hip triangle
    ...bRight, ...bLeft, ...rBack,
    // West slope (+V)
    ...fRight, ...bRight, ...rBack,
    ...fRight, ...rBack, ...rFront,
    // East slope (-V)
    ...bLeft, ...fLeft, ...rFront,
    ...bLeft, ...rFront, ...rBack,
  ]);
  const uvs = new Float32Array([
    0, 0, uSide, 0, uSide * 0.5, vSlope,
    0, 0, uSide, 0, uSide * 0.5, vSlope,
    0, 0, uWide, 0, uOff + uRidge, vSlope,
    0, 0, uOff + uRidge, vSlope, uOff, vSlope,
    0, 0, uWide, 0, uOff + uRidge, vSlope,
    0, 0, uOff + uRidge, vSlope, uOff, vSlope,
  ]);
  roofGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  roofGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  roofGeo.computeVertexNormals();

  const mat = roofMat.clone();
  mat.side = THREE.DoubleSide;
  const roofMesh = new THREE.Mesh(roofGeo, mat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  const addBeam = (pA, pB, r, beamMat = materials.iron) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = new THREE.Vector3().subVectors(vB, vA);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length() + 0.08, 6), beamMat);
    cyl.position.copy(vA).add(vB).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(cyl);
  };
  addBeam(rFront, rBack, 0.11, materials.darkTimber);
  addBeam(rFront, fLeft, 0.075, materials.darkTimber);
  addBeam(rFront, fRight, 0.075, materials.darkTimber);
  addBeam(rBack, bLeft, 0.075, materials.darkTimber);
  addBeam(rBack, bRight, 0.075, materials.darkTimber);
  // Front & side gutters
  addBeam(fLeft, fRight, 0.06, materials.iron);
  addBeam(fRight, bRight, 0.055, materials.iron);

  // Dark timber soffit underside box
  const soffit = new THREE.Group();
  soffit.position.set(obb.cx, eaveY - 0.11, obb.cz);
  soffit.rotation.y = Math.atan2(-obb.uz, obb.ux);
  addBox(soffit, obb.lenU + eave * 1.9, 0.12, obb.lenV + eave * 1.9, materials.darkTimber, 0, 0, 0, false, true);
  group.add(soffit);

  // Terracotta attic dormer (buhardilla) emerging from front NNE hip slope
  const dormerU = -halfU + 1.45;
  const dormerPos = pt(dormerU, 0.05, eaveY + 0.56);
  const dormer = new THREE.Group();
  dormer.position.set(dormerPos[0], dormerPos[1], dormerPos[2]);
  // Face along front normal (-obb.ux, -obb.uz)
  dormer.rotation.y = Math.atan2(-obb.ux, -obb.uz);
  const dw = 1.72;
  const dh = 1.24;
  const dd = 1.9;
  addBox(dormer, dw, dh, dd, materials.c13DormerPlaster, 0, dh * 0.5, -dd * 0.35, true, true);
  // Recessed dark-wood attic window
  const frontZ = dd * 0.15;
  addBox(dormer, 1.02, 0.86, 0.06, materials.c13WoodFrame, 0, dh * 0.52, frontZ + 0.01);
  addBox(dormer, 0.82, 0.68, 0.04, materials.darkGlass, 0, dh * 0.52, frontZ + 0.032);
  addBox(dormer, 0.035, 0.68, 0.05, materials.c13WoodFrame, 0, dh * 0.52, frontZ + 0.048);
  addBox(dormer, 1.12, 0.09, 0.12, materials.c13CutStone, 0, dh * 0.52 - 0.45, frontZ + 0.04);
  // Dormer pitched gable cap roof
  const dCapW = dw * 0.5 + 0.24;
  const dCapH = 0.52;
  for (const sgn of [-1, 1]) {
    const slopeLen = Math.hypot(dCapW, dCapH);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.09, dd + 0.42), mat);
    panel.position.set(sgn * dCapW * 0.5, dh + dCapH * 0.5, -dd * 0.32);
    panel.rotation.z = -sgn * Math.atan2(dCapH, dCapW);
    panel.castShadow = true;
    dormer.add(panel);
  }
  // Small terracotta gable fill triangle under dormer roof
  const gShape = new THREE.Shape();
  gShape.moveTo(-dw * 0.5, 0);
  gShape.lineTo(dw * 0.5, 0);
  gShape.lineTo(0, dCapH - 0.04);
  gShape.closePath();
  const gFill = new THREE.Mesh(new THREE.ShapeGeometry(gShape), materials.c13DormerPlaster);
  gFill.position.set(0, dh, frontZ + 0.01);
  dormer.add(gFill);
  group.add(dormer);

  // Small dark roof vent pipe on East slope & thin TV antenna near barn junction
  const ventP = pt(-ridgeHalfU + 0.6, -2.55, eaveY + 1.35);
  const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.9, 8), materials.iron);
  vent.position.set(ventP[0], ventP[1], ventP[2]);
  vent.castShadow = true;
  group.add(vent);

  const antP = pt(+0.6, -halfV + 1.2, eaveY + 2.65);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 2.2, 6), materials.iron);
  mast.position.set(antP[0], antP[1], antP[2]);
  group.add(mast);
  for (const [ay, aw] of [[0.75, 0.9], [0.45, 0.6]]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(aw, 0.022, 0.022), materials.iron);
    bar.position.set(antP[0], antP[1] + ay, antP[2]);
    group.add(bar);
  }
}

/**
 * Casa C-13 (C/ Única, nº 16): fachada caliza luminosa, imposta corrida, balcones
 * con ménsulas y forja, persianas enrollables marrones, doble escalinata exterior
 * de sillería con albardilla y pilón, revoco crema lateral con canecillos y farol,
 * cubierta a cuatro aguas con buhardilla de teja, y pajar/borda lateral con cobertizo
 * sombrío, portón verde de pajar y escalera exterior con barandilla metálica negra.
 */
export function buildHouseC13(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));
  const mainSet = new Set([part1, part2, part4].filter(Boolean));

  // Register collision polygons for all 4 Catastro parts
  for (const part of b.parts) {
    if (part.exterior && part.exterior.length >= 3) {
      registerCollisionPoly(collisionPolys, b.id, part);
    }
  }

  // Exact unified front NNE stone facade endpoints:
  // fp1 = NW corner (observer's RIGHT, s=1), fp2 = NE corner adjoining barn (observer's LEFT, s=0)
  const fp1 = part1.exterior[3]; // [-11.81, 38.37]
  const fp2 = part2.exterior[4]; // [-3.50, 42.82]
  const fdx = fp2[0] - fp1[0];
  const fdz = fp2[1] - fp1[1];
  const flen = Math.hypot(fdx, fdz); // 9.43 m
  const fnx = fdz / flen; // +0.472 (NNE outward toward street)
  const fnz = -fdx / flen; // -0.882

  // Local (u, n) frame anchored at fp1: +u runs ESE (toward barn), +n runs NNE (toward street)
  const ox = fp1[0];
  const oz = fp1[1];
  const ux = fdx / flen; // +0.882
  const uz = fdz / flen; // +0.472
  const toWorld = (u, n, y) => [ox + u * ux + n * fnx, y, oz + u * uz + n * fnz];
  const toWorld2D = (u, n) => [ox + u * ux + n * fnx, oz + u * uz + n * fnz];
  const toLocalUN = (wx, wz) => [
    (wx - ox) * ux + (wz - oz) * uz,
    (wx - ox) * fnx + (wz - oz) * fnz,
  ];

  const rightGroundY = getElevation(fp1[0], fp1[1]); // ~15.32 m
  const leftGroundY = getElevation(fp2[0], fp2[1]);  // ~15.62 m
  const frontMidGroundY = (rightGroundY + leftGroundY) * 0.5;
  const unifiedEaveY = Math.max(leftGroundY, rightGroundY) + 7.60; // ~23.22 m
  buildingMaxY = unifiedEaveY + 3.2;

  const mainMinG = Math.min(...[...mainSet].flatMap((p) => p.exterior.map(([x, z]) => getElevation(x, z))));
  const mainBaseY = mainMinG - 3.6;

  // Barn roof profile (ridge runs WNW-ESE parallel to e4 at n = -1.6 m)
  const barnEaveY = 19.45;
  const barnRidgeY = 22.35;
  const barnRidgeN = -1.6;
  const barnFrontN = 5.95;
  const barnBackN = -9.6;
  const barnRoofYAt = (n) =>
    n >= barnRidgeN
      ? barnRidgeY - ((n - barnRidgeN) / (barnFrontN - barnRidgeN)) * (barnRidgeY - barnEaveY)
      : barnRidgeY - ((barnRidgeN - n) / (barnRidgeN - barnBackN)) * (barnRidgeY - barnEaveY);

  // Materials
  const limestoneMat = new THREE.MeshStandardMaterial({
    map: materials.c13Limestone.map,
    bumpMap: materials.c13Limestone.bumpMap,
    bumpScale: 0.12,
    roughness: 0.9,
    metalness: 0.02,
  });
  const sidePlasterMat = new THREE.MeshStandardMaterial({
    map: materials.c13SidePlaster.map,
    bumpMap: materials.c13SidePlaster.bumpMap,
    bumpScale: 0.04,
    roughness: 0.92,
    metalness: 0.01,
  });
  const ashlarMat = new THREE.MeshStandardMaterial({
    map: materials.c13AshlarStair.map,
    bumpMap: materials.c13AshlarStair.bumpMap,
    bumpScale: 0.11,
    roughness: 0.88,
    metalness: 0.02,
  });
  const barnPlasterMat = new THREE.MeshStandardMaterial({
    map: materials.c13BarnPlaster.map,
    bumpMap: materials.c13BarnPlaster.bumpMap,
    bumpScale: 0.07,
    roughness: 0.93,
    metalness: 0.01,
  });
  const warmRoofMat = createRoofMaterial(materials.c13WarmRoof, 1.0, 1.0);

  const registerWall = (wallKey, label, p1, p2, baseY, topY, mat, tileScale, isFront = false) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);

    const wGeo = buildWallQuad(p1, p2, baseY, topY, tileScale, false);
    const mesh = new THREE.Mesh(wGeo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFront };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, topY, tileScale, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFront };
    group.add(decGroup);

    const info = {
      wallKey,
      label,
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: topY - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    return info;
  };

  // --- 1. UNIFIED MAIN NNE LIMESTONE FACADE (9.43 m) ---
  mainFacadeInfo = registerWall(
    'main_front_nne',
    `Fachada principal (Norte) · ${flen.toFixed(1).replace('.', ',')} m`,
    fp1,
    fp2,
    mainBaseY,
    unifiedEaveY,
    limestoneMat,
    3.6,
    true
  );

  // --- 2. REMAINING EXTERIOR WALLS OF MAIN HOUSE (part1, part4, part2) ---
  const mainWallSkip = new Map([
    [part1, new Set([3, 4, 5])], // e3 replaced by main_front_nne; e4, e5 internal seams
    [part4, new Set([1, 2, 3, 4])], // e3 replaced; e1,e2,e4 internal seams
    [part2, new Set([2, 3, 4])], // e3 replaced; e2, e4 internal seams
  ]);
  for (const part of [part1, part4, part2]) {
    const ext = part.exterior;
    const skips = mainWallSkip.get(part);
    for (let i = 0; i < ext.length; i++) {
      if (skips.has(i)) continue;
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const isWestPlaster = part === part1 && (i === 1 || i === 2);
      const info = registerWall(
        `${part.id}_e${i}`,
        isWestPlaster ? `Fachada lateral Oeste · ${edgeLen.toFixed(1).replace('.', ',')} m` : getCardinalLabel(nx, nz, edgeLen),
        p1,
        p2,
        mainBaseY,
        unifiedEaveY,
        isWestPlaster ? sidePlasterMat : limestoneMat,
        isWestPlaster ? 4.4 : 3.6,
        false
      );

      if (isWestPlaster) {
        const wPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        // Smooth darker-grey base plinth strip
        const gAvg = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        const pH = wPlacer.placeOnFacade(0.5, gAvg + 0.15, 0.025);
        addBox(pH, edgeLen + 0.04, 1.3, 0.04, materials.c13PlinthGrey, 0, 0, 0);
        info.decGroup.add(pH);

        // Carved stone/timber eave corbels (canecillos) beneath overhanging roof eave
        const numCorbels = Math.max(4, Math.round(edgeLen / 0.85));
        for (let k = 0; k < numCorbels; k++) {
          const cs = (k + 0.5) / numCorbels;
          const cH = wPlacer.placeOnFacade(cs, unifiedEaveY - 0.34, 0.18);
          addBox(cH, 0.16, 0.22, 0.38, materials.c13CutStone, 0, 0.06, 0, true);
          addBox(cH, 0.14, 0.16, 0.22, materials.c13CutStone, 0, -0.09, -0.08, true);
          info.decGroup.add(cH);
        }

        // Front West segment (part1 e2, 9.72 m): 2 aligned recessed windows + NW streetlamp + meter box
        if (i === 2) {
          // s=0 is p2 (NW corner near fp1), s=1 is p1 (going South)
          const ws = 0.42;
          const wg = wPlacer.groundAtS(ws);
          for (const wy of [wg + 2.05, wg + 5.15]) {
            const winH = wPlacer.placeOnFacade(ws, wy, 0.02);
            addBox(winH, 0.92, 1.38, 0.08, materials.c13CutStone, 0, 0, 0.02);
            addBox(winH, 0.72, 1.18, 0.06, materials.belfryDark, 0, 0, 0.04);
            addBox(winH, 0.62, 1.06, 0.04, materials.darkGlass, 0, 0, 0.056);
            info.decGroup.add(winH);
          }

          // NW corner black wrought-iron streetlamp (farol de pared)
          const lampG = wPlacer.groundAtS(0.06);
          const lampH = wPlacer.placeOnFacade(0.06, lampG + 3.95, 0.04);
          lanternRefs.push(addC13WallLantern(lampH, 0, 0.62, materials));
          info.decGroup.add(lampH);

          // Small white utility meter box & vertical dark conduit pipe below streetlamp
          const boxH = wPlacer.placeOnFacade(0.09, lampG + 2.05, 0.03);
          addBox(boxH, 0.34, 0.44, 0.14, materials.c13MeterBox, 0, 0, 0.06, true);
          info.decGroup.add(boxH);
          const pipeH = wPlacer.placeOnFacade(0.06, lampG + 3.6, 0.04);
          pipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 7.6, 6), materials.iron));
          info.decGroup.add(pipeH);
        }
      } else if (edgeLen >= 4.0) {
        const eG = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        decorateC13SecondaryFacade(info.decGroup, p1, p2, eG, unifiedEaveY, 3, materials);
      }
    }
  }

  // --- 3. MAIN NNE LIMESTONE FACADE DETAILS ---
  const frontDec = mainFacadeInfo.decGroup;
  const frontPlacer = createFacadePlacer(fp1, fp2, fnx, fnz, getElevation);
  const impostaY = frontMidGroundY + 3.68; // ~19.15 m
  const landingY = frontMidGroundY + 1.30; // ~16.77 m

  // Horizontal cut-stone stringcourse (imposta) & top under-eave cornice
  const impH = frontPlacer.placeOnFacade(0.5, impostaY, 0.04);
  addBox(impH, flen + 0.12, 0.24, 0.09, materials.c13CutStone, 0, 0, 0, true);
  frontDec.add(impH);

  const cornH = frontPlacer.placeOnFacade(0.5, unifiedEaveY - 0.16, 0.06);
  addBox(cornH, flen + 0.18, 0.22, 0.13, materials.c13CutStone, 0, 0, 0, true);
  frontDec.add(cornH);

  // Upper floor (Planta Alta — 3 bays: left balcony s=0.19, center window s=0.49, wider right balcony s=0.78)
  const balBaseY = impostaY + 0.28;
  const leftBalH = frontPlacer.placeOnFacade(0.19, balBaseY, 0.01);
  buildC13Balcony(leftBalH, 1.48, 0.58, 1.02, 2.24, 2, materials);
  frontDec.add(leftBalH);

  const centerWinH = frontPlacer.placeOnFacade(0.49, balBaseY + 1.47, 0.01);
  buildC13Window(centerWinH, 1.04, 1.54, 0.18, materials);
  frontDec.add(centerWinH);

  const rightBalH = frontPlacer.placeOnFacade(0.78, balBaseY, 0.01);
  buildC13Balcony(rightBalH, 2.08, 0.64, 1.30, 2.26, 3, materials);
  frontDec.add(rightBalH);

  // Ground floor (Planta Baja)
  // Left tall brown-framed glazed door/window behind left stair wing
  const gLeftH = frontPlacer.placeOnFacade(0.19, landingY + 1.05, 0.01);
  buildC13Window(gLeftH, 0.84, 2.10, 0, materials);
  frontDec.add(gLeftH);

  // Center main entrance door (weathered grey-taupe with frame seam & handle)
  const doorH = frontPlacer.placeOnFacade(0.49, landingY, 0.01);
  addBox(doorH, 1.24, 0.16, 0.12, materials.c13CutStone, 0, 2.22, 0.04, true);
  addBox(doorH, 1.08, 2.18, 0.06, materials.belfryDark, 0, 1.09, 0.025);
  addBox(doorH, 0.98, 1.98, 0.045, materials.c13EntranceDoor, 0, 0.99, 0.045);
  addBox(doorH, 0.025, 1.94, 0.02, materials.belfryDark, 0, 0.99, 0.068);
  addBox(doorH, 0.04, 0.14, 0.04, materials.iron, -0.34, 0.98, 0.082);
  // Subtle dark transom glass bar above door
  addBox(doorH, 0.98, 0.22, 0.035, materials.darkGlass, 0, 2.02, 0.045);
  addBox(doorH, 1.18, 0.1, 0.24, materials.c13CutStone, 0, 0.02, 0.1, true);
  frontDec.add(doorH);

  // Right ground window (wood 2x2 lower 60%, rolled slatted shutter upper 40%)
  const gRightH = frontPlacer.placeOnFacade(0.78, landingY + 0.84, 0.01);
  buildC13Window(gRightH, 1.12, 1.58, 0.40, materials);
  frontDec.add(gRightH);

  // Lower-right pale-grey recessed meter plaque
  const meterH = frontPlacer.placeOnFacade(0.91, rightGroundY + 1.05, 0.02);
  addBox(meterH, 0.42, 0.42, 0.06, materials.c13CutStone, 0, 0, 0.01);
  addBox(meterH, 0.34, 0.34, 0.04, materials.c13MeterBox, 0, 0, 0.035);
  frontDec.add(meterH);

  // --- 4. SIGNATURE DOUBLE-SIDED EXTERIOR ASHLAR STAIRCASE (/--\) ---
  const stGroup = new THREE.Group();
  const stDepth = 1.38;
  const stBottomY = Math.min(rightGroundY, leftGroundY) - 0.55;
  const xL = (0.08 - 0.5) * flen; // left foot (east)
  const xML = (0.34 - 0.5) * flen; // left top of landing
  const xMR = (0.56 - 0.5) * flen; // right top of landing
  const xR = (0.76 - 0.5) * flen;  // right foot (west, newel post)
  const parTopY = landingY + 0.56;
  const parFootY = landingY - 0.88;

  // Front sloped ashlar parapet wall (ExtrudeGeometry)
  const parShape = new THREE.Shape();
  parShape.moveTo(xL, stBottomY);
  parShape.lineTo(xR, stBottomY);
  parShape.lineTo(xR, parFootY);
  parShape.lineTo(xMR, parTopY);
  parShape.lineTo(xML, parTopY);
  parShape.lineTo(xL, parFootY + 0.14);
  parShape.closePath();
  const parGeo = new THREE.ExtrudeGeometry(parShape, { depth: 0.28, bevelEnabled: false });
  // Normalize UVs in meters for crisp ashlar blocks
  const pp = parGeo.attributes.position;
  const pu = parGeo.attributes.uv;
  for (let k = 0; k < pp.count; k++) {
    pu.setXY(k, pp.getX(k) / 3.0, pp.getY(k) / 2.2);
  }
  pu.needsUpdate = true;
  const parMesh = new THREE.Mesh(parGeo, ashlarMat);
  parMesh.position.z = stDepth - 0.28;
  parMesh.castShadow = true;
  parMesh.receiveShadow = true;
  stGroup.add(parMesh);

  // Sloped cut-stone coping slabs (albardilla) along top of parapet
  const addCoping = (ax, ay, bx, by) => {
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(len + 0.08, 0.11, 0.34), materials.c13CutStone);
    slab.position.set((ax + bx) * 0.5, (ay + by) * 0.5 + 0.04, stDepth - 0.14);
    slab.rotation.z = Math.atan2(dy, dx);
    slab.castShadow = true;
    slab.receiveShadow = true;
    stGroup.add(slab);
  };
  addCoping(xL, parFootY + 0.14, xML, parTopY);
  addCoping(xML, parTopY, xMR, parTopY);
  addCoping(xMR, parTopY, xR, parFootY);

  // Solid landing deck behind center parapet
  const deckW = xMR - xML;
  addBox(stGroup, deckW + 0.04, landingY - stBottomY, stDepth - 0.26, ashlarMat, (xML + xMR) * 0.5, (landingY + stBottomY) * 0.5, (stDepth - 0.26) * 0.5, true, true);
  addBox(stGroup, deckW + 0.06, 0.09, stDepth - 0.24, materials.c13CutStone, (xML + xMR) * 0.5, landingY - 0.02, (stDepth - 0.24) * 0.5, false, true);

  // Right descending flight: 7 real 3D stone step treads from landingY down to street level
  const numHouseSteps = 7;
  const rRun = (xR - xMR) / numHouseSteps;
  const rRise = (landingY - rightGroundY) / numHouseSteps;
  for (let i = 0; i < numHouseSteps; i++) {
    const sx = xMR + (i + 0.5) * rRun;
    const stepTop = landingY - (i + 1) * rRise;
    addBox(stGroup, rRun + 0.04, stepTop - stBottomY, stDepth - 0.26, materials.c13CutStone, sx, (stepTop + stBottomY) * 0.5, (stDepth - 0.26) * 0.5, true, true);
  }

  // Left descending flight solid masonry fill
  const numLeftSteps = 6;
  const lRun = (xML - xL) / numLeftSteps;
  const lRise = (landingY - leftGroundY) / numLeftSteps;
  for (let i = 0; i < numLeftSteps; i++) {
    const sx = xML - (i + 0.5) * lRun;
    const stepTop = landingY - (i + 1) * lRise;
    addBox(stGroup, lRun + 0.04, stepTop - stBottomY, stDepth - 0.26, materials.c13CutStone, sx, (stepTop + stBottomY) * 0.5, (stDepth - 0.26) * 0.5, true, true);
  }

  // Square carved stone newel post (pilón) at bottom-right of staircase
  addBox(stGroup, 0.38, parFootY + 0.16 - stBottomY, 0.38, materials.c13CutStone, xR + 0.04, (parFootY + 0.16 + stBottomY) * 0.5, stDepth - 0.16, true, true);
  addBox(stGroup, 0.44, 0.09, 0.44, materials.c13CutStone, xR + 0.04, parFootY + 0.20, stDepth - 0.16, true);

  const stHolder = frontPlacer.placeOnFacade(0.5, 0, 0.0);
  stHolder.add(stGroup);
  frontDec.add(stHolder);

  // Walkable surface & height-aware solid parapet collision for double-flight entrance staircase
  const uR = flen * 0.5 - xR;
  const uMR = flen * 0.5 - xMR;
  const uML = flen * 0.5 - xML;
  const uL = flen * 0.5 - xL;
  const landingTopY = landingY + 0.025;
  const frontStairYAtU = (u) => {
    if (u <= uMR) {
      const t = Math.max(0, Math.min(1, (u - uR) / (uMR - uR)));
      return rightGroundY + t * (landingTopY - rightGroundY);
    }
    if (u <= uML) return landingTopY;
    const t = Math.max(0, Math.min(1, (uL - u) / (uL - uML)));
    return leftGroundY + t * (landingTopY - leftGroundY);
  };
  walkSurfaces.push(
    makeWalkQuad(
      [
        toWorld2D(uR - 0.30, -0.05),
        toWorld2D(uL + 0.30, -0.05),
        toWorld2D(uL + 0.30, 1.14),
        toWorld2D(uR - 0.30, 1.14),
      ],
      (wx, wz) => frontStairYAtU(toLocalUN(wx, wz)[0])
    )
  );
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [
      toWorld2D(3.15, 1.10),
      toWorld2D(7.90, 1.10),
      toWorld2D(7.90, stDepth),
      toWorld2D(3.15, stDepth),
    ],
    holes: [],
    maxY: (px, pz) => {
      const u = Math.max(3.15, Math.min(7.90, toLocalUN(px, pz)[0]));
      return frontStairYAtU(u) - 0.52;
    },
    maxRadius: 0.42,
  });

  // --- 5. MAIN 4-SLOPE HIPPED ROOF + TERRACOTTA DORMER (BUHARDILLA) ---
  // Depth axis (+U) goes SSW into house (-fnx, -fnz); width axis (+V) goes ESE->WNW (-ux, -uz)
  const rux = -fnx;
  const ruz = -fnz;
  const rvx = -ux;
  const rvz = -uz;
  const mainPts = [...mainSet].flatMap((p) => p.exterior);
  let minU = Infinity,
    maxU = -Infinity,
    minV = Infinity,
    maxV = -Infinity;
  for (const [px, pz] of mainPts) {
    const u = px * rux + pz * ruz;
    const v = px * rvx + pz * rvz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const mainOBB = {
    cx: ((minU + maxU) * 0.5) * rux + ((minV + maxV) * 0.5) * rvx,
    cz: ((minU + maxU) * 0.5) * ruz + ((minV + maxV) * 0.5) * rvz,
    ux: rux,
    uz: ruz,
    vx: rvx,
    vz: rvz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  addC13HippedRoofAndDormer(group, mainOBB, unifiedEaveY, 2.55, warmRoofMat, materials);

  // --- 6. EAST ATTACHED BARN / BORDA WING (part3) ---
  if (part3) {
    const ext = part3.exterior;
    const barnMinG = Math.min(...ext.map(([x, z]) => getElevation(x, z)));
    const barnBaseY = barnMinG - 3.6;

    // Build exterior barn walls (skip e1 seam with part2; e3 is custom recessed cobertizo + hayloft)
    for (let i = 0; i < ext.length; i++) {
      if (i === 1) continue; // internal seam with part2
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;

      if (i === 2) {
        // e2: courtyard inner notch facing NNE (against main house) up to barnRoofYAt(0.0)
        const topY = barnRoofYAt(0.0);
        registerWall(`${part3.id}_e2`, getCardinalLabel(nx, nz, edgeLen), p1, p2, barnBaseY, topY, limestoneMat, 3.6);
        continue;
      }

      if (i === 3) {
        // e3: WNW courtyard barn face (5.33 m, center of image_3.png!)
        // Register full upper+side clickable face (hidden lower porch opening built with real 3D recess below)
        const e3TopLow = barnRoofYAt(5.32);
        const e3Placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const e3Ground = e3Placer.groundAtS(0.5);
        const hayFloorY = 18.02;

        // Upper hayloft wall (y = hayFloorY up to sloped barn roof profile!)
        const upperInfo = registerWall(
          `${part3.id}_e3`,
          `Pajar / cobertizo (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`,
          p1,
          p2,
          hayFloorY,
          e3TopLow,
          barnPlasterMat,
          4.0
        );

        // Recessed dark shadowed open cobertizo below hayFloorY (recessed 1.35 m into barn!)
        const recessD = 1.35;
        const rp1 = [p1[0] - nx * recessD, p1[1] - nz * recessD];
        const rp2 = [p2[0] - nx * recessD, p2[1] - nz * recessD];
        const backGeo = buildWallQuad(rp1, rp2, barnBaseY, hayFloorY + 0.05, 3.5, false);
        const backMesh = new THREE.Mesh(backGeo, limestoneMat);
        backMesh.receiveShadow = true;
        backMesh.castShadow = true;
        group.add(backMesh);

        // Dark interior side cheeks + shadowed ceiling underside
        for (const [sa, sb] of [[p1, rp1], [rp2, p2]]) {
          const chGeo = buildWallQuad(sa, sb, barnBaseY, hayFloorY + 0.05, 3.5, false);
          const chMesh = new THREE.Mesh(chGeo, ashlarMat);
          chMesh.material = ashlarMat.clone();
          chMesh.material.side = THREE.DoubleSide;
          group.add(chMesh);
        }

        // Heavy dark timber lintel beam & floor ledge with clay-tile drip coping along e3
        const ledgeH = e3Placer.placeOnFacade(0.5, hayFloorY, -0.45);
        addBox(ledgeH, edgeLen + 0.14, 0.24, 1.55, materials.darkTimber, 0, -0.1, 0, true, true);
        addBox(ledgeH, edgeLen + 0.18, 0.09, 0.36, warmRoofMat, 0, 0.05, 0.62, true);
        upperInfo.decGroup.add(ledgeH);

        // Right-side (south, toward main house) warm stone gable section behind hayloft doors
        // (s=0 is p2=v4 NORTH/left; s=1 is p1=v3 SOUTH/right)
        const stonePatchH = e3Placer.placeOnFacade(0.76, hayFloorY + 1.5, 0.02);
        addBox(stonePatchH, 2.55, 3.1, 0.06, limestoneMat, 0, 0, 0);
        upperInfo.decGroup.add(stonePatchH);

        // Upper Hayloft: Left small dark-brown wooden plank door (top of barn stairs, s=0.31)
        const smallDoorH = e3Placer.placeOnFacade(0.31, hayFloorY + 0.88, 0.03);
        addBox(smallDoorH, 0.88, 1.76, 0.08, materials.belfryDark, 0, 0, 0.01);
        addBox(smallDoorH, 0.78, 1.66, 0.05, materials.c13BarnWood, 0, 0, 0.045, true);
        addBox(smallDoorH, 0.96, 0.14, 0.12, materials.darkTimber, 0, 0.92, 0.04);
        upperInfo.decGroup.add(smallDoorH);

        // Upper Hayloft: Right tall double hayloft door (portón de pajar, s=0.72) + OPEN sage-green leaf!
        const bigDoorH = e3Placer.placeOnFacade(0.72, hayFloorY + 1.08, 0.05);
        addBox(bigDoorH, 1.88, 2.18, 0.09, materials.belfryDark, 0, 0, 0.01);
        addBox(bigDoorH, 0.9, 2.08, 0.05, materials.c13BarnWood, -0.45, 0, 0.045);
        // Right sage-green wooden shutter leaf swung outward along courtyard corner
        const greenLeaf = new THREE.Group();
        greenLeaf.position.set(0.92, 0, 0.08);
        greenLeaf.rotation.y = -0.28;
        addBox(greenLeaf, 0.84, 2.06, 0.055, materials.c13GreenShutter, 0.42, 0, 0, true);
        addBox(greenLeaf, 0.84, 0.08, 0.07, materials.c13WoodFrame, 0.42, 0.72, 0.01);
        addBox(greenLeaf, 0.84, 0.08, 0.07, materials.c13WoodFrame, 0.42, -0.72, 0.01);
        bigDoorH.add(greenLeaf);
        addBox(bigDoorH, 2.04, 0.16, 0.14, materials.darkTimber, 0, 1.15, 0.04);
        upperInfo.decGroup.add(bigDoorH);

        // Lower Cobertizo details inside recessed dark wall (s=0.22 pale rear window, s=0.68 stable door)
        const rearPaneMat = new THREE.MeshStandardMaterial({ color: 0xcfc8b4, roughness: 0.72 });
        const rearWinH = e3Placer.placeOnFacade(0.22, e3Ground + 1.55, -recessD + 0.04);
        addBox(rearWinH, 0.76, 0.84, 0.06, materials.c13CutStone, 0, 0, 0.01);
        addBox(rearWinH, 0.56, 0.64, 0.04, rearPaneMat, 0, 0, 0.04);
        upperInfo.decGroup.add(rearWinH);

        const stDoorH = e3Placer.placeOnFacade(0.68, e3Ground + 1.05, -recessD + 0.04);
        addBox(stDoorH, 1.12, 2.08, 0.07, materials.c13BarnWood, 0, 0, 0.03);
        addBox(stDoorH, 0.58, 0.68, 0.06, materials.c13CutStone, -0.98, 0.42, 0.02);
        addBox(stDoorH, 0.42, 0.52, 0.05, rearPaneMat, -0.98, 0.42, 0.045);
        upperInfo.decGroup.add(stDoorH);

        // Corner masonry support pier on the north side (v4) down to ground
        const pierH = e3Placer.placeOnFacade(0.06, (hayFloorY + barnBaseY) * 0.5, -0.25);
        addBox(pierH, 0.62, hayFloorY - barnBaseY, 0.72, limestoneMat, 0, 0, 0, true, true);
        upperInfo.decGroup.add(pierH);

        // Triangular stone/plaster gable fill closing above e3 up to sloped barn roof!
        const gPts = [
          toWorld(10.66, 5.32, e3TopLow - 0.05),
          toWorld(10.93, 0.00, e3TopLow - 0.05),
          toWorld(10.93, 0.00, barnRoofYAt(0.0) + 0.04),
        ];
        const gGeo = new THREE.BufferGeometry();
        gGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...gPts[0], ...gPts[1], ...gPts[2]]), 3));
        gGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 1.8, 0, 1.8, 0.9]), 2));
        gGeo.computeVertexNormals();
        const gMat = limestoneMat.clone();
        gMat.side = THREE.DoubleSide;
        const gMesh = new THREE.Mesh(gGeo, gMat);
        gMesh.castShadow = true;
        gMesh.receiveShadow = true;
        group.add(gMesh);

        continue;
      }

      const info = registerWall(`${part3.id}_e${i}`, getCardinalLabel(nx, nz, edgeLen), p1, p2, barnBaseY, barnEaveY, limestoneMat, 3.6);

      if (i === 4) {
        // Long NNE meadow wall (12.27 m, far left of image_2.png): upper grey cement plaster band + 2 small square windows
        const e4Placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const bandTop = barnEaveY;
        const bandBot = barnEaveY - 1.25;
        const bandH = e4Placer.placeOnFacade(0.5, (bandTop + bandBot) * 0.5, 0.025);
        addBox(bandH, edgeLen + 0.04, bandTop - bandBot, 0.04, barnPlasterMat, 0, 0, 0);
        info.decGroup.add(bandH);

        for (const ws of [0.34, 0.68]) {
          const wg = e4Placer.groundAtS(ws);
          const wh = e4Placer.placeOnFacade(ws, wg + 1.55, 0.03);
          addBox(wh, 0.96, 0.96, 0.08, materials.c13CutStone, 0, 0, 0.01);
          addBox(wh, 0.72, 0.72, 0.06, materials.belfryDark, 0, 0, 0.04);
          info.decGroup.add(wh);
        }
      }
    }

    // Close East gable triangle above e5 (v5 -> v0)
    const eastGable = new THREE.BufferGeometry();
    const egPos = new Float32Array([
      ...toWorld(22.92, 5.84, barnEaveY),
      ...toWorld(23.07, -9.28, barnEaveY),
      ...toWorld(23.0, barnRidgeN, barnRidgeY),
    ]);
    eastGable.setAttribute('position', new THREE.BufferAttribute(egPos, 3));
    eastGable.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 4.2, 0, 2.1, 1.0]), 2));
    eastGable.computeVertexNormals();
    const egMat = limestoneMat.clone();
    egMat.side = THREE.DoubleSide;
    group.add(new THREE.Mesh(eastGable, egMat));

    // Close West-rear gable triangle above e1 (u ≈ 9.6, n from 0 to -9.4)
    const westRearG = new THREE.BufferGeometry();
    const wrPos = new Float32Array([
      ...toWorld(9.43, 0.0, barnEaveY),
      ...toWorld(9.71, -9.41, barnEaveY),
      ...toWorld(9.6, barnRidgeN, barnRidgeY),
    ]);
    westRearG.setAttribute('position', new THREE.BufferAttribute(wrPos, 3));
    westRearG.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, 2.6, 0, 1.3, 1.0]), 2));
    westRearG.computeVertexNormals();
    group.add(new THREE.Mesh(westRearG, egMat));

    // Helper to add a sloped barn roof plane in (u, n) coordinates
    const addRoofSlope = (u0, u1, n0, n1, y0, y1) => {
      const a = toWorld(u0, n0, y0);
      const c = toWorld(u1, n0, y0);
      const d = toWorld(u1, n1, y1);
      const e = toWorld(u0, n1, y1);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([...a, ...c, ...d, ...a, ...d, ...e]), 3));
      const uvU = Math.abs(u1 - u0) / 3.0;
      const uvV = Math.hypot(n1 - n0, y1 - y0) / 2.4;
      geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([0, 0, uvU, 0, uvU, uvV, 0, 0, uvU, uvV, 0, uvV]), 2));
      geo.computeVertexNormals();
      const rm = warmRoofMat.clone();
      rm.side = THREE.DoubleSide;
      const mesh = new THREE.Mesh(geo, rm);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
    };

    // Main barn gable roof (u: 10.45..23.45, n: -9.6..+6.15) leaving courtyard notch open!
    addRoofSlope(10.45, 23.45, barnFrontN + 0.25, barnRidgeN, barnEaveY - 0.14, barnRidgeY);
    addRoofSlope(10.45, 23.45, barnRidgeN, barnBackN - 0.2, barnRidgeY, barnEaveY - 0.14);
    // Narrow connector roof bridging courtyard notch (u: 9.35..10.65) ONLY behind n = +0.25
    addRoofSlope(9.35, 10.65, 0.25, barnRidgeN, barnRoofYAt(0.25), barnRidgeY);
    addRoofSlope(9.35, 10.65, barnRidgeN, barnBackN - 0.2, barnRidgeY, barnEaveY - 0.14);

    // Ridge beam along barn
    const brA = new THREE.Vector3(...toWorld(9.35, barnRidgeN, barnRidgeY + 0.05));
    const brB = new THREE.Vector3(...toWorld(23.45, barnRidgeN, barnRidgeY + 0.05));
    const brDir = new THREE.Vector3().subVectors(brB, brA);
    const brCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, brDir.length(), 6), materials.darkTimber);
    brCyl.position.copy(brA).add(brB).multiplyScalar(0.5);
    brCyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), brDir.normalize());
    group.add(brCyl);

    // --- 7. LONG EXTERIOR BARN STAIRCASE WITH BLACK IRON RAILING ---
    // Extends WNW from v4 (u=10.66, n=5.32) to u=5.26, n=5.32 (width 1.25 m inward toward courtyard)
    const bsW = 1.25;
    const bsTopU = 10.66;
    const bsLandU = 9.46; // 1.20 m top landing right outside small hayloft door
    const bsBotU = 5.26;
    const bsN = 5.32; // outer meadow-side face
    const bsTopY = 18.00;
    const bsBotGround = getElevation(...toWorld(bsBotU, bsN, 0).filter((_, idx) => idx !== 1));
    const bsBaseY = Math.min(bsBotGround, getElevation(...toWorld(bsTopU, bsN, 0).filter((_, idx) => idx !== 1))) - 0.6;

    // Oriented local group: local +X runs along +u (WNW -> ESE up stairs), local +Z runs along -n (into courtyard)
    const bsHolder = new THREE.Group();
    const bsOrigin = toWorld(bsBotU, bsN, 0);
    bsHolder.position.set(bsOrigin[0], 0, bsOrigin[2]);
    // Local +X = (ux, 0, uz); local +Z = (-fnx, 0, -fnz)
    bsHolder.rotation.y = Math.atan2(-uz, ux);

    // Solid sloped weathered plaster retaining wall beneath stairs
    const bsLen = bsTopU - bsBotU;       // 5.40 m
    const landLen = bsTopU - bsLandU;    // 1.20 m
    const flightLen = bsLandU - bsBotU;  // 4.20 m
    const rwShape = new THREE.Shape();
    rwShape.moveTo(0, bsBaseY);
    rwShape.lineTo(bsLen, bsBaseY);
    rwShape.lineTo(bsLen, bsTopY);
    rwShape.lineTo(flightLen, bsTopY);
    rwShape.lineTo(0, bsBotGround + 0.14);
    rwShape.closePath();
    const rwGeo = new THREE.ExtrudeGeometry(rwShape, { depth: bsW, bevelEnabled: false });
    const rwp = rwGeo.attributes.position;
    const rwu = rwGeo.attributes.uv;
    for (let k = 0; k < rwp.count; k++) {
      rwu.setXY(k, rwp.getX(k) / 3.8, rwp.getY(k) / 3.4);
    }
    rwu.needsUpdate = true;
    const rwMesh = new THREE.Mesh(rwGeo, barnPlasterMat);
    rwMesh.castShadow = true;
    rwMesh.receiveShadow = true;
    bsHolder.add(rwMesh);

    // 14 real 3D stone step treads climbing from street level to bsTopY
    const numBarnSteps = 14;
    const stRun = flightLen / numBarnSteps;
    const stRise = (bsTopY - bsBotGround) / numBarnSteps;
    for (let i = 0; i < numBarnSteps; i++) {
      const sy = bsBotGround + (i + 1) * stRise;
      addBox(bsHolder, stRun + 0.04, 0.11, bsW - 0.04, materials.c13CutStone, (i + 0.5) * stRun, sy - 0.02, bsW * 0.5, false, true);
    }
    // Top landing stone cap
    addBox(bsHolder, landLen + 0.04, 0.11, bsW + 0.02, materials.c13CutStone, flightLen + landLen * 0.5, bsTopY - 0.02, bsW * 0.5, true, true);

    // Continuous black vertical-bar metal railing along the outer meadow edge (local z = 0.04)
    const rH = 0.96;
    const rZ = 0.04;
    const addSlopedRail = (ax, ay, bx, by, thick = 0.032) => {
      const dx = bx - ax;
      const dy = by - ay;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(dx, dy) + 0.04, thick, thick), materials.iron);
      bar.position.set((ax + bx) * 0.5, (ay + by) * 0.5, rZ);
      bar.rotation.z = Math.atan2(dy, dx);
      bar.castShadow = true;
      bsHolder.add(bar);
    };
    addSlopedRail(0, bsBotGround + 0.14 + rH, flightLen, bsTopY + rH, 0.038);
    addSlopedRail(0, bsBotGround + 0.28, flightLen, bsTopY + 0.14, 0.026);
    addSlopedRail(flightLen, bsTopY + rH, bsLen, bsTopY + rH, 0.038);
    addSlopedRail(flightLen, bsTopY + 0.14, bsLen, bsTopY + 0.14, 0.026);

    const numPickets = 24;
    for (let i = 0; i < numPickets; i++) {
      const px = (i / (numPickets - 1)) * bsLen;
      const basePy = px <= flightLen ? bsBotGround + 0.14 + (px / flightLen) * (bsTopY - bsBotGround) : bsTopY;
      addBox(bsHolder, 0.022, rH, 0.022, materials.iron, px, basePy + rH * 0.5, rZ);
    }

    // Small weathered stone post at bottom-west end + compact open-frame black metal gate tucked beside the stairs (leaving steps open!)
    addBox(bsHolder, 0.28, 1.48, 0.28, materials.c13CutStone, -0.14, bsBotGround + 0.38, rZ + 0.12, true);
    const gateZStart = bsW + 0.04;
    const gateLen = 1.12;
    const gateCenterZ = gateZStart + gateLen * 0.5;
    addBox(bsHolder, 0.032, 0.036, gateLen, materials.iron, -0.14, bsBotGround + 0.98, gateCenterZ);
    addBox(bsHolder, 0.032, 0.032, gateLen, materials.iron, -0.14, bsBotGround + 0.12, gateCenterZ);
    for (let g = 0; g < 8; g++) {
      const gz = gateZStart + 0.06 + (g / 7) * (gateLen - 0.12);
      addBox(bsHolder, 0.02, 1.16, 0.02, materials.iron, -0.14, bsBotGround + 0.42, gz);
    }

    group.add(bsHolder);

    // Walkable surface, height-aware masonry core & full-height outer iron railing collision
    const bsTopSurfY = bsTopY + 0.035;
    const barnStairYAtU = (u) => {
      if (u >= bsLandU) return bsTopSurfY;
      const t = Math.max(0, Math.min(1, (u - bsBotU) / (bsLandU - bsBotU)));
      return bsBotGround + 0.035 + t * (bsTopSurfY - (bsBotGround + 0.035));
    };
    walkSurfaces.push(
      makeWalkQuad(
        [
          toWorld2D(bsBotU - 0.35, bsN - bsW - 0.04),
          toWorld2D(bsTopU + 0.05, bsN - bsW - 0.04),
          toWorld2D(bsTopU + 0.05, bsN + 0.04),
          toWorld2D(bsBotU - 0.35, bsN + 0.04),
        ],
        (wx, wz) => barnStairYAtU(toLocalUN(wx, wz)[0])
      )
    );
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        toWorld2D(6.25, bsN - bsW),
        toWorld2D(bsTopU, bsN - bsW),
        toWorld2D(bsTopU, bsN),
        toWorld2D(6.25, bsN),
      ],
      holes: [],
      maxY: (px, pz) => {
        const u = Math.max(6.25, Math.min(bsTopU, toLocalUN(px, pz)[0]));
        return barnStairYAtU(u) - 0.52;
      },
      maxRadius: 0.42,
    });
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        toWorld2D(bsBotU - 0.14, bsN - 0.08),
        toWorld2D(bsTopU, bsN - 0.08),
        toWorld2D(bsTopU, bsN + 0.02),
        toWorld2D(bsBotU - 0.14, bsN + 0.02),
      ],
      holes: [],
      maxRadius: 0.34,
    });
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: -11.4,
      z: 28.6,
      lookX: -5.0,
      lookZ: 42.0,
      pitch: 0.24,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (piedra caliza, doble escalinata, balcones, buhardilla y pajar con escalera exterior)',
  };
}
