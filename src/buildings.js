import * as THREE from 'three';
import { createRoofMaterial } from './textures.js';
import { hasCustomHouseModel, buildCustomHouse } from './houses/index.js';

function polyAreaAbs(ring) {
  let a = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, z1] = ring[i];
    const [x2, z2] = ring[(i + 1) % ring.length];
    a += x1 * z2 - x2 * z1;
  }
  return Math.abs(a) * 0.5;
}

function pointInRing(px, pz, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, zi] = ring[i];
    const [xj, zj] = ring[j];
    const hit = zi > pz !== zj > pz && px < ((xj - xi) * (pz - zi)) / (zj - zi || 1e-12) + xi;
    if (hit) inside = !inside;
  }
  return inside;
}

function distToSegment(px, pz, ax, az, bx, bz) {
  const dx = bx - ax;
  const dz = bz - az;
  const len2 = dx * dx + dz * dz;
  if (len2 < 1e-9) return Math.hypot(px - ax, pz - az);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / len2));
  return Math.hypot(px - (ax + t * dx), pz - (az + t * dz));
}

/**
 * Computes oriented bounding box aligned with the polygon's longest edge.
 */
function computeOBB(ring) {
  let bestLen = -1;
  let ax = 1;
  let az = 0;
  for (let i = 0; i < ring.length; i++) {
    const [x1, z1] = ring[i];
    const [x2, z2] = ring[(i + 1) % ring.length];
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    if (len > bestLen) {
      bestLen = len;
      ax = dx / len;
      az = dz / len;
    }
  }
  // Perpendicular axis
  const bx = -az;
  const bz = ax;

  let minU = Infinity,
    maxU = -Infinity,
    minV = Infinity,
    maxV = -Infinity;
  for (const [x, z] of ring) {
    const u = x * ax + z * az;
    const v = x * bx + z * bz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const lenU = maxU - minU;
  const lenV = maxV - minV;
  const cx = ((minU + maxU) * 0.5) * ax + ((minV + maxV) * 0.5) * bx;
  const cz = ((minU + maxU) * 0.5) * az + ((minV + maxV) * 0.5) * bz;

  // Ensure U is the long axis (ridge direction)
  if (lenV > lenU) {
    return {
      cx,
      cz,
      ux: bx,
      uz: bz,
      vx: -ax,
      vz: -az,
      lenU: lenV,
      lenV: lenU,
      area: lenU * lenV,
    };
  }
  return {
    cx,
    cz,
    ux: ax,
    uz: az,
    vx: bx,
    vz: bz,
    lenU,
    lenV,
    area: lenU * lenV,
  };
}

/**
 * Creates a single vertical wall quad facing outward along (nx, 0, nz),
 * with exact metric UVs (u = width / tileSize, v = height / tileSize).
 */
function buildWallQuad(p1, p2, baseY, topY, tileMeters = 3.5, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const h = topY - baseY;

  // Winding check: ring is CCW in (x, z) when area = sum(x1*z2 - x2*z1) > 0.
  // In Three.js right-handed (x, y, z) where +Y is up, outward normal for edge (x1,z1)->(x2,z2) is (dz, 0, -dx)
  // because crossing (dx,0,dz) with (0,1,0) gives (-dz,0,dx) -> inward; wait:
  // (p2-p1) x (0,1,0) = (-dz, 0, dx). For CCW in math (X right, Z down), check square:
  // (0,0)->(1,0)->(1,1)->(0,1): area = (0-0)+(1-0)+(1-0)+(0-0) = +2.
  // Edge (0,0)->(1,0): dx=+1, dz=0. Outward is (0, 0, -1) = (dz, 0, -dx)!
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
  // When looking from outside (+n), p2 is viewer's LEFT (u=0) and p1 is viewer's RIGHT (u=1)
  const uvs = fullUV
    ? new Float32Array([
        1, 0,
        1, 1,
        0, 1,
        1, 0,
        0, 1,
        0, 0,
      ])
    : new Float32Array([
        0, 0,
        0, maxV,
        maxU, maxV,
        0, 0,
        maxU, maxV,
        maxU, 0,
      ]);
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
 * Builds a pitched gable roof along the OBB ridge axis (ux, uz), with overhanging eaves,
 * closed stone gable end triangles, optional timber fascia, and optional Sobrarbe stone chimney.
 */
function addGableRoof(group, obb, eaveY, pitchSlope, roofMat, gableMat, materials, addChimney) {
  const eave = 0.42;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeH = Math.min(3.4, Math.max(1.25, obb.lenV * 0.5 * pitchSlope));

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  // 4 eave corners + 2 ridge ends
  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.16);
  const a1 = pt(+halfL, -halfW, eaveY - 0.16);
  const b0 = pt(-halfL, +halfW, eaveY - 0.16);
  const b1 = pt(+halfL, +halfW, eaveY - 0.16);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.16);
  const roofU = (halfL * 2) / 3.2;
  const roofV = slopeLen / 2.6;

  // Two roof planes (double-sided for clean underside eave)
  const roofGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    // Slope A (-v)
    ...a0, ...a1, ...r1,
    ...a0, ...r1, ...r0,
    // Slope B (+v)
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
  const roofMesh = new THREE.Mesh(roofGeo, roofMat);
  roofMesh.material.side = THREE.DoubleSide;
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Subtle dark timber ridge beam cap
  const ridgeGeo = new THREE.CylinderGeometry(0.11, 0.11, halfL * 2 + 0.12, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, materials.darkTimber);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.04, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // Closed stone gable triangles (inset inside eaves to align with walls)
  const gL = obb.lenU * 0.5 - 0.02;
  const gW = obb.lenV * 0.5;
  const g0L = pt(-gL, -gW, eaveY);
  const g0R = pt(-gL, +gW, eaveY);
  const g0T = pt(-gL, 0, eaveY + ridgeH);
  const g1L = pt(+gL, +gW, eaveY);
  const g1R = pt(+gL, -gW, eaveY);
  const g1T = pt(+gL, 0, eaveY + ridgeH);

  const gGeo = new THREE.BufferGeometry();
  const gPos = new Float32Array([
    ...g0R, ...g0L, ...g0T,
    ...g1R, ...g1L, ...g1T,
  ]);
  const gUv = new Float32Array([
    0, 0, gW * 2 / 3.5, 0, gW / 3.5, ridgeH / 3.5,
    0, 0, gW * 2 / 3.5, 0, gW / 3.5, ridgeH / 3.5,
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

  // Traditional Sobrarbe cylindrical/conical stone chimney (espantabrujas)
  if (addChimney) {
    const chPos = pt(obb.lenU * 0.22, obb.lenV * 0.16, eaveY + ridgeH * 0.65);
    const chGroup = new THREE.Group();
    chGroup.position.set(chPos[0], chPos[1], chPos[2]);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.48, 2.25, 10),
      materials.lintelStone
    );
    shaft.position.y = 0.9;
    shaft.castShadow = true;
    chGroup.add(shaft);

    const cap = new THREE.Mesh(
      new THREE.ConeGeometry(0.62, 0.72, 10),
      roofMat
    );
    cap.position.y = 2.3;
    cap.castShadow = true;
    chGroup.add(cap);

    // Tiny espantabrujas finial stone
    const finial = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 7, 7),
      materials.lintelStone
    );
    finial.position.y = 2.7;
    chGroup.add(finial);

    group.add(chGroup);
  }
}

/**
 * Builds a clean flat/stepped extruded slate roof cap for complex L-shaped or holed footprints.
 */
function addComplexRoofCap(group, exterior, holes, topY, roofMat, materials) {
  const shape = new THREE.Shape();
  exterior.forEach(([x, z], idx) => {
    // Shape uses (x, y); after rotateX(-PI/2) shape +y becomes -z, so map y = -z
    if (idx === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();

  for (const h of holes) {
    const path = new THREE.Path();
    h.forEach(([x, z], idx) => {
      if (idx === 0) path.moveTo(x, -z);
      else path.lineTo(x, -z);
    });
    path.closePath();
    shape.holes.push(path);
  }

  const extrudeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelThickness: 0.14,
    bevelSize: 0.28,
    bevelSegments: 2,
  });
  extrudeGeo.rotateX(-Math.PI / 2);
  // Adjust UVs to world meters so slate tiles scale realistically
  const pos = extrudeGeo.attributes.position;
  const uv = extrudeGeo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / 3.4, pos.getZ(i) / 3.4);
  }
  uv.needsUpdate = true;

  const mesh = new THREE.Mesh(extrudeGeo, roofMat);
  mesh.position.y = topY - 0.04;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);

  // Subtle dark timber cornice ring trim
  const trimGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.18,
    bevelSegments: 1,
  });
  trimGeo.rotateX(-Math.PI / 2);
  const trimMesh = new THREE.Mesh(trimGeo, materials.darkTimber);
  trimMesh.position.y = topY - 0.14;
  group.add(trimMesh);
}

/**
 * Adds recessed Pyrenean doorway, stone lintel windows with shutters, and optional balcony to an edge.
 */
function decorateFacade(group, p1, p2, localGroundY, wallTopY, floors, isMain, materials, shutterMat, isChurch) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 3.4) return;

  // Outward normal for CCW ring in XZ
  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);

  const makeSlot = (t, y, depthOffset = 0.05) => {
    const px = x1 + dx * t + nx * depthOffset;
    const pz = z1 + dz * t + nz * depthOffset;
    const holder = new THREE.Group();
    holder.position.set(px, y, pz);
    holder.rotation.y = yaw;
    return holder;
  };

  // Arched stone entrance portal (arco de medio punto) on main street facade
  if (isMain) {
    const doorHolder = makeSlot(0.5, localGroundY, 0.04);
    const doorW = isChurch ? 1.85 : 1.15;
    const doorH = isChurch ? 2.75 : 2.15;

    // Stone surround jambs
    const surroundW = doorW + 0.44;
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(surroundW, doorH + 0.18, 0.24),
      materials.lintelStone
    );
    frame.position.set(0, (doorH + 0.18) * 0.5 - 0.15, 0.04);
    doorHolder.add(frame);

    // Semi-circular stone arch top
    const arch = new THREE.Mesh(
      new THREE.CylinderGeometry(surroundW * 0.5, surroundW * 0.5, 0.24, 14, 1, false, 0, Math.PI),
      materials.lintelStone
    );
    arch.rotation.z = Math.PI / 2;
    arch.rotation.x = Math.PI / 2;
    arch.position.set(0, doorH - 0.02, 0.04);
    doorHolder.add(arch);

    // Dark oak door panel
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(doorW, doorH - 0.05, 0.08),
      materials.oakDoor
    );
    panel.position.set(0, (doorH - 0.05) * 0.5 - 0.15, 0.15);
    doorHolder.add(panel);

    // Arched door top
    const topPanel = new THREE.Mesh(
      new THREE.CylinderGeometry(doorW * 0.5, doorW * 0.5, 0.08, 12, 1, false, 0, Math.PI),
      materials.oakDoor
    );
    topPanel.rotation.z = Math.PI / 2;
    topPanel.rotation.x = Math.PI / 2;
    topPanel.position.set(0, doorH - 0.16, 0.15);
    doorHolder.add(topPanel);

    group.add(doorHolder);
  }

  // Windows on upper floors (and ground floor on long non-door facades)
  if (isChurch || floors < 1) return;

  const numCols = Math.max(1, Math.min(4, Math.floor((len - 1.4) / 3.4)));
  const maxFloorToDecorate = Math.min(floors, 4);
  for (let f = 1; f < maxFloorToDecorate; f++) {
    const wy = localGroundY + f * 2.85 + 0.55;
    if (wy + 0.85 > wallTopY) continue;

    for (let c = 0; c < numCols; c++) {
      const t = (c + 1) / (numCols + 1);
      const winH = makeSlot(t, wy, 0.04);

      const ww = 0.82;
      const wh = 1.18;

      // Stone sill & lintel
      const sill = new THREE.Mesh(
        new THREE.BoxGeometry(ww + 0.24, 0.12, 0.24),
        materials.lintelStone
      );
      sill.position.set(0, -wh * 0.5 - 0.04, 0.08);
      winH.add(sill);

      const lintel = new THREE.Mesh(
        new THREE.BoxGeometry(ww + 0.28, 0.16, 0.20),
        materials.lintelStone
      );
      lintel.position.set(0, wh * 0.5 + 0.06, 0.05);
      winH.add(lintel);

      // Glass
      const glass = new THREE.Mesh(new THREE.BoxGeometry(ww, wh, 0.06), materials.darkGlass);
      glass.position.set(0, 0, 0.03);
      winH.add(glass);

      // Timber mullions
      const mullionV = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, wh, 0.09),
        materials.darkTimber
      );
      mullionV.position.set(0, 0, 0.05);
      winH.add(mullionV);
      const mullionH = new THREE.Mesh(
        new THREE.BoxGeometry(ww, 0.05, 0.09),
        materials.darkTimber
      );
      mullionH.position.set(0, 0.12, 0.05);
      winH.add(mullionH);

      // Pyrenean wooden shutters
      const shutterW = 0.32;
      const leftSh = new THREE.Mesh(new THREE.BoxGeometry(shutterW, wh - 0.04, 0.05), shutterMat);
      leftSh.position.set(-ww * 0.5 - shutterW * 0.5 - 0.02, 0, 0.07);
      winH.add(leftSh);
      const rightSh = new THREE.Mesh(new THREE.BoxGeometry(shutterW, wh - 0.04, 0.05), shutterMat);
      rightSh.position.set(ww * 0.5 + shutterW * 0.5 + 0.02, 0, 0.07);
      winH.add(rightSh);

      // Wrought-iron balcony on center window of main street facade (2nd floor)
      if (isMain && f === 1 && c === Math.floor(numCols / 2)) {
        const deck = new THREE.Mesh(
          new THREE.BoxGeometry(1.7, 0.1, 0.65),
          materials.lintelStone
        );
        deck.position.set(0, -wh * 0.5 - 0.08, 0.32);
        winH.add(deck);

        const topRail = new THREE.Mesh(
          new THREE.BoxGeometry(1.7, 0.05, 0.05),
          materials.iron
        );
        topRail.position.set(0, -wh * 0.5 + 0.78, 0.6);
        winH.add(topRail);

        for (let b = -3; b <= 3; b++) {
          const bar = new THREE.Mesh(
            new THREE.BoxGeometry(0.035, 0.86, 0.035),
            materials.iron
          );
          bar.position.set(b * 0.25, -wh * 0.5 + 0.35, 0.6);
          winH.add(bar);
        }
        const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.6), materials.iron);
        sideL.position.set(-0.83, -wh * 0.5 + 0.78, 0.32);
        winH.add(sideL);
        const sideR = sideL.clone();
        sideR.position.x = 0.83;
        winH.add(sideR);
      }

      group.add(winH);
    }
  }
}

/**
 * Adds a square Sobrarbe stone bell tower on the west/entrance side of Iglesia de la Asunción.
 */
function addChurchBellTower(group, obb, avgGroundY, materials) {
  const towerW = 4.3;
  const towerH = 13.8;
  const tx = obb.cx - obb.ux * (obb.lenU * 0.42);
  const tz = obb.cz - obb.uz * (obb.lenU * 0.42);

  const towerGroup = new THREE.Group();
  towerGroup.position.set(tx, avgGroundY - 2.0, tz);
  towerGroup.rotation.y = Math.atan2(-obb.uz, obb.ux);

  const stoneMat = materials.churchStone.map.clone();
  const stoneBump = materials.churchStone.bumpMap.clone();
  stoneMat.repeat.set(1.3, 4.0);
  stoneBump.repeat.set(1.3, 4.0);
  stoneMat.needsUpdate = true;
  stoneBump.needsUpdate = true;
  const tMat = new THREE.MeshStandardMaterial({
    map: stoneMat,
    bumpMap: stoneBump,
    bumpScale: 0.09,
    roughness: 0.9,
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(towerW, towerH + 2.0, towerW), tMat);
  body.position.y = (towerH + 2.0) * 0.5;
  body.castShadow = true;
  body.receiveShadow = true;
  towerGroup.add(body);

  // Subtle horizontal stone string course below belfry
  const course = new THREE.Mesh(
    new THREE.BoxGeometry(towerW + 0.32, 0.28, towerW + 0.32),
    materials.lintelStone
  );
  course.position.y = towerH - 1.15;
  towerGroup.add(course);

  // Twin arched dark belfry openings on all 4 sides
  const belfryY = towerH + 0.25;
  for (let side = 0; side < 4; side++) {
    const face = new THREE.Group();
    face.rotation.y = (side * Math.PI) / 2;
    for (const off of [-0.82, 0.82]) {
      const opening = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 1.55, 0.14),
        materials.belfryDark
      );
      opening.position.set(off, belfryY, towerW * 0.5 + 0.02);
      face.add(opening);

      const arch = new THREE.Mesh(
        new THREE.CylinderGeometry(0.46, 0.46, 0.14, 10, 1, false, 0, Math.PI),
        materials.belfryDark
      );
      arch.rotation.z = Math.PI / 2;
      arch.rotation.x = Math.PI / 2;
      arch.position.set(off, belfryY + 0.77, towerW * 0.5 + 0.02);
      face.add(arch);
    }
    towerGroup.add(face);
  }

  // Pyramid slate spire sitting cleanly on top of tower body (y = towerH + 2.0)
  const spireMat = createRoofMaterial(materials.roofs[0], 2.0, 2.0);
  const spire = new THREE.Mesh(new THREE.ConeGeometry(towerW * 0.79, 4.4, 4), spireMat);
  spire.rotation.y = Math.PI / 4;
  spire.position.y = towerH + 2.0 + 2.2 - 0.12;
  spire.castShadow = true;
  towerGroup.add(spire);

  // Wrought-iron cross
  const crossV = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.65, 0.11), materials.iron);
  crossV.position.y = towerH + 2.0 + 4.4 + 0.45;
  towerGroup.add(crossV);
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.11, 0.11), materials.iron);
  crossH.position.y = towerH + 2.0 + 4.4 + 0.8;
  towerGroup.add(crossH);

  group.add(towerGroup);
}

/**
 * Generates all Catastro buildings on the real terrain and returns lookup + collision polygons.
 */
export function buildVillageBuildings(scene, villageData, getElevation, materials) {
  const buildingsGroup = new THREE.Group();
  buildingsGroup.name = 'village_buildings';
  scene.add(buildingsGroup);

  const buildingsMap = new Map();
  const clickableMeshes = [];
  const collisionPolys = [];
  const walkSurfaces = [];
  const lanternRefs = [];

  for (const b of villageData.buildings) {
    const group = new THREE.Group();
    group.name = `building_${b.id}`;
    group.userData = { buildingId: b.id };

    let mainFacadeInfo = null;
    let wallsMap = new Map();
    let buildingMaxY = -Infinity;
    let customStyleLabel = null;
    let customFocus = null;

    if (hasCustomHouseModel(b)) {
      const customRes = buildCustomHouse(group, b, getElevation, materials, clickableMeshes, collisionPolys);
      wallsMap = customRes.walls;
      mainFacadeInfo = customRes.mainFacade;
      buildingMaxY = customRes.buildingMaxY;
      customStyleLabel = customRes.customStyleLabel;
      customFocus = customRes.customFocus || null;
      if (customRes.lanternRef) lanternRefs.push(customRes.lanternRef);
      if (customRes.lanternRefs) lanternRefs.push(...customRes.lanternRefs);
      if (customRes.walkSurfaces) walkSurfaces.push(...customRes.walkSurfaces);
    } else {
      const stonePair = b.isChurch ? materials.churchStone : materials.stones[b.stoneVariant % materials.stones.length];
      const roofPair = materials.roofs[b.roofVariant % materials.roofs.length];
      const shutterMat = materials.shutterColors[b.stoneVariant % materials.shutterColors.length];

      // Pick tallest/largest part as the main building part for facade photo targeting & chimney
      const mainPart = [...b.parts].sort((pA, pB) => {
        if (b.isChurch) return pB.area - pA.area;
        const scoreA = pA.floors * 100 + pA.area;
        const scoreB = pB.floors * 100 + pB.area;
        return scoreB - scoreA;
      })[0];

      for (const part of b.parts) {
        const ext = part.exterior;
        if (!ext || ext.length < 3) continue;

        const elevs = ext.map(([x, z]) => getElevation(x, z));
        const minGroundY = Math.min(...elevs);
        const maxGroundY = Math.max(...elevs);
        const avgGroundY = elevs.reduce((s, v) => s + v, 0) / elevs.length;

        // Solid foundation skirt buried into the slope so zero corners float
        const baseY = minGroundY - 3.6;

        let wallTopY;
        let hasRoof = true;
        if (b.isChurch) {
          wallTopY = avgGroundY + 6.8;
        } else if (part.floors === 0) {
          wallTopY = maxGroundY + 1.35;
          hasRoof = false;
        } else if (b.condition === 'declined') {
          wallTopY = avgGroundY + Math.max(2.1, part.floors * 2.05);
          hasRoof = false;
        } else {
          const floorH = b.use === '2_agriculture' || b.use === '3_industrial' ? 2.65 : 2.95;
          wallTopY = maxGroundY + 0.4 + part.floors * floorH;
        }

        if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

        // Register collision polygon for solid wall response
        collisionPolys.push({
          buildingId: b.id,
          exterior: ext,
          holes: part.holes || [],
          minX: Math.min(...ext.map((p) => p[0])),
          maxX: Math.max(...ext.map((p) => p[0])),
          minZ: Math.min(...ext.map((p) => p[1])),
          maxZ: Math.max(...ext.map((p) => p[1])),
          jumpable: part.floors === 0,
        });

        // Find which edge is the default main street-facing facade of this building
        let mainEdgeIdx = -1;
        if (part === mainPart && part.floors >= 1 && b.condition !== 'declined') {
          if (b.entrance) {
            let bestDist = Infinity;
            for (let i = 0; i < ext.length; i++) {
              const p1 = ext[i];
              const p2 = ext[(i + 1) % ext.length];
              const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
              if (edgeLen < 2.2) continue;
              const d = distToSegment(b.entrance[0], b.entrance[1], p1[0], p1[1], p2[0], p2[1]);
              if (d < bestDist) {
                bestDist = d;
                mainEdgeIdx = i;
              }
            }
          }
          if (mainEdgeIdx === -1) {
            let bestLen = -1;
            for (let i = 0; i < ext.length; i++) {
              const p1 = ext[i];
              const p2 = ext[(i + 1) % ext.length];
              const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
              if (edgeLen > bestLen) {
                bestLen = edgeLen;
                mainEdgeIdx = i;
              }
            }
          }
        }

        const defaultWallMat = new THREE.MeshStandardMaterial({
          map: stonePair.map,
          bumpMap: stonePair.bumpMap,
          bumpScale: 0.08,
          roughness: 0.92,
          metalness: 0.02,
        });

        // Build explicit wall quads for every exterior edge with per-wall photo overlay
        for (let i = 0; i < ext.length; i++) {
          const p1 = ext[i];
          const p2 = ext[(i + 1) % ext.length];
          const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
          if (edgeLen < 0.05) continue;

          const isMainEdge = i === mainEdgeIdx;
          const wallKey = `${part.id}_e${i}`;
          const nx = (p2[1] - p1[1]) / edgeLen;
          const nz = -(p2[0] - p1[0]) / edgeLen;
          const midX = (p1[0] + p2[0]) * 0.5;
          const midZ = (p1[1] + p2[1]) * 0.5;
          const midGroundY = getElevation(midX, midZ);

          const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.5, false);
          const mesh = new THREE.Mesh(wGeo, defaultWallMat);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          mesh.userData = {
            buildingId: b.id,
            wallKey,
            isMainFacade: isMainEdge,
          };
          group.add(mesh);
          clickableMeshes.push(mesh);

          // Per-wall photo overlay mesh (hidden until user previews a photo on this specific wall)
          const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.5, true);
          const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
          photoOverlay.position.set(nx * 0.035, 0, nz * 0.035);
          photoOverlay.visible = false;
          photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
          group.add(photoOverlay);

          // Architectural doors, windows, shutters, balcony
          const decGroup = new THREE.Group();
          decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMainEdge };
          if (part.floors >= 1 && b.condition !== 'declined' && edgeLen >= 3.4) {
            const eGroundY = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
            decorateFacade(
              decGroup,
              p1,
              p2,
              eGroundY,
              wallTopY,
              part.floors,
              isMainEdge,
              materials,
              shutterMat,
              b.isChurch
            );
          }
          group.add(decGroup);

          const wallInfo = {
            wallKey,
            label: isMainEdge
              ? `Fachada principal · ${getCardinalLabel(nx, nz, edgeLen)}`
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
          wallsMap.set(wallKey, wallInfo);
          if (isMainEdge) mainFacadeInfo = wallInfo;
        }

        // Build interior courtyard hole walls (if any)
        for (const hole of part.holes || []) {
          for (let i = 0; i < hole.length; i++) {
            const p1 = hole[i];
            const p2 = hole[(i + 1) % hole.length];
            if (Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) < 0.05) continue;
            const hGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.5, false);
            const hMesh = new THREE.Mesh(hGeo, defaultWallMat);
            hMesh.castShadow = true;
            hMesh.receiveShadow = true;
            hMesh.userData = { buildingId: b.id };
            group.add(hMesh);
            clickableMeshes.push(hMesh);
          }
        }

        // Roofs
        if (hasRoof) {
          const obb = computeOBB(ext);
          const area = polyAreaAbs(ext);
          const rectangularity = obb.area > 0 ? area / obb.area : 0;
          const roofMat = createRoofMaterial(roofPair, 1.0, 1.0);

          if ((!part.holes || part.holes.length === 0) && rectangularity > 0.72) {
            const pitch = b.isChurch ? 0.62 : 0.44;
            const chimney = !b.isChurch && part === mainPart && b.use === '1_residential';
            addGableRoof(group, obb, wallTopY, pitch, roofMat, defaultWallMat, materials, chimney);
          } else {
            addComplexRoofCap(group, ext, part.holes || [], wallTopY, roofMat, materials);
          }

          // Add iconic bell tower to Iglesia de la Asunción
          if (b.isChurch && part === mainPart) {
            addChurchBellTower(group, obb, avgGroundY, materials);
          }
        } else {
          // Low courtyard walls or ruins get a clean flat stone top cap
          const capShape = new THREE.Shape();
          ext.forEach(([x, z], idx) => {
            if (idx === 0) capShape.moveTo(x, -z);
            else capShape.lineTo(x, -z);
          });
          capShape.closePath();
          const capGeo = new THREE.ShapeGeometry(capShape);
          capGeo.rotateX(-Math.PI / 2);
          const capMesh = new THREE.Mesh(capGeo, materials.lintelStone);
          capMesh.position.y = wallTopY + 0.02;
          capMesh.receiveShadow = true;
          group.add(capMesh);
        }
      }
    }

    // Clean rectangular outline highlight (no diagonal triangulation clutter)
    const box = new THREE.Box3().setFromObject(group);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const edgesGeo = new THREE.EdgesGeometry(
      new THREE.BoxGeometry(size.x + 0.65, size.y + 0.65, size.z + 0.65)
    );
    const hlMesh = new THREE.LineSegments(edgesGeo, materials.highlightLineMat);
    hlMesh.position.copy(center);
    hlMesh.visible = false;
    scene.add(hlMesh);

    buildingsGroup.add(group);
    buildingsMap.set(b.id, {
      data: b,
      group,
      highlightMesh: hlMesh,
      walls: wallsMap,
      mainFacade: mainFacadeInfo,
      customStyleLabel,
      customFocus,
      centerX: center.x,
      centerZ: center.z,
      topY: buildingMaxY,
    });
  }

  return {
    buildingsGroup,
    buildingsMap,
    clickableMeshes,
    collisionPolys,
    walkSurfaces,
    getSurfaceElevation(px, pz, refGroundY = null) {
      const baseY = getElevation(px, pz);
      if (walkSurfaces.length === 0) return baseY;
      let bestY = baseY;
      for (const s of walkSurfaces) {
        if (refGroundY === null && !s.alwaysSnap) continue;
        if (px < s.minX || px > s.maxX || pz < s.minZ || pz > s.maxZ) continue;
        if (!pointInRing(px, pz, s.ring)) continue;
        const sy = s.heightAt(px, pz);
        if ((s.alwaysSnap || sy <= refGroundY + 0.78) && sy > bestY) {
          bestY = sy;
        }
      }
      return bestY;
    },
    setLanternGlow(intensity) {
      for (const ref of lanternRefs) {
        ref.glassMat.emissiveIntensity = 0.18 + intensity * 2.4;
        ref.light.intensity = intensity * 12.0;
      }
    },
    isBlocked(px, pz, radius = 0.65, options = null) {
      const ignoreJumpable = Boolean(options && options.ignoreJumpable);
      const refGroundY = options && options.refGroundY !== undefined ? options.refGroundY : null;
      for (const poly of collisionPolys) {
        if (poly.disabled) continue;
        if (ignoreJumpable && poly.jumpable) continue;
        if (refGroundY !== null && poly.maxY !== undefined) {
          const limY = typeof poly.maxY === 'function' ? poly.maxY(px, pz) : poly.maxY;
          if (refGroundY >= limY) continue;
        }
        const effR =
          refGroundY !== null && poly.maxRadius !== undefined
            ? Math.min(radius, poly.maxRadius)
            : radius;
        if (
          px < poly.minX - effR ||
          px > poly.maxX + effR ||
          pz < poly.minZ - effR ||
          pz > poly.maxZ + effR
        ) {
          continue;
        }
        if (pointInRing(px, pz, poly.exterior)) {
          let inHole = false;
          for (const h of poly.holes) {
            if (pointInRing(px, pz, h)) {
              inHole = true;
              break;
            }
          }
          if (!inHole) return true;
        }
        for (let i = 0; i < poly.exterior.length; i++) {
          const a = poly.exterior[i];
          const b = poly.exterior[(i + 1) % poly.exterior.length];
          if (distToSegment(px, pz, a[0], a[1], b[0], b[1]) < effR) {
            return true;
          }
        }
      }
      return false;
    },
  };
}
