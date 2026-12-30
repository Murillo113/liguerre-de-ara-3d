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
 * Adds a unified 4-sided hipped clay-tile roof over part3/part4 with dark timber soffit,
 * terracotta ridge/hip caps, and 1 modest stone/terracotta rear chimney.
 */
function addHippedClayRoof(group, obb, eaveY, ridgeH, roofMat, materials) {
  const eave = 0.56;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeHalfL = Math.max(0.9, halfL - halfW * 0.92);

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];
  const r0 = pt(-ridgeHalfL, 0, eaveY + ridgeH);
  const r1 = pt(+ridgeHalfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.14);
  const a1 = pt(+halfL, -halfW, eaveY - 0.14);
  const b0 = pt(-halfL, +halfW, eaveY - 0.14);
  const b1 = pt(+halfL, +halfW, eaveY - 0.14);

  addRoofQuad(group, a0, a1, r1, r0, roofMat, 2.8, 2.4);
  addRoofQuad(group, b1, b0, r0, r1, roofMat, 2.8, 2.4);

  const hipGeo = new THREE.BufferGeometry();
  hipGeo.setAttribute('position', new THREE.Float32BufferAttribute([...b0, ...a0, ...r0, ...a1, ...b1, ...r1], 3));
  hipGeo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute(
      [0, 0, (halfW * 2) / 2.8, 0, halfW / 2.8, ridgeH / 1.8, 0, 0, (halfW * 2) / 2.8, 0, halfW / 2.8, ridgeH / 1.8],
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
  const soffitGrp = new THREE.Group();
  soffitGrp.position.set(obb.cx, 0, obb.cz);
  soffitGrp.rotation.y = Math.atan2(-obb.uz, obb.ux);
  addBox(soffitGrp, halfL * 2 - 0.16, 0.10, halfW * 2 - 0.16, materials.darkTimber, 0, eaveY - 0.08, 0, false, true);
  // Modest stone chimney on rear East slope
  const ch = new THREE.Group();
  ch.position.set(0.6, eaveY + ridgeH * 0.55, 2.1);
  addBox(ch, 0.68, 1.55, 0.58, materials.c08PlinthStone, 0, 0.55, 0, true);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.30, 4), materials.c08GutterRed);
  cap.rotation.y = Math.PI / 4;
  cap.position.y = 1.46;
  cap.castShadow = true;
  ch.add(cap);
  soffitGrp.add(ch);
  group.add(soffitGrp);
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
    // 4 sculpted stone corbels + terracotta gutter + grey downspout along C-14 seam (s=0.06)
    for (let k = 0; k < 4; k++) {
      const ch = e9Placer.placeOnFacade((k + 0.5) / 4, yMainEave - 0.30, 0.0);
      addStoneEaveCorbel(ch, 0, 0, 0, materials.c08CorbelStone);
      e9Dec.add(ch);
    }
    const e9Gut = e9Placer.placeOnFacade(0.5, yMainEave - 0.14, 0.50);
    addBox(e9Gut, e9Len + 0.8, 0.10, 0.12, materials.c08GutterRed, 0, 0, 0, true);
    e9Dec.add(e9Gut);
    const e9Ds = e9Placer.placeOnFacade(0.06, (e9G + yMainEave - 0.18) * 0.5, 0.08);
    const e9PipeH = yMainEave - e9G;
    const e9Pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, e9PipeH, 10), materials.c08DownspoutGrey);
    e9Pipe.castShadow = true;
    e9Ds.add(e9Pipe);
    const e9Elb = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.36), materials.c08DownspoutGrey);
    e9Elb.position.set(0, e9PipeH * 0.5 - 0.04, 0.18);
    e9Ds.add(e9Elb);
    e9Dec.add(e9Ds);

    // --- MAIN WEST STREET FACADE e8 ([26.93,-7.04] -> [29.78,-15.13], s=0 NW/LEFT, s=1 SW/RIGHT) ---
    const e8p1 = ext3[8];
    const e8p2 = ext3[9];
    const e8Len = Math.hypot(e8p2[0] - e8p1[0], e8p2[1] - e8p1[1]);
    const e8nx = (e8p2[1] - e8p1[1]) / e8Len;
    const e8nz = -(e8p2[0] - e8p1[0]) / e8Len;
    const e8Placer = createFacadePlacer(e8p1, e8p2, e8nx, e8nz, getElevation);
    const e8Dec = wallsMap.get(`${part3.id}_e8`).decGroup;

    // Low buff cut-stone plinth sloping along street grade + weathered rubble patch left of portal
    const e8GN = e8Placer.groundAtS(0.0);
    const e8GS = e8Placer.groundAtS(1.0);
    const plinthN = e8GN + 0.85;
    const plinthS = e8GS + 0.85;
    const p8A = [e8p1[0] + e8nx * 0.025, e8p1[1] + e8nz * 0.025];
    const p8B = [e8p2[0] + e8nx * 0.025, e8p2[1] + e8nz * 0.025];
    addWallQuadRange(e8Dec, p8A, p8B, base3, base3, plinthS, plinthN, materials.c08PlinthStone, 3.0, 2.0);
    const patchG = e8Placer.groundAtS(0.70);
    const patchH = e8Placer.placeOnFacade(0.70, patchG + 0.56, 0.03);
    addBox(patchH, 0.96, 1.15, 0.05, darkRubbleStoneMat, 0, 0, 0, false, true);
    e8Dec.add(patchH);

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
    // White ceramic plaque "23" centered on keystone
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

    // Unified hipped clay-tile roof over part3 (+ attic part4 absorbed cleanly inside)
    const udx = e8p2[0] - e8p1[0];
    const udz = e8p2[1] - e8p1[1];
    const ulen = Math.hypot(udx, udz) || 1;
    const ux = udx / ulen;
    const uz = udz / ulen;
    const vx = -uz;
    const vz = ux;
    let minU = Infinity, maxU = -Infinity, minV = Infinity, maxV = -Infinity;
    for (const [px, pz] of ext3) {
      const u = px * ux + pz * uz;
      const v = px * vx + pz * vz;
      if (u < minU) minU = u;
      if (u > maxU) maxU = u;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
    addHippedClayRoof(
      group,
      {
        cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
        cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
        ux,
        uz,
        vx,
        vz,
        lenU: maxU - minU,
        lenV: maxV - minV,
      },
      yMainEave,
      2.45,
      clayRoofMat,
      materials
    );
  }
  void part4; // Unified into part3's 3-story envelope & roof

  // =========================================================================
  // 2. TWO-PART part1: YELLOW PLASTER ANNEX (1A) + GREY RUBBLE-STONE BARN (1B)
  // =========================================================================
  if (part1) {
    registerCollisionPoly(collisionPolys, b.id, part1);
    const minG1 = Math.min(...part1.exterior.map(([x, z]) => getElevation(x, z)));
    const base1 = minG1 - 3.6;

    // --- 2A) YELLOW-OCHRE PLASTERED BARN-DOOR ANNEX ---
    const aSE = [27.16, -3.64];
    const aSW = [23.16, -2.37];
    const aNW = [24.40, -7.47];
    const aNE = [26.93, -7.04];
    const aEastMid = [27.93, -6.78];
    const annexPoly = [aSW, aNW, aNE, aEastMid, aSE];
    const yAnnexStoneTop = 12.50;
    const yAnnexBack = 17.15;
    const aHeights = [yAnnexBack, yAnnexEave, yAnnexEave, yAnnexEave, yAnnexBack];
    buildingMaxY = Math.max(buildingMaxY, yAnnexBack + 0.5);

    for (let i = 0; i < annexPoly.length; i++) {
      const p1 = annexPoly[i];
      const p2 = annexPoly[(i + 1) % annexPoly.length];
      addWallQuadRange(group, p1, p2, base1, base1, yAnnexStoneTop, yAnnexStoneTop, darkRubbleStoneMat, 3.2, 3.0);
      addWallQuadRange(
        group,
        p1,
        p2,
        yAnnexStoneTop,
        yAnnexStoneTop,
        aHeights[i],
        aHeights[(i + 1) % annexPoly.length],
        materials.c08YellowPlaster,
        3.8,
        3.4
      );
    }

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

    // Sloped clay-tile roof over yellow annex rising into stone barn wall behind + Velux skylight
    const ovN = [anNx * 0.42, anNz * 0.42];
    const rNW = [aNW[0] + ovN[0], yAnnexEave - 0.10, aNW[1] + ovN[1]];
    const rNE = [aNE[0] + ovN[0] + 0.05, yAnnexEave - 0.10, aNE[1] + ovN[1]];
    const rSE = [aSE[0] + 0.08, yAnnexBack + 0.04, aSE[1]];
    const rSW = [aSW[0] - 0.08, yAnnexBack + 0.04, aSW[1]];
    // u runs East-West, v runs N->S up the slope so teja ribs flow downhill
    addRoofQuad(group, rNW, rNE, rSE, rSW, clayRoofMat, 2.4, 2.4);
    addBeam3D(group, rNW, rSW, 0.10, 0.11, materials.darkTimber);

    // Recessed dark-framed blue-grey Velux skylight on left slope (s ~ 0.24)
    const skU = 0.72; // closer to NE/part3 (LEFT from street)
    const skV = 0.34;
    const skL = [rNW[0] + (rNE[0] - rNW[0]) * skU, rNW[1] + (rNE[1] - rNW[1]) * skU, rNW[2] + (rNE[2] - rNW[2]) * skU];
    const skB = [rSW[0] + (rSE[0] - rSW[0]) * skU, rSW[1] + (rSE[1] - rSW[1]) * skU, rSW[2] + (rSE[2] - rSW[2]) * skU];
    const skPos = [skL[0] + (skB[0] - skL[0]) * skV, skL[1] + (skB[1] - skL[1]) * skV + 0.05, skL[2] + (skB[2] - skL[2]) * skV];
    const skGrp = new THREE.Group();
    skGrp.position.set(skPos[0], skPos[1], skPos[2]);
    const slopeDist = Math.hypot(skB[0] - skL[0], skB[2] - skL[2]);
    skGrp.rotation.order = 'YXZ';
    skGrp.rotation.set(Math.atan2(skB[1] - skL[1], slopeDist), anPlacer.fYaw, 0, 'YXZ');
    addBox(skGrp, 0.62, 0.07, 0.82, materials.iron, 0, 0, 0, true);
    addBox(
      skGrp,
      0.50,
      0.06,
      0.70,
      new THREE.MeshStandardMaterial({ color: 0x6b8eb0, roughness: 0.25, metalness: 0.20 }),
      0,
      0.015,
      0
    );
    group.add(skGrp);

    registerFace(`${part1.id}_annex_n`, aNW, aNE, anG - 0.15, yAnnexEave, anDec, false, 'Anexo ocre (Portón pajar) · 2,6 m');

    // --- 2B) UNPLASTERED GREY RUBBLE-STONE BARN (1B) ---
    const barnPoly = [
      [16.77, 6.38],
      [18.89, -3.41],
      [23.16, -2.37],
      [27.16, -3.64],
      [28.27, -3.39],
      [26.12, 7.27],
      [25.53, 7.12],
      [25.16, 7.03],
      [24.99, 8.49],
      [18.31, 6.74],
    ];
    const yStoneBarnEave = 17.35;
    buildingMaxY = Math.max(buildingMaxY, yStoneBarnEave + 2.0);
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

    // North wall e6 ([18.89,-3.41] -> [23.16,-2.37]): small shuttered window at s=0.14 + base weeds
    const bN1 = [18.89, -3.41];
    const bN2 = [23.16, -2.37];
    const bnLen = Math.hypot(bN2[0] - bN1[0], bN2[1] - bN1[1]);
    const bnPlacer = createFacadePlacer(bN1, bN2, (bN2[1] - bN1[1]) / bnLen, -(bN2[0] - bN1[0]) / bnLen, getElevation);
    const bnDec = new THREE.Group();
    const bwH = bnPlacer.placeOnFacade(0.14, 13.85, 0.02);
    addBox(bwH, 0.88, 0.12, 0.12, materials.darkTimber, 0, 0.48, 0.04, true);
    addBox(bwH, 0.72, 0.88, 0.06, materials.belfryDark, 0, 0, 0.02);
    addBox(bwH, 0.60, 0.76, 0.04, materials.c08AnnexBarnDoor, 0, 0, 0.04);
    bnDec.add(bwH);
    const weedMat = new THREE.MeshStandardMaterial({ color: 0x3d4d2c, roughness: 0.92, metalness: 0.0 });
    const weedStops = [
      [0.12, 0.11],
      [0.19, 0.09],
      [0.36, 0.14],
      [0.58, 0.10],
      [0.65, 0.13],
      [0.82, 0.11],
    ];
    for (const [ws, wRad] of weedStops) {
      const wg = bnPlacer.groundAtS(ws);
      const wh = bnPlacer.placeOnFacade(ws, wg + 0.06, 0.16);
      const tuft = new THREE.Mesh(new THREE.IcosahedronGeometry(wRad, 0), weedMat);
      tuft.scale.set(1.4, 0.45, 0.9);
      wh.add(tuft);
      bnDec.add(wh);
    }
    group.add(bnDec);
    registerFace(`${part1.id}_barn_n`, bN1, bN2, base1, yStoneBarnEave, bnDec, false, 'Pajar de piedra gris · 4,4 m');

    // Pitched rough grey stone losa roof over stone barn aligned with e6 (E-W ridge)
    const bux = (bN2[0] - bN1[0]) / bnLen;
    const buz = (bN2[1] - bN1[1]) / bnLen;
    const bvx = -buz;
    const bvz = bux;
    let bMinU = Infinity, bMaxU = -Infinity, bMinV = Infinity, bMaxV = -Infinity;
    for (const [px, pz] of barnPoly) {
      const u = px * bux + pz * buz;
      const v = px * bvx + pz * bvz;
      if (u < bMinU) bMinU = u;
      if (u > bMaxU) bMaxU = u;
      if (v < bMinV) bMinV = v;
      if (v > bMaxV) bMaxV = v;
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
      0.38,
      losaRoofMat,
      darkRubbleStoneMat,
      materials,
      -1,
      false
    );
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
    lanternRefs: [],
    customFocus: {
      x: 24.5,
      z: -15.5,
      lookX: 28.0,
      lookZ: -10.0,
      pitch: 0.14,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (C/ Única, nº 23: revoco tirolés, esquinales rojo/crema, frisos esgrafiados, portada "23", anexo ocre con portón y pajar de piedra)',
  };
}
