import * as THREE from 'three';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
} from './helpers.js';

function mulberry32(seed) {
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
 * Terrain-conforming Coons patch across four boundary polylines with guaranteed +Y normals.
 */
function buildCoonsSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffset, getElevation, mat, uvScale) {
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
 * Evaluates piecewise-linear ruined top crest elevation at distance u along a wall.
 */
function sampleCrestY(crestPts, u) {
  if (u <= crestPts[0][0]) return crestPts[0][1];
  for (let i = 0; i < crestPts.length - 1; i++) {
    const [u0, y0] = crestPts[i];
    const [u1, y1] = crestPts[i + 1];
    if (u <= u1) {
      const t = u1 > u0 ? (u - u0) / (u1 - u0) : 0;
      return y0 + (y1 - y0) * t;
    }
  }
  return crestPts[crestPts.length - 1][1];
}

/**
 * Builds a thick extruded masonry wall with jagged broken crest and real see-through
 * glassless window cutouts (`THREE.Path` holes). Splits faces into 3 material groups:
 *   0 = outer facade (local z = wallThick, aligned flush with pLeft -> pRight)
 *   1 = inner masonry face (local z = 0)
 *   2 = window reveals/jambs, jagged top crest, and end caps
 */
function buildRuinedWallMesh(pLeft, pRight, wallThick, yBase, crestPts, holes, outerMat, innerMat, sideMat, opts = {}) {
  const dx = pRight[0] - pLeft[0];
  const dz = pRight[1] - pLeft[1];
  const len = Math.hypot(dx, dz);
  const tx = dx / len;
  const tz = dz / len;
  const nx = -tz;
  const nz = tx;
  const rotY = Math.atan2(-tz, tx);

  const shape = new THREE.Shape();
  shape.moveTo(0, yBase);
  shape.lineTo(len, yBase);
  for (let i = crestPts.length - 1; i >= 0; i--) {
    shape.lineTo(crestPts[i][0], crestPts[i][1]);
  }
  shape.closePath();

  for (const h of holes) {
    const hole = new THREE.Path();
    hole.moveTo(h.u0, h.yBot);
    hole.lineTo(h.u0, h.yTop - (h.archRise || 0));
    if (h.archRise && h.archRise > 0.001) {
      hole.quadraticCurveTo((h.u0 + h.u1) * 0.5, h.yTop + h.archRise, h.u1, h.yTop - h.archRise);
    } else {
      hole.lineTo(h.u1, h.yTop);
    }
    hole.lineTo(h.u1, h.yBot);
    hole.closePath();
    shape.holes.push(hole);
  }

  const rawGeo = new THREE.ExtrudeGeometry(shape, {
    depth: wallThick,
    bevelEnabled: false,
    curveSegments: 8,
  });
  const src = rawGeo.index ? rawGeo.toNonIndexed() : rawGeo;
  const posAttr = src.attributes.position;
  const triCount = Math.floor(posAttr.count / 3);

  const buckets = [
    { pos: [], uv: [], norm: [] },
    { pos: [], uv: [], norm: [] },
    { pos: [], uv: [], norm: [] },
  ];

  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const ab = new THREE.Vector3();
  const ac = new THREE.Vector3();
  const triN = new THREE.Vector3();

  for (let t = 0; t < triCount; t++) {
    const i0 = t * 3;
    a.fromBufferAttribute(posAttr, i0);
    b.fromBufferAttribute(posAttr, i0 + 1);
    c.fromBufferAttribute(posAttr, i0 + 2);
    ab.subVectors(b, a);
    ac.subVectors(c, a);
    triN.crossVectors(ab, ac).normalize();

    let bIdx = 2;
    if (triN.z > 0.5) bIdx = 0;
    else if (triN.z < -0.5) bIdx = 1;

    const bucket = buckets[bIdx];
    const verts = [a, b, c];
    for (const v of verts) {
      bucket.pos.push(v.x, v.y, v.z);
      bucket.norm.push(triN.x, triN.y, triN.z);
      if (bIdx === 0 && opts.fullUV) {
        bucket.uv.push(v.x / len, (v.y - opts.uvMinY) / (opts.uvMaxY - opts.uvMinY));
      } else if (bIdx === 0 || bIdx === 1) {
        bucket.uv.push(v.x / 3.0, v.y / 3.0);
      } else {
        const uAxis = Math.abs(triN.x) > Math.abs(triN.y) ? v.y : v.x;
        bucket.uv.push(uAxis / 2.2, v.z / 2.2);
      }
    }
  }

  rawGeo.dispose();
  if (src !== rawGeo) src.dispose();

  const allPos = [];
  const allUv = [];
  const allNorm = [];
  const geo = new THREE.BufferGeometry();
  let offset = 0;
  for (let g = 0; g < 3; g++) {
    const bk = buckets[g];
    const vCount = bk.pos.length / 3;
    if (vCount > 0) {
      allPos.push(...bk.pos);
      allUv.push(...bk.uv);
      allNorm.push(...bk.norm);
      geo.addGroup(offset, vCount, g);
      offset += vCount;
    }
  }

  geo.setAttribute('position', new THREE.Float32BufferAttribute(allPos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(allUv, 2));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(allNorm, 3));

  const mesh = new THREE.Mesh(geo, [outerMat, innerMat, sideMat]);
  mesh.position.set(pLeft[0] - nx * wallThick, 0, pLeft[1] - nz * wallThick);
  mesh.rotation.y = rotY;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return { mesh, len, nx, nz, tx, tz, rotY };
}

/**
 * Adds a foliage cluster formed by intersecting alpha-cutout leaf cards.
 */
function addLeafCardCluster(parent, cx, cy, cz, scaleW, scaleH, cards, cardMat, seed = 0, cast = true) {
  for (let i = 0; i < cards; i++) {
    const ang = (i / cards) * Math.PI + seed;
    const card = new THREE.Mesh(new THREE.PlaneGeometry(scaleW, scaleH), cardMat);
    card.position.set(
      cx + Math.cos(ang * 2.1) * scaleW * 0.14,
      cy + ((i % 2 === 0 ? 0.05 : -0.05) * scaleH),
      cz + Math.sin(ang * 1.7) * scaleW * 0.14
    );
    card.rotation.y = ang;
    card.rotation.x = ((i % 3) - 1) * 0.14;
    card.castShadow = cast;
    card.receiveShadow = true;
    parent.add(card);
  }
}

/**
 * Adds a foreground clump of tall sword-leaf irises with purple/violet iris blossoms.
 */
function addIrisClump(parent, cx, cz, scale, bloomCount, getElevation, materials, seed) {
  const rng = mulberry32(seed);
  const g = new THREE.Group();
  g.position.set(cx, getElevation(cx, cz) + 0.03, cz);

  // Tapered sword-shaped leaf blade geometry
  const bladeGeo = new THREE.BufferGeometry();
  const bw = 0.072 * scale;
  const bh = 0.78 * scale;
  bladeGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        -bw * 0.65, 0, 0,
        bw * 0.65, 0, 0,
        bw * 0.48, bh * 0.52, 0.03 * scale,
        -bw * 0.65, 0, 0,
        bw * 0.48, bh * 0.52, 0.03 * scale,
        -bw * 0.48, bh * 0.52, 0.03 * scale,
        -bw * 0.48, bh * 0.52, 0.03 * scale,
        bw * 0.48, bh * 0.52, 0.03 * scale,
        0, bh, 0.11 * scale,
      ]),
      3
    )
  );
  bladeGeo.computeVertexNormals();

  const leafCount = Math.round(32 * Math.max(0.75, scale));
  for (let i = 0; i < leafCount; i++) {
    const a = (i / leafCount) * Math.PI * 2 + (rng() - 0.5) * 0.35;
    const rad = rng() * 0.42 * scale;
    const leaf = new THREE.Mesh(bladeGeo, materials.c18IrisLeafMat);
    leaf.position.set(Math.cos(a) * rad, 0, Math.sin(a) * rad);
    const hScale = 0.68 + rng() * 0.58;
    leaf.scale.set(0.85 + rng() * 0.45, hScale, 1.0);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = a + Math.PI * 0.5;
    leaf.rotation.x = 0.14 + rng() * 0.40;
    leaf.castShadow = false;
    leaf.receiveShadow = true;
    g.add(leaf);
  }

  // Upright stems topped with 3-standard + 3-fall purple/violet iris blossoms
  const stemGeo = new THREE.CylinderGeometry(0.011 * scale, 0.015 * scale, 1, 5);
  const petalGeo = new THREE.ConeGeometry(0.048 * scale, 0.11 * scale, 4);
  for (let b = 0; b < bloomCount; b++) {
    const a = (b / bloomCount) * Math.PI * 2 + rng() * 0.7;
    const rad = (0.06 + rng() * 0.36) * scale;
    const stemH = (0.64 + rng() * 0.38) * scale;
    const sx = Math.cos(a) * rad;
    const sz = Math.sin(a) * rad;

    const stem = new THREE.Mesh(stemGeo, materials.c18IrisLeafMat);
    stem.scale.set(1, stemH, 1);
    stem.position.set(sx, stemH * 0.5, sz);
    stem.rotation.z = (rng() - 0.5) * 0.22;
    stem.rotation.x = (rng() - 0.5) * 0.22;
    g.add(stem);

    const bloom = new THREE.Group();
    bloom.position.set(
      sx - Math.sin(stem.rotation.z) * stemH * 0.5,
      stemH + 0.02 * scale,
      sz + Math.sin(stem.rotation.x) * stemH * 0.5
    );
    for (let p = 0; p < 3; p++) {
      const pa = (p / 3) * Math.PI * 2 + b * 0.4;
      // Upper upright standard petal (brighter violet)
      const std = new THREE.Mesh(petalGeo, materials.c18IrisPetalBrightMat);
      std.scale.set(0.85, 1.05, 0.32);
      std.position.set(Math.cos(pa) * 0.026 * scale, 0.036 * scale, Math.sin(pa) * 0.026 * scale);
      std.rotation.y = -pa;
      std.rotation.z = -0.28;
      bloom.add(std);
      // Lower arching fall petal (deeper purple)
      const fall = new THREE.Mesh(petalGeo, materials.c18IrisPetalMat);
      fall.scale.set(1.05, 1.0, 0.30);
      fall.position.set(Math.cos(pa + 1.04) * 0.048 * scale, -0.015 * scale, Math.sin(pa + 1.04) * 0.048 * scale);
      fall.rotation.y = -(pa + 1.04);
      fall.rotation.z = 2.05;
      bloom.add(fall);
    }
    // Tiny yellow beard hint at center
    const beard = new THREE.Mesh(
      new THREE.SphereGeometry(0.016 * scale, 5, 5),
      new THREE.MeshStandardMaterial({ color: 0xe2c44d, roughness: 0.8 })
    );
    beard.position.y = 0.012 * scale;
    bloom.add(beard);
    g.add(bloom);
  }

  parent.add(g);
}

/**
 * Adds a low rectangular concrete trough planter resting on stone footing blocks with foliage.
 */
function addConcreteTroughPlanter(parent, x, z, yaw, getElevation, materials, seed) {
  const g = new THREE.Group();
  const gy = getElevation(x, z);
  g.position.set(x, gy, z);
  g.rotation.y = yaw;

  // Low stone footing blocks so the trough sits level on the slope
  for (const ox of [-0.52, 0.52]) {
    addBox(g, 0.24, 0.26, 0.44, materials.c18RuinStoneMat, ox, 0.02, 0, true, true);
  }
  const baseY = 0.14;
  // Hollow-rimmed concrete trough walls
  addBox(g, 1.46, 0.08, 0.44, materials.c18ConcretePlanterMat, 0, baseY + 0.04, 0, true, true);
  addBox(g, 1.46, 0.32, 0.06, materials.c18ConcretePlanterMat, 0, baseY + 0.24, 0.19, true, true);
  addBox(g, 1.46, 0.32, 0.06, materials.c18ConcretePlanterMat, 0, baseY + 0.24, -0.19, true, true);
  addBox(g, 0.06, 0.32, 0.38, materials.c18ConcretePlanterMat, -0.70, baseY + 0.24, 0, true, true);
  addBox(g, 0.06, 0.32, 0.38, materials.c18ConcretePlanterMat, 0.70, baseY + 0.24, 0, true, true);
  // Subtle wider top lip
  addBox(g, 1.54, 0.045, 0.08, materials.c18ConcretePlanterMat, 0, baseY + 0.40, 0.20, true, true);
  addBox(g, 1.54, 0.045, 0.08, materials.c18ConcretePlanterMat, 0, baseY + 0.40, -0.20, true, true);

  // Dark soil bed + leafy herbs/shrubs inside
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x3b3126, roughness: 0.98 });
  addBox(g, 1.34, 0.22, 0.32, soilMat, 0, baseY + 0.22, 0, false, true);
  addLeafCardCluster(g, -0.35, baseY + 0.56, 0.0, 0.72, 0.52, 4, materials.c14GardenIvyCard, seed);
  addLeafCardCluster(g, 0.28, baseY + 0.62, 0.02, 0.80, 0.58, 4, materials.c14GardenIvyCard, seed + 1.3);
  parent.add(g);
}

/**
 * Adds a small gnarled spreading green fruit/fig tree (higuera) matching image_2.png.
 */
function addFigTree(parent, x, z, getElevation, materials) {
  const rng = mulberry32(180526);
  const g = new THREE.Group();
  g.position.set(x, getElevation(x, z) - 0.04, z);

  const addLimb = (pA, pB, rBot, rTop) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = new THREE.Vector3().subVectors(vB, vA);
    const len = dir.length();
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop, rBot, len, 7),
      materials.c14TreeBark
    );
    cyl.position.copy(vA).add(vB).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    cyl.castShadow = true;
    cyl.receiveShadow = true;
    g.add(cyl);
  };

  // Gnarled short trunk splitting into 4 asymmetric spreading boughs
  addLimb([0, 0, 0], [0.12, 1.05, 0.06], 0.13, 0.10);
  addLimb([0.12, 1.02, 0.06], [-0.55, 2.05, 0.48], 0.08, 0.045);
  addLimb([0.12, 1.02, 0.06], [0.68, 2.15, -0.32], 0.075, 0.04);
  addLimb([0.12, 1.02, 0.06], [-0.18, 2.38, -0.62], 0.07, 0.038);
  addLimb([0.12, 1.02, 0.06], [0.35, 2.28, 0.72], 0.065, 0.036);
  // Secondary twigs
  addLimb([-0.55, 2.02, 0.48], [-1.18, 2.32, 0.85], 0.04, 0.02);
  addLimb([0.68, 2.12, -0.32], [1.22, 2.48, -0.65], 0.036, 0.018);

  const canopyCenters = [
    [-0.58, 2.18, 0.52, 1.05, 0.90],
    [-1.12, 2.28, 0.82, 0.95, 0.82],
    [0.68, 2.26, -0.28, 1.02, 0.88],
    [1.18, 2.42, -0.60, 0.92, 0.78],
    [-0.18, 2.48, -0.58, 1.08, 0.88],
    [0.34, 2.38, 0.68, 0.98, 0.84],
    [0.05, 2.68, 0.04, 1.24, 0.98],
    [-0.68, 2.52, -0.10, 0.94, 0.78],
    [0.52, 2.58, 0.25, 0.96, 0.82],
  ];
  for (let c = 0; c < canopyCenters.length; c++) {
    const [cx, cy, cz, cw, ch] = canopyCenters[c];
    for (let k = 0; k < 3; k++) {
      const card = new THREE.Mesh(
        new THREE.PlaneGeometry(cw * (0.85 + rng() * 0.28), ch * (0.85 + rng() * 0.28)),
        materials.c14TreeLeafCard
      );
      card.position.set(
        cx + (rng() - 0.5) * 0.34,
        cy + (rng() - 0.5) * 0.26,
        cz + (rng() - 0.5) * 0.34
      );
      card.rotation.set((rng() - 0.5) * 0.45, (k / 3) * Math.PI + rng() * 0.5, (rng() - 0.5) * 0.25);
      card.castShadow = true;
      card.receiveShadow = true;
      g.add(card);
    }
  }

  parent.add(g);
}

/**
 * Adds a spiky dark-green yucca/agave rosette behind the concrete trough planters.
 */
function addYuccaRosette(parent, x, z, scale, getElevation, materials) {
  const rng = mulberry32(180586);
  const g = new THREE.Group();
  g.position.set(x, getElevation(x, z) + 0.04, z);
  const spikeGeo = new THREE.ConeGeometry(0.065 * scale, 0.88 * scale, 4);
  spikeGeo.translate(0, 0.44 * scale, 0);
  const darkLeaf = new THREE.MeshStandardMaterial({ color: 0x2d4e24, roughness: 0.82 });
  for (let i = 0; i < 22; i++) {
    const ring = i < 7 ? 0 : i < 14 ? 1 : 2;
    const a = (i / (ring === 0 ? 7 : 8)) * Math.PI * 2 + rng() * 0.4;
    const sp = new THREE.Mesh(spikeGeo, darkLeaf);
    sp.scale.set(0.85, 0.72 + rng() * 0.48, 0.28);
    sp.rotation.order = 'YXZ';
    sp.rotation.y = a;
    sp.rotation.x = 0.28 + ring * 0.34 + rng() * 0.14;
    sp.castShadow = true;
    g.add(sp);
  }
  parent.add(g);
}

/**
 * Adds a beam connecting two 3D points.
 */
function addBeam3D(parent, pA, pB, w, d, mat) {
  const vA = new THREE.Vector3(...pA);
  const vB = new THREE.Vector3(...pB);
  const dir = new THREE.Vector3().subVectors(vB, vA);
  const len = dir.length();
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), mat);
  m.position.copy(vA).add(vB).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

/**
 * Casa C-18 (Ruina de piedra — ref. 0267908YN4060N):
 * - Verdadera ruina hueca SIN techo ni cristales: 4 muros perimetrales gruesos de 0,48 m
 *   extruidos con coronación irregular quebrada y huecos reales perforados (`THREE.Path`)
 *   por los que se ve el cielo abierto, la mampostería interior y el escombro.
 * - Fachada Este principal (`8,7 m`) de revoco blanco/crema descascarillado con pilastras
 *   esquineras y recercos en terracota-rosado desvaído, 2 grandes huecos superiores (el
 *   izquierdo con bastidor de madera roto), 2 ventanas arqueadas intermedias, 2 ventanucos
 *   bajos, remate oscuro irregular, 2 maderos sobresaliendo en la esquina SE, hiedra
 *   trepadora en la esquina NE y tablas apoyadas en la base izquierda.
 * - Interior sin cubierta relleno de escombros: murete divisor semiderruido, montículo
 *   ondulado de ripio, ~120 cantos calizos caídos, ~45 tejas/ladrillos partidos, vigas
 *   quebradas y maleza silvestre.
 * - Jardín delantero completo desde C-18 hasta el murete de piedra seca de Calle Única
 *   (`SOUTH-WALL-W2`), con césped, cuña de hormigón junto a C-23 (sin coche), 2 jardineras
 *   alargadas de hormigón, arbustos densos, yuca, higuera, estacas de madera y mata de
 *   lirios morados en primer plano.
 */
export function buildHouseC18(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const rng = mulberry32(18001894);

  // Catastro outer corners of unified C-18 footprint
  const SE = [-35.35, 60.74];
  const NE = [-35.45, 52.03];
  const NW = [-42.47, 51.68];
  const SW = [-42.79, 60.65];

  const wallThick = 0.48;
  const yBase = 15.20;

  // Solid collision polygon keeping perimeter closed while front garden stays fully walkable
  registerCollisionPoly(collisionPolys, b.id, {
    exterior: [SW, NW, NE, SE],
    holes: [],
  });

  const registerRuinedWall = (wallKey, pLeft, pRight, crestPts, holes, outerMat, innerMat, sideMat, label, isMain = false, opts = {}) => {
    const built = buildRuinedWallMesh(pLeft, pRight, wallThick, yBase, crestPts, holes, outerMat, innerMat, sideMat, opts);
    built.mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(built.mesh);
    clickableMeshes.push(built.mesh);

    const midX = (pLeft[0] + pRight[0]) * 0.5;
    const midZ = (pLeft[1] + pRight[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const maxCrestY = Math.max(...crestPts.map((pt) => pt[1]));

    const photoGeo = buildWallQuad(pRight, pLeft, midGroundY - 0.15, maxCrestY, 3.4, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(built.nx * 0.04, 0, built.nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label: label || getCardinalLabel(built.nx, built.nz, built.len),
      mesh: built.mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: built.len,
      height: maxCrestY - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx: built.nx,
      nz: built.nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    if (isMain) mainFacadeInfo = info;
    return { info, built };
  };

  // =========================================================================
  // 1. East Main Ruined Facade (SE -> NE, 8.71 m) — unified plaster wall
  // =========================================================================
  const eastCrest = [
    [0.00, 25.68],
    [0.45, 25.80],
    [1.10, 25.74],
    [1.90, 25.72],
    [2.55, 25.66],
    [3.35, 25.82],
    [4.15, 25.78],
    [4.75, 25.60],
    [5.40, 25.44],
    [6.15, 25.46],
    [6.85, 25.56],
    [7.65, 25.54],
    [8.35, 25.40],
    [8.7106, 25.25],
  ];
  const eastHoles = [
    { u0: 2.02, u1: 3.04, yBot: 22.85, yTop: 25.38, archRise: 0.08 }, // Upper-left tall opening
    { u0: 5.22, u1: 6.20, yBot: 22.78, yTop: 25.18, archRise: 0.07 }, // Upper-right tall opening
    { u0: 2.02, u1: 3.04, yBot: 20.02, yTop: 21.48, archRise: 0.16 }, // Middle-left arched window
    { u0: 5.22, u1: 6.18, yBot: 19.98, yTop: 21.42, archRise: 0.15 }, // Middle-right arched window
    { u0: 5.18, u1: 5.56, yBot: 18.18, yTop: 18.88, archRise: 0.0 },  // Lower cellar vent A
    { u0: 5.74, u1: 6.12, yBot: 18.14, yTop: 18.84, archRise: 0.0 },  // Lower cellar vent B
  ];
  const { info: eastInfo, built: eastBuilt } = registerRuinedWall(
    `${b.id}_east_main`,
    SE,
    NE,
    eastCrest,
    eastHoles,
    materials.c18EastPlasterMat,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    'Fachada principal en ruinas (Este) · 8,7 m',
    true,
    { fullUV: true, uvMinY: 17.40, uvMaxY: 26.00 }
  );

  // Place East facade ruin details using createFacadePlacer(fp1=NE, fp2=SE)
  // so s=0 -> SE (u=0, left) and s=1 -> NE (u=len, right)
  const { placeOnFacade, groundAtS, flen: eastLen } = createFacadePlacer(
    NE,
    SE,
    eastBuilt.nx,
    eastBuilt.nz,
    getElevation
  );
  const eastDec = eastInfo.decGroup;

  // Dark irregular jagged stone/tar coping rubble crowning the East broken rim
  const lumpGeo = new THREE.DodecahedronGeometry(0.18, 0);
  for (let i = 0; i < 24; i++) {
    const u = 0.12 + (i / 23) * (eastLen - 0.24);
    const s = u / eastLen;
    const cy = sampleCrestY(eastCrest, u);
    const holder = placeOnFacade(s, cy + 0.03 + (rng() - 0.35) * 0.10, -wallThick * (0.28 + rng() * 0.44));
    const lump = new THREE.Mesh(lumpGeo, materials.c18DarkCrestMat);
    lump.scale.set(1.1 + rng() * 1.4, 0.52 + rng() * 0.72, 1.0 + rng() * 0.65);
    lump.rotation.set(rng() * 1.2, rng() * 3.1, rng() * 1.2);
    lump.castShadow = false;
    lump.receiveShadow = true;
    holder.add(lump);
    eastDec.add(holder);
  }

  // Two slender weathered wooden rafters/poles jutting above the SE corner (image_2.png top-left)
  {
    const pole1 = placeOnFacade(0.08 / eastLen, 26.15, -0.14);
    const m1 = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 1.85, 6), materials.c18WeatheredWoodMat);
    m1.rotation.z = 0.17;
    m1.rotation.x = -0.06;
    m1.castShadow = true;
    pole1.add(m1);
    eastDec.add(pole1);

    const pole2 = placeOnFacade(0.42 / eastLen, 26.12, -0.22);
    const m2 = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.040, 1.55, 6), materials.c18WeatheredWoodMat);
    m2.rotation.z = -0.04;
    m2.castShadow = true;
    pole2.add(m2);
    eastDec.add(pole2);
  }

  // Surviving broken timber frame inside Upper-Left tall opening (u=2.02..3.04, NO glass!)
  {
    const ulMidS = 2.53 / eastLen;
    const fHolder = placeOnFacade(ulMidS, 24.11, -0.18);
    // Left & right slender vertical jamb posts
    addBox(fHolder, 0.06, 2.50, 0.08, materials.c18WeatheredWoodMat, -0.47, 0, 0, true);
    addBox(fHolder, 0.06, 2.50, 0.08, materials.c18WeatheredWoodMat, 0.47, 0, 0, true);
    // Top lintel & upper transom bar & bottom sill rail
    addBox(fHolder, 1.00, 0.07, 0.09, materials.c18WeatheredWoodMat, 0, 1.24, 0, true);
    addBox(fHolder, 0.98, 0.06, 0.07, materials.c18WeatheredWoodMat, 0, 0.55, 0, true);
    addBox(fHolder, 1.00, 0.07, 0.09, materials.c18WeatheredWoodMat, 0, -1.22, 0, true);
    // Center upper remnant bar + broken diagonal brace leaning inside lower half
    addBox(fHolder, 0.045, 0.68, 0.055, materials.c18WeatheredWoodMat, 0.0, 0.89, 0, true);
    addBeam3D(fHolder, [-0.45, -1.16, 0.0], [0.42, -0.28, -0.06], 0.045, 0.045, materials.c18WeatheredWoodMat);
    eastDec.add(fHolder);
  }

  // Surviving vertical wood frame remnant along right jamb of Upper-Right opening (NO glass!)
  {
    const urRightS = 6.13 / eastLen;
    const rHolder = placeOnFacade(urRightS, 23.96, -0.18);
    addBox(rHolder, 0.065, 2.30, 0.08, materials.c18WeatheredWoodMat, 0, 0, 0, true);
    addBox(rHolder, 0.24, 0.06, 0.07, materials.c18WeatheredWoodMat, -0.12, 1.12, 0, true);
    eastDec.add(rHolder);
  }

  // Lush climbing green ivy bush hugging the lower-right NE corner (u=6.85..8.65, image_2.png)
  {
    const ivyPts = [
      [7.10, 0.58, 1.08, 1.08],
      [7.68, 0.88, 1.32, 1.42],
      [8.20, 1.12, 1.34, 1.66],
      [8.54, 0.80, 1.10, 1.32],
      [7.98, 1.82, 1.05, 1.12],
      [8.42, 1.98, 0.96, 1.05],
      [7.48, 0.38, 0.88, 0.78],
      [6.82, 0.34, 0.78, 0.68],
    ];
    for (let k = 0; k < ivyPts.length; k++) {
      const [u, hOff, wCard, hCard] = ivyPts[k];
      const s = u / eastLen;
      const gY = groundAtS(s);
      const h = placeOnFacade(s, gY + hOff, 0.14 + (k % 2) * 0.09);
      addLeafCardCluster(h, 0, 0, 0, wCard, hCard, 2, materials.c14GardenIvyCard, k * 1.1, false);
      eastDec.add(h);
    }
  }

  // Small leaning stack of pale weathered wooden boards/slats at lower-left SE base (image_2.png)
  {
    const stackHolder = placeOnFacade(0.82 / eastLen, groundAtS(0.82 / eastLen) + 0.02, 0.34);
    for (let i = 0; i < 4; i++) {
      const board = new THREE.Mesh(
        new THREE.BoxGeometry(1.18 + (i % 2) * 0.18, 0.04, 0.15),
        materials.c18WeatheredWoodMat
      );
      board.position.set((i - 1.5) * 0.08, 0.08 + i * 0.045, (i % 2) * 0.12 - 0.06);
      board.rotation.y = (i - 1.5) * 0.09;
      board.rotation.x = 0.20 + i * 0.05;
      board.castShadow = true;
      board.receiveShadow = true;
      stackHolder.add(board);
    }
    eastDec.add(stackHolder);
  }

  // =========================================================================
  // 2. West Rear Ruined Wall (NW -> SW, 8.98 m) — lower crest so blue sky
  //    shows cleanly through BOTH tall upper East openings!
  // =========================================================================
  const westLen = Math.hypot(SW[0] - NW[0], SW[1] - NW[1]);
  const westCrest = [
    [0.00, 23.85],
    [1.40, 23.40],
    [2.90, 22.65],
    [4.50, 22.25],
    [6.10, 22.75],
    [7.60, 23.45],
    [westLen, 23.90],
  ];
  const westHoles = [
    { u0: 2.10, u1: 3.10, yBot: 20.15, yTop: 21.55, archRise: 0.12 },
    { u0: 5.50, u1: 6.50, yBot: 20.35, yTop: 21.75, archRise: 0.12 },
  ];
  registerRuinedWall(
    `${b.id}_west`,
    NW,
    SW,
    westCrest,
    westHoles,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    `Cara Oeste en ruinas · ${westLen.toFixed(1).replace('.', ',')} m`,
    false
  );

  // =========================================================================
  // 3. North & South Side Walls (trimmed inward 0.45 m & recessed 0.01 m so
  //    ZERO corner z-fighting with East/West walls)
  // =========================================================================
  const trimSideWall = (pA, pB) => {
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const l = Math.hypot(dx, dz);
    const tx = dx / l;
    const tz = dz / l;
    const nx = -tz;
    const nz = tx;
    const trim = wallThick - 0.03; // 0.45 m tucked strictly inside corner walls
    const inset = 0.01;
    return [
      [pA[0] + tx * trim - nx * inset, pA[1] + tz * trim - nz * inset],
      [pB[0] - tx * trim - nx * inset, pB[1] - tz * trim - nz * inset],
    ];
  };

  // North wall (NE -> NW)
  const [nLeft, nRight] = trimSideWall(NE, NW);
  const northLen = Math.hypot(nRight[0] - nLeft[0], nRight[1] - nLeft[1]);
  const northCrest = [
    [0.00, 25.15],
    [northLen * 0.22, 24.45],
    [northLen * 0.45, 22.95],
    [northLen * 0.62, 22.60],
    [northLen * 0.80, 23.45],
    [northLen, 23.85],
  ];
  const northHoles = [
    { u0: 1.90, u1: 2.90, yBot: 20.50, yTop: 21.80, archRise: 0.08 },
  ];
  registerRuinedWall(
    `${b.id}_north`,
    nLeft,
    nRight,
    northCrest,
    northHoles,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    `Cara Norte en ruinas · ${northLen.toFixed(1).replace('.', ',')} m`,
    false
  );

  // South wall (SW -> SE)
  const [sLeft, sRight] = trimSideWall(SW, SE);
  const southLen = Math.hypot(sRight[0] - sLeft[0], sRight[1] - sLeft[1]);
  const southCrest = [
    [0.00, 23.90],
    [southLen * 0.28, 24.15],
    [southLen * 0.55, 24.65],
    [southLen * 0.80, 25.20],
    [southLen, 25.60],
  ];
  registerRuinedWall(
    `${b.id}_south`,
    sLeft,
    sRight,
    southCrest,
    [],
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    `Cara Sur en ruinas · ${southLen.toFixed(1).replace('.', ',')} m`,
    false
  );

  // =========================================================================
  // 4. Hollow Roofless Interior Rubble Mound (`escombros` — NO roof!)
  // =========================================================================
  const rubbleGroup = new THREE.Group();
  const rX0 = -42.25;
  const rX1 = -35.80;
  const rZ0 = 52.18;
  const rZ1 = 60.26;
  const rubbleHeightAt = (x, z) => {
    const ux = (x - rX0) / (rX1 - rX0);
    const uz = (z - rZ0) / (rZ1 - rZ0);
    const edgeHeap = Math.pow(Math.abs(ux - 0.5) * 2, 1.8) * 0.55;
    const centerPile = Math.exp(-((ux - 0.36) ** 2 / 0.14 + (uz - 0.52) ** 2 / 0.16)) * 1.15;
    const nwPile = Math.exp(-((ux - 0.22) ** 2 / 0.10 + (uz - 0.26) ** 2 / 0.10)) * 0.72;
    const sePile = Math.exp(-((ux - 0.76) ** 2 / 0.12 + (uz - 0.74) ** 2 / 0.12)) * 0.65;
    const bumps =
      0.16 * Math.sin(x * 1.7 + z * 0.9) +
      0.12 * Math.cos(x * 2.6 - z * 2.1);
    return getElevation(x, z) + Math.max(0.45, Math.min(2.05, 0.55 + edgeHeap + centerPile + nwPile + sePile + bumps));
  };

  // Undulating 14x16 rubble ground mesh
  {
    const nx = 14;
    const nz = 16;
    const rPos = [];
    const rUv = [];
    const rIdx = [];
    for (let j = 0; j <= nz; j++) {
      const tz = j / nz;
      const z = rZ0 + (rZ1 - rZ0) * tz;
      for (let i = 0; i <= nx; i++) {
        const tx = i / nx;
        const x = rX0 + (rX1 - rX0) * tx;
        rPos.push(x, rubbleHeightAt(x, z), z);
        rUv.push(x / 2.8, z / 2.8);
      }
    }
    const stride = nx + 1;
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const a = j * stride + i;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        rIdx.push(a, c, b, b, c, d);
      }
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
    rGeo.setAttribute('uv', new THREE.Float32BufferAttribute(rUv, 2));
    rGeo.setIndex(rIdx);
    rGeo.computeVertexNormals();
    const rMesh = new THREE.Mesh(rGeo, materials.c18RubbleGroundMat);
    rMesh.receiveShadow = true;
    rMesh.castShadow = false;
    rubbleGroup.add(rMesh);
  }

  // Collapsed interior partition wall stub (Catastro part2/part3 division along z ≈ 57.15)
  const stubWall = buildRuinedWallMesh(
    [-41.95, 57.15],
    [-37.25, 57.15],
    0.34,
    16.5,
    [
      [0.0, 20.65],
      [1.1, 20.42],
      [2.3, 19.78],
      [3.5, 19.55],
      [4.7, 19.12],
    ],
    [],
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat,
    materials.c18RuinStoneMat
  );
  rubbleGroup.add(stubWall.mesh);

  // Instanced 3D fallen angular limestone rubble chunks (~120 instances)
  {
    const chunkCount = 120;
    const chunkGeo = new THREE.DodecahedronGeometry(0.24, 0);
    const chunkMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.96,
      metalness: 0.01,
    });
    const inst = new THREE.InstancedMesh(chunkGeo, chunkMat, chunkCount);
    const dummy = new THREE.Object3D();
    const palette = [
      new THREE.Color(0x9e927f),
      new THREE.Color(0xb6a994),
      new THREE.Color(0x7c7163),
      new THREE.Color(0x8e8476),
    ];
    for (let i = 0; i < chunkCount; i++) {
      const rx = rX0 + 0.3 + rng() * (rX1 - rX0 - 0.6);
      const rz = rZ0 + 0.3 + rng() * (rZ1 - rZ0 - 0.6);
      const ry = rubbleHeightAt(rx, rz);
      const sy = 0.35 + rng() * 0.75;
      dummy.position.set(rx, ry + sy * 0.04, rz);
      dummy.rotation.set(rng() * Math.PI, rng() * Math.PI, rng() * Math.PI);
      dummy.scale.set(0.6 + rng() * 1.6, sy, 0.6 + rng() * 1.2);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, palette[i % palette.length]);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.castShadow = false;
    inst.receiveShadow = true;
    rubbleGroup.add(inst);
  }

  // Instanced 3D broken red terracotta tile & brick rubble (~45 instances)
  {
    const shardCount = 45;
    const shardGeo = new THREE.BoxGeometry(0.32, 0.045, 0.18);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      metalness: 0.01,
    });
    const inst = new THREE.InstancedMesh(shardGeo, shardMat, shardCount);
    const dummy = new THREE.Object3D();
    const palette = [
      new THREE.Color(0x9e5a3e),
      new THREE.Color(0xb26c4c),
      new THREE.Color(0x7f4b36),
    ];
    for (let i = 0; i < shardCount; i++) {
      const rx = rX0 + 0.4 + rng() * (rX1 - rX0 - 0.8);
      const rz = rZ0 + 0.4 + rng() * (rZ1 - rZ0 - 0.8);
      const ry = rubbleHeightAt(rx, rz);
      dummy.position.set(rx, ry + 0.06 + rng() * 0.08, rz);
      dummy.rotation.set((rng() - 0.5) * 0.9, rng() * Math.PI * 2, (rng() - 0.5) * 0.9);
      dummy.scale.set(0.65 + rng() * 0.75, 0.9 + rng() * 0.5, 0.7 + rng() * 0.6);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      inst.setColorAt(i, palette[i % palette.length]);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    inst.castShadow = false;
    inst.receiveShadow = true;
    rubbleGroup.add(inst);
  }

  // Fallen splintered dark timber rafters & joists (14 beams, 2 leaning against inner walls)
  const fallenBeams = [
    [[-41.5, 19.6, 54.0], [-38.1, 19.3, 55.6], 0.14, 0.16],
    [[-40.8, 19.8, 56.2], [-37.4, 19.1, 58.1], 0.15, 0.15],
    [[-39.2, 19.5, 53.2], [-36.6, 18.8, 54.8], 0.12, 0.13],
    [[-41.2, 19.4, 58.6], [-38.3, 19.0, 59.5], 0.13, 0.14],
    [[-38.6, 19.2, 57.6], [-36.3, 18.9, 59.4], 0.11, 0.12],
    [[-40.2, 19.7, 54.6], [-39.4, 19.3, 52.6], 0.12, 0.14],
    [[-37.8, 19.0, 55.1], [-36.4, 18.9, 53.4], 0.10, 0.12],
    [[-41.6, 19.6, 55.8], [-39.8, 19.8, 54.1], 0.13, 0.13],
    [[-39.5, 19.4, 58.8], [-37.6, 19.1, 57.8], 0.11, 0.11],
    [[-40.7, 19.5, 53.4], [-38.4, 19.2, 53.9], 0.12, 0.12],
    [[-38.9, 19.3, 56.1], [-36.7, 18.9, 56.9], 0.11, 0.13],
    [[-41.4, 19.3, 57.4], [-39.5, 19.9, 56.8], 0.10, 0.11],
    // 2 rafters leaning diagonally against interior West & East walls
    [[-42.15, 21.85, 54.5], [-40.4, 19.35, 54.9], 0.14, 0.16],
    [[-35.95, 21.45, 58.5], [-37.7, 19.15, 58.2], 0.13, 0.15],
  ];
  for (let i = 0; i < fallenBeams.length; i++) {
    const [pA, pB, w, d] = fallenBeams[i];
    const bMat = i % 2 === 0 ? materials.c18WeatheredWoodMat : materials.darkTimber;
    const groundedA = [pA[0], Math.max(pA[1], rubbleHeightAt(pA[0], pA[2]) + 0.08), pA[2]];
    const groundedB = [pB[0], Math.max(pB[1], rubbleHeightAt(pB[0], pB[2]) + 0.08), pB[2]];
    if (i < 12) {
      groundedA[1] = rubbleHeightAt(pA[0], pA[2]) + 0.10 + (i % 3) * 0.07;
      groundedB[1] = rubbleHeightAt(pB[0], pB[2]) + 0.08 + ((i + 1) % 3) * 0.06;
    }
    addBeam3D(rubbleGroup, groundedA, groundedB, w, d, bMat);
  }

  // Wild weeds & bramble tufts sprouting from crevices in the rubble mound (14 clusters)
  for (let i = 0; i < 14; i++) {
    const wx = rX0 + 0.7 + rng() * (rX1 - rX0 - 1.4);
    const wz = rZ0 + 0.7 + rng() * (rZ1 - rZ0 - 1.4);
    const wy = rubbleHeightAt(wx, wz);
    const useIvy = i % 2 === 0;
    addLeafCardCluster(
      rubbleGroup,
      wx,
      wy + (useIvy ? 0.24 : 0.20),
      wz,
      useIvy ? 0.72 + rng() * 0.35 : 0.52 + rng() * 0.24,
      useIvy ? 0.48 + rng() * 0.28 : 0.42 + rng() * 0.22,
      3,
      useIvy ? materials.c14GardenIvyCard : materials.c17GrassTuftCard,
      i * 1.4,
      false
    );
  }
  group.add(rubbleGroup);

  // =========================================================================
  // 5. Front Garden extending from C-18 East wall to dry-stone wall
  //    `SOUTH-WALL-W2` (ALL garden elements non-blocking!)
  // =========================================================================
  const gardenGroup = new THREE.Group();

  // Sheet A — Main lush green lawn
  gardenGroup.add(
    buildCoonsSheet(
      [[-35.45, 51.35], [-29.20, 51.65], [-23.05, 52.00]],
      [[-35.35, 60.95], [-32.35, 61.62], [-29.78, 61.72], [-26.65, 64.55], [-23.55, 67.20]],
      [[-35.45, 51.35], [-35.40, 56.20], [-35.35, 60.95]],
      [[-23.05, 52.00], [-23.42, 56.50], [-23.52, 61.50], [-23.55, 67.20]],
      18,
      18,
      0.055,
      getElevation,
      materials.c18GardenLawnMat,
      4.2
    )
  );

  // Sheet B — Narrow North-alley turf strip between C-18 North and C-15 part4
  gardenGroup.add(
    buildCoonsSheet(
      [[-37.95, 51.05], [-35.42, 51.05]],
      [[-37.95, 52.05], [-35.42, 52.05]],
      [[-37.95, 51.05], [-37.95, 52.05]],
      [[-35.42, 51.05], [-35.42, 52.05]],
      4,
      4,
      0.055,
      getElevation,
      materials.c18GardenLawnMat,
      4.2
    )
  );

  // Sheet C — Concrete driveway apron wedge seamlessly joining C-23 yard (x=-29.80)
  // without overlapping C-23 (x <= -29.80) or C-25 lawn (z >= 67.20), NO parked car!
  gardenGroup.add(
    buildCoonsSheet(
      [[-29.82, 61.62], [-26.65, 64.45], [-23.55, 67.08]],
      [[-29.82, 67.20], [-26.65, 67.20], [-23.55, 67.20]],
      [[-29.82, 61.62], [-29.82, 64.41], [-29.82, 67.20]],
      [[-23.55, 67.08], [-23.55, 67.20]],
      16,
      16,
      0.044,
      getElevation,
      materials.c23ConcreteYard,
      3.5
    )
  );

  // 1) Foreground purple iris clumps (lirios morados) right beside SOUTH-WALL-W2
  addIrisClump(gardenGroup, -24.85, 63.80, 1.05, 13, getElevation, materials, 180638);
  addIrisClump(gardenGroup, -24.35, 62.10, 0.84, 5, getElevation, materials, 180621);
  addIrisClump(gardenGroup, -24.45, 65.45, 0.78, 4, getElevation, materials, 180654);

  // 2) Two low terraced concrete trough planters (jardineras) along mid-garden bed
  addConcreteTroughPlanter(gardenGroup, -26.85, 59.85, 0.14, getElevation, materials, 0.4);
  addConcreteTroughPlanter(gardenGroup, -27.25, 57.65, -0.06, getElevation, materials, 1.8);

  // 3) Dense layered dark-green shrubs, spiky yucca rosette & subtle cold-frame/bench
  const shrubDefs = [
    [-25.45, 60.45, 1.55, 1.95, 6, materials.c14GardenIvyCard],
    [-24.70, 59.10, 1.72, 2.20, 6, materials.c14TreeLeafCard],
    [-25.85, 57.40, 1.68, 1.92, 5, materials.c14GardenIvyCard],
    [-24.55, 56.85, 1.48, 1.68, 5, materials.c14TreeLeafCard],
    [-26.15, 55.65, 1.52, 1.58, 5, materials.c14GardenIvyCard],
    [-24.62, 54.65, 1.45, 1.42, 5, materials.c14TreeLeafCard],
    [-26.40, 53.55, 1.22, 1.22, 4, materials.c14GardenIvyCard],
    [-25.05, 52.85, 1.25, 1.15, 4, materials.c14TreeLeafCard],
  ];
  for (let i = 0; i < shrubDefs.length; i++) {
    const [sx, sz, sw, sh, cards, mat] = shrubDefs[i];
    addLeafCardCluster(gardenGroup, sx, getElevation(sx, sz) + sh * 0.44, sz, sw, sh, cards, mat, i * 0.9);
  }
  addYuccaRosette(gardenGroup, -26.4, 58.6, 1.05, getElevation, materials);

  // Subtle low rustic garden cold-frame / green-mesh table tucked back near (-25.6, 53.6)
  {
    const cfY = getElevation(-25.6, 53.6);
    const cfG = new THREE.Group();
    cfG.position.set(-25.6, cfY, 53.6);
    cfG.rotation.y = 0.08;
    const meshTopMat = new THREE.MeshStandardMaterial({ color: 0x2c6e59, roughness: 0.78 });
    addBox(cfG, 1.85, 0.07, 1.15, meshTopMat, 0, 0.88, 0, true, true);
    for (const lx of [-0.84, 0.84]) {
      for (const lz of [-0.50, 0.50]) {
        addBox(cfG, 0.07, 0.90, 0.07, materials.c18WeatheredWoodMat, lx, 0.45, lz, true);
      }
    }
    gardenGroup.add(cfG);
  }

  // 4) Rustic wooden garden fence stakes & thin wire running just inside SOUTH-WALL-W2
  const stakePts = [
    [-24.00, 62.20],
    [-23.95, 60.20],
    [-23.90, 58.25],
    [-23.85, 56.35],
    [-23.75, 54.45],
    [-23.60, 52.60],
  ];
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x2f3432, roughness: 0.65, metalness: 0.5 });
  for (let i = 0; i < stakePts.length; i++) {
    const [sx, sz] = stakePts[i];
    const sy = getElevation(sx, sz);
    const stake = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.036, 1.08, 6),
      materials.c18WeatheredWoodMat
    );
    stake.position.set(sx, sy + 0.52, sz);
    stake.rotation.z = (rng() - 0.5) * 0.06;
    stake.castShadow = true;
    gardenGroup.add(stake);

    if (i < stakePts.length - 1) {
      const [nx, nz] = stakePts[i + 1];
      const ny = getElevation(nx, nz);
      for (const hOff of [0.46, 0.84]) {
        addBeam3D(gardenGroup, [sx, sy + hOff, sz], [nx, ny + hOff, nz], 0.012, 0.012, wireMat);
      }
    }
  }

  // 5) Small gnarled spreading green fig/fruit tree near North-Center edge of lawn
  addFigTree(gardenGroup, -30.6, 52.6, getElevation, materials);

  // 6) Low North garden stone border & 2 small low bushes + subtle wild grass tufts
  const borderStones = [
    [-34.1, 51.65], [-33.3, 51.68], [-32.5, 51.62], [-31.7, 51.60],
    [-30.9, 51.58], [-30.0, 51.62], [-29.1, 51.65], [-28.2, 51.72], [-27.5, 51.78],
  ];
  for (let i = 0; i < borderStones.length; i++) {
    const [bx, bz] = borderStones[i];
    const bMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), materials.c18RuinStoneMat);
    bMesh.position.set(bx, getElevation(bx, bz) + 0.09, bz);
    bMesh.scale.set(1.6 + rng() * 0.5, 0.58 + rng() * 0.25, 0.95);
    bMesh.rotation.y = rng() * Math.PI;
    bMesh.castShadow = true;
    bMesh.receiveShadow = true;
    gardenGroup.add(bMesh);
  }
  addLeafCardCluster(gardenGroup, -32.2, getElevation(-32.2, 51.9) + 0.42, 51.9, 1.05, 0.82, 4, materials.c14GardenIvyCard, 0.6);
  addLeafCardCluster(gardenGroup, -34.1, getElevation(-34.1, 52.1) + 0.36, 52.1, 0.88, 0.68, 4, materials.c14GardenIvyCard, 2.2);

  // Wild grass tufts feathering the diagonal lawn-to-concrete edge, C-18 base & wall
  const tuftCoords = [
    [-34.9, 59.5], [-35.0, 57.6], [-35.1, 55.2], [-35.1, 53.0],
    [-33.8, 61.1], [-31.5, 61.4], [-29.4, 62.1], [-27.8, 63.5], [-26.2, 64.9], [-24.6, 66.2],
    [-23.8, 64.5], [-23.8, 61.5], [-23.8, 58.0], [-23.6, 54.0],
    [-30.0, 52.1], [-28.4, 52.2], [-27.1, 52.4],
  ];
  for (let i = 0; i < tuftCoords.length; i++) {
    const [tx, tz] = tuftCoords[i];
    const ty = getElevation(tx, tz) + 0.04;
    addLeafCardCluster(
      gardenGroup,
      tx,
      ty + 0.16,
      tz,
      0.48 + rng() * 0.22,
      0.34 + rng() * 0.16,
      2,
      materials.c17GrassTuftCard,
      i * 0.8,
      false
    );
  }

  group.add(gardenGroup);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: 27.1,
    lanternRefs: [],
    customFocus: {
      x: -26.2,
      z: 63.8,
      lookX: -36.5,
      lookZ: 56.4,
      pitch: 0.12,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (Casa en ruinas sin techo: fachada Este de revoco blanco descascarillado con huecos abiertos sin cristales, interior hueco relleno de escombros y jardín delantero con césped, jardineras y lirios hasta el muro)',
  };
}
