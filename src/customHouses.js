import * as THREE from 'three';
import { createRoofMaterial } from './textures.js';

export function hasCustomHouseModel(building) {
  return building && building.id === 'C-01';
}

function addBox(parent, w, h, d, mat, x, y, z, cast = false, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

/**
 * Builds a single vertical wall quad facing outward along (nx, 0, nz).
 */
function buildWallQuad(p1, p2, baseY, topY, tileMeters = 3.5, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const h = topY - baseY;

  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    x1, baseY, z1,
    x1, topY, z1,
    x2, topY, z2,
    x1, baseY, z1,
    x2, topY, z2,
    x2, baseY, z2,
  ]);
  const maxU = fullUV ? 1.0 : len / tileMeters;
  const maxV = fullUV ? 1.0 : h / tileMeters;
  // fullUV maps viewer's left (p2) -> u=0, viewer's right (p1) -> u=1 (no horizontal mirror)
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, maxV, maxU, maxV, 0, 0, maxU, maxV, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

function getCardinalLabel(nx, nz, edgeLen) {
  let dir = 'Norte';
  if (Math.abs(nx) > Math.abs(nz)) {
    dir = nx > 0 ? 'Este' : 'Oeste';
  } else {
    dir = nz < 0 ? 'Norte' : 'Sur';
  }
  return `Cara ${dir} · ${edgeLen.toFixed(1).replace('.', ',')} m`;
}

/**
 * Adds a standard cream-trimmed casement window with low wrought-iron railing (antepecho).
 */
function buildStandardWindowBay(holder, materials) {
  const outerW = 1.24;
  const outerH = 1.76;
  const frameT = 0.16;

  // Cream-white painted surround (4 pieces leaving inner dark recess)
  addBox(holder, outerW, frameT, 0.1, materials.c01CreamPlaster, 0, outerH * 0.5 - frameT * 0.5, 0.05, true);
  addBox(holder, outerW, frameT, 0.12, materials.c01CreamPlaster, 0, -outerH * 0.5 + frameT * 0.5, 0.06, true);
  addBox(holder, frameT, outerH - frameT * 2, 0.1, materials.c01CreamPlaster, -outerW * 0.5 + frameT * 0.5, 0, 0.05, true);
  addBox(holder, frameT, outerH - frameT * 2, 0.1, materials.c01CreamPlaster, outerW * 0.5 - frameT * 0.5, 0, 0.05, true);
  // Subtle keystone accent at top center
  addBox(holder, 0.2, 0.18, 0.13, materials.c01CreamPlaster, 0, outerH * 0.5 - 0.04, 0.065);

  const inW = outerW - frameT * 2;
  const inH = outerH - frameT * 2;

  // Warm brown wood window casing & mullions
  addBox(holder, inW, inH, 0.04, materials.c01WarmWood, 0, 0, 0.025);
  // Dark glass panes (double casement)
  const paneW = (inW - 0.14) * 0.5;
  const paneH = inH - 0.24;
  addBox(holder, paneW, paneH, 0.03, materials.darkGlass, -paneW * 0.5 - 0.025, -0.02, 0.042);
  addBox(holder, paneW, paneH, 0.03, materials.darkGlass, paneW * 0.5 + 0.025, -0.02, 0.042);
  // Horizontal transom bar
  addBox(holder, inW - 0.04, 0.06, 0.05, materials.c01WarmWood, 0, 0.26, 0.05);
  // Center vertical mullion
  addBox(holder, 0.055, inH - 0.06, 0.05, materials.c01WarmWood, 0, 0, 0.05);
  // Roller shutter box header
  addBox(holder, inW, 0.14, 0.06, materials.c01WarmWood, 0, inH * 0.5 - 0.07, 0.045);

  // Low wrought-iron railing (antepecho) across lower portion of window
  const railY = -inH * 0.5 + 0.44;
  addBox(holder, inW + 0.08, 0.04, 0.04, materials.iron, 0, railY, 0.11);
  addBox(holder, inW + 0.08, 0.03, 0.03, materials.iron, 0, -inH * 0.5 + 0.04, 0.11);
  for (let i = -2; i <= 2; i++) {
    addBox(holder, 0.024, 0.42, 0.024, materials.iron, i * 0.18, -inH * 0.5 + 0.24, 0.11);
  }
}

/**
 * Adds the signature Bay 4 tall cream surround with small square upper window + solid cream lower panel.
 */
function buildHalfWindowBay(holder, materials) {
  const outerW = 1.24;
  const outerH = 1.88;
  const frameT = 0.16;

  // Outer cream frame
  addBox(holder, outerW, frameT, 0.1, materials.c01CreamPlaster, 0, outerH * 0.5 - frameT * 0.5, 0.05, true);
  addBox(holder, outerW, frameT, 0.12, materials.c01CreamPlaster, 0, -outerH * 0.5 + frameT * 0.5, 0.06, true);
  addBox(holder, frameT, outerH - frameT * 2, 0.1, materials.c01CreamPlaster, -outerW * 0.5 + frameT * 0.5, 0, 0.05, true);
  addBox(holder, frameT, outerH - frameT * 2, 0.1, materials.c01CreamPlaster, outerW * 0.5 - frameT * 0.5, 0, 0.05, true);
  addBox(holder, 0.2, 0.18, 0.13, materials.c01CreamPlaster, 0, outerH * 0.5 - 0.04, 0.065);

  const inW = outerW - frameT * 2;
  const inH = outerH - frameT * 2;

  // Smooth cream-white solid lower panel
  addBox(holder, inW, inH * 0.52, 0.035, materials.c01CreamPlaster, 0, -inH * 0.24, 0.025);

  // Small square warm-wood upper window
  const winH = inH * 0.44;
  const wy = inH * 0.28;
  addBox(holder, inW, winH, 0.045, materials.c01WarmWood, 0, wy, 0.03);
  addBox(holder, inW - 0.16, winH - 0.18, 0.035, materials.darkGlass, 0, wy, 0.046);
  // Subtle wood sill under small window
  addBox(holder, inW + 0.04, 0.08, 0.09, materials.c01WarmWood, 0, wy - winH * 0.5, 0.055);
}

/**
 * Adds a deep recessed balcony (balcón remetido) with cream embrasure, warm-wood French doors,
 * projecting stone slab, and slightly bowed black wrought-iron railing.
 */
function buildRecessedBalconyBay(holder, materials) {
  const outerW = 1.98;
  const outerH = 2.18;
  const frameT = 0.18;
  const recessDepth = 0.42;

  // Cream surround frame flush outside wall
  addBox(holder, outerW, frameT, 0.1, materials.c01CreamPlaster, 0, outerH * 0.5 - frameT * 0.5, 0.05, true);
  addBox(holder, frameT, outerH - frameT, 0.1, materials.c01CreamPlaster, -outerW * 0.5 + frameT * 0.5, -frameT * 0.5, 0.05, true);
  addBox(holder, frameT, outerH - frameT, 0.1, materials.c01CreamPlaster, outerW * 0.5 - frameT * 0.5, -frameT * 0.5, 0.05, true);

  // Projecting cream-white recessed embrasure box (simulates deep inset balcony without carving wall)
  const inW = outerW - frameT * 2;
  const inH = outerH - frameT;
  const sideThick = 0.08;
  // Back wall backing (slightly shaded cream)
  addBox(holder, inW, inH, 0.04, materials.c01CreamPlaster, 0, -frameT * 0.5, 0.02);
  // Angled/deep side cheeks & soffit extending outward
  addBox(holder, sideThick, inH, recessDepth, materials.c01CreamPlaster, -inW * 0.5 + sideThick * 0.5, -frameT * 0.5, recessDepth * 0.5, true);
  addBox(holder, sideThick, inH, recessDepth, materials.c01CreamPlaster, inW * 0.5 - sideThick * 0.5, -frameT * 0.5, recessDepth * 0.5, true);
  addBox(holder, inW, sideThick, recessDepth, materials.c01CreamPlaster, 0, outerH * 0.5 - frameT - sideThick * 0.5, recessDepth * 0.5, true);

  // Warm brown French balcony double doors inside embrasure
  const doorW = 1.12;
  const doorH = inH - 0.12;
  addBox(holder, doorW, doorH, 0.05, materials.c01WarmWood, 0, -frameT * 0.5 - 0.04, 0.05);
  const paneW = (doorW - 0.16) * 0.5;
  const paneH = doorH * 0.56;
  addBox(holder, paneW, paneH, 0.04, materials.darkGlass, -paneW * 0.5 - 0.025, 0.16, 0.068);
  addBox(holder, paneW, paneH, 0.04, materials.darkGlass, paneW * 0.5 + 0.025, 0.16, 0.068);
  addBox(holder, doorW - 0.04, 0.06, 0.06, materials.c01WarmWood, 0, 0.16, 0.072);
  addBox(holder, 0.055, doorH, 0.06, materials.c01WarmWood, 0, -frameT * 0.5 - 0.04, 0.072);

  // Grey stone balcony slab
  const slabW = outerW + 0.16;
  const slabD = 0.68;
  addBox(holder, slabW, 0.14, slabD, materials.lintelStone, 0, -outerH * 0.5 - 0.05, slabD * 0.5, true);

  // Black wrought-iron railing (slightly bowed forward for Sobrarbe character)
  const railH = 0.94;
  const railBaseY = -outerH * 0.5 + 0.02;
  const frontZ = slabD - 0.07;

  // Top & bottom rails
  addBox(holder, slabW - 0.06, 0.045, 0.045, materials.iron, 0, railBaseY + railH, frontZ);
  addBox(holder, slabW - 0.06, 0.04, 0.04, materials.iron, 0, railBaseY + 0.12, frontZ);
  addBox(holder, slabW - 0.06, 0.04, 0.04, materials.iron, 0, railBaseY + railH - 0.14, frontZ);

  // Vertical bars with subtle outward belly at bottom (balcón panzudo)
  const numBars = 11;
  for (let i = 0; i < numBars; i++) {
    const t = i / (numBars - 1);
    const bx = (t - 0.5) * (slabW - 0.16);
    const curve = Math.sin(t * Math.PI) * 0.06;
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.026, railH, 0.026), materials.iron);
    bar.position.set(bx, railBaseY + railH * 0.5, frontZ + curve);
    holder.add(bar);
  }
  // Side return rails
  for (const sx of [-(slabW * 0.5 - 0.04), slabW * 0.5 - 0.04]) {
    addBox(holder, 0.04, 0.045, slabD - 0.06, materials.iron, sx, railBaseY + railH, slabD * 0.5);
    addBox(holder, 0.035, 0.035, slabD - 0.06, materials.iron, sx, railBaseY + 0.12, slabD * 0.5);
    addBox(holder, 0.026, railH, 0.026, materials.iron, sx, railBaseY + railH * 0.5, slabD * 0.5);
  }
}

/**
 * Adds a simple cream-framed Pyrenean window to C-01 secondary walls (east/west/south)
 * so the house reads cohesively from every angle.
 */
function decorateSecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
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
    const wy = eGroundY + f * 2.95 + 0.7;
    if (wy + 1.0 > wallTopY) continue;
    for (let c = 0; c < numCols; c++) {
      const t = (c + 1) / (numCols + 1);
      const holder = new THREE.Group();
      holder.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      holder.rotation.y = yaw;
      addBox(holder, 1.05, 1.38, 0.08, materials.c01CreamPlaster, 0, 0, 0.03);
      addBox(holder, 0.78, 1.08, 0.05, materials.c01WarmWood, 0, 0, 0.06);
      addBox(holder, 0.62, 0.9, 0.04, materials.darkGlass, 0, 0, 0.075);
      decGroup.add(holder);
    }
  }
}

/**
 * Adds a unified pitched clay-tile gable roof over an OBB aligned with the facade.
 */
function addUnifiedClayRoof(group, obb, eaveY, pitchSlope, roofMat, gableMat, materials, frontSignV, withDetails) {
  const eave = 0.48;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeH = Math.min(3.5, Math.max(1.5, obb.lenV * 0.5 * pitchSlope));

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.14);
  const a1 = pt(+halfL, -halfW, eaveY - 0.14);
  const b0 = pt(-halfL, +halfW, eaveY - 0.14);
  const b1 = pt(+halfL, +halfW, eaveY - 0.14);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.14);
  const roofU = (halfL * 2) / 3.2;
  const roofV = slopeLen / 2.5;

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

  // Ridge beam cap
  const ridgeGeo = new THREE.CylinderGeometry(0.12, 0.12, halfL * 2 + 0.1, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, materials.darkTimber);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.05, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // Closed stucco gable end triangles
  const gL = obb.lenU * 0.5 - 0.03;
  const gW = obb.lenV * 0.5;
  const g0L = pt(-gL, -gW, eaveY);
  const g0R = pt(-gL, +gW, eaveY);
  const g0T = pt(-gL, 0, eaveY + ridgeH);
  const g1L = pt(+gL, +gW, eaveY);
  const g1R = pt(+gL, -gW, eaveY);
  const g1T = pt(+gL, 0, eaveY + ridgeH);

  const gGeo = new THREE.BufferGeometry();
  const gPos = new Float32Array([...g0R, ...g0L, ...g0T, ...g1R, ...g1L, ...g1T]);
  const gUv = new Float32Array([
    0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5,
    0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5,
  ]);
  gGeo.setAttribute('position', new THREE.BufferAttribute(gPos, 3));
  gGeo.setAttribute('uv', new THREE.BufferAttribute(gUv, 2));
  gGeo.computeVertexNormals();
  const gMat = gableMat.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(gGeo, gMat);
  gMesh.castShadow = true;
  gMesh.receiveShadow = true;
  group.add(gMesh);

  if (withDetails) {
    // Dark metal rain gutter along front eave
    const gutterPos = pt(0, frontSignV * (halfW - 0.02), eaveY - 0.16);
    const gutter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, halfL * 2, 8),
      materials.iron
    );
    gutter.rotation.z = Math.PI / 2;
    gutter.position.set(gutterPos[0], gutterPos[1], gutterPos[2]);
    gutter.rotation.y = Math.atan2(-obb.uz, obb.ux);
    group.add(gutter);

    // Traditional terracotta/stone chimney on right side of ridge (viewer's right = +u)
    const chPos = pt(obb.lenU * 0.34, frontSignV * 0.85, eaveY + ridgeH * 0.72);
    const chGroup = new THREE.Group();
    chGroup.position.set(chPos[0], chPos[1], chPos[2]);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 2.0, 10), materials.c01CreamPlaster);
    shaft.position.y = 0.85;
    shaft.castShadow = true;
    chGroup.add(shaft);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.65, 10), mat);
    cap.position.y = 2.05;
    cap.castShadow = true;
    chGroup.add(cap);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 7), materials.lintelStone);
    finial.position.y = 2.4;
    chGroup.add(finial);
    group.add(chGroup);
  }
}

/**
 * Builds the bespoke 3D model of Casa C-01 (C/ Única, nº 22) matching the user's reference
 * photographs: rough burgundy-terracotta tirolesa stucco, cream pilasters & dentil/floral
 * friezes, exact 6-bay window & recessed balcony rhythm, arched stone doorway, ceramic Nº 22
 * plaque, stone street bench, vertical-slat garage gate, wall lantern, and unified clay-tile roof.
 */
export function buildCustomHouseC01(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  let lanternRef = null;
  let buildingMaxY = -Infinity;

  const part2 = b.parts.find((p) => p.id.endsWith('_part2')) || b.parts[0];
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));

  // Identify part2's exact North street-facing edge (nz < -0.7, length ~17.1m)
  let frontIdx = -1;
  let frontLen = -1;
  for (let i = 0; i < part2.exterior.length; i++) {
    const p1 = part2.exterior[i];
    const p2 = part2.exterior[(i + 1) % part2.exterior.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz);
    const nz = -dx / (len || 1);
    if (nz < -0.7 && len > frontLen) {
      frontLen = len;
      frontIdx = i;
    }
  }
  const fp1 = part2.exterior[frontIdx]; // viewer's RIGHT (west end, approx [-3.49, 9.05])
  const fp2 = part2.exterior[(frontIdx + 1) % part2.exterior.length]; // viewer's LEFT (east end, approx [13.28, 12.59])
  const fdx = fp2[0] - fp1[0];
  const fdz = fp2[1] - fp1[1];
  const flen = Math.hypot(fdx, fdz);
  const fnx = fdz / flen; // outward normal (+0.206, -0.978)
  const fnz = -fdx / flen;
  const fYaw = Math.atan2(fnx, fnz);

  const leftGroundY = getElevation(fp2[0], fp2[1]);
  const rightGroundY = getElevation(fp1[0], fp1[1]);
  const unifiedEaveY = Math.max(leftGroundY, rightGroundY) + 9.45;

  const stuccoMat = new THREE.MeshStandardMaterial({
    map: materials.c01Stucco.map,
    bumpMap: materials.c01Stucco.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.01,
  });
  const clayRoofMat = createRoofMaterial(materials.roofs[1], 1.0, 1.0);

  // Build walls for all 4 Catastro parts with unified C-01 stucco
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const maxGroundY = Math.max(...elevs);
    const baseY = minGroundY - 3.6;

    // Unify part2 & part4 to clean 3-story eaveY so no 4th-story box juts above front roof
    let wallTopY;
    if (part === part2 || part === part4) {
      wallTopY = unifiedEaveY;
    } else if (part.floors <= 2) {
      wallTopY = Math.min(unifiedEaveY - 0.6, maxGroundY + 0.35 + part.floors * 2.8);
    } else {
      wallTopY = Math.min(unifiedEaveY - 0.15, maxGroundY + 0.35 + part.floors * 2.85);
    }
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    collisionPolys.push({
      buildingId: b.id,
      exterior: ext,
      holes: part.holes || [],
      minX: Math.min(...ext.map((p) => p[0])),
      maxX: Math.max(...ext.map((p) => p[0])),
      minZ: Math.min(...ext.map((p) => p[1])),
      maxZ: Math.max(...ext.map((p) => p[1])),
    });

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isFrontFacade = part === part2 && i === frontIdx;
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.2, false);
      const mesh = new THREE.Mesh(wGeo, stuccoMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFrontFacade };
      group.add(mesh);
      clickableMeshes.push(mesh);

      // Per-wall photo overlay (disabled by default; allows user photo previews on any wall)
      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.2, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontFacade };
      if (!isFrontFacade && edgeLen >= 3.6) {
        // Avoid placing secondary windows on the shared internal seam between part2 & part4
        const isSeam =
          (part === part2 && i === 1) ||
          (part === part4 && i === 2);
        if (!isSeam) {
          const eGroundY = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
          decorateSecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, Math.min(part.floors, 3), materials);
        }
      }
      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isFrontFacade ? `Fachada principal (Norte) · ${edgeLen.toFixed(1).replace('.', ',')} m` : getCardinalLabel(nx, nz, edgeLen),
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
      if (isFrontFacade) {
        mainFacadeInfo = wallInfo;
      }
    }
  }

  // Build exact 3D North street facade elements on mainFacadeInfo.decGroup
  const frontDec = mainFacadeInfo.decGroup;
  const placeOnFacade = (s, y, depthOut = 0.0) => {
    // s=0 is fp2 (viewer's LEFT/East), s=1 is fp1 (viewer's RIGHT/West)
    const x = fp2[0] + (fp1[0] - fp2[0]) * s + fnx * depthOut;
    const z = fp2[1] + (fp1[1] - fp2[1]) * s + fnz * depthOut;
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    holder.rotation.y = fYaw;
    return holder;
  };
  const groundAtS = (s) => {
    const x = fp2[0] + (fp1[0] - fp2[0]) * s;
    const z = fp2[1] + (fp1[1] - fp2[1]) * s;
    return getElevation(x, z);
  };

  const facadeMidY = (unifiedEaveY + Math.min(leftGroundY, rightGroundY) - 1.2) * 0.5;
  const pilasterH = unifiedEaveY - (Math.min(leftGroundY, rightGroundY) - 1.2);

  // Corner cream pilasters (left & right vertical bands)
  const leftPil = placeOnFacade(0.013, facadeMidY, 0.04);
  addBox(leftPil, 0.44, pilasterH, 0.1, materials.c01CreamPlaster, 0, 0, 0, true);
  frontDec.add(leftPil);
  const rightPil = placeOnFacade(0.987, facadeMidY, 0.04);
  addBox(rightPil, 0.44, pilasterH, 0.1, materials.c01CreamPlaster, 0, 0, 0, true);
  frontDec.add(rightPil);

  // Vertical rain downspout along far-left edge
  const pipeHolder = placeOnFacade(0.026, facadeMidY, 0.11);
  const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, pilasterH, 8), materials.lintelStone);
  pipeHolder.add(pipe);
  frontDec.add(pipeHolder);

  // Top cream under-eave frieze & dentil trim (cenefa de dientecillos)
  const topBand = placeOnFacade(0.5, unifiedEaveY - 0.24, 0.05);
  addBox(topBand, flen + 0.06, 0.48, 0.12, materials.c01CreamPlaster, 0, 0, 0);
  frontDec.add(topBand);

  const dentilBand = placeOnFacade(0.5, unifiedEaveY - 0.56, 0.055);
  const dentilPlane = new THREE.Mesh(new THREE.PlaneGeometry(flen - 0.1, 0.26), materials.c01DentilMat);
  dentilBand.add(dentilPlane);
  frontDec.add(dentilBand);

  // Horizontal decorative imposta band between Floor 1 and Floor 2
  const imposta = placeOnFacade(0.5, unifiedEaveY - 3.30, 0.055);
  addBox(imposta, flen - 0.2, 0.22, 0.06, materials.c01FriezeMat, 0, 0, 0);
  frontDec.add(imposta);

  // Subtle weathered grey cement plaster patch on lower-left facade
  const patchG = groundAtS(0.11);
  const patchH = placeOnFacade(0.11, patchG + 0.72, 0.045);
  const patchPlane = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 1.45), materials.c01WeatheredPatchMat);
  patchH.add(patchPlane);
  frontDec.add(patchH);

  // Upper 2 floors — exact 6-bay rhythm from reference photo
  const yFloor1 = unifiedEaveY - 4.72;
  const yFloor2 = unifiedEaveY - 1.92;
  const bays = [
    { s: 0.095, kind: 'std' },
    { s: 0.245, kind: 'balcony' },
    { s: 0.420, kind: 'std' },
    { s: 0.525, kind: 'half' },
    { s: 0.700, kind: 'std' },
    { s: 0.855, kind: 'balcony' },
  ];

  for (const bay of bays) {
    for (const fy of [yFloor1, yFloor2]) {
      const h = placeOnFacade(bay.s, fy, 0.02);
      if (bay.kind === 'std') buildStandardWindowBay(h, materials);
      else if (bay.kind === 'half') buildHalfWindowBay(h, materials);
      else buildRecessedBalconyBay(h, materials);
      frontDec.add(h);
    }
  }

  // Vintage wrought-iron wall lantern between Bay 2 & Bay 3
  const lanternHolder = placeOnFacade(0.340, unifiedEaveY - 4.45, 0.04);
  addBox(lanternHolder, 0.05, 0.28, 0.05, materials.iron, 0, -0.05, 0.04);
  addBox(lanternHolder, 0.045, 0.045, 0.42, materials.iron, 0, 0.04, 0.23);
  const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 4), materials.iron);
  lCap.rotation.y = Math.PI / 4;
  lCap.position.set(0, -0.02, 0.42);
  lanternHolder.add(lCap);
  const lGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const lGlass = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.16), lGlassMat);
  lGlass.position.set(0, -0.18, 0.42);
  lanternHolder.add(lGlass);
  const lLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
  lLight.position.set(0, -0.22, 0.55);
  lanternHolder.add(lLight);
  frontDec.add(lanternHolder);
  lanternRef = { glassMat: lGlassMat, light: lLight };

  // Ground floor details anchored cleanly to local sloped ground elevation
  // 1. Small dark ventilation opening (s=0.23)
  const ventG = groundAtS(0.23);
  const ventH = placeOnFacade(0.23, ventG + 1.48, 0.03);
  addBox(ventH, 0.36, 0.44, 0.06, materials.belfryDark, 0, 0, 0.01);
  frontDec.add(ventH);

  // 2. Small black iron mailbox (s=0.32)
  const mailG = groundAtS(0.32);
  const mailH = placeOnFacade(0.32, mailG + 1.24, 0.06);
  addBox(mailH, 0.24, 0.34, 0.14, materials.iron, 0, 0, 0.06, true);
  frontDec.add(mailH);

  // 3. Segmental-arch stone doorway (portada de piedra, s=0.425)
  const doorG = groundAtS(0.425);
  const doorW = 1.38;
  const doorH = 2.22;
  const doorHolder = placeOnFacade(0.425, doorG, 0.03);
  // Cut-stone surround jambs & header
  addBox(doorHolder, doorW + 0.46, doorH + 0.14, 0.2, materials.lintelStone, 0, (doorH + 0.14) * 0.5 - 0.14, 0.04, true);
  // Explicit wide segmental stone arch spanning full surround width (no Euler axis ambiguity)
  const archW = (doorW + 0.46) * 0.5;
  const archShape = new THREE.Shape();
  archShape.moveTo(-archW, 0);
  archShape.quadraticCurveTo(0, 0.42, archW, 0);
  archShape.closePath();
  const doorArch = new THREE.Mesh(
    new THREE.ExtrudeGeometry(archShape, { depth: 0.2, bevelEnabled: false }),
    materials.lintelStone
  );
  doorArch.position.set(0, doorH - 0.02, -0.06);
  doorArch.castShadow = true;
  doorHolder.add(doorArch);
  // Keystone relief
  addBox(doorHolder, 0.18, 0.24, 0.23, materials.lintelStone, 0, doorH + 0.14, 0.045);
  // Deep-blue inner trim glimpsed inside doorway
  addBox(doorHolder, doorW + 0.08, doorH - 0.04, 0.08, materials.c01BlueTrim, 0, (doorH - 0.04) * 0.5 - 0.1, 0.13);
  // Dark double oak door
  addBox(doorHolder, doorW - 0.12, doorH - 0.12, 0.08, materials.oakDoor, 0, (doorH - 0.12) * 0.5 - 0.1, 0.16);
  // Stone doorstep
  addBox(doorHolder, doorW + 0.55, 0.22, 0.48, materials.lintelStone, 0, 0.04, 0.22, true);
  frontDec.add(doorHolder);

  // 4. Ceramic house-number plaque "Nº 22" (s=0.505)
  const plaqueG = groundAtS(0.505);
  const plaqueH = placeOnFacade(0.505, plaqueG + 2.28, 0.05);
  addBox(plaqueH, 0.44, 0.3, 0.04, materials.c01PlaqueMat, 0, 0, 0.01);
  frontDec.add(plaqueH);

  // 5. Low rustic stone street bench right beside doorway (s=0.555, clears garage gate at s=0.630)
  const benchG = groundAtS(0.555);
  const benchH = placeOnFacade(0.555, benchG, 0.26);
  addBox(benchH, 2.05, 0.54, 0.42, materials.lintelStone, 0, 0.20, 0, true);
  addBox(benchH, 2.18, 0.11, 0.52, materials.c01CreamPlaster, 0, 0.50, 0.04, true);
  frontDec.add(benchH);

  // 6. Wide vertical-slat wooden double garage gate (portón, s=0.725)
  const gateG = groundAtS(0.725);
  const gateW = 3.25;
  const gateH = 2.38;
  const gateHld = placeOnFacade(0.725, gateG, 0.04);
  // Stone surround trim
  addBox(gateHld, gateW + 0.18, gateH + 0.12, 0.14, materials.lintelStone, 0, gateH * 0.5 - 0.12, 0.01);
  addBox(gateHld, gateW, gateH, 0.08, materials.c01GarageGateMat, 0, gateH * 0.5 - 0.14, 0.06, true);
  frontDec.add(gateHld);

  // Unified pitched clay-tile gable roof covering part2 + part4 aligned strictly with front facade
  const ux = (fp1[0] - fp2[0]) / flen; // points viewer's RIGHT (west)
  const uz = (fp1[1] - fp2[1]) / flen;
  const vx = -fnx; // points South (into house)
  const vz = -fnz;
  const mainPts = [...part2.exterior, ...(part4 ? part4.exterior : [])];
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
  // Front facade is at v = minV -> frontSignV = -1
  addUnifiedClayRoof(group, mainOBB, unifiedEaveY, 0.42, clayRoofMat, stuccoMat, materials, -1, true);

  // Secondary rear wings (part1 & part3) get neat clay-tile roof caps below main roof
  for (const part of b.parts) {
    if (part === part2 || part === part4) continue;
    const elevs = part.exterior.map(([x, z]) => getElevation(x, z));
    const maxG = Math.max(...elevs);
    const wingTopY =
      part.floors <= 2
        ? Math.min(unifiedEaveY - 0.6, maxG + 0.35 + part.floors * 2.8)
        : Math.min(unifiedEaveY - 0.15, maxG + 0.35 + part.floors * 2.85);
    const shape = new THREE.Shape();
    part.exterior.forEach(([x, z], idx) => {
      if (idx === 0) shape.moveTo(x, -z);
      else shape.lineTo(x, -z);
    });
    shape.closePath();
    const exGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.12,
      bevelSize: 0.25,
      bevelSegments: 2,
    });
    exGeo.rotateX(-Math.PI / 2);
    const pos = exGeo.attributes.position;
    const uv = exGeo.attributes.uv;
    for (let k = 0; k < pos.count; k++) {
      uv.setXY(k, pos.getX(k) / 3.2, pos.getZ(k) / 3.2);
    }
    uv.needsUpdate = true;
    const cap = new THREE.Mesh(exGeo, clayRoofMat);
    cap.position.y = wingTopY - 0.04;
    cap.castShadow = true;
    cap.receiveShadow = true;
    group.add(cap);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRef,
    customStyleLabel: 'Arquitectura real modelada en 3D (revoco teja y balcones)',
  };
}
