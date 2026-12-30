import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
  addUnifiedGableRoof,
} from './helpers.js';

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
      verts.push(x, getElevation(x, z) + yOffset, z);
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
 * Adds a deep-recessed thick-wall rural window with crisp stucco reveal jambs,
 * warm honey-wood 2-pane frame, recessed dark glazing, and optional lowered roller blind.
 */
function addDeepRecessedWindow(holder, w, h, frameMat, stuccoMat, glassMat, blindMat = null, blindDrop = 0.82) {
  const jambD = 0.22;
  const fT = 0.14;
  // Slightly recessed interior dark glass + warm honey-wood frame
  addBox(holder, w, h, 0.05, glassMat, 0, 0, -0.04);
  if (blindMat) {
    const bh = h * blindDrop;
    addBox(holder, w - 0.06, bh, 0.045, blindMat, 0, h * 0.5 - bh * 0.5, -0.008);
  }
  addBox(holder, w + 0.06, 0.08, 0.08, frameMat, 0, h * 0.5 - 0.04, 0.0);
  addBox(holder, w + 0.06, 0.08, 0.08, frameMat, 0, -h * 0.5 + 0.04, 0.0);
  addBox(holder, 0.08, h, 0.08, frameMat, -w * 0.5 + 0.04, 0, 0.0);
  addBox(holder, 0.08, h, 0.08, frameMat, w * 0.5 - 0.04, 0, 0.0);
  if (!blindMat) {
    addBox(holder, 0.06, h - 0.08, 0.08, frameMat, 0, 0, 0.0);
  }
  // Surrounding deep stucco frame cheeks creating crisp shadow recess
  addBox(holder, w + fT * 2, fT, jambD, stuccoMat, 0, h * 0.5 + fT * 0.5, 0.06, true);
  addBox(holder, w + fT * 2 + 0.06, fT, jambD + 0.06, stuccoMat, 0, -h * 0.5 - fT * 0.5, 0.08, true);
  addBox(holder, fT, h, jambD, stuccoMat, -w * 0.5 - fT * 0.5, 0, 0.06, true);
  addBox(holder, fT, h, jambD, stuccoMat, w * 0.5 + fT * 0.5, 0, 0.06, true);
}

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

function createVolumetricCardGeo() {
  const p1 = new THREE.PlaneGeometry(1, 1);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.44);
  const p3 = new THREE.PlaneGeometry(0.95, 0.95);
  p3.rotateX(Math.PI * 0.36);
  p3.rotateY(Math.PI * 0.22);
  const planes = [p1, p2, p3].map((g) => g.toNonIndexed());
  const totalVerts = planes.reduce((s, g) => s + g.attributes.position.count, 0);
  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  let o3 = 0;
  let o2 = 0;
  for (const ng of planes) {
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

function addBranch(parent, p0, p1, rBot, rTop, mat) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = new THREE.Vector3().subVectors(v1, v0);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(rTop, rBot, len, 7);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(v0).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Adds a straight segment of black wrought-iron terrace railing running from pA to pB
 * at deck height `deckY` (1.00 m tall with corner/intermediate posts and vertical pickets).
 */
function addRailingRun(parent, pA, pB, deckY, mat, intermediatePosts = 1) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz);
  if (len < 0.15) return;
  const railH = 1.0;
  const grp = new THREE.Group();
  grp.position.set((pA[0] + pB[0]) * 0.5, deckY, (pA[1] + pB[1]) * 0.5);
  grp.rotation.y = Math.atan2(-dz, dx);

  // Top handrail + lower horizontal bar
  addBox(grp, len + 0.04, 0.035, 0.045, mat, 0, railH, 0, true);
  addBox(grp, len + 0.02, 0.028, 0.032, mat, 0, 0.14, 0, false);

  // Corner & intermediate square posts
  const postCount = Math.max(2, intermediatePosts + 2);
  for (let i = 0; i < postCount; i++) {
    const f = i / (postCount - 1);
    const px = -len * 0.5 + f * len;
    addBox(grp, 0.045, railH + 0.02, 0.045, mat, px, railH * 0.5, 0, true);
  }

  // Vertical pickets spaced ~0.16 m
  const pickets = Math.max(2, Math.floor(len / 0.16));
  for (let i = 1; i < pickets; i++) {
    const f = i / pickets;
    const px = -len * 0.5 + f * len;
    addBox(grp, 0.022, railH - 0.14, 0.022, mat, px, 0.14 + (railH - 0.14) * 0.5, 0, false);
  }
  parent.add(grp);
}

/**
 * Casa C-20 (C/ Única, nº 17): casa tradicional de revoco blanco-crema con zócalo gris,
 * canecillos de madera en hastial Oeste y ambos aleros, chimenea metálica esbelta, antena de TV,
 * ventanas profundas de madera miel (persiana beige en hastial Oeste), fachada Sur con ventanas y
 * puerta hacia la terraza elevada abierta con barandilla metálica negra, farol de pared en el
 * callejón Norte, puerta nº 17, anejo Este con portón en arco, árbol caducifolio SE y empedrado
 * de la plaza norte. Sin cables aéreos.
 */
export function buildHouseC20(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4')) || b.parts[0];

  const mainEaveY = 13.8;
  const rearEaveY = 12.25;

  const stuccoMat = new THREE.MeshStandardMaterial({
    map: materials.c20CreamStucco.map,
    bumpMap: materials.c20CreamStucco.bumpMap,
    bumpScale: 0.06,
    roughness: 0.88,
    metalness: 0.01,
  });
  const plinthMat = new THREE.MeshStandardMaterial({
    map: materials.c20GreyPlinth.map,
    bumpMap: materials.c20GreyPlinth.bumpMap,
    bumpScale: 0.09,
    roughness: 0.92,
    metalness: 0.01,
  });
  const terraceBaseMat = new THREE.MeshStandardMaterial({
    map: materials.c20TerraceBase.map,
    bumpMap: materials.c20TerraceBase.bumpMap,
    bumpScale: 0.08,
    roughness: 0.9,
    metalness: 0.01,
  });
  const terraceDeckY = 9.32;
  const roofMat = createRoofMaterial(materials.c24RoofSlate, 1.0, 1.0);

  for (const part of b.parts) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minGroundY = Math.min(...elevs);
    const maxGroundY = Math.max(...elevs);
    const baseY = minGroundY - 3.6;
    const wallTopY =
      part === part4
        ? mainEaveY
        : part === part3
        ? rearEaveY
        : part === part1
        ? terraceDeckY
        : maxGroundY + 2.35;

    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);
      const isMain = part === part4 && i === 7;
      const wallKey = `${part.id}_e${i}`;

      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.8, false);
      const mesh = new THREE.Mesh(wGeo, part === part1 ? terraceBaseMat : stuccoMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.8, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
      group.add(decGroup);

      // Grey weathered cement plinth on exposed street/alley edges (omitted on part1 terrace base)
      const isExteriorPlinth =
        (part === part4 && (i === 6 || i === 7 || i === 8)) ||
        (part === part3 && (i === 2 || i === 3 || i === 4)) ||
        part === part2;
      if (isExteriorPlinth && edgeLen > 0.6) {
        const g1 = getElevation(p1[0], p1[1]);
        const g2 = getElevation(p2[0], p2[1]);
        const pPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const pH = 1.95; // covers -0.80m below ground to +1.15m above
        const plY = (g1 + g2) * 0.5 + 0.17;
        const plHold = pPlacer.placeOnFacade(0.5, plY, 0.028);
        addBox(plHold, edgeLen + 0.08, pH, 0.06, plinthMat, 0, 0, 0, false, true);
        decGroup.add(plHold);
      }

      const info = {
        wallKey,
        label: isMain
          ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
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
      wallsMap.set(wallKey, info);
      if (isMain) mainFacadeInfo = info;
    }

    // part1: Open raised terrace deck with overhanging coping rim & black wrought-iron railing
    if (part === part1) {
      const tShape = new THREE.Shape();
      ext.forEach(([x, z], idx) => {
        if (idx === 0) tShape.moveTo(x, -z);
        else tShape.lineTo(x, -z);
      });
      tShape.closePath();
      const deckGeo = new THREE.ExtrudeGeometry(tShape, {
        depth: 0.12,
        bevelEnabled: false,
      });
      deckGeo.rotateX(-Math.PI / 2);
      const deckMesh = new THREE.Mesh(deckGeo, plinthMat);
      deckMesh.position.y = terraceDeckY - 0.12;
      deckMesh.castShadow = true;
      deckMesh.receiveShadow = true;
      group.add(deckMesh);

      // Overhanging stone coping rim (albardilla) along South (e2: v2->v3) & East (e1: v1->v2)
      const [tv0, tv1, tv2, tv3, tv4] = ext;
      for (const [cA, cB] of [[tv2, tv3], [tv1, tv2]]) {
        const dx = cB[0] - cA[0];
        const dz = cB[1] - cA[1];
        const cl = Math.hypot(dx, dz);
        const onx = dz / cl;
        const onz = -dx / cl;
        const rim = new THREE.Mesh(new THREE.BoxGeometry(cl + 0.14, 0.13, 0.22), plinthMat);
        rim.position.set((cA[0] + cB[0]) * 0.5 + onx * 0.02, terraceDeckY - 0.05, (cA[1] + cB[1]) * 0.5 + onz * 0.02);
        rim.rotation.y = Math.atan2(-dz, dx);
        rim.castShadow = true;
        rim.receiveShadow = true;
        group.add(rim);
      }

      // Black wrought-iron railing (y = 9.32..10.32 m) along South (e2), East (e1), & short West return (e3)
      const inset = (pA, pB, d = 0.06) => {
        const dx = pB[0] - pA[0];
        const dz = pB[1] - pA[1];
        const l = Math.hypot(dx, dz) || 1;
        // inward normal is (-dz/l, dx/l)
        return [-dz / l * d, dx / l * d];
      };
      const [sInX, sInZ] = inset(tv2, tv3, 0.07);
      const [eInX, eInZ] = inset(tv1, tv2, 0.07);
      const rNE = [tv1[0] + eInX, tv1[1] + eInZ];
      const rSE = [tv2[0] + sInX + eInX, tv2[1] + sInZ + eInZ];
      const rSW = [tv3[0] + sInX + eInX * -0.9, tv3[1] + sInZ + eInZ * -0.9];
      const rWEnd = [tv4[0] - eInX, tv4[1] - eInZ];
      addRailingRun(group, rNE, rSE, terraceDeckY, materials.iron, 0);
      addRailingRun(group, rSE, rSW, terraceDeckY, materials.iron, 2);
      addRailingRun(group, rSW, rWEnd, terraceDeckY, materials.iron, 0);
    }

    // part2: Low sloped slate lean-to roof sloping gently South away from part3
    if (part === part2) {
      const [p2SE, p2SW, p2NW, p2NE] = ext;
      const p2HighY = 9.95;
      const p2LowY = 9.32;
      const p2OverS = 0.22;
      const sdx = p2SE[0] - p2NE[0];
      const sdz = p2SE[1] - p2NE[1];
      const sl = Math.hypot(sdx, sdz) || 1;
      const sx = sdx / sl;
      const sz = sdz / sl;
      const rNW = [p2NW[0], p2HighY, p2NW[1]];
      const rNE = [p2NE[0], p2HighY, p2NE[1]];
      const rSW = [p2SW[0] + sx * p2OverS, p2LowY, p2SW[1] + sz * p2OverS];
      const rSE = [p2SE[0] + sx * p2OverS, p2LowY, p2SE[1] + sz * p2OverS];
      const lGeo = new THREE.BufferGeometry();
      lGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute([...rNW, ...rSW, ...rSE, ...rNW, ...rSE, ...rNE], 3)
      );
      lGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0, 1.2, 2.2, 1.2, 0, 0, 2.2, 1.2, 2.2, 0], 2));
      lGeo.computeVertexNormals();
      const leanMat = roofMat.clone();
      leanMat.side = THREE.DoubleSide;
      const lMesh = new THREE.Mesh(lGeo, leanMat);
      lMesh.castShadow = true;
      lMesh.receiveShadow = true;
      group.add(lMesh);
    }
  }

  // --- MAIN HOUSE (part4) UNIFIED ROOF, RAFTER TAILS & TALL METAL CHIMNEY ---
  const pNW = [54.07, -49.05];
  const pNE = [63.68, -47.81];
  const pSW = [51.72, -39.38];
  const ndx = pNE[0] - pNW[0];
  const ndz = pNE[1] - pNW[1];
  const nLen = Math.hypot(ndx, ndz);
  const ux = ndx / nLen; // West -> East ridge axis
  const uz = ndz / nLen;
  const vx = -uz; // North -> South (into building)
  const vz = ux;
  let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
  for (const [px, pz] of part4.exterior) {
    const u = px * ux + pz * uz;
    const v = px * vx + pz * vz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const p4OBB = {
    cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
    cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  const p4HalfW = p4OBB.lenV * 0.5 + 0.48;
  const p4HalfL = p4OBB.lenU * 0.5 + 0.48;
  const p4RidgeH = Math.min(3.5, Math.max(1.5, p4OBB.lenV * 0.5 * 0.46));
  const ptP4 = (u, v, y) => [p4OBB.cx + u * ux + v * vx, y, p4OBB.cz + u * uz + v * vz];

  addUnifiedGableRoof(group, p4OBB, mainEaveY, 0.46, roofMat, stuccoMat, materials, -1, false);

  // Exposed dark-brown wooden rafter tails (canecillos) along both sloping West gable verges
  const vergeYaw = Math.atan2(-uz, ux);
  for (const side of [-1, 1]) {
    for (let k = 0; k <= 10; k++) {
      const f = k / 10;
      const vPos = side * (1 - f) * p4HalfW;
      const yPos = mainEaveY - 0.14 + f * (p4RidgeH + 0.14) - 0.14;
      const rp = ptP4(-p4HalfL + 0.22, vPos, yPos);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.1), materials.darkTimber);
      tail.position.set(rp[0], rp[1], rp[2]);
      tail.rotation.y = vergeYaw;
      tail.castShadow = true;
      group.add(tail);
    }
  }
  // Wooden rafter tails & dark metal rain gutter along North alley eave (e8)
  for (let k = 0; k < 14; k++) {
    const f = k / 13;
    const uPos = (f - 0.5) * (p4OBB.lenU + 0.2);
    const rp = ptP4(uPos, -p4HalfW + 0.24, mainEaveY - 0.24);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.46), materials.darkTimber);
    tail.position.set(rp[0], rp[1], rp[2]);
    tail.rotation.y = vergeYaw;
    group.add(tail);
  }
  const nGutPos = ptP4(0, -p4HalfW + 0.03, mainEaveY - 0.16);
  const nGut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, p4HalfL * 2, 8), materials.iron);
  nGut.rotation.z = Math.PI / 2;
  nGut.rotation.y = vergeYaw;
  nGut.position.set(...nGutPos);
  group.add(nGut);

  // Wooden rafter tails (canecillos) & dark metal rain gutter along South eave (e3/e4)
  for (let k = 0; k < 14; k++) {
    const f = k / 13;
    const uPos = (f - 0.5) * (p4OBB.lenU + 0.2);
    const rp = ptP4(uPos, p4HalfW - 0.24, mainEaveY - 0.24);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.13, 0.46), materials.darkTimber);
    tail.position.set(rp[0], rp[1], rp[2]);
    tail.rotation.y = vergeYaw;
    group.add(tail);
  }
  const sGutPos = ptP4(0, p4HalfW - 0.03, mainEaveY - 0.16);
  const sGut = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, p4HalfL * 2, 8), materials.iron);
  sGut.rotation.z = Math.PI / 2;
  sGut.rotation.y = vergeYaw;
  sGut.position.set(...sGutPos);
  group.add(sGut);

  // Delicate thin metallic TV aerial mast + crossbars near roof ridge east of gable peak (no cables!)
  const antPos = ptP4(p4OBB.lenU * 0.08, -0.35, mainEaveY + p4RidgeH - 0.05);
  const antGrp = new THREE.Group();
  antGrp.position.set(...antPos);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 2.0, 6), materials.iron);
  mast.position.y = 0.8;
  antGrp.add(mast);
  for (const [ay, aw] of [[1.52, 0.92], [1.24, 0.62]]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(aw, 0.022, 0.022), materials.iron);
    bar.position.y = ay;
    antGrp.add(bar);
  }
  const boom = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.85), materials.iron);
  boom.position.set(0, 1.52, 0.1);
  antGrp.add(boom);
  group.add(antGrp);

  // Tall slender dark charcoal metal stove chimney pipe on North roof slope
  const chPos = ptP4(-p4OBB.lenU * 0.26, -p4OBB.lenV * 0.19, mainEaveY + p4RidgeH * 0.58);
  const chGrp = new THREE.Group();
  chGrp.position.set(...chPos);
  const chPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 3.0, 10), materials.c20ChimneyMetal);
  chPipe.position.y = 1.15;
  chPipe.castShadow = true;
  chGrp.add(chPipe);
  const chCap = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.16, 10), materials.c20ChimneyMetal);
  chCap.position.y = 2.74;
  chGrp.add(chCap);
  group.add(chGrp);

  // --- WEST GABLE FACADE DETAILS (unified placer SW -> NW; s=0 NW left, s=1 SW right) ---
  const wdx = pNW[0] - pSW[0];
  const wdz = pNW[1] - pSW[1];
  const wLen = Math.hypot(wdx, wdz);
  const wnx = wdz / wLen;
  const wnz = -wdx / wLen;
  const wPlacer = createFacadePlacer(pSW, pNW, wnx, wnz, getElevation);
  const westDec = mainFacadeInfo.decGroup;

  // Stacked deep-recessed windows at s=0.25 (depthOut=0.14 clears slight polygon bend cleanly)
  const wLow = wPlacer.placeOnFacade(0.25, 10.65, 0.14);
  addDeepRecessedWindow(wLow, 1.06, 1.12, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
  westDec.add(wLow);

  const wHigh = wPlacer.placeOnFacade(0.25, 13.65, 0.14);
  addDeepRecessedWindow(wHigh, 1.04, 1.04, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
  westDec.add(wHigh);

  // Upper-right deep-recessed gable window with warm beige roller blind lowered ~82% (matches Street View)
  const wRight = wPlacer.placeOnFacade(0.67, 13.72, 0.14);
  addDeepRecessedWindow(
    wRight,
    1.06,
    1.08,
    materials.c20HoneyWood,
    stuccoMat,
    materials.darkGlass,
    materials.c20BeigeBlind,
    0.82
  );
  westDec.add(wRight);

  // Low weathered stone/concrete bench (poyete) against West plinth
  const bG = wPlacer.groundAtS(0.25);
  const benchH = wPlacer.placeOnFacade(0.25, bG + 0.18, 0.34);
  addBox(benchH, 2.15, 0.42, 0.4, plinthMat, 0, 0, 0, true, true);
  westDec.add(benchH);

  // Small pale-grey electrical meter box near NW corner (no aerial street cables!)
  const meterH = wPlacer.placeOnFacade(0.06, 8.95, 0.1);
  addBox(meterH, 0.42, 0.54, 0.18, materials.c20MeterBox, 0, 0, 0.04, true);
  westDec.add(meterH);

  // --- NORTH ALLEY FACADE (part4 e8: s=1 NW plaza corner right, s=0 NE back left) ---
  const nInfo = wallsMap.get(`${part4.id}_e8`);
  if (nInfo) {
    const nDec = nInfo.decGroup;
    const nnx = (pNE[1] - pNW[1]) / nLen;
    const nnz = -(pNE[0] - pNW[0]) / nLen;
    const nPlacer = createFacadePlacer(pNW, pNE, nnx, nnz, getElevation);

    // Cream horizontal stringcourse/cornice band
    const bandH = nPlacer.placeOnFacade(0.5, 11.45, 0.045);
    addBox(bandH, nLen + 0.08, 0.14, 0.12, stuccoMat, 0, 0, 0, true);
    nDec.add(bandH);

    // Vintage black wrought-iron wall lantern lighting up the alley at dawn/dusk
    const lH = nPlacer.placeOnFacade(0.78, 10.85, 0.04);
    addBox(lH, 0.05, 0.24, 0.05, materials.iron, 0, -0.04, 0.03);
    addBox(lH, 0.04, 0.04, 0.48, materials.iron, 0, 0.06, 0.24);
    const lCap = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.13, 4), materials.iron);
    lCap.rotation.y = Math.PI / 4;
    lCap.position.set(0, 0.0, 0.44);
    lH.add(lCap);
    const lGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: 0xffb347,
      emissiveIntensity: 0.18,
      roughness: 0.28,
    });
    const lGlass = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.2, 0.15), lGlassMat);
    lGlass.position.set(0, -0.14, 0.44);
    lH.add(lGlass);
    const lLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
    lLight.position.set(0, -0.18, 0.56);
    lH.add(lLight);
    nDec.add(lH);
    lanternRefs.push({ glassMat: lGlassMat, light: lLight });

    // Ground floor: narrow vertical window, main brown wood entrance door + plaque "17", small window
    const gfWinL = nPlacer.placeOnFacade(0.87, nPlacer.groundAtS(0.87) + 1.45, 0.06);
    addDeepRecessedWindow(gfWinL, 0.42, 0.82, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
    nDec.add(gfWinL);

    const doorG = nPlacer.groundAtS(0.67);
    const dH = nPlacer.placeOnFacade(0.67, doorG, 0.04);
    // 3-piece stucco surround around the opening so the recessed plank door stays clearly visible
    addBox(dH, 0.17, 2.12, 0.18, stuccoMat, -0.645, 1.06, 0.08, true);
    addBox(dH, 0.17, 2.12, 0.18, stuccoMat, 0.645, 1.06, 0.08, true);
    addBox(dH, 1.46, 0.18, 0.2, stuccoMat, 0, 2.21, 0.09, true);
    addBox(dH, 1.12, 2.12, 0.08, materials.c20DoorBrown, 0, 1.06, 0.04, true);
    addBox(dH, 0.045, 0.18, 0.05, materials.iron, -0.42, 1.02, 0.095);
    addBox(dH, 1.38, 0.12, 0.34, plinthMat, 0, 0.06, 0.15, false, true);
    // Small terracotta/cream house-number plaque "17" beside entrance door
    addBox(dH, 0.26, 0.2, 0.04, materials.c20Plaque17, 0.88, 1.68, 0.06);
    nDec.add(dH);

    const gfWinR = nPlacer.placeOnFacade(0.45, nPlacer.groundAtS(0.45) + 1.45, 0.06);
    addDeepRecessedWindow(gfWinR, 0.5, 0.82, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
    nDec.add(gfWinR);

    // 1st floor windows (y=10.60)
    for (const [s, ww, wh] of [[0.86, 0.46, 1.16], [0.44, 0.66, 1.04], [0.16, 0.66, 1.04]]) {
      const f1 = nPlacer.placeOnFacade(s, 10.6, 0.04);
      addDeepRecessedWindow(f1, ww, wh, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
      nDec.add(f1);
    }

    // Attic small square vent window (y=12.65)
    const att = nPlacer.placeOnFacade(0.45, 12.65, 0.04);
    addDeepRecessedWindow(att, 0.56, 0.5, materials.darkTimber, stuccoMat, materials.belfryDark);
    nDec.add(att);
  }

  // --- EAST STEPPED-LOWER REAR WING (part3) ---
  if (part3) {
    const rA = [63.68, -47.81];
    const rB = [67.68, -47.3];
    const rdx = rB[0] - rA[0];
    const rdz = rB[1] - rA[1];
    const rLen = Math.hypot(rdx, rdz);
    const rux = rdx / rLen;
    const ruz = rdz / rLen;
    const rvx = -ruz;
    const rvz = rux;
    let rMinU = Infinity, rMaxU = -Infinity, rMinV = Infinity, rMaxV = -Infinity;
    for (const [px, pz] of part3.exterior) {
      const u = px * rux + pz * ruz;
      const v = px * rvx + pz * rvz;
      if (u < rMinU) rMinU = u;
      if (u > rMaxU) rMaxU = u;
      if (v < rMinV) rMinV = v;
      if (v > rMaxV) rMaxV = v;
    }
    const p3OBB = {
      cx: ((rMinU + rMaxU) * 0.5) * rux + ((rMinV + rMaxV) * 0.5) * rvx,
      cz: ((rMinU + rMaxU) * 0.5) * ruz + ((rMinV + rMaxV) * 0.5) * rvz,
      ux: rux,
      uz: ruz,
      vx: rvx,
      vz: rvz,
      lenU: rMaxU - rMinU,
      lenV: rMaxV - rMinV,
    };
    addUnifiedGableRoof(group, p3OBB, rearEaveY, 0.44, roofMat, stuccoMat, materials, -1, false);

    // North alley face (part3 e2): recessed segmental-arched cellar/garage doorway + upper window
    const p3North = wallsMap.get(`${part3.id}_e2`);
    if (p3North) {
      const rPlacer = createFacadePlacer(rA, rB, rdz / rLen, -rdx / rLen, getElevation);
      const archG = rPlacer.groundAtS(0.5);
      const aH = rPlacer.placeOnFacade(0.5, archG, 0.04);
      // Dark weathered wooden double door + extruded segmental arch frame
      addBox(aH, 1.92, 1.88, 0.06, materials.darkTimber, 0, 0.94, 0.02);
      const sh = new THREE.Shape();
      sh.moveTo(-1.12, 0);
      sh.lineTo(-1.12, 1.62);
      sh.quadraticCurveTo(0, 2.38, 1.12, 1.62);
      sh.lineTo(1.12, 0);
      sh.lineTo(0.94, 0);
      sh.lineTo(0.94, 1.56);
      sh.quadraticCurveTo(0, 2.18, -0.94, 1.56);
      sh.lineTo(-0.94, 0);
      sh.closePath();
      const archMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(sh, { depth: 0.16, bevelEnabled: false, curveSegments: 16 }),
        plinthMat
      );
      archMesh.position.z = -0.02;
      archMesh.castShadow = true;
      aH.add(archMesh);
      p3North.decGroup.add(aH);

      const uWin = rPlacer.placeOnFacade(0.5, 10.2, 0.04);
      addDeepRecessedWindow(uWin, 0.72, 0.86, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
      p3North.decGroup.add(uWin);
    }
  }

  // --- COBBLED PLAZA & SUNNY ALLEY PAVING ---
  group.add(
    buildCoonsTerrainSheet(
      [[44.5, -58.5], [61.5, -60.5]],
      [[43.47, -45.02], [52.88, -43.64]],
      [[44.5, -58.5], [43.47, -45.02]],
      [[61.5, -60.5], [60.79, -52.68], [54.22, -49.05], [53.39, -46.14], [52.88, -43.64]],
      14,
      12,
      0.054,
      getElevation,
      materials.villageStonePlaza,
      3.8
    )
  );
  group.add(
    buildCoonsTerrainSheet(
      [[57.5, -53.8], [68.5, -50.2]],
      [[54.0, -49.0], [70.2, -47.1]],
      [[57.5, -53.8], [54.0, -49.0]],
      [[68.5, -50.2], [70.2, -47.1]],
      10,
      4,
      0.054,
      getElevation,
      materials.villageStonePlaza,
      3.8
    )
  );

  // --- SOUTH FACADE (part4 e4 & e3, each with its own placer & decGroup) ---
  const p4Ext = part4.exterior;
  const sE4Info = wallsMap.get(`${part4.id}_e4`);
  if (sE4Info) {
    const pV4 = p4Ext[4]; // [57.02, -38.45]
    const pV5 = p4Ext[5]; // [51.72, -39.38]
    const e4Placer = createFacadePlacer(pV4, pV5, sE4Info.nx, sE4Info.nz, getElevation); // s=0 SW left, s=1 v4 right
    const e4Dec = sE4Info.decGroup;

    // Upper-left deep-recessed window (s=0.44, y=12.40, 0.86x1.00 m)
    const sWinL = e4Placer.placeOnFacade(0.44, 12.4, 0.04);
    addDeepRecessedWindow(sWinL, 0.86, 1.0, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
    e4Dec.add(sWinL);

    // Tall recessed glazed honey-wood terrace doorway opening onto part1 deck (s=0.78, y_bottom=9.32)
    const tdH = e4Placer.placeOnFacade(0.78, terraceDeckY, 0.03);
    const tdW = 0.94;
    const tdHt = 2.12;
    const jT = 0.16;
    // Recessed honey-wood door + upper glazed pane + iron handle
    addBox(tdH, tdW, tdHt, 0.07, materials.c20HoneyWood, 0, tdHt * 0.5, 0.025, true);
    addBox(tdH, tdW - 0.22, tdHt * 0.54, 0.04, materials.darkGlass, 0, tdHt * 0.65, 0.048);
    addBox(tdH, tdW - 0.22, 0.045, 0.055, materials.c20HoneyWood, 0, tdHt * 0.65, 0.055);
    addBox(tdH, 0.045, 0.16, 0.045, materials.iron, -tdW * 0.34, 1.02, 0.08);
    // 3-sided thick cream stucco reveal cheeks & lintel
    addBox(tdH, jT, tdHt, 0.2, stuccoMat, -tdW * 0.5 - jT * 0.5, tdHt * 0.5, 0.08, true);
    addBox(tdH, jT, tdHt, 0.2, stuccoMat, tdW * 0.5 + jT * 0.5, tdHt * 0.5, 0.08, true);
    addBox(tdH, tdW + jT * 2, jT, 0.22, stuccoMat, 0, tdHt + jT * 0.5, 0.09, true);
    e4Dec.add(tdH);
  }

  const sE3Info = wallsMap.get(`${part4.id}_e3`);
  if (sE3Info) {
    const pV3 = p4Ext[3]; // [61.68, -37.78]
    const pV4 = p4Ext[4]; // [57.02, -38.45]
    const e3Placer = createFacadePlacer(pV3, pV4, sE3Info.nx, sE3Info.nz, getElevation); // s=0 v4 left, s=1 SE right
    const e3Dec = sE3Info.decGroup;

    // Upper-right deep-recessed small window (s=0.56, y=12.40, 0.78x0.90 m)
    const sWinR = e3Placer.placeOnFacade(0.56, 12.4, 0.04);
    addDeepRecessedWindow(sWinR, 0.78, 0.9, materials.c20HoneyWood, stuccoMat, materials.darkGlass);
    e3Dec.add(sWinR);

    // Subtle weathered beige-grey lower base plinth from buried ground up to y=8.45 m
    const e3Len = Math.hypot(pV3[0] - pV4[0], pV3[1] - pV4[1]);
    const e3Base = Math.min(getElevation(pV3[0], pV3[1]), getElevation(pV4[0], pV4[1])) - 1.2;
    const e3Top = 8.45;
    const e3PlH = e3Placer.placeOnFacade(0.5, (e3Base + e3Top) * 0.5, 0.03);
    addBox(e3PlH, e3Len + 0.08, e3Top - e3Base, 0.06, terraceBaseMat, 0, 0, 0, false, true);
    e3Dec.add(e3PlH);
  }

  // --- SPREADING DECIDUOUS YARD TREE SE OF C-20 (x=64.5, z=-34.5) ---
  if (materials.c14TreeBark && materials.c14TreeLeafCard) {
    const tx = 64.5;
    const tz = -34.5;
    const ty = getElevation(tx, tz) - 0.15;
    const tGrp = new THREE.Group();
    tGrp.position.set(tx, ty, tz);

    addBranch(tGrp, [0, 0, 0], [0.06, 2.0, -0.05], 0.24, 0.16, materials.c14TreeBark);
    const limbs = [
      { start: [0.04, 1.75, -0.04], end: [-1.45, 3.65, 0.95], r0: 0.13, r1: 0.05 },
      { start: [0.05, 1.85, -0.04], end: [1.55, 3.9, 0.55], r0: 0.13, r1: 0.048 },
      { start: [0.04, 1.9, -0.05], end: [0.25, 4.15, -1.35], r0: 0.12, r1: 0.045 },
      { start: [0.03, 1.85, -0.04], end: [-0.95, 3.95, -0.95], r0: 0.11, r1: 0.042 },
      { start: [0.05, 1.95, -0.04], end: [0.65, 4.65, 0.25], r0: 0.1, r1: 0.04 },
      { start: [0.02, 2.1, -0.02], end: [-0.35, 4.95, 0.15], r0: 0.095, r1: 0.038 },
    ];
    const canopyCenters = [];
    for (const l of limbs) {
      addBranch(tGrp, l.start, l.end, l.r0, l.r1, materials.c14TreeBark);
      canopyCenters.push({ x: l.end[0], y: l.end[1], z: l.end[2], rad: 1.55 });
    }
    canopyCenters.push({ x: 0.0, y: 4.55, z: 0.0, rad: 1.75 });

    const trRng = seededRng(20345);
    const cardData = [];
    const targetClusters = 85;
    for (let i = 0; i < targetClusters; i++) {
      const c = canopyCenters[i % canopyCenters.length];
      const ang = trRng() * Math.PI * 2;
      const el = (trRng() - 0.35) * Math.PI * 0.72;
      const dist = c.rad * (0.28 + trRng() * 0.72);
      cardData.push({
        x: c.x + Math.cos(ang) * Math.cos(el) * dist,
        y: c.y + Math.sin(el) * dist * 0.78,
        z: c.z + Math.sin(ang) * Math.cos(el) * dist,
        s: 0.85 + trRng() * 0.75,
        rx: (trRng() - 0.5) * 0.8,
        ry: trRng() * Math.PI * 2,
        rz: (trRng() - 0.5) * 0.8,
      });
    }
    const cardGeo = createVolumetricCardGeo();
    const leafInst = new THREE.InstancedMesh(cardGeo, materials.c14TreeLeafCard, cardData.length);
    leafInst.castShadow = true;
    leafInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    cardData.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.set(p.s, p.s * 0.9, p.s);
      dummy.updateMatrix();
      leafInst.setMatrixAt(idx, dummy.matrix);
      const v = 0.88 + trRng() * 0.24;
      tint.setRGB(v * 0.96, v * 1.04, v * 0.82);
      leafInst.setColorAt(idx, tint);
    });
    leafInst.instanceMatrix.needsUpdate = true;
    if (leafInst.instanceColor) leafInst.instanceColor.needsUpdate = true;
    tGrp.add(leafInst);
    group.add(tGrp);

    // Compact 0.5 m trunk collision square
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [tx - 0.25, tz - 0.25],
        [tx + 0.25, tz - 0.25],
        [tx + 0.25, tz + 0.25],
        [tx - 0.25, tz + 0.25],
      ],
      holes: [],
    });
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 18.0,
    lanternRefs,
    customFocus: {
      x: 45.5,
      z: -53.2,
      lookX: 54.5,
      lookZ: -45.5,
      pitch: 0.08,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (revoco crema, terraza elevada Sur con barandilla metálica, persiana beige, canecillos, chimenea, antena TV, farol Norte y empedrado de plaza)',
  };
}
