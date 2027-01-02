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
 * Adds a double-sided quad wall between pA and pB spanning [yA0..yA1] and [yB0..yB1]
 * with meter-scaled UVs.
 */
function addWallQuadRange(parent, pA, pB, yA0, yB0, yA1, yB1, mat, tileU = 3.2, tileV = 3.2) {
  const lenU = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1;
  const uMax = lenU / tileU;
  const vA = Math.abs(yA1 - yA0) / tileV;
  const vB = Math.abs(yB1 - yB0) / tileV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        pA[0], yA0, pA[1],
        pB[0], yB0, pB[1],
        pB[0], yB1, pB[1],
        pA[0], yA0, pA[1],
        pB[0], yB1, pB[1],
        pA[0], yA1, pA[1],
      ],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vB, 0, 0, uMax, vB, 0, vA], 2)
  );
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Adds a double-sided roof quad with meter-scaled UVs (u along a->bPt, v along a->d).
 */
function addRoofQuad(parent, a, bPt, c, d, mat, tileU = 3.0, tileV = 2.6) {
  const lenU = Math.hypot(bPt[0] - a[0], bPt[1] - a[1], bPt[2] - a[2]) || 1;
  const lenV = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) || 1;
  const uMax = lenU / tileU;
  const vMax = lenV / tileV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        a[0], a[1], a[2],
        bPt[0], bPt[1], bPt[2],
        c[0], c[1], c[2],
        a[0], a[1], a[2],
        c[0], c[1], c[2],
        d[0], d[1], d[2],
      ],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vMax, 0, 0, uMax, vMax, 0, vMax], 2)
  );
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Adds a 3D beam/pipe between two [x, y, z] endpoints.
 */
function addBeam3D(parent, pA, pB, thickW, thickH, mat) {
  const vA = new THREE.Vector3(...pA);
  const vB = new THREE.Vector3(...pB);
  const dir = new THREE.Vector3().subVectors(vB, vA);
  const len = dir.length();
  if (len < 0.01) return null;
  const m = new THREE.Mesh(new THREE.BoxGeometry(len, thickH, thickW), mat);
  m.position.copy(vA).add(vB).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Adds a stepped sculpted grey-stone eave corbel (ménsula) under part3 eaves.
 */
function addStoneEaveCorbel(parent, x, y, z, mat) {
  addBox(parent, 0.16, 0.12, 0.48, mat, x, y + 0.09, z + 0.22, true);
  addBox(parent, 0.14, 0.12, 0.34, mat, x, y - 0.02, z + 0.15, true);
  addBox(parent, 0.13, 0.10, 0.20, mat, x, y - 0.12, z + 0.08, true);
}

/**
 * Builds a traditional black wrought-iron belly-bowed Juliet railing (forja panzuda)
 * inside a balcony opening.
 */
function addBellyJulietRailing(parent, w, h, zBase, matIron) {
  const rGrp = new THREE.Group();
  const bellyOut = 0.085;
  addBox(rGrp, w, 0.028, 0.028, matIron, 0, h, zBase + 0.02, true);
  addBox(rGrp, w, 0.024, 0.024, matIron, 0, 0.04, zBase, true);
  addBox(rGrp, w, 0.02, 0.02, matIron, 0, h * 0.56, zBase + bellyOut * 0.85);
  const count = 7;
  const segs = [
    [0.0, 0.0, 0.26, bellyOut * 0.82],
    [0.26, bellyOut * 0.82, 0.56, bellyOut],
    [0.56, bellyOut, 0.84, bellyOut * 0.46],
    [0.84, bellyOut * 0.46, 1.0, 0.02],
  ];
  for (let i = 0; i < count; i++) {
    const bx = ((i + 0.5) / count - 0.5) * (w - 0.06);
    for (const [f0, o0, f1, o1] of segs) {
      const y0 = 0.04 + f0 * (h - 0.04);
      const y1 = 0.04 + f1 * (h - 0.04);
      const len = Math.hypot(y1 - y0, o1 - o0);
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.018, len + 0.01, 0.018), matIron);
      bar.position.set(bx, (y0 + y1) * 0.5, zBase + (o0 + o1) * 0.5);
      bar.rotation.x = Math.atan2(o1 - o0, y1 - y0);
      bar.castShadow = true;
      rGrp.add(bar);
    }
  }
  // Short side returns into jambs
  for (const sx of [-w * 0.5 + 0.01, w * 0.5 - 0.01]) {
    addBox(rGrp, 0.022, 0.022, 0.14, matIron, sx, h, zBase - 0.05);
  }
  parent.add(rGrp);
}

/**
 * Builds a deeply recessed French balcony window with painted surround, optional
 * ochre apron panel below sill, dusty-blue double casements, and belly-bowed railing.
 */
function addFrenchBalconyWindow(holder, w, h, trimMat, hasApronPanel, railingH, materials) {
  const jW = 0.15;
  const revD = 0.18;
  // Surround jambs, lintel, sill
  addBox(holder, w + jW * 2, jW + 0.02, revD, trimMat, 0, h * 0.5 + jW * 0.5, revD * 0.35, true);
  addBox(holder, jW, h + 0.02, revD, trimMat, -w * 0.5 - jW * 0.5, 0, revD * 0.35, true);
  addBox(holder, jW, h + 0.02, revD, trimMat, w * 0.5 + jW * 0.5, 0, revD * 0.35, true);
  addBox(holder, w + jW * 2 + 0.06, 0.11, revD + 0.06, trimMat, 0, -h * 0.5 - 0.045, revD * 0.45, true);

  // Optional recessed rectangular apron panel below sill
  if (hasApronPanel) {
    const apH = 0.36;
    const apY = -h * 0.5 - 0.09 - apH * 0.5;
    addBox(holder, w + jW * 1.4, apH, 0.045, trimMat, 0, apY, 0.02, true);
    addBox(holder, w - 0.10, apH - 0.10, 0.035, materials.c08PlinthStone, 0, apY, 0.035);
  }

  // Deep recessed dusty-blue double French casements & dark glass behind
  addBox(holder, w, h, 0.04, materials.darkGlass, 0, 0, 0.02);
  addBox(holder, w, 0.065, 0.055, materials.c08BlueWood, 0, h * 0.5 - 0.03, 0.045);
  addBox(holder, w, 0.07, 0.055, materials.c08BlueWood, 0, -h * 0.5 + 0.035, 0.045);
  addBox(holder, 0.06, h, 0.055, materials.c08BlueWood, -w * 0.5 + 0.03, 0, 0.045);
  addBox(holder, 0.06, h, 0.055, materials.c08BlueWood, w * 0.5 - 0.03, 0, 0.045);
  // Center meeting stiles
  addBox(holder, 0.075, h, 0.06, materials.c08BlueWood, 0, 0, 0.05);
  // 2x3 glass muntins
  for (const frac of [-0.16, 0.18]) {
    addBox(holder, w - 0.06, 0.035, 0.045, materials.c08BlueWood, 0, h * frac, 0.048);
  }
  // Solid lower wood kick panels on French doors
  addBox(holder, w - 0.06, h * 0.20, 0.048, materials.c08BlueWood, 0, -h * 0.39, 0.045);

  // Belly-bowed black wrought-iron Juliet railing across bottom
  const rWrap = new THREE.Group();
  rWrap.position.set(0, -h * 0.5 + 0.01, 0);
  addBellyJulietRailing(rWrap, w + 0.04, railingH, 0.12, materials.iron);
  holder.add(rWrap);
}

/**
 * Stacks alternating terracotta-red & cream-ochre corner quoin blocks around a corner.
 * dirA / dirB are inward unit [dx, dz] vectors along the two walls meeting at cornerPt.
 */
function addAlternatingQuoins(parent, cornerPt, dirA, dirB, yBot, yTop, matRed, matCream) {
  const courseH = 0.42;
  const rows = Math.floor((yTop - yBot) / courseH);
  const outA = [dirA[1], -dirA[0]]; // candidate perpendiculars, flipped outward below
  const outB = [dirB[1], -dirB[0]];
  // Choose outward perpendicular pointing away from the other wall's inward direction
  const dotA = outA[0] * dirB[0] + outA[1] * dirB[1];
  const nA = dotA > 0 ? [-outA[0], -outA[1]] : outA;
  const dotB = outB[0] * dirA[0] + outB[1] * dirA[1];
  const nB = dotB > 0 ? [-outB[0], -outB[1]] : outB;
  const yawA = Math.atan2(dirA[0], dirA[1]);
  const yawB = Math.atan2(dirB[0], dirB[1]);

  for (let r = 0; r < rows; r++) {
    const cy = yBot + (r + 0.5) * courseH;
    const isRed = r % 2 === 0;
    const mat = isRed ? matRed : matCream;
    const lenA = isRed ? 0.56 : 0.36;
    const lenB = isRed ? 0.36 : 0.56;
    const qH = courseH - 0.045;

    const bA = new THREE.Mesh(new THREE.BoxGeometry(0.036, qH, lenA), mat);
    bA.position.set(
      cornerPt[0] + dirA[0] * (lenA * 0.5 - 0.018) + nA[0] * 0.012,
      cy,
      cornerPt[1] + dirA[1] * (lenA * 0.5 - 0.018) + nA[1] * 0.012
    );
    bA.rotation.y = yawA;
    bA.castShadow = true;
    bA.receiveShadow = true;
    parent.add(bA);

    const bB = new THREE.Mesh(new THREE.BoxGeometry(0.036, qH, lenB), mat);
    bB.position.set(
      cornerPt[0] + dirB[0] * (lenB * 0.5 - 0.018) + nB[0] * 0.012,
      cy,
      cornerPt[1] + dirB[1] * (lenB * 0.5 - 0.018) + nB[1] * 0.012
    );
    bB.rotation.y = yawB;
    bB.castShadow = true;
    bB.receiveShadow = true;
    parent.add(bB);
  }
}

/**
 * Adds a small recessed dark-wood shuttered window on rear/side walls of C-08.
 */
function addSecondaryShutteredWindow(decGroup, p1, p2, s, y, w, h, materials, getElevation) {
  const dx = p2[0] - p1[0];
  const dz = p2[1] - p1[1];
  const len = Math.hypot(dx, dz) || 1;
  const placer = createFacadePlacer(p1, p2, dz / len, -dx / len, getElevation);
  const holder = placer.placeOnFacade(s, y, 0.02);
  addBox(holder, w + 0.16, 0.12, 0.12, materials.darkTimber, 0, h * 0.5 + 0.05, 0.04, true);
  addBox(holder, w + 0.18, 0.10, 0.14, materials.c08CorbelStone, 0, -h * 0.5 - 0.04, 0.05, true);
  addBox(holder, w, h, 0.05, materials.belfryDark, 0, 0, 0.02);
  addBox(holder, w - 0.10, h - 0.10, 0.04, materials.c08AnnexBarnDoor, 0, 0, 0.04);
  decGroup.add(holder);
}

/**
 * Adds a unified 4-sided hipped clay-tile roof over an exact 4-corner eave quad { a0, a1, b0, b1 }
 * (SW, NW, SE, NE) with flat timber soffit, terracotta ridge/hip caps, and 1 rear East-slope chimney.
 */
function addHippedClayRoof(group, corners, eaveY, ridgeH, roofMat, materials) {
  const { a0: cA0, a1: cA1, b0: cB0, b1: cB1 } = corners;
  const lerp2 = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const dist2 = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]);

  const mS = lerp2(cA0, cB0, 0.5);
  const mN = lerp2(cA1, cB1, 0.5);
  const r0XZ = lerp2(mS, mN, 0.33);
  const r1XZ = lerp2(mS, mN, 0.67);

  const a0 = [cA0[0], eaveY - 0.14, cA0[1]];
  const a1 = [cA1[0], eaveY - 0.14, cA1[1]];
  const b0 = [cB0[0], eaveY - 0.14, cB0[1]];
  const b1 = [cB1[0], eaveY - 0.14, cB1[1]];
  const r0 = [r0XZ[0], eaveY + ridgeH, r0XZ[1]];
  const r1 = [r1XZ[0], eaveY + ridgeH, r1XZ[1]];

  addRoofQuad(group, a0, a1, r1, r0, roofMat, 2.8, 2.4);
  addRoofQuad(group, b1, b0, r0, r1, roofMat, 2.8, 2.4);

  const southW = dist2(cA0, cB0);
  const northW = dist2(cA1, cB1);
  const hipGeo = new THREE.BufferGeometry();
  hipGeo.setAttribute('position', new THREE.Float32BufferAttribute([...b0, ...a0, ...r0, ...a1, ...b1, ...r1], 3));
  hipGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [
        0, 0, southW / 2.8, 0, southW / 5.6, ridgeH / 1.8,
        0, 0, northW / 2.8, 0, northW / 5.6, ridgeH / 1.8,
      ],
      2
    )
  );
  hipGeo.computeVertexNormals();
  const hipMesh = new THREE.Mesh(hipGeo, roofMat);
  hipMesh.castShadow = true;
  hipMesh.receiveShadow = true;
  group.add(hipMesh);

  for (const [pA, pB] of [[r0, r1], [r0, a0], [r0, b0], [r1, a1], [r1, b1]]) {
    addBeam3D(group, pA, pB, 0.12, 0.12, materials.c08GutterRed);
  }

  // Exact 4-corner flat dark timber soffit inset 0.08 m toward centroid
  const cx = (cA0[0] + cA1[0] + cB0[0] + cB1[0]) * 0.25;
  const cz = (cA0[1] + cA1[1] + cB0[1] + cB1[1]) * 0.25;
  const inset = (p) => {
    const dx = cx - p[0];
    const dz = cz - p[1];
    const l = Math.hypot(dx, dz) || 1;
    return [p[0] + (dx / l) * 0.08, eaveY - 0.15, p[1] + (dz / l) * 0.08];
  };
  const sA0 = inset(cA0);
  const sA1 = inset(cA1);
  const sB0 = inset(cB0);
  const sB1 = inset(cB1);
  const soffitGeo = new THREE.BufferGeometry();
  soffitGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute([...sA0, ...sB0, ...sB1, ...sA0, ...sB1, ...sA1], 3)
  );
  soffitGeo.computeVertexNormals();
  const soffitMat = materials.darkTimber.clone();
  soffitMat.side = THREE.DoubleSide;
  const soffitMesh = new THREE.Mesh(soffitGeo, soffitMat);
  soffitMesh.receiveShadow = true;
  group.add(soffitMesh);

  // Modest stone chimney on rear East slope
  const rMid = lerp2(r0XZ, r1XZ, 0.52);
  const eastMid = lerp2(cB0, cB1, 0.52);
  const eDirLen = dist2(rMid, eastMid) || 1;
  const chX = rMid[0] + ((eastMid[0] - rMid[0]) / eDirLen) * 2.1;
  const chZ = rMid[1] + ((eastMid[1] - rMid[1]) / eDirLen) * 2.1;
  const ch = new THREE.Group();
  ch.position.set(chX, eaveY + ridgeH * 0.55, chZ);
  ch.rotation.y = Math.atan2(-(cA1[1] - cA0[1]), cA1[0] - cA0[0]);
  addBox(ch, 0.68, 1.55, 0.58, materials.c08PlinthStone, 0, 0.55, 0, true);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.30, 4), materials.c08GutterRed);
  cap.rotation.y = Math.PI / 4;
  cap.position.y = 1.46;
  cap.castShadow = true;
  ch.add(cap);
  group.add(ch);
}

/**
 * Casa C-08 (C/ Única, nº 23, año 1894, ref. 0368604YN4060N):
 * - 3-story Aragonese manor (part3 + unified attic part4) with rough grey-ochre tirolesa stucco,
 *   alternating terracotta-red & cream quoins, twin sgraffito friezes, arched limestone portal "23",
 *   barred ground window, four dusty-blue French balconies with belly-bowed railings, white top trims,
 *   sculpted stone corbels, and hipped clay-tile roof (no aerial electric cables).
 * - Adjoining 2-story yellow-ochre plastered barn-door annex (part1A) with heavy timber lintel,
 *   deeply recessed rustic barn door, square upper window, Z-shaped grey downspout, and clay tile roof
 *   with Velux skylight.
 * - Unplastered grey rubble-stone barn (part1B) and rear 2-story wing (part2) with losa roofs.
 */
export function buildHouseC08(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  let buildingMaxY = -Infinity;
  const lanternRefs = [];
  const walkSurfaces = [];

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));

  const roughStuccoMat = new THREE.MeshStandardMaterial({
    map: materials.c08RoughStucco.map,
    bumpMap: materials.c08RoughStucco.bumpMap,
    bumpScale: 0.12,
    roughness: 0.94,
    metalness: 0.0,
    side: THREE.DoubleSide,
  });
  const darkRubbleStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c08DarkRubbleStone.map,
    bumpMap: materials.c08DarkRubbleStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.93,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const clayRoofMat = createRoofMaterial(materials.c08ClayRoof, 1.0, 1.0);
  clayRoofMat.side = THREE.DoubleSide;
  const losaRoofMat = createRoofMaterial(materials.c27LosaRoof, 1.0, 1.0);
  losaRoofMat.side = THREE.DoubleSide;

  const registerFace = (wallKey, p1, p2, yBot, yTop, decGroup, isMain = false, labelOverride = null) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / (edgeLen || 1);
    const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const wGeo = buildWallQuad(p1, p2, yBot, yTop, 3.4, false);
    const mesh = new THREE.Mesh(
      wGeo,
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
    );
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, yTop, 3.4, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.05, 0, nz * 0.05);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const info = {
      wallKey,
      label: labelOverride || getCardinalLabel(nx, nz, edgeLen),
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: yTop - (midGroundY - 0.15),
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
    return info;
  };

  // =========================================================================
  // 1. MAIN 3-STORY ARAGONESE MANOR (part3 + unified attic part4)
  // =========================================================================
  const yMainEave = 19.35; // ~0.42 m higher than C-14 (18.93 m)
  const yFrieze1 = 13.05;
  const yFrieze2 = 16.10;
  const yAnnexEave = 15.05;

  if (part3) {
    const ext3 = part3.exterior;
    const minG3 = Math.min(...ext3.map(([x, z]) => getElevation(x, z)));
    const base3 = minG3 - 3.6;
    buildingMaxY = Math.max(buildingMaxY, yMainEave + 2.8);
    registerCollisionPoly(collisionPolys, b.id, part3);

    for (let i = 0; i < ext3.length; i++) {
      const p1 = ext3[i];
      const p2 = ext3[(i + 1) % ext3.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      addWallQuadRange(group, p1, p2, base3, base3, yMainEave, yMainEave, roughStuccoMat, 3.6, 3.4);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey: `${part3.id}_e${i}`, isFacadeDetail: true, isMainDetail: i === 8 };

      // Subtle shuttered windows on exposed rear/side walls (e14 East, e15 East, e2 South)
      if (i === 14) {
        addSecondaryShutteredWindow(decGroup, p1, p2, 0.30, 14.55, 0.88, 1.24, materials, getElevation);
        addSecondaryShutteredWindow(decGroup, p1, p2, 0.68, 14.55, 0.88, 1.24, materials, getElevation);
        addSecondaryShutteredWindow(decGroup, p1, p2, 0.30, 17.55, 0.82, 1.08, materials, getElevation);
        addSecondaryShutteredWindow(decGroup, p1, p2, 0.68, 17.55, 0.82, 1.08, materials, getElevation);
      } else if (i === 15) {
        addSecondaryShutteredWindow(decGroup, p1, p2, 0.50, 14.55, 0.80, 1.15, materials, getElevation);
      } else if (i === 2) {
        addSecondaryShutteredWindow(decGroup, p1, p2, 0.50, 17.55, 0.78, 1.05, materials, getElevation);
      }

      group.add(decGroup);
      registerFace(
        `${part3.id}_e${i}`,
        p1,
        p2,
        base3,
        yMainEave,
        decGroup,
        i === 8,
        i === 8 ? 'Fachada principal Oeste (C/ Única, nº 23) · 8,6 m' : null
      );
    }

    // Alternating red & cream quoins wrapping NW corner [29.78,-15.13] and SW corner [26.93,-7.04]
    const nwPt = ext3[9]; // [29.78, -15.13]
    const swPt = ext3[8]; // [26.93, -7.04]
    const nEnd = ext3[10]; // [32.92, -14.17]
    const sEnd = ext3[7]; // [27.93, -6.78]
    const unit2 = (from, to) => {
      const dx = to[0] - from[0];
      const dz = to[1] - from[1];
      const l = Math.hypot(dx, dz) || 1;
      return [dx / l, dz / l];
    };
    addAlternatingQuoins(group, nwPt, unit2(nwPt, nEnd), unit2(nwPt, swPt), 10.60, 19.00, materials.c08QuoinRed, materials.c08QuoinCream);
    addAlternatingQuoins(group, swPt, unit2(swPt, nwPt), unit2(swPt, sEnd), yAnnexEave, 19.00, materials.c08QuoinRed, materials.c08QuoinCream);

    // Helper adding continuous horizontal sgraffito friezes with meter-scaled repeat
    const addFriezeBand = (placer, len, y, matSrc, zOff = 0.025) => {
      const fMat = matSrc.clone();
      fMat.map = matSrc.map.clone();
      fMat.map.repeat.set(len / 2.2, 1);
      fMat.map.needsUpdate = true;
      const fh = placer.placeOnFacade(0.5, y, zOff);
      addBox(fh, len + 0.04, 0.28, 0.05, fMat, 0, 0, 0, false, true);
      return fh;
    };

    // --- NORTH SHORT STREET-JUTTING FACE e9 ([29.78,-15.13] -> [32.92,-14.17]) ---
    const e9p1 = ext3[9];
    const e9p2 = ext3[10];
    const e9Len = Math.hypot(e9p2[0] - e9p1[0], e9p2[1] - e9p1[1]);
    const e9Placer = createFacadePlacer(e9p1, e9p2, (e9p2[1] - e9p1[1]) / e9Len, -(e9p2[0] - e9p1[0]) / e9Len, getElevation);
    const e9Dec = wallsMap.get(`${part3.id}_e9`).decGroup;
    const e9G = e9Placer.groundAtS(0.5);
    const e9PlinthH = e9G + 0.85 - base3;
    const e9Plinth = e9Placer.placeOnFacade(0.5, base3 + e9PlinthH * 0.5, 0.02);
    addBox(e9Plinth, e9Len + 0.04, e9PlinthH, 0.05, materials.c08PlinthStone, 0, 0, 0, false, true);
    e9Dec.add(e9Plinth);
    e9Dec.add(addFriezeBand(e9Placer, e9Len, yFrieze1, materials.c08Frieze1));
    e9Dec.add(addFriezeBand(e9Placer, e9Len, yFrieze2, materials.c08Frieze2));
    // 4 sculpted stone corbels + terracotta gutter (trimmed West of C-14's upper corner gap)
    for (let k = 0; k < 4; k++) {
      const ch = e9Placer.placeOnFacade((k + 0.5) / 4, yMainEave - 0.30, 0.0);
      addStoneEaveCorbel(ch, 0, 0, 0, materials.c08CorbelStone);
      e9Dec.add(ch);
    }
    const e9GutLen = e9Len + 0.44;
    const e9Gut = e9Placer.placeOnFacade(0.5 + 0.25 / e9Len, yMainEave - 0.14, 0.36);
    addBox(e9Gut, e9GutLen, 0.10, 0.12, materials.c08GutterRed, 0, 0, 0, true);
    e9Dec.add(e9Gut);

    // --- MAIN WEST STREET FACADE e8 ([26.93,-7.04] -> [29.78,-15.13], s=0 NW/LEFT, s=1 SW/RIGHT) ---
    const e8p1 = ext3[8];
    const e8p2 = ext3[9];
    const e8Len = Math.hypot(e8p2[0] - e8p1[0], e8p2[1] - e8p1[1]);
    const e8nx = (e8p2[1] - e8p1[1]) / e8Len;
    const e8nz = -(e8p2[0] - e8p1[0]) / e8Len;
    const e8Placer = createFacadePlacer(e8p1, e8p2, e8nx, e8nz, getElevation);
    const e8Dec = wallsMap.get(`${part3.id}_e8`).decGroup;

    // Low buff cut-stone plinth sloping along street grade (continuous stucco wall, no exposed stone patch)
    const e8GN = e8Placer.groundAtS(0.0);
    const e8GS = e8Placer.groundAtS(1.0);
    const plinthN = e8GN + 0.85;
    const plinthS = e8GS + 0.85;
    const p8A = [e8p1[0] + e8nx * 0.025, e8p1[1] + e8nz * 0.025];
    const p8B = [e8p2[0] + e8nx * 0.025, e8p2[1] + e8nz * 0.025];
    addWallQuadRange(e8Dec, p8A, p8B, base3, base3, plinthS, plinthN, materials.c08PlinthStone, 3.0, 2.0);

    // Two full-width ornate sgraffito horizontal frieze bands
    e8Dec.add(addFriezeBand(e8Placer, e8Len, yFrieze1, materials.c08Frieze1));
    e8Dec.add(addFriezeBand(e8Placer, e8Len, yFrieze2, materials.c08Frieze2));

    // Ground floor left bay (s=0.28): deeply recessed tall barred rectangular window + apron
    const gwH = e8Placer.placeOnFacade(0.28, 11.55, 0.02);
    const gwW = 0.86;
    const gwHt = 1.48;
    const gjW = 0.14;
    addBox(gwH, gwW + gjW * 2, gjW, 0.16, materials.c08TrimOchre, 0, gwHt * 0.5 + gjW * 0.5, 0.06, true);
    addBox(gwH, gjW, gwHt, 0.16, materials.c08TrimOchre, -gwW * 0.5 - gjW * 0.5, 0, 0.06, true);
    addBox(gwH, gjW, gwHt, 0.16, materials.c08TrimOchre, gwW * 0.5 + gjW * 0.5, 0, 0.06, true);
    addBox(gwH, gwW + gjW * 2 + 0.06, 0.11, 0.20, materials.c08TrimOchre, 0, -gwHt * 0.5 - 0.05, 0.08, true);
    // Recessed apron panel below sill
    addBox(gwH, 0.86, 0.62, 0.04, materials.c08TrimOchre, 0, -gwHt * 0.5 - 0.40, 0.02);
    addBox(gwH, 0.66, 0.44, 0.03, materials.c08PlinthStone, 0, -gwHt * 0.5 - 0.40, 0.035);
    // Weathered wood shutter behind 4x3 black wrought-iron security grille bars
    addBox(gwH, gwW, gwHt, 0.05, materials.c08PortalWood, 0, 0, 0.025);
    for (let v = 0; v < 4; v++) {
      const bx = ((v + 0.5) / 4 - 0.5) * (gwW - 0.08);
      addBox(gwH, 0.022, gwHt - 0.04, 0.022, materials.iron, bx, 0, 0.09, true);
    }
    for (let hz = 0; hz < 3; hz++) {
      const by = ((hz + 0.5) / 3 - 0.5) * (gwHt - 0.16);
      addBox(gwH, gwW - 0.04, 0.022, 0.022, materials.iron, 0, by, 0.09, true);
    }
    e8Dec.add(gwH);

    // Ground floor right bay (s=0.84): semicircular arched limestone portal + door + plaque "23"
    const doorG = e8Placer.groundAtS(0.84);
    const pHolder = e8Placer.placeOnFacade(0.84, doorG + 0.04, 0.02);
    const pW = 1.18;
    const pR = pW * 0.5;
    const pSpringH = 1.74;
    // Threshold stone step
    addBox(pHolder, pW + 0.44, 0.12, 0.34, materials.c08PlinthStone, 0, -0.02, 0.12, true, true);
    // Arched silver-grey wooden door
    const dShape = new THREE.Shape();
    dShape.moveTo(-pR, 0);
    dShape.lineTo(pR, 0);
    dShape.lineTo(pR, pSpringH);
    dShape.absarc(0, pSpringH, pR, 0, Math.PI, false);
    dShape.closePath();
    const dGeo = new THREE.ExtrudeGeometry(dShape, { depth: 0.08, bevelEnabled: false, curveSegments: 18 });
    const dPos = dGeo.attributes.position;
    const dUv = dGeo.attributes.uv;
    for (let k = 0; k < dUv.count; k++) {
      dUv.setXY(k, (dPos.getX(k) + pR) / pW, dPos.getY(k) / (pSpringH + pR));
    }
    dUv.needsUpdate = true;
    const doorMesh = new THREE.Mesh(dGeo, materials.c08PortalWood);
    doorMesh.position.z = 0.05;
    pHolder.add(doorMesh);
    // Iron ring knocker
    const knocker = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.012, 6, 12), materials.iron);
    knocker.position.set(0.28, 1.48, 0.145);
    pHolder.add(knocker);
    // Warm weathered limestone arch voussoir surround ring & jambs
    const archOuter = new THREE.Shape();
    archOuter.moveTo(-(pR + 0.24), 0);
    archOuter.lineTo(pR + 0.24, 0);
    archOuter.lineTo(pR + 0.24, pSpringH);
    archOuter.absarc(0, pSpringH, pR + 0.24, 0, Math.PI, false);
    archOuter.closePath();
    const archHole = new THREE.Path();
    archHole.moveTo(-pR, 0);
    archHole.lineTo(pR, 0);
    archHole.lineTo(pR, pSpringH);
    archHole.absarc(0, pSpringH, pR, 0, Math.PI, false);
    archHole.closePath();
    archOuter.holes.push(archHole);
    const archRing = new THREE.Mesh(
      new THREE.ExtrudeGeometry(archOuter, { depth: 0.15, bevelEnabled: false, curveSegments: 18 }),
      materials.c08PortalStone
    );
    archRing.position.z = 0.0;
    archRing.castShadow = true;
    pHolder.add(archRing);
    // Subtle dark mortar radial joints on voussoirs
    for (let v = 0; v <= 6; v++) {
      const ang = (v / 6) * Math.PI;
      const joint = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.25, 0.16), materials.c08CorbelStone);
      joint.position.set(Math.cos(ang) * (pR + 0.12), pSpringH + Math.sin(ang) * (pR + 0.12), 0.08);
      joint.rotation.z = ang - Math.PI / 2;
      pHolder.add(joint);
    }
    // White ceramic plaque "6" centered on keystone
    addBox(pHolder, 0.22, 0.17, 0.03, materials.c08Number23, 0, pSpringH + pR + 0.12, 0.165);
    e8Dec.add(pHolder);

    // Middle floor (y=14.55): two tall dusty-blue French balcony windows with ochre surrounds & aprons
    for (const bs of [0.28, 0.84]) {
      const bH = e8Placer.placeOnFacade(bs, 14.55, 0.02);
      addFrenchBalconyWindow(bH, 1.04, 2.02, materials.c08TrimOchre, true, 0.78, materials);
      e8Dec.add(bH);
    }

    // Top floor (y=17.55): two shorter French balcony windows with bright cream-white surrounds
    for (const bs of [0.28, 0.84]) {
      const tH = e8Placer.placeOnFacade(bs, 17.55, 0.02);
      addFrenchBalconyWindow(tH, 0.94, 1.52, materials.c08TrimWhite, false, 0.60, materials);
      e8Dec.add(tH);
    }

    // Eaves: 10 sculpted stepped grey-stone corbels + terracotta gutter + full-height grey downspout
    for (let k = 0; k < 10; k++) {
      const ch = e8Placer.placeOnFacade((k + 0.5) / 10, yMainEave - 0.30, 0.0);
      addStoneEaveCorbel(ch, 0, 0, 0, materials.c08CorbelStone);
      e8Dec.add(ch);
    }
    const e8Gut = e8Placer.placeOnFacade(0.5, yMainEave - 0.14, 0.50);
    addBox(e8Gut, e8Len + 0.85, 0.10, 0.12, materials.c08GutterRed, 0, 0, 0, true);
    e8Dec.add(e8Gut);

    const e8Ds = e8Placer.placeOnFacade(0.08, (e8GN + yMainEave - 0.18) * 0.5, 0.08);
    const e8PipeH = yMainEave - e8GN;
    const e8Pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, e8PipeH, 10), materials.c08DownspoutGrey);
    e8Pipe.castShadow = true;
    e8Ds.add(e8Pipe);
    const e8Elb = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.36), materials.c08DownspoutGrey);
    e8Elb.position.set(0, e8PipeH * 0.5 - 0.04, 0.18);
    e8Ds.add(e8Elb);
    for (const fy of [-0.30, 0.0, 0.30]) {
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.06, 10), materials.iron);
      strap.position.y = e8PipeH * fy;
      e8Ds.add(strap);
    }
    e8Dec.add(e8Ds);

    // Tight 4-corner hipped clay-tile roof aligned to C-08's actual walls (no overlap onto C-14 or plaza barn)
    const polyCx = ext3.reduce((s, p) => s + p[0], 0) / ext3.length;
    const polyCz = ext3.reduce((s, p) => s + p[1], 0) / ext3.length;
    const tangentLine = (pA, pB, outOffset) => {
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const len = Math.hypot(dx, dz) || 1;
      let nx = -dz / len;
      let nz = dx / len;
      if ((pA[0] - polyCx) * nx + (pA[1] - polyCz) * nz < 0) {
        nx = -nx;
        nz = -nz;
      }
      const c = Math.max(...ext3.map((p) => p[0] * nx + p[1] * nz)) + outOffset;
      return [nx, nz, c];
    };
    const intersectLines = (L1, L2) => {
      const det = L1[0] * L2[1] - L2[0] * L1[1];
      return [
        (L1[2] * L2[1] - L2[2] * L1[1]) / det,
        (L1[0] * L2[2] - L2[0] * L1[2]) / det,
      ];
    };
    const LN = tangentLine(ext3[9], ext3[14], 0.34);
    const LW = tangentLine(ext3[8], ext3[9], 0.50);
    const LE = tangentLine(ext3[14], ext3[0], 0.42);
    const LS = tangentLine(ext3[6], ext3[0], 0.36);
    addHippedClayRoof(
      group,
      {
        a0: intersectLines(LW, LS), // SW
        a1: intersectLines(LW, LN), // NW
        b0: intersectLines(LE, LS), // SE
        b1: intersectLines(LE, LN), // NE
      },
      yMainEave,
      2.45,
      clayRoofMat,
      materials
    );
  }
  void part4; // Unified into part3's 3-story envelope & roof

  // =========================================================================
  // 2. TWO-PART part1: STONE/YELLOW ANNEX + COBERTIZO (1A) & PLAZA BARN (1B)
  // =========================================================================
  if (part1) {
    const minG1 = Math.min(...part1.exterior.map(([x, z]) => getElevation(x, z)));
    const base1 = minG1 - 3.6;

    // --- 2A) ANNEX BLOCK 1A-NORTH (ONLY NORTH WALL YELLOW; LATERAL & GABLE IN STONE) ---
    const aSW = [23.16, -2.37];
    const aNW = [24.40, -7.47];
    const aNE = [26.93, -7.04];
    const aEastMid = [27.93, -6.78];
    const aSE = [27.16, -3.64];
    const lerp2 = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const aWmid = lerp2(aNW, aSW, 0.59);    // [23.668, -4.461] — 3.10 m south of aNW
    const aEmid = aSE;                      // [27.16, -3.64] — parallel to e6
    const aWridge = lerp2(aNW, aSW, 0.42);  // [23.88, -5.33] — 2.20 m south of aNW
    const aEridge = lerp2(aEastMid, aSE, 0.71);
    const yAnnexStoneTop = 12.50;
    const yAnnexRidge = 16.45;
    const yAnnexSouthEave = 15.80;
    const yLanding = 12.65;
    buildingMaxY = Math.max(buildingMaxY, yAnnexRidge + 0.5);

    // ONLY the North front wall (aNW -> aNE) has yellow plaster above the barn door stone base
    addWallQuadRange(group, aNW, aNE, base1, base1, yAnnexStoneTop, yAnnexStoneTop, darkRubbleStoneMat, 3.2, 3.0);
    addWallQuadRange(
      group,
      aNW,
      aNE,
      yAnnexStoneTop,
      yAnnexStoneTop,
      yAnnexEave,
      yAnnexEave,
      materials.c08YellowPlaster,
      3.8,
      3.4
    );

    // West lateral wall facing the plaza (aWmid -> aNW): 100% grey rubble stone to asymmetric gable peak
    addWallQuadRange(group, aWmid, aWridge, base1, base1, yAnnexSouthEave, yAnnexRidge, darkRubbleStoneMat, 3.2, 3.0);
    addWallQuadRange(group, aWridge, aNW, base1, base1, yAnnexRidge, yAnnexEave, darkRubbleStoneMat, 3.2, 3.0);

    // East & South closing walls of Block 1A-North in grey rubble stone
    addWallQuadRange(group, aNE, aEastMid, base1, base1, yAnnexEave, yAnnexEave, darkRubbleStoneMat, 3.2, 3.0);
    addWallQuadRange(group, aEastMid, aEridge, base1, base1, yAnnexEave, yAnnexRidge, darkRubbleStoneMat, 3.2, 3.0);
    addWallQuadRange(group, aEridge, aEmid, base1, base1, yAnnexRidge, yAnnexSouthEave, darkRubbleStoneMat, 3.2, 3.0);
    addWallQuadRange(group, aEmid, aWmid, base1, base1, yAnnexSouthEave, yAnnexSouthEave, darkRubbleStoneMat, 3.2, 3.0);

    // North front face e8 ([24.40,-7.47] -> [26.93,-7.04], s=0 East/LEFT against part3, s=1 West/RIGHT)
    const anLen = Math.hypot(aNE[0] - aNW[0], aNE[1] - aNW[1]);
    const anNx = (aNE[1] - aNW[1]) / anLen;
    const anNz = -(aNE[0] - aNW[0]) / anLen;
    const anPlacer = createFacadePlacer(aNW, aNE, anNx, anNz, getElevation);
    const anDec = new THREE.Group();
    anDec.userData = { buildingId: b.id, wallKey: `${part1.id}_annex_n`, isFacadeDetail: true, isMainDetail: false };

    // Exposed rough stone outer pier on right corner (s=0.80..1.00) + narrow left reveal pier
    const anG = anPlacer.groundAtS(0.5);
    const rightPier = anPlacer.placeOnFacade(0.90, (base1 + 12.55) * 0.5, 0.08);
    addBox(rightPier, 0.54, 12.55 - base1, 0.16, darkRubbleStoneMat, 0, 0, 0, true, true);
    anDec.add(rightPier);
    const leftPier = anPlacer.placeOnFacade(0.04, (base1 + 12.55) * 0.5, 0.08);
    addBox(leftPier, 0.24, 12.55 - base1, 0.16, darkRubbleStoneMat, 0, 0, 0, true, true);
    anDec.add(leftPier);

    // Thick rough weathered timber lintel beam + deeply recessed rustic barn door
    const lH = anPlacer.placeOnFacade(0.44, 12.48, 0.10);
    addBox(lH, 2.26, 0.22, 0.20, materials.darkTimber, 0, 0, 0, true);
    anDec.add(lH);
    const bdH = anPlacer.placeOnFacade(0.44, anG - 0.04 + 1.075, 0.025);
    addBox(bdH, 1.90, 2.15, 0.05, materials.c08AnnexBarnDoor, 0, 0, 0, true, true);
    anDec.add(bdH);

    // Small square dark-wood shuttered window centered on yellow upper plaster
    const sqH = anPlacer.placeOnFacade(0.44, 13.95, 0.02);
    addBox(sqH, 0.62, 0.62, 0.08, materials.darkTimber, 0, 0, 0.02, true);
    addBox(sqH, 0.48, 0.48, 0.06, materials.c08AnnexBarnDoor, 0, 0, 0.042);
    anDec.add(sqH);

    // Z-shaped diagonal grey metal downspout across yellow plaster down right stone pier
    const pTop = anPlacer.placeOnFacade(0.04, 14.95, 0.09).position;
    const pMid1 = anPlacer.placeOnFacade(0.04, 13.35, 0.09).position;
    const pMid2 = anPlacer.placeOnFacade(0.92, 12.52, 0.19).position;
    const pBot = anPlacer.placeOnFacade(0.92, 10.00, 0.19).position;
    addBeam3D(group, [pTop.x, pTop.y, pTop.z], [pMid1.x, pMid1.y, pMid1.z], 0.09, 0.09, materials.c08DownspoutGrey);
    addBeam3D(group, [pMid1.x, pMid1.y, pMid1.z], [pMid2.x, pMid2.y, pMid2.z], 0.09, 0.09, materials.c08DownspoutGrey);
    addBeam3D(group, [pMid2.x, pMid2.y, pMid2.z], [pBot.x, pBot.y, pBot.z], 0.09, 0.09, materials.c08DownspoutGrey);

    // Terracotta gutter + 4 wooden rafter ends under North eave
    const anGut = anPlacer.placeOnFacade(0.5, yAnnexEave - 0.12, 0.44);
    addBox(anGut, anLen + 0.36, 0.09, 0.11, materials.c08GutterRed, 0, 0, 0, true);
    anDec.add(anGut);
    for (let k = 0; k < 4; k++) {
      const rh = anPlacer.placeOnFacade((k + 0.5) / 4, yAnnexEave - 0.20, 0.21);
      addBox(rh, 0.11, 0.12, 0.42, materials.darkTimber, 0, 0, 0, true);
      anDec.add(rh);
    }
    group.add(anDec);
    registerFace(`${part1.id}_annex_n`, aNW, aNE, anG - 0.15, yAnnexEave, anDec, false, 'Anexo ocre (Portón pajar) · 2,6 m');

    // West lateral stone face details (aWmid -> aNW, s=0 NW/LEFT, s=1 SW/RIGHT)
    const wLen = Math.hypot(aNW[0] - aWmid[0], aNW[1] - aWmid[1]);
    const wNx = (aNW[1] - aWmid[1]) / wLen;
    const wNz = -(aNW[0] - aWmid[0]) / wLen;
    const wPlacer = createFacadePlacer(aWmid, aNW, wNx, wNz, getElevation);
    const wDec = new THREE.Group();
    wDec.userData = { buildingId: b.id, wallKey: `${part1.id}_annex_w`, isFacadeDetail: true, isMainDetail: false };
    // Small stone-framed recessed square opening high on the stone gable wall
    const wOp = wPlacer.placeOnFacade(0.72, 14.30, 0.02);
    addBox(wOp, 0.36, 0.36, 0.05, materials.belfryDark, 0, 0, 0.02);
    addBox(wOp, 0.58, 0.12, 0.12, materials.c08CorbelStone, 0, 0.24, 0.04, true);
    addBox(wOp, 0.52, 0.10, 0.12, materials.c08CorbelStone, 0, -0.23, 0.04, true);
    addBox(wOp, 0.10, 0.36, 0.10, materials.c08CorbelStone, -0.23, 0, 0.04, true);
    addBox(wOp, 0.10, 0.36, 0.10, materials.c08CorbelStone, 0.23, 0, 0.04, true);
    wDec.add(wOp);
    // Vertical grey metal downspout at right edge (s=0.96) draining the cobertizo gutter (zero cables)
    const yCobEave = 15.22;
    const yCobRidge = 16.05;
    const wDsG = wPlacer.groundAtS(0.96);
    const wDsH = yCobEave - wDsG;
    const wDs = wPlacer.placeOnFacade(0.96, wDsG + wDsH * 0.5, 0.09);
    const wPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, wDsH, 10), materials.c08DownspoutGrey);
    wPipe.castShadow = true;
    wDs.add(wPipe);
    const wElb = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.11, 0.36), materials.c08DownspoutGrey);
    wElb.position.set(0, wDsH * 0.5 - 0.04, 0.18);
    wDs.add(wElb);
    for (const fy of [-0.30, 0.0, 0.30]) {
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.05, 10), materials.iron);
      strap.position.y = wDsH * fy;
      wDs.add(strap);
    }
    wDec.add(wDs);
    group.add(wDec);
    registerFace(`${part1.id}_annex_w`, aWmid, aNW, wDsG - 0.15, yAnnexRidge, wDec, false, 'Lateral piedra anexo · 3,1 m');

    // Asymmetric gable clay-tile roof over Block 1A-North (E-W ridge) + overhanging West timber gable soffit
    const ovN = [anNx * 0.42, anNz * 0.42];
    const ovW = [wNx * 0.36, wNz * 0.36];
    const rNW = [aNW[0] + ovN[0] + ovW[0], yAnnexEave - 0.14, aNW[1] + ovN[1] + ovW[1]];
    const rNE = [aNE[0] + ovN[0] + 0.05, yAnnexEave - 0.14, aNE[1] + ovN[1]];
    const rWridge = [aWridge[0] + ovW[0], yAnnexRidge + 0.04, aWridge[1] + ovW[1]];
    const rEridge = [aEridge[0] + 0.08, yAnnexRidge + 0.04, aEridge[1]];
    const rWmid = [aWmid[0] + ovW[0], yAnnexSouthEave - 0.05, aWmid[1] + ovW[1]];
    const rEmid = [aEmid[0] + 0.08, yAnnexSouthEave - 0.05, aEmid[1]];
    addRoofQuad(group, rNW, rNE, rEridge, rWridge, clayRoofMat, 2.4, 2.4);
    addRoofQuad(group, rWmid, rEmid, rEridge, rWridge, clayRoofMat, 2.4, 2.4);
    addBeam3D(group, rWridge, rEridge, 0.13, 0.13, materials.c08GutterRed);
    // Dark timber bargeboards & plank soffit underside along overhanging West gable
    addBeam3D(group, rNW, rWridge, 0.10, 0.13, materials.darkTimber);
    addBeam3D(group, rWridge, rWmid, 0.10, 0.13, materials.darkTimber);
    const sNW = [aNW[0] + ovN[0], yAnnexEave - 0.19, aNW[1] + ovN[1]];
    const sWr = [aWridge[0], yAnnexRidge - 0.02, aWridge[1]];
    const sWm = [aWmid[0], yAnnexSouthEave - 0.10, aWmid[1]];
    addRoofQuad(group, [rNW[0], rNW[1] - 0.05, rNW[2]], sNW, sWr, [rWridge[0], rWridge[1] - 0.05, rWridge[2]], materials.darkTimber, 1.8, 1.8);
    addRoofQuad(group, [rWmid[0], rWmid[1] - 0.05, rWmid[2]], sWm, sWr, [rWridge[0], rWridge[1] - 0.05, rWridge[2]], materials.darkTimber, 1.8, 1.8);

    // Blue-grey Velux skylight on North clay-tile slope (flush & parallel to slope)
    const skU = 0.68; // closer to NE/part3 (LEFT from street)
    const skV = 0.48;
    const skL = [rNW[0] + (rNE[0] - rNW[0]) * skU, rNW[1] + (rNE[1] - rNW[1]) * skU, rNW[2] + (rNE[2] - rNW[2]) * skU];
    const skB = [rWridge[0] + (rEridge[0] - rWridge[0]) * skU, rWridge[1] + (rEridge[1] - rWridge[1]) * skU, rWridge[2] + (rEridge[2] - rWridge[2]) * skU];
    const skPos = [skL[0] + (skB[0] - skL[0]) * skV, skL[1] + (skB[1] - skL[1]) * skV + 0.05, skL[2] + (skB[2] - skL[2]) * skV];
    const skGrp = new THREE.Group();
    skGrp.position.set(skPos[0], skPos[1], skPos[2]);
    const slopeDist = Math.hypot(skB[0] - skL[0], skB[2] - skL[2]);
    skGrp.rotation.order = 'YXZ';
    skGrp.rotation.set(Math.atan2(skB[1] - skL[1], slopeDist), anPlacer.fYaw, 0, 'YXZ');
    addBox(skGrp, 0.58, 0.07, 0.72, materials.iron, 0, 0, 0, true);
    addBox(
      skGrp,
      0.46,
      0.06,
      0.60,
      new THREE.MeshStandardMaterial({ color: 0x6b8eb0, roughness: 0.25, metalness: 0.20 }),
      0,
      0.015,
      0
    );
    group.add(skGrp);

    // --- 2A-SOUTH: OPEN COVERED COBERTIZO (NO BACK WALL; DOOR ON RIGHT WALL; PERPENDICULAR N-S GABLE ROOF) ---
    const bNE = [27.88, -1.44];
    const platEndS = [26.80, -1.65];
    // Open stone landing floor connecting smoothly to the stairs (everything above yLanding stays OPEN to part3/part2)
    const platShape = new THREE.Shape();
    platShape.moveTo(aSW[0], -aSW[1]);
    platShape.lineTo(aWmid[0], -aWmid[1]);
    platShape.lineTo(aSE[0], -aSE[1]);
    platShape.lineTo(platEndS[0], -platEndS[1]);
    platShape.closePath();
    const platGeo = new THREE.ExtrudeGeometry(platShape, { depth: yLanding - base1 - 0.06, bevelEnabled: false });
    platGeo.rotateX(-Math.PI / 2);
    const platMesh = new THREE.Mesh(platGeo, darkRubbleStoneMat);
    platMesh.position.y = base1;
    platMesh.receiveShadow = true;
    group.add(platMesh);
    const capGeo = new THREE.ExtrudeGeometry(platShape, { depth: 0.06, bevelEnabled: false });
    capGeo.rotateX(-Math.PI / 2);
    const capMesh = new THREE.Mesh(capGeo, materials.c08PlinthStone);
    capMesh.position.y = yLanding - 0.06;
    capMesh.receiveShadow = true;
    group.add(capMesh);

    // Tall rustic wooden door on the RIGHT-HAND wall (part1B North wall aSW -> bNE, facing NORTH into the porch)
    const prLen = Math.hypot(bNE[0] - aSW[0], bNE[1] - aSW[1]);
    const prNx = (bNE[1] - aSW[1]) / prLen;
    const prNz = -(bNE[0] - aSW[0]) / prLen;
    const prPlacer = createFacadePlacer(aSW, bNE, prNx, prNz, getElevation);
    const prDec = new THREE.Group();
    const pdW = 1.22;
    const pdH = 2.02;
    const cdH = prPlacer.placeOnFacade(0.74, yLanding + pdH * 0.5, 0.02);
    addBox(cdH, pdW + 0.16, pdH + 0.08, 0.10, materials.belfryDark, 0, 0, 0.01);
    addBox(cdH, pdW, pdH, 0.06, materials.c08AnnexBarnDoor, 0, 0, 0.045, true, true);
    addBox(cdH, 0.026, pdH - 0.04, 0.02, materials.belfryDark, 0, 0, 0.075);
    addBox(cdH, 1.46, 0.16, 0.16, materials.darkTimber, 0, pdH * 0.5 + 0.08, 0.055, true);
    addBox(cdH, 0.10, pdH, 0.12, materials.darkTimber, -pdW * 0.5 - 0.05, 0, 0.045, true);
    addBox(cdH, 0.10, pdH, 0.12, materials.darkTimber, pdW * 0.5 + 0.05, 0, 0.045, true);
    prDec.add(cdH);
    group.add(prDec);

    // Perpendicular 2-slope gable roof over cobertizo (ridge running NORTH-SOUTH, perpendicular to Block 1A-North E-W ridge)
    const cWN = [aWmid[0] + wNx * 0.45, yCobEave, aWmid[1] + wNz * 0.45];
    const cWS = [aSW[0] + wNx * 0.45 - 0.08, yCobEave, aSW[1] + wNz * 0.45 + 0.34];
    const cRN = [cWN[0] - wNx * 1.55, yCobRidge, cWN[2] - wNz * 1.55];
    const cRS = [cWS[0] - wNx * 1.55, yCobRidge, cWS[2] - wNz * 1.55];
    const cEN = [cWN[0] - wNx * 3.10, yCobEave, cWN[2] - wNz * 3.10];
    const cES = [cWS[0] - wNx * 3.10, yCobEave, cWS[2] - wNz * 3.10];
    // Both clay-tile slopes + terracotta N-S ridge cap
    addRoofQuad(group, cWS, cWN, cRN, cRS, clayRoofMat, 2.2, 2.2);
    addRoofQuad(group, cEN, cES, cRS, cRN, clayRoofMat, 2.2, 2.2);
    addBeam3D(group, cRN, cRS, 0.14, 0.14, materials.c08GutterRed);
    // Matching inverted-V dark timber plank soffit underside (0.06 m below tiles)
    addRoofQuad(
      group,
      [cWS[0], cWS[1] - 0.06, cWS[2]],
      [cWN[0], cWN[1] - 0.06, cWN[2]],
      [cRN[0], cRN[1] - 0.06, cRN[2]],
      [cRS[0], cRS[1] - 0.06, cRS[2]],
      materials.darkTimber,
      1.8,
      1.8
    );
    addRoofQuad(
      group,
      [cEN[0], cEN[1] - 0.06, cEN[2]],
      [cES[0], cES[1] - 0.06, cES[2]],
      [cRS[0], cRS[1] - 0.06, cRS[2]],
      [cRN[0], cRN[1] - 0.06, cRN[2]],
      materials.darkTimber,
      1.8,
      1.8
    );
    // Exposed carpentry: central N-S ridge beam, front & rear N-S tie beams, and 5 pairs of sloped rafters
    addBeam3D(
      group,
      [cRN[0], yCobRidge - 0.14, cRN[2]],
      [cRS[0], yCobRidge - 0.14, cRS[2]],
      0.16,
      0.18,
      materials.darkTimber
    );
    addBeam3D(
      group,
      [cWN[0] - wNx * 0.38, 15.16, cWN[2] - wNz * 0.38],
      [cWS[0] - wNx * 0.38, 15.16, cWS[2] - wNz * 0.38],
      0.18,
      0.20,
      materials.darkTimber
    );
    addBeam3D(
      group,
      [cEN[0] + wNx * 0.38, 15.16, cEN[2] + wNz * 0.38],
      [cES[0] + wNx * 0.38, 15.16, cES[2] + wNz * 0.38],
      0.18,
      0.20,
      materials.darkTimber
    );
    for (let k = 0; k < 5; k++) {
      const rt = (k + 0.35) / 4.7;
      const rR = [cRN[0] + (cRS[0] - cRN[0]) * rt, cRN[1] + (cRS[1] - cRN[1]) * rt - 0.10, cRN[2] + (cRS[2] - cRN[2]) * rt];
      const rW = [cWN[0] + (cWS[0] - cWN[0]) * rt, cWN[1] + (cWS[1] - cWN[1]) * rt - 0.10, cWN[2] + (cWS[2] - cWN[2]) * rt];
      const rE = [cEN[0] + (cES[0] - cEN[0]) * rt, cEN[1] + (cES[1] - cEN[1]) * rt - 0.10, cEN[2] + (cES[2] - cEN[2]) * rt];
      addBeam3D(group, rW, rR, 0.09, 0.11, materials.darkTimber);
      addBeam3D(group, rR, rE, 0.09, 0.11, materials.darkTimber);
    }
    // Terracotta front gutter along West eave feeding the downspout on aWmid
    addBeam3D(group, cWN, cWS, 0.11, 0.10, materials.c08GutterRed);
    // Small stone gable filler triangle on North side where cobertizo ridge meets Block 1A-North wall
    const wF0 = lerp2(aWmid, aSE, 0.06);
    const wF1 = lerp2(aWmid, aSE, 0.56);
    const wFp = lerp2(aWmid, aSE, 0.31);
    const filGeo = new THREE.BufferGeometry();
    filGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [wF0[0], yAnnexSouthEave, wF0[1], wF1[0], yAnnexSouthEave, wF1[1], wFp[0], yCobRidge + 0.02, wFp[1]],
        3
      )
    );
    filGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0.6, 0, 0.3, 0.2], 2));
    filGeo.computeVertexNormals();
    const filMesh = new THREE.Mesh(filGeo, darkRubbleStoneMat);
    filMesh.castShadow = true;
    filMesh.receiveShadow = true;
    group.add(filMesh);

    // --- 2B) UNPLASTERED GREY RUBBLE-STONE BARN (1B) ---
    const barnPoly = [
      [16.77, 6.38],
      [18.89, -3.41],
      [23.16, -2.37],
      bNE,
      [26.12, 7.27],
      [25.53, 7.12],
      [25.16, 7.03],
      [24.99, 8.49],
      [18.31, 6.74],
    ];
    const yStoneBarnEave = 16.95;
    buildingMaxY = Math.max(buildingMaxY, yStoneBarnEave + 3.0);
    for (let i = 0; i < barnPoly.length; i++) {
      addWallQuadRange(
        group,
        barnPoly[i],
        barnPoly[(i + 1) % barnPoly.length],
        base1,
        base1,
        yStoneBarnEave,
        yStoneBarnEave,
        darkRubbleStoneMat,
        3.3,
        3.1
      );
    }

    // North wall e6 ([18.89,-3.41] -> [23.16,-2.37], s=0 East/cobertizo, s=1 West/plaza corner)
    const bN1 = [18.89, -3.41];
    const bN2 = [23.16, -2.37];
    const bnLen = Math.hypot(bN2[0] - bN1[0], bN2[1] - bN1[1]);
    const bnNx = (bN2[1] - bN1[1]) / bnLen;
    const bnNz = -(bN2[0] - bN1[0]) / bnLen;
    const bnPlacer = createFacadePlacer(bN1, bN2, bnNx, bnNz, getElevation);
    const bnDec = new THREE.Group();
    // Small shuttered wood window above middle of stone stairs (pale lintel + weathered grey wood)
    const bwH = bnPlacer.placeOnFacade(0.42, 14.05, 0.02);
    addBox(bwH, 0.92, 0.14, 0.12, materials.c08PlinthStone, 0, 0.49, 0.04, true);
    addBox(bwH, 0.72, 0.88, 0.06, materials.belfryDark, 0, 0, 0.02);
    addBox(bwH, 0.60, 0.76, 0.04, materials.c08PortalWood, 0, 0, 0.04);
    bnDec.add(bwH);

    // Exterior stone staircase (1.85 m wide at top) fanning diagonally at the bottom for car clearance
    const stairW = 1.85;
    const gBot = bnPlacer.groundAtS(0.95);
    const stDirX = (bN1[0] - bN2[0]) / bnLen;
    const stDirZ = (bN1[1] - bN2[1]) / bnLen;
    const stXY = (xAlong, dOut) => [bN2[0] + xAlong * stDirX + dOut * bnNx, bN2[1] + xAlong * stDirZ + dOut * bnNz];
    const stepTreadMat = materials.c08PlinthStone.clone();
    stepTreadMat.side = THREE.DoubleSide;

    const addTrapezoidStep = (parent, A, B, C, D, yBot, yTop, riserMat, treadMat) => {
      const yTreadBot = yTop - 0.06;
      // Masonry riser base (front diagonal face B->C, outer face C->D, wall face A->B)
      addWallQuadRange(parent, B, C, yBot, yBot, yTreadBot, yTreadBot, riserMat, 2.4, 2.0);
      addWallQuadRange(parent, C, D, yBot, yBot, yTreadBot, yTreadBot, riserMat, 2.4, 2.0);
      addWallQuadRange(parent, A, B, yBot, yBot, yTreadBot, yTreadBot, riserMat, 2.4, 2.0);
      // Slight 0.025 m projecting cut-stone tread slab (Bn, Cn shifted forward along stair direction)
      const fx = C[0] - B[0];
      const fz = C[1] - B[1];
      const fl = Math.hypot(fx, fz) || 1;
      let ox = fz / fl;
      let oz = -fx / fl;
      if (ox * stDirX + oz * stDirZ < 0) {
        ox = -ox;
        oz = -oz;
      }
      const nose = 0.025;
      const Bn = [B[0] + ox * nose, B[1] + oz * nose];
      const Cn = [C[0] + ox * nose, C[1] + oz * nose];
      addWallQuadRange(parent, Bn, Cn, yTreadBot, yTreadBot, yTop, yTop, treadMat, 1.8, 0.3);
      addWallQuadRange(parent, Cn, D, yTreadBot, yTreadBot, yTop, yTop, treadMat, 1.8, 0.3);
      addWallQuadRange(parent, A, Bn, yTreadBot, yTreadBot, yTop, yTop, treadMat, 1.8, 0.3);
      addRoofQuad(
        parent,
        [A[0], yTop, A[1]],
        [Bn[0], yTop, Bn[1]],
        [Cn[0], yTop, Cn[1]],
        [D[0], yTop, D[1]],
        treadMat,
        1.8,
        1.8
      );
    };

    // Monotonic front edges: [xWall at d=0, xOut at d=dOut, dOut]
    const stepEdges = [
      [0.96, 0.96, stairW], // Meseta superior (s = 0..0.218)
      [1.28, 1.26, stairW], // Peldaño 1
      [1.60, 1.56, stairW], // Peldaño 2
      [1.94, 1.84, stairW], // Peldaño 3
      [2.30, 2.10, stairW], // Peldaño 4
      [2.70, 2.34, stairW], // Peldaño 5
      [3.14, 2.56, stairW], // Peldaño 6
      [3.58, 2.76, stairW], // Peldaño 7
      [4.02, 2.94, 1.94],   // Peldaño 8 (diagonal exterior)
      [4.46, 3.10, 2.08],   // Peldaño 9 (remate diagonal a cota calle, del pilar a la esquina del pajar)
    ];

    // Top landing (x = 0..0.96, d = 0..1.85)
    addTrapezoidStep(
      bnDec,
      stXY(0, 0),
      stXY(stepEdges[0][0], 0),
      stXY(stepEdges[0][1], stepEdges[0][2]),
      stXY(0, stairW),
      base1,
      yLanding,
      darkRubbleStoneMat,
      stepTreadMat
    );

    // 9 rustic stone steps fanning out to finish diagonally along the street
    const numSteps = 9;
    for (let k = 1; k <= numSteps; k++) {
      const prev = stepEdges[k - 1];
      const cur = stepEdges[k];
      const rusticJit = k >= 5 ? (k % 2 === 0 ? 1 : -1) * 0.008 : 0;
      const topY = (k === numSteps ? gBot + 0.14 : yLanding - (k / numSteps) * (yLanding - gBot)) + rusticJit;
      addTrapezoidStep(
        bnDec,
        stXY(prev[0] - 0.04, 0),
        stXY(cur[0], 0),
        stXY(cur[1], cur[2]),
        stXY(prev[1] - 0.04, prev[2]),
        base1,
        topY,
        darkRubbleStoneMat,
        stepTreadMat
      );
    }

    // Outer rubble-stone parapet wall shortened to sPier = 0.66 to open the diagonal chamfer
    const sPier = 0.66;
    const wallD = 0.32;
    const wallDepthCenter = 1.99;
    const yParTop = yLanding + 0.62;
    const yParBot = gBot + 0.72;
    const parYAtS = (s) => (s <= 0.22 ? yParTop : yParTop - ((s - 0.22) / (sPier - 0.22)) * (yParTop - yParBot));
    const wallSegs = [
      [0.00, 0.22, yParTop, yParTop],
      [0.22, sPier, yParTop, yParBot],
    ];
    for (const [s0, s1, y0, y1] of wallSegs) {
      const p0 = bnPlacer.placeOnFacade(s0, 0, wallDepthCenter).position;
      const p1 = bnPlacer.placeOnFacade(s1, 0, wallDepthCenter).position;
      const wpA = [p0.x, p0.z];
      const wpB = [p1.x, p1.z];
      const ox = bnNx * (wallD * 0.5);
      const oz = bnNz * (wallD * 0.5);
      addWallQuadRange(group, [wpA[0] + ox, wpA[1] + oz], [wpB[0] + ox, wpB[1] + oz], base1, base1, y0, y1, darkRubbleStoneMat, 2.8, 2.4);
      addWallQuadRange(group, [wpB[0] - ox, wpB[1] - oz], [wpA[0] - ox, wpA[1] - oz], base1, base1, y1, y0, darkRubbleStoneMat, 2.8, 2.4);
      // Solid stone top face closing the parapet wall
      addRoofQuad(
        group,
        [wpA[0] - ox, y0, wpA[1] - oz],
        [wpA[0] + ox, y0, wpA[1] + oz],
        [wpB[0] + ox, y1, wpB[1] + oz],
        [wpB[0] - ox, y1, wpB[1] - oz],
        darkRubbleStoneMat,
        1.8,
        1.8
      );
      if (s1 === sPier) {
        addWallQuadRange(group, [wpB[0] - ox, wpB[1] - oz], [wpB[0] + ox, wpB[1] + oz], base1, base1, y1, y1, darkRubbleStoneMat, 2.0, 2.0);
      }
    }
    // Chunky textured stone end pier terminating the parapet at s = 0.66
    const pierBaseH = gBot + 0.54 - base1;
    const endPierBase = bnPlacer.placeOnFacade(sPier, base1 + pierBaseH * 0.5, wallDepthCenter);
    addBox(endPierBase, 0.42, pierBaseH, 0.38, darkRubbleStoneMat, 0, 0, 0, true, true);
    const endPierCap = bnPlacer.placeOnFacade(sPier, gBot + 0.68, wallDepthCenter);
    addBox(endPierCap, 0.40, 0.30, 0.38, materials.c08PlinthStone, 0, 0, 0, true, true);
    bnDec.add(endPierBase, endPierCap);

    // 6 irregular textured coping stones seated 0.08 m into the sloped parapet top
    const copingS = [0.06, 0.17, 0.28, 0.39, 0.50, 0.60];
    for (let ci = 0; ci < copingS.length; ci++) {
      const cs = copingS[ci];
      const cw = ci % 2 === 0 ? 0.50 : 0.46;
      const ch = 0.24;
      const cy = parYAtS(cs) + 0.04;
      const chGrp = bnPlacer.placeOnFacade(cs, cy, wallDepthCenter);
      addBox(chGrp, cw, ch, wallD + 0.02, materials.c08PlinthStone, 0, 0, 0, true, true);
      bnDec.add(chGrp);
    }

    // Split collision polygons keeping the diagonal chamfer, stairs and covered porch landing walkable
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [aWmid, aNW, aNE, aEastMid, aSE],
      holes: [],
    });
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: barnPoly,
      holes: [],
    });
    const pC0 = bnPlacer.placeOnFacade(0.00, 0, 1.98).position;
    const pC1 = bnPlacer.placeOnFacade(0.70, 0, 1.98).position;
    const pC2 = bnPlacer.placeOnFacade(0.70, 0, 2.15).position;
    const pC3 = bnPlacer.placeOnFacade(0.00, 0, 2.15).position;
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        [pC0.x, pC0.z],
        [pC1.x, pC1.z],
        [pC2.x, pC2.z],
        [pC3.x, pC3.z],
      ],
      holes: [],
    }, { jumpable: true });
    const stTx = (bN2[0] - bN1[0]) / bnLen;
    const stTz = (bN2[1] - bN1[1]) / bnLen;
    const stPt = (u, d) => [aSW[0] + u * stTx + d * bnNx, aSW[1] + u * stTz + d * bnNz];
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [stPt(2.65, 0.0), stPt(3.50, 0.0), stPt(3.50, 2.05), stPt(2.65, 2.05)],
      holes: [],
    });

    // Walkable chamfered ramp covering porch landing and diagonally-terminating stone stairs
    walkSurfaces.push(
      makeWalkQuad(
        [
          stPt(2.65, -0.05),
          stPt(-4.52, -0.05),
          stPt(-3.16, 2.12),
          stPt(0.0, 1.92),
          stPt(2.65, 1.92),
        ],
        (wx, wz) => {
          const u = (wx - aSW[0]) * stTx + (wz - aSW[1]) * stTz;
          const xAlong = -u;
          const dOut = (wx - aSW[0]) * bnNx + (wz - aSW[1]) * bnNz;
          if (xAlong <= 0.96) return yLanding;
          const dClamped = Math.max(0, Math.min(2.08, dOut));
          const xBot = 4.46 - (dClamped / 2.08) * (4.46 - 3.10);
          return gBot + Math.max(0, Math.min(1, (xBot - xAlong) / Math.max(0.5, xBot - 0.96))) * (yLanding - gBot);
        }
      )
    );

    group.add(bnDec);
    registerFace(`${part1.id}_barn_n`, bN1, bN2, base1, yStoneBarnEave, bnDec, false, 'Pajar de piedra y escalera · 4,4 m');

    // e5-aligned pitched grey stone losa gable roof over part1B (west gable flush with e5 plaza wall)
    const e5S = [16.77, 6.38];
    const e5N = [18.89, -3.41];
    const e5Len = Math.hypot(e5N[0] - e5S[0], e5N[1] - e5S[1]);
    const bux = -(e5N[1] - e5S[1]) / e5Len; // Eastward ridge vector (+0.977, +0.212)
    const buz = (e5N[0] - e5S[0]) / e5Len;
    const bvx = -buz;                        // Southward along e5 (-0.212, +0.977)
    const bvz = bux;
    const vN = e5N[0] * bvx + e5N[1] * bvz;
    const vS = e5S[0] * bvx + e5S[1] * bvz;
    const bMinV = Math.min(vN, vS);
    const bMaxV = Math.max(vN, vS);
    let bMinU = Infinity, bMaxU = -Infinity;
    for (const [px, pz] of barnPoly) {
      const u = px * bux + pz * buz;
      if (u < bMinU) bMinU = u;
      if (u > bMaxU) bMaxU = u;
    }
    addUnifiedGableRoof(
      group,
      {
        cx: ((bMinU + bMaxU) * 0.5) * bux + ((bMinV + bMaxV) * 0.5) * bvx,
        cz: ((bMinU + bMaxU) * 0.5) * buz + ((bMinV + bMaxV) * 0.5) * bvz,
        ux: bux,
        uz: buz,
        vx: bvx,
        vz: bvz,
        lenU: bMaxU - bMinU,
        lenV: bMaxV - bMinV,
      },
      yStoneBarnEave,
      0.54,
      losaRoofMat,
      darkRubbleStoneMat,
      materials,
      -1,
      false
    );

    // --- WEST PLAZA GABLE FACADE e5 ([16.77, 6.38] -> [18.89, -3.41], s=0 North/LEFT, s=1 South/RIGHT) ---
    const e5nx = (e5N[1] - e5S[1]) / e5Len;
    const e5nz = -(e5N[0] - e5S[0]) / e5Len;
    const e5Placer = createFacadePlacer(e5S, e5N, e5nx, e5nz, getElevation);
    const e5Dec = new THREE.Group();
    e5Dec.userData = { buildingId: b.id, wallKey: `${part1.id}_plaza_w`, isFacadeDetail: true, isMainDetail: false };

    // Top gable vertical dark ventilation slit
    const ventH = e5Placer.placeOnFacade(0.42, 18.75, 0.02);
    addBox(ventH, 0.26, 0.62, 0.06, materials.belfryDark, 0, 0, 0.02);
    addBox(ventH, 0.42, 0.08, 0.09, materials.c08CorbelStone, 0, 0.34, 0.03);
    addBox(ventH, 0.42, 0.08, 0.09, materials.c08CorbelStone, 0, -0.34, 0.03);
    e5Dec.add(ventH);

    // Hanging wrought-iron street lantern (farol, zero aerial cables)
    const lntH = e5Placer.placeOnFacade(0.37, 15.15, 0.03);
    addBox(lntH, 0.14, 0.34, 0.04, materials.iron, 0, 0, 0, true);
    addBox(lntH, 0.04, 0.04, 0.50, materials.iron, 0, 0.10, 0.25, true);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.34), materials.iron);
    brace.position.set(0, -0.02, 0.14);
    brace.rotation.x = -0.68;
    lntH.add(brace);
    const lGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: 0xffb350,
      emissiveIntensity: 0.18,
      roughness: 0.25,
    });
    const lHood = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.16, 6), materials.iron);
    lHood.position.set(0, -0.04, 0.46);
    lHood.castShadow = true;
    lntH.add(lHood);
    const lGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.085, 0.24, 6), lGlassMat);
    lGlass.position.set(0, -0.20, 0.46);
    lntH.add(lGlass);
    const lBase = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.08, 6), materials.iron);
    lBase.rotation.x = Math.PI;
    lBase.position.set(0, -0.36, 0.46);
    lntH.add(lBase);
    const lLight = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
    lLight.position.set(0, -0.22, 0.62);
    lntH.add(lLight);
    lanternRefs.push({ glassMat: lGlassMat, light: lLight });
    e5Dec.add(lntH);

    // Low recessed square barred basement window (4x4 iron grille over weathered wood shutter)
    const bwG = e5Placer.groundAtS(0.50);
    const bWinH = e5Placer.placeOnFacade(0.50, bwG + 0.98, 0.02);
    addBox(bWinH, 1.12, 0.24, 0.14, materials.c08PlinthStone, 0, 0.56, 0.05, true);
    addBox(bWinH, 0.98, 0.12, 0.16, materials.c08PlinthStone, 0, -0.50, 0.06, true);
    addBox(bWinH, 0.84, 0.90, 0.05, materials.c08PortalWood, 0, 0, 0.02);
    for (let v = 0; v < 4; v++) {
      const bx = ((v + 0.5) / 4 - 0.5) * 0.76;
      addBox(bWinH, 0.022, 0.86, 0.022, materials.iron, bx, 0, 0.075, true);
    }
    for (let hz = 0; hz < 4; hz++) {
      const by = ((hz + 0.5) / 4 - 0.5) * 0.80;
      addBox(bWinH, 0.80, 0.022, 0.022, materials.iron, 0, by, 0.075, true);
    }
    e5Dec.add(bWinH);

    // Three subtle flush historic stone lintels marking walled-up openings
    for (const [ls, lyOff] of [[0.22, 2.30], [0.35, 1.98], [0.66, 2.30]]) {
      const lg = e5Placer.groundAtS(ls);
      const lintH = e5Placer.placeOnFacade(ls, lg + lyOff, 0.035);
      addBox(lintH, 1.05, 0.18, 0.06, materials.c08PlinthStone, 0, 0, 0, false, true);
      e5Dec.add(lintH);
    }

    // Cast-iron metal plaza fountain (fuente de metal) matching image_2.png
    const fG = e5Placer.groundAtS(0.80);
    const fH = e5Placer.placeOnFacade(0.80, fG, 0.55);
    // Cut-stone square pedestal & basin seated into plaza cobblestones
    addBox(fH, 0.78, 0.46, 0.72, materials.c08PlinthStone, 0, 0.11, 0, true, true);
    addBox(fH, 0.56, 0.04, 0.34, materials.belfryDark, 0, 0.345, 0.12);
    for (let gi = -2; gi <= 2; gi++) {
      addBox(fH, 0.022, 0.02, 0.32, materials.iron, gi * 0.10, 0.36, 0.12);
    }
    // Arched cast-iron vertical stele
    const fShape = new THREE.Shape();
    fShape.moveTo(-0.21, 0);
    fShape.lineTo(0.21, 0);
    fShape.lineTo(0.21, 0.82);
    fShape.absarc(0, 0.82, 0.21, 0, Math.PI, false);
    fShape.closePath();
    const fSteleGeo = new THREE.ExtrudeGeometry(fShape, { depth: 0.18, bevelEnabled: false, curveSegments: 16 });
    const fStele = new THREE.Mesh(fSteleGeo, materials.c08CastIron);
    fStele.position.set(0, 0.34, -0.22);
    fStele.castShadow = true;
    fStele.receiveShadow = true;
    fH.add(fStele);
    // Subtle raised border & front embossed medallion panel
    const fReliefMat = new THREE.MeshStandardMaterial({ color: 0x7e92a0, roughness: 0.44, metalness: 0.28 });
    addBox(fH, 0.32, 0.64, 0.03, fReliefMat, 0, 0.72, -0.025);
    const fMed = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.035, 16), fReliefMat);
    fMed.rotation.x = Math.PI / 2;
    fMed.position.set(0, 1.08, -0.025);
    fH.add(fMed);
    // Brass spout (caño) & push button
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.20, 10), materials.c08BrassSpout);
    spout.rotation.x = Math.PI / 2 + 0.18;
    spout.position.set(0, 0.86, 0.06);
    spout.castShadow = true;
    fH.add(spout);
    const pushBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.05, 10), materials.c08BrassSpout);
    pushBtn.rotation.x = Math.PI / 2;
    pushBtn.position.set(0, 1.00, -0.01);
    fH.add(pushBtn);
    e5Dec.add(fH);

    // Two small tidy dark-green shrubs flanking the fountain base (far from stone stairs)
    const bushMat = new THREE.MeshStandardMaterial({ color: 0x2e4a23, roughness: 0.90, metalness: 0.0 });
    for (const [bs, br, bh] of [[0.73, 0.28, 0.36], [0.88, 0.34, 0.44]]) {
      const bg = e5Placer.groundAtS(bs);
      const bGrp = e5Placer.placeOnFacade(bs, bg + bh * 0.55, 0.32);
      const sMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(br, 1), bushMat);
      sMesh.scale.set(1.15, bh / br, 0.85);
      sMesh.castShadow = true;
      sMesh.receiveShadow = true;
      bGrp.add(sMesh);
      e5Dec.add(bGrp);
    }

    group.add(e5Dec);
    registerFace(`${part1.id}_plaza_w`, e5S, e5N, base1, yStoneBarnEave + 2.7, e5Dec, false, 'Fachada hastial plaza (Fuente y farol) · 10,0 m');
  }

  // =========================================================================
  // 3. REAR SOUTH-EAST 2-STORY STONE WING (part2)
  // =========================================================================
  if (part2) {
    const ext2 = part2.exterior;
    const base2 = Math.min(...ext2.map(([x, z]) => getElevation(x, z))) - 3.6;
    const yPart2Eave = 16.85;
    buildingMaxY = Math.max(buildingMaxY, yPart2Eave + 1.8);
    registerCollisionPoly(collisionPolys, b.id, part2);

    for (let i = 0; i < ext2.length; i++) {
      const p1 = ext2[i];
      const p2 = ext2[(i + 1) % ext2.length];
      addWallQuadRange(group, p1, p2, base2, base2, yPart2Eave, yPart2Eave, darkRubbleStoneMat, 3.3, 3.1);
      const dec2 = new THREE.Group();
      if (i === 0) {
        addSecondaryShutteredWindow(dec2, p1, p2, 0.32, 14.35, 0.78, 1.05, materials, getElevation);
        addSecondaryShutteredWindow(dec2, p1, p2, 0.72, 14.35, 0.78, 1.05, materials, getElevation);
      }
      group.add(dec2);
      registerFace(`${part2.id}_e${i}`, p1, p2, base2, yPart2Eave, dec2);
    }

    const rdx = ext2[0][0] - ext2[1][0];
    const rdz = ext2[0][1] - ext2[1][1];
    const rlen = Math.hypot(rdx, rdz) || 1;
    const rux = rdx / rlen;
    const ruz = rdz / rlen;
    const rvx = -ruz;
    const rvz = rux;
    let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
    for (const [px, pz] of ext2) {
      const u = px * rux + pz * ruz;
      const v = px * rvx + pz * rvz;
      if (u < minU) minU = u;
      if (u > maxU) maxU = u;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
    addUnifiedGableRoof(
      group,
      {
        cx: ((minU + maxU) * 0.5) * rux + ((minV + maxV) * 0.5) * rvx,
        cz: ((minU + maxU) * 0.5) * ruz + ((minV + maxV) * 0.5) * rvz,
        ux: rux,
        uz: ruz,
        vx: rvx,
        vz: rvz,
        lenU: maxU - minU,
        lenV: maxV - minV,
      },
      yPart2Eave,
      0.56,
      losaRoofMat,
      darkRubbleStoneMat,
      materials,
      1,
      false
    );
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    walkSurfaces,
    customFocus: {
      x: 24.5,
      z: -15.5,
      lookX: 28.0,
      lookZ: -10.0,
      pitch: 0.14,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (C/ Única, nº 23: revoco tirolés, esquinales rojo/crema, frisos esgrafiados, portada "6", anexo con portón, cobertizo, escalera de piedra y fuente metálica de plaza)',
  };
}
