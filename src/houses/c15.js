import * as THREE from 'three';
import { createRoofMaterial } from '../textures.js';
import {
  addBox,
  buildWallQuad,
  getCardinalLabel,
  registerCollisionPoly,
  createFacadePlacer,
  addUnifiedGableRoof,
  addFlatWingRoofCap,
} from './helpers.js';

/**
 * Adds a simple stone-framed dark-wood window to secondary stone barns (part4).
 */
function decorateStoneSecondaryFacade(decGroup, p1, p2, eGroundY, wallTopY, floors, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 3.6 || floors < 1) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);

  const numCols = Math.max(1, Math.min(3, Math.floor((len - 1.6) / 4.2)));
  for (let f = 1; f < Math.min(floors, 2); f++) {
    const wy = eGroundY + f * 2.85 + 0.55;
    if (wy + 0.9 > wallTopY) continue;
    for (let c = 0; c < numCols; c++) {
      const t = (c + 1) / (numCols + 1);
      const holder = new THREE.Group();
      holder.position.set(x1 + dx * t + nx * 0.03, wy, z1 + dz * t + nz * 0.03);
      holder.rotation.y = yaw;
      addBox(holder, 1.0, 1.32, 0.08, materials.lintelStone, 0, 0, 0.03);
      addBox(holder, 0.76, 1.06, 0.05, materials.darkTimber, 0, 0, 0.055);
      addBox(holder, 0.6, 0.88, 0.04, materials.darkGlass, 0, 0, 0.072);
      decGroup.add(holder);
    }
  }
}

/**
 * Adds a clean light-wood window with optional salmon-terracotta sill/planter to C-15's rear walls.
 */
function decorateC15SecondaryWhiteFacade(decGroup, p1, p2, eGroundY, wallTopY, materials) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 4.5) return;

  const nx = dz / len;
  const nz = -dx / len;
  const yaw = Math.atan2(nx, nz);

  const cols = len > 11 ? 3 : 2;
  for (const fy of [eGroundY + 2.1, eGroundY + 4.85]) {
    if (fy + 1.1 > wallTopY) continue;
    for (let c = 0; c < cols; c++) {
      const t = (c + 1) / (cols + 1);
      const h = new THREE.Group();
      h.position.set(x1 + dx * t + nx * 0.03, fy, z1 + dz * t + nz * 0.03);
      h.rotation.y = yaw;
      addBox(h, 0.94, 1.5, 0.06, materials.c15LightWood, 0, 0, 0.03);
      addBox(h, 0.76, 1.32, 0.05, materials.darkGlass, 0, 0, 0.048);
      addBox(h, 0.04, 1.32, 0.06, materials.c15LightWood, 0, 0, 0.06);
      addBox(h, 1.08, 0.12, 0.22, materials.c15SalmonPlinthMat, 0, -0.8, 0.08, true);
      decGroup.add(h);
    }
  }
}

/**
 * Adds a potted terracotta bush / hydrangea cluster for C-15's porch.
 */
function addPottedBush(parent, x, y, z, scale, materials) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.19 * scale, 0.13 * scale, 0.28 * scale, 8),
    materials.c15PotClay
  );
  pot.position.y = 0.14 * scale;
  pot.castShadow = true;
  g.add(pot);

  const bushOffsets = [
    [0, 0.42, 0, 0.26],
    [-0.14, 0.36, 0.1, 0.19],
    [0.15, 0.38, -0.06, 0.2],
    [0.02, 0.54, 0.06, 0.17],
  ];
  for (const [bx, by, bz, r] of bushOffsets) {
    const leaf = new THREE.Mesh(
      new THREE.DodecahedronGeometry(r * scale, 0),
      materials.c15Foliage
    );
    leaf.position.set(bx * scale, by * scale, bz * scale);
    leaf.castShadow = true;
    g.add(leaf);
  }
  parent.add(g);
}

/**
 * Adds a vintage black wrought-iron corner wall lantern with warm emissive glass + point light.
 */
function addC15WallLantern(parent, armDirX, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.05, 0.28, 0.05, materials.iron, 0, -0.04, 0.03);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, armDirX * 0.08, 0.06, armLen * 0.5);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.26, 0.03), materials.iron);
  brace.position.set(armDirX * 0.05, -0.03, armLen * 0.38);
  brace.rotation.x = 0.72;
  lamp.add(brace);

  const hx = armDirX * 0.08;
  const hz = armLen - 0.04;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.15, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(hx, 0.0, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.23, 0.17), glassMat);
  glass.position.set(hx, -0.16, hz);
  lamp.add(glass);

  const light = new THREE.PointLight(0xffb860, 0.0, 18, 1.7);
  light.position.set(hx, -0.2, hz + 0.16);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a unified hipped dark-slate roof (cubierta a cuatro aguas) with generous overhang,
 * terracotta-wood soffit, stepped wooden eave corbels (canecillos) on all 4 sides,
 * ridge/hip caps, and 2 Pyrenean chimneys.
 */
function addHippedRoof(group, obb, eaveY, ridgeH, roofMat, materials) {
  const eave = 0.68;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeHalfL = Math.max(0.8, halfL - halfW);

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-ridgeHalfL, 0, eaveY + ridgeH);
  const r1 = pt(+ridgeHalfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.16);
  const a1 = pt(+halfL, -halfW, eaveY - 0.16);
  const b0 = pt(-halfL, +halfW, eaveY - 0.16);
  const b1 = pt(+halfL, +halfW, eaveY - 0.16);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.16);
  const uLong = (halfL * 2) / 3.2;
  const uShort = (ridgeHalfL * 2) / 3.2;
  const uSide = (halfW * 2) / 3.2;
  const vSlope = slopeLen / 2.6;
  const uOff = (uLong - uShort) * 0.5;

  const roofGeo = new THREE.BufferGeometry();
  const pos = new Float32Array([
    // North slope (-v)
    ...a0, ...a1, ...r1,
    ...a0, ...r1, ...r0,
    // South slope (+v)
    ...b1, ...b0, ...r0,
    ...b1, ...r0, ...r1,
    // West hip (-u)
    ...b0, ...a0, ...r0,
    // East hip (+u)
    ...a1, ...b1, ...r1,
  ]);
  const uvs = new Float32Array([
    0, 0, uLong, 0, uOff + uShort, vSlope,
    0, 0, uOff + uShort, vSlope, uOff, vSlope,
    0, 0, uLong, 0, uOff + uShort, vSlope,
    0, 0, uOff + uShort, vSlope, uOff, vSlope,
    0, 0, uSide, 0, uSide * 0.5, vSlope,
    0, 0, uSide, 0, uSide * 0.5, vSlope,
  ]);
  roofGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  roofGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  roofGeo.computeVertexNormals();

  const mat = roofMat.clone();
  mat.side = THREE.DoubleSide;
  const roofMesh = new THREE.Mesh(roofGeo, mat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Ridge & 4 hip cap beams
  const addBeamBetween = (pA, pB, radius) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = new THREE.Vector3().subVectors(vB, vA);
    const len = dir.length();
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(radius, radius, len + 0.08, 6),
      materials.iron
    );
    cyl.position.copy(vA).add(vB).multiplyScalar(0.5);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(cyl);
  };
  addBeamBetween(r0, r1, 0.11);
  addBeamBetween(r0, a0, 0.075);
  addBeamBetween(r0, b0, 0.075);
  addBeamBetween(r1, a1, 0.075);
  addBeamBetween(r1, b1, 0.075);

  // Subtle dark fascia/gutters along all 4 eaves
  addBeamBetween(a0, a1, 0.065);
  addBeamBetween(b0, b1, 0.065);
  addBeamBetween(a0, b0, 0.065);
  addBeamBetween(a1, b1, 0.065);

  // Oriented group for soffit, eave corbels (canecillos), and chimneys
  const roofFrame = new THREE.Group();
  roofFrame.position.set(obb.cx, 0, obb.cz);
  roofFrame.rotation.y = Math.atan2(-obb.uz, obb.ux);

  // Terracotta-wood underside soffit box closing the overhanging eaves cleanly
  addBox(
    roofFrame,
    obb.lenU + 1.24,
    0.14,
    obb.lenV + 1.24,
    materials.c15EaveSoffit,
    0,
    eaveY - 0.1,
    0,
    false,
    true
  );

  // Stepped wooden eave corbels (canecillos) around all 4 sides
  const addCorbelRow = (count, span, axis, sign) => {
    for (let i = 0; i < count; i++) {
      const t = (i + 0.5) / count - 0.5;
      const offset = t * (span - 0.5);
      const c = new THREE.Group();
      if (axis === 'u') {
        // Along North (-v) or South (+v) wall
        c.position.set(offset, eaveY - 0.24, sign * (obb.lenV * 0.5 + 0.26));
        addBox(c, 0.13, 0.15, 0.62, materials.c15CorbelWood, 0, 0.04, sign * 0.04, true);
        addBox(c, 0.12, 0.14, 0.38, materials.c15CorbelWood, 0, -0.09, -sign * 0.08, true);
      } else {
        // Along West (-u) or East (+u) wall
        c.position.set(sign * (obb.lenU * 0.5 + 0.26), eaveY - 0.24, offset);
        addBox(c, 0.62, 0.15, 0.13, materials.c15CorbelWood, sign * 0.04, 0.04, 0, true);
        addBox(c, 0.38, 0.14, 0.12, materials.c15CorbelWood, -sign * 0.08, -0.09, 0, true);
      }
      roofFrame.add(c);
    }
  };
  addCorbelRow(15, obb.lenU, 'u', -1); // North
  addCorbelRow(15, obb.lenU, 'u', +1); // South
  addCorbelRow(10, obb.lenV, 'v', -1); // West
  addCorbelRow(10, obb.lenV, 'v', +1); // East

  // 2 Pyrenean dark chimneys near both ends of the ridge
  for (const cu of [-ridgeHalfL + 0.25, ridgeHalfL - 0.25]) {
    const ch = new THREE.Group();
    ch.position.set(cu, eaveY + ridgeH - 0.25, 0);
    addBox(ch, 0.72, 1.75, 0.62, materials.darkTimber, 0, 0.65, 0, true);
    addBox(ch, 0.78, 0.28, 0.68, materials.belfryDark, 0, 1.38, 0);
    // Pitched slate chimney cap
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.62, 0.36, 4), materials.iron);
    cap.rotation.y = Math.PI / 4;
    cap.scale.set(1.15, 1, 0.95);
    cap.position.y = 1.66;
    cap.castShadow = true;
    ch.add(cap);
    roofFrame.add(ch);
  }

  group.add(roofFrame);
}

/**
 * Helper to create an upright natural-wood window with dark glass and optional rolled blind.
 */
function buildC15WindowOrDoor(holder, w, h, blindFraction, materials, addSideSill = true) {
  // Subtle recessed dark backing
  addBox(holder, w, h, 0.04, materials.c15LightWood, 0, 0, 0.025);
  const inW = w - 0.14;
  const inH = h - 0.14;
  // Dark glass interior
  addBox(holder, inW, inH, 0.032, materials.darkGlass, 0, 0, 0.042);
  // Subtle timber glazing bars
  addBox(holder, 0.04, inH, 0.04, materials.c15LightWood, 0, 0, 0.056);
  addBox(holder, inW, 0.035, 0.04, materials.c15LightWood, 0, -0.05, 0.056);
  // Optional warm brown-beige horizontal rolled blind (persiana enrollable)
  if (blindFraction > 0) {
    const bh = inH * blindFraction;
    addBox(holder, inW + 0.02, bh, 0.045, materials.c15RolledBlind, 0, inH * 0.5 - bh * 0.5, 0.062);
  }
  // Thin salmon sill under windows
  if (addSideSill) {
    addBox(holder, w + 0.12, 0.1, 0.16, materials.c15SalmonPlinthMat, 0, -h * 0.5 - 0.04, 0.06, true);
  }
}

/**
 * Casa C-15 (C/ Única, nº 4 — "Casa Tomás"): revoco blanco-marfil luminoso, zócalo salmón-terracota,
 * cubierta unificada a cuatro aguas con canecillos de madera y 2 chimeneas, porche elevado con
 * 2 columnas toscanas blancas sobre pedestales salmón, balcón corrido de forja, portada en arco,
 * placa "Casa Tomás", ventanas con persianas enrollables, jardineras salmón y faroles de esquina
 * (sin cables eléctricos aéreos).
 */
export function buildHouseC15(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];
  let buildingMaxY = -Infinity;

  const part1 = b.parts.find((p) => p.id.endsWith('_part1')) || b.parts[0];
  const part2 = b.parts.find((p) => p.id.endsWith('_part2'));
  const part3 = b.parts.find((p) => p.id.endsWith('_part3'));
  const part4 = b.parts.find((p) => p.id.endsWith('_part4'));
  const part5 = b.parts.find((p) => p.id.endsWith('_part5'));
  const part6 = b.parts.find((p) => p.id.endsWith('_part6'));

  // Local shared material instances for salmon plinth so textures repeat cleanly
  const salmonPlinthMat = new THREE.MeshStandardMaterial({
    map: materials.c15SalmonPlinth.map,
    bumpMap: materials.c15SalmonPlinth.bumpMap,
    bumpScale: 0.1,
    roughness: 0.9,
    metalness: 0.01,
  });
  const localMats = { ...materials, c15SalmonPlinthMat: salmonPlinthMat };

  const ivoryStuccoMat = new THREE.MeshStandardMaterial({
    map: materials.c15IvoryStucco.map,
    bumpMap: materials.c15IvoryStucco.bumpMap,
    bumpScale: 0.04,
    roughness: 0.88,
    metalness: 0.01,
  });
  const darkSlateRoofMat = createRoofMaterial(materials.c14DarkRoof, 1.0, 1.0);
  const barnStonePair = materials.stones[1];
  const barnStoneMat = new THREE.MeshStandardMaterial({
    map: barnStonePair.map,
    bumpMap: barnStonePair.bumpMap,
    bumpScale: 0.09,
    roughness: 0.92,
    metalness: 0.02,
  });
  const barnRoofMat = createRoofMaterial(materials.roofs[0], 1.0, 1.0);

  // Locate East main porch edge (nx > 0.7) and North road edge (nz < -0.7) on part1
  let eastIdx = -1;
  let eastLen = -1;
  let northIdx = -1;
  let northLen = -1;
  for (let i = 0; i < part1.exterior.length; i++) {
    const p1 = part1.exterior[i];
    const p2 = part1.exterior[(i + 1) % part1.exterior.length];
    const dx = p2[0] - p1[0];
    const dz = p2[1] - p1[1];
    const len = Math.hypot(dx, dz);
    const nx = dz / (len || 1);
    const nz = -dx / (len || 1);
    if (nx > 0.7 && len > eastLen) {
      eastLen = len;
      eastIdx = i;
    }
    if (nz < -0.7 && len > northLen) {
      northLen = len;
      northIdx = i;
    }
  }

  const ep1 = part1.exterior[eastIdx]; // NE corner (viewer's RIGHT, s=1)
  const ep2 = part1.exterior[(eastIdx + 1) % part1.exterior.length]; // SE corner (viewer's LEFT, s=0)
  const enx = (ep2[1] - ep1[1]) / eastLen;
  const enz = -(ep2[0] - ep1[0]) / eastLen;

  const np1 = part1.exterior[northIdx]; // NW corner (viewer's RIGHT, s=1)
  const np2 = part1.exterior[(northIdx + 1) % part1.exterior.length]; // NE corner (viewer's LEFT, s=0)
  const nnx = (np2[1] - np1[1]) / northLen;
  const nnz = -(np2[0] - np1[0]) / northLen;

  const seGroundY = getElevation(ep2[0], ep2[1]);
  const neGroundY = getElevation(ep1[0], ep1[1]);
  const porchTopY = Math.max(seGroundY, neGroundY) + 0.36; // ~14.81 m
  const unifiedEaveY = porchTopY + 6.35; // ~21.16 m
  const balconyDeckY = porchTopY + 3.16; // ~17.97 m
  const part1MinG = Math.min(...part1.exterior.map(([x, z]) => getElevation(x, z)));
  const mainBaseY = part1MinG - 3.6;

  // Build main house (part1 exterior only — part2 omitted so no 3rd-story stone box protrudes!)
  {
    const ext = part1.exterior;
    buildingMaxY = Math.max(buildingMaxY, unifiedEaveY);
    // Register solid collision polygon ignoring interior hole
    registerCollisionPoly(collisionPolys, b.id, { exterior: ext, holes: [] });

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const isEastMain = i === eastIdx;
      const isNorthRoad = i === northIdx;
      const wallKey = `${part1.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const wGeo = buildWallQuad(p1, p2, mainBaseY, unifiedEaveY, 3.6, false);
      const mesh = new THREE.Mesh(wGeo, ivoryStuccoMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isEastMain };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, unifiedEaveY, 3.6, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isEastMain };

      // Rear South & West walls get matching salmon plinth + simple ivory/wood windows
      if (!isEastMain && !isNorthRoad && edgeLen >= 4.5) {
        const placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const plinthTop = 15.22;
        const plinthBot = Math.min(getElevation(p1[0], p1[1]), getElevation(p2[0], p2[1])) - 0.5;
        const plH = placer.placeOnFacade(0.5, (plinthTop + plinthBot) * 0.5, 0.055);
        addBox(plH, edgeLen + 0.08, plinthTop - plinthBot, 0.09, salmonPlinthMat, 0, 0, 0);
        decGroup.add(plH);

        const eGroundY = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        decorateC15SecondaryWhiteFacade(decGroup, p1, p2, eGroundY, unifiedEaveY, localMats);
      }

      group.add(decGroup);

      const wallInfo = {
        wallKey,
        label: isEastMain
          ? `Fachada principal (Este) · ${edgeLen.toFixed(1).replace('.', ',')} m`
          : isNorthRoad
            ? `Cara Norte · ${edgeLen.toFixed(1).replace('.', ',')} m`
            : getCardinalLabel(nx, nz, edgeLen),
        mesh,
        overlayMesh: photoOverlay,
        decGroup,
        width: edgeLen,
        height: unifiedEaveY - (midGroundY - 0.15),
        midX,
        midZ,
        midGroundY,
        nx,
        nz,
        hasPhoto: false,
        photoDataUrl: null,
      };
      wallsMap.set(wallKey, wallInfo);
      if (isEastMain) mainFacadeInfo = wallInfo;
    }
  }

  // --- UNIFIED HIPPED ROOF (CUBIERTA A CUATRO AGUAS) + CORBELS + 2 CHIMNEYS ---
  const ux = (np2[0] - np1[0]) / northLen; // East-Southeast
  const uz = (np2[1] - np1[1]) / northLen;
  const vx = -nnx; // South-Southwest (into house)
  const vz = -nnz;
  let minU = Infinity,
    maxU = -Infinity,
    minV = Infinity,
    maxV = -Infinity;
  for (const [px, pz] of part1.exterior) {
    const u = px * ux + pz * uz;
    const v = px * vx + pz * vz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const mainOBB = {
    cx: ((minU + maxU) * 0.5) * ux + ((minV + maxV) * 0.5) * vx,
    cz: ((minU + maxU) * 0.5) * uz + ((minV + maxV) * 0.5) * vz,
    ux,
    uz,
    vx,
    vz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  addHippedRoof(group, mainOBB, unifiedEaveY, 3.25, darkSlateRoofMat, localMats);

  // --- EAST MAIN PORCH FACADE (part1 e0, s=0 SE left, s=1 NE right) ---
  const eastDec = mainFacadeInfo.decGroup;
  const eastPlacer = createFacadePlacer(ep1, ep2, enx, enz, getElevation);

  // 1. Elevated concrete/stone porch terrace (s=0.00..0.96, depth=1.98m)
  const porchW = eastLen * 0.96;
  const porchD = 1.98;
  const porchSkirtH = 2.4;
  const porchH = eastPlacer.placeOnFacade(0.48, porchTopY - porchSkirtH * 0.5, porchD * 0.5);
  addBox(porchH, porchW, porchSkirtH, porchD, materials.c15PorchConcrete, 0, 0, 0, true, true);
  // Subtle crisp top slab edge
  addBox(porchH, porchW + 0.08, 0.1, porchD + 0.08, materials.lintelStone, 0, porchSkirtH * 0.5 - 0.04, 0, true, true);
  eastDec.add(porchH);

  // 3 wide solid grounded steps centered on the arched doorway (s=0.46), flanked by the two columns
  const stepHolder = eastPlacer.placeOnFacade(0.46, porchTopY, porchD);
  const stepW = 2.14;
  const stepBuryBottom = -1.35; // buries cleanly below sloped ground (0.69..0.85 m drop)
  const stepSpecs = [
    { topY: -0.20, zStart: -0.02, zEnd: 0.34 },
    { topY: -0.41, zStart: 0.32, zEnd: 0.68 },
    { topY: -0.62, zStart: 0.66, zEnd: 1.02 },
  ];
  for (const sp of stepSpecs) {
    const h = sp.topY - stepBuryBottom;
    const d = sp.zEnd - sp.zStart;
    const zMid = (sp.zStart + sp.zEnd) * 0.5;
    addBox(stepHolder, stepW, h, d, materials.c15PorchConcrete, 0, stepBuryBottom + h * 0.5, zMid, true, true);
    // Crisp stone tread nosing matching porch slab edge
    addBox(stepHolder, stepW + 0.04, 0.045, d + 0.03, materials.lintelStone, 0, sp.topY - 0.015, zMid + 0.01, true, true);
  }
  eastDec.add(stepHolder);

  // Low stone corner planter bed at right (NE) edge of porch (s=0.925)
  const planterH = eastPlacer.placeOnFacade(0.925, porchTopY - 0.25, porchD * 0.65);
  addBox(planterH, 0.98, 0.72, 0.98, barnStoneMat, 0, 0, 0, true, true);
  addPottedBush(planterH, 0, 0.3, 0, 1.35, localMats);
  eastDec.add(planterH);

  // Potted terracotta bushes cleanly clear of moved stairs & flanking columns
  for (const [ps, pz, sc] of [
    [0.14, porchD - 0.28, 1.0],
    [0.23, porchD - 0.26, 0.92],
    [0.78, porchD - 0.28, 1.12],
  ]) {
    const pH = eastPlacer.placeOnFacade(ps, porchTopY, pz);
    addPottedBush(pH, 0, 0, 0, sc, localMats);
    eastDec.add(pH);
  }

  // Rustic wooden/iron porch bench between door and right window (s=0.59)
  const benchH = eastPlacer.placeOnFacade(0.59, porchTopY, 0.42);
  addBox(benchH, 1.32, 0.06, 0.42, materials.c15LightWood, 0, 0.46, 0, true);
  addBox(benchH, 1.32, 0.42, 0.05, materials.c15LightWood, 0, 0.74, -0.18, true);
  for (const bx of [-0.56, 0.56]) {
    addBox(benchH, 0.06, 0.48, 0.4, materials.iron, bx, 0.24, 0, true);
    addBox(benchH, 0.05, 0.38, 0.05, materials.iron, bx, 0.62, -0.17);
  }
  eastDec.add(benchH);

  // 2. ONLY TWO classical white Tuscan columns flanking the centered stairs (s=0.31 & s=0.61)
  // Both columns support the front corners of the projecting central balcony bay.
  const colSpanH = balconyDeckY - 0.24 - porchTopY; // ~2.92 m
  const pedH = 0.94;
  const shaftH = colSpanH - pedH - 0.22;
  for (const cs of [0.31, 0.61]) {
    const colH = eastPlacer.placeOnFacade(cs, porchTopY, 1.66);
    // Salmon-terracotta square pedestal & cap molding
    addBox(colH, 0.44, pedH, 0.44, salmonPlinthMat, 0, pedH * 0.5, 0, true, true);
    addBox(colH, 0.5, 0.08, 0.5, salmonPlinthMat, 0, pedH - 0.04, 0, true);
    // White Tuscan base ring
    addBox(colH, 0.38, 0.08, 0.38, materials.c15ColumnWhite, 0, pedH + 0.04, 0, true);
    // Smooth white tapered cylindrical shaft
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.165, shaftH, 16),
      materials.c15ColumnWhite
    );
    shaft.position.y = pedH + 0.08 + shaftH * 0.5;
    shaft.castShadow = true;
    shaft.receiveShadow = true;
    colH.add(shaft);
    // Molded white capital supporting balcony soffit
    addBox(colH, 0.36, 0.08, 0.36, materials.c15ColumnWhite, 0, pedH + 0.08 + shaftH + 0.04, 0, true);
    addBox(colH, 0.42, 0.09, 0.42, materials.c15ColumnWhite, 0, pedH + 0.08 + shaftH + 0.11, 0, true);
    eastDec.add(colH);
  }

  // 3. Full-width 1st-floor balcony with projecting central bay over the two Tuscan columns
  const makeSteppedBalconyGeo = (xL, xCL, xCR, xR, wingD, centerD, thickness) => {
    const shape = new THREE.Shape();
    shape.moveTo(xL, 0);
    shape.lineTo(xR, 0);
    shape.lineTo(xR, -wingD);
    shape.lineTo(xCR, -wingD);
    shape.lineTo(xCR, -centerD);
    shape.lineTo(xCL, -centerD);
    shape.lineTo(xCL, -wingD);
    shape.lineTo(xL, -wingD);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    const uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) / 3.2, uv.getY(i) / 3.2);
    }
    uv.needsUpdate = true;
    geo.computeVertexNormals();
    return geo;
  };

  const balSlabH = eastPlacer.placeOnFacade(0.46, balconyDeckY - 0.24, 0);
  const xLeft = (0.01 - 0.46) * eastLen;
  const xRight = (0.95 - 0.46) * eastLen;
  const xCenterL = -0.185 * eastLen;
  const xCenterR = 0.185 * eastLen;
  const balWingD = 1.15;
  const balCenterD = 1.94;

  // Salmon-terracotta stepped balcony slab (y = 0..0.24)
  const balSlabMesh = new THREE.Mesh(
    makeSteppedBalconyGeo(xLeft, xCenterL, xCenterR, xRight, balWingD, balCenterD, 0.24),
    salmonPlinthMat
  );
  balSlabMesh.castShadow = true;
  balSlabMesh.receiveShadow = true;
  balSlabH.add(balSlabMesh);

  // Inset white soffit underside
  const balSoffitMesh = new THREE.Mesh(
    makeSteppedBalconyGeo(
      xLeft + 0.04,
      xCenterL + 0.04,
      xCenterR - 0.04,
      xRight - 0.04,
      balWingD - 0.04,
      balCenterD - 0.04,
      0.05
    ),
    materials.c15ColumnWhite
  );
  balSoffitMesh.position.y = -0.045;
  balSoffitMesh.receiveShadow = true;
  balSlabH.add(balSoffitMesh);

  // Continuous 7-segment dark wrought-iron railing following the stepped balcony contour
  const rIns = 0.06;
  const railPts = [
    [xLeft + rIns, 0.04],
    [xLeft + rIns, balWingD - rIns],
    [xCenterL + rIns, balWingD - rIns],
    [xCenterL + rIns, balCenterD - rIns],
    [xCenterR - rIns, balCenterD - rIns],
    [xCenterR - rIns, balWingD - rIns],
    [xRight - rIns, balWingD - rIns],
    [xRight - rIns, 0.04],
  ];
  const deckTopY = 0.24;
  const railH = 0.98;
  const railTopY = deckTopY + railH;
  const railMidTopY = railTopY - 0.14;
  const railBotY = deckTopY + 0.08;

  for (const [vx, vz] of railPts) {
    addBox(balSlabH, 0.036, railH, 0.036, materials.iron, vx, deckTopY + railH * 0.5, vz);
  }
  for (let s = 0; s < railPts.length - 1; s++) {
    const [ax, az] = railPts[s];
    const [bx, bz] = railPts[s + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const segLen = Math.hypot(dx, dz);
    if (segLen < 0.05) continue;
    const mx = (ax + bx) * 0.5;
    const mz = (az + bz) * 0.5;
    const segYaw = Math.atan2(-dz, dx);

    const addSegRail = (ry, thickness) => {
      const rMesh = new THREE.Mesh(
        new THREE.BoxGeometry(segLen + 0.04, thickness, thickness),
        materials.iron
      );
      rMesh.position.set(mx, ry, mz);
      rMesh.rotation.y = segYaw;
      balSlabH.add(rMesh);
    };
    addSegRail(railTopY, 0.042);
    addSegRail(railMidTopY, 0.025);
    addSegRail(railBotY, 0.032);

    const count = Math.max(2, Math.round(segLen / 0.14));
    for (let k = 1; k < count; k++) {
      const t = k / count;
      const px = ax + dx * t;
      const pz = az + dz * t;
      addBox(balSlabH, 0.020, railH, 0.020, materials.iron, px, deckTopY + railH * 0.5, pz);
    }
  }
  eastDec.add(balSlabH);

  // 4. Ground-floor openings under porch
  // Left window (s=0.18)
  const gLeftH = eastPlacer.placeOnFacade(0.18, porchTopY + 1.58, 0.02);
  buildC15WindowOrDoor(gLeftH, 0.94, 1.66, 0, localMats, true);
  addPottedBush(gLeftH, -0.22, -0.82, 0.16, 0.52, localMats);
  eastDec.add(gLeftH);

  // Center semicircular-arched doorway (s=0.46) with pale ivory plank door
  const dW = 1.22;
  const dRectH = 1.82;
  const doorH = eastPlacer.placeOnFacade(0.46, porchTopY, 0.02);
  const dShape = new THREE.Shape();
  dShape.moveTo(-dW * 0.5, 0);
  dShape.lineTo(-dW * 0.5, dRectH);
  dShape.absarc(0, dRectH, dW * 0.5, Math.PI, 0, true);
  dShape.lineTo(dW * 0.5, 0);
  dShape.closePath();
  const dMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(dShape, { depth: 0.06, bevelEnabled: false, curveSegments: 16 }),
    materials.c15PaleDoor
  );
  dMesh.position.z = 0.01;
  doorH.add(dMesh);
  // Dark arched fanlight transom glass inside top arch
  const fanShape = new THREE.Shape();
  fanShape.moveTo(-dW * 0.44, dRectH + 0.04);
  fanShape.absarc(0, dRectH + 0.04, dW * 0.44, Math.PI, 0, true);
  fanShape.closePath();
  const fanMesh = new THREE.Mesh(new THREE.ShapeGeometry(fanShape, 14), materials.darkGlass);
  fanMesh.position.z = 0.075;
  doorH.add(fanMesh);
  // Stone doorstep threshold
  addBox(doorH, dW + 0.3, 0.09, 0.24, materials.lintelStone, 0, 0.04, 0.1, true);
  eastDec.add(doorH);

  // Black mailbox & "4" house-number plaque right of doorway (s=0.56)
  const mailH = eastPlacer.placeOnFacade(0.56, porchTopY + 1.48, 0.04);
  addBox(mailH, 0.24, 0.32, 0.12, materials.iron, 0, 0, 0.05, true);
  addBox(mailH, 0.28, 0.18, 0.03, materials.c15NumberPlaque, 0, 0.42, 0.01);
  eastDec.add(mailH);

  // Right window (s=0.72)
  const gRightH = eastPlacer.placeOnFacade(0.72, porchTopY + 1.58, 0.02);
  buildC15WindowOrDoor(gRightH, 1.04, 1.72, 0, localMats, true);
  addPottedBush(gRightH, 0.2, -0.84, 0.16, 0.54, localMats);
  eastDec.add(gRightH);

  // Ceramic/wood name plaque "Casa Tomás" near NE corner (s=0.91)
  const nameH = eastPlacer.placeOnFacade(0.91, porchTopY + 2.22, 0.04);
  addBox(nameH, 0.68, 0.34, 0.04, materials.c15NamePlaque, 0, 0, 0.015);
  eastDec.add(nameH);

  // 5. Upper 1st-floor balcony doors with warm rolled blinds
  const f1Bays = [
    { s: 0.19, w: 1.06, h: 2.16, blind: 0.58 },
    { s: 0.46, w: 1.1, h: 2.16, blind: 0.45 },
    { s: 0.75, w: 1.28, h: 2.22, blind: 0.72 },
  ];
  for (const fb of f1Bays) {
    const fH = eastPlacer.placeOnFacade(fb.s, balconyDeckY + fb.h * 0.5, 0.02);
    buildC15WindowOrDoor(fH, fb.w, fb.h, fb.blind, localMats, false);
    eastDec.add(fH);
  }

  // --- NORTH ROAD FACADE (part1 e4, 14.33 m, s=0 NE left, s=1 NW right) ---
  const northWallEntry = wallsMap.get(`${part1.id}_e4`);
  const northDec = northWallEntry.decGroup;
  const northPlacer = createFacadePlacer(np1, np2, nnx, nnz, getElevation);

  // 1. Sloped irregular stone foundation base + continuous salmon-terracotta plinth
  const nStoneTop = 14.08;
  const nPlinthTop = 15.22;
  const nMinG = Math.min(getElevation(np1[0], np1[1]), getElevation(np2[0], np2[1])) - 0.6;
  const stoneBaseH = northPlacer.placeOnFacade(0.5, (nStoneTop + nMinG) * 0.5, 0.065);
  addBox(stoneBaseH, northLen + 0.12, nStoneTop - nMinG, 0.13, barnStoneMat, 0, 0, 0, false, true);
  northDec.add(stoneBaseH);

  const plinthBandH = northPlacer.placeOnFacade(0.5, (nPlinthTop + nStoneTop) * 0.5, 0.035);
  addBox(plinthBandH, northLen + 0.08, nPlinthTop - nStoneTop, 0.07, salmonPlinthMat, 0, 0, 0, false, true);
  // Subtle beveled top cap on salmon plinth
  addBox(plinthBandH, northLen + 0.1, 0.06, 0.095, salmonPlinthMat, 0, (nPlinthTop - nStoneTop) * 0.5 + 0.02, 0.01);
  northDec.add(plinthBandH);

  // 2. Left (s=0.25) & Right (s=0.75) symmetric window/balcony axes
  for (const axS of [0.25, 0.75]) {
    // Ground floor narrow vertical window
    const gwH = northPlacer.placeOnFacade(axS, 16.35, 0.02);
    buildC15WindowOrDoor(gwH, 0.84, 1.66, 0, localMats, false);
    northDec.add(gwH);

    // 1st floor French balcony with salmon slab & ornate black wrought-iron railing
    const bwH = northPlacer.placeOnFacade(axS, 18.72, 0.02);
    buildC15WindowOrDoor(bwH, 1.04, 2.02, 0.35, localMats, false);
    // Projecting salmon-terracotta balcony slab
    addBox(bwH, 1.26, 0.15, 0.36, salmonPlinthMat, 0, -1.06, 0.18, true);
    // Ornate black wrought-iron railing
    const brH = 0.96;
    const brBot = -0.98;
    const brZ = 0.32;
    addBox(bwH, 1.2, 0.038, 0.038, materials.iron, 0, brBot + brH, brZ);
    addBox(bwH, 1.2, 0.03, 0.03, materials.iron, 0, brBot + 0.08, brZ);
    for (let i = 0; i < 9; i++) {
      const bx = ((i / 8) - 0.5) * 1.1;
      addBox(bwH, 0.022, brH, 0.022, materials.iron, bx, brBot + brH * 0.5, brZ);
      if (i % 2 === 1 && i < 8) {
        const scroll = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.011, 6, 10), materials.iron);
        scroll.position.set(bx, brBot + brH * 0.5, brZ);
        bwH.add(scroll);
      }
    }
    for (const sx of [-0.58, 0.58]) {
      addBox(bwH, 0.03, 0.036, 0.32, materials.iron, sx, brBot + brH, 0.16);
      addBox(bwH, 0.028, 0.028, 0.32, materials.iron, sx, brBot + 0.08, 0.16);
    }
    northDec.add(bwH);
  }

  // 3. Center staircase axis (s=0.50): arched mid-height window + upper rectangular window with salmon planters
  const midArchH = northPlacer.placeOnFacade(0.5, 17.55, 0.02);
  const maW = 0.66;
  const maRectH = 0.88;
  const maShape = new THREE.Shape();
  maShape.moveTo(-maW * 0.5, -maRectH * 0.5);
  maShape.lineTo(-maW * 0.5, maRectH * 0.5);
  maShape.absarc(0, maRectH * 0.5, maW * 0.5, Math.PI, 0, true);
  maShape.lineTo(maW * 0.5, -maRectH * 0.5);
  maShape.closePath();
  const maFrame = new THREE.Mesh(
    new THREE.ExtrudeGeometry(maShape, { depth: 0.06, bevelEnabled: false, curveSegments: 14 }),
    materials.darkGlass
  );
  maFrame.position.z = 0.02;
  midArchH.add(maFrame);
  // Salmon projecting planter box underneath
  addBox(midArchH, 0.86, 0.24, 0.3, salmonPlinthMat, 0, -maRectH * 0.5 - 0.14, 0.14, true);
  addBox(midArchH, 0.92, 0.06, 0.34, salmonPlinthMat, 0, -maRectH * 0.5 - 0.04, 0.15, true);
  northDec.add(midArchH);

  const topStairH = northPlacer.placeOnFacade(0.5, 19.65, 0.02);
  buildC15WindowOrDoor(topStairH, 0.66, 0.86, 0.25, localMats, false);
  addBox(topStairH, 0.84, 0.22, 0.28, salmonPlinthMat, 0, -0.54, 0.13, true);
  addBox(topStairH, 0.9, 0.06, 0.32, salmonPlinthMat, 0, -0.44, 0.14, true);
  northDec.add(topStairH);

  // 4. Two vintage black wrought-iron corner wall lanterns on NE & NW corners (NO aerial electric cables!)
  const neLampH = northPlacer.placeOnFacade(0.025, unifiedEaveY - 2.3, 0.04);
  lanternRefs.push(addC15WallLantern(neLampH, -1, 0.62, localMats));
  northDec.add(neLampH);

  const nwLampH = northPlacer.placeOnFacade(0.97, unifiedEaveY - 2.5, 0.04);
  lanternRefs.push(addC15WallLantern(nwLampH, 1, 0.58, localMats));
  northDec.add(nwLampH);

  // --- REAR COURTYARD ANNEXES & OPEN COVERED PASSAGE (part6, part5, part4, part3) ---
  const rearWarmStoneMat = new THREE.MeshStandardMaterial({
    map: materials.c15RearWarmStone.map,
    bumpMap: materials.c15RearWarmStone.bumpMap,
    bumpScale: 0.11,
    roughness: 0.93,
    metalness: 0.02,
    side: THREE.DoubleSide,
  });
  const corrugatedRoofMat = createRoofMaterial(materials.c15CorrugatedRoof, 1.0, 1.0);
  corrugatedRoofMat.side = THREE.DoubleSide;
  const tejadilloTileMat = createRoofMaterial(materials.c15TejadilloTile, 1.0, 1.0);
  tejadilloTileMat.side = THREE.DoubleSide;
  const passageLosaMat = createRoofMaterial(materials.c27LosaRoof, 1.0, 1.0);
  passageLosaMat.side = THREE.DoubleSide;
  const darkBeamMat = materials.darkTimber;
  const darkFasciaMat = new THREE.MeshStandardMaterial({ color: 0x262420, roughness: 0.88, metalness: 0.08 });
  const downspoutMat = new THREE.MeshStandardMaterial({ color: 0xc2bcb0, roughness: 0.65, metalness: 0.18 });
  const winWhiteMat = new THREE.MeshStandardMaterial({ color: 0xeae7e0, roughness: 0.62, metalness: 0.02 });

  const lerp2 = (a, bPt, t) => [a[0] + (bPt[0] - a[0]) * t, a[1] + (bPt[1] - a[1]) * t];
  const offsetEdge = (a, bPt, distOut) => {
    const dx = bPt[0] - a[0];
    const dz = bPt[1] - a[1];
    const len = Math.hypot(dx, dz) || 1;
    const nx = dz / len;
    const nz = -dx / len;
    return [nx * distOut, nz * distOut];
  };
  const addSlopedQuad = (parent, pA, pB, yA0, yB0, yA1, yB1, mat, tileU = 3.2, tileV = 3.2) => {
    const lenU = Math.hypot(pB[0] - pA[0], pB[1] - pA[1]) || 1;
    const hMax = Math.max(Math.abs(yA1 - yA0), Math.abs(yB1 - yB0), 0.1);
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
    const uMax = lenU / tileU;
    const vA = Math.abs(yA1 - yA0) / tileV;
    const vB = Math.abs(yB1 - yB0) / tileV;
    geo.setAttribute(
      'uv',
      new THREE.Float32BufferAttribute(
        [0, 0, uMax, 0, uMax, vB, 0, 0, uMax, vB, 0, vA || hMax / tileV],
        2
      )
    );
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const addRoofQuad = (parent, a, bPt, c, d, mat, tileU = 3.0, tileV = 2.6) => {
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
  };
  const addBeam3D = (parent, pA, pB, thickW, thickH, mat) => {
    const vA = new THREE.Vector3(...pA);
    const vB = new THREE.Vector3(...pB);
    const dir = new THREE.Vector3().subVectors(vB, vA);
    const len = dir.length();
    if (len < 0.01) return null;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(len, thickH, thickW), mat);
    mesh.position.copy(vA).add(vB).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const registerRearClickable = (wallKey, p1, p2, yBot, yTop, decGroup, labelOverride = null) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / (edgeLen || 1);
    const nz = -(p2[0] - p1[0]) / (edgeLen || 1);
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);
    const wGeo = buildWallQuad(p1, p2, yBot, yTop, 3.5, false);
    const mesh = new THREE.Mesh(
      wGeo,
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
    );
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, yTop, 3.5, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    wallsMap.set(wallKey, {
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
    });
  };

  // 1) PART 6: Front-left mono-pitch stone+plaster shed with large double wooden door
  if (part6) {
    const [p6v0, p6v1, p6v2, p6v3] = part6.exterior;
    const elevs6 = part6.exterior.map(([x, z]) => getElevation(x, z));
    const base6 = Math.min(...elevs6) - 3.6;
    const stoneTop6 = 16.75;
    const yHigh6 = 19.15; // East (v0, v3)
    const yLow6 = 17.75; // West alley (v1, v2)
    buildingMaxY = Math.max(buildingMaxY, yHigh6 + 0.3);
    registerCollisionPoly(collisionPolys, b.id, part6);

    const p6Heights = [yHigh6, yLow6, yLow6, yHigh6];
    for (let i = 0; i < 4; i++) {
      const a = part6.exterior[i];
      const bPt = part6.exterior[(i + 1) % 4];
      const yA = p6Heights[i];
      const yB = p6Heights[(i + 1) % 4];
      addSlopedQuad(group, a, bPt, base6, base6, stoneTop6, stoneTop6, rearWarmStoneMat, 3.2, 3.0);
      addSlopedQuad(
        group,
        a,
        bPt,
        stoneTop6,
        stoneTop6,
        yA,
        yB,
        i === 2 ? materials.c15GreyPlaster : rearWarmStoneMat,
        i === 2 ? 3.8 : 3.2,
        i === 2 ? 3.4 : 3.0
      );
    }

    // North courtyard facade e2 (v2 -> v3, s=0 is East/LEFT v3, s=1 is West/RIGHT v2)
    const p6Dec = new THREE.Group();
    p6Dec.userData = { buildingId: b.id, wallKey: `${part6.id}_e2`, isFacadeDetail: true, isMainDetail: false };
    const p6Len = Math.hypot(p6v3[0] - p6v2[0], p6v3[1] - p6v2[1]);
    const p6nx = (p6v3[1] - p6v2[1]) / p6Len;
    const p6nz = -(p6v3[0] - p6v2[0]) / p6Len;
    const p6Placer = createFacadePlacer(p6v2, p6v3, p6nx, p6nz, getElevation);

    // Large double wooden garage door with heavy dark-timber frame
    const dGround = p6Placer.groundAtS(0.5);
    const dW = 2.48;
    const dH = 2.18;
    const dHolder = p6Placer.placeOnFacade(0.5, dGround - 0.06 + dH * 0.5, 0.02);
    addBox(dHolder, dW + 0.30, 0.16, 0.22, darkBeamMat, 0, dH * 0.5 + 0.06, 0.07, true);
    addBox(dHolder, 0.16, dH + 0.12, 0.20, darkBeamMat, -dW * 0.5 - 0.07, 0, 0.06, true);
    addBox(dHolder, 0.16, dH + 0.12, 0.20, darkBeamMat, dW * 0.5 + 0.07, 0, 0.06, true);
    addBox(dHolder, dW, dH, 0.08, materials.c15RearWoodDoor, 0, 0, 0.03, true, true);
    // Subtle center stile & latch handle
    addBox(dHolder, 0.05, dH, 0.04, darkBeamMat, 0, 0, 0.065);
    addBox(dHolder, 0.04, 0.14, 0.05, materials.iron, 0.09, -0.05, 0.08);
    p6Dec.add(dHolder);

    // Overhanging curved clay-tile canopy (tejadillo) above wooden door
    const cW = 3.88;
    const cProj = 0.72;
    const cHolder = p6Placer.placeOnFacade(0.5, 16.40, 0.0);
    for (let r = 0; r < 6; r++) {
      const rx = ((r / 5) - 0.5) * (cW - 0.42);
      addBox(cHolder, 0.12, 0.14, cProj, darkBeamMat, rx, 0.0, cProj * 0.5 - 0.02, true);
    }
    const cDeckTilt = Math.atan2(0.54, 0.78);
    const cDeckLen = Math.hypot(0.54, 0.78);
    const cDeckGrp = new THREE.Group();
    cDeckGrp.position.set(0, 0.25, 0.39);
    cDeckGrp.rotation.x = cDeckTilt;
    const deckMat = tejadilloTileMat.clone();
    addBox(cDeckGrp, cW + 0.06, 0.07, cDeckLen, deckMat, 0, 0, 0, true, true);
    // 14 curved barrel tiles running downhill along the slope (pre-rotated to avoid Euler order trap)
    const tileBarrelGeo = new THREE.CylinderGeometry(0.095, 0.105, cDeckLen + 0.08, 8, 1, false, 0, Math.PI);
    tileBarrelGeo.rotateZ(Math.PI / 2);
    tileBarrelGeo.rotateY(Math.PI / 2);
    for (let t = 0; t < 14; t++) {
      const tx = ((t + 0.5) / 14 - 0.5) * cW;
      const tile = new THREE.Mesh(tileBarrelGeo, tejadilloTileMat);
      tile.position.set(tx, 0.025, 0.02);
      tile.castShadow = true;
      tile.receiveShadow = true;
      cDeckGrp.add(tile);
    }
    cHolder.add(cDeckGrp);
    p6Dec.add(cHolder);

    // Small horizontal white-framed window centered in grey plaster upper wall
    const wHolder = p6Placer.placeOnFacade(0.5, 17.48, 0.02);
    addBox(wHolder, 0.64, 0.42, 0.10, winWhiteMat, 0, 0, 0.03, true);
    addBox(wHolder, 0.53, 0.31, 0.08, materials.darkGlass, 0, 0, 0.055);
    p6Dec.add(wHolder);

    // Pale grey-beige vertical downspout (bajante) at right/West front corner + top bend elbow
    const dsHolder = p6Placer.placeOnFacade(0.96, 15.70, 0.09);
    const dsPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.0, 10), downspoutMat);
    dsPipe.castShadow = true;
    dsHolder.add(dsPipe);
    const dsElbow = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.12, 0.18), downspoutMat);
    dsElbow.position.set(0, 1.98, -0.05);
    dsHolder.add(dsElbow);
    for (const sy of [-0.65, 0.95]) {
      const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.06, 10), darkFasciaMat);
      strap.position.y = sy;
      dsHolder.add(strap);
    }
    p6Dec.add(dsHolder);
    group.add(p6Dec);

    // Mono-pitch corrugated grey roof sloping East -> West with 0.24 m overhangs following wall pitch
    const p6OvN = offsetEdge(p6v2, p6v3, 0.24);
    const p6OvS = offsetEdge(p6v0, p6v1, 0.24);
    const r6E = [-p6OvN[1], p6OvN[0]];
    const p6NE = [p6v3[0] + p6OvN[0] - r6E[0], yHigh6 + 0.12, p6v3[1] + p6OvN[1] - r6E[1]];
    const p6NW = [p6v2[0] + p6OvN[0] + r6E[0], yLow6 - 0.10, p6v2[1] + p6OvN[1] + r6E[1]];
    const p6SW = [p6v1[0] + p6OvS[0] + r6E[0], yLow6 - 0.10, p6v1[1] + p6OvS[1] + r6E[1]];
    const p6SE = [p6v0[0] + p6OvS[0] - r6E[0], yHigh6 + 0.12, p6v0[1] + p6OvS[1] - r6E[1]];
    // Order NW -> SW -> SE -> NE so u runs N-S and corrugated ridges flow downhill E -> W
    addRoofQuad(group, p6NW, p6SW, p6SE, p6NE, corrugatedRoofMat, 2.8, 3.2);
    // Dark verge trim along sloped North edge & horizontal gutter along low West eave
    addBeam3D(group, p6NE, p6NW, 0.09, 0.11, darkFasciaMat);
    addBeam3D(group, [p6NW[0], p6NW[1] - 0.05, p6NW[2]], [p6SW[0], p6SW[1] - 0.05, p6SW[2]], 0.10, 0.10, darkFasciaMat);

    registerRearClickable(`${part6.id}_e2`, p6v2, p6v3, dGround - 0.15, yHigh6, p6Dec, 'Cobertizo trasero (Portón de madera)');
  }

  // 2) PART 5: Mid-alley mono-pitch stone shed behind part6
  if (part5) {
    const [p5v0, p5v1, p5v2, p5v3, p5v4] = part5.exterior;
    const base5 = Math.min(...part5.exterior.map(([x, z]) => getElevation(x, z))) - 3.6;
    const yHigh5 = 20.15; // East (v0, v3, v4)
    const yLow5 = 18.65; // West alley (v1, v2)
    buildingMaxY = Math.max(buildingMaxY, yHigh5 + 0.3);
    registerCollisionPoly(collisionPolys, b.id, part5);

    const p5Heights = [yHigh5, yLow5, yLow5, yHigh5, yHigh5];
    for (let i = 0; i < part5.exterior.length; i++) {
      addSlopedQuad(
        group,
        part5.exterior[i],
        part5.exterior[(i + 1) % part5.exterior.length],
        base5,
        base5,
        p5Heights[i],
        p5Heights[(i + 1) % part5.exterior.length],
        rearWarmStoneMat,
        3.2,
        3.0
      );
    }

    const p5OvN = offsetEdge(p5v2, p5v3, 0.22);
    const p5OvS = offsetEdge(p5v0, p5v1, 0.22);
    const p5NE = [p5v3[0] + p5OvN[0] + 0.22, yHigh5 + 0.05, p5v3[1] + p5OvN[1]];
    const p5NW = [p5v2[0] + p5OvN[0] - 0.22, yLow5 - 0.03, p5v2[1] + p5OvN[1]];
    const p5SW = [p5v1[0] + p5OvS[0] - 0.22, yLow5 - 0.03, p5v1[1] + p5OvS[1]];
    const p5SE = [p5v0[0] + p5OvS[0] + 0.22, yHigh5 + 0.05, p5v0[1] + p5OvS[1]];
    addRoofQuad(group, p5NW, p5SW, p5SE, p5NE, corrugatedRoofMat, 2.8, 3.2);
    addBeam3D(group, p5NE, p5NW, 0.09, 0.11, darkFasciaMat);

    const p5Dec = new THREE.Group();
    group.add(p5Dec);
    registerRearClickable(`${part5.id}_e1`, p5v1, p5v2, getElevation(p5v1[0], p5v1[1]) - 0.15, yLow5, p5Dec, 'Anexo lateral (Callejón)');
  }

  // 3) PART 4: Tall 2-story rustic stone barn behind part5 & East of passage part3
  if (part4) {
    const ext4 = part4.exterior;
    const base4 = Math.min(...ext4.map(([x, z]) => getElevation(x, z))) - 3.6;
    const wallTop4 = 21.45;
    buildingMaxY = Math.max(buildingMaxY, wallTop4 + 1.5);
    registerCollisionPoly(collisionPolys, b.id, part4);

    for (let i = 0; i < ext4.length; i++) {
      const p1 = ext4[i];
      const p2 = ext4[(i + 1) % ext4.length];
      addSlopedQuad(group, p1, p2, base4, base4, wallTop4, wallTop4, rearWarmStoneMat, 3.3, 3.1);
      const dec4 = new THREE.Group();
      // Subtle openings only on non-shared exterior faces (skip e4 shared with part3, e6 shared with part5)
      if (i !== 4 && i !== 6) {
        const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
        if (edgeLen >= 3.8) {
          const eG = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
          decorateStoneSecondaryFacade(dec4, p1, p2, eG, wallTop4, part4.floors, localMats);
        }
      }
      group.add(dec4);
      registerRearClickable(`${part4.id}_e${i}`, p1, p2, getElevation((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5) - 0.15, wallTop4, dec4);
    }

    // Low 4-sided hipped corrugated grey roof matching image_2.png (NO tall gable, NO chimneys)
    const refEdge = [ext4[3], ext4[4]];
    const rdx = refEdge[1][0] - refEdge[0][0];
    const rdz = refEdge[1][1] - refEdge[0][1];
    const rlen = Math.hypot(rdx, rdz) || 1;
    const rux = rdx / rlen;
    const ruz = rdz / rlen;
    const rvx = -ruz;
    const rvz = rux;
    let bMinU = Infinity, bMaxU = -Infinity, bMinV = Infinity, bMaxV = -Infinity;
    for (const [px, pz] of ext4) {
      const u = px * rux + pz * ruz;
      const v = px * rvx + pz * rvz;
      if (u < bMinU) bMinU = u;
      if (u > bMaxU) bMaxU = u;
      if (v < bMinV) bMinV = v;
      if (v > bMaxV) bMaxV = v;
    }
    const cx4 = ((bMinU + bMaxU) * 0.5) * rux + ((bMinV + bMaxV) * 0.5) * rvx;
    const cz4 = ((bMinU + bMaxU) * 0.5) * ruz + ((bMinV + bMaxV) * 0.5) * rvz;
    const eave4 = 0.42;
    const halfL4 = (bMaxU - bMinU) * 0.5 + eave4;
    const halfW4 = (bMaxV - bMinV) * 0.5 + eave4;
    const ridgeH4 = 1.35;
    const ridgeHalfL4 = Math.max(0.8, halfL4 - halfW4 * 0.85);
    const pt4 = (u, v, y) => [cx4 + u * rux + v * rvx, y, cz4 + u * ruz + v * rvz];
    const r0 = pt4(-ridgeHalfL4, 0, wallTop4 + ridgeH4);
    const r1 = pt4(+ridgeHalfL4, 0, wallTop4 + ridgeH4);
    const a0 = pt4(-halfL4, -halfW4, wallTop4 - 0.12);
    const a1 = pt4(+halfL4, -halfW4, wallTop4 - 0.12);
    const b0 = pt4(-halfL4, +halfW4, wallTop4 - 0.12);
    const b1 = pt4(+halfL4, +halfW4, wallTop4 - 0.12);
    addRoofQuad(group, a0, a1, r1, r0, corrugatedRoofMat, 3.0, 2.8);
    addRoofQuad(group, b1, b0, r0, r1, corrugatedRoofMat, 3.0, 2.8);
    const hipGeo = new THREE.BufferGeometry();
    hipGeo.setAttribute('position', new THREE.Float32BufferAttribute([...b0, ...a0, ...r0, ...a1, ...b1, ...r1], 3));
    hipGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, halfW4 / 1.5, 0, halfW4 / 3.0, 1.4, 0, 0, halfW4 / 1.5, 0, halfW4 / 3.0, 1.4], 2));
    hipGeo.computeVertexNormals();
    const hipMesh = new THREE.Mesh(hipGeo, corrugatedRoofMat);
    hipMesh.castShadow = true;
    hipMesh.receiveShadow = true;
    group.add(hipMesh);

    for (const [pA, pB] of [[r0, r1], [r0, a0], [r0, b0], [r1, a1], [r1, b1], [a0, a1], [b0, b1], [a0, b0], [a1, b1]]) {
      addBeam3D(group, pA, pB, 0.10, 0.10, darkFasciaMat);
    }
    const soffitFrame = new THREE.Group();
    soffitFrame.position.set(cx4, 0, cz4);
    soffitFrame.rotation.y = Math.atan2(-ruz, rux);
    addBox(soffitFrame, halfL4 * 2 - 0.1, 0.10, halfW4 * 2 - 0.1, darkBeamMat, 0, wallTop4 - 0.08, 0, false, true);
    group.add(soffitFrame);
    // Small dark timber rafter tails along part4 North eave (e5/e6)
    const p4nA = ext4[5];
    const p4nB = ext4[0];
    const p4nLen = Math.hypot(p4nB[0] - p4nA[0], p4nB[1] - p4nA[1]);
    const p4nOut = offsetEdge(p4nA, p4nB, 0.24);
    for (let k = 0; k < 8; k++) {
      const tp = lerp2(p4nA, p4nB, (k + 0.5) / 8);
      addBeam3D(
        group,
        [tp[0] - p4nOut[0] * 0.4, wallTop4 - 0.16, tp[1] - p4nOut[1] * 0.4],
        [tp[0] + p4nOut[0] * 1.4, wallTop4 - 0.24, tp[1] + p4nOut[1] * 1.4],
        0.10,
        0.12,
        darkBeamMat
      );
    }
    void p4nLen;
  }

  // 4) PART 3: TRUE OPEN WALKABLE COVERED PASSAGEWAY + SUPPORTING WEST STONE/PLASTER WING
  if (part3) {
    const [p3v0, p3v1, p3v2, p3v3] = part3.exterior; // v0=NW, v1=NE(part4), v2=SE(part4), v3=SW
    const ptN = (t) => lerp2(p3v1, p3v0, t); // t=0 East (part4), t=1 West
    const ptS = (t) => lerp2(p3v2, p3v3, t);
    const tPass = 0.36; // ~3.83 m wide open covered passageway (t=0..0.36)

    const base3 = Math.min(...part3.exterior.map(([x, z]) => getElevation(x, z))) - 3.6;
    const yBeamBot = 18.60;
    const yNorthEave = 18.90;
    const ySouthRidge = 19.85;
    const yLedge = 16.95;
    buildingMaxY = Math.max(buildingMaxY, ySouthRidge + 0.2);

    // Closed West wing polygon (t=0.36..1.00): ONLY this half has collision so East passage is walkable!
    const wNE = ptN(tPass);
    const wNW = ptN(1.0);
    const wSW = ptS(1.0);
    const wSE = ptS(tPass);
    registerCollisionPoly(collisionPolys, b.id, { exterior: [wNW, wNE, wSE, wSW], holes: [] });

    // Lower warm rubble stone base (base3 -> yLedge) on all 4 walls of West wing
    addSlopedQuad(group, wNE, wNW, base3, base3, yLedge, yLedge, rearWarmStoneMat, 3.2, 3.0);
    addSlopedQuad(group, wNW, wSW, base3, base3, yLedge, yLedge, rearWarmStoneMat, 3.2, 3.0);
    addSlopedQuad(group, wSW, wSE, base3, base3, yLedge, yLedge, rearWarmStoneMat, 3.2, 3.0);
    addSlopedQuad(group, wSE, wNE, base3, base3, yLedge, yLedge, rearWarmStoneMat, 3.2, 3.0);

    // Subtle stone ledge cap along inner East passage pier wall (t=0.36) + wooden fence/rail slats
    addBeam3D(group, [wNE[0], yLedge + 0.04, wNE[1]], [wSE[0], yLedge + 0.04, wSE[1]], 0.18, 0.08, rearWarmStoneMat);
    const railA = ptN(0.42);
    const railB = ptN(0.60);
    addBeam3D(group, [railA[0], 17.52, railA[1]], [railB[0], 17.52, railB[1]], 0.07, 0.07, darkBeamMat);
    addBeam3D(group, [railA[0], 17.24, railA[1]], [railB[0], 17.24, railB[1]], 0.06, 0.06, darkBeamMat);
    for (let k = 0; k < 6; k++) {
      const rp = lerp2(railA, railB, k / 5);
      addBox(group, 0.055, 0.62, 0.055, darkBeamMat, rp[0], 17.25, rp[1], true);
    }

    // Upper walls (yLedge -> roof): grey plaster on pier bay (t=0.36..0.56 North) & warm stone elsewhere
    const pPierEnd = ptN(0.56);
    addSlopedQuad(group, wNE, pPierEnd, yLedge, yLedge, yNorthEave, yNorthEave, materials.c15GreyPlaster, 3.4, 3.2);
    addSlopedQuad(group, pPierEnd, wNW, yLedge, yLedge, yNorthEave, yNorthEave, rearWarmStoneMat, 3.2, 3.0);
    addSlopedQuad(group, wNW, wSW, yLedge, yLedge, yNorthEave, ySouthRidge, rearWarmStoneMat, 3.2, 3.0);
    addSlopedQuad(group, wSW, wSE, yLedge, yLedge, ySouthRidge, ySouthRidge, rearWarmStoneMat, 3.2, 3.0);
    addSlopedQuad(group, wSE, wNE, yLedge, yLedge, ySouthRidge, yNorthEave, rearWarmStoneMat, 3.2, 3.0);

    // Compact lush irregular green shrub cluster tucked at right-hand base corner of pier (t ~ 0.54, North)
    const bushPt = ptN(0.54);
    const bushG = getElevation(bushPt[0], bushPt[1] - 0.55);
    const bushAltMat = new THREE.MeshStandardMaterial({ color: 0x355329, roughness: 0.90, metalness: 0.0 });
    const bushRng = (i) => ((i * 73 + 17) % 29) / 29;
    for (let bi = 0; bi < 14; bi++) {
      const rad = 0.20 + bushRng(bi * 2) * 0.18;
      const dome = new THREE.Mesh(
        new THREE.IcosahedronGeometry(rad, 0),
        bi % 3 === 0 ? bushAltMat : materials.c15Foliage
      );
      dome.scale.set(0.95 + bushRng(bi + 4) * 0.5, 0.72 + bushRng(bi + 3) * 0.45, 0.8 + bushRng(bi + 7) * 0.35);
      dome.position.set(
        bushPt[0] + (bushRng(bi + 1) - 0.5) * 1.45,
        bushG + 0.18 + bushRng(bi + 5) * 0.96,
        bushPt[1] - 0.32 - bushRng(bi + 2) * 0.46
      );
      dome.rotation.set(bushRng(bi) * 1.8, bushRng(bi + 9) * Math.PI, bushRng(bi + 6) * 1.4);
      dome.castShadow = true;
      dome.receiveShadow = true;
      group.add(dome);
    }

    // Open covered passage framing (t=0.00..0.36): flush lintel beams + ceiling joists + plank underside
    const nbA = ptN(0.0);
    const nbB = ptN(tPass + 0.01);
    const sbA = ptS(0.0);
    const sbB = ptS(tPass + 0.01);
    addBeam3D(group, [nbA[0], yBeamBot + 0.14, nbA[1]], [nbB[0], yBeamBot + 0.14, nbB[1]], 0.30, 0.28, darkBeamMat);
    addBeam3D(group, [sbA[0], yBeamBot + 0.14, sbA[1]], [sbB[0], yBeamBot + 0.14, sbB[1]], 0.30, 0.28, darkBeamMat);
    for (let j = 0; j < 6; j++) {
      const jt = 0.03 + (j / 5) * (tPass - 0.04);
      const jN = ptN(jt);
      const jS = ptS(jt);
      addBeam3D(group, [jN[0], yBeamBot + 0.26, jN[1]], [jS[0], yBeamBot + 0.26, jS[1]], 0.15, 0.17, darkBeamMat);
    }
    // Dark timber plank ceiling underside visible when walking beneath the roof
    const ceilMat = new THREE.MeshStandardMaterial({ color: 0x3b2d22, roughness: 0.92, side: THREE.DoubleSide });
    addRoofQuad(
      group,
      [ptN(-0.02)[0], yBeamBot + 0.36, ptN(-0.02)[1]],
      [ptN(tPass + 0.02)[0], yBeamBot + 0.36, ptN(tPass + 0.02)[1]],
      [ptS(tPass + 0.02)[0], yBeamBot + 0.36, ptS(tPass + 0.02)[1]],
      [ptS(-0.02)[0], yBeamBot + 0.36, ptS(-0.02)[1]],
      ceilMat,
      2.6,
      2.6
    );

    // Continuous dark Pyrenean losa roof over ALL of part3 (t=0..1), tucked into part4 on East
    const p3OvN = offsetEdge(p3v0, p3v1, 0.36);
    const p3OvS = offsetEdge(p3v2, p3v3, 0.30);
    const eN = ptN(-0.015);
    const wN = ptN(1.024);
    const eS = ptS(-0.015);
    const wS = ptS(1.024);
    const r3NE = [eN[0] + p3OvN[0], yNorthEave - 0.08, eN[1] + p3OvN[1]];
    const r3NW = [wN[0] + p3OvN[0], yNorthEave - 0.08, wN[1] + p3OvN[1]];
    const r3SW = [wS[0] + p3OvS[0], ySouthRidge + 0.06, wS[1] + p3OvS[1]];
    const r3SE = [eS[0] + p3OvS[0], ySouthRidge + 0.06, eS[1] + p3OvS[1]];
    addRoofQuad(group, r3NE, r3NW, r3SW, r3SE, passageLosaMat, 2.8, 2.4);
    // Dark timber fascia along North eave & small wooden rafter tails underneath
    addBeam3D(group, r3NE, r3NW, 0.10, 0.11, darkFasciaMat);
    for (let rk = 0; rk < 12; rk++) {
      const rt = (rk + 0.5) / 12;
      const pTop = lerp2(p3v1, p3v0, rt);
      addBeam3D(
        group,
        [pTop[0] - p3OvN[0] * 0.25, yNorthEave - 0.08, pTop[1] - p3OvN[1] * 0.25],
        [pTop[0] + p3OvN[0] * 1.0, yNorthEave - 0.17, pTop[1] + p3OvN[1] * 1.0],
        0.09,
        0.10,
        darkBeamMat
      );
    }

    // Clickable North face on closed West wing ONLY (clicks pass freely through open passage!)
    const p3Dec = new THREE.Group();
    group.add(p3Dec);
    registerRearClickable(`${part3.id}_west_n`, wNW, wNE, getElevation(wNE[0], wNE[1]) - 0.15, yNorthEave, p3Dec, 'Paso cubierto (Machón lateral)');
  }

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY: Math.max(buildingMaxY, unifiedEaveY + 3.4),
    lanternRefs,
    customFocus: {
      x: -36.5,
      z: 11.5,
      lookX: -50.5,
      lookZ: 22.0,
      pitch: 0.14,
    },
    customStyleLabel: 'Arquitectura real modelada en 3D (Casa Tomás: porche con columnas, balcón corrido y cubierta a 4 aguas)',
  };
}
