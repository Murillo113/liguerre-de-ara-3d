import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import { buildWallQuad, registerCollisionPoly } from './helpers.js';

/**
 * Creates a BoxGeometry with real-world meter-scaled UVs per face so stone and
 * plaster textures never stretch across narrow buttresses, walls, or plinths.
 */
function createBoxGeoUV(w, h, d, tileSize = 3.2) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  const scales = [
    [d / tileSize, h / tileSize], // +X
    [d / tileSize, h / tileSize], // -X
    [w / tileSize, d / tileSize], // +Y
    [w / tileSize, d / tileSize], // -Y
    [w / tileSize, h / tileSize], // +Z
    [w / tileSize, h / tileSize], // -Z
  ];
  for (let f = 0; f < 6; f++) {
    const [su, sv] = scales[f];
    const base = f * 4;
    for (let k = 0; k < 4; k++) {
      uv.setXY(base + k, uv.getX(base + k) * su, uv.getY(base + k) * sv);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Helper placing a UV-scaled box in churchRoot local (u=East, y=Up, v=North) coords,
 * where local Z = -v so +u is East and +v is North.
 */
function addU(parent, wU, hY, dV, mat, u, y, v, cast = true, receive = true, tileSize = 3.2) {
  const geo = tileSize > 0 ? createBoxGeoUV(wU, hY, dV, tileSize) : new THREE.BoxGeometry(wU, hY, dV);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(u, y, -v);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

/**
 * Adds a double-sided quad from 4 [u, y, v] corners with meter-scaled UVs.
 */
function addQuadUV(parent, a, b, c, d, mat, scaleU = 3.2, scaleV = 3.2) {
  const lenU = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  const lenV = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]);
  const uMax = lenU / scaleU;
  const vMax = lenV / scaleV;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [
        a[0], a[1], -a[2],
        b[0], b[1], -b[2],
        c[0], c[1], -c[2],
        a[0], a[1], -a[2],
        c[0], c[1], -c[2],
        d[0], d[1], -d[2],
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
 * Adds a double-sided triangle from 3 [u, y, v] vertices with planar UVs scaled by tileMeters.
 */
function addTriUV(parent, a, b, c, mat, tileMeters = 3.4) {
  const w = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
  const h = Math.max(Math.abs(c[1] - a[1]), Math.abs(c[1] - b[1]), 0.1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
      [a[0], a[1], -a[2], b[0], b[1], -b[2], c[0], c[1], -c[2]],
      3
    )
  );
  geo.setAttribute(
    'uv',
    new THREE.Float32BufferAttribute([0, 0, w / tileMeters, 0, (w * 0.5) / tileMeters, h / tileMeters], 2)
  );
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Adds a solid dark fascia / bargeboard strip between two [u, y, v] endpoints.
 */
function addFasciaStrip(parent, a, b, thickU, thickY, mat) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = -(b[2] - a[2]);
  const len = Math.hypot(dx, dy, dz);
  const geo = new THREE.BoxGeometry(len, thickY, thickU);
  const m = new THREE.Mesh(geo, mat);
  m.position.set((a[0] + b[0]) * 0.5, (a[1] + b[1]) * 0.5, -(a[2] + b[2]) * 0.5);
  const dir = new THREE.Vector3(dx, dy, dz).normalize();
  m.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
  m.castShadow = true;
  parent.add(m);
  return m;
}

/**
 * Normalizes ExtrudeGeometry UVs so a texture covers [0..1] cleanly (ideal for doors).
 */
function normalizeGeoUV(geo) {
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const sx = Math.max(bb.max.x - bb.min.x, 0.01);
  const sy = Math.max(bb.max.y - bb.min.y, 0.01);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (pos.getX(i) - bb.min.x) / sx, (pos.getY(i) - bb.min.y) / sy);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Scales ExtrudeGeometry UVs from raw meters to tile repetition.
 */
function scaleGeoUV(geo, tileMeters = 3.4) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) / tileMeters, uv.getY(i) / tileMeters);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Adds the cut-stone surround ring, sill, timber yoke, and optional hanging 3D bronze
 * bell meant to sit inside a real extruded hole punched in the upper bell-tower wall.
 */
function addBelfryArchOpening(parent, width, rectH, materials, withBell = true, bellScale = 1.0) {
  const holder = new THREE.Group();
  const r = width * 0.5;

  const revealHole = new THREE.Path();
  revealHole.moveTo(-r, 0);
  revealHole.lineTo(r, 0);
  revealHole.lineTo(r, rectH);
  revealHole.absarc(0, rectH, r, 0, Math.PI, false);
  revealHole.closePath();

  // Subtle flush weathered cut-stone arch voussoir surround + thin sill
  const rimShape = new THREE.Shape();
  rimShape.moveTo(-(r + 0.11), -0.04);
  rimShape.lineTo(r + 0.11, -0.04);
  rimShape.lineTo(r + 0.11, rectH);
  rimShape.absarc(0, rectH, r + 0.11, 0, Math.PI, false);
  rimShape.closePath();
  rimShape.holes.push(revealHole);
  const rimGeo = scaleGeoUV(
    new THREE.ExtrudeGeometry(rimShape, { depth: 0.06, bevelEnabled: false, curveSegments: 18 }),
    1.8
  );
  const rim = new THREE.Mesh(rimGeo, materials.c27CutStone);
  rim.position.z = -0.01;
  rim.castShadow = true;
  holder.add(rim);

  const sill = new THREE.Mesh(
    createBoxGeoUV(width + 0.28, 0.09, 0.28, 1.8),
    materials.c27CutStone
  );
  sill.position.set(0, -0.04, -0.04);
  holder.add(sill);

  // Timber bell yoke / horizontal bar visible inside both open arches
  const yoke = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.04, 0.15 * bellScale, 0.14 * bellScale),
    materials.darkTimber
  );
  yoke.position.set(0, rectH - 0.16, -0.20);
  holder.add(yoke);

  if (withBell) {
    const strap = new THREE.Mesh(
      new THREE.BoxGeometry(0.14 * bellScale, 0.28 * bellScale, 0.06 * bellScale),
      materials.iron
    );
    strap.position.set(0, rectH - 0.28, -0.18);
    holder.add(strap);

    const pts = [
      new THREE.Vector2(0.01, 0.66),
      new THREE.Vector2(0.15, 0.61),
      new THREE.Vector2(0.21, 0.45),
      new THREE.Vector2(0.27, 0.22),
      new THREE.Vector2(0.39, 0.06),
      new THREE.Vector2(0.43, 0.0),
      new THREE.Vector2(0.36, 0.025),
    ];
    const bellGeo = new THREE.LatheGeometry(pts, 18);
    const bell = new THREE.Mesh(bellGeo, materials.c27BronzeBell);
    bell.scale.setScalar(bellScale);
    bell.position.set(0, rectH - 0.90 * bellScale, -0.18);
    bell.castShadow = true;
    bell.receiveShadow = true;
    holder.add(bell);

    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.065 * bellScale, 8, 8), materials.iron);
    clapper.position.set(0, rectH - 0.91 * bellScale, -0.18);
    holder.add(clapper);
  }

  parent.add(holder);
  return holder;
}

/**
 * Builds an extruded belfry stone wall centered horizontally on local X with real
 * through-hole cutouts (round arches or rectangular vents).
 */
function buildHollowTowerWall(width, height, thickness, holes, mat) {
  const shape = new THREE.Shape();
  shape.moveTo(-width * 0.5, 0);
  shape.lineTo(width * 0.5, 0);
  shape.lineTo(width * 0.5, height);
  shape.lineTo(-width * 0.5, height);
  shape.closePath();

  for (const h of holes) {
    const p = new THREE.Path();
    if (h.kind === 'arch') {
      const r = h.w * 0.5;
      p.moveTo(h.cx - r, h.y0);
      p.lineTo(h.cx + r, h.y0);
      p.lineTo(h.cx + r, h.y0 + h.rectH);
      p.absarc(h.cx, h.y0 + h.rectH, r, 0, Math.PI, false);
      p.closePath();
    } else {
      p.moveTo(h.cx - h.w * 0.5, h.y0);
      p.lineTo(h.cx + h.w * 0.5, h.y0);
      p.lineTo(h.cx + h.w * 0.5, h.y0 + h.h);
      p.lineTo(h.cx - h.w * 0.5, h.y0 + h.h);
      p.closePath();
    }
    shape.holes.push(p);
  }

  const geo = scaleGeoUV(
    new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false, curveSegments: 18 }),
    3.4
  );
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Adds a subtle recessed dark wall opening (for nave windows & tower vents).
 */
function addRecessedOpening(parent, u, y, v, w, h, face, matStone, matDark) {
  const frameT = 0.07;
  const fGeo = createBoxGeoUV(
    face === 'E' || face === 'W' ? frameT : w + 0.14,
    h + 0.14,
    face === 'E' || face === 'W' ? w + 0.14 : frameT,
    1.6
  );
  const f = new THREE.Mesh(fGeo, matStone);
  const offF = 0.015;
  const offD = 0.036;
  if (face === 'S') f.position.set(u, y, -(v - offF));
  else if (face === 'N') f.position.set(u, y, -(v + offF));
  else if (face === 'E') f.position.set(u + offF, y, -v);
  else f.position.set(u - offF, y, -v);
  parent.add(f);

  const dGeo = new THREE.BoxGeometry(
    face === 'E' || face === 'W' ? 0.045 : w,
    h,
    face === 'E' || face === 'W' ? w : 0.045
  );
  const d = new THREE.Mesh(dGeo, matDark);
  if (face === 'S') d.position.set(u, y, -(v - offD));
  else if (face === 'N') d.position.set(u, y, -(v + offD));
  else if (face === 'E') d.position.set(u + offD, y, -v);
  else d.position.set(u - offD, y, -v);
  parent.add(d);
}

/**
 * Adds a rustic stone buttress with meter-scaled masonry and sloped cut-stone cap.
 */
function addButtress(parent, u, v, wU, dV, baseY, topY, slopeAxis, matStone, matCap) {
  const h = topY - baseY;
  addU(parent, wU, h, dV, matStone, u, baseY + h * 0.5, v, true, true, 3.2);
  const cap = new THREE.Mesh(createBoxGeoUV(wU + 0.08, 0.14, dV + 0.10, 1.8), matCap);
  cap.position.set(u, topY + 0.03, -v);
  if (slopeAxis === 'S') cap.rotation.x = 0.28;
  else if (slopeAxis === 'N') cap.rotation.x = -0.28;
  else if (slopeAxis === 'W') cap.rotation.z = 0.28;
  else if (slopeAxis === 'E') cap.rotation.z = -0.28;
  cap.castShadow = true;
  parent.add(cap);
}

/**
 * Places slightly staggered alpha-cutout climbing vine cards hugging a stone wall.
 */
function addClimbingVinePanel(parent, u, y, v, w, h, rotY, mat) {
  const g = new THREE.Group();
  g.position.set(u, y, -v);
  g.rotation.y = rotY;

  const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  p1.position.z = 0.04;
  p1.receiveShadow = true;
  g.add(p1);

  const p2 = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.86, h * 0.82), mat);
  p2.position.set(w * 0.06, -h * 0.06, 0.075);
  p2.rotation.z = 0.05;
  p2.receiveShadow = true;
  g.add(p2);

  parent.add(g);
  return g;
}

/**
 * Adds compact grounded low hedge domes tucked cleanly behind the churchyard murete.
 */
function addGroundedHedgeCluster(parent, u, baseY, v, count, spreadU, spreadV, mat, seed = 1) {
  let s = seed >>> 0;
  const rng = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < count; i++) {
    const sz = 0.30 + rng() * 0.22;
    const dome = new THREE.Mesh(new THREE.DodecahedronGeometry(sz, 1), mat);
    dome.scale.set(1.15 + rng() * 0.45, 0.58 + rng() * 0.28, 0.78 + rng() * 0.32);
    dome.position.set(
      u + (rng() - 0.5) * spreadU,
      baseY + 0.65 + rng() * 0.28,
      -(v + (rng() - 0.5) * spreadV)
    );
    dome.rotation.set(rng() * 0.6, rng() * Math.PI, rng() * 0.6);
    dome.castShadow = true;
    dome.receiveShadow = true;
    parent.add(dome);
  }
}

/**
 * Iglesia de la Asunción (C-27) — full custom 3D model aligned to the real 13-vertex
 * Catastro polygon and IGN terrain elevations:
 * - Main rubble-stone nave with dark charcoal standing-seam South slope & grey losa North slope
 * - Lower weathered lime-rendered SW sacristy annex with horizontal window & West buttresses
 * - Massive 3-tier square bell tower with 2 stringcourses, open twin East & single South arches
 *   with visible hanging bronze bells, small North/West vents, and ~40° pyramidal losa cap
 * - Open whitewashed vaulted entry porch (pórtico) facing East with hipped losa roof & arched door
 * - NE lean-to side chapel, West gable arched wooden door + stone ramp + NW corner vestibule
 * - Low dry-stone churchyard wall (murete) along SE lane
 */
export function buildHouseC27(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;

  const part1 = b.parts[0];

  // Exact local church frame aligned with West wall e4 (u = East, v = North, y = Up)
  const ox = 0.19;
  const oz = -88.56;
  const ux = 0.9913;
  const uz = -0.1319;
  const vx = -0.1319;
  const vz = -0.9913;
  const l2w = (u, v) => [ox + u * ux + v * vx, oz + u * uz + v * vz];
  const gAt = (u, v) => {
    const [wx, wz] = l2w(u, v);
    return getElevation(wx, wz);
  };

  const churchRoot = new THREE.Group();
  churchRoot.name = 'iglesia_asuncion_c27';
  churchRoot.position.set(ox, 0, oz);
  churchRoot.rotation.y = Math.atan2(-uz, ux);
  group.add(churchRoot);

  // Materials (double-sided for clean interior visibility and roof undersides)
  const makeStoneMat = (pair, bumpScale = 0.13) => {
    const m = pair.map.clone();
    const bm = pair.bumpMap.clone();
    m.needsUpdate = true;
    bm.needsUpdate = true;
    return new THREE.MeshStandardMaterial({
      map: m,
      bumpMap: bm,
      bumpScale,
      roughness: 0.92,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });
  };
  const naveStoneMat = makeStoneMat(materials.c27ChurchStone, 0.14);
  const towerStoneMat = makeStoneMat(materials.c27TowerStone, 0.13);
  const losaRoofMat = createRoofMaterial(materials.c27LosaRoof, 1.0, 1.0);
  losaRoofMat.side = THREE.DoubleSide;
  const zincRoofMat = createRoofMaterial(materials.c27DarkZincRoof, 1.0, 1.0);
  zincRoofMat.side = THREE.DoubleSide;
  const darkFasciaMat = new THREE.MeshStandardMaterial({
    color: 0x262a2e,
    roughness: 0.85,
    metalness: 0.15,
  });

  const baseY = 2.0; // comfortably buried below lowest Catastro vertex (3.66 m)

  // Helper adding clickable wall planes aligned to local box faces for Inspector/photo preview
  const registerClickableFace = (wallKey, label, p1W, p2W, yBot, yTop, isMain = false) => {
    const wGeo = buildWallQuad(p1W, p2W, yBot, yTop, 3.4, false);
    const mesh = new THREE.Mesh(
      wGeo,
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
    );
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const len = Math.hypot(p2W[0] - p1W[0], p2W[1] - p1W[1]);
    const nx = (p2W[1] - p1W[1]) / (len || 1);
    const nz = -(p2W[0] - p1W[0]) / (len || 1);
    const midX = (p1W[0] + p2W[0]) * 0.5;
    const midZ = (p1W[1] + p2W[1]) * 0.5;
    const photoGeo = buildWallQuad(p1W, p2W, yBot, yTop, 3.4, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.08, 0, nz * 0.08);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    group.add(decGroup);

    const info = {
      wallKey,
      label,
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: len,
      height: yTop - yBot,
      midX,
      midZ,
      midGroundY: getElevation(midX, midZ),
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
  // 1. MAIN NAVE (u = 0.00..13.87, v = 4.95..13.45, eaveY = 10.15, ridgeY = 12.60)
  // =========================================================================
  const nEaveY = 10.15;
  const nRidgeY = 12.60;
  const nVRidge = 9.20;
  const nH = nEaveY - baseY;

  // Single clean meter-scaled masonry box (no duplicate 1cm overlay quads -> zero z-fighting)
  addU(churchRoot, 13.87, nH, 8.50, naveStoneMat, 6.935, baseY + nH * 0.5, 9.20, true, true, 3.4);

  // East & West triangular stone gables up to ridgeY
  addTriUV(churchRoot, [13.87, nEaveY, 4.95], [13.87, nEaveY, 13.45], [13.87, nRidgeY, nVRidge], naveStoneMat, 3.4);
  addTriUV(churchRoot, [0.0, nEaveY, 13.45], [0.0, nEaveY, 4.95], [0.0, nRidgeY, nVRidge], naveStoneMat, 3.4);

  // Pitched nave roof: South slope = dark charcoal standing-seam zinc, North slope = rough grey losa
  const nOverUWest = 0.48;
  const nOverUEast = 0.36;
  const nOverV = 0.38;
  const slopeDrop = ((nRidgeY - nEaveY) / (nVRidge - 4.95)) * nOverV;
  const rU0 = -nOverUWest;
  const rU1 = 13.87 + nOverUEast;
  const rVS = 4.95 - nOverV;
  const rVN = 13.45 + nOverV;
  const rEaveY = nEaveY - slopeDrop;

  addQuadUV(
    churchRoot,
    [rU0, rEaveY, rVS],
    [rU1, rEaveY, rVS],
    [rU1, nRidgeY, nVRidge],
    [rU0, nRidgeY, nVRidge],
    zincRoofMat,
    3.2,
    2.6
  );
  addQuadUV(
    churchRoot,
    [rU1, rEaveY, rVN],
    [rU0, rEaveY, rVN],
    [rU0, nRidgeY, nVRidge],
    [rU1, nRidgeY, nVRidge],
    losaRoofMat,
    3.2,
    2.6
  );
  // Dark ridge cap beam
  const ridgeBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, rU1 - rU0 + 0.08, 8),
    darkFasciaMat
  );
  ridgeBeam.rotation.z = Math.PI / 2;
  ridgeBeam.position.set((rU0 + rU1) * 0.5, nRidgeY + 0.04, -nVRidge);
  churchRoot.add(ridgeBeam);
  // Solid dark bargeboard verge strips & eave edge strips so roofs read thick from below
  for (const vu of [rU0, rU1]) {
    addFasciaStrip(churchRoot, [vu, rEaveY - 0.04, rVS], [vu, nRidgeY - 0.04, nVRidge], 0.11, 0.11, darkFasciaMat);
    addFasciaStrip(churchRoot, [vu, rEaveY - 0.04, rVN], [vu, nRidgeY - 0.04, nVRidge], 0.11, 0.11, darkFasciaMat);
  }
  addFasciaStrip(churchRoot, [rU0, rEaveY - 0.04, rVS], [rU1, rEaveY - 0.04, rVS], 0.09, 0.11, darkFasciaMat);
  addFasciaStrip(churchRoot, [rU0, rEaveY - 0.04, rVN], [rU1, rEaveY - 0.04, rVN], 0.09, 0.11, darkFasciaMat);

  // Projecting timber purlin ends along East & West gable verges
  for (const frac of [0.22, 0.52, 0.80]) {
    const pvS = 4.95 + (nVRidge - 4.95) * frac;
    const pvN = 13.45 - (13.45 - nVRidge) * frac;
    const py = nEaveY + (nRidgeY - nEaveY) * frac - 0.13;
    addU(churchRoot, rU1 - rU0 + 0.06, 0.13, 0.13, materials.darkTimber, (rU0 + rU1) * 0.5, py, pvS, true, false, 2.0);
    addU(churchRoot, rU1 - rU0 + 0.06, 0.13, 0.13, materials.darkTimber, (rU0 + rU1) * 0.5, py, pvN, true, false, 2.0);
  }

  // South Nave Wall details (u = 6.26..13.87, v = 4.95)
  addButtress(churchRoot, 9.10, 4.63, 0.78, 0.64, baseY, 9.35, 'S', naveStoneMat, materials.c27CutStone);
  addButtress(churchRoot, 12.10, 4.63, 0.78, 0.64, baseY, 9.35, 'S', naveStoneMat, materials.c27CutStone);
  // Subtle recessed dark nave openings (left above apron, right smaller)
  addRecessedOpening(churchRoot, 7.65, 7.95, 4.95, 0.48, 0.50, 'S', materials.c27CutStone, materials.belfryDark);
  addRecessedOpening(churchRoot, 10.65, 7.45, 4.95, 0.36, 0.36, 'S', materials.c27CutStone, materials.belfryDark);

  // Small sloped losa apron between SW annex and first buttress (image_3.png)
  addQuadUV(
    churchRoot,
    [6.26, 6.55, 3.85],
    [8.72, 6.55, 3.85],
    [8.72, 7.45, 4.95],
    [6.26, 7.45, 4.95],
    losaRoofMat,
    2.4,
    2.0
  );
  addU(churchRoot, 2.46, 6.55 - baseY, 1.10, naveStoneMat, 7.49, (6.55 + baseY) * 0.5, 4.40, true, true, 3.2);
  // Climbing vine cards hugging SE nave corner beside right buttress (image_2.png)
  addClimbingVinePanel(churchRoot, 13.05, 7.65, 4.93, 1.55, 4.10, 0, materials.c27IvyCard);
  addClimbingVinePanel(churchRoot, 8.60, 7.45, 4.93, 0.90, 2.20, 0, materials.c27IvyCard);

  // East Gable circular/arched small stone oculus right above porch roof (u = 13.87, v = 9.0, y = 10.60)
  const oculusRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.065, 8, 16), materials.c27CutStone);
  oculusRim.rotation.y = Math.PI / 2;
  oculusRim.position.set(13.90, 10.60, -9.00);
  churchRoot.add(oculusRim);
  const oculusDark = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 14), materials.belfryDark);
  oculusDark.rotation.z = Math.PI / 2;
  oculusDark.position.set(13.87, 10.60, -9.00);
  churchRoot.add(oculusDark);

  // West Gable details (u = 0.00, matching image_6.png): arched wooden door, niche, ramp, NW vestibule
  const wDoorHolder = new THREE.Group();
  wDoorHolder.position.set(-0.04, 6.95, -9.20);
  wDoorHolder.rotation.y = -Math.PI / 2;
  const wdShape = new THREE.Shape();
  wdShape.moveTo(-0.76, 0);
  wdShape.lineTo(0.76, 0);
  wdShape.lineTo(0.76, 1.58);
  wdShape.absarc(0, 1.58, 0.76, 0, Math.PI, false);
  wdShape.closePath();
  const wdGeo = normalizeGeoUV(
    new THREE.ExtrudeGeometry(wdShape, { depth: 0.12, bevelEnabled: false, curveSegments: 14 })
  );
  const wdMesh = new THREE.Mesh(wdGeo, materials.c27OldWood);
  wdMesh.position.z = -0.04;
  wDoorHolder.add(wdMesh);

  const wdTrim = new THREE.Shape();
  wdTrim.moveTo(-0.90, -0.04);
  wdTrim.lineTo(0.90, -0.04);
  wdTrim.lineTo(0.90, 1.58);
  wdTrim.absarc(0, 1.58, 0.90, 0, Math.PI, false);
  wdTrim.closePath();
  const wdHole = new THREE.Path();
  wdHole.moveTo(-0.76, 0);
  wdHole.lineTo(0.76, 0);
  wdHole.lineTo(0.76, 1.58);
  wdHole.absarc(0, 1.58, 0.76, 0, Math.PI, false);
  wdHole.closePath();
  wdTrim.holes.push(wdHole);
  wDoorHolder.add(
    new THREE.Mesh(
      scaleGeoUV(new THREE.ExtrudeGeometry(wdTrim, { depth: 0.15, bevelEnabled: false, curveSegments: 14 }), 1.8),
      materials.c27CutStone
    )
  );
  churchRoot.add(wDoorHolder);
  // Small rectangular recessed niche beside West gable door
  addRecessedOpening(churchRoot, 0.0, 7.75, 10.35, 0.42, 0.72, 'W', materials.c27CutStone, materials.c27OldWood);

  // Sloping rustic stone exterior ramp descending from West door threshold toward SW (image_6.png)
  const rampBotY = Math.max(gAt(-1.55, 6.15) - 0.08, 5.10);
  const rampShape = new THREE.Shape();
  rampShape.moveTo(6.15, baseY);
  rampShape.lineTo(9.95, baseY);
  rampShape.lineTo(9.95, 6.95);
  rampShape.lineTo(6.15, rampBotY);
  rampShape.closePath();
  const rampGeo = scaleGeoUV(new THREE.ExtrudeGeometry(rampShape, { depth: 1.55, bevelEnabled: false }), 3.4);
  rampGeo.rotateY(Math.PI / 2);
  const rampMesh = new THREE.Mesh(rampGeo, naveStoneMat);
  rampMesh.position.set(-1.55, 0, 0);
  rampMesh.castShadow = true;
  rampMesh.receiveShadow = true;
  churchRoot.add(rampMesh);
  // Solid 0.14 m thick stone/losa coping slab along the top incline of the West ramp
  const rampDV = 9.95 - 6.15;
  const rampDY = 6.95 - rampBotY;
  const rampLen = Math.hypot(rampDV, rampDY);
  const rampSlab = new THREE.Mesh(createBoxGeoUV(1.62, 0.14, rampLen + 0.08, 2.2), losaRoofMat);
  rampSlab.position.set(-0.80, (6.95 + rampBotY) * 0.5 + 0.03, -(6.15 + rampDV * 0.5));
  rampSlab.rotation.x = Math.atan2(rampDY, rampDV);
  rampSlab.castShadow = true;
  rampSlab.receiveShadow = true;
  churchRoot.add(rampSlab);

  // Small lean-to stone NW corner vestibule (u = -1.45..0.0, v = 10.8..13.45, sloped losa roof)
  addU(churchRoot, 1.45, 7.65 - baseY, 2.65, naveStoneMat, -0.725, (7.65 + baseY) * 0.5, 12.125, true, true, 3.2);
  addQuadUV(
    churchRoot,
    [-1.60, 7.55, 13.55],
    [-1.60, 7.55, 10.75],
    [0.05, 9.25, 10.75],
    [0.05, 9.25, 13.55],
    losaRoofMat,
    2.4,
    2.2
  );
  // Narrow weathered wooden ground door on West face of NW vestibule
  addU(churchRoot, 0.12, 1.95, 0.88, materials.c27OldWood, -1.46, 6.18, 12.15, true, false, 1.8);

  // =========================================================================
  // 2. LOWER SW SACRISTY ANNEX (u = 0.00..6.26, v = 0.00..4.95, eave=8.35, ridge=9.55)
  // =========================================================================
  const aEaveY = 8.35;
  const aRidgeY = 9.55;
  const aH = aEaveY - baseY;
  addU(churchRoot, 6.26, aH, 4.95, materials.c27AnnexPlaster, 3.13, baseY + aH * 0.5, 2.475, true, true, 4.0);
  // Low stone foundation plinth (South/East mostly lime-rendered per image_3.png) + stone-faced West wall
  addU(churchRoot, 6.32, 5.55 - baseY, 5.01, naveStoneMat, 3.13, (5.55 + baseY) * 0.5, 2.475, true, true, 3.2);
  addQuadUV(churchRoot, [-0.02, baseY, 4.95], [-0.02, baseY, 0.0], [-0.02, aEaveY, 0.0], [-0.02, aEaveY, 4.95], naveStoneMat, 3.4, 3.4);
  // Two heavy vertical stone buttresses on West wall of annex (image_6.png)
  addButtress(churchRoot, -0.26, 1.60, 0.52, 0.68, baseY, 8.05, 'W', naveStoneMat, materials.c27CutStone);
  addButtress(churchRoot, -0.26, 3.60, 0.52, 0.68, baseY, 8.05, 'W', naveStoneMat, materials.c27CutStone);

  // Triangular South gable facing road/meadow (v = 0.00) + pitched dark standing-seam zinc roof
  addTriUV(churchRoot, [0.0, aEaveY, 0.0], [6.26, aEaveY, 0.0], [3.13, aRidgeY, 0.0], materials.c27AnnexPlaster, 4.0);
  const aOverU = 0.28;
  const aOverV = 0.28;
  const aDrop = ((aRidgeY - aEaveY) / 3.13) * aOverU;
  addQuadUV(
    churchRoot,
    [-aOverU, aEaveY - aDrop, -aOverV],
    [3.13, aRidgeY, -aOverV],
    [3.13, aRidgeY, 5.25],
    [-aOverU, aEaveY - aDrop, 5.25],
    zincRoofMat,
    3.0,
    2.5
  );
  addQuadUV(
    churchRoot,
    [3.13, aRidgeY, -aOverV],
    [6.26 + aOverU, aEaveY - aDrop, -aOverV],
    [6.26 + aOverU, aEaveY - aDrop, 5.25],
    [3.13, aRidgeY, 5.25],
    zincRoofMat,
    3.0,
    2.5
  );
  // Dark gable bargeboard edging along annex South gable slope
  addFasciaStrip(churchRoot, [-aOverU, aEaveY - aDrop - 0.03, -aOverV], [3.13, aRidgeY - 0.03, -aOverV], 0.10, 0.10, darkFasciaMat);
  addFasciaStrip(churchRoot, [6.26 + aOverU, aEaveY - aDrop - 0.03, -aOverV], [3.13, aRidgeY - 0.03, -aOverV], 0.10, 0.10, darkFasciaMat);
  addFasciaStrip(churchRoot, [-aOverU, aEaveY - aDrop - 0.03, -aOverV], [-aOverU, aEaveY - aDrop - 0.03, 5.25], 0.08, 0.10, darkFasciaMat);
  addFasciaStrip(churchRoot, [6.26 + aOverU, aEaveY - aDrop - 0.03, -aOverV], [6.26 + aOverU, aEaveY - aDrop - 0.03, 5.25], 0.08, 0.10, darkFasciaMat);

  // Horizontal recessed window on South annex gable (image_3.png) with subtle lintel, sill & mullion
  addU(churchRoot, 1.55, 0.82, 0.09, materials.belfryDark, 3.13, 7.25, -0.02, false, false, 1.6);
  addU(churchRoot, 1.72, 0.09, 0.14, materials.c27CutStone, 3.13, 7.69, -0.03, true, true, 1.8);
  addU(churchRoot, 1.72, 0.10, 0.16, materials.c27CutStone, 3.13, 6.80, -0.04, true, true, 1.8);
  addU(churchRoot, 0.08, 0.84, 0.11, materials.c27CutStone, 2.33, 7.25, -0.02, false, true, 1.6);
  addU(churchRoot, 0.08, 0.84, 0.11, materials.c27CutStone, 3.93, 7.25, -0.02, false, true, 1.6);
  addU(churchRoot, 0.055, 0.80, 0.06, materials.darkTimber, 3.13, 7.25, -0.05, false, false, 0);
  addU(churchRoot, 1.52, 0.055, 0.06, materials.darkTimber, 3.13, 7.25, -0.05, false, false, 0);

  // Small recessed window + climbing vine card on East wall of annex (u = 6.26, image_3.png)
  addRecessedOpening(churchRoot, 6.26, 7.20, 2.50, 0.50, 0.56, 'E', materials.c27CutStone, materials.belfryDark);
  addClimbingVinePanel(churchRoot, 6.29, 6.45, 2.55, 1.95, 2.70, Math.PI / 2, materials.c27IvyCard);

  // =========================================================================
  // 3. MASSIVE 3-TIER SQUARE BELL TOWER (u = 3.98..9.40, v = 11.10..16.53, top = 17.65)
  // =========================================================================
  const tMinU = 3.98;
  const tMaxU = 9.40;
  const tMinV = 11.10;
  const tMaxV = 16.53;
  const tW = tMaxU - tMinU; // 5.42 m
  const tD = tMaxV - tMinV; // 5.43 m
  const tCU = (tMinU + tMaxU) * 0.5; // 6.69 m
  const tCV = (tMinV + tMaxV) * 0.5; // 13.815 m
  const belfryBaseY = 13.10;
  const tTopY = 17.65;
  const tCapTopY = 20.15; // 2.50 m tall (~40° pitch pyramidal losa cap)
  const bWallT = 0.46;
  const bH = tTopY - belfryBaseY; // 4.55 m

  // Lower solid tower shaft (tiers 1 & 2)
  const tLoH = belfryBaseY - baseY;
  addU(churchRoot, tW, tLoH, tD, towerStoneMat, tCU, baseY + tLoH * 0.5, tCV, true, true, 3.4);

  // Upper hollow belfry chamber (tier 3): dark interior core + 4 thick extruded stone walls
  addU(
    churchRoot,
    tW - bWallT * 2,
    bH - 0.08,
    tD - bWallT * 2,
    materials.belfryDark,
    tCU,
    belfryBaseY + bH * 0.5,
    tCV,
    false,
    false,
    0
  );

  // South wall (v = tMinV .. tMinV + bWallT): single tall arch opening for hanging bronze bell
  const sWall = buildHollowTowerWall(
    tW,
    bH,
    bWallT,
    [{ kind: 'arch', cx: 0, y0: 14.32 - belfryBaseY, w: 1.24, rectH: 1.98 }],
    towerStoneMat
  );
  sWall.position.set(tCU, belfryBaseY, -(tMinV + bWallT));
  churchRoot.add(sWall);

  // North wall (v = tMaxV - bWallT .. tMaxV): small real square vent opening
  const nWall = buildHollowTowerWall(
    tW,
    bH,
    bWallT,
    [{ kind: 'rect', cx: 7.45 - tCU, y0: 15.75 - belfryBaseY - 0.27, w: 0.44, h: 0.54 }],
    towerStoneMat
  );
  nWall.position.set(tCU, belfryBaseY, -tMaxV);
  churchRoot.add(nWall);

  // East wall (u = tMaxU - bWallT .. tMaxU): twin tall arch openings (trimmed to fit inside S/N corners)
  const eWall = buildHollowTowerWall(
    tD - bWallT * 2,
    bH,
    bWallT,
    [
      { kind: 'arch', cx: 12.60 - tCV, y0: 14.35 - belfryBaseY, w: 1.02, rectH: 1.95 },
      { kind: 'arch', cx: 15.00 - tCV, y0: 14.35 - belfryBaseY, w: 1.02, rectH: 1.95 },
    ],
    towerStoneMat
  );
  eWall.rotation.y = Math.PI / 2;
  eWall.position.set(tMaxU - bWallT, belfryBaseY, -tCV);
  churchRoot.add(eWall);

  // West wall (u = tMinU .. tMinU + bWallT): small real square vent opening
  const wWall = buildHollowTowerWall(
    tD - bWallT * 2,
    bH,
    bWallT,
    [{ kind: 'rect', cx: 13.80 - tCV, y0: 15.65 - belfryBaseY - 0.22, w: 0.42, h: 0.44 }],
    towerStoneMat
  );
  wWall.rotation.y = Math.PI / 2;
  wWall.position.set(tMinU, belfryBaseY, -tCV);
  churchRoot.add(wWall);

  // Two crisp projecting horizontal stone stringcourses (impostas) + top cornice molding
  for (const iy of [8.40, 13.10]) {
    addU(churchRoot, tW + 0.34, 0.22, tD + 0.34, materials.c27CutStone, tCU, iy, tCV, true, true, 2.4);
  }
  addU(churchRoot, tW + 0.32, 0.20, tD + 0.32, materials.c27CutStone, tCU, 17.56, tCV, true, true, 2.4);

  // Arch surround trim, sills, timber yokes & hanging bronze bells inside the real openings:
  for (const [bv, hasBell] of [[12.60, false], [15.00, true]]) {
    const o = addBelfryArchOpening(churchRoot, 1.02, 1.95, materials, hasBell, 0.92);
    o.position.set(tMaxU, 14.35, -bv);
    o.rotation.y = Math.PI / 2;
  }
  const southBell = addBelfryArchOpening(churchRoot, 1.24, 1.98, materials, true, 1.12);
  southBell.position.set(tCU, 14.32, -tMinV);

  // ~40° pyramidal grey stone losa roof cap (y = 17.65..20.15, NO spire, NO cross)
  const capOver = 0.28;
  const cW0 = tMinU - capOver;
  const cW1 = tMaxU + capOver;
  const cV0 = tMinV - capOver;
  const cV1 = tMaxV + capOver;
  const apex = [tCU, tCapTopY, tCV];
  addTriUV(churchRoot, [cW0, tTopY, cV0], [cW1, tTopY, cV0], apex, losaRoofMat, 2.6);
  addTriUV(churchRoot, [cW1, tTopY, cV0], [cW1, tTopY, cV1], apex, losaRoofMat, 2.6);
  addTriUV(churchRoot, [cW1, tTopY, cV1], [cW0, tTopY, cV1], apex, losaRoofMat, 2.6);
  addTriUV(churchRoot, [cW0, tTopY, cV1], [cW0, tTopY, cV0], apex, losaRoofMat, 2.6);
  addU(churchRoot, 0.36, 0.12, 0.36, materials.c27CutStone, tCU, tCapTopY + 0.04, tCV, true, true, 1.2);

  // =========================================================================
  // 4. OPEN WHITEWASHED VAULTED ENTRY PORCH (u = 13.87..16.52, v = 5.45..9.35)
  // =========================================================================
  const pMinU = 13.87;
  const pMaxU = 16.52;
  const pMinV = 5.45;
  const pMaxV = 9.35;
  const pMidV = (pMinV + pMaxV) * 0.5; // 7.40 m
  const pFloorY = 4.55;
  const pEaveY = 7.60;
  const pWallT = 0.34;

  // Stone floor slab buried down to y = 3.5
  addU(churchRoot, pMaxU - pMinU + 0.1, pFloorY - 3.5, pMaxV - pMinV + 0.1, materials.c27CutStone, (pMinU + pMaxU) * 0.5, (pFloorY + 3.5) * 0.5, pMidV, false, true, 2.6);

  // Solid North & South porch walls: stone exterior + bright whitewashed interior lining
  addU(churchRoot, pMaxU - pMinU, pEaveY - 3.5, pWallT, naveStoneMat, (pMinU + pMaxU) * 0.5, (pEaveY + 3.5) * 0.5, pMinV + pWallT * 0.5, true, true, 3.2);
  addU(churchRoot, pMaxU - pMinU, pEaveY - 3.5, pWallT, naveStoneMat, (pMinU + pMaxU) * 0.5, (pEaveY + 3.5) * 0.5, pMaxV - pWallT * 0.5, true, true, 3.2);
  addU(churchRoot, pMaxU - pMinU - 0.16, pEaveY - pFloorY, 0.05, materials.c27WhitePlaster, (pMinU + pMaxU) * 0.5, (pEaveY + pFloorY) * 0.5, pMinV + pWallT + 0.02, false, true, 0);
  addU(churchRoot, pMaxU - pMinU - 0.16, pEaveY - pFloorY, 0.05, materials.c27WhitePlaster, (pMinU + pMaxU) * 0.5, (pEaveY + pFloorY) * 0.5, pMaxV - pWallT - 0.02, false, true, 0);
  // Whitewashed back lining on East nave wall inside porch + low side stone benches
  addU(churchRoot, 0.05, pEaveY - pFloorY, pMaxV - pMinV - pWallT * 2, materials.c27WhitePlaster, pMinU + 0.06, (pEaveY + pFloorY) * 0.5, pMidV, false, true, 0);
  addU(churchRoot, pMaxU - pMinU - 0.45, 0.44, 0.36, materials.c27WhitePlaster, (pMinU + pMaxU) * 0.5, pFloorY + 0.22, pMinV + pWallT + 0.20, true, true, 0);
  addU(churchRoot, pMaxU - pMinU - 0.45, 0.44, 0.36, materials.c27WhitePlaster, (pMinU + pMaxU) * 0.5, pFloorY + 0.22, pMaxV - pWallT - 0.20, true, true, 0);

  // Curved whitewashed barrel vault ceiling (axis East-West along u, arching upward +Y)
  const vaultR = (pMaxV - pMinV - pWallT * 2) * 0.5;
  const vaultGeo = new THREE.CylinderGeometry(vaultR, vaultR, pMaxU - pMinU - 0.1, 16, 1, true, 0, Math.PI);
  const vaultMesh = new THREE.Mesh(vaultGeo, materials.c27WhitePlaster);
  vaultMesh.rotation.z = Math.PI / 2;
  vaultMesh.position.set((pMinU + pMaxU) * 0.5, pFloorY + 1.48, -pMidV);
  churchRoot.add(vaultMesh);

  // East front wall (u = 16.52) with true semicircular arch cutout & whitewashed trim ring
  const pW = pMaxV - pMinV; // 3.90 m
  const archW = 2.35;
  const archR = archW * 0.5;
  const springH = 1.72;
  const pWallGrp = new THREE.Group();
  pWallGrp.position.set(pMaxU - pWallT, pFloorY, -pMidV);
  pWallGrp.rotation.y = Math.PI / 2;

  const frontShape = new THREE.Shape();
  frontShape.moveTo(-pW * 0.5, -1.0);
  frontShape.lineTo(pW * 0.5, -1.0);
  frontShape.lineTo(pW * 0.5, pEaveY - pFloorY);
  frontShape.lineTo(-pW * 0.5, pEaveY - pFloorY);
  frontShape.closePath();
  const archCut = new THREE.Path();
  archCut.moveTo(-archR, 0);
  archCut.lineTo(archR, 0);
  archCut.lineTo(archR, springH);
  archCut.absarc(0, springH, archR, 0, Math.PI, false);
  archCut.closePath();
  frontShape.holes.push(archCut);
  const frontGeo = scaleGeoUV(
    new THREE.ExtrudeGeometry(frontShape, { depth: pWallT, bevelEnabled: false, curveSegments: 20 }),
    3.4
  );
  const pFrontMesh = new THREE.Mesh(frontGeo, naveStoneMat);
  pFrontMesh.castShadow = true;
  pFrontMesh.receiveShadow = true;
  pWallGrp.add(pFrontMesh);

  // Crisp bright whitewashed inner arch trim ring matching image_2.png & image_4.png
  const trimShape = new THREE.Shape();
  trimShape.moveTo(-(archR + 0.14), 0);
  trimShape.lineTo(archR + 0.14, 0);
  trimShape.lineTo(archR + 0.14, springH);
  trimShape.absarc(0, springH, archR + 0.14, 0, Math.PI, false);
  trimShape.closePath();
  const trimHole = new THREE.Path();
  trimHole.moveTo(-archR, 0);
  trimHole.lineTo(archR, 0);
  trimHole.lineTo(archR, springH);
  trimHole.absarc(0, springH, archR, 0, Math.PI, false);
  trimHole.closePath();
  trimShape.holes.push(trimHole);
  const trimMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(trimShape, { depth: pWallT + 0.08, bevelEnabled: false, curveSegments: 20 }),
    materials.c27WhitePlaster
  );
  trimMesh.position.z = -0.04;
  pWallGrp.add(trimMesh);
  churchRoot.add(pWallGrp);

  // Arched antique wooden church entrance door recessed inside porch back wall (u = 13.87)
  const pDoor = new THREE.Group();
  pDoor.position.set(pMinU + 0.08, pFloorY, -pMidV);
  pDoor.rotation.y = Math.PI / 2;
  const pdShape = new THREE.Shape();
  pdShape.moveTo(-0.74, 0);
  pdShape.lineTo(0.74, 0);
  pdShape.lineTo(0.74, 1.56);
  pdShape.absarc(0, 1.56, 0.74, 0, Math.PI, false);
  pdShape.closePath();
  const pdGeo = normalizeGeoUV(
    new THREE.ExtrudeGeometry(pdShape, { depth: 0.12, bevelEnabled: false, curveSegments: 14 })
  );
  pDoor.add(new THREE.Mesh(pdGeo, materials.c27OldWood));
  churchRoot.add(pDoor);

  // 3-sided hipped stone losa roof over porch (7.55 eaves -> 9.35 ridge meeting East nave gable)
  const pRo = 0.24;
  const prBack = pMinU - 0.05;
  const prEave = pMaxU + pRo;
  const prS = pMinV - pRo;
  const prN = pMaxV + pRo;
  const pTopApex = [prBack, 9.35, pMidV];
  addTriUV(churchRoot, [prEave, 7.55, prS], [prEave, 7.55, prN], pTopApex, losaRoofMat, 2.6);
  addTriUV(churchRoot, [prBack, 7.55, prS], [prEave, 7.55, prS], pTopApex, losaRoofMat, 2.6);
  addTriUV(churchRoot, [prEave, 7.55, prN], [prBack, 7.55, prN], pTopApex, losaRoofMat, 2.6);

  // Climbing vine card on porch North exterior corner (image_4.png)
  addClimbingVinePanel(churchRoot, pMaxU - 0.36, 5.95, pMaxV + 0.02, 0.90, 2.45, Math.PI, materials.c27IvyCard);

  // =========================================================================
  // 5. NE LEAN-TO SIDE CHAPEL (u = 9.40..13.60, v = 13.20..15.20, image_4.png)
  // =========================================================================
  addU(churchRoot, 4.20, 7.50 - baseY, 2.00, naveStoneMat, 11.50, (7.50 + baseY) * 0.5, 14.20, true, true, 3.2);
  addTriUV(churchRoot, [13.60, 7.50, 13.20], [13.60, 7.50, 15.20], [13.60, 9.15, 13.20], naveStoneMat, 3.0);
  addQuadUV(
    churchRoot,
    [13.80, 7.45, 15.38],
    [9.38, 7.45, 15.38],
    [9.38, 9.15, 13.20],
    [13.80, 9.15, 13.20],
    losaRoofMat,
    2.6,
    2.2
  );
  addClimbingVinePanel(churchRoot, 13.62, 5.75, 14.70, 0.90, 2.45, Math.PI / 2, materials.c27IvyCard);

  // =========================================================================
  // 6. LOW DRY-STONE CHURCHYARD WALL (MURETE)
  // =========================================================================
  const wallPts = [
    [0.0, -0.35],
    [4.6, -0.35],
    [9.2, -0.30],
    [13.1, -0.10],
    [14.5, 2.55],
  ];
  for (let i = 0; i < wallPts.length - 1; i++) {
    const [u1, v1] = wallPts[i];
    const [u2, v2] = wallPts[i + 1];
    const g1 = gAt(u1, v1);
    const g2 = gAt(u2, v2);
    const segLen = Math.hypot(u2 - u1, v2 - v1);
    const dx = u2 - u1;
    const dv = v2 - v1;
    const ang = Math.atan2(dv, dx);
    // Inward unit normal pointing into churchyard (toward nave/North/West)
    const inU = -dv / segLen;
    const inV = dx / segLen;
    const segH = 1.02;
    const wg = new THREE.Group();
    wg.position.set((u1 + u2) * 0.5, (g1 + g2) * 0.5, -((v1 + v2) * 0.5));
    wg.rotation.y = ang;
    const mShape = new THREE.Shape();
    mShape.moveTo(-segLen * 0.5, -1.0);
    mShape.lineTo(segLen * 0.5, -1.0);
    mShape.lineTo(segLen * 0.5, (g2 - g1) * 0.5 + segH);
    mShape.lineTo(-segLen * 0.5, (g1 - g2) * 0.5 + segH);
    mShape.closePath();
    const wGeo = scaleGeoUV(new THREE.ExtrudeGeometry(mShape, { depth: 0.48, bevelEnabled: false }), 3.2);
    const wMesh = new THREE.Mesh(wGeo, naveStoneMat);
    wMesh.position.z = -0.24;
    wMesh.castShadow = true;
    wMesh.receiveShadow = true;
    wg.add(wMesh);
    churchRoot.add(wg);

    // Compact grounded soft hedge domes tucked cleanly on the churchyard interior side
    const shrubs = Math.max(3, Math.round(segLen * 0.85));
    for (let s = 0; s < shrubs; s++) {
      const t = (s + 0.5) / shrubs;
      const su = u1 + dx * t + inU * 0.52;
      const sv = v1 + dv * t + inV * 0.52;
      const sg = gAt(su, sv);
      addGroundedHedgeCluster(
        churchRoot,
        su,
        sg,
        sv,
        2,
        0.75,
        0.34,
        s % 3 === 0 ? materials.c27IvyRust : materials.c27IvyGreen,
        2710 + i * 20 + s
      );
    }

    // Thin collision strip for churchyard wall
    const nx = dv / segLen;
    const nv = -dx / segLen;
    registerCollisionPoly(collisionPolys, b.id, {
      exterior: [
        l2w(u1 - nx * 0.28, v1 - nv * 0.28),
        l2w(u2 - nx * 0.28, v2 - nv * 0.28),
        l2w(u2 + nx * 0.28, v2 + nv * 0.28),
        l2w(u1 + nx * 0.28, v1 + nv * 0.28),
      ],
      holes: [],
    }, { jumpable: true });
  }

  // =========================================================================
  // 6B. WALLED PARISH CEMETERY (EAST/SE OF CHURCH, MATCHING BLUE LINE & PHOTOS)
  // =========================================================================
  buildChurchCemetery(group, getElevation, materials, losaRoofMat, collisionPolys, b.id);

  // =========================================================================
  // 7. COLLISIONS & CLICKABLE FACES (walkable entry porch kept open!)
  // =========================================================================
  registerCollisionPoly(collisionPolys, b.id, part1);
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [l2w(pMinU, pMinV), l2w(pMaxU, pMinV), l2w(pMaxU, pMinV + pWallT), l2w(pMinU, pMinV + pWallT)],
    holes: [],
  });
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [l2w(pMinU, pMaxV - pWallT), l2w(pMaxU, pMaxV - pWallT), l2w(pMaxU, pMaxV), l2w(pMinU, pMaxV)],
    holes: [],
  });
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [l2w(9.40, 13.20), l2w(13.60, 13.20), l2w(13.60, 15.20), l2w(9.40, 15.20)],
    holes: [],
  });
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [l2w(-1.45, 10.80), l2w(0.0, 10.80), l2w(0.0, 13.45), l2w(-1.45, 13.45)],
    holes: [],
  });

  registerClickableFace(`${part1.id}_south`, 'Fachada Sur (Nave y sacristía) · 13,9 m', l2w(0.0, 4.94), l2w(13.87, 4.94), 4.6, nEaveY, true);
  registerClickableFace(`${part1.id}_east`, 'Fachada Este (Pórtico y hastial) · 8,5 m', l2w(13.87, 4.94), l2w(13.87, 13.45), 4.5, nRidgeY, false);
  registerClickableFace(`${part1.id}_tower_e`, 'Torre Campanario (Este) · 5,4 m', l2w(tMaxU, tMinV), l2w(tMaxU, tMaxV), 4.0, tTopY, false);
  registerClickableFace(`${part1.id}_tower_n`, 'Torre Campanario (Norte) · 5,4 m', l2w(tMaxU, tMaxV), l2w(tMinU, tMaxV), 3.7, tTopY, false);
  registerClickableFace(`${part1.id}_west`, 'Fachada Oeste (Hastial y puerta) · 8,5 m', l2w(0.0, 13.45), l2w(0.0, 4.94), 4.8, nRidgeY, false);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: tCapTopY,
    lanternRefs: [],
    customStyleLabel:
      'Iglesia de la Asunción modelada en 3D (torre campanario de 3 cuerpos con chapitel de losa, pórtico abovedado encalado, contrafuertes, murete y cementerio parroquial amurallado)',
    customFocus: {
      x: 18.5,
      z: -84.0,
      lookX: 7.5,
      lookZ: -96.5,
      pitch: 0.14,
    },
  };
}

/**
 * Deterministic PRNG for procedural cemetery flora, stone jitter, and tufts.
 */
function makeCemRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Terrain-following sloped prism segment between world [x, z] endpoints with metric UVs.
 */
function addSlopedPrismCem(parent, pA, pB, botYA, botYB, topYA, topYB, width, mat, uvScaleU = 2.2, uvScaleV = 2.0) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz);
  if (len < 1e-3) return;
  const nx = (dz / len) * (width * 0.5);
  const nz = (-dx / len) * (width * 0.5);

  const aL = [pA[0] - nx, pA[1] - nz];
  const aR = [pA[0] + nx, pA[1] + nz];
  const bL = [pB[0] - nx, pB[1] - nz];
  const bR = [pB[0] + nx, pB[1] + nz];

  const hA = topYA - botYA;
  const hB = topYB - botYB;
  const uLen = len / uvScaleU;
  const uWid = width / uvScaleU;
  const vA = hA / uvScaleV;
  const vB = hB / uvScaleV;

  const pos = [];
  const uvs = [];
  const pushQuad = (q0, q1, q2, q3, uv0, uv1, uv2, uv3) => {
    pos.push(...q0, ...q1, ...q2, ...q0, ...q2, ...q3);
    uvs.push(...uv0, ...uv1, ...uv2, ...uv0, ...uv2, ...uv3);
  };

  pushQuad(
    [aL[0], botYA, aL[1]], [aL[0], topYA, aL[1]], [bL[0], topYB, bL[1]], [bL[0], botYB, bL[1]],
    [0, 0], [0, vA], [uLen, vB], [uLen, 0]
  );
  pushQuad(
    [bR[0], botYB, bR[1]], [bR[0], topYB, bR[1]], [aR[0], topYA, aR[1]], [aR[0], botYA, aR[1]],
    [0, 0], [0, vB], [uLen, vA], [uLen, 0]
  );
  pushQuad(
    [aL[0], topYA, aL[1]], [aR[0], topYA, aR[1]], [bR[0], topYB, bR[1]], [bL[0], topYB, bL[1]],
    [0, 0], [0, uWid], [uLen, uWid], [uLen, 0]
  );
  pushQuad(
    [aR[0], botYA, aR[1]], [aR[0], topYA, aR[1]], [aL[0], topYA, aL[1]], [aL[0], botYA, aL[1]],
    [0, 0], [0, vA], [uWid, vA], [uWid, 0]
  );
  pushQuad(
    [bL[0], botYB, bL[1]], [bL[0], topYB, bL[1]], [bR[0], topYB, bR[1]], [bR[0], botYB, bR[1]],
    [0, 0], [0, vB], [uWid, vB], [uWid, 0]
  );

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Samples a world polyline at normalized arc fraction t in [0..1].
 */
function sampleCemPolyline(pts, t) {
  const ct = Math.max(0, Math.min(1, t));
  if (pts.length === 1) return [pts[0][0], pts[0][1]];
  const lens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens.push(l);
    total += l;
  }
  const target = ct * total;
  let acc = 0;
  for (let i = 0; i < lens.length; i++) {
    if (acc + lens[i] >= target || i === lens.length - 1) {
      const f = lens[i] > 1e-6 ? (target - acc) / lens[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    }
    acc += lens[i];
  }
  return [pts[pts.length - 1][0], pts[pts.length - 1][1]];
}

/**
 * Terrain-conforming Coons patch over 4 boundary polylines with guaranteed +Y normals.
 */
function buildCemeteryGrassSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOff, getElevation, mat, uvScale = 4.2) {
  const c00 = topPoly[0];
  const c10 = topPoly[topPoly.length - 1];
  const c01 = botPoly[0];
  const c11 = botPoly[botPoly.length - 1];
  const verts = [];
  const uvs = [];
  const indices = [];
  for (let j = 0; j <= nz; j++) {
    const v = j / nz;
    const lv = sampleCemPolyline(leftPoly, v);
    const rv = sampleCemPolyline(rightPoly, v);
    for (let i = 0; i <= nx; i++) {
      const u = i / nx;
      const tu = sampleCemPolyline(topPoly, u);
      const bu = sampleCemPolyline(botPoly, u);
      const x =
        (1 - v) * tu[0] + v * bu[0] + (1 - u) * lv[0] + u * rv[0] -
        ((1 - u) * (1 - v) * c00[0] + u * (1 - v) * c10[0] + (1 - u) * v * c01[0] + u * v * c11[0]);
      const z =
        (1 - v) * tu[1] + v * bu[1] + (1 - u) * lv[1] + u * rv[1] -
        ((1 - u) * (1 - v) * c00[1] + u * (1 - v) * c10[1] + (1 - u) * v * c01[1] + u * v * c11[1]);
      verts.push(x, getElevation(x, z) + yOff, z);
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
      const ax = verts[i10 * 3] - verts[i00 * 3];
      const az = verts[i10 * 3 + 2] - verts[i00 * 3 + 2];
      const bx = verts[i01 * 3] - verts[i00 * 3];
      const bz = verts[i01 * 3 + 2] - verts[i00 * 3 + 2];
      const crossY = bz * ax - bx * az;
      if (crossY >= 0) {
        indices.push(i00, i01, i11, i00, i11, i10);
      } else {
        indices.push(i00, i11, i01, i00, i10, i11);
      }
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
 * Registers an oriented rectangular collision footprint matching Three.js rotation.y.
 */
function registerOrientedBoxCollision(collisionPolys, buildingId, cx, cz, w, d, yaw) {
  const ca = Math.cos(yaw);
  const sa = Math.sin(yaw);
  const corners = [
    [-w * 0.5, -d * 0.5],
    [w * 0.5, -d * 0.5],
    [w * 0.5, d * 0.5],
    [-w * 0.5, d * 0.5],
  ].map(([lx, lz]) => [cx + lx * ca + lz * sa, cz - lx * sa + lz * ca]);
  registerCollisionPoly(collisionPolys, buildingId, { exterior: corners, holes: [] });
}

/**
 * Builds one leaf of a black wrought-iron cemetery gate pivoted at local x = 0.
 */
function createIronGateLeaf(width, height, ironMat) {
  const leaf = new THREE.Group();
  const addBar = (w, h, d, x, y, z = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), ironMat);
    m.position.set(x, y, z);
    m.castShadow = true;
    leaf.add(m);
  };
  // Outer vertical stiles
  addBar(0.032, height, 0.032, 0.016, height * 0.5);
  addBar(0.032, height, 0.032, width - 0.016, height * 0.5);
  // Horizontal rails (bottom, lower-mid, upper-mid, top)
  const railYs = [0.12, 0.24, height - 0.20, height - 0.08];
  for (const ry of railYs) addBar(width, 0.028, 0.028, width * 0.5, ry);
  // 6 slender vertical pickets with pointed finial tips above top rail
  const pickets = 6;
  for (let i = 0; i < pickets; i++) {
    const px = 0.11 + (i / (pickets - 1)) * (width - 0.22);
    addBar(0.018, height + 0.08, 0.018, px, (height + 0.08) * 0.5);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.020, 0.075, 4), ironMat);
    tip.position.set(px, height + 0.115, 0);
    tip.rotation.y = Math.PI * 0.25;
    leaf.add(tip);
  }
  // Decorative wrought-iron rings between double upper & lower rails
  const ringGeo = new THREE.TorusGeometry(0.052, 0.010, 6, 12);
  for (let i = 0; i < pickets - 1; i++) {
    const rx = 0.11 + ((i + 0.5) / (pickets - 1)) * (width - 0.22);
    for (const ry of [0.18, height - 0.14]) {
      const ring = new THREE.Mesh(ringGeo, ironMat);
      ring.position.set(rx, ry, 0);
      leaf.add(ring);
    }
  }
  return leaf;
}

/**
 * Adds a double-pitched roof slab pair + ridge cap centered along local X (width w, depth d).
 */
function addPitchedTombRoof(parent, w, d, eaveY, ridgeH, overX, overZ, roofMat, ridgeMat, tileU = 1.6, tileV = 1.2) {
  const hw = w * 0.5 + overX;
  const hd = d * 0.5 + overZ;
  const slopeLen = Math.hypot(hd, ridgeH);
  const uMax = (hw * 2) / tileU;
  const vMax = slopeLen / tileV;

  const buildSlope = (signZ) => {
    const geo = new THREE.BufferGeometry();
    const zE = signZ * hd;
    const positions = signZ > 0
      ? [-hw, eaveY, zE, hw, eaveY, zE, hw, eaveY + ridgeH, 0, -hw, eaveY, zE, hw, eaveY + ridgeH, 0, -hw, eaveY + ridgeH, 0]
      : [hw, eaveY, zE, -hw, eaveY, zE, -hw, eaveY + ridgeH, 0, hw, eaveY, zE, -hw, eaveY + ridgeH, 0, hw, eaveY + ridgeH, 0];
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vMax, 0, 0, uMax, vMax, 0, vMax], 2));
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, roofMat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
  };
  buildSlope(1);
  buildSlope(-1);

  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, hw * 2 + 0.04, 8), ridgeMat);
  ridge.rotation.z = Math.PI * 0.5;
  ridge.position.set(0, eaveY + ridgeH + 0.015, 0);
  ridge.castShadow = true;
  parent.add(ridge);
}

/**
 * Adds a vertical triangular plaster gable filling beneath a pitched roof along X or Z.
 */
function addTombGableTri(parent, baseW, baseY, peakH, xPos, mat) {
  const shape = new THREE.Shape();
  shape.moveTo(-baseW * 0.5, 0);
  shape.lineTo(baseW * 0.5, 0);
  shape.lineTo(0, peakH);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: false });
  geo.rotateY(Math.PI * 0.5);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(xPos - 0.04, baseY, 0);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
}

/**
 * Adds a recessed arched memorial niche frame + dark backing + veined marble plaque + sill.
 */
function addArchedNicheAssembly(parent, w, rectH, materials, darkMat, includePlaque = true) {
  const grp = new THREE.Group();
  const r = w * 0.5;

  // Molded surround ring
  const outer = new THREE.Shape();
  outer.moveTo(-(r + 0.08), -0.02);
  outer.lineTo(r + 0.08, -0.02);
  outer.lineTo(r + 0.08, rectH);
  outer.absarc(0, rectH, r + 0.08, 0, Math.PI, false);
  outer.closePath();
  const hole = new THREE.Path();
  hole.moveTo(-r, 0);
  hole.lineTo(r, 0);
  hole.lineTo(r, rectH);
  hole.absarc(0, rectH, r, 0, Math.PI, false);
  hole.closePath();
  outer.holes.push(hole);
  const rim = new THREE.Mesh(
    new THREE.ExtrudeGeometry(outer, { depth: 0.08, bevelEnabled: false, curveSegments: 14 }),
    materials.c27TombGreyStone
  );
  rim.castShadow = true;
  grp.add(rim);

  // Deep shadow recess backing
  const backShape = new THREE.Shape();
  backShape.moveTo(-r, 0);
  backShape.lineTo(r, 0);
  backShape.lineTo(r, rectH);
  backShape.absarc(0, rectH, r, 0, Math.PI, false);
  backShape.closePath();
  const backGeo = new THREE.ShapeGeometry(backShape, 14);
  const back = new THREE.Mesh(backGeo, darkMat);
  back.position.z = 0.015;
  grp.add(back);

  // Veined marble inscription plaque
  if (includePlaque) {
    const pw = w * 0.84;
    const ph = (rectH + r * 0.72) * 0.88;
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, 0.03), materials.c27TombMarblePlaque);
    plaque.position.set(0, ph * 0.5 + 0.03, 0.032);
    plaque.receiveShadow = true;
    grp.add(plaque);
  }

  // Projecting stone sill for flowers
  const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.06, 0.18), materials.c27TombGreyStone);
  sill.position.set(0, -0.025, 0.075);
  sill.castShadow = true;
  sill.receiveShadow = true;
  grp.add(sill);

  parent.add(grp);
  return grp;
}

/**
 * Adds a colorful village cemetery floral bouquet cluster with optional dark vase.
 */
function addFlowerBouquet(parent, x, y, z, seed, materials, scale = 1.0, withVase = false) {
  const rng = makeCemRng(seed);
  const palette = [0xe25d8a, 0xc73642, 0x9355b8, 0xe3782c, 0xf2ede4];
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.scale.setScalar(scale);

  let baseY = 0.06;
  if (withVase) {
    const vaseMat = new THREE.MeshStandardMaterial({ color: 0x4b423b, roughness: 0.85, metalness: 0.08 });
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.042, 0.15, 8), vaseMat);
    vase.position.y = 0.075;
    vase.castShadow = true;
    g.add(vase);
    baseY = 0.155;
  }

  const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(0.095, 0), materials.c27IvyGreen);
  foliage.scale.set(1.25, 0.82, 1.15);
  foliage.position.y = baseY;
  foliage.castShadow = true;
  g.add(foliage);

  const count = 6 + Math.floor(rng() * 4);
  for (let i = 0; i < count; i++) {
    const col = palette[Math.floor(rng() * palette.length)];
    const fm = new THREE.MeshStandardMaterial({ color: col, roughness: 0.78, metalness: 0.0 });
    const ang = (i / count) * Math.PI * 2 + rng() * 0.5;
    const rad = 0.03 + rng() * 0.085;
    const bloom = new THREE.Mesh(new THREE.SphereGeometry(0.030 + rng() * 0.018, 6, 5), fm);
    bloom.position.set(Math.cos(ang) * rad, baseY + 0.04 + rng() * 0.075, Math.sin(ang) * rad);
    g.add(bloom);
  }

  parent.add(g);
  return g;
}

/**
 * Builds the walled parish cemetery East/SE of Iglesia de la Asunción (C-27), matching
 * the user's drone blue-line boundary and real Pyrenean cemetery reference photos:
 * - Rubble stone South & West walls topped with 3D slanted "albardilla a sardinel" coping stones
 * - Walkable North black wrought-iron double gate flanked by stone gate pillars
 * - Dense climbing ivy drapery over the South back wall
 * - Lush terrain-conforming meadow grass Coons sheet + 3D grass tufts
 * - 2-tier family mausoleum, rusted wrought-iron grave fence, medium & low tiled niche vaults,
 *   low gabled ground crypts, tall white stone crosses (incl. paired twin cross), rounded
 *   medallion headstones, flush grave slabs, and colorful floral bouquets.
 */
function buildChurchCemetery(group, getElevation, materials, losaRoofMat, collisionPolys, buildingId) {
  const cemGroup = new THREE.Group();
  cemGroup.name = 'cementerio_parroquial_c27';
  group.add(cemGroup);

  const wallDryStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallStone.map,
    bumpMap: materials.c26WallStone.bumpMap,
    bumpScale: 0.18,
    roughness: 0.95,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const mortarMat = new THREE.MeshStandardMaterial({ color: 0x9c9990, roughness: 0.95, metalness: 0.0 });
  const copingStoneMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.94, metalness: 0.01 });
  const darkRidgeMat = new THREE.MeshStandardMaterial({ color: 0x454642, roughness: 0.9, metalness: 0.05 });

  // =========================================================================
  // 1. PERIMETER STONE WALLS WITH 3D SLANTED "A SARDINEL" COPING STONES
  // =========================================================================
  const cemSouthWall = [
    [30.80, -86.30],
    [26.50, -87.15],
    [21.20, -87.80],
    [15.85, -88.55],
  ];
  const cemWestWall = [
    [15.85, -88.55],
    [17.55, -93.05],
    [19.05, -97.15],
    [20.15, -100.25],
    [21.05, -101.00],
  ];

  const wallH = 0.94;
  const wallT = 0.44;
  const copingTransforms = [];
  const copingRng = makeCemRng(270421);

  const buildSardinelWall = (pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const segLen = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (segLen < 0.08) continue;
      const steps = Math.max(1, Math.ceil(segLen / 1.8));
      for (let k = 0; k < steps; k++) {
        const f0 = k / steps;
        const f1 = (k + 1) / steps;
        const a = [p0[0] + (p1[0] - p0[0]) * f0, p0[1] + (p1[1] - p0[1]) * f0];
        const b = [p0[0] + (p1[0] - p0[0]) * f1, p0[1] + (p1[1] - p0[1]) * f1];
        const gA = getElevation(a[0], a[1]);
        const gB = getElevation(b[0], b[1]);
        const botY = Math.min(gA, gB) - 1.35;
        const topA = gA + wallH;
        const topB = gB + wallH;

        addSlopedPrismCem(cemGroup, a, b, botY, botY, topA, topB, wallT, wallDryStoneMat, 2.2, 2.0);
        addSlopedPrismCem(cemGroup, a, b, topA - 0.02, topB - 0.02, topA + 0.07, topB + 0.07, 0.48, mortarMat, 1.8, 0.2);

        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const subLen = Math.hypot(dx, dz);
        const tx = dx / subLen;
        const tz = dz / subLen;
        const yaw = Math.atan2(-tz, tx);
        const stones = Math.max(2, Math.floor(subLen / 0.145));
        for (let s = 0; s < stones; s++) {
          const t = (s + 0.5) / stones;
          copingTransforms.push({
            x: a[0] + dx * t,
            y: topA + (topB - topA) * t + 0.095 + (copingRng() - 0.5) * 0.024,
            z: a[1] + dz * t,
            yaw,
            tilt: 0.40 + (copingRng() - 0.5) * 0.11,
            sx: 0.85 + copingRng() * 0.34,
            sy: 0.86 + copingRng() * 0.32,
            sz: 0.94 + copingRng() * 0.12,
          });
        }

        const nx = (dz / subLen) * 0.24;
        const nz = (-dx / subLen) * 0.24;
        registerCollisionPoly(collisionPolys, buildingId, {
          exterior: [
            [a[0] - nx, a[1] - nz],
            [b[0] - nx, b[1] - nz],
            [b[0] + nx, b[1] + nz],
            [a[0] + nx, a[1] + nz],
          ],
          holes: [],
        });
      }
    }
  };

  buildSardinelWall(cemSouthWall);
  buildSardinelWall(cemWestWall);

  // Single instanced mesh for all 3D slanted "a sardinel" coping stones
  const copingGeo = new THREE.BoxGeometry(0.08, 0.21, 0.41);
  const copingInst = new THREE.InstancedMesh(copingGeo, copingStoneMat, copingTransforms.length);
  copingInst.castShadow = true;
  copingInst.receiveShadow = true;
  const copingPalette = [0xa8a28e, 0xbfa982, 0x898b85, 0xc6b898, 0x969184];
  const dummy = new THREE.Object3D();
  dummy.rotation.order = 'YXZ';
  const color = new THREE.Color();
  copingTransforms.forEach((tr, idx) => {
    dummy.position.set(tr.x, tr.y, tr.z);
    dummy.rotation.set(0, tr.yaw, tr.tilt);
    dummy.scale.set(tr.sx, tr.sy, tr.sz);
    dummy.updateMatrix();
    copingInst.setMatrixAt(idx, dummy.matrix);
    color.setHex(copingPalette[Math.floor(copingRng() * copingPalette.length)]);
    copingInst.setColorAt(idx, color);
  });
  copingInst.instanceMatrix.needsUpdate = true;
  if (copingInst.instanceColor) copingInst.instanceColor.needsUpdate = true;
  cemGroup.add(copingInst);

  // Solid stone corner posts closing SW and SE wall junctions cleanly
  for (const [cx, cz] of [[15.85, -88.55], [30.80, -86.30]]) {
    const cg = getElevation(cx, cz);
    const postH = 1.25 + 0.9;
    const post = new THREE.Mesh(createBoxGeoUV(0.48, postH, 0.48, 2.2), wallDryStoneMat);
    post.position.set(cx, cg - 0.9 + postH * 0.5, cz);
    post.castShadow = true;
    post.receiveShadow = true;
    cemGroup.add(post);
  }

  // Dense ivy drapery cascading over crest and inner North face of cemSouthWall (image_3.png)
  const ivyRng = makeCemRng(270513);
  const ivySamples = 28;
  for (let i = 0; i < ivySamples; i++) {
    const t = 0.06 + (i / (ivySamples - 1)) * 0.89;
    const [ix, iz] = sampleCemPolyline(cemSouthWall, t);
    const [nxP, nzP] = sampleCemPolyline(cemSouthWall, Math.min(1, t + 0.02));
    const dx = nxP - ix;
    const dz = nzP - iz;
    const dl = Math.hypot(dx, dz) || 1;
    // Inward normal pointing North (-Z) into the cemetery
    let inX = -dz / dl;
    let inZ = dx / dl;
    if (inZ > 0) {
      inX = -inX;
      inZ = -inZ;
    }
    const gy = getElevation(ix, iz);
    const mounds = 2 + (i % 2);
    for (let m = 0; m < mounds; m++) {
      const sz = 0.34 + ivyRng() * 0.24;
      const mat = ivyRng() < 0.2 ? materials.c27IvyRust : materials.c27IvyGreen;
      const dome = new THREE.Mesh(new THREE.DodecahedronGeometry(sz, 1), mat);
      dome.scale.set(1.25 + ivyRng() * 0.45, 0.72 + ivyRng() * 0.40, 0.82 + ivyRng() * 0.30);
      const offsetIn = m === 0 ? 0.06 + ivyRng() * 0.14 : 0.30 + ivyRng() * 0.25;
      const yPos = m === 0 ? gy + 1.05 + ivyRng() * 0.30 : gy + 0.56 + ivyRng() * 0.52;
      dome.position.set(ix + inX * offsetIn + (ivyRng() - 0.5) * 0.22, yPos, iz + inZ * offsetIn + (ivyRng() - 0.5) * 0.18);
      dome.rotation.set(ivyRng() * 0.6, ivyRng() * Math.PI, ivyRng() * 0.6);
      dome.castShadow = true;
      dome.receiveShadow = true;
      cemGroup.add(dome);
    }
  }

  // =========================================================================
  // 2. NORTH GATE PILLARS & WALKABLE BLACK WROUGHT-IRON DOUBLE GATE
  // =========================================================================
  const pilW = [21.05, -101.00];
  const pilE = [22.80, -99.80];
  const gPilW = getElevation(pilW[0], pilW[1]);
  const gPilE = getElevation(pilE[0], pilE[1]);
  for (const [px, pz, pg] of [[pilW[0], pilW[1], gPilW], [pilE[0], pilE[1], gPilE]]) {
    const shaftH = 1.36 + 1.0;
    const shaft = new THREE.Mesh(createBoxGeoUV(0.50, shaftH, 0.50, 2.2), wallDryStoneMat);
    shaft.position.set(px, pg - 1.0 + shaftH * 0.5, pz);
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    cemGroup.add(shaft);

    const cap = new THREE.Mesh(createBoxGeoUV(0.58, 0.10, 0.58, 1.6), materials.c27CutStone);
    cap.position.set(px, pg + 1.40, pz);
    cap.castShadow = true;
    cap.receiveShadow = true;
    cemGroup.add(cap);

    // Collision strictly on the two stone gate pillars — clear walkable gap between them!
    registerCollisionPoly(collisionPolys, buildingId, {
      exterior: [
        [px - 0.24, pz - 0.24],
        [px + 0.24, pz - 0.24],
        [px + 0.24, pz + 0.24],
        [px - 0.24, pz + 0.24],
      ],
      holes: [],
    });
  }

  const gdx = pilE[0] - pilW[0];
  const gdz = pilE[1] - pilW[1];
  const gSpan = Math.hypot(gdx, gdz);
  const gux = gdx / gSpan;
  const guz = gdz / gSpan;
  const gateYaw = Math.atan2(-guz, gux);
  const gateBaseY = (gPilW + gPilE) * 0.5 + 0.08;

  const gateGroup = new THREE.Group();
  gateGroup.position.set(pilW[0] + gux * 0.25, gateBaseY, pilW[1] + guz * 0.25);
  gateGroup.rotation.y = gateYaw;
  cemGroup.add(gateGroup);

  // West leaf swung inward ~72° inviting visitors into the cemetery
  const westLeaf = createIronGateLeaf(0.77, 1.20, materials.iron);
  westLeaf.rotation.y = -1.26;
  gateGroup.add(westLeaf);

  // East leaf closed across half the gateway
  const eastLeaf = createIronGateLeaf(0.77, 1.20, materials.iron);
  eastLeaf.position.set(gSpan - 0.50, 0, 0);
  eastLeaf.rotation.y = Math.PI;
  gateGroup.add(eastLeaf);

  // =========================================================================
  // 3. LUSH TERRAIN-CONFORMING CEMETERY MEADOW & 3D WILD GRASS TUFTS
  // =========================================================================
  const northPoly = [[21.05, -101.00], [22.80, -99.80]];
  const southPoly = [[15.85, -88.55], [21.20, -87.80], [26.50, -87.15], [30.80, -86.30]];
  const westPoly = [[21.05, -101.00], [20.15, -100.25], [19.05, -97.15], [17.55, -93.05], [15.85, -88.55]];
  const eastPoly = [[22.80, -99.80], [24.30, -96.70], [26.30, -93.00], [28.50, -89.60], [30.80, -86.30]];

  cemGroup.add(
    buildCemeteryGrassSheet(northPoly, southPoly, westPoly, eastPoly, 16, 18, 0.062, getElevation, materials.c27CemeteryGrass, 4.2)
  );

  // Crossed-plane 3D grass tufts instanced across the meadow
  const solidSkip = [
    [23.00, -89.30, 1.55], // 2-tier mausoleum
    [20.30, -89.70, 1.05], // medium niche
    [18.55, -89.95, 0.78], // small niche W
    [27.60, -88.40, 0.85], // small niche E
    [18.65, -92.15, 0.95], // crypt W
    [25.55, -91.85, 0.90], // crypt E
  ];
  const tuftP1 = new THREE.PlaneGeometry(1, 1);
  const tuftP2 = new THREE.PlaneGeometry(1, 1);
  tuftP2.rotateY(Math.PI * 0.45);
  const tn1 = tuftP1.toNonIndexed();
  const tn2 = tuftP2.toNonIndexed();
  const tvCount = tn1.attributes.position.count + tn2.attributes.position.count;
  const tPos = new Float32Array(tvCount * 3);
  const tNorm = new Float32Array(tvCount * 3);
  const tUv = new Float32Array(tvCount * 2);
  tPos.set(tn1.attributes.position.array, 0);
  tPos.set(tn2.attributes.position.array, tn1.attributes.position.array.length);
  tNorm.set(tn1.attributes.normal.array, 0);
  tNorm.set(tn2.attributes.normal.array, tn1.attributes.normal.array.length);
  tUv.set(tn1.attributes.uv.array, 0);
  tUv.set(tn2.attributes.uv.array, tn1.attributes.uv.array.length);
  const tuftGeo = new THREE.BufferGeometry();
  tuftGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
  tuftGeo.setAttribute('normal', new THREE.BufferAttribute(tNorm, 3));
  tuftGeo.setAttribute('uv', new THREE.BufferAttribute(tUv, 2));

  const tuftRng = makeCemRng(270909);
  const c00 = northPoly[0];
  const c10 = northPoly[northPoly.length - 1];
  const c01 = southPoly[0];
  const c11 = southPoly[southPoly.length - 1];
  const tuftList = [];
  let guard = 0;
  while (tuftList.length < 150 && guard < 1200) {
    guard++;
    const u = 0.04 + tuftRng() * 0.92;
    const v = 0.05 + tuftRng() * 0.91;
    // Thin slightly along natural grassy walk path from the North gate
    if (v < 0.35 && u > 0.35 && u < 0.65 && tuftRng() < 0.65) continue;
    const tu = sampleCemPolyline(northPoly, u);
    const bu = sampleCemPolyline(southPoly, u);
    const lv = sampleCemPolyline(westPoly, v);
    const rv = sampleCemPolyline(eastPoly, v);
    const tx =
      (1 - v) * tu[0] + v * bu[0] + (1 - u) * lv[0] + u * rv[0] -
      ((1 - u) * (1 - v) * c00[0] + u * (1 - v) * c10[0] + (1 - u) * v * c01[0] + u * v * c11[0]);
    const tz =
      (1 - v) * tu[1] + v * bu[1] + (1 - u) * lv[1] + u * rv[1] -
      ((1 - u) * (1 - v) * c00[1] + u * (1 - v) * c10[1] + (1 - u) * v * c01[1] + u * v * c11[1]);
    if (solidSkip.some(([sx, sz, rad]) => Math.hypot(tx - sx, tz - sz) < rad)) continue;
    const h = 0.22 + tuftRng() * 0.22;
    const w = 0.45 + tuftRng() * 0.33;
    tuftList.push({
      x: tx,
      y: getElevation(tx, tz) + 0.05 + h * 0.34,
      z: tz,
      sx: w,
      sy: h,
      ry: tuftRng() * Math.PI * 2,
      r: 0.72 + tuftRng() * 0.20,
      g: 1.02 + tuftRng() * 0.18,
      b: 0.56 + tuftRng() * 0.16,
    });
  }
  const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.sanVicenteGrassTuft, tuftList.length);
  tuftInst.receiveShadow = true;
  const tDummy = new THREE.Object3D();
  tuftList.forEach((p, idx) => {
    tDummy.position.set(p.x, p.y, p.z);
    tDummy.rotation.set(0, p.ry, 0);
    tDummy.scale.set(p.sx, p.sy, p.sx);
    tDummy.updateMatrix();
    tuftInst.setMatrixAt(idx, tDummy.matrix);
    color.setRGB(p.r, p.g, p.b);
    tuftInst.setColorAt(idx, color);
  });
  tuftInst.instanceMatrix.needsUpdate = true;
  if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
  cemGroup.add(tuftInst);

  // =========================================================================
  // 4. AUTHENTIC PYRENEAN TOMBS, MAUSOLEUMS, CROSSES, HEADSTONES & FLOWERS
  // =========================================================================

  // 4A. Grand 2-Tier Family Mausoleum (Panteón de Nichos) at (23.00, -89.30)
  {
    const mx = 23.00;
    const mz = -89.30;
    const my = getElevation(mx, mz);
    const mYaw = Math.PI - 0.14;
    const mw = 2.40;
    const md = 1.42;
    const mh = 2.08;
    const buried = 0.50;

    const mg = new THREE.Group();
    mg.position.set(mx, my, mz);
    mg.rotation.y = mYaw;
    cemGroup.add(mg);

    // Main plastered body deeply buried on the slope
    const body = new THREE.Mesh(createBoxGeoUV(mw, mh + buried, md, 2.4), materials.c27TombPlaster);
    body.position.set(0, (mh - buried) * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    mg.add(body);

    // 4 proud corner pilasters
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = new THREE.Mesh(createBoxGeoUV(0.22, mh + buried, 0.22, 2.2), materials.c27TombPlaster);
        pil.position.set(sx * (mw * 0.5 - 0.06), (mh - buried) * 0.5, sz * (md * 0.5 - 0.06));
        pil.castShadow = true;
        pil.receiveShadow = true;
        mg.add(pil);
      }
    }
    // Horizontal mid-tier and eave cornices
    for (const [cy, ch, pad] of [[1.02, 0.09, 0.10], [mh - 0.05, 0.12, 0.16]]) {
      const cornice = new THREE.Mesh(createBoxGeoUV(mw + pad, ch, md + pad, 2.4), materials.c27TombGreyStone);
      cornice.position.set(0, cy, 0);
      cornice.castShadow = true;
      mg.add(cornice);
    }
    // Subtle recessed side frame on +Z face (facing NNE toward North gate)
    const panelBorder = new THREE.Mesh(createBoxGeoUV(mw - 0.72, mh - 0.48, 0.03, 2.0), materials.c27TombGreyStone);
    panelBorder.position.set(0, 1.04, md * 0.5 + 0.005);
    mg.add(panelBorder);
    const panelInner = new THREE.Mesh(createBoxGeoUV(mw - 0.86, mh - 0.62, 0.036, 2.0), materials.c27TombPlaster);
    panelInner.position.set(0, 1.04, md * 0.5 + 0.012);
    mg.add(panelInner);

    // Two stacked arched memorial niches on -X gable end (facing ESE / street 1C)
    const lowerNiche = addArchedNicheAssembly(mg, 0.72, 0.42, materials, materials.belfryDark, true);
    lowerNiche.position.set(-mw * 0.5 - 0.01, 0.18, 0);
    lowerNiche.rotation.y = -Math.PI * 0.5;
    addFlowerBouquet(mg, -mw * 0.5 - 0.11, 0.18, 0.16, 2731, materials, 0.82, false);

    const upperNiche = addArchedNicheAssembly(mg, 0.72, 0.42, materials, materials.belfryDark, true);
    upperNiche.position.set(-mw * 0.5 - 0.01, 1.12, 0);
    upperNiche.rotation.y = -Math.PI * 0.5;
    addFlowerBouquet(mg, -mw * 0.5 - 0.11, 1.12, -0.14, 2732, materials, 0.90, false);

    // Gable triangles & pitched rough Pyrenean slate roof
    addTombGableTri(mg, md, mh, 0.44, -mw * 0.5 + 0.04, materials.c27TombPlaster);
    addTombGableTri(mg, md, mh, 0.44, mw * 0.5 - 0.04, materials.c27TombPlaster);
    addPitchedTombRoof(mg, mw, md, mh, 0.44, 0.18, 0.18, losaRoofMat, darkRidgeMat, 2.0, 1.6);

    registerOrientedBoxCollision(collisionPolys, buildingId, mx, mz, 2.44, 1.46, mYaw);
  }

  // 4B. Ornate Rusted Wrought-Iron Grave Fence in front of main mausoleum (23.15, -90.82)
  {
    const fx = 23.15;
    const fz = -90.82;
    const fy = getElevation(fx, fz);
    const fYaw = Math.PI - 0.14;
    const fw = 2.30;
    const fd = 1.32;
    const fh = 0.86;
    const fg = new THREE.Group();
    fg.position.set(fx, fy, fz);
    fg.rotation.y = fYaw;
    cemGroup.add(fg);

    const addRustBox = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), materials.c27RustIron);
      m.position.set(x, y, z);
      m.castShadow = true;
      fg.add(m);
    };
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addRustBox(0.045, fh + 0.42, 0.045, sx * fw * 0.5, (fh - 0.42) * 0.5, sz * fd * 0.5);
      }
    }
    const ringGeo = new THREE.TorusGeometry(0.052, 0.009, 6, 10);
    const buildFenceSide = (len, x, z, ry) => {
      const sGrp = new THREE.Group();
      sGrp.position.set(x, 0, z);
      sGrp.rotation.y = ry;
      for (const ryRail of [0.10, fh - 0.19, fh - 0.02]) {
        const r = new THREE.Mesh(new THREE.BoxGeometry(len, 0.024, 0.024), materials.c27RustIron);
        r.position.set(0, ryRail, 0);
        r.castShadow = true;
        sGrp.add(r);
      }
      const nBars = Math.max(4, Math.floor(len / 0.16));
      for (let i = 1; i < nBars; i++) {
        const bx = -len * 0.5 + (i / nBars) * len;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.015, fh + 0.16, 0.015), materials.c27RustIron);
        bar.position.set(bx, (fh - 0.16) * 0.5, 0);
        sGrp.add(bar);
        if (i < nBars) {
          const ring = new THREE.Mesh(ringGeo, materials.c27RustIron);
          ring.position.set(bx + (len / nBars) * 0.5, fh - 0.105, 0);
          if (bx + (len / nBars) * 0.5 < len * 0.5 - 0.05) sGrp.add(ring);
        }
      }
      fg.add(sGrp);
    };
    buildFenceSide(fw, 0, fd * 0.5, 0);
    buildFenceSide(fd, -fw * 0.5, 0, Math.PI * 0.5);
    buildFenceSide(fd, fw * 0.5, 0, Math.PI * 0.5);

    addFlowerBouquet(fg, -fw * 0.42, 0.56, fd * 0.5 + 0.05, 2741, materials, 1.05, false);
    addFlowerBouquet(fg, fw * 0.40, 0.06, fd * 0.5 + 0.08, 2742, materials, 1.00, true);
    registerOrientedBoxCollision(collisionPolys, buildingId, fx, fz, 2.32, 1.34, fYaw);
  }

  // 4C. Medium Gable-Roofed Niche Vault at (20.30, -89.70)
  {
    const nx = 20.30;
    const nz = -89.70;
    const ny = getElevation(nx, nz);
    const nYaw = Math.PI - 0.14;
    const nw = 1.52;
    const nd = 1.18;
    const nh = 1.58;
    const buried = 0.48;
    const ng = new THREE.Group();
    ng.position.set(nx, ny, nz);
    ng.rotation.y = nYaw;
    cemGroup.add(ng);

    const body = new THREE.Mesh(createBoxGeoUV(nw, nh + buried, nd, 2.2), materials.c27TombPlaster);
    body.position.set(0, (nh - buried) * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    ng.add(body);

    const niche = addArchedNicheAssembly(ng, 0.68, 0.46, materials, materials.belfryDark, true);
    niche.position.set(0, 0.36, nd * 0.5 + 0.01);
    addFlowerBouquet(ng, 0.16, 0.36, nd * 0.5 + 0.12, 2751, materials, 0.85, false);

    addTombGableTri(ng, nd, nh, 0.36, -nw * 0.5 + 0.04, materials.c27TombPlaster);
    addTombGableTri(ng, nd, nh, 0.36, nw * 0.5 - 0.04, materials.c27TombPlaster);
    addPitchedTombRoof(ng, nw, nd, nh, 0.36, 0.16, 0.16, materials.c27TombTileRoof, darkRidgeMat, 1.4, 1.0);
    registerOrientedBoxCollision(collisionPolys, buildingId, nx, nz, 1.56, 1.22, nYaw);
  }

  // 4D. Two Small Low Pitched-Roof Niche Boxes
  // West low niche (18.55, -89.95)
  {
    const sx = 18.55;
    const sz = -89.95;
    const sy = getElevation(sx, sz);
    const sYaw = Math.PI - 0.14;
    const sw = 1.04;
    const sd = 0.94;
    const sh = 1.06;
    const sg = new THREE.Group();
    sg.position.set(sx, sy, sz);
    sg.rotation.y = sYaw;
    cemGroup.add(sg);

    const body = new THREE.Mesh(createBoxGeoUV(sw, sh + 0.46, sd, 2.0), materials.c27TombPlaster);
    body.position.set(0, (sh - 0.46) * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    sg.add(body);

    const niche = addArchedNicheAssembly(sg, 0.52, 0.34, materials, materials.belfryDark, true);
    niche.position.set(0, 0.16, sd * 0.5 + 0.01);
    addFlowerBouquet(sg, -0.10, 0.16, sd * 0.5 + 0.10, 2761, materials, 0.78, false);

    addTombGableTri(sg, sd, sh, 0.26, -sw * 0.5 + 0.04, materials.c27TombPlaster);
    addTombGableTri(sg, sd, sh, 0.26, sw * 0.5 - 0.04, materials.c27TombPlaster);
    addPitchedTombRoof(sg, sw, sd, sh, 0.26, 0.13, 0.14, materials.c27TombTileRoof, darkRidgeMat, 1.2, 0.9);
    registerOrientedBoxCollision(collisionPolys, buildingId, sx, sz, 1.08, 0.98, sYaw);
  }

  // East ogee-gabled deep niche (27.60, -88.40) matching foreground-left shrine of image_3.png
  {
    const sx = 27.60;
    const sz = -88.40;
    const sy = getElevation(sx, sz);
    const sYaw = Math.PI - 0.25;
    const sw = 1.16;
    const sd = 1.04;
    const sh = 1.12;
    const sg = new THREE.Group();
    sg.position.set(sx, sy, sz);
    sg.rotation.y = sYaw;
    cemGroup.add(sg);

    const body = new THREE.Mesh(createBoxGeoUV(sw, sh + 0.46, sd, 2.0), materials.c27TombPlaster);
    body.position.set(0, (sh - 0.46) * 0.5, 0);
    body.castShadow = true;
    body.receiveShadow = true;
    sg.add(body);

    const niche = addArchedNicheAssembly(sg, 0.62, 0.40, materials, materials.belfryDark, true);
    niche.position.set(0, 0.18, sd * 0.5 + 0.01);
    // Small ogee gable finial crest on front
    const crest = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.10, 10), materials.c27TombGreyStone);
    crest.rotation.x = Math.PI * 0.5;
    crest.position.set(0, sh + 0.26, sd * 0.5 + 0.08);
    sg.add(crest);

    addFlowerBouquet(sg, -0.14, 0.18, sd * 0.5 + 0.11, 2762, materials, 0.85, false);
    addFlowerBouquet(sg, 0.06, sh + 0.30, 0.0, 2763, materials, 1.05, true);

    // Flat weathered grey stone ground slab extending forward into grass
    const slab = new THREE.Mesh(createBoxGeoUV(0.95, 0.26, 1.45, 1.8), materials.c27TombGreyStone);
    slab.position.set(0, -0.06, sd * 0.5 + 0.72);
    slab.receiveShadow = true;
    sg.add(slab);

    addTombGableTri(sg, sd, sh, 0.28, -sw * 0.5 + 0.04, materials.c27TombPlaster);
    addTombGableTri(sg, sd, sh, 0.28, sw * 0.5 - 0.04, materials.c27TombPlaster);
    addPitchedTombRoof(sg, sw, sd, sh, 0.28, 0.14, 0.15, materials.c27TombTileRoof, darkRidgeMat, 1.2, 0.9);
    registerOrientedBoxCollision(collisionPolys, buildingId, sx, sz, 1.20, 1.08, sYaw);
  }

  // 4E. Two Low Gabled Ground Crypts (corrugated grey tile lid a dos aguas)
  const addGroundCrypt = (cx, cz, yaw, len, wid, baseH, ridgeH) => {
    const cy = getElevation(cx, cz);
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    cg.rotation.y = yaw;
    cemGroup.add(cg);

    const buried = 0.45;
    const base = new THREE.Mesh(createBoxGeoUV(len, baseH + buried, wid, 2.0), materials.c27TombPlaster);
    base.position.set(0, (baseH - buried) * 0.5, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    cg.add(base);

    addTombGableTri(cg, wid, baseH, ridgeH, -len * 0.5 + 0.04, materials.c27TombPlaster);
    addTombGableTri(cg, wid, baseH, ridgeH, len * 0.5 - 0.04, materials.c27TombPlaster);
    addPitchedTombRoof(cg, len, wid, baseH, ridgeH, 0.08, 0.10, materials.c27TombTileRoof, darkRidgeMat, 1.3, 0.9);
    registerOrientedBoxCollision(collisionPolys, buildingId, cx, cz, len + 0.03, wid + 0.03, yaw);
  };
  addGroundCrypt(18.65, -92.15, 1.22, 1.75, 0.96, 0.54, 0.40);
  addGroundCrypt(25.55, -91.85, -1.04, 1.62, 0.92, 0.50, 0.36);

  // 4F. Three Tall Pale-White Stone Cross Monuments (incl. paired twin cross of image_3/image_4)
  const addWhiteStoneCross = (cx, cz, yaw, { paired = false, withSlab = false, flowerSeed = 2770 }) => {
    const cy = getElevation(cx, cz);
    const cg = new THREE.Group();
    cg.position.set(cx, cy, cz);
    cg.rotation.y = yaw;
    cemGroup.add(cg);

    const buildOneCross = (offX, tiltZ) => {
      const one = new THREE.Group();
      one.position.set(offX, 0, 0);
      one.rotation.z = tiltZ;

      const lowPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.68, 0.36), materials.c27TombWhiteStone);
      lowPlinth.position.set(0, -0.04, 0); // -0.38..+0.30
      lowPlinth.castShadow = true;
      lowPlinth.receiveShadow = true;
      one.add(lowPlinth);

      const upPlinth = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.24), materials.c27TombWhiteStone);
      upPlinth.position.set(0, 0.46, 0); // +0.30..+0.62
      upPlinth.castShadow = true;
      upPlinth.receiveShadow = true;
      one.add(upPlinth);

      const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.22, 0.02), materials.c27TombMarblePlaque);
      plaque.position.set(0, 0.45, 0.125);
      one.add(plaque);

      const vShaft = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.95, 0.11), materials.c27TombWhiteStone);
      vShaft.position.set(0, 1.095, 0);
      vShaft.castShadow = true;
      vShaft.receiveShadow = true;
      one.add(vShaft);

      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.13, 0.11), materials.c27TombWhiteStone);
      hBar.position.set(0, 1.28, 0);
      hBar.castShadow = true;
      hBar.receiveShadow = true;
      one.add(hBar);

      cg.add(one);
    };

    buildOneCross(0, 0);
    if (paired) buildOneCross(0.22, -0.045);

    if (withSlab) {
      const slab = new THREE.Mesh(createBoxGeoUV(0.72, 0.24, 1.65, 1.8), materials.c27TombGreyStone);
      slab.position.set(0.06, -0.03, 0.96); // buried -0.15, rising +0.09
      slab.castShadow = true;
      slab.receiveShadow = true;
      cg.add(slab);
    }

    addFlowerBouquet(cg, -0.16, 0.06, 0.28, flowerSeed, materials, 1.08, false);
    if (paired) {
      addFlowerBouquet(cg, 0.22, 0.96, 0.10, flowerSeed + 7, materials, 0.72, false);
    }
  };
  addWhiteStoneCross(20.55, -93.85, Math.PI + 0.30, { paired: true, withSlab: true, flowerSeed: 2771 });
  addWhiteStoneCross(25.05, -89.45, Math.PI - 0.14, { paired: false, withSlab: false, flowerSeed: 2772 });
  addWhiteStoneCross(23.80, -94.30, -1.04, { paired: false, withSlab: true, flowerSeed: 2773 });

  // 4G. Three Rounded-Top Grey Stone Headstones (Lápidas con Medallón)
  const addRoundedHeadstone = (hx, hz, yaw, flowerSeed) => {
    const hy = getElevation(hx, hz);
    const hg = new THREE.Group();
    hg.position.set(hx, hy, hz);
    hg.rotation.y = yaw;
    cemGroup.add(hg);

    const base = new THREE.Mesh(createBoxGeoUV(0.72, 0.50, 0.26, 1.6), materials.c27TombGreyStone);
    base.position.set(0, -0.13, 0); // -0.38..+0.12
    base.castShadow = true;
    base.receiveShadow = true;
    hg.add(base);

    const steleShape = new THREE.Shape();
    steleShape.moveTo(-0.32, 0);
    steleShape.lineTo(0.32, 0);
    steleShape.lineTo(0.32, 0.62);
    steleShape.quadraticCurveTo(0.32, 0.88, 0.0, 0.96);
    steleShape.quadraticCurveTo(-0.32, 0.88, -0.32, 0.62);
    steleShape.closePath();
    const steleGeo = new THREE.ExtrudeGeometry(steleShape, { depth: 0.13, bevelEnabled: false, curveSegments: 14 });
    const stele = new THREE.Mesh(steleGeo, materials.c27TombGreyStone);
    stele.position.set(0, 0.10, -0.065);
    stele.castShadow = true;
    stele.receiveShadow = true;
    hg.add(stele);

    const medallion = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.03, 12), materials.c27TombWhiteStone);
    medallion.rotation.x = Math.PI * 0.5;
    medallion.scale.set(0.86, 1.0, 1.06);
    medallion.position.set(0, 0.72, 0.072);
    hg.add(medallion);

    const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.025), materials.c27TombMarblePlaque);
    plaque.position.set(0, 0.36, 0.068);
    hg.add(plaque);

    // Low rectangular stone grave curb framing grassy earth
    const cw = 0.76;
    const cd = 1.32;
    const ch = 0.38;
    const cy = -0.03; // -0.22..+0.16
    const addCurb = (w, d, x, z) => {
      const m = new THREE.Mesh(createBoxGeoUV(w, ch, d, 1.8), materials.c27TombGreyStone);
      m.position.set(x, cy, z);
      m.castShadow = true;
      m.receiveShadow = true;
      hg.add(m);
    };
    addCurb(cw, 0.10, 0, cd);
    addCurb(0.10, cd, -cw * 0.5 + 0.05, cd * 0.5);
    addCurb(0.10, cd, cw * 0.5 - 0.05, cd * 0.5);

    addFlowerBouquet(hg, 0.0, 0.94, 0.06, flowerSeed, materials, 0.88, false);
  };
  addRoundedHeadstone(26.10, -89.30, Math.PI - 0.16, 2781);
  addRoundedHeadstone(22.55, -95.95, Math.PI + 0.22, 2782);
  addRoundedHeadstone(20.40, -96.45, 1.22, 2783);

  // 4H. Two Weathered Flush Ground Grave Slabs
  const addFlatSlab = (sx, sz, yaw, w, d, flowerSeed) => {
    const sy = getElevation(sx, sz);
    const sg = new THREE.Group();
    sg.position.set(sx, sy, sz);
    sg.rotation.y = yaw;
    cemGroup.add(sg);

    const slab = new THREE.Mesh(createBoxGeoUV(w, 0.30, d, 1.8), materials.c27TombGreyStone);
    slab.position.set(0, -0.07, 0); // -0.22..+0.08
    slab.receiveShadow = true;
    sg.add(slab);

    const rim = new THREE.Mesh(createBoxGeoUV(w + 0.06, 0.04, d + 0.06, 1.8), materials.c27TombWhiteStone);
    rim.position.set(0, 0.075, 0);
    sg.add(rim);

    addFlowerBouquet(sg, 0, 0.09, -d * 0.36, flowerSeed, materials, 0.82, true);
  };
  addFlatSlab(22.90, -93.10, Math.PI - 0.12, 0.74, 1.58, 2791);
  addFlatSlab(21.45, -98.15, Math.PI + 0.20, 0.70, 1.46, 2792);
}
