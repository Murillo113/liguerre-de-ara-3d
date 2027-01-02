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

function seededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function samplePolyline(pts, t) {
  const ct = Math.max(0, Math.min(1, t));
  if (pts.length === 1) return [pts[0][0], pts[0][1]];
  const segLens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    segLens.push(l);
    total += l;
  }
  const target = ct * total;
  let acc = 0;
  for (let i = 0; i < segLens.length; i++) {
    if (acc + segLens[i] >= target || i === segLens.length - 1) {
      const f = segLens[i] > 1e-6 ? (target - acc) / segLens[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
      ];
    }
    acc += segLens[i];
  }
  return [pts[pts.length - 1][0], pts[pts.length - 1][1]];
}

/**
 * Builds a terrain-conforming mesh interpolated seamlessly across four boundary polylines
 * (Coons patch), with upward (+Y) normals and metric planar UVs.
 */
function buildCoonsTerrainSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffset, getElevation, mat, uvScale) {
  const c00 = topPoly[0];
  const c10 = topPoly[topPoly.length - 1];
  const c01 = botPoly[0];
  const c11 = botPoly[botPoly.length - 1];
  const verts = [];
  const uvs = [];
  const indices = [];

  for (let j = 0; j <= nz; j++) {
    const v = j / nz;
    const lv = samplePolyline(leftPoly, v);
    const rv = samplePolyline(rightPoly, v);
    for (let i = 0; i <= nx; i++) {
      const u = i / nx;
      const tu = samplePolyline(topPoly, u);
      const bu = samplePolyline(botPoly, u);
      const x =
        (1 - v) * tu[0] +
        v * bu[0] +
        (1 - u) * lv[0] +
        u * rv[0] -
        ((1 - u) * (1 - v) * c00[0] + u * (1 - v) * c10[0] + (1 - u) * v * c01[0] + u * v * c11[0]);
      const z =
        (1 - v) * tu[1] +
        v * bu[1] +
        (1 - u) * lv[1] +
        u * rv[1] -
        ((1 - u) * (1 - v) * c00[1] + u * (1 - v) * c10[1] + (1 - u) * v * c01[1] + u * v * c11[1]);
      const off = typeof yOffset === 'function' ? yOffset(x, z) : yOffset;
      const y = getElevation(x, z) + off;
      verts.push(x, y, z);
      uvs.push(x / uvScale, z / uvScale);
    }
  }

  const stride = nx + 1;
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const i00 = j * stride + i;
      const i10 = i00 + 1;
      const i01 = i00 + stride;
      const i11 = i01 + 1;
      // (+X) x (+Z) = -Y, so wind (i00, i01, i11) and (i00, i11, i10) for +Y normals
      indices.push(i00, i01, i11, i00, i11, i10);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  return mesh;
}

/**
 * Builds a terrain-conforming solid wall ribbon segment and registers its collision quad.
 */
function addTerrainWallSegment(group, pA, pB, hA, hB, thickness, buryDepth, mat, getElevation, collisionPolys, buildingId, tileMeters = 2.8) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.1) return;
  const nx = -dz / len;
  const nz = dx / len;
  const halfT = thickness * 0.5;
  const steps = Math.max(2, Math.ceil(len / 1.9));

  const verts = [];
  const uvs = [];
  const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
    verts.push(...a, ...b, ...c, ...a, ...c, ...d);
    uvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
  };

  const samples = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const cx = pA[0] + dx * t;
    const cz = pA[1] + dz * t;
    const gy = getElevation(cx, cz);
    const topY = gy + hA + (hB - hA) * t;
    const botY = gy - buryDepth;
    samples.push({
      t,
      u: (t * len) / tileMeters,
      topY,
      botY,
      fX: cx + nx * halfT,
      fZ: cz + nz * halfT,
      bX: cx - nx * halfT,
      bZ: cz - nz * halfT,
    });
  }

  for (let i = 0; i < steps; i++) {
    const s0 = samples[i];
    const s1 = samples[i + 1];
    const vTop0 = (s0.topY - s0.botY) / tileMeters;
    const vTop1 = (s1.topY - s1.botY) / tileMeters;
    // Front (+n)
    pushQuad(
      [s0.fX, s0.botY, s0.fZ],
      [s1.fX, s1.botY, s1.fZ],
      [s1.fX, s1.topY, s1.fZ],
      [s0.fX, s0.topY, s0.fZ],
      s0.u, 0, s1.u, vTop1
    );
    // Back (-n)
    pushQuad(
      [s1.bX, s1.botY, s1.bZ],
      [s0.bX, s0.botY, s0.bZ],
      [s0.bX, s0.topY, s0.bZ],
      [s1.bX, s1.topY, s1.bZ],
      s1.u, 0, s0.u, vTop0
    );
    // Top cap
    pushQuad(
      [s0.fX, s0.topY, s0.fZ],
      [s1.fX, s1.topY, s1.fZ],
      [s1.bX, s1.topY, s1.bZ],
      [s0.bX, s0.topY, s0.bZ],
      s0.u, 0, s1.u, thickness / tileMeters
    );
  }
  // End caps
  const sA = samples[0];
  const sB = samples[steps];
  pushQuad(
    [sA.bX, sA.botY, sA.bZ],
    [sA.fX, sA.botY, sA.fZ],
    [sA.fX, sA.topY, sA.fZ],
    [sA.bX, sA.topY, sA.bZ],
    0, 0, thickness / tileMeters, (sA.topY - sA.botY) / tileMeters
  );
  pushQuad(
    [sB.fX, sB.botY, sB.fZ],
    [sB.bX, sB.botY, sB.bZ],
    [sB.bX, sB.topY, sB.bZ],
    [sB.fX, sB.topY, sB.fZ],
    0, 0, thickness / tileMeters, (sB.topY - sB.botY) / tileMeters
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  const cHalf = halfT + 0.04;
  const colRing = [
    [pA[0] + nx * cHalf, pA[1] + nz * cHalf],
    [pB[0] + nx * cHalf, pB[1] + nz * cHalf],
    [pB[0] - nx * cHalf, pB[1] - nz * cHalf],
    [pA[0] - nx * cHalf, pA[1] - nz * cHalf],
  ];
  registerCollisionPoly(collisionPolys, buildingId, { exterior: colRing, holes: [] }, { jumpable: true });
}

/**
 * Merges 3 angled planes into a single volumetric alpha-cutout foliage cluster geometry
 * for dense, realistic crowns and ivy hedges in one InstancedMesh draw call.
 */
function createVolumetricCardGeo(includeTilt = true) {
  const planes = [];
  const p1 = new THREE.PlaneGeometry(1, 1);
  planes.push(p1);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.44);
  planes.push(p2);
  if (includeTilt) {
    const p3 = new THREE.PlaneGeometry(0.95, 0.95);
    p3.rotateX(Math.PI * 0.36);
    p3.rotateY(Math.PI * 0.22);
    planes.push(p3);
  }
  let totalVerts = 0;
  for (const g of planes) totalVerts += g.toNonIndexed().attributes.position.count;
  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  let o3 = 0;
  let o2 = 0;
  for (const g of planes) {
    const ng = g.toNonIndexed();
    pos.set(ng.attributes.position.array, o3);
    norm.set(ng.attributes.normal.array, o3);
    uv.set(ng.attributes.uv.array, o2);
    o3 += ng.attributes.position.array.length;
    o2 += ng.attributes.uv.array.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return out;
}

/**
 * Adds a tapered wooden tree limb oriented cleanly from p0 to p1.
 */
function addBranchSegment(parent, p0, p1, rBot, rTop, mat) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = v1.clone().sub(v0);
  const len = dir.length();
  if (len < 0.05) return;
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, 7);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(v0).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

function makeWalkQuad(ring, heightAt) {
  return {
    ring,
    minX: Math.min(...ring.map((p) => p[0])),
    maxX: Math.max(...ring.map((p) => p[0])),
    minZ: Math.min(...ring.map((p) => p[1])),
    maxZ: Math.max(...ring.map((p) => p[1])),
    heightAt,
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
 * Builds a stylized 3D white compact SUV parked inside C-14's open North garage.
 * Local origin y = 0 sits strictly at the bottom of the 4 rubber tires.
 * Local +Z is the front nose (facing inward); local -Z is the rear hatchback (facing outward).
 */
function addC14ParkedCar(parent, x, floorY, z, yaw) {
  const car = new THREE.Group();
  car.name = 'c14_parked_suv';
  car.position.set(x, floorY, z);
  car.rotation.y = yaw;

  const paintMat = new THREE.MeshStandardMaterial({ color: 0xf0f1ec, roughness: 0.28, metalness: 0.14 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.78, metalness: 0.08 });
  const skidMat = new THREE.MeshStandardMaterial({ color: 0xb4bcc2, roughness: 0.42, metalness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x1a2530, roughness: 0.12, metalness: 0.55 });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xd02024,
    emissive: 0x450606,
    emissiveIntensity: 0.4,
    roughness: 0.25,
  });
  const headMat = new THREE.MeshStandardMaterial({ color: 0xedf2f7, emissive: 0x222428, roughness: 0.2 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1b1d20, roughness: 0.92, metalness: 0.04 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.34, metalness: 0.72 });
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xf2f4f6, roughness: 0.4 });
  const plateEuMat = new THREE.MeshStandardMaterial({ color: 0x124fa3, roughness: 0.45 });

  // Soft contact shadow directly under chassis
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.02, 4.42),
    new THREE.MeshBasicMaterial({ color: 0x090b0d, transparent: true, opacity: 0.46, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  car.add(shadow);

  // Lower dark charcoal rocker sill / bumpers + wheel-arch cladding
  addBox(car, 1.80, 0.22, 4.24, trimMat, 0, 0.42, 0, true, true);
  addBox(car, 1.84, 0.24, 0.44, trimMat, 0, 0.43, -1.96, true); // rear bumper
  addBox(car, 1.84, 0.24, 0.42, trimMat, 0, 0.43, 1.96, true); // front bumper
  addBox(car, 1.18, 0.11, 0.08, skidMat, 0, 0.36, -2.18); // rear silver skid accent
  addBox(car, 1.12, 0.11, 0.08, skidMat, 0, 0.36, 2.18); // front silver skid accent

  // Main white SUV lower body shell & hood
  addBox(car, 1.82, 0.56, 4.18, paintMat, 0, 0.79, 0.0, true, true);
  addBox(car, 1.76, 0.10, 1.24, paintMat, 0, 1.08, 1.46, true); // sculpted hood

  // Upper cabin greenhouse (slightly tapered inward for realistic SUV stance)
  addBox(car, 1.56, 0.50, 2.48, paintMat, 0, 1.32, -0.44, true, true);
  addBox(car, 1.52, 0.08, 2.38, paintMat, 0, 1.56, -0.48, true); // roof cap
  addBox(car, 1.48, 0.06, 0.22, paintMat, 0, 1.56, -1.72, true); // subtle rear roof spoiler

  // Dark tinted glass: rear hatch, front windshield, side windows
  addBox(car, 1.32, 0.38, 0.05, glassMat, 0, 1.32, -1.68); // rear hatch glass
  const ws = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.48, 0.05), glassMat);
  ws.position.set(0, 1.30, 0.88);
  ws.rotation.x = -0.58;
  car.add(ws);
  for (const side of [-1, 1]) {
    addBox(car, 0.04, 0.36, 1.98, glassMat, side * 0.78, 1.32, -0.38); // side greenhouse glass
    addBox(car, 0.08, 0.42, 0.09, trimMat, side * 0.79, 1.32, -0.44); // B-pillar
    addBox(car, 0.06, 0.045, 2.02, rimMat, side * 0.64, 1.62, -0.50); // roof rail
    addBox(car, 0.18, 0.12, 0.13, paintMat, side * 0.96, 1.07, 0.62); // wing mirror
  }

  // Crisp wrap-around red rear taillights & clear front headlights
  for (const side of [-1, 1]) {
    addBox(car, 0.46, 0.15, 0.08, tailMat, side * 0.64, 0.94, -2.09);
    addBox(car, 0.12, 0.15, 0.30, tailMat, side * 0.88, 0.94, -1.96);
    addBox(car, 0.38, 0.15, 0.08, headMat, side * 0.62, 0.84, 2.09);
  }
  addBox(car, 0.82, 0.22, 0.08, trimMat, 0, 0.78, 2.09); // front grille

  // Rear & front license plates with blue EU strip on left edge
  addBox(car, 0.50, 0.11, 0.03, plateMat, 0, 0.66, -2.18);
  addBox(car, 0.06, 0.11, 0.035, plateEuMat, 0.22, 0.66, -2.182);
  addBox(car, 0.48, 0.10, 0.03, plateMat, 0, 0.56, 2.18);
  addBox(car, 0.055, 0.10, 0.035, plateEuMat, -0.21, 0.56, 2.182);

  // 4 rubber tires (radius 0.34 m, centered at y = 0.34 so bottoms sit strictly at y = 0) + alloy rims
  const wheelCoords = [
    [-0.86, -1.32],
    [0.86, -1.32],
    [-0.86, 1.32],
    [0.86, 1.32],
  ];
  for (const [wx, wz] of wheelCoords) {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 16), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.position.set(wx, 0.34, wz);
    tire.castShadow = true;
    car.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.255, 12), rimMat);
    rim.rotation.z = Math.PI / 2;
    rim.position.set(wx, 0.34, wz);
    car.add(rim);

    // Wheel-arch flare
    addBox(car, 0.14, 0.10, 0.80, trimMat, Math.sign(wx) * 0.90, 0.72, wz);
  }

  parent.add(car);
  return car;
}

/**
 * Casa C-14 (C/ Única, nº 21): mampostería irregular del Sobrarbe, 18 canecillos de piedra,
 * portada adovelada con dos piedras redondeadas en bajo relieve, ventana con persiana verde salvia,
 * ventanuco del ático, balcón en arco rebajado con barandilla, banco corrido en pendiente continua,
 * lado Norte limpio (sin cables eléctricos) con ventanas y puente de madera, garaje abierto con SUV blanco,
 * gran chimenea espantabrujas con celosía y cubierta oscura unificada.
 */
export function buildHouseC14(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  const walkSurfaces = [];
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
  const gapS = 0.968;
  const gapBottomY = unifiedEaveY - 2.60;
  const gapDepth = 0.55;
  const pGap = [fp2[0] + (fp1[0] - fp2[0]) * gapS, fp2[1] + (fp1[1] - fp2[1]) * gapS];

  // East wing / bridge heights
  const bridgeClearY = 12.15; // ~2.95 m clear walkable height under part5!
  const part4TopY = 14.98;
  const part5TopY = 14.52;
  const part6EaveY = 15.58;

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c14Stone.map,
    bumpMap: materials.c14Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const stoneMatDouble = stoneMat.clone();
  stoneMatDouble.side = THREE.DoubleSide;
  const greyPlasterMat = new THREE.MeshStandardMaterial({
    map: materials.c14GreyPlaster.map,
    bumpMap: materials.c14GreyPlaster.bumpMap,
    bumpScale: 0.08,
    roughness: 0.9,
    metalness: 0.02,
  });
  const bridgeWoodMat = materials.c14HoneyWood.clone();
  const bridgeWoodMap = materials.c14HoneyWood.map.clone();
  bridgeWoodMap.wrapS = THREE.RepeatWrapping;
  bridgeWoodMap.wrapT = THREE.RepeatWrapping;
  bridgeWoodMap.needsUpdate = true;
  bridgeWoodMat.map = bridgeWoodMap;

  const darkRoofMat = createRoofMaterial(materials.c14DarkRoof, 1.0, 1.0);
  const bridgeClayRoofMat = createRoofMaterial(materials.c14BridgeTileRoof, 1.0, 1.0);

  // Garage (part7) sloped shed roof elevations (~20.1 deg pitch matching real Street View)
  const garageBackY = 12.92;
  const garageFrontNY = 11.12;

  // Build walls for all 7 Catastro parts with unified Sobrarbe rubble stone masonry
  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;

    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const maxGroundY = Math.max(...elevs);
    const isBridge = part === part5;
    const isGarage = part === part7;
    const baseY = isBridge ? bridgeClearY : minGroundY - 3.6;

    // Unify part1 + part2 + part3 to clean 3-story eaveY (eliminates protruding 4th-story box!)
    let wallTopY;
    if (mainSet.has(part)) {
      wallTopY = unifiedEaveY;
    } else if (part === part4) {
      wallTopY = part4TopY;
    } else if (isBridge) {
      wallTopY = part5TopY;
    } else if (part === part6) {
      wallTopY = part6EaveY;
    } else if (isGarage) {
      wallTopY = garageFrontNY;
    } else {
      wallTopY = maxGroundY + 3.0;
    }
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    // Keep part5 (bridge) & part7 (open garage) out of full-footprint collisionPolys
    if (!isBridge && !isGarage) {
      registerCollisionPoly(collisionPolys, b.id, part);
    }

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      // Skip side seams of part5 bridge so tunnel stays cleanly open between part4 and part6
      if (isBridge && (i === 1 || i === 3)) continue;
      // Open West-Northwest entrance (e1) and sloped East rear wall (e4 built below) for part7 garage
      if (isGarage && (i === 1 || i === 4)) continue;

      const isFrontFacade = part === part1 && i === frontIdx;
      const isBridgeWoodFace = isBridge && (i === 0 || i === 2);
      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);
      const edgeTopY = isGarage && i === 0 ? garageBackY : wallTopY;

      let wGeo;
      if (isFrontFacade) {
        const gapW = Math.hypot(pGap[0] - fp1[0], pGap[1] - fp1[1]);
        const u1 = gapW / 3.6;
        const u2 = flen / 3.6;
        const v1 = (gapBottomY - baseY) / 3.6;
        const v2 = (edgeTopY - baseY) / 3.6;
        wGeo = new THREE.BufferGeometry();
        wGeo.setAttribute(
          'position',
          new THREE.Float32BufferAttribute(
            [
              // Lower strip under upper corner gap (fp1 -> pGap)
              fp1[0], baseY, fp1[1],
              fp1[0], gapBottomY, fp1[1],
              pGap[0], gapBottomY, pGap[1],
              fp1[0], baseY, fp1[1],
              pGap[0], gapBottomY, pGap[1],
              pGap[0], baseY, pGap[1],
              // Main full-height facade (pGap -> fp2)
              pGap[0], baseY, pGap[1],
              pGap[0], edgeTopY, pGap[1],
              fp2[0], edgeTopY, fp2[1],
              pGap[0], baseY, pGap[1],
              fp2[0], edgeTopY, fp2[1],
              fp2[0], baseY, fp2[1],
            ],
            3
          )
        );
        wGeo.setAttribute(
          'uv',
          new THREE.Float32BufferAttribute(
            [
              0, 0, 0, v1, u1, v1,
              0, 0, u1, v1, u1, 0,
              u1, 0, u1, v2, u2, v2,
              u1, 0, u2, v2, u2, 0,
            ],
            2
          )
        );
        wGeo.computeVertexNormals();
      } else {
        wGeo = buildWallQuad(p1, p2, baseY, edgeTopY, 3.6, false);
      }
      const mesh = new THREE.Mesh(
        wGeo,
        isBridgeWoodFace ? bridgeWoodMat : isGarage ? stoneMatDouble : stoneMat
      );
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFrontFacade };
      group.add(mesh);
      clickableMeshes.push(mesh);

      if (isFrontFacade) {
        const pGapIn = [pGap[0] - fnx * gapDepth, pGap[1] - fnz * gapDepth];
        const fp1In = [fp1[0] - fnx * gapDepth, fp1[1] - fnz * gapDepth];
        // Left stone return jamb (faces South toward C-08)
        const jambMesh = new THREE.Mesh(buildWallQuad(pGapIn, pGap, gapBottomY, edgeTopY, 3.6, false), stoneMat);
        jambMesh.castShadow = true;
        jambMesh.receiveShadow = true;
        group.add(jambMesh);
        // Recessed back closure wall (faces West toward street)
        const backGapMesh = new THREE.Mesh(buildWallQuad(fp1In, pGapIn, gapBottomY, edgeTopY, 3.6, false), stoneMat);
        backGapMesh.castShadow = true;
        backGapMesh.receiveShadow = true;
        group.add(backGapMesh);
      }

      // Per-wall photo overlay mesh (hidden until user previews a photo on this wall)
      const photoGeo = buildWallQuad(
        isFrontFacade ? pGap : p1,
        p2,
        isBridge ? bridgeClearY : midGroundY - 0.15,
        edgeTopY,
        3.6,
        true
      );
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFrontFacade };
      if (!isFrontFacade && !isBridge && !isGarage && edgeLen >= 3.6) {
        const isInternalSeam =
          (part === part1 && i === 4) ||
          (part === part2 && (i === 1 || i === 3)) ||
          (part === part3 && (i === 0 || i === 2 || i === 6)) ||
          (part === part4 && (i === 0 || i === 1 || i === 2 || i === 3)) ||
          (part === part6 && (i === 0 || i === 2 || i === 4 || i === 5));
        if (!isInternalSeam) {
          const eGroundY = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
          decorateC14SecondaryFacade(decGroup, p1, p2, eGroundY, edgeTopY, Math.min(part.floors, 3), materials);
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
        height: edgeTopY - (isBridge ? bridgeClearY : midGroundY - 0.15),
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

  // Horizontal pale cut-stone ledge at the bottom of the upper corner gap next to C-08
  const gapLedge = placeOnFacade((gapS + 1.0) * 0.5, gapBottomY + 0.03, -0.22);
  addBox(gapLedge, (1.0 - gapS) * flen + 0.04, 0.11, gapDepth + 0.15, materials.c14CutStone, 0, 0, 0, true, true);
  frontDec.add(gapLedge);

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

  // Row of 18 sculpted grey stone eave corbels (canecillos de piedra) ending before upper corner gap
  for (let i = 0; i < 18; i++) {
    const cs = 0.04 + (i / 17) * 0.915;
    const ch = placeOnFacade(cs, unifiedEaveY - 0.28, 0.18);
    addBox(ch, 0.17, 0.18, 0.44, materials.c14CutStone, 0, 0.06, 0.02, true);
    addBox(ch, 0.16, 0.14, 0.28, materials.c14CutStone, 0, -0.08, -0.05, true);
    frontDec.add(ch);
  }

  const yFloor1 = unifiedEaveY - 4.70;
  const yFloor2 = unifiedEaveY - 1.85;

  // --- COLUMN 1 (Left, s=0.11) ---
  const slitG = groundAtS(0.155);
  const slitH = placeOnFacade(0.155, slitG + 1.15, 0.03);
  addBox(slitH, 0.22, 0.62, 0.08, materials.c14CutStone, 0, 0, 0.01);
  addBox(slitH, 0.12, 0.50, 0.09, materials.belfryDark, 0, 0, 0.02);
  frontDec.add(slitH);

  const w1H = placeOnFacade(0.11, yFloor1, 0.02);
  addBox(w1H, 1.06, 0.22, 0.16, materials.c14CutStone, 0, 0.88, 0.05, true);
  addBox(w1H, 1.04, 0.12, 0.2, materials.c14CutStone, 0, -0.84, 0.07, true);
  addBox(w1H, 0.88, 1.58, 0.06, materials.c14WarmSlats, 0, 0, 0.03);
  frontDec.add(w1H);

  // --- COLUMN 2 (Center-Left Monumental Axis, s=0.33) ---
  const doorG = groundAtS(0.33);
  const doorHld = placeOnFacade(0.33, doorG, 0.03);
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

  addBox(doorHld, 2.26, 0.16, 0.26, materials.c14CutStone, 0, 2.66, 0.08, true);
  // Shallow rounded-top limestone ornaments above the portal cornice
  const stoneShape = new THREE.Shape();
  stoneShape.moveTo(-0.21, 0);
  stoneShape.lineTo(0.21, 0);
  stoneShape.lineTo(0.21, 0.09);
  stoneShape.lineTo(0.195, 0.11);
  stoneShape.lineTo(0.155, 0.52);
  stoneShape.absarc(0, 0.52, 0.155, 0, Math.PI, false);
  stoneShape.lineTo(-0.195, 0.11);
  stoneShape.lineTo(-0.21, 0.09);
  stoneShape.closePath();
  const stoneGeo = new THREE.ExtrudeGeometry(stoneShape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 4,
    curveSegments: 16,
  });
  for (const fx of [-0.88, 0.88]) {
    const stoneOrn = new THREE.Mesh(stoneGeo, materials.c14CutStone);
    stoneOrn.position.set(fx, 2.735, -0.036);
    stoneOrn.castShadow = true;
    stoneOrn.receiveShadow = true;
    doorHld.add(stoneOrn);
  }
  addBox(doorHld, 0.34, 0.34, 0.06, materials.c14CutStone, 0, 2.98, -0.005, true);
  addBox(doorHld, 0.26, 0.26, 0.024, materials.c14Number3, 0, 2.98, 0.032, false, true);
  frontDec.add(doorHld);

  // 1st floor: Recessed wooden casement window + pale sage-green rolled blind covering upper 35%
  const w2H = placeOnFacade(0.33, yFloor1, 0.02);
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
  const atticH = placeOnFacade(0.33, yFloor2, 0.02);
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

  // --- COLUMN 3 (Balcony Axis, s=0.57) ---
  // Continuous sloping stone bench following street grade from doorway pilaster to South corner
  const bsStart = 0.415;
  const bsEnd = 0.99;
  const bSMid = (bsStart + bsEnd) * 0.5;
  const benchLen = (bsEnd - bsStart) * flen;
  const halfL = benchLen * 0.5;
  const yLeftG = groundAtS(bsStart);
  const yRightG = groundAtS(bsEnd);
  const yMid = (yLeftG + yRightG) * 0.5;
  const dyHalf = (yRightG - yLeftG) * 0.5;
  const benchHolder = placeOnFacade(bSMid, yMid, 0);

  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-halfL, -dyHalf - 0.50);
  bodyShape.lineTo(halfL, dyHalf - 0.50);
  bodyShape.lineTo(halfL, dyHalf + 0.46);
  bodyShape.lineTo(-halfL, -dyHalf + 0.46);
  bodyShape.closePath();
  const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, { depth: 0.46, bevelEnabled: false });
  const bUv = bodyGeo.attributes.uv;
  for (let i = 0; i < bUv.count; i++) {
    bUv.setXY(i, bUv.getX(i) / 3.6, bUv.getY(i) / 3.6);
  }
  bUv.needsUpdate = true;
  const bodyMesh = new THREE.Mesh(bodyGeo, stoneMat);
  bodyMesh.position.z = -0.02;
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  benchHolder.add(bodyMesh);

  const slabShape = new THREE.Shape();
  slabShape.moveTo(-halfL - 0.025, -dyHalf + 0.45);
  slabShape.lineTo(halfL + 0.025, dyHalf + 0.45);
  slabShape.lineTo(halfL + 0.025, dyHalf + 0.55);
  slabShape.lineTo(-halfL - 0.025, -dyHalf + 0.55);
  slabShape.closePath();
  const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
    depth: 0.52,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  const slabMesh = new THREE.Mesh(slabGeo, materials.c14CutStone);
  slabMesh.position.z = -0.02;
  slabMesh.castShadow = true;
  slabMesh.receiveShadow = true;
  benchHolder.add(slabMesh);
  frontDec.add(benchHolder);

  const w3H = placeOnFacade(0.57, yFloor1, 0.02);
  addBox(w3H, 1.14, 0.22, 0.16, materials.c14CutStone, 0, 0.88, 0.05, true);
  addBox(w3H, 1.12, 0.12, 0.20, materials.c14CutStone, 0, -0.84, 0.07, true);
  addBox(w3H, 0.96, 1.58, 0.06, materials.c14WarmSlats, 0, 0, 0.03);
  addBox(w3H, 0.98, 0.032, 0.032, materials.iron, 0, -0.58, 0.11);
  frontDec.add(w3H);

  // 2nd floor: Tall segmental-arched flush balcony opening with vertical-bar iron railing
  const balH = placeOnFacade(0.57, yFloor2 - 0.05, 0.02);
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

  // --- COLUMN 4 (Right bay adjacent to Casa C-08, s=0.835) ---
  // Ground floor: Small cut-stone recessed cellar vent / niche above sloping bench
  const ventH = placeOnFacade(0.835, groundAtS(0.835) + 1.04, 0.025);
  addBox(ventH, 0.54, 0.13, 0.09, materials.c14CutStone, 0, 0.255, 0.035, true);
  addBox(ventH, 0.54, 0.13, 0.09, materials.c14CutStone, 0, -0.255, 0.035, true);
  addBox(ventH, 0.13, 0.38, 0.09, materials.c14CutStone, -0.205, 0, 0.035, true);
  addBox(ventH, 0.13, 0.38, 0.09, materials.c14CutStone, 0.205, 0, 0.035, true);
  addBox(ventH, 0.28, 0.38, 0.04, materials.belfryDark, 0, 0, 0.025);
  addBox(ventH, 0.14, 0.28, 0.045, materials.c14CutStone, -0.02, -0.02, 0.042);
  frontDec.add(ventH);

  // 1st floor: Tall recessed window with pale stone lintel, honey wood frame, rolled blind & 2 iron bars
  const w4H = placeOnFacade(0.835, yFloor1, 0.02);
  addBox(w4H, 1.34, 0.22, 0.16, materials.c14CutStone, 0, 0.92, 0.05, true);
  addBox(w4H, 1.18, 0.10, 0.18, materials.c14CutStone, 0, -0.84, 0.07, true);
  addBox(w4H, 0.09, 1.60, 0.06, materials.c01WarmWood, -0.485, 0.01, 0.04);
  addBox(w4H, 0.09, 1.60, 0.06, materials.c01WarmWood, 0.485, 0.01, 0.04);
  addBox(w4H, 1.06, 0.09, 0.06, materials.c01WarmWood, 0, -0.755, 0.04);
  addBox(w4H, 0.86, 1.14, 0.04, materials.darkGlass, 0, -0.15, 0.032);
  addBox(w4H, 0.045, 1.14, 0.052, materials.c01WarmWood, -0.42, -0.15, 0.046);
  addBox(w4H, 0.045, 1.14, 0.052, materials.c01WarmWood, 0.42, -0.15, 0.046);
  addBox(w4H, 0.88, 0.045, 0.052, materials.c01WarmWood, 0, -0.70, 0.046);
  addBox(w4H, 1.02, 0.36, 0.065, materials.c14WarmSlats, 0, 0.60, 0.055);
  addBox(w4H, 1.02, 0.04, 0.075, materials.c01WarmWood, 0, 0.42, 0.06);
  for (const barY of [-0.34, -0.58]) {
    addBox(w4H, 1.04, 0.024, 0.024, materials.iron, 0, barY, 0.115, true);
    addBox(w4H, 0.024, 0.024, 0.10, materials.iron, -0.50, barY, 0.07);
    addBox(w4H, 0.024, 0.024, 0.10, materials.iron, 0.50, barY, 0.07);
  }
  frontDec.add(w4H);

  // 2nd floor: Small square attic ventanuco with chunky projecting sill & half-lowered wooden blind
  const a4H = placeOnFacade(0.835, yFloor2, 0.02);
  addBox(a4H, 1.22, 0.20, 0.14, materials.c14CutStone, 0, 0.42, 0.05, true);
  addBox(a4H, 0.20, 0.64, 0.14, materials.c14CutStone, -0.49, 0, 0.05, true);
  addBox(a4H, 0.20, 0.64, 0.14, materials.c14CutStone, 0.49, 0, 0.05, true);
  addBox(a4H, 1.24, 0.16, 0.22, materials.c14CutStone, 0, -0.44, 0.09, true);
  addBox(a4H, 1.18, 0.10, 0.06, materials.c14CutStone, 0, -0.45, 0.20, true);
  addBox(a4H, 0.78, 0.64, 0.04, materials.belfryDark, 0, 0, 0.025);
  addBox(a4H, 0.76, 0.40, 0.045, materials.c14WarmSlats, 0, 0.11, 0.05);
  frontDec.add(a4H);

  // Right-edge dark vertical rainwater downspout (s=0.935)
  const rDsBot = groundAtS(0.935) - 0.15;
  const rDsTop = unifiedEaveY - 0.16;
  const rDsH = rDsTop - rDsBot;
  const rPipeHld = placeOnFacade(0.935, (rDsBot + rDsTop) * 0.5, 0.11);
  const rPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.046, rDsH, 8), materials.iron);
  rPipe.castShadow = true;
  rPipeHld.add(rPipe);
  addBox(rPipeHld, 0.095, 0.10, 0.48, materials.iron, 0, rDsH * 0.5 - 0.04, 0.24);
  for (const fy of [-0.35, -0.10, 0.15, 0.38]) {
    addBox(rPipeHld, 0.11, 0.035, 0.12, materials.iron, 0, rDsH * fy, -0.05);
  }
  frontDec.add(rPipeHld);

  // Unified dark blue-grey pitched gable roof covering part1 + part2 + part3,
  // trimmed on its South-West corner to expose the narrow sky gap next to Casa C-08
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
  const uMid = (minU + maxU) * 0.5;
  const vMid = (minV + maxV) * 0.5;
  const mainOBB = {
    cx: uMid * ux + vMid * vx,
    cz: uMid * uz + vMid * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  const rHalfW = mainOBB.lenV * 0.5 + 0.48;
  const rHalfL = mainOBB.lenU * 0.5 + 0.48;
  const ridgeH = Math.min(3.5, Math.max(1.5, mainOBB.lenV * 0.5 * 0.44));
  const slopeLen = Math.hypot(rHalfW, ridgeH + 0.14);
  const ptOBB = (u, v, y) => [
    mainOBB.cx + u * ux + v * vx,
    y,
    mainOBB.cz + u * uz + v * vz,
  ];
  const yAtV = (v) => unifiedEaveY + ridgeH - (Math.abs(v) / rHalfW) * (ridgeH + 0.14);
  const uGapLocal = pGap[0] * ux + pGap[1] * uz - uMid;
  const uFp1Local = fp1[0] * ux + fp1[1] * uz - uMid;
  const vFrontLocal = fp1[0] * vx + fp1[1] * vz - vMid;
  const uWestEnd = uGapLocal + 0.04;
  const uRidgeS = mainOBB.lenU * 0.5 - 0.08;
  const uEastS = mainOBB.lenU * 0.5 + 0.05;
  const vBackWall = vFrontLocal + gapDepth - 0.03;

  const rVerts = [];
  const rUvs = [];
  const pushRoofTri = (pA, pB, pC, eastSide = false) => {
    for (const [u, v] of [pA, pB, pC]) {
      const p3 = ptOBB(u, v, yAtV(v));
      rVerts.push(p3[0], p3[1], p3[2]);
      const uu = (u + rHalfL) / 3.2;
      const vv = eastSide
        ? ((rHalfW - v) / rHalfW) * (slopeLen / 2.5)
        : ((v + rHalfW) / rHalfW) * (slopeLen / 2.5);
      rUvs.push(uu, vv);
    }
  };
  // West slope: main quad up to upper gap + recessed inner strip behind the pocket
  pushRoofTri([-rHalfL, -rHalfW], [uWestEnd, -rHalfW], [uWestEnd, 0]);
  pushRoofTri([-rHalfL, -rHalfW], [uWestEnd, 0], [-rHalfL, 0]);
  pushRoofTri([uWestEnd, vBackWall], [uFp1Local, vBackWall], [uRidgeS, 0]);
  pushRoofTri([uWestEnd, vBackWall], [uRidgeS, 0], [uWestEnd, 0]);
  // East slope: full length to South party wall
  pushRoofTri([uEastS, rHalfW], [-rHalfL, rHalfW], [-rHalfL, 0], true);
  pushRoofTri([uEastS, rHalfW], [-rHalfL, 0], [uRidgeS, 0], true);

  const roofGeo = new THREE.BufferGeometry();
  roofGeo.setAttribute('position', new THREE.Float32BufferAttribute(rVerts, 3));
  roofGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rUvs, 2));
  roofGeo.computeVertexNormals();
  const mainRoofMat = darkRoofMat.clone();
  mainRoofMat.side = THREE.DoubleSide;
  const roofMesh = new THREE.Mesh(roofGeo, mainRoofMat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Ridge beam stopping cleanly at the South party wall
  const ridgeLen = uRidgeS + rHalfL + 0.06;
  const ridgePos = ptOBB((-rHalfL + uRidgeS) * 0.5, 0, unifiedEaveY + ridgeH + 0.05);
  const ridgeMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.12, ridgeLen, 6).rotateZ(Math.PI / 2),
    materials.darkTimber
  );
  ridgeMesh.position.set(ridgePos[0], ridgePos[1], ridgePos[2]);
  ridgeMesh.rotation.y = Math.atan2(-uz, ux);
  group.add(ridgeMesh);

  // North & South gables (South gable tucked cleanly behind the upper corner gap)
  const gN = -mainOBB.lenU * 0.5 + 0.03;
  const gS = uRidgeS - 0.04;
  const gW = mainOBB.lenV * 0.5;
  const yBackTop = yAtV(vBackWall);
  const gVerts = [
    ...ptOBB(gN, gW, unifiedEaveY),
    ...ptOBB(gN, -gW, unifiedEaveY),
    ...ptOBB(gN, 0, unifiedEaveY + ridgeH),
    ...ptOBB(gS, vBackWall, unifiedEaveY),
    ...ptOBB(gS, 0, unifiedEaveY),
    ...ptOBB(gS, 0, unifiedEaveY + ridgeH),
    ...ptOBB(gS, vBackWall, unifiedEaveY),
    ...ptOBB(gS, 0, unifiedEaveY + ridgeH),
    ...ptOBB(gS, vBackWall, yBackTop),
    ...ptOBB(gS, 0, unifiedEaveY),
    ...ptOBB(gS, gW, unifiedEaveY),
    ...ptOBB(gS, 0, unifiedEaveY + ridgeH),
  ];
  const gUvs = [
    0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5,
    0, 0, Math.abs(vBackWall) / 3.5, 0, Math.abs(vBackWall) / 3.5, ridgeH / 3.5,
    0, 0, Math.abs(vBackWall) / 3.5, ridgeH / 3.5, 0, (yBackTop - unifiedEaveY) / 3.5,
    0, 0, gW / 3.5, 0, 0, ridgeH / 3.5,
  ];
  const gGeo = new THREE.BufferGeometry();
  gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gVerts, 3));
  gGeo.setAttribute('uv', new THREE.Float32BufferAttribute(gUvs, 2));
  gGeo.computeVertexNormals();
  const gMat = stoneMat.clone();
  gMat.side = THREE.DoubleSide;
  const gMesh = new THREE.Mesh(gGeo, gMat);
  gMesh.castShadow = true;
  gMesh.receiveShadow = true;
  group.add(gMesh);

  // Dark rain gutter along front West eave, stopping right at the upper corner gap
  const gutLen = uWestEnd + rHalfL;
  const gutPos = ptOBB((-rHalfL + uWestEnd) * 0.5, -rHalfW + 0.02, unifiedEaveY - 0.14);
  const gutter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, gutLen, 8),
    materials.iron
  );
  gutter.rotation.z = Math.PI / 2;
  gutter.rotation.y = Math.atan2(-uz, ux);
  gutter.position.set(gutPos[0], gutPos[1], gutPos[2]);
  group.add(gutter);

  // Iconic monumental conical Sobrarbe stone espantabrujas chimney on LEFT roof slope (s ~ 0.21)
  const chU = -mainOBB.lenU * 0.29;
  const chV = -mainOBB.lenV * 0.24;
  const chPos = ptOBB(chU, chV, unifiedEaveY + ridgeH * 0.46);
  addC14EspantabrujasChimney(group, chPos[0], chPos[1], chPos[2], materials.c14CutStone, materials.belfryDark);

  // --- PART 4 + PART 5 (LINK WING, WOOD-CLAD BRIDGE & OPEN WALKABLE PASSAGE) ---
  if (part4 && part5) {
    const p4EastCorner = part4.exterior[0]; // (47.65, -18.78)
    const p4WestCorner = part4.exterior[1]; // (42.44, -20.44)
    const p4Len = Math.hypot(p4WestCorner[0] - p4EastCorner[0], p4WestCorner[1] - p4EastCorner[1]);
    const p4South = wallsMap.get(`${part4.id}_e0`);
    if (p4South) {
      const p4Placer = createFacadePlacer(
        p4EastCorner,
        p4WestCorner,
        (p4WestCorner[1] - p4EastCorner[1]) / p4Len,
        -(p4WestCorner[0] - p4EastCorner[0]) / p4Len,
        getElevation
      );
      // Small high square recessed window with projecting stone sill (left of bridge)
      const winH = p4Placer.placeOnFacade(0.34, part4TopY - 1.38, 0.03);
      addBox(winH, 0.72, 0.78, 0.1, materials.c14CutStone, 0, 0, 0.03, true);
      addBox(winH, 0.54, 0.6, 0.07, materials.belfryDark, 0, 0, 0.05);
      addBox(winH, 0.84, 0.09, 0.18, materials.c14CutStone, 0, -0.43, 0.08, true);
      p4South.decGroup.add(winH);

      // Low recessed wooden cellar door/window near right edge (s=0.80)
      const cGround = p4Placer.groundAtS(0.8);
      const cellH = p4Placer.placeOnFacade(0.8, cGround + 0.65, 0.03);
      addBox(cellH, 1.12, 0.16, 0.14, materials.c14TimberLintel, 0, 0.68, 0.04, true);
      addBox(cellH, 0.94, 1.24, 0.07, materials.c14TimberLintel, 0, 0, 0.03);
      addBox(cellH, 0.34, 0.44, 0.05, materials.belfryDark, -0.2, 0.22, 0.06);
      addBox(cellH, 0.34, 0.44, 0.05, materials.belfryDark, 0.2, 0.22, 0.06);
      p4South.decGroup.add(cellH);

      // Rustic stone washbasin/trough (pila de piedra) beside under-balcony porch
      const troughG = p4Placer.groundAtS(0.62);
      const trH = p4Placer.placeOnFacade(0.62, troughG + 0.36, 0.34);
      addBox(trH, 1.28, 0.72, 0.62, materials.c14CutStone, 0, 0, 0, true, true);
      addBox(trH, 1.04, 0.18, 0.4, materials.belfryDark, 0, 0.32, 0);
      p4South.decGroup.add(trH);

      // Vertical dark metal rainwater downspout at part4/part5 seam
      const dsG = p4Placer.groundAtS(0.985);
      const dsH = p4Placer.placeOnFacade(0.985, (part5TopY + dsG) * 0.5, 0.12);
      dsH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, part5TopY - dsG + 0.2, 8), materials.iron));
      p4South.decGroup.add(dsH);
    }

    // 2. Part 5 wooden South face details: central shuttered hatch + metal rain gutter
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

    const p5South = wallsMap.get(`${part5.id}_e0`);
    if (p5South) {
      const p5Placer = createFacadePlacer(
        bpS1,
        bpS2,
        (bpS2[1] - bpS1[1]) / bWidth,
        -(bpS2[0] - bpS1[0]) / bWidth,
        getElevation
      );
      // Framed square wooden shuttered hatch in center of wooden bridge wall
      const htH = p5Placer.placeOnFacade(0.5, 13.55, 0.03);
      addBox(htH, 0.92, 0.96, 0.08, materials.c14TimberLintel, 0, 0, 0.02, true);
      addBox(htH, 0.78, 0.82, 0.07, bridgeWoodMat, 0, 0, 0.055, true);
      addBox(htH, 0.14, 0.04, 0.04, materials.iron, 0.32, 0.24, 0.095);
      addBox(htH, 0.14, 0.04, 0.04, materials.iron, 0.32, -0.24, 0.095);
      p5South.decGroup.add(htH);

      // Dark rain gutter along bridge South eave
      const gH = p5Placer.placeOnFacade(0.5, part5TopY - 0.14, 0.28);
      const gut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, bWidth + 0.65, 8), materials.iron);
      gut.rotation.z = Math.PI / 2;
      gH.add(gut);
      p5South.decGroup.add(gH);
    }

    // 3. Part 5 open bridge ceiling & timber lintels (WALKABLE UNDERNEATH!)
    const bridgeGroup = new THREE.Group();
    bridgeGroup.position.set(bCx, 0, bCz);
    bridgeGroup.rotation.y = bYaw;

    addBox(bridgeGroup, bWidth + 0.2, 0.16, bDepth + 0.15, materials.c14TimberLintel, 0, bridgeClearY + 0.04, 0, true, true);
    for (let j = 0; j < 5; j++) {
      const bz = ((j / 4) - 0.5) * (bDepth - 0.45);
      addBox(bridgeGroup, bWidth + 0.22, 0.2, 0.18, materials.darkTimber, 0, bridgeClearY - 0.08, bz, true);
    }
    addBox(bridgeGroup, bWidth + 0.26, 0.26, 0.24, materials.c14TimberLintel, 0, bridgeClearY + 0.14, bDepth * 0.5 - 0.06, true);
    addBox(bridgeGroup, bWidth + 0.26, 0.26, 0.24, materials.c14TimberLintel, 0, bridgeClearY + 0.14, -bDepth * 0.5 + 0.06, true);
    group.add(bridgeGroup);

    // 4. Two crisp stepped-down corrugated grey-beige clay roofs (part4 at 14.98, part5 at 14.52)
    const rux = (bpS1[0] - bpS2[0]) / bWidth;
    const ruz = (bpS1[1] - bpS2[1]) / bWidth;
    const rvx = -ruz;
    const rvz = rux;
    const makeAlignedOBB = (pts, padU = 0) => {
      let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
      for (const [px, pz] of pts) {
        const u = px * rux + pz * ruz;
        const v = px * rvx + pz * rvz;
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      return {
        cx: ((minU + maxU) * 0.5) * rux + ((minV + maxV) * 0.5) * rvx,
        cz: ((minU + maxU) * 0.5) * ruz + ((minV + maxV) * 0.5) * rvz,
        ux: rux,
        uz: ruz,
        vx: rvx,
        vz: rvz,
        lenU: maxU - minU + padU,
        lenV: maxV - minV,
      };
    };
    addUnifiedGableRoof(group, makeAlignedOBB(part4.exterior, 0.15), part4TopY, 0.46, bridgeClayRoofMat, stoneMat, materials, -1, false);
    addUnifiedGableRoof(group, makeAlignedOBB(part5.exterior, 0.35), part5TopY, 0.46, bridgeClayRoofMat, stoneMat, materials, -1, false);
  }

  // --- COURTYARD BALCONY, PROJECTING GREY CASETA, WALKABLE RAMP & PLANTER WALL ---
  if (part3 && part4) {
    const p4A = part4.exterior[1]; // (42.44, -20.44)
    const p4B = part4.exterior[0]; // (47.65, -18.78)
    const p4L = Math.hypot(p4B[0] - p4A[0], p4B[1] - p4A[1]);
    const ex = (p4B[0] - p4A[0]) / p4L;
    const ez = (p4B[1] - p4A[1]) / p4L;
    const sx = -ez;
    const sz = ex;
    const Ox = 42.15;
    const Oz = -20.53;
    const l2w = (lx, lz) => [Ox + lx * ex + lz * sx, Oz + lx * ez + lz * sz];
    const w2l = (wx, wz) => {
      const dx = wx - Ox;
      const dz = wz - Oz;
      return [dx * ex + dz * ez, dx * sx + dz * sz];
    };

    const cyGroup = new THREE.Group();
    cyGroup.position.set(Ox, 0, Oz);
    cyGroup.rotation.y = Math.atan2(-ez, ex);
    group.add(cyGroup);

    const balconyY = 11.45;
    const rampBottomW = l2w(2.28, 7.8);
    const rampStartY = getElevation(rampBottomW[0], rampBottomW[1]) + 0.04;

    // 1. Projecting grey cement-plastered annex cabin (caseta)
    addBox(cyGroup, 1.71, 1.82, 2.86, stoneMat, 0.6, 9.51, 5.48, true, true); // inset rubble stone base
    addBox(cyGroup, 1.92, 0.14, 3.04, materials.c14ConcreteRamp, 0.68, 10.55, 5.48, true, true); // sill slab
    addBox(cyGroup, 1.87, 2.43, 2.95, greyPlasterMat, 0.685, 11.835, 5.48, true, true); // grey plastered walls

    // Sliding double window with pleated off-white curtains on East wall facing ramp
    addBox(cyGroup, 0.1, 1.48, 1.52, materials.c14TimberLintel, 1.62, 11.88, 5.48, true);
    addBox(cyGroup, 0.08, 1.36, 1.38, materials.c14CurtainWindow, 1.645, 11.88, 5.48);
    addBox(cyGroup, 0.2, 0.1, 1.58, materials.c14TerracottaTile, 1.68, 11.12, 5.48, true);

    // Triangular East gable pediment on caseta
    const cabGable = new THREE.Shape();
    cabGable.moveTo(-6.955, 13.03);
    cabGable.lineTo(-4.005, 13.03);
    cabGable.lineTo(-5.48, 13.86);
    cabGable.closePath();
    const cabGableMesh = new THREE.Mesh(new THREE.ShapeGeometry(cabGable), greyPlasterMat);
    cabGableMesh.rotation.y = Math.PI / 2;
    cabGableMesh.position.x = 1.622;
    cabGableMesh.castShadow = true;
    cabGableMesh.receiveShadow = true;
    cyGroup.add(cabGableMesh);

    // Pitched grey-beige corrugated ceramic tile roof over caseta
    const cabRoofPts = [
      [-0.25, 13.02, 3.72], [1.94, 13.02, 3.72], [1.94, 13.88, 5.48], [-0.25, 13.88, 5.48],
      [1.94, 13.02, 7.23], [-0.25, 13.02, 7.23], [-0.25, 13.88, 5.48], [1.94, 13.88, 5.48],
    ];
    const cabRoofGeo = new THREE.BufferGeometry();
    cabRoofGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          ...cabRoofPts[0], ...cabRoofPts[1], ...cabRoofPts[2],
          ...cabRoofPts[0], ...cabRoofPts[2], ...cabRoofPts[3],
          ...cabRoofPts[4], ...cabRoofPts[5], ...cabRoofPts[6],
          ...cabRoofPts[4], ...cabRoofPts[6], ...cabRoofPts[7],
        ],
        3
      )
    );
    cabRoofGeo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute(
        [
          0, 0, 1.1, 0, 1.1, 0.9, 0, 0, 1.1, 0.9, 0, 0.9,
          0, 0, 1.1, 0, 1.1, 0.9, 0, 0, 1.1, 0.9, 0, 0.9,
        ],
        2
      )
    );
    cabRoofGeo.computeVertexNormals();
    const cabRoofMat = bridgeClayRoofMat.clone();
    cabRoofMat.side = THREE.DoubleSide;
    const cabRoofMesh = new THREE.Mesh(cabRoofGeo, cabRoofMat);
    cabRoofMesh.castShadow = true;
    cabRoofMesh.receiveShadow = true;
    cyGroup.add(cabRoofMesh);
    const cabRidge = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.24, 6), materials.darkTimber);
    cabRidge.rotation.z = Math.PI / 2;
    cabRidge.position.set(0.845, 13.9, 5.48);
    cyGroup.add(cabRidge);

    // Inset collision polygon for caseta (leaves clear walkable width >= 0.70m along ramp center)
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [l2w(-0.25, 4.15), l2w(1.42, 4.15), l2w(1.42, 6.8), l2w(-0.25, 6.8)],
      holes: [],
    });

    // 2. Elevated terracotta-tiled balcony + landing behind caseta
    addBox(cyGroup, 4.78, 0.22, 2.6, materials.c14ConcreteRamp, 2.29, balconyY - 0.11, 1.2, true, true);
    addBox(cyGroup, 4.7, 0.02, 2.52, materials.c14TerracottaTile, 2.28, balconyY + 0.01, 1.2, false, true);
    addBox(cyGroup, 3.05, 0.22, 1.2, materials.c14ConcreteRamp, 1.425, balconyY - 0.11, 3.08, true, true);
    addBox(cyGroup, 2.98, 0.02, 1.16, materials.c14TerracottaTile, 1.42, balconyY + 0.01, 3.08, false, true);
    // Dark underside shadow soffit beam & supporting masonry cheek pier
    addBox(cyGroup, 4.6, 0.12, 2.4, materials.darkTimber, 2.25, balconyY - 0.26, 1.18, true);
    addBox(cyGroup, 0.48, balconyY - 8.5, 0.48, stoneMat, 1.65, (balconyY + 8.5) * 0.5, 2.42, true, true);

    // L-shaped grey plastered concrete landing parapet at top of ramp
    addBox(cyGroup, 1.36, 1.28, 0.18, greyPlasterMat, 2.29, 11.87, 3.24, true, true);
    addBox(cyGroup, 1.4, 0.07, 0.24, materials.c14ConcreteRamp, 2.29, 12.52, 3.24, true);
    addBox(cyGroup, 0.18, 1.28, 1.3, greyPlasterMat, 2.92, 11.87, 3.08, true, true);
    addBox(cyGroup, 0.24, 0.07, 1.34, materials.c14ConcreteRamp, 2.92, 12.52, 3.08, true);

    // Ornate black wrought-iron balcony railing (South span + East return)
    const addOrnateRail = (x, z, len, alongX) => {
      const rh = new THREE.Group();
      rh.position.set(x, balconyY + 0.02, z);
      if (!alongX) rh.rotation.y = Math.PI / 2;
      addBox(rh, len, 0.04, 0.04, materials.iron, 0, 1.0, 0);
      addBox(rh, len, 0.035, 0.035, materials.iron, 0, 0.1, 0);
      addBox(rh, len, 0.025, 0.025, materials.iron, 0, 0.42, 0);
      addBox(rh, len, 0.025, 0.025, materials.iron, 0, 0.68, 0);
      const bars = Math.max(6, Math.round(len / 0.14));
      for (let i = 0; i <= bars; i++) {
        const bx = (i / bars - 0.5) * len;
        addBox(rh, 0.02, 1.0, 0.02, materials.iron, bx, 0.5, 0);
        if (i < bars && i % 2 === 0) {
          const diam = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.02), materials.iron);
          diam.position.set(bx + len / bars / 2, 0.55, 0);
          diam.rotation.z = Math.PI / 4;
          rh.add(diam);
        }
      }
      cyGroup.add(rh);
    };
    addOrnateRail(3.8, 2.46, 1.76, true);
    addOrnateRail(4.66, 1.23, 2.46, false);

    // Balcony entrance door, wall lantern, corner downspout, upper windows on part3 East wall
    addBox(cyGroup, 0.12, 2.15, 1.08, materials.c14TimberLintel, 0.08, balconyY + 1.08, 1.85);
    addBox(cyGroup, 0.08, 2.02, 0.9, materials.darkTimber, 0.12, balconyY + 1.01, 1.85);
    addBox(cyGroup, 0.05, 0.95, 0.34, materials.darkGlass, 0.15, balconyY + 1.32, 1.85);
    const balPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 6.2, 8), materials.iron);
    balPipe.position.set(0.12, balconyY + 2.8, 0.12);
    cyGroup.add(balPipe);
    // Two upper warm-wood windows on part3 East wall
    for (const [wz, wx] of [[2.2, 0.14], [5.4, 0.28]]) {
      addBox(cyGroup, 0.1, 1.36, 1.02, materials.c14CutStone, wx, 14.35, wz);
      addBox(cyGroup, 0.08, 1.14, 0.82, materials.c14HoneyWood, wx + 0.03, 14.35, wz);
      addBox(cyGroup, 0.05, 0.94, 0.62, materials.darkGlass, wx + 0.06, 14.35, wz);
    }
    // Small balcony chairs & table
    const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 10), materials.iron);
    bt.position.set(3.2, balconyY + 0.72, 1.25);
    cyGroup.add(bt);
    const btl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.72, 6), materials.iron);
    btl.position.set(3.2, balconyY + 0.36, 1.25);
    cyGroup.add(btl);
    for (const [cx, cz, ry] of [[2.62, 1.2, 1.5], [3.75, 1.15, -1.5], [3.2, 0.65, 0]]) {
      const ch = new THREE.Group();
      ch.position.set(cx, balconyY + 0.02, cz);
      ch.rotation.y = ry;
      addBox(ch, 0.42, 0.04, 0.4, materials.iron, 0, 0.44, 0);
      addBox(ch, 0.42, 0.44, 0.04, materials.iron, 0, 0.66, -0.18);
      cyGroup.add(ch);
    }

    // 3. Walkable sloped concrete ramp (extruded solid prism buried down to y=8.4)
    const rampShape = new THREE.Shape();
    rampShape.moveTo(-7.8, 8.4);
    rampShape.lineTo(-3.55, 8.4);
    rampShape.lineTo(-3.55, balconyY);
    rampShape.lineTo(-7.8, rampStartY);
    rampShape.closePath();
    const rampGeo = new THREE.ExtrudeGeometry(rampShape, { depth: 1.33, bevelEnabled: false });
    rampGeo.rotateY(Math.PI / 2);
    // Normalize UVs in meters
    const rPos = rampGeo.attributes.position;
    const rUv = rampGeo.attributes.uv;
    for (let i = 0; i < rPos.count; i++) {
      rUv.setXY(i, (rPos.getX(i) + rPos.getZ(i)) * 0.35, rPos.getY(i) * 0.35);
    }
    rUv.needsUpdate = true;
    const rampMesh = new THREE.Mesh(rampGeo, materials.c14ConcreteRamp);
    rampMesh.position.set(1.62, 0, 0);
    rampMesh.castShadow = true;
    rampMesh.receiveShadow = true;
    cyGroup.add(rampMesh);

    // Rustic dark-wood post-and-rail handrail along East edge of ramp
    const railRun = 7.8 - 3.65;
    const railRise = balconyY - rampStartY;
    const railDiag = Math.hypot(railRun, railRise);
    const railAng = Math.atan2(railRise, railRun);
    for (let p = 0; p < 5; p++) {
      const f = p / 4;
      const lz = 7.8 - f * railRun;
      const ry = rampStartY + f * railRise;
      addBox(cyGroup, 0.1, 0.96, 0.1, materials.c14RusticRailWood, 2.9, ry + 0.48, lz, true);
    }
    for (const hOff of [0.46, 0.88]) {
      const rBeam = new THREE.Mesh(
        new THREE.BoxGeometry(0.065, 0.09, railDiag),
        materials.c14RusticRailWood
      );
      rBeam.position.set(2.9, (rampStartY + balconyY) * 0.5 + hOff, (7.8 + 3.65) * 0.5);
      rBeam.rotation.x = railAng;
      rBeam.castShadow = true;
      cyGroup.add(rBeam);
    }

    // 4. Low dry-stone planter retaining wall hugging East side of ramp with foliage & pots
    addBox(cyGroup, 0.78, 1.98, 4.3, stoneMat, 3.34, 9.56, 5.7, true, true);
    addBox(cyGroup, 0.86, 0.1, 4.38, materials.c14CutStone, 3.34, 10.58, 5.7, true, true);
    const plRng = seededRng(14088);
    const ivyCardGeoSmall = createVolumetricCardGeo(false);
    for (let i = 0; i < 14; i++) {
      const lz = 3.85 + plRng() * 3.7;
      const bush = new THREE.Mesh(ivyCardGeoSmall, materials.c14GardenIvyCard);
      const sc = 0.62 + plRng() * 0.36;
      bush.scale.set(sc, sc * 0.9, sc);
      bush.position.set(3.22 + (plRng() - 0.5) * 0.32, 10.76 + plRng() * 0.25, lz);
      bush.rotation.y = plRng() * Math.PI;
      cyGroup.add(bush);
      if (i % 3 === 0) {
        const fl = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.11 + plRng() * 0.05, 0),
          i % 6 === 0 ? materials.c14FlowerMix : materials.c14FlowerViolet
        );
        fl.position.set(3.24 + (plRng() - 0.5) * 0.24, 10.86 + plRng() * 0.18, lz);
        cyGroup.add(fl);
      }
    }
    for (const pz of [4.25, 5.6, 7.1]) {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.11, 0.24, 8), materials.c15PotClay);
      pot.position.set(3.52, 10.75, pz);
      pot.castShadow = true;
      cyGroup.add(pot);
      const topF = new THREE.Mesh(ivyCardGeoSmall, materials.c14GardenIvyCard);
      topF.scale.set(0.42, 0.36, 0.42);
      topF.position.set(3.52, 10.97, pz);
      topF.rotation.y = pz * 1.3;
      cyGroup.add(topF);
    }

    // 5. Register height-aware walkable surfaces (ramp + landing + balcony)
    const rampT = (lz) => Math.max(0, Math.min(1, (7.85 - lz) / (7.85 - 3.55)));
    walkSurfaces.push(
      makeWalkQuad(
        [l2w(1.55, 3.4), l2w(3.05, 3.4), l2w(3.05, 8.05), l2w(1.55, 8.05)],
        (wx, wz) => rampStartY + (balconyY - rampStartY) * rampT(w2l(wx, wz)[1])
      ),
      makeWalkQuad(
        [l2w(-0.15, 2.35), l2w(2.98, 2.35), l2w(2.98, 3.75), l2w(-0.15, 3.75)],
        () => balconyY
      ),
      makeWalkQuad(
        [l2w(-0.15, -0.15), l2w(4.72, -0.15), l2w(4.72, 2.55), l2w(-0.15, 2.55)],
        () => balconyY
      )
    );
  }

  // --- COURTYARD FLAGSTONES, MOWED GARDEN LAWN, IVY-COVERED PERIMETER WALL & GIANT TREE ---
  {
    const gGroup = new THREE.Group();
    gGroup.name = 'c14_garden_and_courtyard';
    group.add(gGroup);

    // 1. Flagstone courtyard & under-bridge passage paving
    gGroup.add(
      buildCoonsTerrainSheet(
        [[42.2, -20.4], [50.25, -17.95]],
        [[42.2, -9.2], [48.75, -11.97]],
        [[42.2, -20.4], [42.2, -9.2]],
        [[50.25, -17.95], [49.69, -15.29], [48.75, -11.97]],
        8,
        10,
        0.045,
        getElevation,
        materials.c14Flagstone,
        3.2
      )
    );
    if (part5) {
      gGroup.add(
        buildCoonsTerrainSheet(
          [[48.95, -24.55], [51.6, -23.7]],
          [[47.65, -18.78], [50.29, -17.94]],
          [[48.95, -24.55], [47.65, -18.78]],
          [[51.6, -23.7], [50.29, -17.94]],
          4,
          7,
          0.045,
          getElevation,
          materials.c14Flagstone,
          3.2
        )
      );
    }

    // 2. Lush mowed green garden lawn conforming to IGN terrain inside perimeter walls
    const westWall = [[42.3, -9.2], [40.6, -2.0], [39.5, 4.8], [39.4, 9.8]];
    const southWall = [[39.4, 9.8], [45.2, 10.2], [48.0, 10.4], [55.5, 10.9], [62.2, 11.2]];
    const eastWall = [[62.2, 11.2], [66.0, 5.2], [68.2, -1.2], [68.6, -6.2]];
    gGroup.add(
      buildCoonsTerrainSheet(
        [[42.3, -9.2], [48.75, -11.97], [67.66, -6.61]],
        [[39.4, 9.8], [45.2, 10.2], [55.5, 10.9], [62.2, 11.2]],
        westWall,
        [[67.66, -6.61], [68.6, -6.2], [68.2, -1.2], [66.0, 5.2], [62.2, 11.2]],
        20,
        18,
        (x, z) => 0.11 + 0.24 * Math.exp(-((x - 60.5) ** 2 + (z - 10.2) ** 2) / 14),
        getElevation,
        materials.c14GardenGrass,
        6.5
      )
    );

    // 3. Continuous ivy/grass-covered perimeter wall (West, South w/ stone shed nook, East)
    const wallSpecs = [
      // West embankment ivy wall (higher ~2.05m)
      { a: [42.3, -9.2], b: [40.6, -2.0], hA: 2.05, hB: 2.05, ivy: true },
      { a: [40.6, -2.0], b: [39.5, 4.8], hA: 2.05, hB: 1.95, ivy: true },
      { a: [39.5, 4.8], b: [39.4, 9.8], hA: 1.95, hB: 1.75, ivy: true },
      // South wall (ivy -> exposed stone shed segment -> ivy)
      { a: [39.4, 9.8], b: [45.2, 10.2], hA: 1.7, hB: 1.65, ivy: true },
      { a: [45.2, 10.2], b: [48.0, 10.4], hA: 1.68, hB: 1.68, ivy: false },
      { a: [48.0, 10.4], b: [55.5, 10.9], hA: 1.65, hB: 1.65, ivy: true },
      { a: [55.5, 10.9], b: [62.2, 11.2], hA: 1.65, hB: 1.65, ivy: true },
      // East wall
      { a: [62.2, 11.2], b: [66.0, 5.2], hA: 1.65, hB: 1.65, ivy: true },
      { a: [66.0, 5.2], b: [68.2, -1.2], hA: 1.65, hB: 1.65, ivy: true },
      { a: [68.2, -1.2], b: [68.6, -6.2], hA: 1.65, hB: 1.6, ivy: true },
    ];
    for (const ws of wallSpecs) {
      addTerrainWallSegment(
        gGroup,
        ws.a,
        ws.b,
        ws.hA,
        ws.hB,
        0.58,
        1.1,
        ws.ivy ? materials.c14IvyWallMat : stoneMat,
        getElevation,
        collisionPolys,
        b.id,
        2.8
      );
    }

    // Tiny rustic stone shed nook with corrugated lean-to roof tucked behind South stone segment
    const shedG = getElevation(46.6, 11.0);
    const shedGrp = new THREE.Group();
    shedGrp.position.set(46.6, shedG, 11.35);
    shedGrp.rotation.y = -0.07;
    addBox(shedGrp, 2.7, 2.15, 1.8, stoneMat, 0, 1.0, 0, true, true);
    const sRoof = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.12, 2.25), bridgeClayRoofMat);
    sRoof.position.set(0, 2.22, -0.06);
    sRoof.rotation.x = 0.28;
    sRoof.castShadow = true;
    shedGrp.add(sRoof);
    gGroup.add(shedGrp);

    // Volumetric overhanging ivy foliage instanced along all ivy-covered walls (~220 clusters)
    const wallRng = seededRng(14772);
    const ivyPlacements = [];
    for (const ws of wallSpecs) {
      if (!ws.ivy) continue;
      const dx = ws.b[0] - ws.a[0];
      const dz = ws.b[1] - ws.a[1];
      const len = Math.hypot(dx, dz);
      const nx = -dz / len;
      const nz = dx / len;
      const count = Math.max(10, Math.round(len * 4.4));
      for (let i = 0; i < count; i++) {
        const t = (i + wallRng() * 0.85) / count;
        const wx = ws.a[0] + dx * t;
        const wz = ws.a[1] + dz * t;
        const gy = getElevation(wx, wz);
        const topH = ws.hA + (ws.hB - ws.hA) * t;
        // Alternate top crown, garden-facing face, and outer overhang
        const rowPick = i % 3;
        const sideOff = rowPick === 0 ? (wallRng() - 0.5) * 0.34 : rowPick === 1 ? -0.34 - wallRng() * 0.16 : 0.32 + wallRng() * 0.16;
        const hFrac = rowPick === 0 ? 0.86 + wallRng() * 0.2 : 0.32 + wallRng() * 0.56;
        ivyPlacements.push({
          x: wx + nx * sideOff,
          y: gy + topH * hFrac,
          z: wz + nz * sideOff,
          sx: 1.2 + wallRng() * 0.72,
          sy: 0.76 + wallRng() * 0.42,
          ry: wallRng() * Math.PI * 2,
          rx: (wallRng() - 0.5) * 0.22,
          shade: 0.9 + wallRng() * 0.38,
        });
      }
    }
    const ivyCardGeo = createVolumetricCardGeo(true);
    const ivyInst = new THREE.InstancedMesh(ivyCardGeo, materials.c14GardenIvyCard, ivyPlacements.length);
    ivyInst.castShadow = true;
    ivyInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    ivyPlacements.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, 0);
      dummy.scale.set(p.sx, p.sy, p.sx);
      dummy.updateMatrix();
      ivyInst.setMatrixAt(idx, dummy.matrix);
      tint.setRGB(p.shade * 0.98, p.shade * 1.08, p.shade * 0.88);
      ivyInst.setColorAt(idx, tint);
    });
    ivyInst.instanceMatrix.needsUpdate = true;
    if (ivyInst.instanceColor) ivyInst.instanceColor.needsUpdate = true;
    gGroup.add(ivyInst);

    // Two blooming purple lilac bushes flanking stone shed & SE corner
    const lilacCardGeo = createVolumetricCardGeo(true);
    for (const [lx, lz, sc] of [[47.3, 9.6, 1.45], [61.5, 10.4, 1.7]]) {
      const ly = getElevation(lx, lz);
      const bCount = 7;
      for (let i = 0; i < bCount; i++) {
        const ang = (i / bCount) * Math.PI * 2;
        const r = 0.25 + wallRng() * 0.45;
        const cluster = new THREE.Mesh(
          i % 2 === 0 ? lilacCardGeo : ivyCardGeo,
          i % 2 === 0 ? materials.c14LilacBloomCard : materials.c14GardenIvyCard
        );
        const s = sc * (0.7 + wallRng() * 0.45);
        cluster.scale.set(s, s * 1.05, s);
        cluster.position.set(lx + Math.cos(ang) * r, ly + 0.95 + wallRng() * 1.15, lz + Math.sin(ang) * r);
        cluster.rotation.y = wallRng() * Math.PI;
        cluster.castShadow = true;
        gGroup.add(cluster);
      }
    }

    // 4. Giant spreading deciduous hero tree behind East ivy wall + companion broadleaf
    const tRng = seededRng(14991);
    const tx = 71.4;
    const tz = 1.6;
    const ty = getElevation(tx, tz);
    const heroTree = new THREE.Group();
    heroTree.position.set(tx, ty, tz);
    gGroup.add(heroTree);

    // Gnarled flared main trunk + 3 root buttresses
    addBranchSegment(heroTree, [0, -0.8, 0], [0.15, 4.4, -0.1], 0.82, 0.5, materials.c14TreeBark);
    for (let r = 0; r < 3; r++) {
      const ra = (r / 3) * Math.PI * 2 + 0.4;
      addBranchSegment(
        heroTree,
        [Math.cos(ra) * 1.1, -0.35, Math.sin(ra) * 1.1],
        [Math.cos(ra) * 0.25, 1.5, Math.sin(ra) * 0.25],
        0.38,
        0.24,
        materials.c14TreeBark
      );
    }

    // 6 thick spreading primary limbs (incl. sweeping WSW bough reaching over the East ivy wall)
    const primaryLimbs = [
      { end: [-5.8, 7.6, 1.2], r0: 0.36, r1: 0.14 },
      { end: [-3.9, 9.8, -3.8], r0: 0.34, r1: 0.14 },
      { end: [-2.4, 11.4, 2.8], r0: 0.32, r1: 0.12 },
      { end: [1.8, 12.2, -1.6], r0: 0.35, r1: 0.14 },
      { end: [4.6, 9.4, 2.5], r0: 0.32, r1: 0.13 },
      { end: [4.0, 8.8, -3.9], r0: 0.3, r1: 0.12 },
    ];
    const canopyCenters = [];
    for (const limb of primaryLimbs) {
      const mid = [limb.end[0] * 0.48, 4.1 + (limb.end[1] - 4.1) * 0.52, limb.end[2] * 0.48];
      addBranchSegment(heroTree, [0.15, 4.1, -0.1], mid, limb.r0, (limb.r0 + limb.r1) * 0.52, materials.c14TreeBark);
      addBranchSegment(heroTree, mid, limb.end, (limb.r0 + limb.r1) * 0.52, limb.r1, materials.c14TreeBark);
      canopyCenters.push({ x: tx + limb.end[0], y: ty + limb.end[1], z: tz + limb.end[2], rad: 3.1 });
      // Secondary twigs fanning outward from limb mid/end
      for (let s = 0; s < 2; s++) {
        const subEnd = [
          limb.end[0] + (tRng() - 0.5) * 3.8,
          limb.end[1] + 0.8 + tRng() * 2.2,
          limb.end[2] + (tRng() - 0.5) * 3.8,
        ];
        addBranchSegment(heroTree, mid, subEnd, limb.r1 * 1.1, 0.08, materials.c14TreeBark);
        canopyCenters.push({ x: tx + subEnd[0], y: ty + subEnd[1], z: tz + subEnd[2], rad: 2.8 });
      }
    }
    // Crown apex filler lobes
    canopyCenters.push({ x: tx - 0.5, y: ty + 12.6, z: tz + 0.2, rad: 3.6 });
    canopyCenters.push({ x: tx - 2.8, y: ty + 10.6, z: tz + 0.4, rad: 3.4 });
    canopyCenters.push({ x: tx + 1.8, y: ty + 10.8, z: tz + 0.8, rad: 3.3 });
    canopyCenters.push({ x: tx - 0.2, y: ty + 8.6, z: tz - 2.4, rad: 3.2 });

    // Compact trunk collision square
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [[tx - 0.65, tz - 0.65], [tx + 0.65, tz - 0.65], [tx + 0.65, tz + 0.65], [tx - 0.65, tz + 0.65]],
      holes: [],
    });

    // Companion medium broadleaf tree (71.8, 10.6) & thicket behind (71.5, -5.0)
    const compX = 71.8;
    const compZ = 10.6;
    const compY = getElevation(compX, compZ);
    const compTree = new THREE.Group();
    compTree.position.set(compX, compY, compZ);
    addBranchSegment(compTree, [0, -0.5, 0], [0, 3.2, 0], 0.34, 0.2, materials.c14TreeBark);
    for (const [bx, by, bz] of [[-2.0, 5.4, 1.2], [1.8, 5.6, -1.0], [-0.4, 6.2, -1.6], [1.2, 5.2, 1.8]]) {
      addBranchSegment(compTree, [0, 2.8, 0], [bx, by, bz], 0.16, 0.06, materials.c14TreeBark);
      canopyCenters.push({ x: compX + bx, y: compY + by, z: compZ + bz, rad: 2.2 });
    }
    gGroup.add(compTree);
    canopyCenters.push({ x: 71.5, y: getElevation(71.5, -5.0) + 2.8, z: -5.0, rad: 2.6 });

    // Populate ~190 rich crossed-plane broadleaf foliage clusters in a single InstancedMesh
    const treeCards = [];
    for (const c of canopyCenters) {
      const n = c.rad >= 3.0 ? 8 : 5;
      for (let i = 0; i < n; i++) {
        const ang = tRng() * Math.PI * 2;
        const rr = Math.pow(tRng(), 0.6) * c.rad;
        const dy = (tRng() - 0.42) * c.rad * 0.9;
        const sz = 2.0 + tRng() * 1.45;
        const shadeBase = dy > 0.2 ? 1.08 + tRng() * 0.22 : 0.84 + tRng() * 0.24;
        treeCards.push({
          x: c.x + Math.cos(ang) * rr,
          y: c.y + dy,
          z: c.z + Math.sin(ang) * rr,
          s: sz,
          rx: (tRng() - 0.5) * 0.5,
          ry: tRng() * Math.PI * 2,
          rz: (tRng() - 0.5) * 0.35,
          shade: shadeBase,
        });
      }
    }
    const treeCardGeo = createVolumetricCardGeo(true);
    const treeInst = new THREE.InstancedMesh(treeCardGeo, materials.c14TreeLeafCard, treeCards.length);
    treeInst.castShadow = true;
    treeInst.receiveShadow = true;
    treeCards.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.set(p.s, p.s * 0.92, p.s);
      dummy.updateMatrix();
      treeInst.setMatrixAt(idx, dummy.matrix);
      tint.setRGB(p.shade * 0.98, p.shade * 1.08, p.shade * 0.85);
      treeInst.setColorAt(idx, tint);
    });
    treeInst.instanceMatrix.needsUpdate = true;
    if (treeInst.instanceColor) treeInst.instanceColor.needsUpdate = true;
    gGroup.add(treeInst);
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
      const wh = sPlacer.placeOnFacade(wMid, patioY + 0.14, 3.45);
      addBox(wh, ww, 1.25, 0.36, stoneMat, 0, 0, 0, true, true);
      addBox(wh, ww + 0.08, 0.1, 0.44, materials.c14CutStone, 0, 0.66, 0, true, true);
      flowerPot(wh, -ww * 0.25, 0.71, 0, 1.05, materials.c14FlowerMix);
      flowerPot(wh, ww * 0.22, 0.71, 0, 0.95, materials.c14FlowerViolet);
      p6Dec.add(wh);
    }
    // Variegated pale yellow-green leafy shrub climbing base of SW corner pillar (s=0.025)
    const p6IvyGeo = createVolumetricCardGeo(true);
    const p6ShrubRng = seededRng(14025);
    for (let i = 0; i < 8; i++) {
      const sh = sPlacer.placeOnFacade(0.025 + (p6ShrubRng() - 0.5) * 0.04, patioY + 0.35 + (i / 7) * 1.45, 2.08 + p6ShrubRng() * 0.24);
      const card = new THREE.Mesh(p6IvyGeo, materials.c14GardenIvyCard);
      const sc = 0.52 + p6ShrubRng() * 0.3;
      card.scale.set(sc, sc * 0.92, sc);
      card.rotation.set((p6ShrubRng() - 0.5) * 0.35, p6ShrubRng() * Math.PI * 2, (p6ShrubRng() - 0.5) * 0.25);
      sh.add(card);
      p6Dec.add(sh);
    }
    // Purple iris tufts along garden-facing base of part6 low stone retaining wall
    const irisGeo = createVolumetricCardGeo(false);
    for (const is of [0.06, 0.11, 0.29, 0.36, 0.49, 0.55, 0.74, 0.85]) {
      const gAt = sPlacer.groundAtS(is);
      const ih = sPlacer.placeOnFacade(is, gAt + 0.45, 3.92);
      const tuft = new THREE.Mesh(irisGeo, materials.c14LilacBloomCard);
      tuft.scale.set(0.62, 0.72, 0.62);
      tuft.rotation.y = p6ShrubRng() * Math.PI;
      ih.add(tuft);
      p6Dec.add(ih);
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

    // 10. Walkable surfaces for lower stone patio, both South staircases (s=0.19 & s=0.64), and upper terrace
    const p6Pt = (u, d) => [sp2[0] + u * pux + d * snx, sp2[1] + u * puz + d * snz];
    const patioTopY = patioY + 0.03;       // 9.55 (top of 0.12 m lower stone patio slab)
    const deckTopY = porchDeckY + 0.08;    // 12.10 (top of 0.16 m upper terrace & landing slabs)
    const dStairTop = 1.80;                // matches step k=0..10 tread tops within < 0.5 cm
    const dStairBot = 3.43;                // front edge of bottom step meeting garden lawn
    const stairBotY = 9.60;                // seamlessly below/flush with lawn terrainY (9.64–9.78)

    // Lower stone patio deck under terrace (keeps feet on slab at East end where terrain dips to 9.34)
    walkSurfaces.push(
      makeWalkQuad(
        [p6Pt(-0.05, -0.05), p6Pt(sLen + 0.05, -0.05), p6Pt(sLen + 0.05, 3.55), p6Pt(-0.05, 3.55)],
        () => patioTopY
      ),
      // Full elevated upper terrace connecting both staircases and all upper balcony doors
      makeWalkQuad(
        [
          p6Pt(0.015 * sLen, -0.05),
          p6Pt(0.975 * sLen, -0.05),
          p6Pt(0.975 * sLen, 1.92),
          p6Pt(0.015 * sLen, 1.92),
        ],
        () => deckTopY
      )
    );

    // Both exterior stone staircases (s=0.19 left, s=0.64 right/center)
    for (const stS of [0.19, 0.64]) {
      const stU = stS * sLen;
      walkSurfaces.push(
        makeWalkQuad(
          [p6Pt(stU - 0.66, 1.72), p6Pt(stU + 0.66, 1.72), p6Pt(stU + 0.66, 3.68), p6Pt(stU - 0.66, 3.68)],
          (wx, wz) => {
            const dOut = (wx - sp2[0]) * snx + (wz - sp2[1]) * snz;
            const t = Math.max(0, Math.min(1, (dStairBot - dOut) / (dStairBot - dStairTop)));
            return stairBotY + t * (deckTopY - stairBotY);
          }
        )
      );
    }
  }

  // --- NORTH FACADE (ZERO ELECTRICAL CABLES / BOXES) ---
  // Small helper for clean recessed stone/wood windows along the North walls
  const addNorthWindow = (decGroup, placer, s, y, w, h, frameMat = materials.c14TimberLintel, sillMat = materials.c14CutStone, withCasement = false) => {
    const hld = placer.placeOnFacade(s, y, 0.025);
    addBox(hld, w + 0.22, 0.14, 0.12, frameMat, 0, h * 0.5 + 0.05, 0.04, true);
    addBox(hld, w + 0.24, 0.11, 0.18, sillMat, 0, -h * 0.5 - 0.045, 0.07, true);
    addBox(hld, w, h, 0.06, frameMat, 0, 0, 0.025);
    addBox(hld, w - 0.14, h - 0.14, 0.04, materials.darkGlass, 0, 0, 0.046);
    if (withCasement) {
      addBox(hld, 0.055, h - 0.1, 0.055, frameMat, 0, 0, 0.056);
    }
    decGroup.add(hld);
  };

  // 1. Main North gable: low stone base curb/plinth (part1_e3 + part2_e2) + 3 authentic windows
  const p1North = wallsMap.get(`${part1.id}_e3`);
  const p2North = wallsMap.get(`${part2.id}_e2`);
  const p3North = wallsMap.get(`${part3.id}_e3`);
  if (p1North && p2North) {
    const curbA = part1.exterior[3]; // [36.25, -27.73] NW street corner
    const curbB = part2.exterior[3]; // [41.66, -25.95] East end of part2
    const cDx = curbB[0] - curbA[0];
    const cDz = curbB[1] - curbA[1];
    const cLen = Math.hypot(cDx, cDz);
    const cNx = cDz / cLen;
    const cNz = -cDx / cLen;
    const cYaw = Math.atan2(cNx, cNz);
    const cGA = getElevation(curbA[0], curbA[1]);
    const cGB = getElevation(curbB[0], curbB[1]);
    const cMidY = (cGA + cGB) * 0.5;
    const cHalf = cLen * 0.5;
    const dyH = (cGA - cGB) * 0.5;

    const curbGrp = new THREE.Group();
    curbGrp.position.set((curbA[0] + curbB[0]) * 0.5, cMidY, (curbA[1] + curbB[1]) * 0.5);
    curbGrp.rotation.y = cYaw;
    const curbShape = new THREE.Shape();
    curbShape.moveTo(-cHalf, -dyH - 0.35);
    curbShape.lineTo(cHalf, dyH - 0.35);
    curbShape.lineTo(cHalf, dyH + 0.34);
    curbShape.lineTo(-cHalf, -dyH + 0.34);
    curbShape.closePath();
    const curbGeo = new THREE.ExtrudeGeometry(curbShape, { depth: 0.42, bevelEnabled: false });
    const cUv = curbGeo.attributes.uv;
    for (let i = 0; i < cUv.count; i++) cUv.setXY(i, cUv.getX(i) / 3.6, cUv.getY(i) / 3.6);
    cUv.needsUpdate = true;
    const curbMesh = new THREE.Mesh(curbGeo, stoneMat);
    curbMesh.position.z = -0.02;
    curbMesh.castShadow = true;
    curbMesh.receiveShadow = true;
    curbGrp.add(curbMesh);

    const capShape = new THREE.Shape();
    capShape.moveTo(-cHalf - 0.02, -dyH + 0.33);
    capShape.lineTo(cHalf + 0.02, dyH + 0.33);
    capShape.lineTo(cHalf + 0.02, dyH + 0.42);
    capShape.lineTo(-cHalf - 0.02, -dyH + 0.42);
    capShape.closePath();
    const capGeo = new THREE.ExtrudeGeometry(capShape, { depth: 0.46, bevelEnabled: false });
    const capMesh = new THREE.Mesh(capGeo, materials.c14CutStone);
    capMesh.position.z = -0.02;
    capMesh.castShadow = true;
    capMesh.receiveShadow = true;
    curbGrp.add(capMesh);
    p2North.decGroup.add(curbGrp);

    // High small square attic window in upper-right of North gable (part2_e2)
    const p2Placer = createFacadePlacer(part2.exterior[2], part2.exterior[3], p2North.nx, p2North.nz, getElevation);
    addNorthWindow(p2North.decGroup, p2Placer, 0.65, unifiedEaveY + 0.35, 0.68, 0.72, materials.c14TimberLintel, materials.c14CutStone, false);
  }
  if (p3North) {
    const p3Placer = createFacadePlacer(part3.exterior[3], part3.exterior[4], p3North.nx, p3North.nz, getElevation);
    // 1st-floor tall narrow window + ground-floor small recessed square window
    addNorthWindow(p3North.decGroup, p3Placer, 0.52, 14.30, 0.74, 1.30, materials.c14TimberLintel, materials.c14CutStone, true);
    addNorthWindow(p3North.decGroup, p3Placer, 0.30, 11.45, 0.78, 0.86, materials.c14TimberLintel, materials.c14CutStone, false);
  }

  // 2. Link wing North wall (part4_e2): vertical grey downspout + narrow recessed window
  if (part4) {
    const p4North = wallsMap.get(`${part4.id}_e2`);
    if (p4North) {
      const p4Placer = createFacadePlacer(part4.exterior[2], part4.exterior[3], p4North.nx, p4North.nz, getElevation);
      addNorthWindow(p4North.decGroup, p4Placer, 0.34, 11.95, 0.42, 0.78, materials.c14TimberLintel, materials.c14CutStone, false);
      // Rainwater downspout at inside corner [43.71, -25.28] (s = 0.98)
      const dsG = p4Placer.groundAtS(0.98);
      const dsH = p4Placer.placeOnFacade(0.98, (part4TopY + dsG) * 0.5, 0.10);
      dsH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, part4TopY - dsG + 0.3, 8), materials.c14SteelFlue));
      p4North.decGroup.add(dsH);
    }
  }

  // 3. Wooden bridge North face (part5_e2): warm double casement window + North eave rain gutter
  if (part5) {
    const p5North = wallsMap.get(`${part5.id}_e2`);
    if (p5North) {
      const np1 = part5.exterior[2]; // [48.76, -23.67]
      const np2 = part5.exterior[3]; // [51.40, -22.82]
      const nLen = Math.hypot(np2[0] - np1[0], np2[1] - np1[1]);
      const p5Placer = createFacadePlacer(np1, np2, p5North.nx, p5North.nz, getElevation);
      const winH = p5Placer.placeOnFacade(0.50, 13.52, 0.03);
      addBox(winH, 1.38, 1.24, 0.08, materials.c14TimberLintel, 0, 0, 0.02, true);
      addBox(winH, 1.26, 1.12, 0.05, materials.c14HoneyWood, 0, 0, 0.045);
      addBox(winH, 0.52, 0.94, 0.04, materials.darkGlass, -0.30, 0, 0.064);
      addBox(winH, 0.52, 0.94, 0.04, materials.darkGlass, 0.30, 0, 0.064);
      addBox(winH, 0.06, 1.02, 0.06, materials.c14TimberLintel, 0, 0, 0.068);
      addBox(winH, 1.44, 0.08, 0.14, materials.c14CutStone, 0, -0.64, 0.06, true);
      p5North.decGroup.add(winH);

      const gH = p5Placer.placeOnFacade(0.5, part5TopY - 0.14, 0.28);
      const gut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, nLen + 0.65, 8), materials.iron);
      gut.rotation.z = Math.PI / 2;
      gH.add(gut);
      p5North.decGroup.add(gH);
    }
  }

  // 4. Upper North wall of part6 above garage (part6_e5) & East continuation (part6_e0)
  if (part6) {
    const p6North5 = wallsMap.get(`${part6.id}_e5`);
    if (p6North5) {
      const p6Placer = createFacadePlacer(part6.exterior[5], part6.exterior[0], p6North5.nx, p6North5.nz, getElevation);
      const winSpecs = [
        [0.80, 0.86, 1.24],
        [0.57, 0.74, 1.20],
        [0.38, 0.66, 1.08],
        [0.16, 0.82, 1.22],
      ];
      for (const [s, w, h] of winSpecs) {
        addNorthWindow(p6North5.decGroup, p6Placer, s, 13.78, w, h, materials.c14WarmSlats, materials.c14CutStone, true);
      }
      // Subtle climbing foliage accent along wall beside middle window
      const ivyGeoN = createVolumetricCardGeo(true);
      const ivyRngN = seededRng(14605);
      for (let i = 0; i < 6; i++) {
        const ih = p6Placer.placeOnFacade(0.50 + (ivyRngN() - 0.5) * 0.12, 12.85 + ivyRngN() * 1.15, 0.08 + ivyRngN() * 0.12);
        const card = new THREE.Mesh(ivyGeoN, materials.c14GardenIvyCard);
        const sc = 0.55 + ivyRngN() * 0.25;
        card.scale.set(sc, sc * 0.9, sc);
        card.rotation.set((ivyRngN() - 0.5) * 0.3, ivyRngN() * 0.6, (ivyRngN() - 0.5) * 0.2);
        ih.add(card);
        p6North5.decGroup.add(ih);
      }
    }
    const p6North0 = wallsMap.get(`${part6.id}_e0`);
    if (p6North0) {
      const p6e0Placer = createFacadePlacer(part6.exterior[0], part6.exterior[1], p6North0.nx, p6North0.nz, getElevation);
      for (const s of [0.25, 0.55, 0.82]) {
        addNorthWindow(p6North0.decGroup, p6e0Placer, s, 13.78, 0.82, 1.20, materials.c14WarmSlats, materials.c14CutStone, true);
      }
      for (const s of [0.35, 0.72]) {
        const gy = p6e0Placer.groundAtS(s);
        addNorthWindow(p6North0.decGroup, p6e0Placer, s, gy + 1.85, 0.80, 0.92, materials.c14CutStone, materials.c14CutStone, false);
      }
    }
  }

  // --- PART 7: OPEN SLOPED-ROOF STONE GARAGE + PARKED WHITE SUV ---
  if (part7) {
    const gV0 = part7.exterior[0]; // [59.56, -20.23] SE against part6
    const gV1 = part7.exterior[1]; // [51.40, -22.82] SW against part6 / bridge mouth
    const gV2 = part7.exterior[2]; // [52.68, -27.57] NW open entrance corner
    const gV3 = part7.exterior[3]; // [60.27, -25.87] North wall kink
    const gV4 = part7.exterior[4]; // [62.13, -25.53] NE outer corner
    const gBaseY = Math.min(...part7.exterior.map(([x, z]) => getElevation(x, z))) - 3.0;
    const gFloorY = 8.92;

    // 1. Trapezoidal East rear end wall (e4: V4 -> V0, sloping from garageFrontNY up to garageBackY)
    const e4Len = Math.hypot(gV0[0] - gV4[0], gV0[1] - gV4[1]);
    const e4Geo = new THREE.BufferGeometry();
    e4Geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          gV4[0], gBaseY, gV4[1],
          gV4[0], garageFrontNY, gV4[1],
          gV0[0], garageBackY, gV0[1],
          gV4[0], gBaseY, gV4[1],
          gV0[0], garageBackY, gV0[1],
          gV0[0], gBaseY, gV0[1],
        ],
        3
      )
    );
    e4Geo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute(
        [
          0, 0,
          0, (garageFrontNY - gBaseY) / 3.6,
          e4Len / 3.6, (garageBackY - gBaseY) / 3.6,
          0, 0,
          e4Len / 3.6, (garageBackY - gBaseY) / 3.6,
          e4Len / 3.6, 0,
        ],
        2
      )
    );
    e4Geo.computeVertexNormals();
    const e4Mesh = new THREE.Mesh(e4Geo, stoneMatDouble);
    e4Mesh.castShadow = true;
    e4Mesh.receiveShadow = true;
    group.add(e4Mesh);

    // 2. Solid concrete garage floor slab covering part7 interior (buried down to y = 8.0)
    const flShape = new THREE.Shape();
    part7.exterior.forEach(([x, z], idx) => {
      if (idx === 0) flShape.moveTo(x, -z);
      else flShape.lineTo(x, -z);
    });
    flShape.closePath();
    const flGeo = new THREE.ExtrudeGeometry(flShape, { depth: 0.92, bevelEnabled: false });
    flGeo.rotateX(-Math.PI / 2);
    const flMesh = new THREE.Mesh(flGeo, materials.c14ConcreteRamp);
    flMesh.position.y = gFloorY - 0.92;
    flMesh.receiveShadow = true;
    group.add(flMesh);

    // 3. Sloped shed roof overhanging North (0.28 m) and West opening (0.26 m) + timber soffit, fascia & beams
    const nDirX = 0.22;
    const nDirZ = -0.98;
    const wDirX = -0.965;
    const wDirZ = -0.26;
    const nOver = 0.28;
    const wOver = 0.26;
    const nDrop = nOver * ((garageBackY - garageFrontNY) / 4.91);
    const rV0 = [gV0[0], garageBackY, gV0[1]];
    const rV1 = [gV1[0] + wDirX * wOver, garageBackY, gV1[1] + wDirZ * wOver];
    const rV2 = [gV2[0] + wDirX * wOver + nDirX * nOver, garageFrontNY - nDrop, gV2[1] + wDirZ * wOver + nDirZ * nOver];
    const rV3 = [gV3[0] + nDirX * nOver, garageFrontNY - nDrop, gV3[1] + nDirZ * nOver];
    const rV4 = [gV4[0] + nDirX * nOver, garageFrontNY - nDrop, gV4[1] + nDirZ * nOver];

    const addRoofTri = (a, bPt, c) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...bPt, ...c], 3));
      geo.setAttribute(
        'uv',
        new THREE.Float32BufferAttribute([a[0] / 3.2, a[2] / 3.2, bPt[0] / 3.2, bPt[2] / 3.2, c[0] / 3.2, c[2] / 3.2], 2)
      );
      geo.computeVertexNormals();
      const mat = darkRoofMat.clone();
      mat.side = THREE.DoubleSide;
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      group.add(m);
    };
    addRoofTri(rV0, rV2, rV1);
    addRoofTri(rV0, rV3, rV2);
    addRoofTri(rV0, rV4, rV3);

    // Crisp 3D dark fascia/rake trim along steep West edge, low North eave, and high back flashing
    const addEdgeTrim = (pA, pB, thick, h, mat, yOff = -0.05) => {
      const dx = pB[0] - pA[0];
      const dy = pB[1] - pA[1];
      const dz = pB[2] - pA[2];
      const len3D = Math.hypot(dx, dy, dz);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(thick, h, len3D + 0.04), mat);
      trim.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5 + yOff, (pA[2] + pB[2]) * 0.5);
      trim.lookAt(pB[0], pB[1] + yOff, pB[2]);
      trim.castShadow = true;
      trim.receiveShadow = true;
      group.add(trim);
    };
    addEdgeTrim(rV1, rV2, 0.10, 0.15, materials.darkTimber, -0.06); // sloped West rake fascia
    addEdgeTrim(rV2, rV3, 0.09, 0.14, materials.darkTimber, -0.055); // North eave trim (west span)
    addEdgeTrim(rV3, rV4, 0.09, 0.14, materials.darkTimber, -0.055); // North eave trim (east span)
    addEdgeTrim(rV1, rV0, 0.12, 0.09, materials.darkTimber, 0.04); // high back flashing against part6

    // Dark timber ceiling underside soffit just below shed roof
    const addSoffitTri = (a, bPt, c) => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [a[0], a[1] - 0.14, a[2], c[0], c[1] - 0.14, c[2], bPt[0], bPt[1] - 0.14, bPt[2]],
          3
        )
      );
      geo.computeVertexNormals();
      const soffitMat = materials.darkTimber.clone();
      soffitMat.side = THREE.DoubleSide;
      const m = new THREE.Mesh(geo, soffitMat);
      m.receiveShadow = true;
      group.add(m);
    };
    addSoffitTri(rV0, rV2, rV1);
    addSoffitTri(rV0, rV3, rV2);
    addSoffitTri(rV0, rV4, rV3);

    // 4 transverse interior timber ceiling beams spanning true 3D sloped length from back wall to North wall
    for (const t of [0.2, 0.42, 0.64, 0.86]) {
      const bx0 = gV1[0] + (gV0[0] - gV1[0]) * t;
      const bz0 = gV1[1] + (gV0[1] - gV1[1]) * t;
      const bx1 = gV2[0] + (gV3[0] - gV2[0]) * t;
      const bz1 = gV2[1] + (gV3[1] - gV2[1]) * t;
      const bLen = Math.hypot(bx1 - bx0, bz1 - bz0);
      const slopeLen = Math.hypot(bLen, garageBackY - garageFrontNY);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.20, slopeLen), materials.c14TimberLintel);
      beam.position.set((bx0 + bx1) * 0.5, (garageBackY + garageFrontNY) * 0.5 - 0.20, (bz0 + bz1) * 0.5);
      beam.lookAt(bx1, garageFrontNY - 0.20, bz1);
      group.add(beam);
    }

    // 4. Open West-Northwest garage portal (e1: V1 -> V2): stone piers + sleeker sloped concrete lintel + subtle rail
    const e1Dx = gV2[0] - gV1[0];
    const e1Dz = gV2[1] - gV1[1];
    const e1Len = Math.hypot(e1Dx, e1Dz);
    const e1Yaw = Math.atan2(-(gV1[1] - gV2[1]), gV1[0] - gV2[0]); // local +X -> V1, -X -> V2

    // Left outer stone corner pier at V2 (width 0.44, depth 0.48)
    const pierLeft = new THREE.Group();
    pierLeft.position.set(gV2[0] - (e1Dx / e1Len) * 0.22, gFloorY, gV2[1] - (e1Dz / e1Len) * 0.22);
    pierLeft.rotation.y = e1Yaw;
    const pLH = garageFrontNY - gFloorY + 0.02;
    addBox(pierLeft, 0.44, pLH, 0.48, stoneMat, 0, pLH * 0.5, 0, true, true);
    group.add(pierLeft);

    // Right inner stone jamb pier at V1 (width 0.34, depth 0.48)
    const pierRight = new THREE.Group();
    pierRight.position.set(gV1[0] + (e1Dx / e1Len) * 0.17, gFloorY, gV1[1] + (e1Dz / e1Len) * 0.17);
    pierRight.rotation.y = e1Yaw;
    const pRH = garageBackY - gFloorY + 0.02;
    addBox(pierRight, 0.34, pRH, 0.48, stoneMat, 0, pRH * 0.5, 0, true, true);
    group.add(pierRight);

    // Sleeker sloped pale grey-beige concrete/stone lintel fascia beam spanning V1 -> V2
    const beamGrp = new THREE.Group();
    beamGrp.position.set((gV1[0] + gV2[0]) * 0.5, 0, (gV1[1] + gV2[1]) * 0.5);
    beamGrp.rotation.y = e1Yaw;
    const bShape = new THREE.Shape();
    bShape.moveTo(-e1Len * 0.5 - 0.14, garageFrontNY - 0.26);
    bShape.lineTo(e1Len * 0.5 + 0.06, garageBackY - 0.26);
    bShape.lineTo(e1Len * 0.5 + 0.06, garageBackY);
    bShape.lineTo(-e1Len * 0.5 - 0.14, garageFrontNY);
    bShape.closePath();
    const bGeo = new THREE.ExtrudeGeometry(bShape, { depth: 0.30, bevelEnabled: false });
    const bMesh = new THREE.Mesh(bGeo, materials.c14CutStone);
    bMesh.position.z = -0.15;
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    beamGrp.add(bMesh);
    group.add(beamGrp);

    // Subtle low dark wrought-iron partition rail beside V1 / under-bridge passage
    const railGrp = new THREE.Group();
    railGrp.position.set(gV1[0] + (e1Dx / e1Len) * 0.46, gFloorY, gV1[1] + (e1Dz / e1Len) * 0.46);
    railGrp.rotation.y = e1Yaw;
    addBox(railGrp, 0.05, 0.04, 1.08, materials.iron, 0, 0.06, 0.52);
    addBox(railGrp, 0.05, 0.05, 1.08, materials.iron, 0, 0.96, 0.52);
    for (let k = 0; k < 5; k++) {
      addBox(railGrp, 0.024, 0.96, 0.024, materials.iron, 0, 0.48, 0.12 + k * 0.2);
    }
    group.add(railGrp);

    // 5. Parked white compact SUV facing nose-in toward East wall (rear visible through e1!)
    const inX = 0.965;
    const inZ = 0.260;
    const carYaw = Math.atan2(inX, inZ);
    addC14ParkedCar(group, 55.2, gFloorY + 0.02, -23.95, carYaw);

    // 6. Targeted collision polygons for solid garage walls (e2+e3, e4) & parked car
    const thickWall = (pA, pB, thick = 0.45) => {
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const l = Math.hypot(dx, dz) || 1;
      const nx = (dz / l) * thick;
      const nz = (-dx / l) * thick;
      registerCollisionPoly(collisionPolys, b.id, {
        exterior: [pA, pB, [pB[0] - nx, pB[1] - nz], [pA[0] - nx, pA[1] - nz]],
        holes: [],
      });
    };
    thickWall(gV2, gV3);
    thickWall(gV3, gV4);
    thickWall(gV4, gV0);
    // Car footprint box
    const cRightX = inZ;
    const cRightZ = -inX;
    const cCx = 55.2;
    const cCz = -23.95;
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [cCx - inX * 2.15 - cRightX * 0.95, cCz - inZ * 2.15 - cRightZ * 0.95],
        [cCx + inX * 2.15 - cRightX * 0.95, cCz + inZ * 2.15 - cRightZ * 0.95],
        [cCx + inX * 2.15 + cRightX * 0.95, cCz + inZ * 2.15 + cRightZ * 0.95],
        [cCx - inX * 2.15 + cRightX * 0.95, cCz - inZ * 2.15 + cRightZ * 0.95],
      ],
      holes: [],
    });
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    walkSurfaces,
    customStyleLabel:
      'Arquitectura real modelada en 3D (portada espantabrujas, lado Norte sin cables con garaje abierto y coche, puente de madera, apartamentos y jardín)',
  };
}
