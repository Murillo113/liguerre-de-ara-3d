import * as THREE from 'three';
import { registerCollisionPoly } from './houses/helpers.js';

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

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function createParkLawnTexture() {
  const sz = 512;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const rng = mulberry32(914521);

  ctx.fillStyle = '#6a9644';
  ctx.fillRect(0, 0, sz, sz);

  // Soft spring meadow mowing & sunlit patches
  for (let i = 0; i < 420; i++) {
    const x = rng() * sz;
    const y = rng() * sz;
    const r = 16 + rng() * 52;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const bright = rng();
    const col =
      bright > 0.65
        ? 'rgba(136, 174, 82, 0.22)'
        : bright > 0.3
          ? 'rgba(92, 134, 56, 0.22)'
          : 'rgba(116, 150, 68, 0.20)';
    g.addColorStop(0, col);
    g.addColorStop(1, 'rgba(106, 150, 68, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle fine grass blade strokes
  for (let i = 0; i < 3600; i++) {
    const x = rng() * sz;
    const y = rng() * sz;
    const len = 3 + rng() * 7;
    const ang = -Math.PI * 0.5 + (rng() - 0.5) * 0.9;
    const tone = rng();
    ctx.strokeStyle =
      tone > 0.66
        ? 'rgba(154, 190, 92, 0.38)'
        : tone > 0.33
          ? 'rgba(72, 108, 42, 0.34)'
          : 'rgba(108, 148, 62, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  // Tiny scattered white spring daisy specks (matching photo 2)
  for (let i = 0; i < 95; i++) {
    const x = rng() * sz;
    const y = rng() * sz;
    const r = 1.2 + rng() * 1.4;
    ctx.fillStyle = 'rgba(248, 248, 236, 0.85)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(235, 200, 74, 0.8)';
    ctx.beginPath();
    ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createChainLinkTexture() {
  const sz = 128;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, sz, sz);

  ctx.strokeStyle = '#1e4f2d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const step = 32;
  for (let i = -sz; i <= sz * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + sz, sz);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i + sz, 0);
    ctx.lineTo(i, sz);
    ctx.stroke();
  }

  // Subtle metallic highlight twist
  ctx.strokeStyle = 'rgba(92, 152, 106, 0.55)';
  ctx.lineWidth = 1.6;
  for (let i = -sz; i <= sz * 2; i += step) {
    ctx.beginPath();
    ctx.moveTo(i + 1, 0);
    ctx.lineTo(i + sz + 1, sz);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function createBackboardTexture() {
  const c = makeCanvas(256, 176);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d4d6d2';
  ctx.fillRect(0, 0, 256, 176);

  // Weathered subtle grime
  const rng = mulberry32(44211);
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = `rgba(110, 114, 106, ${0.06 + rng() * 0.08})`;
    ctx.beginPath();
    ctx.arc(rng() * 256, rng() * 176, 8 + rng() * 24, 0, Math.PI * 2);
    ctx.fill();
  }

  // Outer painted red-orange frame
  ctx.strokeStyle = '#c44a2a';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 240, 160);

  // Inner target square
  ctx.strokeStyle = '#c44a2a';
  ctx.lineWidth = 7;
  ctx.strokeRect(92, 82, 72, 62);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFallbackLeafCardMaterial() {
  const sz = 128;
  const c = makeCanvas(sz, sz);
  const ctx = c.getContext('2d');
  const rng = mulberry32(55129);
  ctx.clearRect(0, 0, sz, sz);
  for (let i = 0; i < 42; i++) {
    const x = 64 + (rng() - 0.5) * 68;
    const y = 64 + (rng() - 0.5) * 68;
    const r = 10 + rng() * 14;
    const g = Math.round(92 + rng() * 58);
    ctx.fillStyle = `rgb(${Math.round(g * 0.62)}, ${g}, ${Math.round(g * 0.34)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.72, rng() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    map: tex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.88,
  });
}

function createVolumetricCardGeo() {
  const p1 = new THREE.PlaneGeometry(1, 1);
  const p2 = new THREE.PlaneGeometry(1, 1);
  p2.rotateY(Math.PI * 0.44);
  const p3 = new THREE.PlaneGeometry(0.92, 0.92);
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

function addCylinderBetween(parent, p0, p1, rBot, rTop, mat, segs = 7, cast = true) {
  const v0 = new THREE.Vector3(...p0);
  const v1 = new THREE.Vector3(...p1);
  const dir = new THREE.Vector3().subVectors(v1, v0);
  const len = dir.length();
  if (len < 1e-4) return null;
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, segs), mat);
  mesh.position.copy(v0).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  mesh.castShadow = cast;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addBox(parent, w, h, d, mat, x, y, z, cast = true, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

function registerOrientedBoxCol(collisionPolys, id, cx, cz, halfW, halfD, yaw, options = {}) {
  const sinY = Math.sin(yaw);
  const cosY = Math.cos(yaw);
  const corners = [
    [-halfW, -halfD],
    [halfW, -halfD],
    [halfW, halfD],
    [-halfW, halfD],
  ].map(([lx, lz]) => [cx + lx * cosY + lz * sinY, cz - lx * sinY + lz * cosY]);
  registerCollisionPoly(collisionPolys, id, { exterior: corners, holes: [] }, options);
}

function registerWallStripCol(collisionPolys, id, pA, pB, halfThick = 0.14, options = {}) {
  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const len = Math.hypot(dx, dz) || 1;
  const nx = (-dz / len) * halfThick;
  const nz = (dx / len) * halfThick;
  registerCollisionPoly(
    collisionPolys,
    id,
    {
      exterior: [
        [pA[0] - nx, pA[1] - nz],
        [pB[0] - nx, pB[1] - nz],
        [pB[0] + nx, pB[1] + nz],
        [pA[0] + nx, pA[1] + nz],
      ],
      holes: [],
    },
    options
  );
}

/**
 * Builds the fenced Parque de Ligüerre de Ara north of C-44 alongside the straight
 * limestone footpath (1C-North-Paseo), faithfully recreating the reference Street View photos:
 * - Lush mowed spring lawn with scattered daisy specks (walkable ground)
 * - Green chain-link perimeter fence with diagonal corner/mid brace struts & NE entrance gap
 * - Iconic giant ivy-wrapped deciduous tree encircled by grey limestone boulders
 * - Drinking fountain, outdoor fitness machine, 2 benches, trash bin, blue slide,
 *   picnic table, 2 swaying A-frame swing sets, basketball hoop, and 5 young trees
 * - 7 classic black cast-iron streetlamps (6 along West edge of path + 1 inside park)
 */
export function buildNorthStonePathAndPark(scene, getElevation, materials, collisionPolys) {
  const group = new THREE.Group();
  group.name = 'liguerre_north_park';
  scene.add(group);

  const P_NE = [97.3, -264.8];
  const P_NW = [70.2, -287.8];
  const P_SW = [48.8, -261.2];
  const P_SE = [79.3, -233.6];

  const parkUV = (u, v) => {
    const topX = P_NE[0] + (P_NW[0] - P_NE[0]) * u;
    const topZ = P_NE[1] + (P_NW[1] - P_NE[1]) * u;
    const botX = P_SE[0] + (P_SW[0] - P_SE[0]) * u;
    const botZ = P_SE[1] + (P_SW[1] - P_SE[1]) * u;
    return [topX + (botX - topX) * v, topZ + (botZ - topZ) * v];
  };

  // Orientations matching the real park grid
  const eastDirX = P_SE[0] - P_NE[0];
  const eastDirZ = P_SE[1] - P_NE[1];
  const northDirX = P_NW[0] - P_NE[0];
  const northDirZ = P_NW[1] - P_NE[1];
  // Facing WNW into park from East fence
  const faceParkYaw = Math.atan2(northDirX, northDirZ);
  // Facing parallel to North fence
  const northFenceYaw = Math.atan2(northDirX, northDirZ);
  // Facing parallel to East fence
  const eastFenceYaw = Math.atan2(eastDirX, eastDirZ);
  // Facing SE across lawn from West basketball hoop
  const faceCourtSE = Math.atan2(-northDirX, -northDirZ);

  const lawnTex = createParkLawnTexture();
  const lawnMat = new THREE.MeshStandardMaterial({
    map: lawnTex,
    roughness: 0.96,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
    side: THREE.DoubleSide,
  });

  const fenceWireTex = createChainLinkTexture();
  const fencePostMat = new THREE.MeshStandardMaterial({ color: 0x215130, roughness: 0.56, metalness: 0.42 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xbcbab2, roughness: 0.90, metalness: 0.02 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x9fa6ab, roughness: 0.42, metalness: 0.65 });
  const mintSteelMat = new THREE.MeshStandardMaterial({ color: 0x8ea69a, roughness: 0.48, metalness: 0.45 });
  const woodDarkMat = new THREE.MeshStandardMaterial({ color: 0x62452f, roughness: 0.90, metalness: 0.02 });
  const woodPaleMat = new THREE.MeshStandardMaterial({ color: 0xc2aa86, roughness: 0.84, metalness: 0.02 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x242628, roughness: 0.92, metalness: 0.05 });
  const blueSlideMat = new THREE.MeshStandardMaterial({ color: 0x1d63b8, roughness: 0.36, metalness: 0.10 });
  const yellowTrimMat = new THREE.MeshStandardMaterial({ color: 0xe0b228, roughness: 0.46, metalness: 0.12 });
  const orangeRimMat = new THREE.MeshStandardMaterial({ color: 0xd6541e, roughness: 0.42, metalness: 0.50 });
  const blackIronMat = new THREE.MeshStandardMaterial({ color: 0x1e2124, roughness: 0.48, metalness: 0.68 });
  const barkMat =
    materials.c14TreeBark || new THREE.MeshStandardMaterial({ color: 0x524436, roughness: 0.95 });
  const leafCardMat = materials.c14TreeLeafCard || createFallbackLeafCardMaterial();
  const stoneBoulderMat = new THREE.MeshStandardMaterial({ color: 0x8c8a80, roughness: 0.94, metalness: 0.02, flatShading: true });
  const ivyMats = [
    new THREE.MeshStandardMaterial({ color: 0x2f5a27, roughness: 0.92, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x3b6e2e, roughness: 0.90, flatShading: true }),
    new THREE.MeshStandardMaterial({ color: 0x24481e, roughness: 0.94, flatShading: true }),
  ];

  // =========================================================================
  // 1. MOWED SPRING-GREEN PARK LAWN SHEET (walkable ground)
  // =========================================================================
  {
    const nx = 18;
    const nz = 18;
    const verts = [];
    const uvs = [];
    const indices = [];
    for (let j = 0; j <= nz; j++) {
      const v = j / nz;
      for (let i = 0; i <= nx; i++) {
        const u = i / nx;
        const [wx, wz] = parkUV(u, v);
        verts.push(wx, getElevation(wx, wz) + 0.055, wz);
        uvs.push(wx / 12.0, wz / 12.0);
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
        if (crossY >= 0) indices.push(i00, i01, i11, i00, i11, i10);
        else indices.push(i00, i11, i01, i00, i10, i11);
      }
    }
    const lawnGeo = new THREE.BufferGeometry();
    lawnGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    lawnGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    lawnGeo.setIndex(indices);
    lawnGeo.computeVertexNormals();
    const lawnMesh = new THREE.Mesh(lawnGeo, lawnMat);
    lawnMesh.name = 'park_spring_lawn';
    lawnMesh.receiveShadow = true;
    lawnMesh.castShadow = false;
    lawnMesh.userData.isWalkableGround = true;
    group.add(lawnMesh);
  }

  // Subtle worn earth/pebble patch beneath basketball hoop
  {
    const [bx, bz] = parkUV(0.84, 0.40);
    const by = getElevation(bx, bz) + 0.064;
    const courtPatch = new THREE.Mesh(
      new THREE.CircleGeometry(3.1, 18),
      new THREE.MeshStandardMaterial({
        color: 0xa69d88,
        roughness: 0.96,
        transparent: true,
        opacity: 0.55,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      })
    );
    courtPatch.rotation.x = -Math.PI / 2;
    courtPatch.position.set(bx, by, bz);
    courtPatch.receiveShadow = true;
    group.add(courtPatch);
  }

  // =========================================================================
  // 2. GREEN CHAIN-LINK PERIMETER FENCE (valla de simple torsión + tornapuntas)
  // =========================================================================
  const fenceH = 1.22;
  const fencePanelMat = new THREE.MeshStandardMaterial({
    map: fenceWireTex,
    alphaTest: 0.42,
    transparent: false,
    side: THREE.DoubleSide,
    roughness: 0.65,
    metalness: 0.32,
  });
  const addFenceSpan = (pA, pB, { braceStart = false, braceEnd = false, braceMid = false } = {}) => {
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const len = Math.hypot(dx, dz);
    if (len < 0.3) return;
    const ux = dx / len;
    const uz = dz / len;
    const nPosts = Math.max(1, Math.round(len / 2.9));

    const postGeo = new THREE.CylinderGeometry(0.032, 0.036, fenceH + 0.16, 7);
    for (let k = 0; k <= nPosts; k++) {
      const f = k / nPosts;
      const px = pA[0] + dx * f;
      const pz = pA[1] + dz * f;
      const py = getElevation(px, pz) + 0.04;
      const post = new THREE.Mesh(postGeo, fencePostMat);
      post.position.set(px, py + (fenceH + 0.16) * 0.5 - 0.10, pz);
      post.castShadow = true;
      group.add(post);

      // Diagonal A-frame brace struts (tornapuntas)
      const isMid = braceMid && k === Math.floor(nPosts * 0.5);
      if ((braceStart && k === 0) || isMid) {
        const tx = px + ux * 0.78;
        const tz = pz + uz * 0.78;
        addCylinderBetween(
          group,
          [px, py + fenceH * 0.86, pz],
          [tx, getElevation(tx, tz) - 0.05, tz],
          0.022,
          0.022,
          fencePostMat,
          6
        );
      }
      if ((braceEnd && k === nPosts) || isMid) {
        const tx = px - ux * 0.78;
        const tz = pz - uz * 0.78;
        addCylinderBetween(
          group,
          [px, py + fenceH * 0.86, pz],
          [tx, getElevation(tx, tz) - 0.05, tz],
          0.022,
          0.022,
          fencePostMat,
          6
        );
      }
    }

    // Wire mesh strip + top/bottom tension rails between consecutive posts
    for (let k = 0; k < nPosts; k++) {
      const f0 = k / nPosts;
      const f1 = (k + 1) / nPosts;
      const ax = pA[0] + dx * f0;
      const az = pA[1] + dz * f0;
      const bx = pA[0] + dx * f1;
      const bz = pA[1] + dz * f1;
      const ya = getElevation(ax, az) + 0.06;
      const yb = getElevation(bx, bz) + 0.06;
      const subLen = Math.hypot(bx - ax, bz - az);
      const uMax = subLen / 0.44;
      const vMax = fenceH / 0.44;

      const wGeo = new THREE.BufferGeometry();
      wGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [
            ax, ya, az,
            bx, yb, bz,
            bx, yb + fenceH, bz,
            ax, ya, az,
            bx, yb + fenceH, bz,
            ax, ya + fenceH, az,
          ],
          3
        )
      );
      wGeo.setAttribute(
        'uv',
        new THREE.Float32BufferAttribute([0, 0, uMax, 0, uMax, vMax, 0, 0, uMax, vMax, 0, vMax], 2)
      );
      wGeo.computeVertexNormals();
      group.add(new THREE.Mesh(wGeo, fencePanelMat));

      addCylinderBetween(group, [ax, ya + fenceH - 0.02, az], [bx, yb + fenceH - 0.02, bz], 0.012, 0.012, fencePostMat, 5, false);
      addCylinderBetween(group, [ax, ya + 0.06, az], [bx, yb + 0.06, bz], 0.010, 0.010, fencePostMat, 5, false);
    }

    registerWallStripCol(collisionPolys, 'PARK-FENCE', pA, pB, 0.14, { jumpable: true });
  };

  // East fence (along stone path) split around a 2.8 m pedestrian entrance gap near NE corner (v in [0.06, 0.14])
  const eastGapA = parkUV(0, 0.06);
  const eastGapB = parkUV(0, 0.14);
  addFenceSpan(P_NE, eastGapA, { braceStart: true });
  addFenceSpan(eastGapB, P_SE, { braceEnd: true, braceMid: true });
  // North fence (facing northern riverbank road — brace struts foreground of photo 1 & photo 2)
  addFenceSpan(P_NE, P_NW, { braceStart: true, braceMid: true, braceEnd: true });
  // West fence
  addFenceSpan(P_NW, P_SW, { braceStart: true, braceEnd: true });
  // South fence (bordering P11 field)
  addFenceSpan(P_SW, P_SE, { braceStart: true, braceEnd: true });

  // =========================================================================
  // 3. GIANT ICONIC IVY-WRAPPED TREE & LIMESTONE BOULDER RING (parkUV 0.38, 0.20)
  // =========================================================================
  {
    const [tx, tz] = parkUV(0.38, 0.20);
    const ty = getElevation(tx, tz) + 0.04;
    const tGrp = new THREE.Group();
    tGrp.name = 'park_giant_ivy_tree';
    tGrp.position.set(tx, ty, tz);
    const rngT = mulberry32(314159);

    // Gnarled massive trunk rising to ~6.2 m
    addCylinderBetween(tGrp, [0, -0.3, 0], [0.12, 3.2, -0.08], 0.62, 0.50, barkMat, 10);
    addCylinderBetween(tGrp, [0.12, 3.0, -0.08], [0.05, 6.2, 0.04], 0.52, 0.38, barkMat, 10);

    // 6 sweeping upper limbs reaching 13.5..15.0 m tall & ~5.5 m spread
    const limbSpecs = [
      { s: [0.08, 5.4, 0.02], m: [1.85, 8.8, 0.85], e: [3.65, 12.6, 1.65], r0: 0.32, r1: 0.14 },
      { s: [0.04, 5.6, -0.02], m: [-2.05, 9.1, 0.95], e: [-3.95, 13.2, 1.80], r0: 0.30, r1: 0.13 },
      { s: [0.06, 5.8, -0.05], m: [0.65, 9.8, -2.15], e: [1.55, 13.8, -3.75], r0: 0.29, r1: 0.12 },
      { s: [0.02, 5.7, 0.06], m: [-1.15, 9.5, -1.95], e: [-2.35, 13.4, -3.45], r0: 0.28, r1: 0.12 },
      { s: [0.05, 6.0, 0.0], m: [1.35, 10.6, -0.35], e: [2.45, 14.8, -0.55], r0: 0.26, r1: 0.11 },
      { s: [0.02, 6.0, 0.03], m: [-0.95, 10.9, 1.45], e: [-1.45, 14.9, 2.55], r0: 0.25, r1: 0.11 },
    ];
    const crownCenters = [];
    for (const lb of limbSpecs) {
      addCylinderBetween(tGrp, lb.s, lb.m, lb.r0, (lb.r0 + lb.r1) * 0.52, barkMat, 7);
      addCylinderBetween(tGrp, lb.m, lb.e, (lb.r0 + lb.r1) * 0.52, lb.r1, barkMat, 6);
      crownCenters.push({ p: lb.m, r: 1.9 });
      crownCenters.push({ p: lb.e, r: 2.3 });
    }
    crownCenters.push({ p: [0.0, 12.6, 0.0], r: 2.5 });

    // Dense lush ivy (hiedra) wrapping trunk from y=0.15m up to 5.8m + lower limb forks
    const ivyGeo = new THREE.DodecahedronGeometry(1, 1);
    for (let i = 0; i < 62; i++) {
      const h = 0.25 + (i / 61) * 5.75;
      const ang = i * 2.39996 + (rngT() - 0.5) * 0.35;
      const trunkR = 0.58 - (h / 6.0) * 0.15;
      const radOut = trunkR + 0.05 + rngT() * 0.18;
      const cluster = new THREE.Mesh(ivyGeo, ivyMats[i % ivyMats.length]);
      const sc = 0.28 + rngT() * 0.24;
      cluster.scale.set(sc * (0.95 + rngT() * 0.35), sc * (1.0 + rngT() * 0.45), sc * (0.9 + rngT() * 0.3));
      cluster.position.set(
        Math.cos(ang) * radOut + (h > 3 ? 0.06 : 0.08),
        h,
        Math.sin(ang) * radOut - 0.02
      );
      cluster.rotation.set(rngT() * Math.PI, rngT() * Math.PI, rngT() * Math.PI);
      cluster.castShadow = true;
      cluster.receiveShadow = true;
      tGrp.add(cluster);
    }
    // Trailing ivy up base of lower limb forks
    for (const lb of limbSpecs.slice(0, 4)) {
      for (let k = 0; k < 4; k++) {
        const f = 0.15 + k * 0.22;
        const ix = lb.s[0] + (lb.m[0] - lb.s[0]) * f;
        const iy = lb.s[1] + (lb.m[1] - lb.s[1]) * f;
        const iz = lb.s[2] + (lb.m[2] - lb.s[2]) * f;
        const cl = new THREE.Mesh(ivyGeo, ivyMats[k % ivyMats.length]);
        const s = 0.24 + rngT() * 0.18;
        cl.scale.set(s * 1.1, s * 0.9, s * 1.1);
        cl.position.set(ix + (rngT() - 0.5) * 0.25, iy, iz + (rngT() - 0.5) * 0.25);
        cl.castShadow = true;
        tGrp.add(cl);
      }
    }

    // Ring of 8 weathered grey Pyrenean limestone boulders encircling the trunk base
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + (rngT() - 0.5) * 0.22;
      const dist = 1.08 + rngT() * 0.30;
      const rx = 0.24 + rngT() * 0.10;
      const ry = 0.20 + rngT() * 0.10;
      const rz = 0.22 + rngT() * 0.11;
      const rock = new THREE.Mesh(rockGeo, stoneBoulderMat);
      rock.scale.set(rx, ry, rz);
      rock.position.set(Math.cos(ang) * dist, ry * 0.48, Math.sin(ang) * dist);
      rock.rotation.set(rngT() * 0.4, rngT() * Math.PI, rngT() * 0.4);
      rock.castShadow = true;
      rock.receiveShadow = true;
      tGrp.add(rock);
    }

    // Wide airy spreading green broadleaf crown (~110 instanced volumetric leaf cards)
    const leafCount = 110;
    const cardGeo = createVolumetricCardGeo();
    const leafInst = new THREE.InstancedMesh(cardGeo, leafCardMat, leafCount);
    leafInst.castShadow = true;
    leafInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    for (let i = 0; i < leafCount; i++) {
      const c = crownCenters[i % crownCenters.length];
      const ang = rngT() * Math.PI * 2;
      const el = (rngT() - 0.32) * Math.PI * 0.72;
      const rad = c.r * (0.28 + rngT() * 0.78);
      const sc = 1.15 + rngT() * 0.95;
      dummy.position.set(
        c.p[0] + Math.cos(ang) * Math.cos(el) * rad,
        c.p[1] + Math.sin(el) * rad * 0.78,
        c.p[2] + Math.sin(ang) * Math.cos(el) * rad
      );
      dummy.rotation.set((rngT() - 0.5) * 0.85, rngT() * Math.PI * 2, (rngT() - 0.5) * 0.85);
      dummy.scale.set(sc, sc * 0.92, sc);
      dummy.updateMatrix();
      leafInst.setMatrixAt(i, dummy.matrix);
      const v = 0.80 + rngT() * 0.30;
      tint.setRGB(v * 0.86, v * 1.05, v * 0.74);
      leafInst.setColorAt(i, tint);
    }
    leafInst.instanceMatrix.needsUpdate = true;
    if (leafInst.instanceColor) leafInst.instanceColor.needsUpdate = true;
    tGrp.add(leafInst);

    group.add(tGrp);
    registerOrientedBoxCol(collisionPolys, 'PARK-GIANT-TREE', tx, tz, 0.88, 0.88, 0);
  }

  // =========================================================================
  // 4. PLAYGROUND EQUIPMENT & PARK FURNITURE
  // =========================================================================
  const placeProp = (u, v, yaw = faceParkYaw) => {
    const [wx, wz] = parkUV(u, v);
    const wy = getElevation(wx, wz) + 0.055;
    const grp = new THREE.Group();
    grp.position.set(wx, wy, wz);
    grp.rotation.y = yaw;
    group.add(grp);
    return { grp, wx, wz, wy };
  };

  // 4A. Drinking water fountain (fuente) at parkUV(0.06, 0.14)
  {
    const { grp, wx, wz } = placeProp(0.06, 0.14, eastFenceYaw);
    addBox(grp, 1.25, 0.09, 1.25, concreteMat, 0, 0.02, 0, false, true);
    addBox(grp, 0.24, 1.05, 0.24, concreteMat, 0, 0.56, 0, true, true);
    addBox(grp, 0.28, 0.05, 0.28, steelMat, 0, 1.10, 0, true, true);
    // Chrome spout & push button
    addCylinderBetween(grp, [0.12, 0.74, 0], [0.28, 0.74, 0], 0.02, 0.02, steelMat, 8);
    addCylinderBetween(grp, [0.28, 0.74, 0], [0.28, 0.68, 0], 0.018, 0.015, steelMat, 8);
    addCylinderBetween(grp, [-0.12, 0.78, 0], [-0.17, 0.78, 0], 0.022, 0.022, steelMat, 8);
    // Dark recessed drain grate
    addBox(grp, 0.34, 0.02, 0.34, rubberMat, 0.26, 0.07, 0, false, true);
    registerOrientedBoxCol(collisionPolys, 'PARK-FOUNTAIN', wx, wz, 0.28, 0.28, eastFenceYaw);
  }

  // 4B. Outdoor biosaludable fitness station at parkUV(0.08, 0.28)
  {
    const { grp, wx, wz } = placeProp(0.08, 0.28, faceParkYaw);
    addBox(grp, 0.55, 0.08, 0.55, concreteMat, 0, 0.02, 0, false, true);
    addCylinderBetween(grp, [0, 0.04, 0], [0, 1.38, 0], 0.06, 0.055, mintSteelMat, 10);
    addCylinderBetween(grp, [-0.46, 1.24, 0], [0.46, 1.24, 0], 0.032, 0.032, mintSteelMat, 8);
    // Twin circular hand-wheel rings
    for (const sx of [-0.46, 0.46]) {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.024, 8, 20), steelMat);
      wheel.position.set(sx, 1.24, 0);
      wheel.rotation.y = Math.PI / 2;
      wheel.castShadow = true;
      grp.add(wheel);
    }
    // Lower pedal cranks
    addCylinderBetween(grp, [-0.30, 0.36, 0], [0.30, 0.36, 0], 0.024, 0.024, steelMat, 8);
    for (const sx of [-0.30, 0.30]) {
      addBox(grp, 0.14, 0.04, 0.22, rubberMat, sx, 0.36, sx > 0 ? 0.12 : -0.12);
    }
    registerOrientedBoxCol(collisionPolys, 'PARK-FITNESS', wx, wz, 0.55, 0.35, faceParkYaw, { jumpable: true });
  }

  // 4C. Compact dark cylindrical trash bin (papelera) at parkUV(0.10, 0.35)
  {
    const { grp } = placeProp(0.10, 0.35, faceParkYaw);
    addCylinderBetween(grp, [0, 0, 0], [0, 0.72, 0], 0.17, 0.19, blackIronMat, 10);
    addCylinderBetween(grp, [0, 0.72, 0], [0, 0.78, 0], 0.20, 0.14, blackIronMat, 10);
  }

  // 4D. 2 rustic wooden park benches (bancos) at parkUV(0.10, 0.44) & (0.11, 0.62)
  for (const [bu, bv] of [[0.10, 0.44], [0.11, 0.62]]) {
    const { grp, wx, wz } = placeProp(bu, bv, eastFenceYaw);
    for (const lz of [-0.72, 0.72]) {
      addBox(grp, 0.44, 0.42, 0.07, blackIronMat, 0, 0.21, lz);
      addBox(grp, 0.06, 0.48, 0.06, blackIronMat, -0.19, 0.62, lz);
    }
    for (const sx of [-0.14, 0.0, 0.14]) {
      addBox(grp, 0.11, 0.045, 1.72, woodDarkMat, sx, 0.44, 0);
    }
    for (const by of [0.64, 0.79]) {
      addBox(grp, 0.045, 0.11, 1.72, woodDarkMat, -0.21, by, 0);
    }
    registerOrientedBoxCol(collisionPolys, 'PARK-BENCH', wx, wz, 0.32, 0.90, eastFenceYaw, { jumpable: true });
  }

  // 4E. Bright cobalt-blue children's slide (tobogán) at parkUV(0.20, 0.48)
  {
    const { grp, wx, wz } = placeProp(0.20, 0.48, faceParkYaw);
    // Platform & 4 corner legs (facing +Z local toward WNW clearing)
    const platY = 1.28;
    for (const [lx, lz] of [[-0.36, -0.82], [0.36, -0.82], [-0.36, -0.12], [0.36, -0.12]]) {
      addCylinderBetween(grp, [lx, -0.05, lz], [lx, platY + 0.56, lz], 0.036, 0.036, steelMat, 8);
    }
    addBox(grp, 0.80, 0.07, 0.78, yellowTrimMat, 0, platY, -0.47);
    // Safety side handrails around platform
    for (const sx of [-0.36, 0.36]) {
      addCylinderBetween(grp, [sx, platY + 0.52, -0.82], [sx, platY + 0.52, -0.12], 0.024, 0.024, yellowTrimMat, 6);
      addCylinderBetween(grp, [sx, platY + 0.28, -0.82], [sx, platY + 0.28, -0.12], 0.02, 0.02, yellowTrimMat, 6);
    }
    // Rear steel ladder (z = -0.82 down to -1.55)
    for (const sx of [-0.28, 0.28]) {
      addCylinderBetween(grp, [sx, -0.04, -1.52], [sx, platY, -0.82], 0.028, 0.028, steelMat, 7);
    }
    for (let r = 1; r <= 5; r++) {
      const f = r / 6;
      const ry = platY * f;
      const rz = -1.52 + (0.70 * f);
      addCylinderBetween(grp, [-0.28, ry, rz], [0.28, ry, rz], 0.018, 0.018, yellowTrimMat, 6);
    }
    // Inclined bright blue fiberglass chute (z = -0.12 down to +1.85)
    const chuteLen = Math.hypot(1.97, platY - 0.16);
    const chutePitch = Math.atan2(platY - 0.16, 1.97);
    const chute = new THREE.Group();
    chute.position.set(0, (platY + 0.16) * 0.5, 0.865);
    chute.rotation.x = chutePitch;
    addBox(chute, 0.56, 0.06, chuteLen, blueSlideMat, 0, 0, 0);
    addBox(chute, 0.07, 0.20, chuteLen, blueSlideMat, -0.29, 0.09, 0);
    addBox(chute, 0.07, 0.20, chuteLen, blueSlideMat, 0.29, 0.09, 0);
    grp.add(chute);
    // Landing lip support
    addCylinderBetween(grp, [-0.22, -0.04, 1.72], [-0.22, 0.20, 1.72], 0.028, 0.028, steelMat, 6);
    addCylinderBetween(grp, [0.22, -0.04, 1.72], [0.22, 0.20, 1.72], 0.028, 0.028, steelMat, 6);

    registerOrientedBoxCol(collisionPolys, 'PARK-SLIDE', wx, wz, 0.55, 1.65, faceParkYaw, { jumpable: true });
  }

  // 4F. Weathered wooden picnic table (mesa de picnic) at parkUV(0.30, 0.44)
  {
    const { grp, wx, wz } = placeProp(0.30, 0.44, northFenceYaw);
    // Plank tabletop
    for (const tz of [-0.30, -0.10, 0.10, 0.30]) {
      addBox(grp, 1.85, 0.055, 0.18, woodDarkMat, 0, 0.75, tz);
    }
    // Attached side benches
    for (const bz of [-0.72, 0.72]) {
      addBox(grp, 1.85, 0.05, 0.26, woodDarkMat, 0, 0.44, bz);
    }
    // Crossed timber A-legs & bench crossbars
    for (const lx of [-0.66, 0.66]) {
      addCylinderBetween(grp, [lx, -0.02, -0.56], [lx, 0.73, 0.28], 0.045, 0.045, woodDarkMat, 6);
      addCylinderBetween(grp, [lx, -0.02, 0.56], [lx, 0.73, -0.28], 0.045, 0.045, woodDarkMat, 6);
      addBox(grp, 0.07, 0.07, 1.72, woodDarkMat, lx, 0.39, 0);
    }
    registerOrientedBoxCol(collisionPolys, 'PARK-PICNIC', wx, wz, 0.98, 0.88, northFenceYaw, { jumpable: true });
  }

  // 4G. Two A-frame swing sets (columpios) with gently swaying seats
  const swingPivots = [];
  const addSwingSet = (u, v, width, height, phaseBase, idLabel) => {
    const { grp, wx, wz } = placeProp(u, v, northFenceYaw);
    const halfW = width * 0.5;
    const halfSpread = 0.95;

    // Top horizontal crossbar
    addCylinderBetween(grp, [-halfW - 0.14, height, 0], [halfW + 0.14, height, 0], 0.055, 0.055, woodPaleMat, 10);
    // 4 angled A-frame timber legs
    for (const sx of [-halfW, halfW]) {
      addCylinderBetween(grp, [sx, -0.06, -halfSpread], [sx, height, 0], 0.05, 0.046, woodPaleMat, 8);
      addCylinderBetween(grp, [sx, -0.06, halfSpread], [sx, height, 0], 0.05, 0.046, woodPaleMat, 8);
      // Lower horizontal brace bar
      addCylinderBetween(grp, [sx, height * 0.34, -halfSpread * 0.66], [sx, height * 0.34, halfSpread * 0.66], 0.03, 0.03, steelMat, 6);
    }

    // 2 swaying seats per bay
    const seatDrop = height - 0.52;
    for (let sIdx = 0; sIdx < 2; sIdx++) {
      const sx = sIdx === 0 ? -halfW * 0.44 : halfW * 0.44;
      const pivot = new THREE.Group();
      pivot.position.set(sx, height, 0);
      grp.add(pivot);

      for (const cx of [-0.21, 0.21]) {
        addCylinderBetween(pivot, [cx, 0, 0], [cx, -seatDrop, 0], 0.009, 0.009, steelMat, 5, false);
      }
      addBox(pivot, 0.46, 0.045, 0.22, rubberMat, 0, -seatDrop, 0);
      swingPivots.push({
        pivot,
        phase: phaseBase + sIdx * 1.9,
        amp: 0.09 + sIdx * 0.025,
        speed: 1.55 + (phaseBase * 0.15),
      });
    }

    registerOrientedBoxCol(collisionPolys, idLabel, wx, wz, halfW + 0.15, 0.65, northFenceYaw, { jumpable: true });
  };

  addSwingSet(0.36, 0.58, 3.4, 2.65, 0.0, 'PARK-SWING-1');
  addSwingSet(0.56, 0.68, 3.1, 2.45, 1.3, 'PARK-SWING-2');

  // 4H. Basketball hoop (canasta de baloncesto) at parkUV(0.84, 0.40) facing SE into wide West lawn
  {
    const { grp, wx, wz } = placeProp(0.84, 0.40, faceCourtSE);
    addBox(grp, 0.72, 0.12, 0.72, concreteMat, 0, 0.02, -0.35, false, true);
    // Leaning galvanized steel mast (rises forward from z=-0.35 to z=+0.52 at h=3.05)
    addCylinderBetween(grp, [0, 0.0, -0.35], [0, 3.10, 0.42], 0.075, 0.068, steelMat, 10);
    // Horizontal neck arm holding backboard
    addBox(grp, 0.14, 0.12, 0.34, steelMat, 0, 3.04, 0.56);
    // Backboard with red-orange target square
    const bbTex = createBackboardTexture();
    const bbMats = [
      steelMat, steelMat, steelMat, steelMat,
      new THREE.MeshStandardMaterial({ map: bbTex, roughness: 0.68 }),
      steelMat,
    ];
    const bb = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.05, 0.055), bbMats);
    bb.position.set(0, 3.05, 0.72);
    bb.castShadow = true;
    grp.add(bb);

    // Bright orange steel hoop rim
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.02, 8, 22), orangeRimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(0, 2.66, 0.99);
    rim.castShadow = true;
    grp.add(rim);
    addBox(grp, 0.16, 0.06, 0.12, orangeRimMat, 0, 2.66, 0.78);

    // Tapered white cord net
    const netMat = new THREE.MeshBasicMaterial({
      color: 0xf4f4f0,
      wireframe: true,
      transparent: true,
      opacity: 0.78,
    });
    const net = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.13, 0.42, 10, 4, true), netMat);
    net.position.set(0, 2.45, 0.99);
    grp.add(net);

    registerOrientedBoxCol(collisionPolys, 'PARK-HOOP', wx, wz, 0.42, 0.52, faceCourtSE);
  }

  // 4I. Five slender young deciduous park trees (arbolitos) along South & West edges
  const youngSpecs = [
    [0.14, 0.72, 1.00, 101],
    [0.28, 0.78, 0.88, 202],
    [0.47, 0.82, 1.08, 303],
    [0.68, 0.64, 0.92, 404],
    [0.84, 0.78, 1.15, 505],
  ];
  for (const [yu, yv, ySc, seed] of youngSpecs) {
    const { grp } = placeProp(yu, yv, seed * 0.7);
    const rngY = mulberry32(seed + 777);
    const tH = 3.1 * ySc;
    addCylinderBetween(grp, [0, -0.15, 0], [0.05, tH, 0.04], 0.10 * ySc, 0.065 * ySc, barkMat, 7);
    const limbs = [
      [0.85 * ySc, tH + 1.15 * ySc, 0.45 * ySc],
      [-0.78 * ySc, tH + 1.05 * ySc, -0.52 * ySc],
      [0.22 * ySc, tH + 1.55 * ySc, -0.75 * ySc],
      [-0.25 * ySc, tH + 1.75 * ySc, 0.25 * ySc],
    ];
    for (const endP of limbs) {
      addCylinderBetween(grp, [0.03, tH * 0.86, 0.02], endP, 0.048 * ySc, 0.022 * ySc, barkMat, 5);
    }
    const yCardGeo = createVolumetricCardGeo();
    const yCards = 22;
    const yInst = new THREE.InstancedMesh(yCardGeo, leafCardMat, yCards);
    yInst.castShadow = false;
    yInst.receiveShadow = true;
    const dObj = new THREE.Object3D();
    const tint = new THREE.Color();
    for (let i = 0; i < yCards; i++) {
      const center = limbs[i % limbs.length];
      const ang = rngY() * Math.PI * 2;
      const rad = (0.28 + rngY() * 0.65) * ySc;
      const s = (0.72 + rngY() * 0.42) * ySc;
      dObj.position.set(
        center[0] + Math.cos(ang) * rad,
        center[1] + (rngY() - 0.35) * 0.72 * ySc,
        center[2] + Math.sin(ang) * rad
      );
      dObj.rotation.set((rngY() - 0.5) * 0.8, rngY() * Math.PI * 2, (rngY() - 0.5) * 0.8);
      dObj.scale.set(s, s * 0.92, s);
      dObj.updateMatrix();
      yInst.setMatrixAt(i, dObj.matrix);
      const b = 0.88 + rngY() * 0.25;
      tint.setRGB(b * 0.92, b * 1.10, b * 0.72);
      yInst.setColorAt(i, tint);
    }
    yInst.instanceMatrix.needsUpdate = true;
    if (yInst.instanceColor) yInst.instanceColor.needsUpdate = true;
    grp.add(yInst);
  }

  // =========================================================================
  // 5. CLASSIC BLACK CAST-IRON VILLAGE STREETLAMPS (6 on path + 1 inside park)
  // =========================================================================
  const lampGlassMat = new THREE.MeshStandardMaterial({
    color: 0xf4f0e4,
    emissive: 0xffc876,
    emissiveIntensity: 0.12,
    roughness: 0.28,
    metalness: 0.05,
  });
  const lampLights = [];

  const addClassicLamp = (wx, wz, withPointLight = false) => {
    const wy = getElevation(wx, wz) + 0.04;
    const lGrp = new THREE.Group();
    lGrp.position.set(wx, wy, wz);

    // Stepped cast-iron plinth & tapered column
    addCylinderBetween(lGrp, [0, -0.08, 0], [0, 0.28, 0], 0.13, 0.10, blackIronMat, 8);
    addCylinderBetween(lGrp, [0, 0.28, 0], [0, 0.72, 0], 0.09, 0.068, blackIronMat, 8);
    addCylinderBetween(lGrp, [0, 0.72, 0], [0, 3.05, 0], 0.062, 0.042, blackIronMat, 8);
    // Decorative collar ring
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.018, 6, 12), blackIronMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 3.05;
    lGrp.add(collar);
    // 4-sided upward-flaring lantern head (matching photo 1 foreground)
    const glassHead = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.09, 0.36, 4), lampGlassMat);
    glassHead.rotation.y = Math.PI / 4;
    glassHead.position.y = 3.26;
    lGrp.add(glassHead);
    // 4 thin corner iron ribs
    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI / 4;
      addCylinderBetween(
        lGrp,
        [Math.cos(ang) * 0.095, 3.08, Math.sin(ang) * 0.095],
        [Math.cos(ang) * 0.168, 3.44, Math.sin(ang) * 0.168],
        0.010,
        0.010,
        blackIronMat,
        4,
        false
      );
    }
    // Pyramidal cap + finial
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.18, 4), blackIronMat);
    cap.rotation.y = Math.PI / 4;
    cap.position.y = 3.53;
    cap.castShadow = true;
    lGrp.add(cap);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), blackIronMat);
    finial.position.y = 3.63;
    lGrp.add(finial);

    if (withPointLight) {
      const pt = new THREE.PointLight(0xffb860, 0.0, 20, 1.6);
      pt.position.set(0, 3.28, 0);
      lGrp.add(pt);
      lampLights.push(pt);
    }
    group.add(lGrp);
  };

  // 6 lamps along the West edge of the straight stone path ([44.4,-167.8] -> [101.8,-266.8])
  {
    const pax = 44.4;
    const paz = -167.8;
    const pdx = 101.8 - pax;
    const pdz = -266.8 - paz;
    const pLen = Math.hypot(pdx, pdz);
    const pux = pdx / pLen;
    const puz = pdz / pLen;
    // Left (West) perpendicular of NNE path: (uz, -ux)
    const lx = puz;
    const lz = -pux;
    for (const s of [18, 36, 54, 72, 90, 108.5]) {
      const fx = pax + pux * s + lx * 1.95;
      const fz = paz + puz * s + lz * 1.95;
      addClassicLamp(fx, fz, s > 100);
    }
  }
  // 1 interior park lamp between the giant tree and swings (matching photos 1 & 2)
  const [iLx, iLz] = parkUV(0.46, 0.44);
  addClassicLamp(iLx, iLz, true);

  let animTime = 0;

  return {
    group,
    setLanternGlow(intensity) {
      lampGlassMat.emissiveIntensity = 0.12 + intensity * 2.4;
      for (const pt of lampLights) {
        pt.intensity = intensity * 12.0;
      }
    },
    update(dt) {
      animTime += Math.max(0, Math.min(0.05, dt));
      for (const sw of swingPivots) {
        sw.pivot.rotation.x = Math.sin(animTime * sw.speed + sw.phase) * sw.amp;
      }
    },
  };
}
