import * as THREE from 'three';
import { isInsideForageField } from './fields.js';
import { isInsideRioAraChannel } from './river_course.js';
import { isOnEastRoad, buildEastRoadWoodland } from './east_road.js';
import { isOnCaminoSanVicente } from './camino_san_vicente.js';
import { isInBarranco } from './barranco.js';
import { isOnSouthPaths } from './south_paths.js';

function mergeBufferGeometries(geos) {
  let totalVerts = 0;
  for (const g of geos) {
    const ng = g.index ? g.toNonIndexed() : g;
    totalVerts += ng.attributes.position.count;
  }
  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  let offset = 0;
  for (const g of geos) {
    const ng = g.index ? g.toNonIndexed() : g;
    if (!ng.attributes.normal) ng.computeVertexNormals();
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

/**
 * Populates real PNOA-sampled forest canopy trees (Scots pine & Pyrenean oak),
 * plus rustic streetlamps along the main village corridor and an entrance signpost.
 */
export function buildVegetationAndProps(scene, villageData, getElevation, isBlocked) {
  const group = new THREE.Group();
  group.name = 'vegetation_and_props';
  scene.add(group);

  const distToNorthPaseo = (px, pz) => {
    const ax = 44.4;
    const az = -167.8;
    const dx = 103.0 - ax;
    const dz = -268.2 - az;
    const l2 = dx * dx + dz * dz;
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2));
    return Math.hypot(px - (ax + dx * t), pz - (az + dz * t));
  };

  const trees = (villageData.trees || []).filter(
    (t) =>
      Math.hypot(t.x - 71.5, t.z - 3.5) >= 10.5 &&
      !(t.x >= -55 && t.x <= -24 && t.z >= -10 && t.z <= 16) &&
      Math.hypot(t.x + 24.6, t.z - 77.5) >= 3.5 &&
      Math.hypot(t.x + 62.3, t.z - 110.7) >= 13.0 &&
      Math.hypot(t.x + 59.2, t.z - 96.6) >= 2.0 &&
      !(t.x >= -340 && t.x <= 60 && t.z <= -438) &&
      !(t.x >= -260 && t.x <= -95 && t.z >= -445 && t.z <= -388) &&
      !(t.x >= 46 && t.x <= 102 && t.z >= -292 && t.z <= -231) &&
      distToNorthPaseo(t.x, t.z) >= 4.2 &&
      !isInsideForageField(t.x, t.z) &&
      !isInsideRioAraChannel(t.x, t.z, 2.0) &&
      !isOnEastRoad(t.x, t.z, 3.0) &&
      !isOnCaminoSanVicente(t.x, t.z, 2.5) &&
      !isInBarranco(t.x, t.z, 0.8) &&
      !isOnSouthPaths(t.x, t.z, 2.6, 1.8)
  );
  const pines = trees.filter((t) => t.t === 0);
  const oaks = trees.filter((t) => t.t !== 0);

  // 1. Scots Pine (InstancedMesh: trunk + tiered foliage cones)
  if (pines.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.34, 4.2, 6);
    trunkGeo.translate(0, 2.1, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3e2c, roughness: 0.95 });

    const c1 = new THREE.ConeGeometry(2.3, 3.6, 7);
    c1.translate(0, 4.2, 0);
    const c2 = new THREE.ConeGeometry(1.85, 3.3, 7);
    c2.translate(0, 6.2, 0);
    const c3 = new THREE.ConeGeometry(1.25, 2.8, 7);
    c3.translate(0, 8.0, 0);
    const crownGeo = mergeBufferGeometries([c1, c2, c3]);
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0x2f4b32,
      roughness: 0.9,
      flatShading: true,
    });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, pines.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, pines.length);
    trunkInst.castShadow = false;
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    pines.forEach((t, i) => {
      const y = getElevation(t.x, t.z) - 0.35;
      dummy.position.set(t.x, y, t.z);
      dummy.rotation.set(0, t.r || 0, 0);
      dummy.scale.set(t.s * 0.95, t.s * 1.12, t.s * 0.95);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);
      crownInst.setMatrixAt(i, dummy.matrix);

      const shade = 0.85 + ((i * 37) % 100) / 300;
      color.setRGB(0.18 * shade, 0.30 * shade, 0.19 * shade);
      crownInst.setColorAt(i, color);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    group.add(trunkInst);
    group.add(crownInst);
  }

  // 2. Pyrenean Oak / Quejigo (InstancedMesh: trunk + clustered rounded crown)
  if (oaks.length > 0) {
    const trunkGeo = new THREE.CylinderGeometry(0.18, 0.32, 3.0, 6);
    trunkGeo.translate(0, 1.5, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4f3e2e, roughness: 0.96 });

    const b1 = new THREE.DodecahedronGeometry(2.2, 0);
    b1.translate(0, 4.2, 0);
    const b2 = new THREE.DodecahedronGeometry(1.55, 0);
    b2.translate(1.1, 3.8, 0.4);
    const b3 = new THREE.DodecahedronGeometry(1.45, 0);
    b3.translate(-1.0, 3.7, -0.5);
    const crownGeo = mergeBufferGeometries([b1, b2, b3]);
    const crownMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.92,
      flatShading: true,
    });

    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, oaks.length);
    const crownInst = new THREE.InstancedMesh(crownGeo, crownMat, oaks.length);
    crownInst.castShadow = true;
    crownInst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    oaks.forEach((t, i) => {
      const y = getElevation(t.x, t.z) - 0.35;
      dummy.position.set(t.x, y, t.z);
      dummy.rotation.set(0, t.r || 0, 0);
      dummy.scale.set(t.s * 0.92, t.s * 0.88, t.s * 0.92);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(i, dummy.matrix);
      crownInst.setMatrixAt(i, dummy.matrix);

      const mix = ((i * 53) % 100) / 100;
      color.setRGB(
        0.27 + mix * 0.14,
        0.38 + mix * 0.10,
        0.18 + mix * 0.04
      );
      crownInst.setColorAt(i, color);
    });
    trunkInst.instanceMatrix.needsUpdate = true;
    crownInst.instanceMatrix.needsUpdate = true;
    if (crownInst.instanceColor) crownInst.instanceColor.needsUpdate = true;
    group.add(trunkInst);
    group.add(crownInst);
  }

  // 2B. Satellite-verified woodland & roadside bushes flanking extended East road
  buildEastRoadWoodland(
    group,
    getElevation,
    isInsideForageField,
    isInsideRioAraChannel,
    (x, z) =>
      (x >= 46 && x <= 102 && z >= -292 && z <= -231) ||
      distToNorthPaseo(x, z) < 4.2 ||
      isOnCaminoSanVicente(x, z, 2.5) ||
      isInBarranco(x, z, 0.8)
  );

  // 3. Rustic Pyrenean streetlamps along village core
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x242628, roughness: 0.55, metalness: 0.7 });
  const lampGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.15,
    roughness: 0.3,
  });
  const lampLights = [];

  const candidateLamps = [
    [20, -34],
  ];

  const placedLamps = [];
  for (const [cx, cz] of candidateLamps) {
    let lx = cx,
      lz = cz;
    if (isBlocked(lx, lz, 1.3)) {
      // Nudge slightly to nearest free spot
      let found = false;
      for (let r = 2; r <= 12 && !found; r += 2) {
        for (let a = 0; a < 8; a++) {
          const ang = (a / 8) * Math.PI * 2;
          const tx = cx + Math.cos(ang) * r;
          const tz = cz + Math.sin(ang) * r;
          if (!isBlocked(tx, tz, 1.3)) {
            lx = tx;
            lz = tz;
            found = true;
            break;
          }
        }
      }
      if (!found) continue;
    }

    const gy = getElevation(lx, lz);
    const lGroup = new THREE.Group();
    lGroup.position.set(lx, gy, lz);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 3.6, 8), poleMat);
    pole.position.y = 1.8;
    pole.castShadow = true;
    lGroup.add(pole);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.06, 0.06), poleMat);
    arm.position.set(0.25, 3.55, 0);
    lGroup.add(arm);

    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 4), poleMat);
    lanternCap.rotation.y = Math.PI / 4;
    lanternCap.position.set(0.48, 3.5, 0);
    lGroup.add(lanternCap);

    const globe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.22), lampGlassMat);
    globe.position.set(0.48, 3.28, 0);
    lGroup.add(globe);

    if (placedLamps.length < 4) {
      const pt = new THREE.PointLight(0xffb860, 0.0, 22, 1.6);
      pt.position.set(0.48, 3.25, 0);
      lGroup.add(pt);
      lampLights.push(pt);
    }

    group.add(lGroup);
    placedLamps.push([lx, lz]);
  }

  // 4. Charming wooden entrance signpost at outer village approach (West of C-15, outside meadow)
  const signCandidates = [
    [-64.5, 16.8],
    [-61.5, 18.2],
  ];
  let signPos = null;
  for (const [tx, tz] of signCandidates) {
    if (!isBlocked(tx, tz, 1.2)) {
      signPos = [tx, tz];
      break;
    }
  }
  if (signPos) {
    const [sx, sz] = signPos;
    const sy = getElevation(sx, sz);
    const sGroup = new THREE.Group();
    sGroup.position.set(sx, sy, sz);
    sGroup.rotation.y = -Math.PI * 0.42;

    const woodMat = new THREE.MeshStandardMaterial({ color: 0x4b3524, roughness: 0.9 });
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 2.0, 8), woodMat);
    post.position.y = 1.0;
    post.castShadow = true;
    sGroup.add(post);

    // Canvas painted wooden village plaque
    const sc = document.createElement('canvas');
    sc.width = 512;
    sc.height = 192;
    const sctx = sc.getContext('2d');
    sctx.fillStyle = '#3d2c1e';
    sctx.fillRect(0, 0, sc.width, sc.height);
    sctx.strokeStyle = '#c8a97a';
    sctx.lineWidth = 8;
    sctx.strokeRect(12, 12, sc.width - 24, sc.height - 24);
    sctx.fillStyle = '#f5ebd6';
    sctx.font = 'bold 46px Georgia, serif';
    sctx.textAlign = 'center';
    sctx.fillText('LIGÜERRE DE ARA', 256, 88);
    sctx.fillStyle = '#d9b578';
    sctx.font = '600 26px system-ui, sans-serif';
    sctx.fillText('FISCAL · SOBRARBE · 723 m', 256, 138);

    const signTex = new THREE.CanvasTexture(sc);
    signTex.colorSpace = THREE.SRGBColorSpace;
    const plaqueMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.78 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.58, 0.08), woodMat);
    board.position.y = 1.75;
    board.castShadow = true;
    sGroup.add(board);

    const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.54), plaqueMat);
    frontFace.position.set(0, 1.75, 0.045);
    sGroup.add(frontFace);
    const backFace = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.54), plaqueMat);
    backFace.position.set(0, 1.75, -0.045);
    backFace.rotation.y = Math.PI;
    sGroup.add(backFace);

    group.add(sGroup);
  }

  return {
    setLanternGlow(intensity) {
      lampGlassMat.emissiveIntensity = 0.15 + intensity * 2.2;
      for (const l of lampLights) {
        l.intensity = intensity * 14.0;
      }
    },
  };
}
