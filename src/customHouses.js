import * as THREE from 'three';
import { createRoofMaterial } from './textures.js';

export function hasCustomHouseModel(building) {
  return building && (building.id === 'C-01' || building.id === 'C-14');
}

export function buildCustomHouse(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  if (b.id === 'C-14') {
    return buildCustomHouseC14(group, b, getElevation, materials, clickableMeshes, collisionPolys);
  }
  return buildCustomHouseC01(group, b, getElevation, materials, clickableMeshes, collisionPolys);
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
 * Builds the bespoke 3D model of Casa C-14 (C/ Única, nº 21) matching the user's reference
 * photographs: irregular Sobrarbe rubble stone masonry, row of 18 stone eave corbels,
 * monumental voussoir stone archway with twin pyramidal finials, center window with pale
 * sage-green rolled blind, small square attic window, right arched balcony with iron railing,
 * stepped dry-stone street bench, conical espantabrujas chimney, steel flue, and unified dark roof.
 */
function buildCustomHouseC14(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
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
  const fYaw = Math.atan2(fnx, fnz);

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

  // Helper placing elements onto part1's West street facade:
  // s=0 is fp2 (viewer's LEFT / North), s=1 is fp1 (viewer's RIGHT / South)
  const frontDec = mainFacadeInfo.decGroup;
  const placeOnFacade = (s, y, depthOut = 0.0) => {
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
    // Upper corbel arm projecting outward
    addBox(ch, 0.17, 0.18, 0.44, materials.c14CutStone, 0, 0.06, 0.02, true);
    // Lower stepped bracket curve
    addBox(ch, 0.16, 0.14, 0.28, materials.c14CutStone, 0, -0.08, -0.05, true);
    frontDec.add(ch);
  }

  const yFloor1 = unifiedEaveY - 4.70;
  const yFloor2 = unifiedEaveY - 1.85;

  // --- COLUMN 1 (Left, s=0.14) ---
  // Narrow vertical stone vent slit (aspillera) on ground floor
  const slitG = groundAtS(0.19);
  const slitH = placeOnFacade(0.19, slitG + 1.15, 0.03);
  addBox(slitH, 0.22, 0.62, 0.08, materials.c14CutStone, 0, 0, 0.01);
  addBox(slitH, 0.12, 0.50, 0.09, materials.belfryDark, 0, 0, 0.02);
  frontDec.add(slitH);

  // 1st floor narrow window with warm brown horizontal slatted wooden blind
  const w1H = placeOnFacade(0.14, yFloor1, 0.02);
  addBox(w1H, 1.06, 0.22, 0.16, materials.c14CutStone, 0, 0.88, 0.05, true); // lintel
  addBox(w1H, 1.04, 0.12, 0.2, materials.c14CutStone, 0, -0.84, 0.07, true); // sill
  addBox(w1H, 0.88, 1.58, 0.06, materials.c14WarmSlats, 0, 0, 0.03);
  frontDec.add(w1H);

  // --- COLUMN 2 (Center-Left Monumental Axis, s=0.40) ---
  // Ground floor: Monumental semicircular voussoir stone archway with twin pyramidal finials
  const doorG = groundAtS(0.40);
  const doorHld = placeOnFacade(0.40, doorG, 0.03);
  // Deep dark porch recess
  addBox(doorHld, 1.52, 2.24, 0.08, materials.belfryDark, 0, 1.02, 0.02);
  // Heavy cut-stone vertical jamb piers
  addBox(doorHld, 0.32, 1.52, 0.26, materials.c14CutStone, -0.90, 0.72, 0.08, true);
  addBox(doorHld, 0.32, 1.52, 0.26, materials.c14CutStone, 0.90, 0.72, 0.08, true);
  // Projecting chamfered stone impost capitals at springing line
  addBox(doorHld, 0.42, 0.15, 0.32, materials.c14CutStone, -0.90, 1.50, 0.09, true);
  addBox(doorHld, 0.42, 0.15, 0.32, materials.c14CutStone, 0.90, 1.50, 0.09, true);
  // Thick semicircular voussoir arch ring (Shape with inner arc hole, extruded along +Z)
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
  // Horizontal stone cornice molding directly above arch crown
  addBox(doorHld, 2.26, 0.18, 0.30, materials.c14CutStone, 0, 2.66, 0.10, true);
  // Twin carved pyramidal stone finials (pináculos / obeliscos) flanking cornice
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
  // Carved square stone date/shield plaque centered above arch
  addBox(doorHld, 0.34, 0.34, 0.14, materials.c14CutStone, 0, 2.98, 0.08, true);
  frontDec.add(doorHld);

  // 1st floor: Recessed wooden casement window + pale sage-green rolled blind covering upper 35%
  const w2H = placeOnFacade(0.40, yFloor1, 0.02);
  addBox(w2H, 1.40, 0.22, 0.16, materials.c14CutStone, 0, 0.92, 0.05, true); // lintel
  addBox(w2H, 1.40, 0.14, 0.22, materials.c14CutStone, 0, -0.88, 0.07, true); // sill
  // Warm wood casement interior frame
  addBox(w2H, 1.22, 1.66, 0.05, materials.c01WarmWood, 0, 0, 0.025);
  // Dark glass panes (lower 65% visible below blind)
  addBox(w2H, 0.48, 0.96, 0.04, materials.darkGlass, -0.28, -0.26, 0.042);
  addBox(w2H, 0.48, 0.96, 0.04, materials.darkGlass, 0.28, -0.26, 0.042);
  addBox(w2H, 0.06, 1.04, 0.06, materials.c01WarmWood, 0, -0.26, 0.05);
  // Pale sage-green rolled reed blind across upper 35%
  addBox(w2H, 1.20, 0.56, 0.065, materials.c14SageBlind, 0, 0.50, 0.06);
  // Thin horizontal black iron safety bar near sill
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
  // Recessed 4-pane sash + glass
  addBox(atticH, 0.78, 0.72, 0.04, materials.darkGlass, 0, 0, 0.03);
  addBox(atticH, 0.05, 0.72, 0.055, materials.c01WarmWood, 0, 0, 0.048);
  addBox(atticH, 0.78, 0.05, 0.055, materials.c01WarmWood, 0, 0, 0.048);
  // Small pale horizontal stone plaque tucked underneath sill
  addBox(atticH, 0.58, 0.16, 0.09, materials.c14CutStone, 0, -0.92, 0.04);
  frontDec.add(atticH);

  // --- COLUMN 3 (Right-Center, s=0.77) ---
  // Ground floor: continuous low dry-stone street bench stepping along sloped street (s=0.50..0.98)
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

  // 1st floor: Tall narrow window with warm brown horizontal slatted blind + iron bar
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
  // Side stone jamb strips
  addBox(balH, 0.16, bHgt - 0.25, 0.14, materials.c14CutStone, -bW * 0.5 - 0.04, -0.10, 0.05, true);
  addBox(balH, 0.16, bHgt - 0.25, 0.14, materials.c14CutStone, bW * 0.5 + 0.04, -0.10, 0.05, true);
  // Segmental stone arch header (Shape, extruded along +Z)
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
  // Recessed warm slatted wooden balcony door/blind
  addBox(balH, bW - 0.08, bHgt - 0.12, 0.06, materials.c14WarmSlats, 0, -0.06, 0.03);
  // Thin projecting stone sill
  addBox(balH, bW + 0.24, 0.12, 0.24, materials.c14CutStone, 0, -bHgt * 0.5, 0.09, true);
  // Full-width flush vertical-bar black wrought-iron railing (barandilla)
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
  // Front West facade is at v = minV -> frontSignV = -1
  addUnifiedClayRoof(group, mainOBB, unifiedEaveY, 0.44, darkRoofMat, stoneMat, materials, -1, false);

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
      bevelSize: 0.24,
      bevelSegments: 2,
    });
    exGeo.rotateX(-Math.PI / 2);
    const pos = exGeo.attributes.position;
    const uv = exGeo.attributes.uv;
    for (let k = 0; k < pos.count; k++) {
      uv.setXY(k, pos.getX(k) / 3.4, pos.getZ(k) / 3.4);
    }
    uv.needsUpdate = true;
    const cap = new THREE.Mesh(exGeo, darkRoofMat);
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
    customStyleLabel: 'Arquitectura real modelada en 3D (portada de piedra y espantabrujas)',
  };
}
