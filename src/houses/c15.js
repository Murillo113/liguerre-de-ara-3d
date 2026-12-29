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

  // 1. Elevated concrete/stone porch terrace (s=0.00..0.96, depth=1.90m)
  const porchW = eastLen * 0.96;
  const porchD = 1.9;
  const porchSkirtH = 2.4;
  const porchH = eastPlacer.placeOnFacade(0.48, porchTopY - porchSkirtH * 0.5, porchD * 0.5);
  addBox(porchH, porchW, porchSkirtH, porchD, materials.c15PorchConcrete, 0, 0, 0, true, true);
  // Subtle crisp top slab edge
  addBox(porchH, porchW + 0.08, 0.1, porchD + 0.08, materials.lintelStone, 0, porchSkirtH * 0.5 - 0.04, 0, true, true);
  eastDec.add(porchH);

  // 3 wide steps rising up to porch between the two columns (s=0.23)
  const stepHolder = eastPlacer.placeOnFacade(0.23, porchTopY, porchD);
  for (let st = 0; st < 3; st++) {
    const sy = -(st + 1) * 0.17 + 0.08;
    const sz = 0.22 + st * 0.32;
    addBox(stepHolder, 2.05, 0.24, 0.36, materials.c15PorchConcrete, 0, sy, sz, true, true);
  }
  eastDec.add(stepHolder);

  // Low stone corner planter bed at right (NE) edge of porch (s=0.925)
  const planterH = eastPlacer.placeOnFacade(0.925, porchTopY - 0.25, porchD * 0.65);
  addBox(planterH, 0.98, 0.72, 0.98, barnStoneMat, 0, 0, 0, true, true);
  addPottedBush(planterH, 0, 0.3, 0, 1.35, localMats);
  eastDec.add(planterH);

  // Potted terracotta bushes flanking steps & porch edge
  for (const [ps, pz, sc] of [
    [0.13, porchD - 0.25, 1.0],
    [0.33, porchD - 0.25, 1.08],
    [0.83, porchD - 0.3, 1.15],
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

  // 2. ONLY TWO classical white Tuscan columns on salmon-terracotta pedestals (s=0.06 & s=0.40)
  // Right half of the balcony (s=0.40..0.95) cantilevers without a 3rd column, matching the photo!
  const colSpanH = balconyDeckY - 0.22 - porchTopY; // ~2.94 m
  const pedH = 0.94;
  const shaftH = colSpanH - pedH - 0.22;
  for (const cs of [0.06, 0.4]) {
    const colH = eastPlacer.placeOnFacade(cs, porchTopY, 1.56);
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

  // 3. Full-width cantilevered 1st-floor balcony (s=0.01..0.95)
  const balW = eastLen * 0.94;
  const balD = 1.72;
  const balSlabH = eastPlacer.placeOnFacade(0.48, balconyDeckY - 0.12, balD * 0.5);
  // Salmon-terracotta fascia/front deck edge + white soffit underside
  addBox(balSlabH, balW, 0.24, balD, salmonPlinthMat, 0, 0, 0, true, true);
  addBox(balSlabH, balW - 0.08, 0.05, balD - 0.08, materials.c15ColumnWhite, 0, -0.13, 0);
  // Dark wrought-iron wrap-around continuous railing
  const railH = 0.98;
  const railTopY = 0.12 + railH;
  const railBotY = 0.2;
  const frontZ = balD * 0.5 - 0.06;
  addBox(balSlabH, balW - 0.04, 0.042, 0.042, materials.iron, 0, railTopY, frontZ);
  addBox(balSlabH, balW - 0.04, 0.032, 0.032, materials.iron, 0, railBotY, frontZ);
  addBox(balSlabH, balW - 0.04, 0.025, 0.025, materials.iron, 0, railTopY - 0.14, frontZ);
  const numBalBars = 42;
  for (let i = 0; i < numBalBars; i++) {
    const bx = ((i / (numBalBars - 1)) - 0.5) * (balW - 0.12);
    addBox(balSlabH, 0.022, railH, 0.022, materials.iron, bx, 0.12 + railH * 0.5, frontZ);
  }
  for (const sx of [-(balW * 0.5 - 0.04), balW * 0.5 - 0.04]) {
    addBox(balSlabH, 0.04, 0.042, balD - 0.08, materials.iron, sx, railTopY, 0);
    addBox(balSlabH, 0.032, 0.032, balD - 0.08, materials.iron, sx, railBotY, 0);
    for (let j = 0; j < 7; j++) {
      const bz = ((j / 6) - 0.5) * (balD - 0.14);
      addBox(balSlabH, 0.022, railH, 0.022, materials.iron, sx, 0.12 + railH * 0.5, bz);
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
    { s: 0.45, w: 1.1, h: 2.16, blind: 0.45 },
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

  // --- SECONDARY STONE BARNS & COVERED PASSAGE (part3, part4, part5, part6) ---
  for (const part of [part3, part4, part5, part6].filter(Boolean)) {
    const ext = part.exterior;
    if (!ext || ext.length < 3) continue;
    const elevs = ext.map(([x, z]) => getElevation(x, z));
    const minG = Math.min(...elevs);
    const maxG = Math.max(...elevs);
    const baseY = minG - 3.6;
    const wallTopY = maxG + 0.4 + Math.max(1, part.floors) * 2.8;
    if (wallTopY > buildingMaxY) buildingMaxY = wallTopY;

    registerCollisionPoly(collisionPolys, b.id, part);

    for (let i = 0; i < ext.length; i++) {
      const p1 = ext[i];
      const p2 = ext[(i + 1) % ext.length];
      const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      if (edgeLen < 0.05) continue;

      const wallKey = `${part.id}_e${i}`;
      const nx = (p2[1] - p1[1]) / edgeLen;
      const nz = -(p2[0] - p1[0]) / edgeLen;
      const midX = (p1[0] + p2[0]) * 0.5;
      const midZ = (p1[1] + p2[1]) * 0.5;
      const midGroundY = getElevation(midX, midZ);

      const wGeo = buildWallQuad(p1, p2, baseY, wallTopY, 3.5, false);
      const mesh = new THREE.Mesh(wGeo, barnStoneMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { buildingId: b.id, wallKey, isMainFacade: false };
      group.add(mesh);
      clickableMeshes.push(mesh);

      const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, wallTopY, 3.5, true);
      const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
      photoOverlay.position.set(nx * 0.035, 0, nz * 0.035);
      photoOverlay.visible = false;
      photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
      group.add(photoOverlay);

      const decGroup = new THREE.Group();
      decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: false };
      if (part === part4 && edgeLen >= 3.8) {
        const eG = (getElevation(p1[0], p1[1]) + getElevation(p2[0], p2[1])) * 0.5;
        decorateStoneSecondaryFacade(decGroup, p1, p2, eG, wallTopY, part.floors, localMats);
      }
      // Dark timber-lintelled passage portal on part6 North face (visible at end of alley in photo)
      if (part === part6 && i === 2) {
        const pPlacer = createFacadePlacer(p1, p2, nx, nz, getElevation);
        const pg = pPlacer.groundAtS(0.5);
        const portalH = pPlacer.placeOnFacade(0.5, pg, 0.03);
        addBox(portalH, 2.55, 0.24, 0.16, materials.darkTimber, 0, 2.85, 0.05, true);
        addBox(portalH, 2.25, 2.85, 0.09, materials.belfryDark, 0, 1.35, 0.03);
        decGroup.add(portalH);
      }
      group.add(decGroup);

      wallsMap.set(wallKey, {
        wallKey,
        label: getCardinalLabel(nx, nz, edgeLen),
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
      });
    }

    // Roofs for secondary barns
    if (part === part4 || part === part6) {
      const refEdge = part === part4 ? [ext[3], ext[4]] : [ext[1], ext[2]];
      const rdx = refEdge[1][0] - refEdge[0][0];
      const rdz = refEdge[1][1] - refEdge[0][1];
      const rlen = Math.hypot(rdx, rdz) || 1;
      const rux = rdx / rlen;
      const ruz = rdz / rlen;
      const rvx = -ruz;
      const rvz = rux;
      let bMinU = Infinity,
        bMaxU = -Infinity,
        bMinV = Infinity,
        bMaxV = -Infinity;
      for (const [px, pz] of ext) {
        const u = px * rux + pz * ruz;
        const v = px * rvx + pz * rvz;
        if (u < bMinU) bMinU = u;
        if (u > bMaxU) bMaxU = u;
        if (v < bMinV) bMinV = v;
        if (v > bMaxV) bMaxV = v;
      }
      const bOBB = {
        cx: ((bMinU + bMaxU) * 0.5) * rux + ((bMinV + bMaxV) * 0.5) * rvx,
        cz: ((bMinU + bMaxU) * 0.5) * ruz + ((bMinV + bMaxV) * 0.5) * rvz,
        ux: rux,
        uz: ruz,
        vx: rvx,
        vz: rvz,
        lenU: bMaxU - bMinU,
        lenV: bMaxV - bMinV,
      };
      addUnifiedGableRoof(group, bOBB, wallTopY, 0.44, barnRoofMat, barnStoneMat, materials, -1, false);
    } else {
      addFlatWingRoofCap(group, ext, wallTopY, barnRoofMat, 3.2);
    }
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
