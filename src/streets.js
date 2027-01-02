import * as THREE from 'three';
import { registerCollisionPoly } from './houses/helpers.js';
import { EAST_ROAD_WAYPOINTS } from './east_road.js';
import { CAMINO_SAN_VICENTE_WAYPOINTS } from './camino_san_vicente.js';
import { WEST_DIRT_TRACK_WAYPOINTS, SOUTH_FOOTPATH_WAYPOINTS } from './south_paths.js';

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
 * Densifies a polyline of waypoints `[x, z, ...extra]` using a Catmull-Rom spline
 * resampled at approximately `spacing` world meters by arc length.
 */
function sampleCatmullRom(waypoints, spacing = 1.1) {
  if (waypoints.length < 2) return waypoints.slice();
  const dims = waypoints[0].length;
  const dense = [];
  const subPerSeg = 12;

  for (let i = 0; i < waypoints.length - 1; i++) {
    const p0 = waypoints[Math.max(0, i - 1)];
    const p1 = waypoints[i];
    const p2 = waypoints[i + 1];
    const p3 = waypoints[Math.min(waypoints.length - 1, i + 2)];
    for (let s = 0; s < subPerSeg; s++) {
      const t = s / subPerSeg;
      const t2 = t * t;
      const t3 = t2 * t;
      const out = new Array(dims);
      for (let d = 0; d < dims; d++) {
        out[d] =
          0.5 *
          (2 * p1[d] +
            (-p0[d] + p2[d]) * t +
            (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 +
            (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3);
      }
      dense.push(out);
    }
  }
  dense.push(waypoints[waypoints.length - 1].slice());

  // Compute cumulative arc length in (x, z)
  const arc = [0];
  for (let i = 1; i < dense.length; i++) {
    arc.push(arc[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  }
  const totalLen = arc[arc.length - 1];
  const count = Math.max(2, Math.round(totalLen / spacing));
  const result = [];
  let cursor = 0;
  for (let k = 0; k <= count; k++) {
    const target = (k / count) * totalLen;
    while (cursor < arc.length - 2 && arc[cursor + 1] < target) cursor++;
    const segL = Math.max(1e-6, arc[cursor + 1] - arc[cursor]);
    const f = Math.max(0, Math.min(1, (target - arc[cursor]) / segL));
    const out = new Array(dims);
    for (let d = 0; d < dims; d++) {
      out[d] = dense[cursor][d] + (dense[cursor + 1][d] - dense[cursor][d]) * f;
    }
    result.push({ vals: out, arcLen: target });
  }
  return result;
}

/**
 * Terrain-conforming stone street ribbon following `[x, z, hwL, hwR]` waypoints.
 * Left normal (-dz, +dx) is CCW +90deg? Check in XZ (East=+X, South=+Z):
 * For tangent (+1, 0) pointing East: North (LEFT) is (0, -1) = (dz, -dx).
 */
function buildStoneStreetRibbon(waypoints, getElevation, mat, options = {}) {
  const spacing = options.spacing ?? 1.1;
  const crossSegs = options.crossSegs ?? 6;
  const yOffset = options.yOffset ?? 0.068;
  const yOffsetFn = typeof options.yOffsetFn === 'function' ? options.yOffsetFn : null;
  const edgeDrop = options.edgeDrop ?? 0.026;
  const vTile = options.vTile ?? 4.6;
  const clipLine = options.clipLine || null;

  const samples = sampleCatmullRom(waypoints, spacing);
  const verts = [];
  const uvs = [];
  const clippedFlags = [];
  const indices = [];

  for (let j = 0; j < samples.length; j++) {
    const prev = samples[Math.max(0, j - 1)].vals;
    const next = samples[Math.min(samples.length - 1, j + 1)].vals;
    const tx = next[0] - prev[0];
    const tz = next[1] - prev[1];
    const tl = Math.hypot(tx, tz) || 1;
    // Left perpendicular when walking along tangent (tx, tz) in screen XZ (+X East, +Z South)
    const lx = tz / tl;
    const lz = -tx / tl;
    const cur = samples[j].vals;
    const segArc = samples[j].arcLen;
    const hwL = Math.max(0.5, cur[2]);
    const hwR = Math.max(0.5, cur[3]);
    const vCoord = segArc / vTile;

    for (let i = 0; i <= crossSegs; i++) {
      const u = i / crossSegs; // 0 = left edge, 1 = right edge
      const off = u <= 0.5 ? -hwL * (1 - u * 2) : hwR * ((u - 0.5) * 2);
      let wx = cur[0] - lx * off;
      let wz = cur[1] - lz * off;
      let v = vCoord;
      let isClipped = false;
      if (clipLine) {
        const d = (wx - clipLine.ax) * clipLine.nx + (wz - clipLine.az) * clipLine.nz;
        if (d > 0) {
          const denom = (tx / tl) * clipLine.nx + (tz / tl) * clipLine.nz;
          if (Math.abs(denom) > 1e-4) {
            const slide = d / denom;
            wx -= (tx / tl) * slide;
            wz -= (tz / tl) * slide;
            v = (segArc - slide) / vTile;
          } else {
            wx -= clipLine.nx * d;
            wz -= clipLine.nz * d;
          }
          isClipped = true;
        }
      }
      // u=0 -> -hwL -> +lx*hwL (LEFT edge), wait: check off sign!
      // When u=0, off = -hwL, so wx = cur[0] + lx*hwL (LEFT). When u=1, off = +hwR, wx = cur[0] - lx*hwR (RIGHT).
      const edgeT = Math.min(u, 1 - u) * 2; // 0 at outer edges, 1 at center
      const feather = edgeDrop * (1 - Math.min(1, edgeT * 2.2));
      const rowYOff = yOffsetFn ? yOffsetFn(segArc, u) : yOffset;
      const wy = getElevation(wx, wz) + rowYOff - feather;
      verts.push(wx, wy, wz);
      uvs.push(u, v);
      clippedFlags.push(isClipped);
    }
  }

  const pushUpTri = (a, b, c) => {
    const ax = verts[a * 3], az = verts[a * 3 + 2];
    const bx = verts[b * 3], bz = verts[b * 3 + 2];
    const cx = verts[c * 3], cz = verts[c * 3 + 2];
    const ny = (bz - az) * (cx - ax) - (bx - ax) * (cz - az);
    if (Math.abs(ny) < 1e-6) return;
    if (ny > 0) indices.push(a, b, c);
    else indices.push(a, c, b);
  };

  const stride = crossSegs + 1;
  for (let j = 0; j < samples.length - 1; j++) {
    for (let i = 0; i < crossSegs; i++) {
      const i00 = j * stride + i;
      const i10 = i00 + 1;
      const i01 = i00 + stride;
      const i11 = i01 + 1;
      if (clipLine && clippedFlags[i00] && clippedFlags[i10] && clippedFlags[i01] && clippedFlags[i11]) continue;
      // Ensure upward +Y normal winding per triangle (skips degenerate triangles collapsed by clipLine)
      pushUpTri(i00, i01, i11);
      pushUpTri(i00, i11, i10);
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
  mesh.userData.isWalkableGround = true;
  return mesh;
}

/**
 * Terrain-conforming Coons patch across four boundary polylines with guaranteed +Y normals.
 */
function buildCoonsTerrainSheet(topPoly, botPoly, leftPoly, rightPoly, nx, nz, yOffsetFn, getElevation, mat, uvScale) {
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
      const off = typeof yOffsetFn === 'function' ? yOffsetFn(u, v, x, z) : yOffsetFn;
      verts.push(x, getElevation(x, z) + off, z);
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
  mesh.userData.isWalkableGround = true;
  return mesh;
}

/**
 * Adds a terrain-following rustic dry-stone boundary wall (murete de piedra seca)
 * with subtle mossy stone cap and solid collision strips.
 */
function addDryStoneWall(group, pts, hStart, hEnd, thickness, buryDepth, wallMat, capMat, getElevation, collisionPolys, buildingId = 'ENT-WALL') {
  const halfT = thickness * 0.5;
  const tileM = 2.2;
  const verts = [];
  const uvs = [];
  const capVerts = [];
  const capUvs = [];

  const pushQuad = (vArr, uArr, a, b, c, d, u0, v0, u1, v1) => {
    vArr.push(...a, ...b, ...c, ...a, ...c, ...d);
    uArr.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
  };

  let totalLen = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    totalLen += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  }
  let acc = 0;

  for (let i = 0; i < pts.length - 1; i++) {
    const pA = pts[i];
    const pB = pts[i + 1];
    const dx = pB[0] - pA[0];
    const dz = pB[1] - pA[1];
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.05) continue;
    const nx = -dz / segLen;
    const nz = dx / segLen;
    const steps = Math.max(2, Math.ceil(segLen / 1.4));

    for (let s = 0; s < steps; s++) {
      const f0 = s / steps;
      const f1 = (s + 1) / steps;
      const d0 = acc + f0 * segLen;
      const d1 = acc + f1 * segLen;
      const h0 = hStart + (hEnd - hStart) * (d0 / totalLen);
      const h1 = hStart + (hEnd - hStart) * (d1 / totalLen);
      const x0 = pA[0] + dx * f0;
      const z0 = pA[1] + dz * f0;
      const x1 = pA[0] + dx * f1;
      const z1 = pA[1] + dz * f1;
      const g0 = getElevation(x0, z0);
      const g1 = getElevation(x1, z1);
      const t0 = g0 + h0;
      const t1 = g1 + h1;
      const b0 = g0 - buryDepth;
      const b1 = g1 - buryDepth;
      const u0 = d0 / tileM;
      const u1 = d1 / tileM;
      const vt0 = (t0 - b0) / tileM;
      const vt1 = (t1 - b1) / tileM;

      const f0x = x0 + nx * halfT, f0z = z0 + nz * halfT;
      const f1x = x1 + nx * halfT, f1z = z1 + nz * halfT;
      const b0x = x0 - nx * halfT, b0z = z0 - nz * halfT;
      const b1x = x1 - nx * halfT, b1z = z1 - nz * halfT;

      pushQuad(verts, uvs, [f0x, b0, f0z], [f1x, b1, f1z], [f1x, t1, f1z], [f0x, t0, f0z], u0, 0, u1, vt1);
      pushQuad(verts, uvs, [b1x, b1, b1z], [b0x, b0, b0z], [b0x, t0, b0z], [b1x, t1, b1z], u1, 0, u0, vt0);

      // Irregular rustic flat stone cap
      const ct = 0.06;
      const cf0x = x0 + nx * (halfT + 0.015), cf0z = z0 + nz * (halfT + 0.015);
      const cf1x = x1 + nx * (halfT + 0.015), cf1z = z1 + nz * (halfT + 0.015);
      const cb0x = x0 - nx * (halfT + 0.015), cb0z = z0 - nz * (halfT + 0.015);
      const cb1x = x1 - nx * (halfT + 0.015), cb1z = z1 - nz * (halfT + 0.015);
      pushQuad(capVerts, capUvs, [cf0x, t0 + ct, cf0z], [cf1x, t1 + ct, cf1z], [cb1x, t1 + ct, cb1z], [cb0x, t0 + ct, cb0z], u0, 0, u1, 0.35);
      pushQuad(capVerts, capUvs, [cf0x, t0, cf0z], [cf1x, t1, cf1z], [cf1x, t1 + ct, cf1z], [cf0x, t0 + ct, cf0z], u0, 0, u1, 0.12);
      pushQuad(capVerts, capUvs, [cb1x, t1, cb1z], [cb0x, t0, cb0z], [cb0x, t0 + ct, cb0z], [cb1x, t1 + ct, cb1z], u0, 0, u1, 0.12);
    }

    const cHalf = halfT + 0.06;
    registerCollisionPoly(collisionPolys, buildingId, {
      exterior: [
        [pA[0] + nx * cHalf, pA[1] + nz * cHalf],
        [pB[0] + nx * cHalf, pB[1] + nz * cHalf],
        [pB[0] - nx * cHalf, pB[1] - nz * cHalf],
        [pA[0] - nx * cHalf, pA[1] - nz * cHalf],
      ],
      holes: [],
    }, { jumpable: true });
    acc += segLen;
  }

  // End caps
  for (const [endPt, nextPt, sign] of [[pts[0], pts[1], -1], [pts[pts.length - 1], pts[pts.length - 2], 1]]) {
    const dx = nextPt[0] - endPt[0];
    const dz = nextPt[1] - endPt[1];
    const l = Math.hypot(dx, dz) || 1;
    const nx = (-dz / l) * halfT * sign;
    const nz = (dx / l) * halfT * sign;
    const gy = getElevation(endPt[0], endPt[1]);
    const h = sign < 0 ? hStart : hEnd;
    pushQuad(
      verts,
      uvs,
      [endPt[0] - nx, gy - buryDepth, endPt[1] - nz],
      [endPt[0] + nx, gy - buryDepth, endPt[1] + nz],
      [endPt[0] + nx, gy + h, endPt[1] + nz],
      [endPt[0] - nx, gy + h, endPt[1] - nz],
      0, 0, 0.3, 0.8
    );
  }

  const wGeo = new THREE.BufferGeometry();
  wGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  wGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  wGeo.computeVertexNormals();
  const wMesh = new THREE.Mesh(wGeo, wallMat);
  wMesh.castShadow = true;
  wMesh.receiveShadow = true;
  group.add(wMesh);

  const cGeo = new THREE.BufferGeometry();
  cGeo.setAttribute('position', new THREE.Float32BufferAttribute(capVerts, 3));
  cGeo.setAttribute('uv', new THREE.Float32BufferAttribute(capUvs, 2));
  cGeo.computeVertexNormals();
  const cMesh = new THREE.Mesh(cGeo, capMat);
  cMesh.castShadow = true;
  cMesh.receiveShadow = true;
  group.add(cMesh);
}

/**
 * Adds a curved dark wrought-iron vertical-bar fence (vallado metálico) along the entrance meadow,
 * matching image_2.png, image_3.png, and image_4.png:
 * - ~2.3 m Catmull-Rom bays with sloped top/bottom rails & buried square steel posts
 * - Instanced closely spaced vertical pickets (~0.13 m spacing)
 * - Instanced decorative mid-bay double-C/S-scroll rings
 * - Subtle low concrete/stone ground footing ribbon & collision strips
 */
function addWroughtIronFence(group, fencePts, getElevation, fenceMat, footingMat, collisionPolys, withScrolls = true, buildingId = 'ENT-FENCE') {
  const bayNodes = sampleCatmullRom(fencePts, 2.3);
  const railTopH = 1.06;
  const railBotH = 0.14;
  const postGeo = new THREE.BoxGeometry(0.046, 1.28, 0.046);
  const picketMatrices = [];
  const scrollMatrices = [];
  const dummy = new THREE.Object3D();

  const footVerts = [];
  const footUvs = [];
  const pushQuad = (a, b, c, d, u0, v0, u1, v1) => {
    footVerts.push(...a, ...b, ...c, ...a, ...c, ...d);
    footUvs.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1);
  };

  for (let i = 0; i < bayNodes.length; i++) {
    const [px, pz] = bayNodes[i].vals;
    const py = getElevation(px, pz);
    const post = new THREE.Mesh(postGeo, fenceMat);
    post.position.set(px, py + 0.44, pz); // bottom at py - 0.20, top at py + 1.08
    post.castShadow = true;
    group.add(post);

    if (i === bayNodes.length - 1) break;

    const [qx, qz] = bayNodes[i + 1].vals;
    const qy = getElevation(qx, qz);
    const dx = qx - px;
    const dz = qz - pz;
    const dy = qy - py;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.15) continue;
    const yaw = Math.atan2(-dz, dx);
    const slopeLen = Math.hypot(segLen, dy);
    const slopeAng = Math.atan2(dy, segLen);

    // Sloped top & bottom horizontal iron rails
    for (const rH of [railTopH, railBotH]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(slopeLen + 0.04, 0.032, 0.038), fenceMat);
      rail.position.set((px + qx) * 0.5, (py + qy) * 0.5 + rH, (pz + qz) * 0.5);
      rail.rotation.order = 'YXZ';
      rail.rotation.y = yaw;
      rail.rotation.z = slopeAng;
      rail.castShadow = true;
      group.add(rail);
    }

    // Subtle narrow stone/concrete base curb along ground footing
    const nx = (-dz / segLen) * 0.08;
    const nz = (dx / segLen) * 0.08;
    const fTopA = py + 0.085;
    const fTopB = qy + 0.085;
    const fBotA = py - 0.14;
    const fBotB = qy - 0.14;
    pushQuad([px + nx, fBotA, pz + nz], [qx + nx, fBotB, qz + nz], [qx + nx, fTopB, qz + nz], [px + nx, fTopA, pz + nz], 0, 0, segLen / 2, 0.18);
    pushQuad([qx - nx, fBotB, qz - nz], [px - nx, fBotA, pz - nz], [px - nx, fTopA, pz - nz], [qx - nx, fTopB, qz - nz], 0, 0, segLen / 2, 0.18);
    pushQuad([px + nx, fTopA, pz + nz], [qx + nx, fTopB, qz + nz], [qx - nx, fTopB, qz - nz], [px - nx, fTopA, pz - nz], 0, 0, segLen / 2, 0.12);

    // Vertical slender iron pickets spaced ~0.13 m (batched in one InstancedMesh)
    const picketCount = Math.max(2, Math.floor(segLen / 0.13));
    for (let p = 1; p < picketCount; p++) {
      const f = p / picketCount;
      const vx = px + dx * f;
      const vz = pz + dz * f;
      const vy = py + dy * f;
      dummy.position.set(vx, vy + (railBotH + railTopH) * 0.5, vz);
      dummy.rotation.set(0, yaw, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      picketMatrices.push(dummy.matrix.clone());
    }

    // Double-C / S-scroll wrought-iron filigree ornament centered in each bay
    if (withScrolls) {
      const midX = (px + qx) * 0.5;
      const midZ = (pz + qz) * 0.5;
      const midY = (py + qy) * 0.5 + 0.56;
      for (const sOff of [-0.052, 0.052]) {
        const rx = midX + (dx / segLen) * sOff;
        const rz = midZ + (dz / segLen) * sOff;
        dummy.position.set(rx, midY + (sOff > 0 ? 0.04 : -0.04), rz);
        dummy.rotation.set(0, yaw, 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        scrollMatrices.push(dummy.matrix.clone());
      }
    }

    // Thin collision strip (0.30 m wide)
    const cNx = (-dz / segLen) * 0.15;
    const cNz = (dx / segLen) * 0.15;
    registerCollisionPoly(collisionPolys, buildingId, {
      exterior: [
        [px + cNx, pz + cNz],
        [qx + cNx, qz + cNz],
        [qx - cNx, qz - cNz],
        [px - cNx, pz - cNz],
      ],
      holes: [],
    }, { jumpable: true });
  }

  // Footing curb mesh
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute('position', new THREE.Float32BufferAttribute(footVerts, 3));
  fGeo.setAttribute('uv', new THREE.Float32BufferAttribute(footUvs, 2));
  fGeo.computeVertexNormals();
  const fMesh = new THREE.Mesh(fGeo, footingMat);
  fMesh.receiveShadow = true;
  group.add(fMesh);

  // One InstancedMesh for all vertical pickets
  const picketGeo = new THREE.BoxGeometry(0.016, 0.94, 0.016);
  const picketInst = new THREE.InstancedMesh(picketGeo, fenceMat, picketMatrices.length);
  picketInst.castShadow = true;
  picketMatrices.forEach((m, idx) => picketInst.setMatrixAt(idx, m));
  picketInst.instanceMatrix.needsUpdate = true;
  group.add(picketInst);

  // One InstancedMesh for all decorative bay scroll rings (when enabled)
  if (scrollMatrices.length > 0) {
    const scrollGeo = new THREE.TorusGeometry(0.055, 0.009, 6, 12);
    const scrollInst = new THREE.InstancedMesh(scrollGeo, fenceMat, scrollMatrices.length);
    scrollMatrices.forEach((m, idx) => scrollInst.setMatrixAt(idx, m));
    scrollInst.instanceMatrix.needsUpdate = true;
    group.add(scrollInst);
  }
}

/**
 * Adds an interactive wrought-iron swinging field gate matching addWroughtIronFence.
 * Clicking the gate or pressing E nearby smoothly swings it +92 deg inward into the meadow
 * and toggles its dynamic collision polygon so the player can walk straight through.
 */
function addOpenableMetalFieldGate(
  group,
  pHinge,
  pLatch,
  getElevation,
  fenceMat,
  collisionPolys,
  clickableMeshes,
  opts = {}
) {
  const dx = pLatch[0] - pHinge[0];
  const dz = pLatch[1] - pHinge[1];
  const gateSpan = Math.hypot(dx, dz);
  const yHinge = getElevation(pHinge[0], pHinge[1]);
  const baseYaw = Math.atan2(-dz, dx);
  const openDelta = Math.PI * 0.51; // ~92 deg inward into meadow (-u)

  // Anchored hinge & latch steel posts with finial caps
  const postGeo = new THREE.BoxGeometry(0.068, 1.32, 0.068);
  const capGeo = new THREE.BoxGeometry(0.092, 0.028, 0.092);
  for (const pt of [pHinge, pLatch]) {
    const py = getElevation(pt[0], pt[1]);
    const post = new THREE.Mesh(postGeo, fenceMat);
    post.position.set(pt[0], py + 0.48, pt[1]);
    post.castShadow = true;
    group.add(post);
    const cap = new THREE.Mesh(capGeo, fenceMat);
    cap.position.set(pt[0], py + 1.15, pt[1]);
    group.add(cap);
    registerCollisionPoly(
      collisionPolys,
      opts.id || 'ENTRANCE-FIELD-GATE-POST',
      {
        exterior: [
          [pt[0] - 0.08, pt[1] - 0.08],
          [pt[0] + 0.08, pt[1] - 0.08],
          [pt[0] + 0.08, pt[1] + 0.08],
          [pt[0] - 0.08, pt[1] + 0.08],
        ],
        holes: [],
      },
      { jumpable: true }
    );
  }

  // Dynamic leaf collision strip (disabled while open)
  const cNx = (-dz / gateSpan) * 0.14;
  const cNz = (dx / gateSpan) * 0.14;
  registerCollisionPoly(
    collisionPolys,
    opts.id || 'ENTRANCE-FIELD-GATE',
    {
      exterior: [
        [pHinge[0] + cNx, pHinge[1] + cNz],
        [pLatch[0] + cNx, pLatch[1] + cNz],
        [pLatch[0] - cNx, pLatch[1] - cNz],
        [pHinge[0] - cNx, pHinge[1] - cNz],
      ],
      holes: [],
    },
    { jumpable: true }
  );
  const gateCollisionPoly = collisionPolys[collisionPolys.length - 1];

  // Pivoting wrought-iron gate leaf (local +X spans 0.06 .. gateSpan-0.06, bottom rail at +0.20 clears grass slope)
  const pivotGroup = new THREE.Group();
  pivotGroup.name = opts.id || 'entrance_field_gate_pivot';
  pivotGroup.position.set(pHinge[0], yHinge, pHinge[1]);
  pivotGroup.rotation.y = baseYaw;
  group.add(pivotGroup);

  const leafStart = 0.06;
  const leafEnd = gateSpan - 0.06;
  const leafW = Math.max(0.4, leafEnd - leafStart);
  const railBotY = 0.20;
  const railTopY = 1.06;
  const leafH = railTopY - railBotY;

  // Outer vertical stiles
  const stileGeo = new THREE.BoxGeometry(0.042, leafH + 0.04, 0.042);
  for (const sx of [leafStart + 0.02, leafEnd - 0.02]) {
    const stile = new THREE.Mesh(stileGeo, fenceMat);
    stile.position.set(sx, (railBotY + railTopY) * 0.5, 0);
    stile.castShadow = true;
    pivotGroup.add(stile);
  }
  // Top & bottom horizontal bars
  const hRailGeo = new THREE.BoxGeometry(leafW, 0.036, 0.040);
  for (const ry of [railBotY, railTopY]) {
    const rail = new THREE.Mesh(hRailGeo, fenceMat);
    rail.position.set((leafStart + leafEnd) * 0.5, ry, 0);
    rail.castShadow = true;
    pivotGroup.add(rail);
  }
  // Vertical iron pickets every ~0.13 m
  const picketCount = Math.max(3, Math.floor(leafW / 0.13));
  const picketGeo = new THREE.BoxGeometry(0.018, leafH - 0.02, 0.018);
  for (let i = 1; i < picketCount; i++) {
    const px = leafStart + (leafW * i) / picketCount;
    const picket = new THREE.Mesh(picketGeo, fenceMat);
    picket.position.set(px, (railBotY + railTopY) * 0.5, 0);
    picket.castShadow = true;
    pivotGroup.add(picket);
  }
  // Matching double-C / S-scroll wrought-iron filigree ornament centered in gate
  const scrollGeo = new THREE.TorusGeometry(0.055, 0.009, 6, 12);
  for (const sOff of [-0.052, 0.052]) {
    const ring = new THREE.Mesh(scrollGeo, fenceMat);
    ring.position.set((leafStart + leafEnd) * 0.5 + sOff, 0.58 + (sOff > 0 ? 0.04 : -0.04), 0);
    pivotGroup.add(ring);
  }
  // Hinge knuckles
  const knuckleGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.08, 8);
  for (const ky of [0.30, 0.96]) {
    const knuckle = new THREE.Mesh(knuckleGeo, fenceMat);
    knuckle.position.set(0.03, ky, 0);
    pivotGroup.add(knuckle);
  }
  // Metallic slide-latch & small ring handle near latch stile
  const latchBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.058), fenceMat);
  latchBar.position.set(leafEnd - 0.06, 0.88, 0);
  pivotGroup.add(latchBar);
  const handleRing = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.009, 6, 12), fenceMat);
  handleRing.position.set(leafEnd - 0.14, 0.88, 0.042);
  pivotGroup.add(handleRing);

  let isOpen = false;
  let curAngle = 0;
  const controller = {
    id: opts.id || 'ENTRANCE-FIELD-GATE',
    label: opts.label || 'Puerta de la finca',
    get isOpen() {
      return isOpen;
    },
    get curAngle() {
      return curAngle;
    },
    getPosition() {
      return { x: (pHinge[0] + pLatch[0]) * 0.5, z: (pHinge[1] + pLatch[1]) * 0.5 };
    },
    toggle(forceState = null) {
      isOpen = forceState !== null ? Boolean(forceState) : !isOpen;
      gateCollisionPoly.disabled = isOpen;
      return isOpen;
    },
    update(dt) {
      const target = isOpen ? openDelta : 0;
      const diff = target - curAngle;
      if (Math.abs(diff) < 0.001) {
        curAngle = target;
      } else {
        const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 4.2);
        curAngle += step;
      }
      pivotGroup.rotation.y = baseYaw + curAngle;
    },
  };

  // Slightly wider invisible raycast hitbox attached to pivotGroup so clicking is effortless
  const hitbox = new THREE.Mesh(
    new THREE.BoxGeometry(gateSpan, 1.15, 0.32),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitbox.position.set(gateSpan * 0.5, 0.62, 0);
  hitbox.userData = { interactiveGate: controller };
  pivotGroup.add(hitbox);
  if (clickableMeshes) {
    clickableMeshes.push(hitbox);
  }

  return controller;
}

/**
 * Adds a rustic round-post wooden garden fence (valla de madera) atop a low stone base wall,
 * with sloped garden-side rails and a dark-green metal mailbox on the Northernmost post (image_4.png).
 */
function addWoodenPostFence(group, pts, wallTopH, getElevation, woodMat, collisionPolys) {
  const railNodes = sampleCatmullRom(pts, 2.2);
  const postMatrices = [];
  const dummy = new THREE.Object3D();
  const stakeGeo = new THREE.CylinderGeometry(0.042, 0.046, 0.94, 7);

  for (let i = 0; i < railNodes.length - 1; i++) {
    const [px, pz] = railNodes[i].vals;
    const [qx, qz] = railNodes[i + 1].vals;
    const py = getElevation(px, pz) + wallTopH;
    const qy = getElevation(qx, qz) + wallTopH;
    const dx = qx - px;
    const dz = qz - pz;
    const dy = qy - py;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.1) continue;

    // Two sloped horizontal wooden rails tucked slightly on the garden (West/-X) side
    const gNx = -dz / segLen;
    const gNz = dx / segLen;
    // Ensure offset points West (toward C-25 garden)
    const sideSign = gNx < 0 ? 1 : -1;
    const rOffX = gNx * sideSign * 0.06;
    const rOffZ = gNz * sideSign * 0.06;
    for (const rH of [0.24, 0.70]) {
      const a = new THREE.Vector3(px + rOffX, py + rH, pz + rOffZ);
      const b = new THREE.Vector3(qx + rOffX, qy + rH, qz + rOffZ);
      const diff = new THREE.Vector3().subVectors(b, a);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(diff.length() + 0.04, 0.075, 0.04), woodMat);
      rail.position.copy(a).addScaledVector(diff, 0.5);
      rail.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), diff.normalize());
      rail.castShadow = true;
      group.add(rail);
    }

    // Round wooden stakes spaced ~0.18 m along the segment
    const count = Math.max(2, Math.floor(segLen / 0.18));
    for (let s = 0; s < count; s++) {
      const f = s / count;
      const sx = px + dx * f;
      const sz = pz + dz * f;
      const sy = py + dy * f;
      dummy.position.set(sx, sy + 0.41, sz);
      dummy.rotation.set(0, (i * 17 + s * 3) * 0.37, 0);
      dummy.scale.set(1, 0.96 + ((i * 7 + s * 13) % 9) * 0.01, 1);
      dummy.updateMatrix();
      postMatrices.push(dummy.matrix.clone());
    }

    // Thin collision strip (already sits above dry-stone base, registered cleanly)
    const cNx = (-dz / segLen) * 0.14;
    const cNz = (dx / segLen) * 0.14;
    registerCollisionPoly(collisionPolys, 'SOUTH-WOOD-FENCE', {
      exterior: [
        [px + cNx, pz + cNz],
        [qx + cNx, qz + cNz],
        [qx - cNx, qz - cNz],
        [px - cNx, pz - cNz],
      ],
      holes: [],
    }, { jumpable: true });
  }

  // Final end stake + dark-green metal mailbox mounted on Northernmost post (image_4.png)
  const [ex, ez] = railNodes[railNodes.length - 1].vals;
  const ey = getElevation(ex, ez) + wallTopH;
  dummy.position.set(ex, ey + 0.41, ez);
  dummy.rotation.set(0, 0, 0);
  dummy.scale.set(1, 1, 1);
  dummy.updateMatrix();
  postMatrices.push(dummy.matrix.clone());

  const stakeInst = new THREE.InstancedMesh(stakeGeo, woodMat, postMatrices.length);
  stakeInst.castShadow = true;
  stakeInst.receiveShadow = true;
  postMatrices.forEach((m, idx) => stakeInst.setMatrixAt(idx, m));
  stakeInst.instanceMatrix.needsUpdate = true;
  group.add(stakeInst);

  const mbMat = new THREE.MeshStandardMaterial({ color: 0x224a2b, roughness: 0.52, metalness: 0.35 });
  const mb = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.30, 0.12), mbMat);
  mb.position.set(ex + 0.09, ey + 0.66, ez);
  mb.castShadow = true;
  group.add(mb);
}

/**
 * Adds a dark-green garden wire-mesh border fence with slender tubular posts.
 */
function addGreenWireFence(group, pts, getElevation, meshMat, postMat, collisionPolys) {
  const nodes = sampleCatmullRom(pts, 1.8);
  const fH = 1.05;
  const postGeo = new THREE.CylinderGeometry(0.025, 0.028, 1.15, 6);
  for (let i = 0; i < nodes.length; i++) {
    const [px, pz] = nodes[i].vals;
    const py = getElevation(px, pz);
    const post = new THREE.Mesh(postGeo, postMat);
    post.position.set(px, py + 0.575, pz);
    post.castShadow = true;
    group.add(post);
    if (i === nodes.length - 1) break;

    const [qx, qz] = nodes[i + 1].vals;
    const qy = getElevation(qx, qz);
    const segL = Math.hypot(qx - px, qz - pz);
    if (segL < 0.08) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(
        [
          px, py + 0.05, pz,
          qx, qy + 0.05, qz,
          qx, qy + fH, qz,
          px, py + 0.05, pz,
          qx, qy + fH, qz,
          px, py + fH, pz,
        ],
        3
      )
    );
    geo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute([0, 0, segL / 1.5, 0, segL / 1.5, 1, 0, 0, segL / 1.5, 1, 0, 1], 2)
    );
    geo.computeVertexNormals();
    group.add(new THREE.Mesh(geo, meshMat));

    const cNx = (-(qz - pz) / segL) * 0.12;
    const cNz = ((qx - px) / segL) * 0.12;
    registerCollisionPoly(collisionPolys, 'SOUTH-MESH-FENCE', {
      exterior: [
        [px + cNx, pz + cNz],
        [qx + cNx, qz + cNz],
        [qx - cNx, qz - cNz],
        [px - cNx, pz - cNz],
      ],
      holes: [],
    }, { jumpable: true });
  }
}

/**
 * Adds a classic black cast-iron village lamppost with tapered hexagonal glass lantern
 * and a compact lush dark-green ivy mound draped around its base (image_3.png / image_4.png).
 */
function addClassicStreetlamp(group, x, z, getElevation) {
  const gy = getElevation(x, z);
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1d2022, roughness: 0.48, metalness: 0.65 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xf4f0e4,
    emissive: 0xffe2a8,
    emissiveIntensity: 0.25,
    roughness: 0.25,
  });
  const lg = new THREE.Group();
  lg.position.set(x, gy, z);
  const basePed = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.14, 0.95, 8), ironMat);
  basePed.position.y = 0.475;
  basePed.castShadow = true;
  lg.add(basePed);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.072, 2.65, 8), ironMat);
  shaft.position.y = 2.25;
  shaft.castShadow = true;
  lg.add(shaft);
  const globe = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.12, 0.36, 6), glassMat);
  globe.position.y = 3.72;
  lg.add(globe);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 6), ironMat);
  cap.position.y = 3.98;
  lg.add(cap);
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), ironMat);
  finial.position.y = 4.09;
  lg.add(finial);

  // Draped multi-tone dark-green ivy/shrub mound around lamppost base & right stone wall
  const ivyMats = [
    new THREE.MeshStandardMaterial({ color: 0x26481f, roughness: 0.94 }),
    new THREE.MeshStandardMaterial({ color: 0x315927, roughness: 0.92 }),
    new THREE.MeshStandardMaterial({ color: 0x3f692e, roughness: 0.90 }),
  ];
  const ivySpecs = [
    [-0.14, 0.34, 0.28, 0.36, 0],
    [0.12, 0.38, -0.05, 0.38, 1],
    [-0.08, 0.62, 0.14, 0.32, 2],
    [0.22, 0.56, -0.34, 0.40, 0],
    [0.05, 0.78, -0.45, 0.36, 1],
    [0.26, 0.42, -0.68, 0.42, 0],
    [0.18, 0.88, -0.78, 0.40, 2],
    [0.02, 0.62, -0.96, 0.38, 1],
    [0.34, 0.72, -1.06, 0.36, 0],
    [-0.06, 0.42, -0.48, 0.32, 2],
    [0.16, 1.04, -0.58, 0.29, 1],
    [0.20, 0.30, 0.22, 0.30, 0],
    [-0.10, 0.84, -0.18, 0.24, 2],
    [0.26, 0.94, -0.92, 0.32, 0],
  ];
  const ivyGeo = new THREE.IcosahedronGeometry(1, 1);
  for (const [ix, iy, iz, r, mIdx] of ivySpecs) {
    const mound = new THREE.Mesh(ivyGeo, ivyMats[mIdx]);
    mound.position.set(ix, iy, iz);
    mound.scale.set(r * 1.08, r * 0.84, r * 1.16);
    mound.castShadow = true;
    mound.receiveShadow = true;
    lg.add(mound);
  }
  group.add(lg);
}

/**
 * Adds a double-leaf dark forest-green painted metal parcel gate framed by flanking
 * stone piers ('flat', 'finial', or 'ashlar' block) matching Ligüerre's northern lane.
 * Piers register jumpable collision polygons; gate leaves stay non-blocking so the
 * player can walk freely into the parcel.
 */
function addNorthParcelMetalGate(group, pA, pB, getElevation, materials, collisionPolys, options = {}) {
  const {
    pierAStyle = 'flat',
    pierBStyle = 'flat',
    pierAHeight = null,
    idPrefix = 'NORTH-GATE',
    gateColor = 0x1b3d27,
    leafH = 1.28,
  } = options;

  const dx = pB[0] - pA[0];
  const dz = pB[1] - pA[1];
  const span = Math.hypot(dx, dz);
  if (span < 1.2) return;
  const ux = dx / span;
  const uz = dz / span;
  const nx = -uz;
  const nz = ux;
  const yaw = Math.atan2(-dz, dx);

  const rusticPierMat = new THREE.MeshStandardMaterial({
    color: 0xc2bcb0,
    map: materials.c26WallStone.map,
    bumpMap: materials.c26WallStone.bumpMap,
    bumpScale: 0.16,
    roughness: 0.95,
    metalness: 0.01,
  });
  const copingMat = new THREE.MeshStandardMaterial({
    color: 0xb0aba0,
    map: materials.c26WallCoping.map,
    bumpMap: materials.c26WallCoping.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.01,
  });
  const ashlarPierMat = materials.c12DoorStone;
  const seamMat = new THREE.MeshStandardMaterial({
    color: 0x6f6c64,
    roughness: 0.95,
    metalness: 0.0,
  });
  const gateMat = new THREE.MeshStandardMaterial({
    color: gateColor,
    roughness: 0.46,
    metalness: 0.52,
  });
  const hardwareMat = materials.iron;

  const buildPier = (pt, style, suffix, customH = null) => {
    const gy = getElevation(pt[0], pt[1]);
    const pw = style === 'ashlar' ? 0.54 : 0.50;
    const ph = customH != null ? customH : (style === 'ashlar' ? 1.52 : style === 'finial' ? 1.48 : 1.42);
    const bury = 1.8;
    const shaftH = ph + bury;
    const pierMat = style === 'ashlar' ? ashlarPierMat : rusticPierMat;

    const pGroup = new THREE.Group();
    pGroup.position.set(pt[0], gy, pt[1]);
    pGroup.rotation.y = yaw;

    const shaft = new THREE.Mesh(new THREE.BoxGeometry(pw, shaftH, pw), pierMat);
    shaft.position.y = (ph - bury) * 0.5;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    pGroup.add(shaft);

    if (style === 'ashlar') {
      // Subtle recessed mortar seams mimicking stacked cut-stone/block courses (image_3.png)
      for (const sy of [0.30, 0.60, 0.90, 1.20]) {
        const seam = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.012, 0.018, pw + 0.012), seamMat);
        seam.position.y = sy;
        pGroup.add(seam);
      }
      const cap = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.06, 0.14, pw + 0.06), copingMat);
      cap.position.y = ph + 0.07;
      cap.castShadow = true;
      cap.receiveShadow = true;
      pGroup.add(cap);
      const crown = new THREE.Mesh(
        new THREE.CylinderGeometry((pw + 0.04) * 0.5, (pw + 0.04) * 0.5, pw + 0.04, 12, 1, false, 0, Math.PI),
        copingMat
      );
      crown.rotation.z = Math.PI / 2;
      crown.rotation.y = Math.PI / 2;
      crown.scale.set(1, 0.42, 1);
      crown.position.y = ph + 0.14;
      crown.castShadow = true;
      pGroup.add(crown);
    } else if (style === 'finial') {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.08, 0.08, pw + 0.08), copingMat);
      cap.position.y = ph + 0.04;
      cap.castShadow = true;
      cap.receiveShadow = true;
      pGroup.add(cap);
      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 6), copingMat);
      finial.position.y = ph + 0.20;
      finial.castShadow = true;
      pGroup.add(finial);
    } else {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.08, 0.08, pw + 0.08), copingMat);
      cap.position.y = ph + 0.04;
      cap.castShadow = true;
      cap.receiveShadow = true;
      pGroup.add(cap);
    }

    group.add(pGroup);

    const hw = pw * 0.5 + 0.05;
    registerCollisionPoly(
      collisionPolys,
      `${idPrefix}-${suffix}`,
      {
        exterior: [
          [pt[0] - ux * hw + nx * hw, pt[1] - uz * hw + nz * hw],
          [pt[0] + ux * hw + nx * hw, pt[1] + uz * hw + nz * hw],
          [pt[0] + ux * hw - nx * hw, pt[1] + uz * hw - nz * hw],
          [pt[0] - ux * hw - nx * hw, pt[1] - uz * hw - nz * hw],
        ],
        holes: [],
      },
      { jumpable: true }
    );
  };

  buildPier(pA, pierAStyle, 'PIER-A', pierAHeight);
  buildPier(pB, pierBStyle, 'PIER-B');

  // Gate clear opening between pier inner faces
  const qA = [pA[0] + ux * 0.27, pA[1] + uz * 0.27];
  const qB = [pB[0] - ux * 0.27, pB[1] - uz * 0.27];
  const clearSpan = Math.hypot(qB[0] - qA[0], qB[1] - qA[1]);
  if (clearSpan < 0.6) return;

  const gQA = getElevation(qA[0], qA[1]);
  const gQB = getElevation(qB[0], qB[1]);
  const dy = gQB - gQA;
  const slopeAng = Math.atan2(dy, clearSpan);
  const slopeLen = Math.hypot(clearSpan, dy);
  const ptAt = (t) => [qA[0] + (qB[0] - qA[0]) * t, gQA + dy * t, qA[1] + (qB[1] - qA[1]) * t];

  // Thin coping threshold cap atop a deep coursed-stone masonry foundation between the piers
  const curbMid = ptAt(0.5);
  const curbTopY = curbMid[1] + 0.045;
  const capH = 0.09;
  const curbCap = new THREE.Mesh(new THREE.BoxGeometry(clearSpan + 0.08, capH, 0.28), copingMat);
  curbCap.position.set(curbMid[0], curbTopY - capH * 0.5, curbMid[2]);
  curbCap.rotation.order = 'YXZ';
  curbCap.rotation.y = yaw;
  curbCap.rotation.z = slopeAng;
  curbCap.receiveShadow = true;
  group.add(curbCap);

  const curbBaseH = 1.50;
  const curbBaseGeo = new THREE.BoxGeometry(clearSpan + 0.08, curbBaseH, 0.24);
  const cbUv = curbBaseGeo.attributes.uv;
  const tileU = (clearSpan + 0.08) / 2.2;
  const tileV = curbBaseH / 2.2;
  for (let i = 0; i < cbUv.count; i++) {
    cbUv.setXY(i, cbUv.getX(i) * tileU, cbUv.getY(i) * tileV);
  }
  const curbBase = new THREE.Mesh(curbBaseGeo, rusticPierMat);
  curbBase.position.set(curbMid[0], curbTopY - capH - curbBaseH * 0.5, curbMid[2]);
  curbBase.rotation.order = 'YXZ';
  curbBase.rotation.y = yaw;
  curbBase.rotation.z = slopeAng;
  curbBase.receiveShadow = true;
  group.add(curbBase);

  // Two dark forest-green wrought-iron leaves split at t = 0.50 (non-blocking)
  const railBotH = 0.14;
  const railTopH = Math.min(leafH + 0.02, 1.30);
  const railMidH = (railBotH + railTopH) * 0.5;
  const picketH = railTopH - railBotH;
  const stileH = picketH + 0.06;
  const leaves = [
    [0.01, 0.492],
    [0.508, 0.99],
  ];

  for (const [t0, t1] of leaves) {
    const leafSpanSlope = slopeLen * (t1 - t0);
    const midPt = ptAt((t0 + t1) * 0.5);

    // Three sloped horizontal rails
    for (const rH of [railBotH, railMidH, railTopH]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(leafSpanSlope + 0.02, 0.040, 0.044), gateMat);
      rail.position.set(midPt[0], midPt[1] + rH, midPt[2]);
      rail.rotation.order = 'YXZ';
      rail.rotation.y = yaw;
      rail.rotation.z = slopeAng;
      rail.castShadow = true;
      rail.receiveShadow = true;
      group.add(rail);
    }

    // Plumb outer hinge stile & central meeting stile
    for (const st of [t0, t1]) {
      const sp = ptAt(st);
      const stile = new THREE.Mesh(new THREE.BoxGeometry(0.046, stileH, 0.046), gateMat);
      stile.position.set(sp[0], sp[1] + railMidH, sp[2]);
      stile.rotation.y = yaw;
      stile.castShadow = true;
      stile.receiveShadow = true;
      group.add(stile);
    }

    // Plumb slender vertical iron pickets spaced ~0.14 m
    const leafHoriz = clearSpan * (t1 - t0);
    const picketCount = Math.max(4, Math.floor(leafHoriz / 0.14));
    for (let k = 1; k < picketCount; k++) {
      const tf = t0 + (t1 - t0) * (k / picketCount);
      const pp = ptAt(tf);
      const picket = new THREE.Mesh(new THREE.BoxGeometry(0.018, picketH, 0.018), gateMat);
      picket.position.set(pp[0], pp[1] + railMidH, pp[2]);
      picket.rotation.y = yaw;
      picket.castShadow = true;
      group.add(picket);
    }
  }

  // Hinge barrels & central lock box + slide latch bar
  for (const [ht, dir] of [[0.004, 1], [0.996, -1]]) {
    const hp = ptAt(ht);
    for (const hh of [railBotH + 0.12, railTopH - 0.12]) {
      const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.09, 6), hardwareMat);
      hinge.position.set(hp[0] + ux * dir * 0.01, hp[1] + hh, hp[2] + uz * dir * 0.01);
      group.add(hinge);
    }
  }
  const centerPt = ptAt(0.5);
  const lockBox = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.065), hardwareMat);
  lockBox.position.set(centerPt[0], centerPt[1] + railMidH + 0.02, centerPt[2]);
  lockBox.rotation.y = yaw;
  group.add(lockBox);

  const latchBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.082), hardwareMat);
  latchBar.position.set(centerPt[0], centerPt[1] + railMidH + 0.04, centerPt[2]);
  latchBar.rotation.y = yaw;
  group.add(latchBar);
}

/**
 * Builds the fenced short-grass entrance meadow (finca de la entrada) and the
 * village-wide Pyrenean limestone flagstone streets (with central cobble rigola) and plazas.
 */
export function buildVillageStreetsAndEntrancePlot(
  scene,
  getElevation,
  materials,
  collisionPolys,
  clickableMeshes = null
) {
  const group = new THREE.Group();
  const interactiveGates = [];
  group.name = 'village_streets_and_entrance';
  scene.add(group);

  // =========================================================================
  // 1. ENTRANCE SHORT-GRASS MEADOW PLOT, WROUGHT-IRON FENCE & WEST DRY-STONE WALL
  // =========================================================================
  const fenceBorder = [
    [-53.2, 12.6],
    [-45.0, 13.4],
    [-36.5, 14.0],
    [-29.0, 14.2],
    [-23.5, 13.1],
    [-18.5, 10.5],
    [-13.5, 7.0],
    [-8.1, 3.55],
    [-4.30, 1.19],
  ];
  const westWallBorder = [
    [-53.2, 12.6],
    [-51.8, 7.2],
    [-49.8, 0.5],
    [-47.8, -6.2],
    [-45.8, -13.0],
  ];
  const northBarnBorder = [
    [-45.8, -13.0],
    [-36.0, -14.5],
    [-26.5, -15.2],
    [-21.2, -7.6],
    [-12.20, -3.47],
    [-3.66, -1.13],
  ];
  const eastCornerBorder = [
    [-3.66, -1.13],
    [-4.30, 1.19],
  ];

  // Short-grass mowed meadow Coons patch (40 x 28, no tall grass tufts!)
  const meadowMesh = buildCoonsTerrainSheet(
    northBarnBorder,
    fenceBorder,
    westWallBorder.slice().reverse(),
    eastCornerBorder,
    40,
    28,
    (u, v) => {
      const wFade = Math.min(1, u * 5.0);
      const nFade = Math.min(1, v * 5.0);
      const sFade = 1 - Math.max(0, (v - 0.86) / 0.14) * 0.42;
      return (0.026 + 0.032 * Math.min(wFade, nFade)) * sFade;
    },
    getElevation,
    materials.entranceShortGrass,
    4.5
  );
  meadowMesh.name = 'entrance_short_grass';
  group.add(meadowMesh);

  // Low rustic mossy dry-stone wall along West border (foreground-left of image_3.png)
  const dryStoneMat = new THREE.MeshStandardMaterial({
    map: materials.entranceDryStone.map,
    bumpMap: materials.entranceDryStone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.94,
    metalness: 0.02,
  });
  const footingMat = new THREE.MeshStandardMaterial({
    color: 0x9b9588,
    roughness: 0.95,
    metalness: 0.01,
  });
  addDryStoneWall(
    group,
    westWallBorder,
    0.78,
    0.68,
    0.5,
    1.8,
    dryStoneMat,
    dryStoneMat,
    getElevation,
    collisionPolys,
    'ENT-WALL'
  );

  // Wrought-iron vertical-bar fence with bay scroll ornaments along South/East road border
  addWroughtIronFence(group, fenceBorder, getElevation, materials.fenceIronMat, footingMat, collisionPolys);

  // Openable metal field gate closing the East mouth between enlarged meadow corner and C-02 ramp outer corner
  interactiveGates.push(
    addOpenableMetalFieldGate(
      group,
      [-4.30, 1.19],
      [-3.66, -1.13],
      getElevation,
      materials.fenceIronMat,
      collisionPolys,
      clickableMeshes,
      { id: 'ENTRANCE-FIELD-GATE', label: 'Puerta metálica de la finca' }
    )
  );

  // =========================================================================
  // 2. STONE PLAZAS (borderless pale limestone flagstones, yOffset = +0.054)
  // =========================================================================
  const plazaMat = materials.villageStonePlaza;

  // Plaza Central (wall-to-wall: C-02 SE, C-01 North, C-07 NW, C-04 West & C-08 West)
  group.add(
    buildCoonsTerrainSheet(
      [[-3.66, -1.13], [19.8, -3.6]],
      [[-3.2, 9.6], [13.2, 13.1], [15.6, 13.4]],
      [[-3.66, -1.13], [-4.30, 1.19], [-4.0, 4.5], [-3.2, 9.6]],
      [[19.8, -3.6], [19.0, 10.6], [15.6, 13.4]],
      18,
      14,
      0.054,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Callejón Este junto a C-07 — tramo Norte (pared con pared entre C-04/C-09 Sur y fachada Norte de C-07)
  group.add(
    buildCoonsTerrainSheet(
      [[17.40, 10.10], [24.30, 12.20], [34.35, 15.80]],
      [[14.95, 13.20], [22.49, 16.68], [29.65, 20.38]],
      [[17.40, 10.10], [14.95, 13.20]],
      [[34.35, 15.80], [29.65, 20.38]],
      20,
      10,
      0.051,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Callejón Este junto a C-07 — tramo Sur (pared con pared entre fachada Este de C-07 y fachada Oeste de C-11)
  group.add(
    buildCoonsTerrainSheet(
      [[29.35, 20.15], [34.35, 15.80]],
      [[26.75, 31.05], [30.95, 29.80]],
      [[29.35, 20.15], [27.24, 29.11], [26.75, 31.05]],
      [[34.35, 15.80], [30.95, 29.80]],
      10,
      18,
      (_u, v) => (v > 0.90 ? 0.049 * ((1 - v) / 0.10) : 0.049),
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Plaza Central NW (courtyard in front of C-02's double-arch gallery, covering vacated old platform footprint)
  group.add(
    buildCoonsTerrainSheet(
      [[-1.35, -10.6], [14.2, -10.5]],
      [[-3.85, -1.8], [15.0, -2.8]],
      [[-1.35, -10.6], [-3.85, -1.8]],
      [[14.2, -10.5], [15.0, -2.8]],
      14,
      10,
      0.052,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Entorno de C-03, fachada Oeste de C-01 y fachada Norte de C-10 (yOffset = 0.052)
  group.add(
    buildCoonsTerrainSheet(
      [[-38.5, 17.2], [-29.0, 17.2], [-23.5, 16.5], [-18.5, 14.2], [-14.5, 10.6], [-9.0, 7.1], [-3.7, 4.5]],
      [[-38.5, 20.1], [-29.3, 20.2], [-21.2, 20.9], [-17.4, 21.3], [-14.8, 22.2], [-10.0, 20.0], [-5.5, 16.0]],
      [[-38.5, 17.2], [-38.5, 20.1]],
      [[-3.7, 4.5], [-2.9, 9.6], [-4.0, 11.9], [-5.5, 16.0]],
      28,
      12,
      0.052,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Calle de San Ramón (entre C-10 Este y C-05 Oeste / murete de jardín hasta Placeta C-13)
  group.add(
    buildCoonsTerrainSheet(
      [[-14.8, 21.95], [-10.0, 19.75], [-5.5, 15.75]],
      [[-14.4, 28.75], [-7.42, 28.75]],
      [[-14.8, 21.95], [-13.0, 23.0], [-14.4, 28.75]],
      [[-5.5, 15.75], [-7.86, 22.97], [-8.50, 25.46], [-7.42, 28.75]],
      10,
      14,
      0.050,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Plaza Central NE Corner (fills stone paving right up to C-08 stairs, stone lateral, barn door & C-06 South)
  group.add(
    buildCoonsTerrainSheet(
      [[14.6, -11.8], [22.6, -9.7], [25.6, -7.8]],
      [[14.2, -2.4], [24.6, -2.2]],
      [[14.6, -11.8], [14.2, -2.4]],
      [[25.6, -7.8], [24.6, -2.2]],
      12,
      10,
      0.048,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Corredor C-06 / C-08 / C-14 (piedra pared con pared bajo 1B hasta fachada Oeste de C-14 y C-08/C-06)
  group.add(
    buildCoonsTerrainSheet(
      [[29.0, -27.2], [36.8, -27.3]],
      [[21.8, -9.8], [27.5, -7.2]],
      [[29.0, -27.2], [25.6, -21.2], [24.8, -20.6], [23.0, -13.9], [21.8, -9.8]],
      [[36.8, -27.3], [33.5, -13.8], [30.3, -14.8], [27.5, -7.2]],
      14,
      22,
      0.050,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Placeta de C-12 (paves C-12 South doorway 11A & reaches C-06 North wall)
  group.add(
    buildCoonsTerrainSheet(
      [[15.4, -31.8], [32.2, -27.4]],
      [[16.8, -22.3], [25.5, -20.3], [31.5, -22.8]],
      [[15.4, -31.8], [16.8, -22.3]],
      [[32.2, -27.4], [31.5, -22.8]],
      12,
      8,
      0.054,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Placeta de C-13 (trimmed strictly West of C-05 straight stone wall & wire-mesh fence)
  group.add(
    buildCoonsTerrainSheet(
      [[-18.5, 28.5], [-7.50, 28.5]],
      [[-18.0, 41.2], [-3.2, 41.2]],
      [[-18.5, 28.5], [-18.0, 41.2]],
      [[-7.50, 28.5], [-6.68, 30.85], [-4.86, 36.24], [-3.2, 41.2]],
      12,
      8,
      0.054,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Prado / jardín verde detrás del muro y vallado de C-05 hasta C-01, C-07 y C-13
  // Pocket 0: North courtyard recess between C-05 East, C-01 South, C-07 NW
  group.add(
    buildCoonsTerrainSheet(
      [[-0.42, 24.33], [1.79, 18.34], [10.78, 20.33]],
      [[-1.33, 27.46], [5.58, 27.75]],
      [[-0.42, 24.33], [-1.33, 27.46]],
      [[10.78, 20.33], [5.58, 27.75]],
      8,
      8,
      0.050,
      getElevation,
      materials.c14GardenGrass,
      5.5
    )
  );
  // Sheet 1: Main fenced garden immediately behind stone wall & mesh fence
  group.add(
    buildCoonsTerrainSheet(
      [[-8.45, 25.46], [-1.33, 27.46], [5.58, 27.75], [9.31, 31.51]],
      [[-4.80, 36.24], [0.10, 38.71], [11.15, 44.04]],
      [[-8.45, 25.46], [-6.65, 30.85], [-4.80, 36.24]],
      [[9.31, 31.51], [11.15, 44.04]],
      18,
      16,
      0.052,
      getElevation,
      materials.c14GardenGrass,
      5.5
    )
  );
  // Sheet 2: Eastern meadow continuation South of C-07
  group.add(
    buildCoonsTerrainSheet(
      [[9.31, 31.51], [13.87, 25.09], [19.38, 26.92], [21.91, 31.32], [25.8, 32.0]],
      [[11.15, 44.04], [25.0, 43.5]],
      [[9.31, 31.51], [11.15, 44.04]],
      [[25.8, 32.0], [25.0, 43.5]],
      14,
      12,
      0.050,
      getElevation,
      materials.c14GardenGrass,
      5.5
    )
  );

  // Sunlit wild-grass tufts across the fenced meadow behind C-05 wall & fence (crossed-plane InstancedMesh)
  {
    let seed = 50513 >>> 0;
    const gRng = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const p1 = new THREE.PlaneGeometry(1, 1);
    const p2 = new THREE.PlaneGeometry(1, 1);
    p2.rotateY(Math.PI * 0.45);
    const n1 = p1.toNonIndexed();
    const n2 = p2.toNonIndexed();
    const vCount = n1.attributes.position.count + n2.attributes.position.count;
    const posArr = new Float32Array(vCount * 3);
    const normArr = new Float32Array(vCount * 3);
    const uvArr = new Float32Array(vCount * 2);
    posArr.set(n1.attributes.position.array, 0);
    posArr.set(n2.attributes.position.array, n1.attributes.position.array.length);
    normArr.set(n1.attributes.normal.array, 0);
    normArr.set(n2.attributes.normal.array, n1.attributes.normal.array.length);
    uvArr.set(n1.attributes.uv.array, 0);
    uvArr.set(n2.attributes.uv.array, n1.attributes.uv.array.length);
    const tuftGeo = new THREE.BufferGeometry();
    tuftGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    tuftGeo.setAttribute('normal', new THREE.BufferAttribute(normArr, 3));
    tuftGeo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));

    const tufts = [];
    let guard = 0;
    while (tufts.length < 110 && guard < 1800) {
      guard++;
      const tx = -6.8 + gRng() * 29.0;
      const tz = 26.8 + gRng() * 16.0;
      // Keep strictly East of C-05 wall/fence line P0(-8.50,25.46)->P2(-4.86,36.24)
      const fenceX = -8.50 + ((tz - 25.46) / (36.24 - 25.46)) * (-4.86 - -8.50);
      if (tx < fenceX + 0.72) continue;
      // Keep strictly North of C-13 barn edge (-4.80,36.24)->(11.15,44.04) and East extension
      const southLim = tx <= 11.15 ? 36.24 + ((tx + 4.80) / (11.15 + 4.80)) * (44.04 - 36.24) : 43.3;
      if (tz > southLim - 0.65) continue;
      // Keep strictly South of C-05 (-8.45,25.46)->(-1.33,27.46)->(5.58,27.75)->(9.31,31.51)->(21.91,31.32)
      let northLim = 28.0;
      if (tx < -1.33) northLim = 25.46 + ((tx + 8.45) / (-1.33 + 8.45)) * (27.46 - 25.46);
      else if (tx < 5.58) northLim = 27.46 + ((tx + 1.33) / (5.58 + 1.33)) * (27.75 - 27.46);
      else if (tx < 9.31) northLim = 27.75 + ((tx - 5.58) / (9.31 - 5.58)) * (31.51 - 27.75);
      else northLim = 31.8;
      if (tz < northLim + 0.60) continue;
      // Keep a slightly sparser patch right behind the mesh fence gate, matching image.png
      const nearGate = tx < fenceX + 2.8 && tz > 30.8 && tz < 35.8;
      if (nearGate && gRng() < 0.7) continue;

      const h = (nearGate ? 0.28 : 0.36) + gRng() * 0.36;
      const w = 0.62 + gRng() * 0.62;
      tufts.push({
        x: tx,
        y: getElevation(tx, tz) + h * 0.38,
        z: tz,
        sx: w,
        sy: h,
        ry: gRng() * Math.PI * 2,
        r: 0.95 + gRng() * 0.23,
        g: 1.12 + gRng() * 0.22,
        b: 0.68 + gRng() * 0.17,
      });
    }
    const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.c14GardenIvyCard, tufts.length);
    tuftInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    tufts.forEach((p, idx) => {
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(0, p.ry, 0);
      dummy.scale.set(p.sx, p.sy, p.sx);
      dummy.updateMatrix();
      tuftInst.setMatrixAt(idx, dummy.matrix);
      color.setRGB(p.r, p.g, p.b);
      tuftInst.setColorAt(idx, color);
    });
    tuftInst.instanceMatrix.needsUpdate = true;
    if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
    group.add(tuftInst);
  }

  // Plaza Norte West connector (joins Segment 1B into C-20's North Plaza sheets, trimmed clear of field)
  group.add(
    buildCoonsTerrainSheet(
      [[40.2, -51.6], [47.2, -57.6]],
      [[38.5, -43.8], [45.0, -45.2]],
      [[40.2, -51.6], [38.5, -43.8]],
      [[47.2, -57.6], [45.0, -45.2]],
      10,
      8,
      0.054,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Plaza Norte -> C-24/C-26 forecourt
  group.add(
    buildCoonsTerrainSheet(
      [[50.2, -64.5], [59.5, -68.2]],
      [[47.2, -57.6], [60.8, -60.5]],
      [[50.2, -64.5], [47.2, -57.6]],
      [[59.5, -68.2], [60.8, -60.5]],
      10,
      8,
      0.052,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // C-24 West wall-to-wall forecourt (fills bare blue shadow wedge up to C-24 stone wall & staircase)
  group.add(
    buildCoonsTerrainSheet(
      [[59.0, -64.8], [65.12, -64.12]],
      [[58.5, -52.6], [61.26, -52.72]],
      [[59.0, -64.8], [58.5, -52.6]],
      [[65.12, -64.12], [61.26, -52.72]],
      10,
      14,
      0.050,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Churchyard SE/East approach forecourt (trimmed cleanly along West cemetery wall & North gate)
  group.add(
    buildCoonsTerrainSheet(
      [[13.2, -101.8], [21.2, -104.8]],
      [[13.5, -94.0], [17.55, -93.05]],
      [[13.2, -101.8], [13.5, -94.0]],
      [[21.2, -104.8], [21.05, -101.00], [20.15, -100.25], [19.05, -97.15], [17.55, -93.05]],
      10,
      10,
      0.054,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Northern car ramp wall-to-wall stone fill A: bend + alley between C-44 South wall and northEastWall2 / C-45 North wall
  group.add(
    buildCoonsTerrainSheet(
      [[20.0, -148.5], [20.2, -152.6], [21.8, -155.3], [24.07, -155.75], [35.80, -156.05]],
      [[24.55, -148.0], [25.4, -151.3], [28.4, -152.0], [31.84, -152.10], [36.25, -149.65]],
      [[20.0, -148.5], [24.55, -148.0]],
      [[35.80, -156.05], [36.25, -149.65]],
      24,
      10,
      0.056,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // Northern car ramp wall-to-wall stone fill B: flat bottom turning forecourt connecting foot of ramp,
  // C-44 East wall, C-45 North concrete driveway apron, and northern track (eliminates all foreground blue shadow terrain)
  group.add(
    buildCoonsTerrainSheet(
      [[35.58, -160.5], [43.2, -160.5]],
      [[36.15, -149.55], [37.35, -148.88], [40.22, -153.25], [43.25, -151.30]],
      [[35.58, -160.5], [35.62, -155.95], [36.15, -149.55]],
      [[43.2, -160.5], [43.25, -151.30]],
      16,
      18,
      (_u, v) => (v < 0.14 ? 0.052 * (v / 0.14) : 0.052),
      getElevation,
      plazaMat,
      3.8
    )
  );

  // =========================================================================
  // 3. VILLAGE-WIDE STONE STREETS WITH CENTRAL COBBLE RIGOLA (yOffset = +0.068)
  // =========================================================================
  const streetMat = materials.villageStoneStreet;

  // 1A: Village Entrance (C-15 / ENT-WALL threshold) -> Plaza Central (exact hwL to fence footing)
  group.add(
    buildStoneStreetRibbon(
      [
        [-53.8, 15.1, 2.7, 3.0],
        [-45.0, 15.8, 2.55, 3.1],
        [-36.5, 16.5, 2.65, 3.0],
        [-29.0, 16.9, 2.85, 3.0],
        [-23.5, 16.3, 3.25, 3.1],
        [-18.5, 14.0, 3.22, 3.2],
        [-14.5, 10.6, 2.52, 2.9],
        [-9.0, 7.1, 2.88, 3.2],
        [-2.5, 3.5, 2.85, 3.8],
        [5.5, 2.0, 4.2, 4.2],
        [12.0, 1.5, 4.2, 4.2],
      ],
      getElevation,
      streetMat
    )
  );

  // 1A-Asphalt: Western rural asphalt access road (village entrance -> C-36 farms -> NW valley)
  group.add(
    buildStoneStreetRibbon(
      [
        [-52.6,   15.20, 2.35, 2.45],
        [-54.8,   15.02, 2.55, 2.60],
        [-61.5,   13.6, 2.60, 2.60],
        [-69.5,    9.5, 2.60, 2.60],
        [-78.5,    3.2, 2.60, 2.60],
        [-89.5,   -4.0, 2.60, 2.60],
        [-103.0, -12.4, 2.60, 2.60],
        [-118.5, -21.8, 2.60, 2.60],
        [-134.5, -31.5, 2.60, 2.60],
        [-150.5, -41.5, 2.60, 2.60],
        [-167.5, -52.8, 2.60, 2.60],
        [-182.5, -65.2, 2.60, 2.60],
        [-195.5, -81.5, 2.60, 2.60],
        [-207.0,-100.5, 2.60, 2.60],
        [-218.5,-119.0, 2.60, 2.60],
        [-230.0,-134.5, 2.65, 2.65],
        [-243.0,-151.5, 2.60, 2.60],
        [-257.0,-170.5, 2.60, 2.60],
        [-271.5,-189.5, 2.60, 2.60],
        [-287.5,-211.0, 2.60, 2.60],
        [-302.5,-234.0, 2.60, 2.60],
        [-312.5,-250.0, 2.60, 2.60],
        [-311.5,-260.0, 2.60, 2.60],
        [-305.7,-270.0, 2.55, 2.55],
        [-301.3,-280.0, 2.55, 2.55],
        [-296.4,-290.0, 2.55, 2.55],
        [-291.5,-300.0, 2.55, 2.55],
        [-286.6,-310.0, 2.55, 2.55],
        [-281.7,-320.0, 2.55, 2.55],
        [-277.3,-330.0, 2.55, 2.55],
        [-272.5,-340.0, 2.55, 2.55],
        [-267.6,-350.0, 2.55, 2.55],
        [-263.2,-360.0, 2.55, 2.55],
        [-258.8,-370.0, 2.55, 2.55],
        [-253.9,-380.0, 2.55, 2.55],
        [-248.5,-390.0, 2.55, 2.55],
        [-242.7,-400.0, 2.55, 2.55],
        [-235.4,-410.0, 2.55, 2.55],
        [-229.5,-420.0, 2.55, 2.55],
        [-223.1,-430.0, 2.65, 2.85],
        [-216.2,-440.5, 3.00, 4.20],
      ],
      getElevation,
      materials.villageAsphaltRoad,
      {
        spacing: 1.0,
        crossSegs: 10,
        yOffset: 0.155,
        edgeDrop: 0.018,
        vTile: 6.0,
        yOffsetFn: (arcLen) => {
          if (arcLen <= 2.2) return 0.048;
          if (arcLen >= 11.0) return 0.155;
          const t = (arcLen - 2.2) / 8.8;
          return 0.048 + (0.155 - 0.048) * (t * t * (3 - 2 * t));
        },
      }
    )
  );

  // 1A-Asphalt-Spur: Short West farm branch at C-36 crossroads
  group.add(
    buildStoneStreetRibbon(
      [
        [-226.5, -128.5, 2.4, 2.4],
        [-240.0, -118.0, 2.2, 2.2],
        [-258.0, -108.5, 2.2, 2.2],
        [-282.0, -108.5, 2.2, 2.2],
        [-308.0, -113.5, 2.2, 2.2],
        [-335.0, -131.0, 2.2, 2.2],
        [-362.0, -155.0, 2.2, 2.2],
      ],
      getElevation,
      materials.villageAsphaltRoad,
      { spacing: 1.0, crossSegs: 8, yOffset: 0.140, edgeDrop: 0.020, vTile: 6.0 }
    )
  );

  // 1A-NW-DirtTrack: Light compacted gravel & dirt farm track branching NW off 1A-Asphalt bend (matches user blue trace & Photo 2)
  group.add(
    buildStoneStreetRibbon(
      [
        [-312.5, -250.0, 3.8, 3.8],
        [-318.0, -258.0, 2.7, 2.7],
        [-326.5, -267.5, 2.2, 2.2],
        [-335.5, -276.5, 2.1, 2.1],
        [-343.5, -287.0, 2.1, 2.1],
        [-353.0, -304.0, 2.1, 2.1],
        [-363.0, -320.0, 2.1, 2.1],
        [-373.0, -332.0, 2.1, 2.1],
        [-385.5, -342.5, 2.1, 2.1],
        [-398.5, -354.5, 2.1, 2.1],
        [-409.5, -368.0, 2.1, 2.1],
        [-421.0, -384.0, 2.1, 2.1],
        [-434.0, -398.0, 2.1, 2.1],
        [-450.0, -412.0, 2.0, 2.0],
      ],
      getElevation,
      materials.nwDirtTrack,
      {
        spacing: 1.0,
        crossSegs: 8,
        yOffset: 0.138,
        edgeDrop: 0.022,
        vTile: 6.5,
        yOffsetFn: (arcLen) => {
          if (arcLen <= 2.5) return 0.148;
          if (arcLen >= 10.0) return 0.138;
          const t = (arcLen - 2.5) / 7.5;
          return 0.148 + (0.138 - 0.148) * (t * t * (3 - 2 * t));
        },
      }
    )
  );

  // Small weathered wooden directional signpost on the left corner of the dirt track fork (real Photo 2)
  {
    const sx = -321.5;
    const sz = -256.8;
    const sy = getElevation(sx, sz);
    const signGrp = new THREE.Group();
    signGrp.name = 'nw_dirt_track_signpost';
    signGrp.position.set(sx, sy, sz);
    signGrp.rotation.y = -0.35;

    const postMat = new THREE.MeshStandardMaterial({ color: 0x6f5944, roughness: 0.94, metalness: 0.02 });
    const boardMat = new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.86, metalness: 0.02 });

    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.058, 2.15, 7), postMat);
    post.position.y = 0.88;
    post.castShadow = true;
    signGrp.add(post);

    const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.03), boardMat);
    b1.position.set(-0.26, 1.72, 0.04);
    b1.castShadow = true;
    signGrp.add(b1);

    const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.03), boardMat);
    b2.position.set(0.24, 1.56, 0.04);
    b2.castShadow = true;
    signGrp.add(b2);

    group.add(signGrp);
  }

  // 1A-Riverbank-East: Full Eastern riverbank & hillside asphalt road along Río Ara -> East border x = 500
  group.add(
    buildStoneStreetRibbon(
      EAST_ROAD_WAYPOINTS,
      getElevation,
      materials.villageAsphaltRoad,
      {
        spacing: 1.5,
        crossSegs: 8,
        yOffset: 0.150,
        edgeDrop: 0.018,
        vTile: 6.0,
        yOffsetFn: (arcLen) => {
          if (arcLen <= 3.5) return 0.132;
          if (arcLen >= 9.0) return 0.150;
          const t = (arcLen - 3.5) / 5.5;
          return 0.132 + (0.150 - 0.132) * (t * t * (3 - 2 * t));
        },
      }
    )
  );

  // 1B: Plaza Central -> C-06 / C-14 / C-12 / C-17 -> Plaza Norte (strictly West of C-17 retaining wall)
  group.add(
    buildStoneStreetRibbon(
      [
        [11.5, 1.5, 3.4, 3.4],
        [14.5, -5.0, 3.2, 3.0],
        [20.0, -7.8, 2.6, 2.6],
        [26.2, -10.2, 2.5, 2.5],
        [29.0, -17.5, 3.1, 3.1],
        [31.2, -23.5, 3.0, 2.9],
        [34.5, -30.5, 3.6, 3.6],
        [37.4, -37.5, 3.8, 3.6],
        [40.0, -44.2, 3.4, 3.4],
        [44.5, -49.5, 3.8, 3.8],
      ],
      getElevation,
      streetMat
    )
  );

  // 1B -> C-17 West corner stone paving fill (closes the gap between 1B East edge, C-17 West wall & low retaining wall)
  group.add(
    buildCoonsTerrainSheet(
      [[41.20, -45.40], [43.75, -45.22]],
      [[41.00, -39.95], [43.12, -39.82]],
      [[41.20, -45.40], [41.00, -39.95]],
      [[43.75, -45.22], [43.18, -40.55], [43.12, -39.82]],
      10,
      10,
      0.056,
      getElevation,
      plazaMat,
      3.8
    )
  );

  // 1B-West Branch: alley between C-02 East & C-06 West up to C-12 South gallery
  group.add(
    buildStoneStreetRibbon(
      [
        [13.0, -8.0, 2.2, 2.2],
        [13.2, -16.0, 2.1, 2.1],
        [14.2, -24.5, 2.4, 2.4],
        [13.0, -29.0, 2.5, 2.5],
      ],
      getElevation,
      streetMat,
      { vTile: 4.2 }
    )
  );

  // 1C: Plaza Norte -> C-24 -> C-26 -> C-31 -> crossroads North of Iglesia -> C-35/C-34 -> downhill right bend to northern track
  group.add(
    buildStoneStreetRibbon(
      [
        [49.5, -54.0, 4.2, 4.2],
        [54.0, -60.5, 4.2, 4.0],
        [54.0, -66.0, 3.8, 3.8],
        [49.0, -71.5, 3.5, 3.5],
        [44.0, -77.0, 3.2, 3.2],
        [38.5, -82.8, 3.1, 3.1],
        [33.5, -88.2, 3.0, 3.0],
        [29.2, -94.5, 2.9, 2.9],
        [25.5, -101.5, 2.9, 2.9],
        [22.5, -108.0, 3.2, 3.2],
        [22.0, -114.5, 2.5, 2.5],
        [22.2, -121.0, 2.2, 2.65],
        [24.4, -128.0, 2.1, 2.50],
        [24.6, -135.0, 2.0, 2.30],
        [23.2, -142.0, 2.0, 2.0],
        [22.2, -148.5, 1.80, 1.80],
        [22.4, -151.2, 1.75, 1.75],
        [23.6, -153.3, 1.75, 1.75],
        [26.2, -153.9, 1.75, 1.65],
        [31.0, -153.9, 1.75, 1.65],
        [36.2, -153.9, 1.75, 1.65],
        [39.2, -154.8, 1.80, 1.50],
        [41.2, -158.0, 1.85, 1.75],
        [42.6, -162.5, 1.85, 1.85],
        [44.4, -167.8, 1.85, 1.85],
      ],
      getElevation,
      streetMat,
      { spacing: 0.7, crossSegs: 10 }
    )
  );

  // 1C-North-Paseo: straight limestone flagstone footpath from C-44/1C north end to the riverbank track & park
  group.add(
    buildStoneStreetRibbon(
      [
        [43.8, -166.5, 1.80, 1.80],
        [45.8, -171.0, 1.75, 1.75],
        [50.2, -178.8, 1.75, 1.75],
        [56.8, -190.0, 1.75, 1.75],
        [64.5, -203.0, 1.75, 1.75],
        [72.2, -216.2, 1.75, 1.75],
        [79.8, -229.2, 1.75, 1.75],
        [87.4, -242.2, 1.75, 1.75],
        [94.8, -254.8, 1.75, 1.75],
        [100.2, -264.2, 1.85, 1.85],
        [103.0, -268.2, 2.30, 2.10],
      ],
      getElevation,
      plazaMat,
      {
        spacing: 1.0,
        crossSegs: 6,
        vTile: 3.6,
        edgeDrop: 0.020,
        yOffsetFn: (arcLen) => {
          if (arcLen <= 2.2) return 0.062;
          if (arcLen >= 5.0) return 0.074;
          const t = (arcLen - 2.2) / 2.8;
          return 0.062 + (0.074 - 0.062) * (t * t * (3 - 2 * t));
        },
      }
    )
  );

  // 1C-Church Branch: crossroads past Iglesia East porch & crucero to cemetery gate & SE murete corner
  group.add(
    buildStoneStreetRibbon(
      [
        [22.5, -106.0, 2.5, 2.8],
        [17.5, -101.0, 2.0, 3.0],
        [15.2, -95.2, 2.0, 2.8],
        [14.6, -91.5, 1.8, 2.2],
      ],
      getElevation,
      streetMat
    )
  );

  // 2A: Pradera de hierba continua entre C-18, C-15 (part4/part5), el murete escalonado
  // Sur de C-10 y el borde Oeste de Calle Única (2D) / Placeta C-13
  group.add(
    buildCoonsTerrainSheet(
      [[-38.15, 37.52], [-31.50, 34.80], [-26.50, 36.50], [-22.30, 37.55], [-18.05, 37.65]],
      [[-41.15, 51.03], [-37.95, 51.15], [-35.45, 51.45], [-29.20, 51.75], [-22.85, 52.10]],
      [[-38.15, 37.52], [-40.30, 47.34], [-41.15, 51.03]],
      [
        [-18.05, 37.65],
        [-18.22, 39.36],
        [-19.15, 40.94],
        [-20.00, 42.62],
        [-20.78, 44.35],
        [-21.46, 46.11],
        [-22.02, 47.90],
        [-22.48, 49.69],
        [-22.85, 52.10],
      ],
      20,
      20,
      0.048,
      getElevation,
      materials.c18GardenLawnMat,
      4.2
    )
  );
  // NW grass pocket between C-15 (part5/part6) East wall and C-10 (part4) West wall
  group.add(
    buildCoonsTerrainSheet(
      [[-37.15, 27.20], [-30.10, 26.45]],
      [[-38.15, 37.52], [-31.50, 34.80]],
      [[-37.15, 27.20], [-37.05, 32.39], [-38.15, 37.52]],
      [[-30.10, 26.45], [-31.50, 34.80]],
      8,
      10,
      0.048,
      getElevation,
      materials.c18GardenLawnMat,
      4.2
    )
  );
  // Subtle non-blocking wild grass tufts hugging C-10 South retaining wall & C-15 part4 foot
  {
    const c15MeadowTufts = [
      [-31.0, 35.15], [-29.0, 35.85], [-26.8, 36.75], [-24.5, 37.35], [-22.2, 37.90], [-19.4, 38.00],
      [-38.1, 39.2], [-38.6, 41.6], [-39.2, 44.2], [-39.8, 46.9], [-40.4, 49.5],
    ];
    for (let i = 0; i < c15MeadowTufts.length; i++) {
      const [tx, tz] = c15MeadowTufts[i];
      const ty = getElevation(tx, tz) + 0.04;
      for (let k = 0; k < 2; k++) {
        const ang = k * (Math.PI * 0.5) + i * 0.7;
        const card = new THREE.Mesh(
          new THREE.PlaneGeometry(0.52 + (i % 3) * 0.08, 0.34 + (i % 2) * 0.08),
          materials.c17GrassTuftCard
        );
        card.position.set(tx, ty + 0.16, tz);
        card.rotation.y = ang;
        card.receiveShadow = true;
        group.add(card);
      }
    }
  }

  // 2A-Stub: short alley between C-15 & C-10 (stops cleanly before C-15 part6 at z=26.9)
  group.add(
    buildStoneStreetRibbon(
      [
        [-42.0, 18.0, 2.3, 2.3],
        [-42.4, 24.8, 2.2, 2.2],
      ],
      getElevation,
      streetMat,
      { vTile: 4.2 }
    )
  );

  // 2B: Calle de San Ramón (East of C-03, between C-01/C-05 West & C-03/C-10 East -> Placeta C-13)
  group.add(
    buildStoneStreetRibbon(
      [
        [-7.3, 8.8, 1.35, 1.35],
        [-7.1, 14.8, 1.15, 1.15],
        [-9.5, 20.8, 1.35, 1.35],
        [-10.8, 26.2, 1.45, 1.45],
        [-10.5, 32.5, 1.8, 1.8],
      ],
      getElevation,
      streetMat,
      { vTile: 4.2 }
    )
  );

  // 2C: Eastern L-shaped alley from Plaza Central past C-04/C-09 and around C-07 North & East to C-11 SW exit
  group.add(
    buildStoneStreetRibbon(
      [
        [12.5, 3.0, 2.6, 2.6],
        [15.0, 9.5, 1.85, 2.1],
        [17.4, 12.0, 1.55, 1.55],
        [23.4, 14.4, 1.85, 1.85],
        [29.0, 16.8, 1.95, 1.95],
        [31.4, 18.8, 1.65, 1.65],
        [30.6, 22.8, 1.50, 1.50],
        [29.7, 26.8, 1.50, 1.50],
        [29.0, 29.6, 1.55, 1.55],
      ],
      getElevation,
      streetMat,
      { spacing: 0.7, crossSegs: 8, vTile: 4.2 }
    )
  );

  // =========================================================================
  // 4. SOUTHERN STONE APPROACH PATH (2D), C-25 WOODEN FENCE, WALLS & LAMPPOST
  // =========================================================================
  // 2D: Southern lane curving from far South past C-25 & C-16 up into Placeta de C-13
  group.add(
    buildStoneStreetRibbon(
      [
        [-34.5, 92.8, 2.3, 2.3],
        [-29.2, 89.2, 2.25, 2.25],
        [-25.6, 85.2, 2.2, 2.2],
        [-22.9, 80.8, 2.15, 2.15],
        [-21.2, 76.0, 2.1, 2.1],
        [-21.1, 70.6, 2.05, 2.05],
        [-21.4, 65.0, 2.0, 2.05],
        [-21.6, 59.5, 1.95, 2.0],
        [-21.2, 53.5, 2.2, 2.45],
        [-19.5, 47.0, 2.4, 2.95],
        [-16.2, 41.0, 2.8, 2.95],
        [-12.0, 36.5, 3.0, 2.6],
      ],
      getElevation,
      streetMat
    )
  );

  // Left (West) lateral boundary:
  // 1) Low mossy dry-stone base + rustic peeled-pine wooden picket fence bordering C-25 garden
  const southRubbleMat = new THREE.MeshStandardMaterial({
    color: 0xa6a296,
    map: materials.entranceDryStone.map,
    bumpMap: materials.entranceDryStone.bumpMap,
    bumpScale: 0.18,
    roughness: 0.96,
    metalness: 0.01,
  });
  const woodFenceMat = new THREE.MeshStandardMaterial({
    map: materials.c16WoodFenceMat.map,
    bumpMap: materials.c16WoodFenceMat.bumpMap,
    bumpScale: 0.09,
    roughness: 0.90,
    metalness: 0.01,
  });
  const southWestWoodPts = [
    [-31.2, 88.2],
    [-27.8, 84.4],
    [-25.1, 80.2],
    [-23.6, 76.0],
    [-23.3, 72.8],
  ];
  addDryStoneWall(
    group,
    southWestWoodPts,
    0.50,
    0.50,
    0.42,
    1.4,
    southRubbleMat,
    southRubbleMat,
    getElevation,
    collisionPolys,
    'SOUTH-WALL-W1'
  );
  addWoodenPostFence(group, southWestWoodPts, 0.50, getElevation, woodFenceMat, collisionPolys);

  // C-25 lush green lawn split into two non-overlapping convex Coons sheets at yOffset = 0.055:
  // 1) South garden lawn (strictly East of C-25 at x=-35.28, hugging southWestWoodPts inland)
  group.add(
    buildCoonsTerrainSheet(
      [[-35.2, 74.8], [-23.6, 74.8]],
      [[-35.2, 88.2], [-31.35, 88.2]],
      [[-35.2, 74.8], [-35.2, 88.2]],
      [[-23.6, 74.8], [-23.75, 76.0], [-25.25, 80.2], [-27.95, 84.4], [-31.35, 88.2]],
      14,
      16,
      0.055,
      getElevation,
      materials.entranceShortGrass,
      4.5
    )
  );
  // 2) North green-mesh lawn strip (strictly East of C-23 concrete yard ending at x=-29.80)
  group.add(
    buildCoonsTerrainSheet(
      [[-29.75, 67.2], [-23.65, 67.2]],
      [[-29.75, 74.9], [-23.6, 74.9]],
      [[-29.75, 67.2], [-29.75, 74.9]],
      [[-23.65, 67.2], [-23.45, 72.8], [-23.6, 74.9]],
      8,
      10,
      0.055,
      getElevation,
      materials.entranceShortGrass,
      4.5
    )
  );

  // Garden flowering shrubs inside C-25 lawn + rustic stone barbecue (image_3.png / image_4.png)
  const shrubMats = [
    new THREE.MeshStandardMaterial({ color: 0x356127, roughness: 0.94 }),
    new THREE.MeshStandardMaterial({ color: 0x457330, roughness: 0.92 }),
  ];
  const pinkMat = new THREE.MeshStandardMaterial({ color: 0xc95f86, roughness: 0.88 });
  const whiteBlossomMat = new THREE.MeshStandardMaterial({ color: 0xeae6dc, roughness: 0.88 });
  const shrubPuffGeo = new THREE.IcosahedronGeometry(1, 1);
  for (const [bx, bz, r, blossom] of [
    [-25.6, 75.5, 0.62, pinkMat],
    [-26.9, 78.6, 0.56, null],
    [-28.8, 82.0, 0.60, whiteBlossomMat],
    [-24.7, 72.1, 0.62, null],
    [-24.4, 68.7, 0.52, whiteBlossomMat],
    [-31.8, 76.2, 0.64, whiteBlossomMat],
  ]) {
    const by = getElevation(bx, bz);
    for (const [ox, oy, oz, sr, mIdx] of [
      [0, r * 0.60, 0, r, 0],
      [r * 0.42, r * 0.46, -r * 0.25, r * 0.68, 1],
      [-r * 0.36, r * 0.42, r * 0.28, r * 0.64, 1],
      [r * 0.14, r * 0.92, r * 0.12, r * 0.54, 0],
    ]) {
      const puff = new THREE.Mesh(shrubPuffGeo, shrubMats[mIdx]);
      puff.position.set(bx + ox, by + oy, bz + oz);
      puff.scale.set(sr * 1.06, sr * 0.82, sr * 1.06);
      puff.castShadow = true;
      puff.receiveShadow = true;
      group.add(puff);
    }
    if (blossom) {
      for (const [fx, fy, fz, fr] of [
        [r * 0.25, r * 0.98, -r * 0.12, r * 0.26],
        [-r * 0.22, r * 0.86, r * 0.22, r * 0.20],
      ]) {
        const fl = new THREE.Mesh(shrubPuffGeo, blossom);
        fl.position.set(bx + fx, by + fy, bz + fz);
        fl.scale.setScalar(fr);
        group.add(fl);
      }
    }
  }
  // Modest rustic stone garden barbecue (clear of C-23 wall ending at x=-30.50, z=74.67)
  {
    const bbqX = -28.6;
    const bbqZ = 74.9;
    const bbqY = getElevation(bbqX, bbqZ);
    const bbq = new THREE.Group();
    bbq.position.set(bbqX, bbqY, bbqZ);
    bbq.rotation.y = 0.25;
    const addBbqBox = (w, h, d, mat, ox, oy, oz) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(ox, oy, oz);
      m.castShadow = true;
      m.receiveShadow = true;
      bbq.add(m);
    };
    const fireMat = new THREE.MeshStandardMaterial({ color: 0x2a2622, roughness: 0.95 });
    addBbqBox(1.35, 0.88, 0.72, southRubbleMat, 0, 0.44, 0);
    addBbqBox(1.44, 0.08, 0.80, footingMat, 0, 0.90, 0);
    addBbqBox(0.24, 0.72, 0.68, southRubbleMat, -0.52, 1.30, 0);
    addBbqBox(0.24, 0.72, 0.68, southRubbleMat, 0.52, 1.30, 0);
    addBbqBox(0.84, 0.64, 0.14, fireMat, 0, 1.28, -0.24);
    addBbqBox(0.90, 0.70, 0.70, southRubbleMat, 0, 1.98, 0);
    addBbqBox(0.46, 0.85, 0.46, southRubbleMat, 0, 2.75, 0);
    group.add(bbq);
  }

  // 2) Green wire-mesh garden border (image_3.png left)
  const postGreenMat = new THREE.MeshStandardMaterial({ color: 0x224c28, roughness: 0.55, metalness: 0.35 });
  addGreenWireFence(
    group,
    [
      [-23.3, 72.8],
      [-23.5, 67.2],
    ],
    getElevation,
    materials.c16GreenMeshMat,
    postGreenMat,
    collisionPolys
  );

  // 3) Low rustic mossy dry-stone wall opposite C-16 (image.png left)
  addDryStoneWall(
    group,
    [
      [-23.5, 67.2],
      [-23.5, 61.5],
      [-23.4, 56.5],
      [-23.0, 52.0],
    ],
    0.58,
    0.54,
    0.44,
    1.5,
    southRubbleMat,
    southRubbleMat,
    getElevation,
    collisionPolys,
    'SOUTH-WALL-W2'
  );

  // Right (East) lateral boundary:
  // 1) Plain black wrought-iron guardrail aligned flush with PNOA road East edge (no scrolls)
  addWroughtIronFence(
    group,
    [
      [-27.4, 90.0],
      [-23.5, 85.8],
      [-20.8, 81.2],
      [-19.2, 76.2],
      [-19.3, 70.4],
    ],
    getElevation,
    materials.fenceIronMat,
    footingMat,
    collisionPolys,
    false,
    'SOUTH-RAIL-E1'
  );

  // 2) Landmark black cast-iron streetlamp + ivy mound at (-19.35, 70.0)
  addClassicStreetlamp(group, -19.35, 70.0, getElevation);

  // 3) Low rustic mossy dry-stone wall connecting lamppost up to C-16 SW corner wall
  addDryStoneWall(
    group,
    [
      [-19.3, 70.4],
      [-19.40, 66.5],
      [-19.45, 62.95],
    ],
    0.62,
    0.68,
    0.44,
    1.5,
    southRubbleMat,
    southRubbleMat,
    getElevation,
    collisionPolys,
    'SOUTH-WALL-E1'
  );

  // =========================================================================
  // 4B. SOUTHERN FORK: WIDE WEST CAR DIRT ROAD & NARROW SOUTH FOOTPATH
  // =========================================================================
  // Wide car-width compacted dirt road branching West from South end of 2D (tucked under 2D cobblestones at start)
  group.add(
    buildStoneStreetRibbon(WEST_DIRT_TRACK_WAYPOINTS, getElevation, materials.southWestCarTrack, {
      spacing: 0.9,
      crossSegs: 8,
      yOffsetFn: (segArc) => (segArc < 4.0 ? 0.056 + (segArc / 4.0) * 0.032 : 0.088),
      edgeDrop: 0.028,
      vTile: 5.2,
    })
  );

  // Narrow pedestrian-only dirt footpath continuing straight South from the fork (tucked under West track at start)
  group.add(
    buildStoneStreetRibbon(SOUTH_FOOTPATH_WAYPOINTS, getElevation, materials.southFootpathDirt, {
      spacing: 0.9,
      crossSegs: 6,
      yOffsetFn: (segArc) => (segArc < 3.6 ? 0.058 + (segArc / 3.6) * 0.024 : 0.082),
      edgeDrop: 0.028,
      vTile: 3.6,
    })
  );

  // =========================================================================
  // 5. CAMINO SAN VICENTE (between C-26 right wall and C-24 North facade -> far field)
  // =========================================================================
  const mergeNonIndexedSimple = (geos, includeUv = false) => {
    const converted = geos.map((g) => {
      const ng = g.index ? g.toNonIndexed() : g.clone();
      if (!ng.attributes.normal) ng.computeVertexNormals();
      return ng;
    });
    let totalVerts = 0;
    for (const ng of converted) totalVerts += ng.attributes.position.count;
    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const uvs = includeUv ? new Float32Array(totalVerts * 2) : null;
    let offset3 = 0;
    let offset2 = 0;
    for (const ng of converted) {
      const pos = ng.attributes.position.array;
      const norm = ng.attributes.normal.array;
      positions.set(pos, offset3);
      normals.set(norm, offset3);
      offset3 += pos.length;
      if (includeUv && ng.attributes.uv) {
        const uv = ng.attributes.uv.array;
        uvs.set(uv, offset2);
        offset2 += uv.length;
      }
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    out.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    if (includeUv && uvs) {
      out.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    }
    return out;
  };

  const caminoSanVicente = CAMINO_SAN_VICENTE_WAYPOINTS;
  group.add(
    buildStoneStreetRibbon(caminoSanVicente, getElevation, materials.sanVicenteRoad, {
      spacing: 1.0,
      crossSegs: 8,
      yOffsetFn: (segArc) => (segArc < 14 ? 0.062 + (segArc / 14) * 0.036 : 0.098),
      edgeDrop: 0.026,
      vTile: 4.0,
    })
  );

  // Side dry-stone walls matching C-26's Pyrenean wall masonry
  const svWallMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallStone.map,
    bumpMap: materials.c26WallStone.bumpMap,
    bumpScale: 0.16,
    roughness: 0.94,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const svCopingMat = new THREE.MeshStandardMaterial({
    map: materials.c26WallCoping.map,
    bumpMap: materials.c26WallCoping.bumpMap,
    bumpScale: 0.16,
    roughness: 0.94,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });

  const svSamples = sampleCatmullRom(caminoSanVicente, 1.0);
  const svTotalArc = svSamples[svSamples.length - 1].arcLen;
  const svWallEndArc = svTotalArc - 4.5;

  const svWallNorth = [[74.3, -68.45]];
  const svWallSouth = [[71.95, -61.92], [74.6, -62.45]];
  {
    let nextArc = 18.0;
    const stepArc = 3.5;
    for (let j = 0; j < svSamples.length; j++) {
      const { vals: cur, arcLen: arc } = svSamples[j];
      if (arc > svWallEndArc) continue;
      if (arc >= nextArc) {
        const prev = svSamples[Math.max(0, j - 1)].vals;
        const next = svSamples[Math.min(svSamples.length - 1, j + 1)].vals;
        const tx = next[0] - prev[0];
        const tz = next[1] - prev[1];
        const tl = Math.hypot(tx, tz) || 1;
        const lx = tz / tl;
        const lz = -tx / tl;
        svWallNorth.push([cur[0] + lx * (cur[2] + 0.08), cur[1] + lz * (cur[2] + 0.08)]);
        svWallSouth.push([cur[0] - lx * (cur[3] + 0.08), cur[1] - lz * (cur[3] + 0.08)]);
        nextArc = arc + stepArc;
      }
    }
    let jEnd = 0;
    let bestD = Infinity;
    for (let j = 0; j < svSamples.length; j++) {
      const d = Math.abs(svSamples[j].arcLen - svWallEndArc);
      if (d < bestD) {
        bestD = d;
        jEnd = j;
      }
    }
    const endCur = svSamples[jEnd].vals;
    const endPrev = svSamples[Math.max(0, jEnd - 1)].vals;
    const endNext = svSamples[Math.min(svSamples.length - 1, jEnd + 1)].vals;
    const etx = endNext[0] - endPrev[0];
    const etz = endNext[1] - endPrev[1];
    const etl = Math.hypot(etx, etz) || 1;
    const elx = etz / etl;
    const elz = -etx / etl;
    const endN = [endCur[0] + elx * (endCur[2] + 0.08), endCur[1] + elz * (endCur[2] + 0.08)];
    const endS = [endCur[0] - elx * (endCur[3] + 0.08), endCur[1] - elz * (endCur[3] + 0.08)];
    const lastN = svWallNorth[svWallNorth.length - 1];
    const lastS = svWallSouth[svWallSouth.length - 1];
    if (Math.hypot(endN[0] - lastN[0], endN[1] - lastN[1]) > 0.25) svWallNorth.push(endN);
    if (Math.hypot(endS[0] - lastS[0], endS[1] - lastS[1]) > 0.25) svWallSouth.push(endS);
  }
  addDryStoneWall(group, svWallNorth, 1.02, 0.88, 0.46, 1.85, svWallMat, svCopingMat, getElevation, collisionPolys, 'CAMINO-SV-N');
  addDryStoneWall(group, svWallSouth, 1.00, 0.88, 0.46, 1.85, svWallMat, svCopingMat, getElevation, collisionPolys, 'CAMINO-SV-S');

  // Shared crossed-plane grass tuft geometry (reused across all instanced wall/tree tufts)
  const svTuftPlaneA = new THREE.PlaneGeometry(1, 1);
  const svTuftPlaneB = new THREE.PlaneGeometry(1, 1);
  svTuftPlaneB.rotateY(Math.PI * 0.5);
  const sharedSvTuftGeo = mergeNonIndexedSimple([svTuftPlaneA, svTuftPlaneB], true);

  // 3D wild grass tufts hugging walls (single InstancedMesh per call, non-blocking)
  const addWallEdgeGrass = (parent, pts, sideSign, elevFn, grassMat, seedBase, lushStart = false, opts = {}) => {
    const step = opts.step ?? 1.05;
    const offMin = opts.offMin ?? 0.30;
    const offSpan = opts.offSpan ?? 0.16;
    const scaleMult = opts.scaleMult ?? 1.0;
    const pseudo = (n) => {
      const s = Math.sin(n * 12.9898) * 43758.5453;
      return s - Math.floor(s);
    };
    const items = [];
    let idx = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const pA = pts[i];
      const pB = pts[i + 1];
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const segLen = Math.hypot(dx, dz);
      if (segLen < 0.2) continue;
      // Walking +X (East): (-dz/len, dx/len) points South (+Z)
      const inX = (-dz / segLen) * sideSign;
      const inZ = (dx / segLen) * sideSign;
      const count = Math.max(2, Math.round(segLen / step));
      for (let k = 0; k < count; k++) {
        const t = (k + 0.35 + pseudo(seedBase + idx) * 0.3) / count;
        const r1 = pseudo(seedBase + idx * 3 + 1);
        const r2 = pseudo(seedBase + idx * 3 + 2);
        const r3 = pseudo(seedBase + idx * 5 + 3);
        const bx = pA[0] + dx * t;
        const bz = pA[1] + dz * t;
        const extraLush = lushStart && bx >= 61.0 && bx <= 67.5;
        const off = extraLush ? 0.42 + r1 * 0.42 : offMin + r1 * offSpan;
        const wx = bx + inX * off;
        const wz = bz + inZ * off;
        const w = ((extraLush ? 0.72 : 0.55) + r2 * 0.27) * scaleMult;
        const h = ((extraLush ? 0.38 : 0.28) + r1 * 0.18) * scaleMult;
        const wy = elevFn(wx, wz) + h * 0.45;
        items.push({ wx, wy, wz, w, h, rot: r2 * Math.PI, r3 });
        idx++;
      }
    }
    if (items.length === 0) return;
    const inst = new THREE.InstancedMesh(sharedSvTuftGeo, grassMat, items.length);
    inst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      dummy.position.set(it.wx, it.wy, it.wz);
      dummy.rotation.set(0, it.rot, 0);
      dummy.scale.set(it.w, it.h, it.w);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
      col.setRGB(
        0.86 + it.r3 * 0.22,
        0.96 + ((it.rot / Math.PI) * 0.16),
        0.72 + it.r3 * 0.23
      );
      inst.setColorAt(i, col);
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    parent.add(inst);
  };

  addWallEdgeGrass(
    group,
    [[61.2, -68.6], [65.8, -68.0], [70.5, -67.8], [74.5, -68.5], ...svWallNorth.slice(1)],
    1,
    getElevation,
    materials.sanVicenteGrassTuft,
    4100,
    true,
    { step: 1.15 }
  );
  addWallEdgeGrass(
    group,
    [[64.67, -64.33], [72.03, -61.90], ...svWallSouth.slice(1)],
    -1,
    getElevation,
    materials.sanVicenteGrassTuft,
    4700,
    false,
    { step: 1.15 }
  );
  // Outer grassy fringes where walls meet adjacent fields
  addWallEdgeGrass(
    group,
    svWallNorth,
    -1,
    getElevation,
    materials.sanVicenteGrassTuft,
    5100,
    false,
    { step: 1.9, offMin: 0.34, offSpan: 0.28, scaleMult: 1.15 }
  );
  addWallEdgeGrass(
    group,
    svWallSouth,
    1,
    getElevation,
    materials.sanVicenteGrassTuft,
    5500,
    false,
    { step: 1.9, offMin: 0.34, offSpan: 0.28, scaleMult: 1.15 }
  );

  // Broadleaved shade trees planted in the adjacent fields just outside BOTH walls
  {
    const svRng = (() => {
      let a = 812407 >>> 0;
      return () => {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    })();
    const nearWEWalls = [
      [[112, -52], [96, -30]],
      [[138, -54], [156, -38]],
      [[208, -73.5], [208, -14]],
    ];
    const segDist2D = (px, pz, a, b) => {
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const l2 = dx * dx + dz * dz;
      const t = l2 > 1e-9 ? Math.max(0, Math.min(1, ((px - a[0]) * dx + (pz - a[1]) * dz) / l2)) : 0;
      return Math.hypot(px - (a[0] + dx * t), pz - (a[1] + dz * t));
    };
    const sampleAtArc = (targetArc) => {
      let best = 0;
      let bestD = Infinity;
      for (let j = 0; j < svSamples.length; j++) {
        const d = Math.abs(svSamples[j].arcLen - targetArc);
        if (d < bestD) {
          bestD = d;
          best = j;
        }
      }
      const cur = svSamples[best].vals;
      const prev = svSamples[Math.max(0, best - 1)].vals;
      const next = svSamples[Math.min(svSamples.length - 1, best + 1)].vals;
      const tx = next[0] - prev[0];
      const tz = next[1] - prev[1];
      const tl = Math.hypot(tx, tz) || 1;
      return { cur, lx: tz / tl, lz: -tx / tl, tx: tx / tl, tz: tz / tl };
    };
    const placedTrees = [];
    const canPlaceTree = (tx, tz) => {
      for (let j = 0; j < svSamples.length; j++) {
        const s = svSamples[j].vals;
        if (Math.hypot(tx - s[0], tz - s[1]) < 2.85) return false;
      }
      for (const [a, b] of nearWEWalls) {
        if (segDist2D(tx, tz, a, b) < 2.6) return false;
      }
      for (const pt of placedTrees) {
        if (Math.hypot(tx - pt.x, tz - pt.z) < 5.0) return false;
      }
      return true;
    };

    for (const side of [1, -1]) {
      let arcCursor = 23.0 + (side < 0 ? 4.5 : 0);
      while (arcCursor < svWallEndArc - 2.0) {
        const extraOff = svRng() * 0.85;
        const sc = 1.08 + svRng() * 0.40;
        const rot = svRng() * Math.PI * 2;
        const tintMix = svRng();
        const gMix = svRng();
        const bMix = svRng();
        let chosen = null;
        for (const nudge of [0, 2.5]) {
          const testArc = arcCursor + nudge;
          if (testArc >= svWallEndArc - 1.5) continue;
          const { cur, lx, lz } = sampleAtArc(testArc);
          const off = (side > 0 ? cur[2] : cur[3]) + 0.31 + 1.55 + extraOff;
          const px = cur[0] + lx * side * off;
          const pz = cur[1] + lz * side * off;
          if (canPlaceTree(px, pz)) {
            chosen = { x: px, z: pz, sc, rot, tintMix, gMix, bMix };
            break;
          }
        }
        if (chosen) placedTrees.push(chosen);
        arcCursor += 9.5 + svRng() * 5.0;
      }
    }

    if (placedTrees.length > 0) {
      const mainTrunk = new THREE.CylinderGeometry(0.12, 0.24, 2.5, 6);
      mainTrunk.translate(0, 1.25, 0);
      const makeLimb = (rTop, rBot, len, rx, ry, rz, tx, ty, tz) => {
        const g = new THREE.CylinderGeometry(rTop, rBot, len, 5);
        g.rotateX(rx);
        g.rotateZ(rz);
        g.rotateY(ry);
        g.translate(tx, ty, tz);
        return g;
      };
      const limb1 = makeLimb(0.055, 0.11, 1.35, 0.46, 0.15, 0.34, 0.22, 2.75, 0.28);
      const limb2 = makeLimb(0.052, 0.105, 1.28, -0.40, 1.85, -0.42, -0.26, 2.68, -0.22);
      const limb3 = makeLimb(0.05, 0.098, 1.22, 0.32, -1.65, -0.48, -0.18, 2.72, 0.26);
      const svTrunkGeo = mergeNonIndexedSimple([mainTrunk, limb1, limb2, limb3], false);
      const svTrunkMat = new THREE.MeshStandardMaterial({ color: 0x584635, roughness: 0.95 });

      const lobeSpecs = [
        [0.0, 4.15, 0.0, 1.42],
        [0.98, 3.85, 0.42, 1.08],
        [-0.95, 3.78, -0.46, 1.12],
        [0.36, 3.72, -0.96, 1.02],
        [-0.44, 3.92, 0.92, 1.05],
        [0.14, 4.78, -0.08, 0.98],
        [-0.22, 3.60, -0.12, 0.95],
      ];
      const lobeGeos = lobeSpecs.map(([lx, ly, lz, lr]) => {
        const d = new THREE.DodecahedronGeometry(lr, 1);
        d.scale(1.12, 0.82, 1.08);
        d.translate(lx, ly, lz);
        return d;
      });
      const svCrownGeo = mergeNonIndexedSimple(lobeGeos, false);
      const svCrownMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.91,
        flatShading: true,
      });

      const trunkInst = new THREE.InstancedMesh(svTrunkGeo, svTrunkMat, placedTrees.length);
      const crownInst = new THREE.InstancedMesh(svCrownGeo, svCrownMat, placedTrees.length);
      trunkInst.castShadow = true;
      trunkInst.receiveShadow = true;
      crownInst.castShadow = true;
      crownInst.receiveShadow = true;

      const dummy = new THREE.Object3D();
      const color = new THREE.Color();
      placedTrees.forEach((tr, i) => {
        const gy = getElevation(tr.x, tr.z) - 0.35;
        dummy.position.set(tr.x, gy, tr.z);
        dummy.rotation.set(0, tr.rot, 0);
        dummy.scale.set(tr.sc, tr.sc * (0.96 + tr.gMix * 0.1), tr.sc);
        dummy.updateMatrix();
        trunkInst.setMatrixAt(i, dummy.matrix);
        crownInst.setMatrixAt(i, dummy.matrix);
        color.setRGB(
          0.22 + tr.tintMix * 0.12,
          0.38 + tr.gMix * 0.14,
          0.15 + tr.bMix * 0.09
        );
        crownInst.setColorAt(i, color);

        const hex = [];
        for (let k = 0; k < 6; k++) {
          const ang = (k / 6) * Math.PI * 2;
          hex.push([tr.x + Math.cos(ang) * 0.32, tr.z + Math.sin(ang) * 0.32]);
        }
        registerCollisionPoly(collisionPolys, 'CAMINO-SV-TREE', { exterior: hex, holes: [] });
      });
      trunkInst.instanceMatrix.needsUpdate = true;
      crownInst.instanceMatrix.needsUpdate = true;
      if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
      group.add(trunkInst);
      group.add(crownInst);
    }

    // Extra wild grass tufts around shade-tree bases and softening the open field mouth
    const extraTufts = [];
    for (const tr of placedTrees) {
      const nNear = 2 + (svRng() > 0.5 ? 1 : 0);
      for (let k = 0; k < nNear; k++) {
        const ang = svRng() * Math.PI * 2;
        const rad = 0.65 + svRng() * 0.95;
        const wx = tr.x + Math.cos(ang) * rad;
        const wz = tr.z + Math.sin(ang) * rad;
        const h = 0.30 + svRng() * 0.20;
        const w = 0.62 + svRng() * 0.36;
        extraTufts.push({
          wx,
          wy: getElevation(wx, wz) + h * 0.44,
          wz,
          w,
          h,
          rot: svRng() * Math.PI * 2,
          c: svRng(),
        });
      }
    }
    for (let k = 0; k < 14; k++) {
      const a = svWallEndArc - 1.0 + svRng() * (svTotalArc - svWallEndArc + 2.5);
      const { cur, lx, lz } = sampleAtArc(Math.min(svTotalArc, a));
      const lat = (svRng() - 0.5) * 3.4;
      const wx = cur[0] + lx * lat;
      const wz = cur[1] + lz * lat;
      const h = 0.24 + svRng() * 0.18;
      const w = 0.52 + svRng() * 0.32;
      extraTufts.push({
        wx,
        wy: getElevation(wx, wz) + h * 0.44,
        wz,
        w,
        h,
        rot: svRng() * Math.PI * 2,
        c: svRng(),
      });
    }
    if (extraTufts.length > 0) {
      const extraInst = new THREE.InstancedMesh(sharedSvTuftGeo, materials.sanVicenteGrassTuft, extraTufts.length);
      extraInst.receiveShadow = true;
      const dummy = new THREE.Object3D();
      const col = new THREE.Color();
      extraTufts.forEach((tf, i) => {
        dummy.position.set(tf.wx, tf.wy, tf.wz);
        dummy.rotation.set(0, tf.rot, 0);
        dummy.scale.set(tf.w, tf.h, tf.w);
        dummy.updateMatrix();
        extraInst.setMatrixAt(i, dummy.matrix);
        col.setRGB(0.84 + tf.c * 0.22, 0.96 + (1 - tf.c) * 0.14, 0.68 + tf.c * 0.22);
        extraInst.setColorAt(i, col);
      });
      extraInst.instanceMatrix.needsUpdate = true;
      if (extraInst.instanceColor) extraInst.instanceColor.needsUpdate = true;
      group.add(extraInst);
    }
  }

  // Wooden directional signpost "Camino San Vicente" at start of lane beside C-26 wall
  const svSignX = 63.4;
  const svSignZ = -67.45;
  const svSignG = getElevation(svSignX, svSignZ);
  const svSignGroup = new THREE.Group();
  svSignGroup.position.set(svSignX, svSignG, svSignZ);
  svSignGroup.rotation.y = -Math.PI * 0.22;

  const svPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 2.15, 8), materials.darkTimber);
  svPost.position.y = 0.85;
  svPost.castShadow = true;
  svSignGroup.add(svPost);

  const svBoardMats = [
    materials.darkTimber,
    materials.darkTimber,
    materials.darkTimber,
    materials.darkTimber,
    materials.sanVicenteSignFront,
    materials.sanVicenteSignBack,
  ];
  const svBoard = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.38, 0.055), svBoardMats);
  svBoard.position.y = 1.58;
  svBoard.castShadow = true;
  svSignGroup.add(svBoard);

  const svCap = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.045, 0.11), materials.darkTimber);
  svCap.position.y = 1.79;
  svCap.castShadow = true;
  svSignGroup.add(svCap);

  group.add(svSignGroup);

  // =========================================================================
  // 6. NORTHERN FIELD WALLS (C-12 -> C-26): STONE WALL, DIVIDING WALL, IVY WALL & CAR GATE
  // =========================================================================
  // Field 1 street-side dry-stone wall (from C-12 East pillar through yellow-barrier spot to corner pillar)
  const field1StreetPts = [
    [34.15, -39.55],
    [35.6, -43.2],
    [36.8, -46.0],
    [38.4, -48.8],
    [39.8, -51.2],
  ];
  addDryStoneWall(
    group,
    field1StreetPts,
    1.05,
    1.05,
    0.46,
    1.5,
    svWallMat,
    materials.c12DoorStone,
    getElevation,
    collisionPolys,
    'FIELD1-STREET-WALL'
  );

  // Robust square stone corner pillar joining Field 1 wall, dividing wall & Field 2 ivy wall
  const fCornerG = getElevation(39.8, -51.2);
  const fCornerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.85, 0.58), svWallMat);
  fCornerPillar.position.set(39.8, fCornerG + 0.325, -51.2);
  fCornerPillar.castShadow = true;
  fCornerPillar.receiveShadow = true;
  group.add(fCornerPillar);
  const fCornerCap = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.10, 0.66), materials.c12DoorStone);
  fCornerCap.position.set(39.8, fCornerG + 1.30, -51.2);
  fCornerCap.castShadow = true;
  fCornerCap.receiveShadow = true;
  group.add(fCornerCap);

  // Grass tufts along the street (SE) base of Field 1 stone wall
  addWallEdgeGrass(
    group,
    field1StreetPts,
    1,
    getElevation,
    materials.sanVicenteGrassTuft,
    6100,
    false
  );

  // Dividing dry-stone wall separating Field 1 (South) and Field 2 (North)
  const fieldDivPts = [
    [39.8, -51.2],
    [30.0, -54.3],
    [20.0, -57.4],
    [10.0, -60.5],
    [0.0, -63.6],
    [-8.0, -66.0],
  ];
  addDryStoneWall(
    group,
    fieldDivPts,
    0.92,
    0.88,
    0.46,
    1.5,
    svWallMat,
    materials.c12DoorStone,
    getElevation,
    collisionPolys,
    'FIELD-DIV-WALL'
  );
  // Subtle grass tufts spaced every ~2.2 m along the South base of the dividing wall
  {
    let dIdx = 0;
    for (let i = 0; i < fieldDivPts.length - 1; i++) {
      const pA = fieldDivPts[i];
      const pB = fieldDivPts[i + 1];
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const segLen = Math.hypot(dx, dz);
      const count = Math.max(2, Math.round(segLen / 2.2));
      // Going WNW (dx<0, dz<0): (dz/len, -dx/len) points South (+Z)
      const sX = dz / segLen;
      const sZ = -dx / segLen;
      for (let k = 0; k < count; k++) {
        const t = (k + 0.5) / count;
        const r = Math.abs(Math.sin((6300 + dIdx) * 12.9898) * 43758.5453) % 1;
        const wx = pA[0] + dx * t + sX * (0.30 + r * 0.14);
        const wz = pA[1] + dz * t + sZ * (0.30 + r * 0.14);
        const h = 0.26 + r * 0.14;
        const wy = getElevation(wx, wz) + h * 0.45;
        for (const rOff of [0, Math.PI * 0.5]) {
          const card = new THREE.Mesh(
            new THREE.PlaneGeometry(0.58 + r * 0.20, h),
            materials.sanVicenteGrassTuft
          );
          card.position.set(wx, wy, wz);
          card.rotation.y = r * Math.PI + rOff;
          card.receiveShadow = true;
          group.add(card);
        }
        dIdx++;
      }
    }
  }

  // Field 2 ivy-covered wall split in two segments around a wide double wooden car gate
  const field2IvyA = [
    [39.8, -51.2],
    [42.4, -53.6],
    [44.8, -56.0],
  ];
  const gA = [44.8, -56.0];
  const gB = [47.1, -58.7];
  const field2IvyB = [
    [47.1, -58.7],
    [48.8, -61.2],
    [50.1, -63.8],
  ];

  addDryStoneWall(
    group,
    field2IvyA,
    1.25,
    1.25,
    0.56,
    1.5,
    materials.c14IvyWallMat,
    materials.c14IvyWallMat,
    getElevation,
    collisionPolys,
    'FIELD2-IVY-WALL-A'
  );
  addDryStoneWall(
    group,
    field2IvyB,
    1.25,
    1.25,
    0.56,
    1.5,
    materials.c14IvyWallMat,
    materials.c14IvyWallMat,
    getElevation,
    collisionPolys,
    'FIELD2-IVY-WALL-B'
  );

  const addIvyWallFoliage = (parent, pts, wallH, elevFn, ivyCardMat, ivyMoundMat, seedBase) => {
    const pseudo = (n) => {
      const s = Math.sin(n * 12.9898) * 43758.5453;
      return s - Math.floor(s);
    };
    const moundGeo = new THREE.DodecahedronGeometry(1, 1);
    let idx = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const pA = pts[i];
      const pB = pts[i + 1];
      const dx = pB[0] - pA[0];
      const dz = pB[1] - pA[1];
      const segLen = Math.hypot(dx, dz);
      if (segLen < 0.2) continue;
      // Walking NE (dx>0, dz<0): (-dz/len, dx/len) points SE toward street
      const stX = -dz / segLen;
      const stZ = dx / segLen;
      const stYaw = Math.atan2(stX, stZ);
      const count = Math.max(2, Math.round(segLen / 0.75));
      for (let k = 0; k <= count; k++) {
        const t = k / count;
        const r1 = pseudo(seedBase + idx * 3 + 1);
        const r2 = pseudo(seedBase + idx * 3 + 2);
        const r3 = pseudo(seedBase + idx * 3 + 3);
        const bx = pA[0] + dx * t;
        const bz = pA[1] + dz * t;
        const gy = elevFn(bx, bz);

        // Rounded organic ivy crown mound along the top of the wall
        const mr = 0.42 + r1 * 0.12;
        const mound = new THREE.Mesh(moundGeo, ivyMoundMat);
        mound.scale.set(mr * 1.25, mr * 0.72, mr * 0.92);
        mound.position.set(bx, gy + wallH + 0.08 + (r2 - 0.5) * 0.06, bz);
        mound.rotation.set(r3 * 0.35, stYaw + (r2 - 0.5) * 0.5, r1 * 0.25);
        mound.castShadow = true;
        mound.receiveShadow = true;
        parent.add(mound);

        // Draping alpha-cutout ivy cards on street side (+0.30) & meadow side (-0.28)
        for (const [sideOff, yawBase, yFrac, jitter] of [
          [0.30, stYaw, 0.65, 0.18],
          [-0.28, stYaw + Math.PI, 0.65, -0.18],
          [0.24, stYaw, 1.09, -0.16],
          [-0.22, stYaw + Math.PI, 1.09, 0.16],
        ]) {
          const cw = 0.95 + r2 * 0.25;
          const ch = 0.95 + r3 * 0.23;
          const card = new THREE.Mesh(new THREE.PlaneGeometry(cw, ch), ivyCardMat);
          card.position.set(
            bx + stX * sideOff,
            gy + wallH * yFrac,
            bz + stZ * sideOff
          );
          card.rotation.y = yawBase + (r1 - 0.5) * jitter;
          card.castShadow = true;
          card.receiveShadow = true;
          parent.add(card);
        }
        idx++;
      }
    }
  };

  addIvyWallFoliage(group, field2IvyA, 1.25, getElevation, materials.c14GardenIvyCard, materials.c27IvyGreen, 7100);
  addIvyWallFoliage(group, field2IvyB, 1.25, getElevation, materials.c14GardenIvyCard, materials.c27IvyGreen, 7600);

  // Two ivy-clad stone gate pillars framing the wide car entrance (leaving ~3.05 m clear width)
  for (const [px, pz] of [gA, gB]) {
    const pg = getElevation(px, pz);
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.50, 2.0, 0.50), materials.c14IvyWallMat);
    pillar.position.set(px, pg + 0.42, pz); // bottom at pg - 0.58, top at pg + 1.42
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    group.add(pillar);
    // Ivy wrap draping top/outer face of each pillar
    for (const [ox, oz, ry] of [[0.27, 0.12, Math.PI * 0.35], [-0.14, 0.27, -0.25]]) {
      const pIvy = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.05), materials.c14GardenIvyCard);
      pIvy.position.set(px + ox, pg + 1.12, pz + oz);
      pIvy.rotation.y = ry;
      group.add(pIvy);
    }
    registerCollisionPoly(collisionPolys, 'FIELD2-GATE-PILLAR', {
      exterior: [
        [px - 0.26, pz - 0.26],
        [px + 0.26, pz - 0.26],
        [px + 0.26, pz + 0.26],
        [px - 0.26, pz + 0.26],
      ],
      holes: [],
    }, { jumpable: true });
  }

  // Wide double wooden farm gate for car access (non-blocking leaves so player can walk inside)
  const gateWoodMat = new THREE.MeshStandardMaterial({
    map: materials.c16WoodFenceMat.map,
    bumpMap: materials.c16WoodFenceMat.bumpMap,
    bumpScale: 0.08,
    roughness: 0.86,
    metalness: 0.02,
  });
  const gDx = gB[0] - gA[0];
  const gDz = gB[1] - gA[1];
  const gateSpan = Math.hypot(gDx, gDz);
  const gYA = getElevation(gA[0], gA[1]);
  const gYB = getElevation(gB[0], gB[1]);
  const gateGroup = new THREE.Group();
  gateGroup.position.set((gA[0] + gB[0]) * 0.5, (gYA + gYB) * 0.5, (gA[1] + gB[1]) * 0.5);
  gateGroup.rotation.order = 'YXZ';
  gateGroup.rotation.y = Math.atan2(-gDz, gDx);
  gateGroup.rotation.z = Math.atan2(gYB - gYA, gateSpan);

  const leafW = (gateSpan - 0.54) * 0.5;
  const leafH = 1.28;
  const leafYBot = 0.08;
  const leafYMid = leafYBot + leafH * 0.5;
  const diagLen = Math.hypot(leafW - 0.14, leafH - 0.14);
  const diagAng = Math.atan2(leafH - 0.14, leafW - 0.14);

  for (const side of [-1, 1]) {
    const leaf = new THREE.Group();
    leaf.position.set(side * (leafW * 0.5 + 0.02), 0, 0);

    // Outer & inner vertical stiles + top/mid/bottom rails
    for (const sx of [-leafW * 0.5 + 0.042, leafW * 0.5 - 0.042]) {
      const stile = new THREE.Mesh(new THREE.BoxGeometry(0.085, leafH, 0.085), materials.darkTimber);
      stile.position.set(sx, leafYMid, 0);
      stile.castShadow = true;
      leaf.add(stile);
    }
    for (const ry of [leafYBot + 0.05, leafYMid, leafYBot + leafH - 0.05]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(leafW, 0.085, 0.085), materials.darkTimber);
      rail.position.set(0, ry, 0);
      rail.castShadow = true;
      leaf.add(rail);
    }

    // 9 vertical rustic timber planks slightly spaced
    const numPlanks = 9;
    const innerW = leafW - 0.18;
    for (let p = 0; p < numPlanks; p++) {
      const px = -innerW * 0.5 + ((p + 0.5) / numPlanks) * innerW;
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.14, leafH - 0.04, 0.045), gateWoodMat);
      plank.position.set(px, leafYMid, 0);
      plank.castShadow = true;
      plank.receiveShadow = true;
      leaf.add(plank);
    }

    // Diagonal Z-brace for traditional farm-gate stiffness
    const brace = new THREE.Mesh(new THREE.BoxGeometry(diagLen, 0.075, 0.075), materials.darkTimber);
    brace.position.set(0, leafYMid, 0.015);
    brace.rotation.z = side < 0 ? diagAng : -diagAng;
    brace.castShadow = true;
    leaf.add(brace);

    // Two black iron strap hinges on outer jamb side
    for (const hy of [leafYBot + 0.28, leafYBot + leafH - 0.28]) {
      const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.045, 0.07), materials.iron);
      hinge.position.set(side * (leafW * 0.5 - 0.19), hy, 0.032);
      leaf.add(hinge);
    }
    gateGroup.add(leaf);
  }
  // Central vertical iron drop latch / bolt
  const latch = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.58, 0.055), materials.iron);
  latch.position.set(0, leafYMid - 0.06, 0.052);
  gateGroup.add(latch);
  const latchBar = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.032, 0.04), materials.iron);
  latchBar.position.set(0, leafYMid + 0.06, 0.058);
  gateGroup.add(latchBar);

  group.add(gateGroup);

  // =========================================================================
  // 7. C-17 / C-20 / C-14 COURTYARD STONY DIRT, RURAL 2-TRACK, PUDDLE & GRASS
  // =========================================================================
  const yardRng = (() => {
    let a = 141799 >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  })();

  // Sheet 1A: Main courtyard stony compacted dirt (tucks under 1B, C-17 grass bank & C-14 garage floor)
  group.add(
    buildCoonsTerrainSheet(
      [[38.50, -30.85], [43.30, -32.40], [48.20, -33.70], [54.00, -32.30]],
      [[36.90, -27.55], [41.66, -25.95], [43.71, -25.28], [48.76, -23.67], [51.45, -22.82]],
      [[38.50, -30.85], [37.75, -29.20], [36.90, -27.55]],
      [[54.00, -32.30], [53.20, -29.60], [52.72, -27.55], [51.45, -22.82]],
      16,
      14,
      (u, v, x, z) => {
        let off = 0.046;
        if (u < 0.12) {
          off = 0.024 + (0.046 - 0.024) * (u / 0.12);
        }
        if (v < 0.16 && u < 0.44) {
          const tv = v / 0.16;
          off = Math.min(off, 0.022 + (0.046 - 0.022) * tv);
        }
        if (u > 0.88) {
          const tu = (u - 0.88) / 0.12;
          off = Math.min(off, 0.046 - 0.012 * tu);
        }
        if (x > 50.8 && z > -28.0) {
          off = Math.min(off, 8.91 - getElevation(x, z));
        }
        return off;
      },
      getElevation,
      materials.c14YardDirt,
      4.0
    )
  );

  // Sheet 1B: C-17 carport dirt apron (seamless shared edge along v=1 with 1A)
  group.add(
    buildCoonsTerrainSheet(
      [[46.90, -39.20], [51.55, -38.45]],
      [[44.60, -32.85], [48.20, -33.70], [53.20, -32.50]],
      [[46.90, -39.20], [46.25, -36.20], [44.60, -32.85]],
      [[51.55, -38.45], [52.40, -35.50], [53.20, -32.50]],
      10,
      10,
      (u, v) => {
        let off = 0.046;
        if (u < 0.18) off = Math.min(off, 0.022 + (0.046 - 0.022) * (u / 0.18));
        if (u > 0.82) off = Math.min(off, 0.024 + (0.046 - 0.024) * ((1 - u) / 0.18));
        if (v < 0.16) off = Math.min(off, 0.026 + (0.046 - 0.026) * (v / 0.16));
        return off;
      },
      getElevation,
      materials.c14YardDirt,
      4.0
    )
  );

  // Sheet 1C: Under-bridge (C-14 part5 tunnel) compacted dirt floor
  group.add(
    buildCoonsTerrainSheet(
      [[48.76, -23.67], [51.40, -22.82]],
      [[47.65, -18.78], [50.29, -17.94]],
      [[48.76, -23.67], [47.65, -18.78]],
      [[51.40, -22.82], [50.29, -17.94]],
      6,
      8,
      (_u, v) => (v > 0.8 ? 0.046 - 0.02 * ((v - 0.8) / 0.2) : 0.046),
      getElevation,
      materials.c14YardDirt,
      4.0
    )
  );

  // East rural 2-track dirt lane with outer grass verges & worn center strip (cut cleanly at W_E3 stone wall)
  group.add(
    buildStoneStreetRibbon(
      [
        [52.8, -30.1, 2.5, 2.5],
        [56.5, -28.9, 2.4, 2.4],
        [61.8, -28.4, 2.3, 2.3],
        [66.2, -28.82, 2.23, 2.23],
      ],
      getElevation,
      materials.c14YardTrack,
      {
        spacing: 0.6,
        crossSegs: 8,
        yOffset: 0.052,
        edgeDrop: 0.028,
        vTile: 4.4,
        clipLine: { ax: 62.02, az: -25.31, nx: 0.90043, nz: 0.43499 },
      }
    )
  );

  // Grass Zone 2A: C-20 terrace front, yard tree & North meadow
  group.add(
    buildCoonsTerrainSheet(
      [[51.40, -38.10], [56.80, -37.20], [61.80, -38.10], [68.60, -38.60], [80.00, -39.00]],
      [[52.50, -32.80], [57.50, -30.60], [63.80, -29.90], [71.50, -30.60], [80.00, -31.80]],
      [[51.40, -38.10], [51.95, -35.40], [52.50, -32.80]],
      [[80.00, -39.00], [80.00, -31.80]],
      16,
      12,
      (u, v, x, z) => {
        let off = 0.054;
        if (u < 0.14) off = Math.min(off, 0.024 + (0.054 - 0.024) * (u / 0.14));
        const dEastOfWall = (x - 62.02) * 0.90043 + (z + 25.31) * 0.43499;
        if (v > 0.84 && dEastOfWall < 0.0) {
          off = Math.min(off, 0.024 + (0.054 - 0.024) * ((1 - v) / 0.16));
        }
        return off;
      },
      getElevation,
      materials.c17MeadowGrass,
      3.2
    )
  );

  // Grass Zone 2B: East pasture East of W_E3 wall & C-14 garage (meets Grass Zone 2A seamlessly)
  group.add(
    buildCoonsTerrainSheet(
      [[64.53, -30.50], [71.50, -31.10], [80.00, -32.30]],
      [[59.70, -20.20], [69.50, -19.80], [80.00, -20.20]],
      [[64.53, -30.50], [62.13, -25.53], [59.70, -20.20]],
      [[80.00, -32.30], [80.00, -20.20]],
      12,
      12,
      (_u, v) => (v < 0.14 ? 0.036 + (0.048 - 0.036) * (v / 0.14) : 0.048),
      getElevation,
      materials.c17MeadowGrass,
      3.2
    )
  );

  // Grass Zone 2C: Narrow wild grass fringe hugging C-14 North stone walls (part1..part4)
  group.add(
    buildCoonsTerrainSheet(
      [[37.30, -28.25], [41.40, -26.90], [43.45, -26.25], [48.45, -24.65]],
      [[36.90, -27.50], [41.66, -25.95], [43.71, -25.28], [48.76, -23.67]],
      [[37.30, -28.25], [36.90, -27.50]],
      [[48.45, -24.65], [48.76, -23.67]],
      14,
      4,
      (_u, v) => 0.022 + 0.036 * v,
      getElevation,
      materials.c17MeadowGrass,
      3.2
    )
  );

  // Subtle rainwater puddle (charco) matching real Street View between C-17 bank and C-14 yard
  const addYardPuddleLayer = (cx, cz, rx, rz, rot, yOff, mat) => {
    const segs = 16;
    const cosR = Math.cos(rot);
    const sinR = Math.sin(rot);
    const verts = [cx, getElevation(cx, cz) + yOff, cz];
    const indices = [];
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const lobe = 1.0 + 0.09 * Math.sin(a * 3 + 0.4) + 0.05 * Math.cos(a * 5 - 0.8);
      const lx = Math.cos(a) * rx * lobe;
      const lz = Math.sin(a) * rz * lobe;
      const wx = cx + lx * cosR - lz * sinR;
      const wz = cz + lx * sinR + lz * cosR;
      verts.push(wx, getElevation(wx, wz) + yOff, wz);
      if (i < segs) {
        indices.push(0, i + 2, i + 1);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  };
  addYardPuddleLayer(
    46.8,
    -32.6,
    1.38,
    0.72,
    -0.18,
    0.053,
    new THREE.MeshStandardMaterial({
      color: 0x554c40,
      roughness: 0.78,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -3,
      polygonOffsetUnits: -3,
      side: THREE.DoubleSide,
    })
  );
  addYardPuddleLayer(
    46.8,
    -32.6,
    1.08,
    0.52,
    -0.18,
    0.058,
    new THREE.MeshStandardMaterial({
      color: 0x8ea2b3,
      roughness: 0.11,
      metalness: 0.34,
      transparent: true,
      opacity: 0.74,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
      side: THREE.DoubleSide,
    })
  );

  // Instanced 3D spring grass tufts (~105 non-blocking tufts around C-20 terrace/tree & C-14 walls)
  const yardTuftPts = [];
  // Cluster 1 (~55 lush tufts): C-20 terrace front, spreading yard tree & North verge of East track
  for (let i = 0; i < 22; i++) {
    const px = 51.8 + yardRng() * 8.7;
    const pz = -37.0 + yardRng() * 2.8;
    yardTuftPts.push({ px, pz, s: 0.48 + yardRng() * 0.32, ry: yardRng() * Math.PI, off: 0.05 });
  }
  for (let i = 0; i < 20; i++) {
    const ang = yardRng() * Math.PI * 2;
    const rad = 1.0 + yardRng() * 3.0;
    const px = 64.5 + Math.cos(ang) * rad;
    const pz = -34.5 + Math.sin(ang) * rad * 0.85;
    yardTuftPts.push({ px, pz, s: 0.50 + yardRng() * 0.36, ry: yardRng() * Math.PI, off: 0.05 });
  }
  for (let i = 0; i < 13; i++) {
    const px = 56.0 + yardRng() * 16.0;
    const pz = -32.5 + yardRng() * 2.0;
    yardTuftPts.push({ px, pz, s: 0.38 + yardRng() * 0.26, ry: yardRng() * Math.PI, off: 0.045 });
  }
  // Cluster 2 (~32 smaller wild tufts): hugging base of C-14 North stone walls (part1..part4)
  for (let i = 0; i < 32; i++) {
    const t = i / 31;
    const bx = 37.4 + (48.5 - 37.4) * t;
    const bz = -27.4 + (-23.9 - -27.4) * t;
    const nOff = 0.15 + yardRng() * 0.50;
    const px = bx - 0.30 * nOff;
    const pz = bz - 0.95 * nOff;
    yardTuftPts.push({ px, pz, s: 0.28 + yardRng() * 0.22, ry: yardRng() * Math.PI, off: 0.045 });
  }
  // Cluster 3 (~18 small edge tufts): C-14 garage North wall base & C-17 bank shoulder (clear of puddle)
  for (let i = 0; i < 10; i++) {
    const t = i / 9;
    const px = 53.0 + (62.0 - 53.0) * t;
    const pz = -27.6 + (-25.7 - -27.6) * t - (0.14 + yardRng() * 0.28);
    yardTuftPts.push({ px, pz, s: 0.28 + yardRng() * 0.20, ry: yardRng() * Math.PI, off: 0.04 });
  }
  for (let i = 0; i < 8; i++) {
    const t = i / 7;
    const px = 44.2 + (46.8 - 44.2) * t + (yardRng() - 0.5) * 0.45;
    const pz = -33.2 + (-36.8 - -33.2) * t + (yardRng() - 0.5) * 0.45;
    if (Math.hypot(px - 46.8, pz - -32.6) < 1.8) continue;
    yardTuftPts.push({ px, pz, s: 0.34 + yardRng() * 0.24, ry: yardRng() * Math.PI, off: 0.042 });
  }

  {
    const gPos = [
      -0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0,
      0, 0, -0.5, 0, 0, 0.5, 0, 1, 0.5, 0, 0, -0.5, 0, 1, 0.5, 0, 1, -0.5,
    ];
    const gUv = [0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1];
    const tuftGeo = new THREE.BufferGeometry();
    tuftGeo.setAttribute('position', new THREE.Float32BufferAttribute(gPos, 3));
    tuftGeo.setAttribute('uv', new THREE.Float32BufferAttribute(gUv, 2));
    tuftGeo.computeVertexNormals();
    const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.c17GrassTuftCard, yardTuftPts.length);
    tuftInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    yardTuftPts.forEach((p, idx) => {
      const py = getElevation(p.px, p.pz) + p.off - 0.03;
      dummy.position.set(p.px, py, p.pz);
      dummy.rotation.set(0, p.ry, 0);
      dummy.scale.set(p.s, p.s * 0.62, p.s);
      dummy.updateMatrix();
      tuftInst.setMatrixAt(idx, dummy.matrix);
      const br = 0.86 + yardRng() * 0.24;
      tint.setRGB(br, br * (0.95 + yardRng() * 0.09), br * 0.88);
      tuftInst.setColorAt(idx, tint);
    });
    tuftInst.instanceMatrix.needsUpdate = true;
    if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
    group.add(tuftInst);
  }

  // =========================================================================
  // 6. NORTHERN ROAD (1C) DRY-STONE WALLS & METAL PARCEL GATES (C-34, C-35, C-45)
  // =========================================================================
  const northWallStoneMat = new THREE.MeshStandardMaterial({
    color: 0xc2bcb0,
    map: materials.c26WallStone.map,
    bumpMap: materials.c26WallStone.bumpMap,
    bumpScale: 0.17,
    roughness: 0.95,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });
  const northWallCapMat = new THREE.MeshStandardMaterial({
    color: 0xa29c90,
    map: materials.c26WallCoping.map,
    bumpMap: materials.c26WallCoping.bumpMap,
    bumpScale: 0.14,
    roughness: 0.93,
    metalness: 0.01,
    side: THREE.DoubleSide,
  });

  // West (Left) side of road 1C: from North of Church crossroads -> C-35 gate -> C-44 SW corner
  const northWestWall1 = [
    [19.0, -112.0],
    [19.2, -116.0],
    [19.6, -121.0],
    [20.8, -125.5],
    [21.7, -128.8],
  ];
  addDryStoneWall(
    group,
    northWestWall1,
    0.92,
    0.92,
    0.44,
    1.5,
    northWallStoneMat,
    northWallCapMat,
    getElevation,
    collisionPolys,
    'NORTH-WALL-W1'
  );
  addNorthParcelMetalGate(group, [21.7, -128.8], [22.1, -133.0], getElevation, materials, collisionPolys, {
    pierAStyle: 'finial',
    pierBStyle: 'flat',
    idPrefix: 'NORTH-GATE-C35',
  });
  const northWestWall2 = [
    [22.1, -133.0],
    [22.1, -136.5],
    [21.0, -142.0],
    [20.0, -148.5],
    [20.2, -152.6],
    [21.8, -155.2],
    [24.07, -155.65],
  ];
  addDryStoneWall(
    group,
    northWestWall2,
    0.90,
    0.88,
    0.44,
    1.6,
    northWallStoneMat,
    northWallCapMat,
    getElevation,
    collisionPolys,
    'NORTH-WALL-W2'
  );

  // East (Right) side of road 1C: from C-31 NW corner -> C-34 gate -> wall -> C-45 gate -> C-45 North corner
  const northEastSpur = [
    [26.2, -107.1],
    [26.2, -109.5],
  ];
  addDryStoneWall(
    group,
    northEastSpur,
    0.84,
    0.96,
    0.44,
    1.5,
    northWallStoneMat,
    northWallCapMat,
    getElevation,
    collisionPolys,
    'NORTH-WALL-E0'
  );
  addNorthParcelMetalGate(group, [26.2, -109.5], [25.1, -114.0], getElevation, materials, collisionPolys, {
    pierAStyle: 'flat',
    pierBStyle: 'ashlar',
    idPrefix: 'NORTH-GATE-C34',
  });
  const northEastWall1 = [
    [25.1, -114.0],
    [24.9, -120.5],
    [27.0, -127.5],
    [27.1, -133.5],
  ];
  addDryStoneWall(
    group,
    northEastWall1,
    0.98,
    1.65,
    0.46,
    2.4,
    northWallStoneMat,
    northWallCapMat,
    getElevation,
    collisionPolys,
    'NORTH-WALL-E1'
  );
  // Subtle weathered rusted-iron vertical fence-post stubs atop northEastWall1 coping (image.png)
  {
    const stubMat = new THREE.MeshStandardMaterial({
      color: 0x6b422a,
      roughness: 0.82,
      metalness: 0.45,
    });
    const stubGeo = new THREE.BoxGeometry(0.032, 0.34, 0.032);
    let wallE1TotalLen = 0;
    for (let i = 0; i < northEastWall1.length - 1; i++) {
      const a = northEastWall1[i];
      const b = northEastWall1[i + 1];
      wallE1TotalLen += Math.hypot(b[0] - a[0], b[1] - a[1]);
    }
    let distAcc = 0;
    let nextStub = 1.6;
    for (let i = 0; i < northEastWall1.length - 1; i++) {
      const a = northEastWall1[i];
      const b = northEastWall1[i + 1];
      const segDx = b[0] - a[0];
      const segDz = b[1] - a[1];
      const segL = Math.hypot(segDx, segDz);
      while (nextStub <= distAcc + segL - 0.8) {
        const f = (nextStub - distAcc) / segL;
        const sx = a[0] + segDx * f;
        const sz = a[1] + segDz * f;
        const hHere = 0.98 + (1.65 - 0.98) * (nextStub / wallE1TotalLen);
        const sy = getElevation(sx, sz) + hHere + 0.06;
        const stub = new THREE.Mesh(stubGeo, stubMat);
        stub.position.set(sx, sy + 0.17, sz);
        stub.castShadow = true;
        group.add(stub);
        nextStub += 2.8;
      }
      distAcc += segL;
    }
  }
  addNorthParcelMetalGate(group, [27.1, -133.5], [26.4, -137.7], getElevation, materials, collisionPolys, {
    pierAStyle: 'flat',
    pierBStyle: 'flat',
    pierAHeight: 1.76,
    idPrefix: 'NORTH-GATE-C45',
  });
  const northEastWall2 = [
    [26.4, -137.7],
    [25.7, -142.2],
    [24.55, -148.0],
    [25.4, -151.3],
    [28.4, -152.0],
    [31.84, -152.06],
  ];
  addDryStoneWall(
    group,
    northEastWall2,
    0.96,
    0.92,
    0.46,
    1.6,
    northWallStoneMat,
    northWallCapMat,
    getElevation,
    collisionPolys,
    'NORTH-WALL-E2'
  );

  // Transverse slotted iron drainage grate (rejilla de desagüe) across the foot of the northern car ramp
  {
    const gAx = 35.72;
    const gAz = -155.85;
    const gBx = 36.12;
    const gBz = -149.85;
    const gDx = gBx - gAx;
    const gDz = gBz - gAz;
    const gLen = Math.hypot(gDx, gDz);
    const gYaw = Math.atan2(gDx, gDz);
    const gMidX = (gAx + gBx) * 0.5;
    const gMidZ = (gAz + gBz) * 0.5;
    const yA = getElevation(gAx, gAz);
    const yB = getElevation(gBx, gBz);
    const gMidY = (yA + yB) * 0.5;
    const gPitch = Math.atan2(yA - yB, gLen);

    const grateGroup = new THREE.Group();
    grateGroup.name = 'north_ramp_drainage_grate';
    grateGroup.position.set(gMidX, gMidY, gMidZ);
    grateGroup.rotation.order = 'YXZ';
    grateGroup.rotation.y = gYaw;
    grateGroup.rotation.x = gPitch;

    const collarMat = new THREE.MeshStandardMaterial({
      color: 0x9e988e,
      roughness: 0.90,
      metalness: 0.02,
      polygonOffset: true,
      polygonOffsetFactor: -5,
      polygonOffsetUnits: -5,
    });
    const troughMat = new THREE.MeshStandardMaterial({
      color: 0x16181a,
      roughness: 0.96,
      metalness: 0.10,
      polygonOffset: true,
      polygonOffsetFactor: -6,
      polygonOffsetUnits: -6,
    });
    const ironGrateMat = new THREE.MeshStandardMaterial({
      color: 0x62686e,
      roughness: 0.42,
      metalness: 0.55,
      polygonOffset: true,
      polygonOffsetFactor: -7,
      polygonOffsetUnits: -7,
    });

    // Concrete/stone collar frame (top at +0.076m)
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.036, gLen), collarMat);
    collar.position.set(0, 0.058, 0);
    collar.receiveShadow = true;
    grateGroup.add(collar);

    // Dark recessed drainage trough (top at +0.080m)
    const trough = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, gLen - 0.08), troughMat);
    trough.position.set(0, 0.066, 0);
    grateGroup.add(trough);

    // Two slim longitudinal galvanized steel edge rails (top at +0.088m)
    const railGeo = new THREE.BoxGeometry(0.024, 0.018, gLen - 0.06);
    for (const rx of [-0.108, 0.108]) {
      const rail = new THREE.Mesh(railGeo, ironGrateMat);
      rail.position.set(rx, 0.079, 0);
      rail.receiveShadow = true;
      grateGroup.add(rail);
    }

    // Transverse slotted galvanized steel grate bars spaced every 0.082m (top at +0.088m)
    const slatSpacing = 0.082;
    const usableLen = gLen - 0.14;
    const slatCount = Math.floor(usableLen / slatSpacing);
    const slatGeo = new THREE.BoxGeometry(0.21, 0.018, 0.032);
    const slats = new THREE.InstancedMesh(slatGeo, ironGrateMat, slatCount + 1);
    slats.receiveShadow = true;
    const dummy = new THREE.Object3D();
    for (let i = 0; i <= slatCount; i++) {
      const zLoc = -usableLen * 0.5 + (i / slatCount) * usableLen;
      dummy.position.set(0, 0.079, zLoc);
      dummy.updateMatrix();
      slats.setMatrixAt(i, dummy.matrix);
    }
    slats.instanceMatrix.needsUpdate = true;
    grateGroup.add(slats);

    group.add(grateGroup);
  }

  return { group, interactiveGates };
}
