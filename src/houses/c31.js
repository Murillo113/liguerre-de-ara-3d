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
 * Adds a vertical wall quad whose top slopes linearly from topY1 (at p1) to topY2 (at p2).
 */
function buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileM = 3.2, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    x1, baseY, z1,
    x1, topY1, z1,
    x2, topY2, z2,
    x1, baseY, z1,
    x2, topY2, z2,
    x2, baseY, z2,
  ]);
  const maxU = fullUV ? 1.0 : len / tileM;
  const v1 = fullUV ? 1.0 : (topY1 - baseY) / tileM;
  const v2 = fullUV ? 1.0 : (topY2 - baseY) / tileM;
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, v1, maxU, v2, 0, 0, maxU, v2, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Adds a compact black wrought-iron wall lantern with warm glowing glass + point light.
 */
function addC31WallLantern(parent, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.05, 0.20, 0.04, materials.iron, 0, 0, 0.02);
  addBox(lamp, 0.035, 0.035, 0.22, materials.iron, 0, 0.06, 0.11);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.10, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.02, 0.20);
  lamp.add(cap);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.22,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.14, 0.10), glassMat);
  glass.position.set(0, -0.09, 0.20);
  lamp.add(glass);
  const light = new THREE.PointLight(0xffb860, 0.0, 14, 1.7);
  light.position.set(0, -0.10, 0.30);
  lamp.add(light);
  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Casa C-31 (Casa en Afueras, 22152B00500184):
 * mampostería pirenaica oscura con piedras ocres, cubierta de teja árabe terracota,
 * anejo delantero (part2) con tejado a un agua y ventanal con contraventanas de madera miel,
 * cuerpo principal (part3) con ventana superior bajo frontón triangular de madera,
 * acceso lateral sur con terraza de terracota, banco, jardinera de madera, barandilla,
 * ventana velux en tejado y chimenea cilíndrica.
 */
export function buildHouseC31(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1'));
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));

  const stoneMat = new THREE.MeshStandardMaterial({
    map: materials.c31Stone.map,
    bumpMap: materials.c31Stone.bumpMap,
    bumpScale: 0.14,
    roughness: 0.92,
    metalness: 0.02,
  });
  const tileRoofMat = createRoofMaterial(materials.c31TileRoof, 1.0, 1.0);
  const honeyWood = materials.c31HoneyWood;
  const darkWood = materials.darkTimber;

  const registerWallMesh = (wallKey, label, p1, p2, baseY, topY1, topY2, mat, isMain = false, tileM = 3.2) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / (edgeLen || 1);
    const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const geo =
      Math.abs(topY1 - topY2) < 0.01
        ? buildWallQuad(p1, p2, baseY, topY1, tileM, false)
        : buildSlopedWallQuad(p1, p2, baseY, topY1, topY2, tileM, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isMain };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const pGeo =
      Math.abs(topY1 - topY2) < 0.01
        ? buildWallQuad(p1, p2, midGroundY - 0.15, topY1, tileM, true)
        : buildSlopedWallQuad(p1, p2, midGroundY - 0.15, topY1, topY2, tileM, true);
    const overlay = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ visible: false }));
    overlay.position.set(nx * 0.04, 0, nz * 0.04);
    overlay.visible = false;
    overlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(overlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isMain };
    group.add(decGroup);

    const info = {
      wallKey,
      label,
      mesh,
      overlayMesh: overlay,
      decGroup,
      width: edgeLen,
      height: Math.max(topY1, topY2) - (midGroundY - 0.15),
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

  // --- 1. MAIN 2-STORY GABLE BLOCK (part3) ---
  if (part3) {
    registerCollisionPoly(collisionPolys, b.id, part3);
    const ext = part3.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const p3BaseY = Math.min(...elevs) - 3.6;
    const p3EaveY = 8.45;
    buildingMaxY = Math.max(buildingMaxY, p3EaveY + 2.2);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const isWestGable = i === 1;
      const isSouthEntrance = i === 0;
      const label = isWestGable
        ? `Fachada principal (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m`
        : isSouthEntrance
          ? `Fachada acceso (Sur) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : getCardinalLabel(nx, nz, edgeLen);
      registerWallMesh(`${part3.id}_e${i}`, label, p1, p2, p3BaseY, p3EaveY, p3EaveY, stoneMat, isWestGable, 3.0);
    }

    // Unified terracotta clay-tile gable roof (ridge along e0/e2 WSW-ENE)
    const ep1 = ext[0]; // [50.23, -113.06] ENE
    const ep2 = ext[1]; // [44.17, -110.17] WSW
    const eLen = Math.hypot(ep1[0] - ep2[0], ep1[1] - ep2[1]);
    const ux = (ep1[0] - ep2[0]) / eLen; // WSW -> ENE
    const uz = (ep1[1] - ep2[1]) / eLen;
    const vx = uz; // NNW -> SSE (outward South)
    const vz = -ux;
    let minU = Infinity;
    let maxU = -Infinity;
    let minV = Infinity;
    let maxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * ux + pz * uz;
      const v = px * vx + pz * vz;
      if (u < minU) minU = u;
      if (u > maxU) maxU = u;
      if (v < minV) minV = v;
      if (v > maxV) maxV = v;
    }
    const p3OBB = {
      cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
      cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
      ux,
      uz,
      vx,
      vz,
      lenU: maxU - minU,
      lenV: maxV - minV,
    };
    const ridgeH = Math.min(3.5, Math.max(1.5, p3OBB.lenV * 0.5 * 0.72));
    addUnifiedGableRoof(group, p3OBB, p3EaveY, 0.72, tileRoofMat, stoneMat, materials, 1, false);

    // Cylindrical stone/plaster chimney stack near ENE ridge (visible at top of roof in photo)
    const chU = p3OBB.lenU * 0.14;
    const chV = p3OBB.lenV * 0.10;
    const chGrp = new THREE.Group();
    chGrp.position.set(
      p3OBB.cx + chU * ux + chV * vx,
      p3EaveY + ridgeH - 0.18,
      p3OBB.cz + chU * uz + chV * vz
    );
    const chCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 1.35, 10), stoneMat);
    chCyl.position.y = 0.55;
    chCyl.castShadow = true;
    chGrp.add(chCyl);
    const chCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.35, 0.10, 10), materials.lintelStone);
    chCollar.position.y = 1.24;
    chGrp.add(chCollar);
    const chCap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.36, 10), materials.iron);
    chCap.position.y = 1.48;
    chCap.castShadow = true;
    chGrp.add(chCap);
    group.add(chGrp);

    // Flush roof skylight (velux) on South slope
    const skyU = p3OBB.lenU * 0.18;
    const skyV = p3OBB.lenV * 0.24;
    const skyY = p3EaveY + ridgeH - (skyV / (p3OBB.lenV * 0.5 + 0.48)) * (ridgeH + 0.14) + 0.08;
    const skyGrp = new THREE.Group();
    skyGrp.position.set(p3OBB.cx + skyU * ux + skyV * vx, skyY, p3OBB.cz + skyU * uz + skyV * vz);
    skyGrp.rotation.order = 'YXZ';
    skyGrp.rotation.y = Math.atan2(vx, vz);
    skyGrp.rotation.x = Math.atan2(ridgeH + 0.14, p3OBB.lenV * 0.5 + 0.48);
    addBox(skyGrp, 0.92, 0.09, 1.22, materials.iron, 0, 0, 0, true);
    addBox(skyGrp, 0.78, 0.06, 1.08, materials.c12CurtainGlass, 0, 0.03, 0);
    group.add(skyGrp);

    // Upper West gable shuttered window with signature triangular honey-wood pediment hood
    const westInfo = wallsMap.get(`${part3.id}_e1`);
    if (westInfo) {
      const wp1 = ext[1];
      const wp2 = ext[2];
      const wLen = Math.hypot(wp2[0] - wp1[0], wp2[1] - wp1[1]);
      const wPlacer = createFacadePlacer(wp1, wp2, (wp2[1] - wp1[1]) / wLen, -(wp2[0] - wp1[0]) / wLen, getElevation);
      const uWinH = wPlacer.placeOnFacade(0.50, 7.62, 0.03);
      // Dark interior backing & warm honey-wood double shutters
      addBox(uWinH, 1.28, 1.38, 0.08, darkWood, 0, 0, 0.02);
      addBox(uWinH, 0.56, 1.28, 0.06, honeyWood, -0.29, 0, 0.055, true);
      addBox(uWinH, 0.56, 1.28, 0.06, honeyWood, 0.29, 0, 0.055, true);
      addBox(uWinH, 0.035, 1.28, 0.075, darkWood, 0, 0, 0.065);
      // Stone projecting sill
      addBox(uWinH, 1.48, 0.11, 0.16, materials.lintelStone, 0, -0.72, 0.06, true);
      // Triangular wooden hood / pediment over upper window
      const hoodHalfW = 0.96;
      const hoodRise = 0.52;
      const hoodShape = new THREE.Shape();
      hoodShape.moveTo(-hoodHalfW, 0.68);
      hoodShape.lineTo(0, 0.68 + hoodRise);
      hoodShape.lineTo(hoodHalfW, 0.68);
      hoodShape.closePath();
      const hoodBack = new THREE.Mesh(
        new THREE.ExtrudeGeometry(hoodShape, { depth: 0.12, bevelEnabled: false }),
        darkWood
      );
      hoodBack.position.z = 0.01;
      hoodBack.castShadow = true;
      uWinH.add(hoodBack);
      const bargeLen = Math.hypot(hoodHalfW + 0.12, hoodRise + 0.06);
      const bargeAng = Math.atan2(hoodRise, hoodHalfW);
      for (const sgn of [-1, 1]) {
        const barge = new THREE.Mesh(new THREE.BoxGeometry(bargeLen, 0.13, 0.24), honeyWood);
        barge.position.set(sgn * (hoodHalfW * 0.5 + 0.02), 0.68 + hoodRise * 0.5 + 0.03, 0.12);
        barge.rotation.z = -sgn * bargeAng;
        barge.castShadow = true;
        uWinH.add(barge);
      }
      westInfo.decGroup.add(uWinH);
    }

    // South entrance facade (part3 e0): door, window, 2 lanterns, terracotta porch, bench, planter & iron railing
    const southInfo = wallsMap.get(`${part3.id}_e0`);
    if (southInfo) {
      const sp1 = ext[0]; // ENE (s=1)
      const sp2 = ext[1]; // WSW near part2 corner (s=0)
      const sLen = Math.hypot(sp2[0] - sp1[0], sp2[1] - sp1[1]);
      const sPlacer = createFacadePlacer(sp1, sp2, (sp2[1] - sp1[1]) / sLen, -(sp2[0] - sp1[0]) / sLen, getElevation);
      const porchY = 1.90;

      // Wooden entrance door (s=0.34, near left-center of South wall)
      const doorH = sPlacer.placeOnFacade(0.34, porchY, 0.03);
      addBox(doorH, 1.32, 0.20, 0.14, honeyWood, 0, 2.26, 0.05, true);
      addBox(doorH, 1.06, 2.20, 0.06, darkWood, 0, 1.10, 0.025);
      addBox(doorH, 0.96, 2.12, 0.05, honeyWood, 0, 1.08, 0.048, true);
      addBox(doorH, 0.14, 0.65, 0.03, materials.darkGlass, 0, 1.48, 0.072);
      doorH.rotation.y += 0;
      southInfo.decGroup.add(doorH);

      // Right window (s=0.68) with honey-wood lintel & shutter
      const winH = sPlacer.placeOnFacade(0.68, porchY + 1.48, 0.03);
      addBox(winH, 1.18, 0.18, 0.14, honeyWood, 0, 0.68, 0.05, true);
      addBox(winH, 0.92, 1.16, 0.06, darkWood, 0, 0, 0.025);
      addBox(winH, 0.80, 1.02, 0.04, materials.darkGlass, 0, 0, 0.052);
      addBox(winH, 1.06, 0.10, 0.16, materials.lintelStone, 0, -0.62, 0.06, true);
      southInfo.decGroup.add(winH);

      // Two flanking black wall lanterns
      for (const ls of [0.16, 0.50]) {
        const lH = sPlacer.placeOnFacade(ls, porchY + 2.02, 0.04);
        lanternRefs.push(addC31WallLantern(lH, materials));
        southInfo.decGroup.add(lH);
      }

      // Terracotta-tiled entrance landing porch slab anchored solidly into hillside
      const deckH = sPlacer.placeOnFacade(0.42, porchY, 1.15);
      const deckDepth = 2.35;
      const deckW = sLen * 0.88;
      const deckDrop = 5.2;
      addBox(deckH, deckW, deckDrop, deckDepth, stoneMat, 0, -deckDrop * 0.5 - 0.08, 0, true, true);
      addBox(deckH, deckW + 0.06, 0.12, deckDepth + 0.06, materials.c31TerracottaFloor, 0, -0.02, 0, true, true);

      // Wooden bench tucked beside part2/part3 corner
      const benchX = -deckW * 0.36;
      addBox(deckH, 1.35, 0.07, 0.38, honeyWood, benchX, 0.44, -0.78, true);
      addBox(deckH, 0.10, 0.42, 0.34, darkWood, benchX - 0.52, 0.21, -0.78, true);
      addBox(deckH, 0.10, 0.42, 0.34, darkWood, benchX + 0.52, 0.21, -0.78, true);

      // Rustic raised timber planter box on outer South-East edge of terrace
      const plX = 0.22;
      const plZ = deckDepth * 0.5 - 0.32;
      addBox(deckH, 2.35, 0.56, 0.58, darkWood, plX, 0.28, plZ, true, true);
      addBox(deckH, 2.20, 0.08, 0.44, materials.c02VineWoodMat, plX, 0.55, plZ);
      for (const sx of [-0.72, -0.18, 0.36, 0.82]) {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), materials.c27IvyGreen);
        bush.position.set(plX + sx, 0.72, plZ);
        bush.scale.set(1.05, 0.92, 0.95);
        bush.castShadow = true;
        deckH.add(bush);
      }

      // Thin black iron safety railing along the East downhill edge of the landing
      const rx = deckW * 0.5 - 0.06;
      addBox(deckH, 0.035, 0.035, deckDepth - 0.12, materials.iron, rx, 0.96, 0);
      addBox(deckH, 0.025, 0.025, deckDepth - 0.12, materials.iron, rx, 0.14, 0);
      for (let i = 0; i < 8; i++) {
        const rz = -deckDepth * 0.5 + 0.14 + (i / 7) * (deckDepth - 0.28);
        addBox(deckH, 0.022, 0.96, 0.022, materials.iron, rx, 0.48, rz);
      }
      southInfo.decGroup.add(deckH);
    }
  }

  // --- 2. FRONT 1-STORY LEAN-TO ANNEX (part2) ---
  if (part2) {
    registerCollisionPoly(collisionPolys, b.id, part2);
    const ext = part2.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const p2BaseY = Math.min(...elevs) - 3.4;
    const p2LowY = Math.max(...elevs) + 2.65;
    const p2HighY = p2LowY + 1.45;
    buildingMaxY = Math.max(buildingMaxY, p2HighY);

    // e0 seam with part3 (top=p2HighY), e1 South sloped, e2 West front (top=p2LowY), e3 North sloped
    for (let i = 0; i < ext.length; i++) {
      if (i === 0) continue; // internal seam against part3
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const nx = (p2[1] - p1[1]) / (edgeLen || 1);
      const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
      let t1 = p2LowY;
      let t2 = p2LowY;
      if (i === 1) {
        t1 = p2HighY;
        t2 = p2LowY;
      } else if (i === 3) {
        t1 = p2LowY;
        t2 = p2HighY;
      }
      const label = i === 2 ? `Fachada baja (Oeste) · ${edgeLen.toFixed(1).replace('.', ',')} m` : getCardinalLabel(nx, nz, edgeLen);
      registerWallMesh(`${part2.id}_e${i}`, label, p1, p2, p2BaseY, t1, t2, stoneMat, false, 3.0);
    }

    // Single-slope terracotta clay-tile lean-to roof overhanging West/South/North
    const p2a = ext[2]; // SW [41.74, -109.01]
    const p2b = ext[3]; // NW [39.62, -113.54]
    const p2c = ext[0]; // NE [42.02, -114.69]
    const p2d = ext[1]; // SE [44.17, -110.17]
    const ddx = p2b[0] - p2a[0];
    const ddz = p2b[1] - p2a[1];
    const p2Len = Math.hypot(ddx, ddz);
    const fx = ddx / p2Len; // SW -> NW
    const fz = ddz / p2Len;
    const outX = fz; // Westward outward (-0.91, 0.42)
    const outZ = -fx;
    const overSide = 0.36;
    const overFront = 0.48;
    const rSW = [p2a[0] - fx * overSide + outX * overFront, p2LowY - 0.14, p2a[1] - fz * overSide + outZ * overFront];
    const rNW = [p2b[0] + fx * overSide + outX * overFront, p2LowY - 0.14, p2b[1] + fz * overSide + outZ * overFront];
    const rNE = [p2c[0] + fx * overSide, p2HighY + 0.04, p2c[1] + fz * overSide];
    const rSE = [p2d[0] - fx * overSide, p2HighY + 0.04, p2d[1] - fz * overSide];

    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([...rSW, ...rNW, ...rNE, ...rSW, ...rNE, ...rSE], 3)
    );
    const rU = (p2Len + overSide * 2) / 2.8;
    const rV = 3.2 / 2.4;
    rGeo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute([0, 0, rU, 0, rU, rV, 0, 0, rU, rV, 0, rV], 2)
    );
    rGeo.computeVertexNormals();
    const leanMat = tileRoofMat.clone();
    leanMat.side = THREE.DoubleSide;
    const leanMesh = new THREE.Mesh(rGeo, leanMat);
    leanMesh.castShadow = true;
    leanMesh.receiveShadow = true;
    group.add(leanMesh);

    // Rain gutter along West lean-to eave & vertical downspout on SW corner
    const gutterLen = Math.hypot(rNW[0] - rSW[0], rNW[2] - rSW[2]);
    const gutter = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, gutterLen, 8), materials.iron);
    gutter.position.set((rSW[0] + rNW[0]) * 0.5, p2LowY - 0.18, (rSW[2] + rNW[2]) * 0.5);
    gutter.rotation.z = Math.PI / 2;
    gutter.rotation.y = Math.atan2(-(rNW[2] - rSW[2]), rNW[0] - rSW[0]);
    group.add(gutter);

    const dsG = getElevation(p2a[0], p2a[1]);
    const dsH = p2LowY - (dsG - 0.15);
    const downspout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, dsH, 8), materials.iron);
    downspout.position.set(p2a[0] + outX * 0.08, dsG - 0.15 + dsH * 0.5, p2a[1] + outZ * 0.08);
    group.add(downspout);

    // Wide honey-wood double shuttered window + thick timber lintel + lantern on West wall (e2)
    const frontInfo = wallsMap.get(`${part2.id}_e2`);
    if (frontInfo) {
      const fPlacer = createFacadePlacer(p2a, p2b, outX, outZ, getElevation);
      const wg = fPlacer.groundAtS(0.50);
      const wH = fPlacer.placeOnFacade(0.50, wg + 1.38, 0.03);
      addBox(wH, 2.08, 0.24, 0.16, honeyWood, 0, 0.78, 0.05, true);
      addBox(wH, 1.78, 1.36, 0.07, darkWood, 0, 0, 0.02);
      addBox(wH, 0.80, 1.24, 0.055, honeyWood, -0.41, 0, 0.055, true);
      addBox(wH, 0.80, 1.24, 0.055, honeyWood, 0.41, 0, 0.055, true);
      addBox(wH, 0.035, 1.24, 0.072, darkWood, 0, 0, 0.068);
      addBox(wH, 1.96, 0.12, 0.18, materials.lintelStone, 0, -0.72, 0.06, true);
      frontInfo.decGroup.add(wH);

      // Low stone plinth step at base of front wall
      const plinthH = fPlacer.placeOnFacade(0.50, wg - 0.04, 0.14);
      addBox(plinthH, p2Len + 0.06, 0.26, 0.30, materials.lintelStone, 0, 0, 0, false, true);
      frontInfo.decGroup.add(plinthH);

      // Small black wall lantern to the right of the window (s=0.14)
      const flH = fPlacer.placeOnFacade(0.14, wg + 1.88, 0.04);
      lanternRefs.push(addC31WallLantern(flH, materials));
      frontInfo.decGroup.add(flH);
    }
  }

  // --- 3. SEPARATE SOUTH 2-STORY STONE BUILDING (part1) ---
  if (part1) {
    registerCollisionPoly(collisionPolys, b.id, part1);
    const ext = part1.exterior;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const p1BaseY = Math.min(...elevs) - 3.6;
    const p1EaveY = Math.max(...elevs) + 5.6;
    buildingMaxY = Math.max(buildingMaxY, p1EaveY + 1.8);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const nx = (p2[1] - p1[1]) / (edgeLen || 1);
      const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
      registerWallMesh(`${part1.id}_e${i}`, getCardinalLabel(nx, nz, edgeLen), p1, p2, p1BaseY, p1EaveY, p1EaveY, stoneMat, false, 3.2);
    }

    const a = ext[1];
    const c = ext[2];
    const l1 = Math.hypot(c[0] - a[0], c[1] - a[1]);
    const ux1 = (c[0] - a[0]) / l1;
    const uz1 = (c[1] - a[1]) / l1;
    const vx1 = uz1;
    const vz1 = -ux1;
    let mnU = Infinity, mxU = -Infinity, mnV = Infinity, mxV = -Infinity;
    for (const [px, pz] of ext) {
      const u = px * ux1 + pz * uz1;
      const v = px * vx1 + pz * vz1;
      if (u < mnU) mnU = u;
      if (u > mxU) mxU = u;
      if (v < mnV) mnV = v;
      if (v > mxV) mxV = v;
    }
    const p1OBB = {
      cx: ((mnU + mxU) * 0.5) * ux1 + ((mnV + mxV) * 0.5) * vx1,
      cz: ((mnU + mxU) * 0.5) * uz1 + ((mnV + mxV) * 0.5) * vz1,
      ux: ux1,
      uz: uz1,
      vx: vx1,
      vz: vz1,
      lenU: mxU - mnU,
      lenV: mxV - mnV,
    };
    addUnifiedGableRoof(group, p1OBB, p1EaveY, 0.58, tileRoofMat, stoneMat, materials, 1, false);
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    customFocus: {
      x: 34.5,
      z: -108.5,
      lookX: 43.0,
      lookZ: -112.5,
      pitch: 0.14,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (mampostería oscura con piedras ocres, teja árabe terracota, ventanales con contraventanas de madera miel, frontón triangular y terraza sur)',
  };
}
