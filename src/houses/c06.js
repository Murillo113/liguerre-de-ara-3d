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
 * Adds a simple stone-framed recessed window on C-06 rear/side walls.
 */
function addSecondaryStoneWindow(decGroup, p1, p2, s, y, w, h, materials, getElevation) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  const nx = dz / len;
  const nz = -dx / len;
  const placer = createFacadePlacer(p1, p2, nx, nz, getElevation);
  const holder = placer.placeOnFacade(s, y, 0.02);
  addBox(holder, w + 0.22, 0.14, 0.12, materials.c06CutStone, 0, h * 0.5 + 0.06, 0.04, true);
  addBox(holder, w + 0.22, 0.12, 0.16, materials.c06CutStone, 0, -h * 0.5 - 0.05, 0.06, true);
  addBox(holder, w, h, 0.06, materials.belfryDark, 0, 0, 0.02);
  addBox(holder, w - 0.12, h - 0.1, 0.04, materials.c06WoodShutter, 0, 0, 0.042);
  decGroup.add(holder);
}

/**
 * Builds a traditional black wrought-iron wall lantern (farol de pared)
 * returning { glassMat, light } for dawn/dusk illumination.
 */
function addC06WallLantern(parent, armLen, materials) {
  const lamp = new THREE.Group();
  addBox(lamp, 0.06, 0.34, 0.05, materials.iron, 0, -0.05, 0.03);
  addBox(lamp, 0.04, 0.04, armLen, materials.iron, 0, 0.08, armLen * 0.5);
  const brace = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.32, 0.028), materials.iron);
  brace.position.set(0, -0.05, armLen * 0.36);
  brace.rotation.x = 0.76;
  lamp.add(brace);

  const curl = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 12), materials.iron);
  curl.rotation.y = Math.PI / 2;
  curl.position.set(0, -0.01, armLen * 0.24);
  lamp.add(curl);

  const hz = armLen - 0.04;
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.16, 4), materials.iron);
  cap.rotation.y = Math.PI / 4;
  cap.position.set(0, 0.02, hz);
  lamp.add(cap);

  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xffe4b0,
    emissive: 0xffb347,
    emissiveIntensity: 0.18,
    roughness: 0.28,
  });
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.08, 0.27, 4), glassMat);
  glass.rotation.y = Math.PI / 4;
  glass.position.set(0, -0.15, hz);
  lamp.add(glass);

  const baseCap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.04, 0.06, 4), materials.iron);
  baseCap.rotation.y = Math.PI / 4;
  baseCap.position.set(0, -0.31, hz);
  lamp.add(baseCap);

  const light = new THREE.PointLight(0xffb860, 0.0, 20, 1.65);
  light.position.set(0, -0.22, hz + 0.22);
  lamp.add(light);

  parent.add(lamp);
  return { glassMat, light };
}

/**
 * Adds a sculpted stepped stone corbel (ménsula) under a balcony slab.
 */
function addStoneCorbel(parent, x, y, z, mat) {
  addBox(parent, 0.17, 0.10, 0.54, mat, x, y + 0.10, z, true);
  addBox(parent, 0.15, 0.10, 0.39, mat, x, y, z - 0.075, true);
  addBox(parent, 0.14, 0.09, 0.24, mat, x, y - 0.09, z - 0.15, true);
}

/**
 * Builds a single belly-bowed wrought-iron baluster (forja panzuda) curving outward
 * at the waist and sweeping back toward the top rail.
 */
function addBellyBaluster(parent, x, baseY, railH, frontZ, mat, outDir = 'z') {
  const bellyOut = 0.095;
  const segs = [
    [0.0, 0.0, 0.24, bellyOut * 0.85],
    [0.24, bellyOut * 0.85, 0.54, bellyOut],
    [0.54, bellyOut, 0.82, bellyOut * 0.45],
    [0.82, bellyOut * 0.45, 1.0, 0.0],
  ];
  for (const [f0, o0, f1, o1] of segs) {
    const y0 = baseY + f0 * railH;
    const y1 = baseY + f1 * railH;
    const dy = y1 - y0;
    const dO = o1 - o0;
    const len = Math.hypot(dy, dO);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.018, len + 0.008, 0.018), mat);
    const midY = (y0 + y1) * 0.5;
    const midO = (o0 + o1) * 0.5;
    if (outDir === 'z') {
      bar.position.set(x, midY, frontZ + midO);
      bar.rotation.x = Math.atan2(dO, dy);
    } else {
      bar.position.set(x + (outDir === 'x+' ? midO : -midO), midY, frontZ);
      bar.rotation.z = (outDir === 'x+' ? -1 : 1) * Math.atan2(dO, dy);
    }
    parent.add(bar);
  }
}

/**
 * Builds a belly-bowed Aragonese balcony (forja panzuda) with slab, sculpted corbels,
 * front & side curved iron balusters, lower decorative rings, and warm top handrail accent.
 */
function buildC06BellyBalcony(holder, slabW, slabD, numCorbels, materials, warmTopRail = false) {
  // Slab sits at local y = 0
  addBox(holder, slabW, 0.12, slabD, materials.c06CutStone, 0, -0.06, slabD * 0.5 + 0.02, true, true);

  for (let i = 0; i < numCorbels; i++) {
    const t = numCorbels === 1 ? 0.5 : i / (numCorbels - 1);
    const cx = (t - 0.5) * (slabW - 0.42);
    addStoneCorbel(holder, cx, -0.26, slabD * 0.46, materials.c06CutStone);
  }

  const railH = 0.96;
  const fz = slabD - 0.04;
  const rw = slabW - 0.08;
  const topMat = warmTopRail ? materials.c06RailTop : materials.iron;

  // Front horizontal rails
  addBox(holder, rw, 0.036, 0.036, topMat, 0, railH, fz);
  addBox(holder, rw, 0.022, 0.022, materials.iron, 0, railH - 0.16, fz + 0.038);
  addBox(holder, rw, 0.026, 0.026, materials.iron, 0, 0.24, fz + 0.08);
  addBox(holder, rw, 0.03, 0.03, materials.iron, 0, 0.04, fz);

  const numBars = Math.max(10, Math.round(rw * 6.8));
  for (let i = 0; i < numBars; i++) {
    const bx = (i / (numBars - 1) - 0.5) * (rw - 0.06);
    addBellyBaluster(holder, bx, 0.02, railH - 0.02, fz, materials.iron, 'z');
    if (i < numBars - 1 && i % 2 === 0) {
      const mx = bx + (rw - 0.06) / ((numBars - 1) * 2);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 5, 10), materials.iron);
      ring.position.set(mx, 0.13, fz + 0.048);
      holder.add(ring);
    }
  }

  // Bowed side returns
  for (const sgn of [-1, 1]) {
    const sx = sgn * (rw * 0.5 - 0.01);
    const outDir = sgn > 0 ? 'x+' : 'x-';
    addBox(holder, 0.03, 0.034, slabD - 0.06, topMat, sx, railH, slabD * 0.5 + 0.01);
    addBox(holder, 0.026, 0.026, slabD - 0.06, materials.iron, sx, 0.04, slabD * 0.5 + 0.01);
    for (let j = 0; j < 4; j++) {
      const bz = 0.14 + (j / 3) * (slabD - 0.2);
      addBellyBaluster(holder, sx, 0.02, railH - 0.02, bz, materials.iron, outDir);
    }
  }
}

/**
 * Builds a recessed balcony doorway or window closed with warm chestnut vertical-plank shutters.
 */
function buildC06ShutteredOpening(holder, w, h, hasSill, materials, lintelExtraW = 0.34, lintelH = 0.22) {
  addBox(holder, w + lintelExtraW, lintelH, 0.14, materials.c06CutStone, 0, h * 0.5 + lintelH * 0.45, 0.04, true);
  if (hasSill) {
    addBox(holder, w + 0.24, 0.11, 0.18, materials.c06CutStone, 0, -h * 0.5 - 0.05, 0.06, true);
  }
  addBox(holder, w + 0.08, h + 0.04, 0.06, materials.belfryDark, 0, 0, 0.022);
  addBox(holder, w, h, 0.045, materials.c06WoodShutter, 0, 0, 0.046);
  // Subtle recessed central double-leaf seam line
  addBox(holder, 0.022, h - 0.06, 0.02, materials.belfryDark, 0, 0, 0.066);
}

/**
 * Adds the tall slender Sobrarbe espantabrujas stone chimney on the East roof slope.
 */
function addC06EspantabrujasChimney(parent, x, y, z, materials) {
  const ch = new THREE.Group();
  ch.position.set(x, y, z);

  // Cylindrical weathered stone shaft buried cleanly into roof slope
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 3.0, 12), materials.c06CutStone);
  shaft.position.y = 0.7;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  ch.add(shaft);

  // Lower circular collar ring
  const lowerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.32, 0.11, 12), materials.c06CutStone);
  lowerRing.position.y = 2.02;
  lowerRing.castShadow = true;
  ch.add(lowerRing);

  // Dark recessed smoke vent band
  const ventBand = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.23, 0.28, 12), materials.belfryDark);
  ventBand.position.y = 2.21;
  ch.add(ventBand);

  // Upper circular collar ring + thin struts
  const upperRing = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.35, 0.11, 12), materials.c06CutStone);
  upperRing.position.y = 2.40;
  upperRing.castShadow = true;
  ch.add(upperRing);

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.30, 0.06), materials.c06CutStone);
    strut.position.set(Math.cos(ang) * 0.23, 2.21, Math.sin(ang) * 0.23);
    ch.add(strut);
  }

  // Conical stone cap + pointed espantabrujas finial tip
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.42, 12), materials.c06CutStone);
  cap.position.y = 2.66;
  cap.castShadow = true;
  ch.add(cap);

  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.44, 10), materials.c06CutStone);
  finial.position.y = 3.04;
  finial.castShadow = true;
  ch.add(finial);

  parent.add(ch);
}

/**
 * Casa C-06 (C/ Única, nº 9 — Casa Rural): mampostería tradicional del Sobrarbe,
 * cubierta a dos aguas de losa con hastial frontal, chimenea espantabrujas,
 * portón adintelado con chapa inferior negra y mirilla, placa verde CR, caja eléctrica,
 * buzón, banco corrido de piedra de tres patas, placa caliza horizontal, balcón corrido
 * panzudo en planta 1ª, balcón simple panzudo + ventana en planta 2ª, contraventanas
 * de madera castaña y farol de pared en el callejón Este.
 */
export function buildHouseC06(group, b, getElevation, materials, clickableMeshes, collisionPolys) {
  const wallsMap = new Map();
  let mainFacadeInfo = null;
  const lanternRefs = [];

  const part1 = b.parts[0];
  registerCollisionPoly(collisionPolys, b.id, part1);

  // Clean 4-corner footprint merging redundant collinear Catastro vertices (v7, v1, v2, v5)
  const SW = [14.35, -11.40]; // elev ~10.48 m (viewer's LEFT on South facade)
  const SE = [22.35, -9.35];  // elev ~10.19 m (viewer's RIGHT on South facade)
  const NW = [17.25, -22.74]; // elev ~9.96 m
  const NE = [25.33, -20.74]; // elev ~9.45 m

  const swG = getElevation(SW[0], SW[1]);
  const seG = getElevation(SE[0], SE[1]);
  const gMid = (swG + seG) * 0.5;
  const minG = Math.min(swG, seG, getElevation(NW[0], NW[1]), getElevation(NE[0], NE[1]));
  const baseY = minG - 3.6;
  const eaveY = swG + 7.35; // ~17.83 m (stout 3-story Pyrenean proportions)
  const buildingMaxY = eaveY + 4.4;

  const rubbleMat = new THREE.MeshStandardMaterial({
    map: materials.c06RubbleStone.map,
    bumpMap: materials.c06RubbleStone.bumpMap,
    bumpScale: 0.13,
    roughness: 0.91,
    metalness: 0.02,
  });
  const slateRoofMat = createRoofMaterial(materials.c06RoofSlate, 1.0, 1.0);

  const registerWall = (wallKey, label, p1, p2, tileScale, isFront = false) => {
    const edgeLen = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const nx = (p2[1] - p1[1]) / edgeLen;
    const nz = -(p2[0] - p1[0]) / edgeLen;
    const midX = (p1[0] + p2[0]) * 0.5;
    const midZ = (p1[1] + p2[1]) * 0.5;
    const midGroundY = getElevation(midX, midZ);

    const wGeo = buildWallQuad(p1, p2, baseY, eaveY, tileScale, false);
    const mesh = new THREE.Mesh(wGeo, rubbleMat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { buildingId: b.id, wallKey, isMainFacade: isFront };
    group.add(mesh);
    clickableMeshes.push(mesh);

    const photoGeo = buildWallQuad(p1, p2, midGroundY - 0.15, eaveY, tileScale, true);
    const photoOverlay = new THREE.Mesh(photoGeo, new THREE.MeshStandardMaterial({ visible: false }));
    photoOverlay.position.set(nx * 0.04, 0, nz * 0.04);
    photoOverlay.visible = false;
    photoOverlay.userData = { buildingId: b.id, wallKey, isPhotoOverlay: true };
    group.add(photoOverlay);

    const decGroup = new THREE.Group();
    decGroup.userData = { buildingId: b.id, wallKey, isFacadeDetail: true, isMainDetail: isFront };
    group.add(decGroup);

    const info = {
      wallKey,
      label,
      mesh,
      overlayMesh: photoOverlay,
      decGroup,
      width: edgeLen,
      height: eaveY - (midGroundY - 0.15),
      midX,
      midZ,
      midGroundY,
      nx,
      nz,
      hasPhoto: false,
      photoDataUrl: null,
    };
    wallsMap.set(wallKey, info);
    return info;
  };

  // --- 1. CLEAN 4-WALL ENVELOPE (CCW winding -> outward normals) ---
  const frontLen = Math.hypot(SW[0] - SE[0], SW[1] - SE[1]); // 8.26 m
  mainFacadeInfo = registerWall(
    'main_front_south',
    `Fachada principal (Sur) · ${frontLen.toFixed(1).replace('.', ',')} m`,
    SE,
    SW,
    3.6,
    true
  );
  const westInfo = registerWall('side_west', 'Fachada lateral Oeste · 11,7 m', SW, NW, 3.6);
  const northInfo = registerWall('rear_north', 'Fachada trasera (Norte) · 8,3 m', NW, NE, 3.6);
  const eastInfo = registerWall('side_east', 'Fachada lateral Este · 11,8 m', NE, SE, 3.6);

  // Subtle rear windows on West (rear half only, s < 0.42)
  addSecondaryStoneWindow(westInfo.decGroup, SW, NW, 0.25, gMid + 3.85, 0.86, 1.12, materials, getElevation);
  addSecondaryStoneWindow(westInfo.decGroup, SW, NW, 0.25, gMid + 6.05, 0.84, 1.04, materials, getElevation);

  // Black wrought-iron wall lantern (farol de pared) near SE corner on East alley wall
  const eLen = Math.hypot(SE[0] - NE[0], SE[1] - NE[1]);
  const ePlacer = createFacadePlacer(NE, SE, (SE[1] - NE[1]) / eLen, -(SE[0] - NE[0]) / eLen, getElevation);
  const lampH = ePlacer.placeOnFacade(0.055, seG + 3.96, 0.04);
  lanternRefs.push(addC06WallLantern(lampH, 0.68, materials));
  eastInfo.decGroup.add(lampH);

  // --- 1B. EAST ALLEY FACADE DETAILS (s=0 SE/left .. s=1 NE/right) ---

  // Exposed wooden eave rafters (canecillos) along East eave
  for (let r = 0; r < 14; r++) {
    const rs = 0.03 + (r / 13) * 0.94;
    const rafH = ePlacer.placeOnFacade(rs, eaveY - 0.12, 0.22);
    addBox(rafH, 0.1, 0.14, 0.48, materials.darkTimber, 0, 0, 0, true);
    eastInfo.decGroup.add(rafH);
  }

  // Vertical grey zinc downspout at NE corner (s=0.975)
  const neG = ePlacer.groundAtS(0.975);
  const ePipeH = ePlacer.placeOnFacade(0.975, (eaveY + neG) * 0.5, 0.09);
  ePipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, eaveY - neG + 0.15, 8), materials.iron));
  eastInfo.decGroup.add(ePipeH);

  // Ground floor: dark wooden garage/barn door on left (s=0.16)
  const gDoorG = ePlacer.groundAtS(0.16);
  const gDoorH = ePlacer.placeOnFacade(0.16, gDoorG, 0.02);
  addBox(gDoorH, 2.55, 0.22, 0.16, materials.c06CutStone, 0, 2.52, 0.04, true);
  addBox(gDoorH, 2.38, 2.45, 0.08, materials.belfryDark, 0, 1.22, 0.02);
  addBox(gDoorH, 2.3, 2.4, 0.05, materials.c06DoorWood, 0, 1.2, 0.04);
  eastInfo.decGroup.add(gDoorH);

  // Ground floor: two stone-framed recessed windows on right half (s=0.58, s=0.79)
  for (const ws of [0.58, 0.79]) {
    const wg = ePlacer.groundAtS(ws);
    const wH = ePlacer.placeOnFacade(ws, wg + 1.32, 0.02);
    addBox(wH, 1.16, 0.16, 0.14, materials.c06CutStone, 0, 0.65, 0.04, true);
    addBox(wH, 1.18, 0.12, 0.18, materials.c06CutStone, 0, -0.62, 0.06, true);
    addBox(wH, 0.94, 1.18, 0.07, materials.belfryDark, 0, 0, 0.025);
    addBox(wH, 0.82, 1.08, 0.04, materials.c06WoodShutter, 0, 0, 0.045);
    eastInfo.decGroup.add(wH);
  }

  // Small square stone window in stone section above garage door (s=0.28)
  const smWH = ePlacer.placeOnFacade(0.28, gMid + 3.65, 0.02);
  addBox(smWH, 0.52, 0.52, 0.08, materials.c06CutStone, 0, 0, 0.02);
  addBox(smWH, 0.34, 0.34, 0.06, materials.belfryDark, 0, 0, 0.04);
  eastInfo.decGroup.add(smWH);

  // 1st floor: two deep recessed windows in whitewashed plaster (s=0.54, s=0.74)
  for (const ws of [0.54, 0.74]) {
    const wH = ePlacer.placeOnFacade(ws, gMid + 4.35, 0.03);
    addBox(wH, 1.18, 0.12, 0.18, materials.c06CutStone, 0, -0.58, 0.06, true);
    addBox(wH, 0.98, 1.08, 0.08, materials.belfryDark, 0, 0, 0.02);
    addBox(wH, 0.86, 0.98, 0.04, materials.c06WoodShutter, 0, 0, 0.045);
    eastInfo.decGroup.add(wH);
  }

  // Attic: square window with vertical iron grille (reja) under eave (s=0.54)
  const attH = ePlacer.placeOnFacade(0.54, eaveY - 0.88, 0.03);
  addBox(attH, 0.96, 0.96, 0.07, materials.belfryDark, 0, 0, 0.02);
  addBox(attH, 0.86, 0.86, 0.04, materials.c06WoodShutter, 0, 0, 0.04);
  for (let gi = -2; gi <= 2; gi++) {
    addBox(attH, 0.022, 0.94, 0.022, materials.iron, gi * 0.18, 0, 0.09);
  }
  addBox(attH, 0.94, 0.025, 0.025, materials.iron, 0, 0.46, 0.09);
  addBox(attH, 0.94, 0.025, 0.025, materials.iron, 0, -0.46, 0.09);
  eastInfo.decGroup.add(attH);

  // --- 1C. NORTH GABLE FACADE DETAILS (s=0 NE/left .. s=1 NW/right) ---
  const nLen = Math.hypot(NE[0] - NW[0], NE[1] - NW[1]);
  const nPlacer = createFacadePlacer(NW, NE, (NE[1] - NW[1]) / nLen, -(NE[0] - NW[0]) / nLen, getElevation);

  // Ground floor: arched stone entrance doorway (s=0.40) + brown wooden plaque (s=0.22)
  const nDoorG = nPlacer.groundAtS(0.40);
  const nDoorH = nPlacer.placeOnFacade(0.40, nDoorG, 0.02);
  const archRIn = 0.48;
  const archROut = 0.72;
  const springH = 1.62;
  // Stone arch surround (jambs + semicircular voussoir arch)
  const archFrameSh = new THREE.Shape();
  archFrameSh.moveTo(-archROut, 0);
  archFrameSh.lineTo(-archROut, springH);
  archFrameSh.absarc(0, springH, archROut, Math.PI, 0, true);
  archFrameSh.lineTo(archROut, 0);
  archFrameSh.lineTo(archRIn, 0);
  archFrameSh.lineTo(archRIn, springH);
  archFrameSh.absarc(0, springH, archRIn, 0, Math.PI, false);
  archFrameSh.lineTo(-archRIn, 0);
  archFrameSh.closePath();
  const archFrameMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(archFrameSh, { depth: 0.14, bevelEnabled: false, curveSegments: 16 }),
    materials.c06CutStone
  );
  archFrameMesh.position.z = 0.01;
  archFrameMesh.castShadow = true;
  archFrameMesh.receiveShadow = true;
  nDoorH.add(archFrameMesh);

  // Recessed dark oak arched door
  const doorSh = new THREE.Shape();
  doorSh.moveTo(-archRIn, 0);
  doorSh.lineTo(-archRIn, springH);
  doorSh.absarc(0, springH, archRIn, Math.PI, 0, true);
  doorSh.lineTo(archRIn, 0);
  doorSh.closePath();
  const doorMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(doorSh, { depth: 0.06, bevelEnabled: false, curveSegments: 16 }),
    materials.c06DoorWood
  );
  doorMesh.position.z = 0.02;
  nDoorH.add(doorMesh);
  northInfo.decGroup.add(nDoorH);

  // Small brown wooden plaque to the left of arched doorway
  const nPlaqueH = nPlacer.placeOnFacade(0.22, nDoorG + 1.55, 0.04);
  addBox(nPlaqueH, 0.55, 0.36, 0.04, materials.c06DoorWood, 0, 0, 0.02);
  northInfo.decGroup.add(nPlaqueH);

  // Ground floor right rectangular doorway/window (s=0.76)
  const nRightG = nPlacer.groundAtS(0.76);
  const nRightH = nPlacer.placeOnFacade(0.76, nRightG + 1.05, 0.02);
  addBox(nRightH, 1.08, 0.16, 0.14, materials.c06CutStone, 0, 1.08, 0.04, true);
  addBox(nRightH, 0.90, 2.02, 0.07, materials.belfryDark, 0, 0, 0.025);
  northInfo.decGroup.add(nRightH);

  // 1st floor: small square stone window (s=0.33) + balcony on right (s=0.66)
  const nSqH = nPlacer.placeOnFacade(0.33, gMid + 3.65, 0.02);
  addBox(nSqH, 0.88, 0.88, 0.10, materials.c06CutStone, 0, 0, 0.03, true);
  addBox(nSqH, 0.62, 0.62, 0.06, materials.belfryDark, 0, 0, 0.055);
  northInfo.decGroup.add(nSqH);

  const nBalH = nPlacer.placeOnFacade(0.66, gMid + 3.75, 0.02);
  buildC06BellyBalcony(nBalH, 1.48, 0.50, 2, materials, false);
  const nBalOpenH = nPlacer.placeOnFacade(0.66, gMid + 4.72, 0.01);
  buildC06ShutteredOpening(nBalOpenH, 0.92, 1.92, false, materials, 0.30, 0.20);
  northInfo.decGroup.add(nBalH);
  northInfo.decGroup.add(nBalOpenH);

  // Attic gable: two small recessed windows (s=0.38, s=0.60)
  for (const as of [0.38, 0.60]) {
    const nAttH = nPlacer.placeOnFacade(as, eaveY + 0.75, 0.02);
    addBox(nAttH, 0.82, 0.86, 0.07, materials.belfryDark, 0, 0, 0.025);
    addBox(nAttH, 0.72, 0.76, 0.04, materials.c06WoodShutter, 0, 0, 0.045);
    northInfo.decGroup.add(nAttH);
  }

  // Vertical grey zinc downspout at NW corner (s=0.975)
  const nwG = nPlacer.groundAtS(0.975);
  const nPipeH = nPlacer.placeOnFacade(0.975, (eaveY + nwG) * 0.5, 0.09);
  nPipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, eaveY - nwG + 0.15, 8), materials.iron));
  northInfo.decGroup.add(nPipeH);

  // --- 2. SOUTH MAIN GABLE FACADE DETAILS ---
  const frontDec = mainFacadeInfo.decGroup;
  const fdx = SW[0] - SE[0];
  const fdz = SW[1] - SE[1];
  const fnx = fdz / frontLen; // -0.248 (SSW outward)
  const fnz = -fdx / frontLen; // +0.969
  // s=0 is SW (LEFT), s=1 is SE (RIGHT)
  const frontPlacer = createFacadePlacer(SE, SW, fnx, fnz, getElevation);

  // Subtle alternating dressed stone corner quoins up both SW & SE edges
  const qRows = Math.floor((eaveY - minG) / 0.48);
  for (let r = 0; r < qRows; r++) {
    const qy = minG + 0.24 + r * 0.48;
    if (qy > eaveY - 0.15) continue;
    const isLong = r % 2 === 0;
    const qw = isLong ? 0.46 : 0.28;
    const qL = frontPlacer.placeOnFacade(0, qy, 0.02);
    addBox(qL, qw, 0.38, 0.06, materials.c06CutStone, qw * 0.5 - 0.02, 0, 0.01);
    frontDec.add(qL);
    const qR = frontPlacer.placeOnFacade(1, qy, 0.02);
    addBox(qR, qw, 0.38, 0.06, materials.c06CutStone, -qw * 0.5 + 0.02, 0, 0.01);
    frontDec.add(qR);
  }

  // Far-left vertical dark zinc downspout running down SW corner
  const pipeH = frontPlacer.placeOnFacade(0.012, (eaveY + swG) * 0.5, 0.10);
  pipeH.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, eaveY - swG + 0.2, 8), materials.iron));
  frontDec.add(pipeH);

  // Ground-floor left entrance doorway (s=0.27) with heavy stone lintel, jambs, wood door, black kickplate & glass slit
  const doorG = frontPlacer.groundAtS(0.27);
  const doorH = frontPlacer.placeOnFacade(0.27, doorG, 0.02);
  const dW = 1.12;
  const dH = 2.08;
  // Stone jambs & plinth bases
  for (const sgn of [-1, 1]) {
    addBox(doorH, 0.22, dH + 0.06, 0.16, materials.c06CutStone, sgn * (dW * 0.5 + 0.11), dH * 0.5, 0.05, true);
    addBox(doorH, 0.28, 0.24, 0.22, materials.c06CutStone, sgn * (dW * 0.5 + 0.11), 0.10, 0.07, true);
  }
  // Heavy pale-grey dressed stone lintel
  addBox(doorH, 1.68, 0.28, 0.18, materials.c06CutStone, 0, dH + 0.14, 0.06, true);
  // Recessed dark chestnut wooden door
  addBox(doorH, dW + 0.04, dH + 0.02, 0.06, materials.belfryDark, 0, dH * 0.5, 0.01);
  addBox(doorH, dW, dH, 0.045, materials.c06DoorWood, 0, dH * 0.5, 0.032);
  // Black protective metal kickplate across bottom 38%
  const kickH = dH * 0.38;
  addBox(doorH, dW, kickH, 0.03, materials.c06Kickplate, 0, kickH * 0.5, 0.055);
  // Tall narrow recessed dark glass window slit centered in upper wooden panel
  addBox(doorH, 0.26, 0.84, 0.025, materials.darkGlass, 0, kickH + 0.62, 0.058);
  // Small iron door handle
  addBox(doorH, 0.04, 0.16, 0.04, materials.iron, 0.36, 0.96, 0.072);
  // Flat paved threshold stones outside doorway
  addBox(doorH, 1.62, 0.08, 0.92, materials.c06BenchTop, 0, -0.02, 0.46, false, true);
  frontDec.add(doorH);

  // Left wall details: bright green "CR" Casa Rural plaque, grey utility box, white electrical box + cables
  const leftG = frontPlacer.groundAtS(0.095);
  const crH = frontPlacer.placeOnFacade(0.095, leftG + 1.82, 0.02);
  addBox(crH, 0.42, 0.42, 0.04, materials.c06CRPlaque, 0, 0, 0.02);
  frontDec.add(crH);

  const utilH = frontPlacer.placeOnFacade(0.095, leftG + 1.24, 0.02);
  addBox(utilH, 0.30, 0.30, 0.06, materials.iron, 0, 0, 0.008);
  addBox(utilH, 0.26, 0.26, 0.05, materials.c06BenchTop, 0, 0, 0.022);
  frontDec.add(utilH);

  const boxH = frontPlacer.placeOnFacade(0.085, leftG + 3.25, 0.03);
  addBox(boxH, 0.34, 0.46, 0.14, materials.c06WhiteBox, 0, 0, 0.06, true);
  // Thin dark conduit cable curving cleanly from upper SW corner into electrical box
  addBox(boxH, 0.025, 1.38, 0.025, materials.iron, 0.05, 0.90, 0.02);
  addBox(boxH, 0.72, 0.025, 0.025, materials.iron, -0.30, 1.58, 0.02);
  addBox(boxH, 0.025, 0.56, 0.025, materials.iron, -0.14, -0.34, 0.02);
  addBox(boxH, 0.22, 0.025, 0.025, materials.iron, -0.04, -0.60, 0.02);
  frontDec.add(boxH);

  // Small black cast-iron mailbox right next to right door jamb
  const mailH = frontPlacer.placeOnFacade(0.405, doorG + 1.42, 0.03);
  addBox(mailH, 0.24, 0.32, 0.12, materials.iron, 0, 0, 0.06, true);
  frontDec.add(mailH);

  // Long stone bench (banco corrido) across right half of ground floor (s=0.44..0.88, 3.55 m)
  const benchCenterS = 0.66;
  const benchG = frontPlacer.groundAtS(benchCenterS);
  const benchW = 3.55;
  const benchTopY = benchG + 0.56;
  const benchH = frontPlacer.placeOnFacade(benchCenterS, 0, 0.30);
  addBox(benchH, benchW, 0.13, 0.48, materials.c06BenchTop, 0, benchTopY, 0, true, true);
  for (const lx of [-1.36, 0, 1.36]) {
    const legTop = benchTopY - 0.06;
    const legBot = minG - 0.25;
    addBox(benchH, 0.24, legTop - legBot, 0.38, materials.c06CutStone, lx, (legTop + legBot) * 0.5, 0, true, true);
  }
  frontDec.add(benchH);

  // Mid-left rectangular pale limestone inscription plaque (s=0.28, y=gMid+3.92)
  const plaqueH = frontPlacer.placeOnFacade(0.28, gMid + 3.92, 0.02);
  addBox(plaqueH, 1.06, 0.50, 0.05, materials.c06WallPlaque, 0, 0, 0.02);
  frontDec.add(plaqueH);

  // 1st Floor: wide continuous belly-bowed balcony (s=0.585, slab 3.68 m, 5 corbels, 2 shuttered doorways)
  const bal1Y = gMid + 2.86; // ~13.20 m
  const bal1H = frontPlacer.placeOnFacade(0.585, bal1Y, 0.01);
  buildC06BellyBalcony(bal1H, 3.68, 0.58, 5, materials, true);
  frontDec.add(bal1H);

  for (const bs of [0.46, 0.70]) {
    const dOpenH = frontPlacer.placeOnFacade(bs, bal1Y + 1.01, 0.01);
    buildC06ShutteredOpening(dOpenH, 0.98, 2.02, false, materials, 0.34, 0.22);
    frontDec.add(dOpenH);
  }

  // 2nd Floor: left single belly-bowed balcony (s=0.46, 3 corbels) + right shuttered window (s=0.70)
  const bal2Y = gMid + 5.28; // ~15.62 m
  const bal2H = frontPlacer.placeOnFacade(0.46, bal2Y, 0.01);
  buildC06BellyBalcony(bal2H, 1.74, 0.54, 3, materials, false);
  frontDec.add(bal2H);

  const topLeftOpenH = frontPlacer.placeOnFacade(0.46, bal2Y + 0.99, 0.01);
  buildC06ShutteredOpening(topLeftOpenH, 0.98, 1.98, false, materials, 0.44, 0.22);
  frontDec.add(topLeftOpenH);

  // Align top lintel of right 2nd-floor window horizontally with left balcony doorway (yTop = bal2Y + 1.98)
  const win2H = 1.16;
  const topRightOpenH = frontPlacer.placeOnFacade(0.70, bal2Y + 1.98 - win2H * 0.5, 0.01);
  buildC06ShutteredOpening(topRightOpenH, 0.92, win2H, true, materials, 0.34, 0.20);
  frontDec.add(topRightOpenH);

  // --- 3. UNIFIED SLATE GABLE ROOF (ridge along NNE-SSW depth -> triangular stone gable on South front) ---
  const rux = -fnx; // +0.248 (SSW -> NNE depth)
  const ruz = -fnz; // -0.969
  const rvx = -ruz; // +0.969 (West -> East width)
  const rvz = rux;  // +0.248
  const corners = [SW, SE, NW, NE];
  let minU = Infinity,
    maxU = -Infinity,
    minV = Infinity,
    maxV = -Infinity;
  for (const [px, pz] of corners) {
    const u = px * rux + pz * ruz;
    const v = px * rvx + pz * rvz;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }
  const obb = {
    cx: ((minU + maxU) * 0.5) * rux + ((minV + maxV) * 0.5) * rvx,
    cz: ((minU + maxU) * 0.5) * ruz + ((minV + maxV) * 0.5) * rvz,
    ux: rux,
    uz: ruz,
    vx: rvx,
    vz: rvz,
    lenU: maxU - minU,
    lenV: maxV - minV,
  };
  addUnifiedGableRoof(group, obb, eaveY, 0.51, slateRoofMat, rubbleMat, materials, -1, false);

  // Subtle dark slate verge/bargeboards framing the front South gable roofline
  const ridgeH = Math.min(3.5, Math.max(1.5, obb.lenV * 0.5 * 0.51));
  const ptG = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];
  const gFrontU = -obb.lenU * 0.5 - 0.44;
  const gHalfW = obb.lenV * 0.5 + 0.48;
  const gPeak = ptG(gFrontU, 0, eaveY + ridgeH + 0.04);
  for (const sgn of [-1, 1]) {
    const gEave = ptG(gFrontU, sgn * gHalfW, eaveY - 0.14);
    const vA = new THREE.Vector3(...gEave);
    const vB = new THREE.Vector3(...gPeak);
    const dir = new THREE.Vector3().subVectors(vB, vA);
    const verge = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, dir.length() + 0.1, 0.24),
      materials.darkTimber
    );
    verge.position.copy(vA).add(vB).multiplyScalar(0.5);
    verge.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    group.add(verge);
  }

  // Iconic tall slender Sobrarbe espantabrujas chimney on the East (right) roof slope
  const chPos = ptG(-obb.lenU * 0.5 + 1.85, +2.78, eaveY + ridgeH * 0.62);
  addC06EspantabrujasChimney(group, chPos[0], chPos[1], chPos[2], materials);

  return {
    walls: wallsMap,
    mainFacade: mainFacadeInfo,
    buildingMaxY,
    lanternRefs,
    customFocus: {
      x: 14.2,
      z: 0.2,
      lookX: 18.35,
      lookZ: -10.38,
      pitch: 0.22,
    },
    customStyleLabel:
      'Arquitectura real modelada en 3D (Casa Rural nº 9: piedra del Sobrarbe, balcones de forja panzuda, banco corrido y chimenea espantabrujas)',
  };
}
