import * as THREE from 'three';
import { registerCollisionPoly } from './houses/helpers.js';

/**
 * Agricultural forage field exclusion polygons used to strip misplaced
 * procedural pine/oak trees out of open pastures while keeping real forest
 * slopes and Río Ara riparian woodland intact.
 */
const FORAGE_FIELD_EXCLUSION_POLYS = [
  // 1. Main NW / North / West forage valley (farms C-36..C-42 -> village edge -> Río Ara road)
  [
    [-440, -440], [-125, -440], [-115, -395], [-65, -350], [-15, -305],
    [30, -275], [78, -245], [82, -210], [54, -162], [32, -125],
    [22, -98], [35, -66], [5, -44], [-18, -22], [-25, 10], [-50, 38], [-58, 46],
    [-125, 45], [-164, 18], [-198, -8], [-248, -32], [-310, -52],
    [-380, -76], [-440, -90],
  ],
  // 2. East forage pasture behind C-14 / C-20 / C-19
  [
    [72, -48], [118, -58], [166, -56], [174, -18], [150, 32], [105, 52], [76, 32], [72, -10],
  ],
];

/**
 * 32 terrain-following dry-stone field boundary walls (~2,478 m total) traced
 * directly along visible parcel furrows (surcos) on the PNOA orthophoto.
 */
const FIELD_WALL_POLYLINES = [
  // W_N1: Great curved northern terrace wall (C-36 NE -> curving E -> NE corner of tan field)
  [[-196, -172], [-168, -188], [-144, -206], [-128, -228], [-114, -240], [-88, -252], [-60, -250], [-36, -242], [-10, -232], [10, -235], [28, -249], [46, -264]],
  // W_N2: Iconic curving crescent terrace wall inside central green meadow
  [[-42, -242], [-62, -234], [-84, -222], [-102, -206], [-102, -194], [-88, -180], [-70, -165], [-52, -152], [-36, -138]],
  // W_N3: North-South dividing furrow from W_N1 up toward Río Ara road
  [[-86, -252], [-82, -274], [-68, -296], [-86, -314], [-93, -330], [-80, -342]],
  // W_N4a: West wall of NE tan field (north of village road)
  [[16, -239], [25, -214], [34, -186], [38, -174]],
  // W_N4b: NE & SE borders of NE tan field (strictly clear of the white North road)
  [[46, -264], [62, -250], [72, -238], [58, -212], [44, -186], [38, -174]],
  // W_N5a: Dividing wall from crescent down to NE corner of big tan field
  [[-48, -150], [-56, -132], [-64, -114]],
  // W_N5b: Wall East from big tan field toward C-29/C-30
  [[-64, -114], [-44, -109], [-26, -106]],
  // W_N6a: Diagonal furrow from lone leafy tree SE to NW corner of big tan field
  [[-156, -174], [-144, -148], [-132, -136], [-118, -124]],
  // W_N6b: Tree-lined furrow connecting lone tree NE up to W_N1
  [[-156, -174], [-142, -198], [-132, -218], [-128, -228]],
  // W_FNW1: Zig-zag furrow East of northern farm track (top of drone screenshot)
  [[-260, -204], [-232, -226], [-212, -248], [-194, -268], [-200, -296], [-202, -318], [-192, -342]],
  // W_FNW2: Inner rectangular furrow NW of C-36
  [[-278, -306], [-242, -274], [-266, -248]],
  // W_FNW2b: Connecting furrow SE from inner rectangle to W_FNW1
  [[-242, -274], [-212, -248]],
  // W_FNW3a: Northern border West of upper-center tan field
  [[-262, -354], [-226, -354], [-192, -342]],
  // W_FNW3b: Diagonal furrow along SE edge of upper-center tan field
  [[-132, -334], [-114, -356], [-98, -376]],
  // W_FNW4: Dividing furrows West of northern farm track
  [[-374, -242], [-346, -256], [-312, -262]],
  [[-346, -214], [-322, -196], [-296, -218]],
  // W_W1: Tree-lined N-S wall between West green pasture and Central big tan field
  [[-118, -124], [-123, -104], [-128, -82], [-132, -62], [-137, -48]],
  // W_W2: North wall of big central tan field
  [[-118, -124], [-96, -122], [-78, -118], [-64, -114]],
  // W_W3: N-S wall dividing big central tan field from East tan fields
  [[-74, -117], [-72, -96], [-69, -81], [-61, -76], [-66, -54], [-74, -36], [-84, -22], [-92, -13]],
  // W_W4: E-W dividing wall connecting cleanly into existing FIELD-DIV-WALL at [-8, -66]
  [[-69, -81], [-44, -76], [-22, -71], [-8, -66]],
  // W_W4b: West boundary wall of C-27 lower orchard down to W_W4
  [[-7, -96], [-7, -78], [-12, -68]],
  // W_W5a: Upper curving furrow dividing East tan field from lower terrace
  [[-70, -46], [-50, -44], [-30, -42], [-16, -42]],
  // W_W5b: Upper boundary of terraced green huertos North of entry road
  [[-86, -18], [-66, -21], [-46, -22], [-28, -22]],
  // W_W5c: Dividing wall between left & right terraced huertos (stops clear of entry road)
  [[-52, -22], [-56, -1]],
  // W_W6a: Roadside stone wall along NE edge of rural access road (with 2 natural 5m farm openings)
  [[-222, -122], [-202, -90], [-182, -70]],
  [[-175, -64], [-142, -44]],
  [[-134, -39], [-96, -15]],
  // W_W6b: SW hillside furrow wall separating lower triangular field from green slope
  [[-260, -88], [-242, -72], [-212, -55], [-180, -45], [-148, -38]],
  // W_W6c: Tree-lined dividing wall between the two green meadows South of entry road
  [[-148, -32], [-158, -14], [-168, 4]],
  // W_W6d: South border wall of green meadow above C-32
  [[-124, 34], [-96, 35], [-62, 35]],
  // W_E1: West stone border wall of East forage pasture
  [[112, -52], [96, -30], [84, -18], [92, 0], [84, 22]],
  // W_E2: NE stone border wall of East forage pasture
  [[138, -54], [156, -38], [172, -26]],
];

/**
 * 62 small leafy broadleaved hedgerow trees placed strictly where real crowns
 * are visible along the field borders on the PNOA satellite imagery: [x, z, scale].
 */
const FIELD_LEAFY_TREES = [
  // NW / North forage fields (hero view of drone screenshot)
  [-222, -154, 0.72], [-153, -175, 1.12], [-152, -138, 0.72], [-140, -203, 0.65],
  [-135, -214, 0.68], [-128, -225, 0.78], [-118, -236, 0.62], [-92, -252, 0.88],
  [-100, -213, 0.60], [-78, -229, 1.02], [-74, -238, 0.84], [-56, -240, 1.10],
  [-46, -240, 0.96], [-38, -241, 0.76], [-30, -235, 1.04], [-18, -231, 1.12],
  [-8, -229, 1.06], [16, -216, 1.02], [21, -206, 0.74], [28, -214, 0.82],
  [-18, -162, 0.68], [-44, -142, 0.82], [-28, -132, 1.08], [-18, -124, 1.04],
  [-56, -112, 0.72], [51, -246, 0.74], [58, -216, 0.90], [61, -242, 0.80],
  // West & Near-Village fields
  [-121, -121, 0.96], [-124, -104, 0.76], [-128, -88, 0.74], [-132, -68, 0.86],
  [-136, -50, 1.08], [-77, -117, 0.94], [-64, -77, 0.65], [-74, -40, 0.72],
  [-80, -25, 1.02], [-93, -15, 0.98], [-105, -24, 0.90], [-82, 4, 1.10],
  [-30, -32, 1.06], [-22, -41, 0.86], [-148, -32, 1.02], [-156, -16, 0.84],
  [-164, 0, 0.78], [-158, 12, 0.88], [-124, 24, 0.84], [-202, -52, 0.72],
  [-224, -62, 0.76], [-244, -74, 0.86],
  // Far-NW fields around farms
  [-249, -172, 0.96], [-292, -214, 1.04], [-319, -269, 0.86], [-344, -296, 1.10],
  // East forage pasture
  [108, -21, 0.68], [132, -32, 0.72], [142, -16, 0.88], [118, 34, 0.90],
  [88, -12, 1.02], [96, -34, 0.74], [146, -42, 1.10], [154, -28, 1.06],
];

function pointInPoly(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const zi = poly[i][1];
    const xj = poly[j][0];
    const zj = poly[j][1];
    const intersect = ((zi > z) !== (zj > z)) && (x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Returns true if world coordinate (x, z) lies inside one of the open forage
 * field exclusion zones where random procedural forest pines should not spawn.
 */
export function isInsideForageField(x, z) {
  for (const poly of FORAGE_FIELD_EXCLUSION_POLYS) {
    if (pointInPoly(x, z, poly)) return true;
  }
  return false;
}

function mergeNonIndexedGeometries(geos) {
  const converted = geos.map((g) => {
    const ng = g.index ? g.toNonIndexed() : g.clone();
    if (!ng.attributes.normal) ng.computeVertexNormals();
    return ng;
  });
  let totalVerts = 0;
  for (const ng of converted) totalVerts += ng.attributes.position.count;
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const ng of converted) {
    const pos = ng.attributes.position.array;
    const norm = ng.attributes.normal.array;
    positions.set(pos, offset);
    normals.set(norm, offset);
    offset += pos.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  return out;
}

function pushQuad(posArr, uvArr, q0, q1, q2, q3, uv0, uv1, uv2, uv3) {
  posArr.push(...q0, ...q1, ...q2, ...q0, ...q2, ...q3);
  uvArr.push(...uv0, ...uv1, ...uv2, ...uv0, ...uv2, ...uv3);
}

function appendSlopedPrism(posArr, uvArr, pA, pB, botYA, botYB, topYA, topYB, width, uvScaleU, uvScaleV, capStart, capEnd) {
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

  // Left & right faces
  pushQuad(
    posArr, uvArr,
    [aL[0], botYA, aL[1]], [aL[0], topYA, aL[1]], [bL[0], topYB, bL[1]], [bL[0], botYB, bL[1]],
    [0, 0], [0, vA], [uLen, vB], [uLen, 0]
  );
  pushQuad(
    posArr, uvArr,
    [bR[0], botYB, bR[1]], [bR[0], topYB, bR[1]], [aR[0], topYA, aR[1]], [aR[0], botYA, aR[1]],
    [0, 0], [0, vB], [uLen, vA], [uLen, 0]
  );
  // Top face
  pushQuad(
    posArr, uvArr,
    [aL[0], topYA, aL[1]], [aR[0], topYA, aR[1]], [bR[0], topYB, bR[1]], [bL[0], topYB, bL[1]],
    [0, 0], [0, uWid], [uLen, uWid], [uLen, 0]
  );
  if (capStart) {
    pushQuad(
      posArr, uvArr,
      [aR[0], botYA, aR[1]], [aR[0], topYA, aR[1]], [aL[0], topYA, aL[1]], [aL[0], botYA, aL[1]],
      [0, 0], [0, vA], [uWid, vA], [uWid, 0]
    );
  }
  if (capEnd) {
    pushQuad(
      posArr, uvArr,
      [bL[0], botYB, bL[1]], [bL[0], topYB, bL[1]], [bR[0], topYB, bR[1]], [bR[0], botYB, bR[1]],
      [0, 0], [0, vB], [uWid, vB], [uWid, 0]
    );
  }
}

/**
 * Builds all 32 batched dry-stone forage field boundary walls (with jumpable
 * collisions) and 62 satellite-matched small leafy broadleaved hedgerow trees.
 */
export function buildForageFieldsWallsAndTrees(scene, getElevation, materials, collisionPolys) {
  const group = new THREE.Group();
  group.name = 'forage_fields_walls_and_trees';
  scene.add(group);

  // =========================================================================
  // 1. BATCHED DRY-STONE FIELD BOUNDARY WALLS (2 draw calls total)
  // =========================================================================
  const wallPos = [];
  const wallUvs = [];
  const capPos = [];
  const capUvs = [];
  const wallW = 0.56;
  const capW = 0.62;
  const buryDepth = 1.20;
  const hAt = (x, z) => 0.94 + Math.sin(x * 0.13 + z * 0.17) * 0.08;

  for (const pts of FIELD_WALL_POLYLINES) {
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const segLen = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (segLen < 0.2) continue;

      const steps = Math.max(1, Math.ceil(segLen / 4.0));
      for (let k = 0; k < steps; k++) {
        const f0 = k / steps;
        const f1 = (k + 1) / steps;
        const a = [p0[0] + (p1[0] - p0[0]) * f0, p0[1] + (p1[1] - p0[1]) * f0];
        const b = [p0[0] + (p1[0] - p0[0]) * f1, p0[1] + (p1[1] - p0[1]) * f1];
        const gA = getElevation(a[0], a[1]);
        const gB = getElevation(b[0], b[1]);
        const botY = Math.min(gA, gB) - buryDepth;
        const topA = gA + hAt(a[0], a[1]);
        const topB = gB + hAt(b[0], b[1]);

        const capStart = i === 0 && k === 0;
        const capEnd = i === pts.length - 2 && k === steps - 1;
        appendSlopedPrism(wallPos, wallUvs, a, b, botY, botY, topA, topB, wallW, 2.4, 2.0, capStart, capEnd);
        appendSlopedPrism(capPos, capUvs, a, b, topA - 0.02, topB - 0.02, topA + 0.13, topB + 0.13, capW, 1.8, 0.28, capStart, capEnd);
      }

      // Single lightweight jumpable collision quad per polyline segment
      const nx = ((p1[1] - p0[1]) / segLen) * (capW * 0.5);
      const nz = (-(p1[0] - p0[0]) / segLen) * (capW * 0.5);
      registerCollisionPoly(
        collisionPolys,
        'FIELD-WALL',
        {
          exterior: [
            [p0[0] - nx, p0[1] - nz],
            [p1[0] - nx, p1[1] - nz],
            [p1[0] + nx, p1[1] + nz],
            [p0[0] + nx, p0[1] + nz],
          ],
          holes: [],
        },
        { jumpable: true }
      );
    }
  }

  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
  wallGeo.setAttribute('uv', new THREE.Float32BufferAttribute(wallUvs, 2));
  wallGeo.computeVertexNormals();
  const wallMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallStone.map,
    bumpMap: materials.c26WallStone.bumpMap,
    bumpScale: 0.18,
    roughness: 0.95,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const wallMesh = new THREE.Mesh(wallGeo, wallMat);
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  group.add(wallMesh);

  const capGeo = new THREE.BufferGeometry();
  capGeo.setAttribute('position', new THREE.Float32BufferAttribute(capPos, 3));
  capGeo.setAttribute('uv', new THREE.Float32BufferAttribute(capUvs, 2));
  capGeo.computeVertexNormals();
  const capMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallCoping.map,
    bumpMap: materials.c26WallCoping.bumpMap,
    bumpScale: 0.20,
    roughness: 0.94,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const capMesh = new THREE.Mesh(capGeo, capMat);
  capMesh.castShadow = true;
  capMesh.receiveShadow = true;
  group.add(capMesh);

  // =========================================================================
  // 2. 62 SATELLITE-MATCHED SMALL LEAFY BROADLEAVED TREES (2 draw calls)
  // =========================================================================
  if (FIELD_LEAFY_TREES.length > 0) {
    const mainTrunk = new THREE.CylinderGeometry(0.11, 0.21, 2.2, 6);
    mainTrunk.translate(0, 1.1, 0);

    const makeLimb = (rTop, rBot, len, rx, ry, rz, tx, ty, tz) => {
      const g = new THREE.CylinderGeometry(rTop, rBot, len, 5);
      g.rotateX(rx);
      g.rotateZ(rz);
      g.rotateY(ry);
      g.translate(tx, ty, tz);
      return g;
    };
    const limb1 = makeLimb(0.05, 0.095, 1.15, 0.42, 0.2, 0.28, 0.16, 2.35, 0.22);
    const limb2 = makeLimb(0.048, 0.09, 1.05, -0.35, 1.4, -0.38, -0.22, 2.28, -0.14);
    const limb3 = makeLimb(0.045, 0.085, 1.0, 0.25, -1.7, -0.45, -0.12, 2.32, 0.24);
    const trunkGeo = mergeNonIndexedGeometries([mainTrunk, limb1, limb2, limb3]);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x584635, roughness: 0.95 });

    // Lush rounded broadleaved canopy (~3.4 m wide, ~2.6 m tall around y = 2.6..4.6 m)
    const lobes = [
      [0.0, 3.55, 0.0, 1.25],
      [0.82, 3.30, 0.36, 0.92],
      [-0.78, 3.22, -0.38, 0.94],
      [0.32, 3.20, -0.82, 0.88],
      [-0.36, 3.40, 0.78, 0.90],
      [0.08, 4.10, -0.06, 0.88],
    ].map(([lx, ly, lz, lr]) => {
      const d = new THREE.DodecahedronGeometry(lr, 1);
      d.scale(1.06, 0.84, 1.02);
      d.translate(lx, ly, lz);
      return d;
    });
    const crownGeo = mergeNonIndexedGeometries(lobes);
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      flatShading: true,
    });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, FIELD_LEAFY_TREES.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, FIELD_LEAFY_TREES.length);
    trunkInst.castShadow = true;
    trunkInst.receiveShadow = true;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    let seed = 314159 >>> 0;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    FIELD_LEAFY_TREES.forEach(([tx, tz, sc], i) => {
      const gy = getElevation(tx, tz) - 0.35;
      const jitX = 0.94 + rng() * 0.12;
      const jitY = 0.92 + rng() * 0.16;
      const jitZ = 0.94 + rng() * 0.12;
      dummy.position.set(tx, gy, tz);
      dummy.rotation.set(0, rng() * Math.PI * 2, 0);
      dummy.scale.set(sc * jitX, sc * jitY, sc * jitZ);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);
      crownInst.setMatrixAt(i, dummy.matrix);

      const mix = rng();
      color.setRGB(
        0.24 + mix * 0.10,
        0.40 + rng() * 0.12,
        0.16 + rng() * 0.07
      );
      crownInst.setColorAt(i, color);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    group.add(trunkInst);
    group.add(crownInst);
  }

  return group;
}
