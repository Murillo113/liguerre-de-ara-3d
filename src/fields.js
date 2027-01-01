import * as THREE from 'three';
import { registerCollisionPoly } from './houses/helpers.js';
import { EAST_ROAD_WAYPOINTS } from './east_road.js';
import { isOnCaminoSanVicente } from './camino_san_vicente.js';

/**
 * Agricultural forage field exclusion polygons used to strip misplaced
 * procedural pine/oak trees out of open pastures while keeping real forest
 * slopes and Río Ara riparian woodland intact.
 */
const FORAGE_FIELD_EXCLUSION_POLYS = [
  // 1. Main NW / North / West forage valley (farms C-36..C-42 -> village edge -> Río Ara road)
  [
    [-500, -498], [-320, -498], [-255, -460], [-100, -465], [-115, -395], [-65, -350], [-15, -305],
    [30, -275], [78, -245], [82, -210], [54, -162], [32, -125],
    [22, -98], [35, -66], [5, -44], [-18, -22], [-25, 10], [-50, 38], [-58, 46],
    [-125, 45], [-164, 18], [-198, -8], [-248, -32], [-310, -52],
    [-362, -62], [-398, -80], [-446, -92], [-446, -112], [-500, -108],
  ],
  // 2. East & SE forage pastures behind C-14 / C-20 / C-19 across to the SE track
  [
    [72, -48], [124, -64], [180, -92], [284, -58], [314, -28], [340, 36], [374, 130],
    [292, 102], [140, 98], [105, 52], [76, 32], [72, -10],
  ],
  // 3. NE across-river terrace fields around C-43
  [
    [124, -500], [390, -500], [396, -474], [362, -448], [468, -406], [498, -398],
    [498, -220], [454, -220], [426, -262], [356, -340], [318, -388], [296, -388],
    [186, -460], [140, -482],
  ],
];

/**
 * 35 terrain-following dry-stone field boundary walls (~2,539 m total) traced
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
  [[-286.0, -304.5], [-242, -274], [-266, -248]],
  // W_FNW2b: Connecting furrow SE from inner rectangle to W_FNW1
  [[-242, -274], [-212, -248]],
  // W_FNW3a: Northern border West of upper-center tan field
  [[-263.5, -354.0], [-226, -354], [-192, -342]],
  // W_FNW3b: Diagonal furrow along SE edge of upper-center tan field
  [[-132, -334], [-114, -356], [-98, -376]],
  // W_FNW4: Dividing furrows West of northern farm track
  [[-374, -242], [-346, -256], [-328.0, -258.6]],
  [[-346, -214], [-322, -196], [-296, -218]],
  // W_W1: Tree-lined N-S wall between West green pasture and Central big tan field
  [[-118, -124], [-123, -104], [-128, -82], [-132, -62], [-137, -48], [-142.0, -40.1]],
  // W_W2: North wall of big central tan field
  [[-118, -124], [-96, -122], [-78, -118], [-64, -114]],
  // W_W3: N-S wall dividing big central tan field from East tan fields
  [[-74, -117], [-72, -96], [-69, -81], [-61, -76], [-66, -54], [-74, -36], [-84, -22], [-89.5, -8.0]],
  // W_W4: E-W dividing wall connecting cleanly into existing FIELD-DIV-WALL at [-8, -66]
  [[-69, -81], [-44, -76], [-22, -71], [-8, -66]],
  // W_W4b: West boundary wall of C-27 lower orchard down to W_W4
  [[-7, -96], [-7, -78], [-12, -68]],
  // W_W5a: Upper curving furrow dividing East tan field from lower terrace
  [[-70, -46], [-50, -44], [-30, -42], [-16, -42]],
  // W_W5b: Upper boundary of terraced green huertos North of entry road
  [[-86, -18], [-66, -21], [-46, -22], [-28, -22]],
  // W_W5c: Dividing wall between left & right terraced huertos (meets ENT-WALL North corner)
  [[-52, -22], [-45.8, -13.0]],
  // W_W6a: Roadside stone wall along NE shoulder of asphalt access road (with 2 natural farm openings)
  [[-218.1, -124.3], [-206.7, -106.4], [-196.0, -88.4], [-185.8, -74.1]],
  [[-181.1, -68.6], [-169.1, -58.2], [-154.6, -48.1], [-142.0, -40.1]],
  [[-134.3, -35.3], [-119.0, -26.0], [-103.6, -16.7], [-89.5, -8.0]],
  // W_W6b: SW hillside furrow wall separating lower triangular field from green slope
  [[-260, -88], [-242, -72], [-212, -55], [-180, -45], [-150.6, -37.6]],
  // W_W6c: Tree-lined dividing wall between the two green meadows South of entry road
  [[-150.6, -37.6], [-158, -14], [-168, 4]],
  // W_W6d: South border wall of green meadow above C-32
  [[-124, 34], [-96, 35], [-60.2, 35]],
  // W_E1: West stone border wall of East forage pasture
  [[112, -52], [96, -30], [84, -18], [92, 0], [84, 22]],
  // W_E2: NE stone border wall of East forage pasture
  [[138, -54], [156, -38], [172, -26]],
  // W_E3: West enclosure wall between C-14 garage NE corner (part7) and C-20 SE corner (part2)
  [[62.02, -25.31], [68.45, -38.62]],
  // W_E4: South enclosure wall from C-14 apartments NE corner (part6) to East pasture wall corner W_E1
  [[70.00, -16.95], [84.00, -18.00]],
  // W_E5: North-East enclosure wall from C-20 NE corner (part3) curving SE to join W_E1
  [[69.95, -47.00], [77.5, -45.0], [84.0, -43.6], [87.2, -42.8], [89.5, -41.6], [93.4, -38.6], [98.91, -34.00]],
  // --- West / NW / SW farm valley boundary walls ---
  // W_NW_W01_W02: Dividing furrow between W01 and W02 (West of C-41)
  [[-322, -474], [-340, -444], [-358, -414]],
  // W_NW_SouthW01: South border of W01 along NW track / North of C-42
  [[-464, -440], [-444, -412], [-418, -398], [-358, -414], [-330, -392]],
  // W_NW_WestTrack: East roadside border of W03 & W05a along West side of C-42 track
  [[-468, -434], [-446, -400], [-416, -356], [-398, -332], [-382, -310]],
  // W_NW_W03_W05a: Dividing wall between W03 and W05a
  [[-496, -356], [-416, -356]],
  // W_NW_W05a_W05b: Dividing wall between W05a and W05b
  [[-496, -310], [-382, -310]],
  // W_NW_EastW05b: East border of W05b meeting P17a
  [[-382, -310], [-376, -296], [-374, -242]],
  // W_NW_SouthW05b: South roadside wall of W05b along NE side of diagonal farm track
  [[-496, -282], [-456, -242], [-432, -216]],
  // W_NW_W04b_Top: North & East yard border of W04b (south of C-42 / west of C-41)
  [[-344, -370], [-322, -364], [-314, -338], [-284, -326]],
  // W_NW_W04b_West: West border of W04b along East edge of C-42 dirt track
  [[-344, -370], [-356, -336], [-338, -284]],
  // W_NW_W04c_P17a & W04b_P17a: Dividing walls along north edge of P17a (with track opening)
  [[-376, -296], [-348, -288]],
  [[-338, -284], [-309.5, -272.5]],
  // W_SW_W06a_W06b: Dividing wall between W06a and W06b
  [[-496, -200], [-454, -208]],
  // W_SW_W06b_W07: N-S dividing wall between W06b and W07a/W07b
  [[-434, -196], [-440, -160], [-444, -126], [-446, -92]],
  // W_SW_TrackSouth: Roadside walls of W07a & W08 along SW side of West farm track (2 segments with gate opening)
  [[-434, -196], [-398, -172], [-364, -148]],
  [[-358, -144], [-340, -126], [-316, -116]],
  // W_SW_W07a_W07b: Dividing wall between W07a and W07b
  [[-444, -126], [-388, -126]],
  // W_SW_W07_W08: Tree-lined dividing wall between W07a/W07b and W08
  [[-364, -148], [-388, -126], [-398, -80]],
  // W_SW_W08_P25: Dividing wall between W08 and P25_SWFarMeadow
  [[-316, -116], [-322, -88], [-326, -56]],
  // W_SW_SouthForest: South forest-edge border wall along W07b & W08
  [[-446, -92], [-398, -80], [-362, -62], [-326, -56]],
  // W_SW_BarnsNorth: Courtyard wall separating W09/W10 meadows from C-38/C-37 yards
  [[-354, -190], [-318, -172], [-276, -182], [-254, -160]],

  // --- East / SE fields boundary walls ---
  // W_E_NorthRim: East stub of E02 north border past Camino San Vicente's open mouth (cleanly meets W_E_E02_Track)
  [[267.0, -56.7], [282.0, -56.0]],
  // W_E_E01_E02: Tree-lined N-S dividing wall between E01 and E02 (clean T-junction against svWallSouth)
  [[208.0, -73.50], [208, -45], [208, -14]],
  // W_E_E01E02_South: South border of E01 & E02 (continuing from W_E2)
  [[172, -26], [208, -14], [242, -14]],
  // W_E_E02_Track: East roadside border of E02 along West side of SE track
  [[282, -56], [258, -36], [242, -14]],
  // W_E_LoopRoad: Curved West roadside walls of E03 & E04 along East side of SE track (gateway gap at z=46)
  [[296.5, -40.5], [279.0, -30.5], [267.5, -19.0], [261.2, 0.8], [272, 22], [292, 42]],
  [[299.4, 51.8], [300.6, 67.4], [309.0, 79.0], [340, 98], [372, 124]],
  // W_E_E03_E04: Dividing wall between E03 and E04
  [[295, 46], [336, 52]],
  // W_E_LoopEast: East hedgerow border wall along E03 & E04
  [[296.5, -40.5], [312, -28], [316, 4], [338, 34], [336, 52], [364, 86], [372, 124]],
  // W_E_SouthTop: North hedgerow border wall of E05 & E07
  [[156, 32], [198, 16], [234, 14], [248, 18], [280, 54]],
  // W_E_E05_E06: Dividing wall between E05 and E06
  [[154, 50], [192, 54], [220, 56]],
  // W_E_E05E06_E07: Dividing wall between E05/E06 and E07
  [[234, 14], [220, 56], [222, 98]],
  // W_E_SouthOuter: West, South forest-edge, and East walls enclosing E05/E06/E07
  [[156, 32], [154, 50], [142, 96], [222, 98], [280, 98], [280, 54]],

  // --- NE across-river terrace fields boundary walls ---
  // W_NE1: Dividing furrow between NE01a and NE01b
  [[198, -496], [186, -468]],
  // W_NE2: Dividing wall between NE01b and NE02
  [[302, -496], [358, -450]],
  // W_NE3: Tree-lined terrace wall separating NE01b from NE03
  [[358, -450], [340, -418], [320, -394]],
  // W_NE4: River-bluff rim wall along SW terrace edge of NE01b (strictly on flat crest)
  [[186, -468], [220, -452], [258, -424], [298, -400], [320, -394]],
  // W_NE5: North wall of NE03 & NE04 south of C-43 yard
  [[360, -448], [406, -426], [468, -404]],
  // W_NE6: Dividing wall between NE03 and NE04
  [[406, -426], [380, -398], [356, -370]],
  // W_NE7: Dividing wall between NE04 and NE05
  [[356, -370], [402, -348], [446, -328]],
  // W_NE8: East hedgerow walls separating NE04/NE05 from NE06
  [[468, -404], [456, -366], [446, -328], [450, -304], [426, -264]],
  [[482, -396], [470, -336], [462, -222]],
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
  [-80, -25, 1.02], [-93, -15, 0.98], [-105, -24, 0.90], [-83.2, 5.4, 1.10],
  [-30, -32, 1.06], [-22, -41, 0.86], [-148, -32, 1.02], [-156, -16, 0.84],
  [-164, 0, 0.78], [-158, 12, 0.88], [-124, 24, 0.84], [-202, -52, 0.72],
  [-224, -62, 0.76], [-244, -74, 0.86],
  // Far-NW fields around farms
  [-249, -172, 0.96], [-294.5, -215.5, 1.04], [-319, -269, 0.86], [-344, -296, 1.10],
  // East forage pasture
  [108, -21, 0.68], [132, -32, 0.72], [142, -16, 0.88], [118, 34, 0.90],
  [88, -12, 1.02], [96, -34, 0.74], [146, -42, 1.10], [154, -28, 1.06],
  // West / NW / SW satellite-matched hedgerow & river-edge border crowns
  [-488, -468, 1.05], [-470, -482, 1.15], [-454, -492, 1.00], [-434, -496, 1.02],
  [-406, -496, 1.06], [-384, -496, 0.98], [-362, -494, 1.05], [-340, -484, 1.10],
  [-318, -474, 0.95], [-296, -462, 1.10], [-454, -422, 0.92], [-444.5, -401.5, 0.85],
  [-413.5, -365.0, 0.88], [-394.5, -344.5, 0.80], [-372.5, -322.0, 0.92], [-486, -356, 0.95],
  [-472, -350, 0.88], [-452, -310, 0.78], [-412, -310, 0.86], [-472, -264, 0.92],
  [-448, -238, 0.98], [-426, -238, 1.05], [-418, -222, 1.12], [-492, -206, 0.95],
  [-466, -186, 0.96], [-484, -158, 1.12], [-490, -132, 1.04], [-444, -126, 0.88],
  [-428, -124, 0.82], [-446, -104, 1.08], [-422, -184, 0.86], [-386, -126, 0.84],
  [-394, -102, 0.96], [-398, -82, 1.04], [-368, -66, 0.98], [-342, -60, 0.92],
  [-318, -104, 0.82], [-322, -76, 0.88], [-353.0, -294.5, 1.12], [-325.5, -277.0, 0.96],
  [-288, -202, 0.82], [-270, -182, 0.78], [-296, -112, 0.96],
  [-272, -108, 0.90],
  // East / SE satellite-matched hedgerow & track-border crowns
  [136, -72, 1.05], [154, -84, 1.10], [176, -92, 1.04], [198, -86.5, 0.98],
  [224, -81.5, 1.08], [250, -72, 1.02], [208, -66, 0.88], [208, -46, 1.12],
  [208, -24, 0.92], [172, -24, 0.90], [184, 12, 1.05], [200, 12, 1.15],
  [216, 10, 1.10], [232, 8, 1.12], [244, -8, 1.06], [256, -24, 0.96],
  [272, -40, 1.04], [158, 28, 0.98], [148, 44, 1.02], [308, -32, 1.10],
  [316, -14, 1.18], [320, 4, 1.22], [328, 20, 1.15], [340, 36, 1.12],
  [346, 52, 1.08], [360, 74, 1.14], [372, 102, 1.10], [220, 56, 0.92],
  [222, 74, 0.96], [224, 94, 1.08], [244, 96, 1.12], [266, 98, 1.06],
  [282, 82, 0.98], [280, 62, 0.94], [194, 96, 1.04], [166, 96, 1.10],
  [146, 86, 1.02],
  // NE across-river satellite-matched hedgerow & bluff-border crowns
  [262, -496, 1.10], [288, -488, 1.16], [334, -474, 0.96], [392, -492, 1.24],
  [404, -484, 1.18], [358, -448, 0.94], [346, -428, 1.04], [334, -408, 1.00],
  [322, -390, 1.08], [312, -380, 1.12], [206, -448, 0.92], [240, -426, 0.96],
  [272, -408, 1.02], [336, -370, 1.10], [354, -352, 0.96], [374, -326, 1.04],
  [396, -304, 1.12], [416, -282, 1.14], [482, -412, 1.18], [474, -392, 1.14],
  [464, -366, 1.18], [458, -342, 1.12], [456, -318, 1.16], [450, -292, 1.12],
  [446, -264, 1.14], [434, -392, 0.72],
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

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeForageTex(seed, cfg) {
  const rng = mulberry32(seed);
  const sz = 512;
  const c = document.createElement('canvas');
  c.width = sz;
  c.height = sz;
  const ctx = c.getContext('2d');

  // 1. Base tone
  ctx.fillStyle = cfg.base;
  ctx.fillRect(0, 0, sz, sz);

  // 2. Subtle alternating horizontal mowing swaths (even count for seamless wrapping)
  const swathCount = cfg.swaths ?? 12;
  const swathH = sz / swathCount;
  for (let i = 0; i < swathCount; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 252, 224, 0.065)' : 'rgba(22, 32, 12, 0.065)';
    ctx.fillRect(0, i * swathH, sz, swathH);
    ctx.fillStyle = 'rgba(255, 255, 235, 0.025)';
    ctx.fillRect(0, i * swathH, sz, 2.5);
  }

  // 3. Seamless tile-wrapped organic pasture patches (richer yellowing on agostando shades)
  const patchCount = cfg.patchCount ?? 95;
  const minR = cfg.patchMinR ?? 22;
  const maxR = cfg.patchMaxR ?? 64;
  for (let i = 0; i < patchCount; i++) {
    const px = rng() * sz;
    const py = rng() * sz;
    const rx = minR + rng() * (maxR - minR);
    const ry = rx * (0.58 + rng() * 0.58);
    const col = cfg.patches[Math.floor(rng() * cfg.patches.length)];
    for (const ox of [-sz, 0, sz]) {
      for (const oy of [-sz, 0, sz]) {
        const cx = px + ox;
        const cy = py + oy;
        const mr = Math.max(rx, ry);
        if (cx < -mr || cx > sz + mr || cy < -mr || cy > sz + mr) continue;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(rx / mr, ry / mr);
        const grad = ctx.createRadialGradient(0, 0, 2, 0, 0, mr);
        grad.addColorStop(0, col);
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, mr, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // 4. Fine short multi-angle grass blade strokes for walking-height crispness
  ctx.lineCap = 'round';
  for (let i = 0; i < 3200; i++) {
    const bx = rng() * sz;
    const by = rng() * sz;
    const ang = -Math.PI * 0.5 + (rng() - 0.5) * 1.5;
    const len = 4 + rng() * 9.5;
    ctx.strokeStyle = cfg.blades[Math.floor(rng() * cfg.blades.length)];
    ctx.lineWidth = 0.8 + rng() * 1.0;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(ang) * len, by + Math.sin(ang) * len);
    ctx.stroke();
  }

  // 5. Tiny subtle clover flowers or dry straw seedheads
  for (let i = 0; i < 65; i++) {
    const fx = rng() * sz;
    const fy = rng() * sz;
    ctx.fillStyle = cfg.specks[Math.floor(rng() * cfg.specks.length)];
    ctx.beginPath();
    ctx.arc(fx, fy, 1.1 + rng() * 1.4, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;

  return new THREE.MeshStandardMaterial({
    map: tex,
    roughness: 0.96,
    metalness: 0.0,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
}

/**
 * Generates 6 natural Pyrenean forage grass materials forming a realistic
 * agricultural mosaic from lush greens to yellowing (agostándose) hay meadows.
 */
function createForageFieldMaterials() {
  return {
    forageLushDeep: makeForageTex(41001, {
      base: '#446828',
      swaths: 12,
      patchCount: 95,
      patches: ['rgba(53,85,30,0.34)', 'rgba(84,123,51,0.30)', 'rgba(46,74,26,0.28)'],
      blades: ['#34521d', '#426425', '#50762e', '#5d8536', '#3c5d22'],
      specks: ['#e8e4cc', '#d4c54e'],
    }),
    forageFreshSpring: makeForageTex(41002, {
      base: '#5b8030',
      swaths: 10,
      patchCount: 95,
      patches: ['rgba(74,110,37,0.32)', 'rgba(111,148,60,0.32)', 'rgba(128,160,64,0.24)'],
      blades: ['#486924', '#587c2d', '#6b9138', '#799e41', '#4d7027'],
      specks: ['#efe9c8', '#dfc948'],
    }),
    forageSoftOlive: makeForageTex(41003, {
      base: '#61783c',
      swaths: 12,
      patchCount: 95,
      patches: ['rgba(80,102,48,0.32)', 'rgba(120,142,76,0.30)', 'rgba(136,148,80,0.24)'],
      blades: ['#4f6330', '#5f763a', '#708846', '#7f9550', '#556a34'],
      specks: ['#e5dfb8', '#cbbd5e'],
    }),
    forageYellowingMix: makeForageTex(41004, {
      base: '#688235',
      swaths: 10,
      patchCount: 140,
      patchMinR: 26,
      patchMaxR: 72,
      patches: ['rgba(154,163,66,0.44)', 'rgba(180,174,82,0.42)', 'rgba(134,152,60,0.36)', 'rgba(78,109,41,0.38)'],
      blades: ['#516f29', '#678235', '#8a983e', '#a9a74b', '#bab058', '#5c782f'],
      specks: ['#dfd16c', '#cfc166'],
    }),
    forageSunAgostado: makeForageTex(41005, {
      base: '#6f8b3c',
      swaths: 12,
      patchCount: 130,
      patchMinR: 26,
      patchMaxR: 72,
      patches: ['rgba(128,158,64,0.42)', 'rgba(148,168,76,0.36)', 'rgba(84,118,46,0.38)', 'rgba(104,136,54,0.34)'],
      blades: ['#56732d', '#6b8739', '#829944', '#94a64e', '#4f6b28', '#627d34'],
      specks: ['#e2db88', '#ede6a8'],
    }),
    forageEmeraldClover: makeForageTex(41006, {
      base: '#487033',
      swaths: 12,
      patchCount: 95,
      patches: ['rgba(57,93,39,0.34)', 'rgba(93,133,65,0.30)', 'rgba(66,104,46,0.28)'],
      blades: ['#385a26', '#466c30', '#56803c', '#648d46', '#3d612b'],
      specks: ['#ece9d6', '#d8cb58'],
    }),
    forageBrightMeadow: makeForageTex(41007, {
      base: '#638f34',
      swaths: 10,
      patchCount: 100,
      patches: ['rgba(86,128,42,0.34)', 'rgba(118,162,58,0.32)', 'rgba(72,112,34,0.28)'],
      blades: ['#4d7426', '#618d32', '#74a23d', '#84b048', '#547c2a'],
      specks: ['#f0ecc8', '#e5d45c'],
    }),
    forageForestSage: makeForageTex(41008, {
      base: '#3d6130',
      swaths: 12,
      patchCount: 95,
      patches: ['rgba(48,80,38,0.34)', 'rgba(78,112,56,0.30)', 'rgba(40,68,32,0.30)'],
      blades: ['#2e4c23', '#3b5e2e', '#4b713b', '#5a8046', '#345428'],
      specks: ['#e4e2cc', '#c8c46a'],
    }),
  };
}

function samplePolyline(pts, t) {
  const ct = Math.max(0, Math.min(1, t));
  if (pts.length === 1) return [pts[0][0], pts[0][1]];
  const lens = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens.push(l);
    total += l;
  }
  if (total < 1e-6) return [pts[0][0], pts[0][1]];
  const target = ct * total;
  let acc = 0;
  for (let i = 0; i < lens.length; i++) {
    if (acc + lens[i] >= target || i === lens.length - 1) {
      const f = lens[i] > 1e-6 ? (target - acc) / lens[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f,
      ];
    }
    acc += lens[i];
  }
  return [pts[pts.length - 1][0], pts[pts.length - 1][1]];
}

const WEST_ASPHALT_ROAD_WAYPOINTS = [
  [-52.6, 15.20],
  [-54.8, 15.02],
  [-61.5, 13.6],
  [-69.5, 9.5],
  [-78.5, 3.2],
  [-89.5, -4.0],
  [-103.0, -12.4],
  [-118.5, -21.8],
  [-134.5, -31.5],
  [-150.5, -41.5],
  [-167.5, -52.8],
  [-182.5, -65.2],
  [-195.5, -81.5],
  [-207.0, -100.5],
  [-218.5, -119.0],
  [-230.0, -134.5],
  [-243.0, -151.5],
  [-257.0, -170.5],
  [-271.5, -189.5],
  [-287.5, -211.0],
  [-302.5, -234.0],
  [-312.5, -250.0],
  [-311.5, -260.0],
  [-305.7, -270.0],
  [-301.3, -280.0],
  [-296.4, -290.0],
  [-291.5, -300.0],
  [-286.6, -310.0],
  [-281.7, -320.0],
  [-277.3, -330.0],
  [-272.5, -340.0],
  [-267.6, -350.0],
  [-263.2, -360.0],
  [-258.8, -370.0],
  [-253.9, -380.0],
  [-248.5, -390.0],
  [-242.7, -400.0],
  [-235.4, -410.0],
  [-229.5, -420.0],
  [-223.1, -430.0],
  [-216.2, -440.5],
];

const WEST_ASPHALT_SPUR_WAYPOINTS = [
  [-226.5, -128.5],
  [-240.0, -118.0],
  [-258.0, -108.5],
  [-282.0, -108.5],
  [-308.0, -113.5],
  [-335.0, -131.0],
  [-362.0, -155.0],
];

const NW_DIRT_TRACK_WAYPOINTS = [
  [-312.5, -250.0],
  [-318.0, -258.0],
  [-326.5, -267.5],
  [-335.5, -276.5],
  [-343.5, -287.0],
  [-353.0, -304.0],
  [-363.0, -320.0],
  [-373.0, -332.0],
  [-385.5, -342.5],
  [-398.5, -354.5],
  [-409.5, -368.0],
  [-421.0, -384.0],
  [-434.0, -398.0],
  [-450.0, -412.0],
];

function buildRoadCenterlineSegments(wps) {
  const pts = [];
  for (let i = 0; i < wps.length - 1; i++) {
    const p0 = wps[Math.max(0, i - 1)];
    const p1 = wps[i];
    const p2 = wps[i + 1];
    const p3 = wps[Math.min(wps.length - 1, i + 2)];
    for (const t of [0.0, 0.5]) {
      const t2 = t * t;
      const t3 = t2 * t;
      pts.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  pts.push([wps[wps.length - 1][0], wps[wps.length - 1][1]]);
  const segs = [];
  for (let k = 0; k < pts.length - 1; k++) {
    segs.push([pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1]]);
  }
  return segs;
}

function distToRoadSegments(x, z, segs) {
  let minD2 = Infinity;
  for (let i = 0; i < segs.length; i++) {
    const [ax, az, bx, bz] = segs[i];
    const dx = bx - ax;
    const dz = bz - az;
    const l2 = dx * dx + dz * dz;
    const t = l2 > 1e-9 ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)) : 0;
    const px = ax + dx * t;
    const pz = az + dz * t;
    const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
    if (d2 < minD2) minD2 = d2;
  }
  return Math.sqrt(minD2);
}

const TERRAIN_GRID_MIN = -500.0;
const TERRAIN_GRID_SPAN = 1000.0;
const TERRAIN_GRID_N = 200;
const TERRAIN_GRID_STEP = TERRAIN_GRID_SPAN / (TERRAIN_GRID_N - 1);

function preSamplePolyline(pts, count) {
  const out = new Float32Array((count + 1) * 2);
  if (pts.length === 1) {
    for (let k = 0; k <= count; k++) {
      out[k * 2] = pts[0][0];
      out[k * 2 + 1] = pts[0][1];
    }
    return out;
  }
  const lens = new Float32Array(pts.length - 1);
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens[i] = l;
    total += l;
  }
  for (let k = 0; k <= count; k++) {
    const target = (k / count) * total;
    let acc = 0;
    for (let i = 0; i < lens.length; i++) {
      if (acc + lens[i] >= target || i === lens.length - 1) {
        const f = lens[i] > 1e-6 ? (target - acc) / lens[i] : 0;
        out[k * 2] = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f;
        out[k * 2 + 1] = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
        break;
      }
      acc += lens[i];
    }
  }
  return out;
}

/**
 * Mirrors terrain.js's 200x200 innerGeo PlaneGeometry lattice with lazy caching
 * so grass lift checks against the exact rendered 5 m terrain triangles as well
 * as the analytic getElevation(x, z) surface.
 */
function createTerrainMeshSampler(getElevation) {
  const cache = new Float32Array(TERRAIN_GRID_N * TERRAIN_GRID_N);
  cache.fill(NaN);

  const getGridY = (c, r) => {
    const idx = r * TERRAIN_GRID_N + c;
    let v = cache[idx];
    if (Number.isNaN(v)) {
      v = getElevation(TERRAIN_GRID_MIN + c * TERRAIN_GRID_STEP, TERRAIN_GRID_MIN + r * TERRAIN_GRID_STEP);
      cache[idx] = v;
    }
    return v;
  };

  const getSurfaceUpperY = (x, z) => {
    if (
      x < TERRAIN_GRID_MIN ||
      x > TERRAIN_GRID_MIN + TERRAIN_GRID_SPAN ||
      z < TERRAIN_GRID_MIN ||
      z > TERRAIN_GRID_MIN + TERRAIN_GRID_SPAN
    ) {
      return getElevation(x, z);
    }
    const fx = (x - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP;
    const fz = (z - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP;
    const cx = Math.max(0, Math.min(TERRAIN_GRID_N - 1.0001, fx));
    const cz = Math.max(0, Math.min(TERRAIN_GRID_N - 1.0001, fz));
    const x0 = Math.floor(cx);
    const z0 = Math.floor(cz);
    const x1 = Math.min(TERRAIN_GRID_N - 1, x0 + 1);
    const z1 = Math.min(TERRAIN_GRID_N - 1, z0 + 1);
    const tx = cx - x0;
    const tz = cz - z0;
    const v00 = getGridY(x0, z0);
    const v10 = getGridY(x1, z0);
    const v01 = getGridY(x0, z1);
    const v11 = getGridY(x1, z1);
    return tx + tz <= 1
      ? v00 + (v10 - v00) * tx + (v01 - v00) * tz
      : v11 + (v01 - v11) * (1 - tx) + (v10 - v11) * (1 - tz);
  };

  return { getGridY, getSurfaceUpperY };
}

/**
 * Terrain-conforming Coons patch with mowing-swath UVs rotated to match the
 * parcel orientation (or a shared explicit angle) and guaranteed +Y normals.
 * Auto-densifies every parcel (~3.2 m cells, ~2.2 m on roadside parcels) and
 * lifts interior triangles cleanly over every convex 5 m terrain ridge so no
 * blurry orthophoto shards poke through the grass. When `roadSegs` is supplied,
 * roadside edges tuck cleanly beneath the asphalt ribbon.
 */
function buildForageCoonsPatch(
  topPoly,
  botPoly,
  leftPoly,
  rightPoly,
  nx,
  nz,
  yOff,
  getElevation,
  mat,
  uvScale = 14.0,
  uvAngle = null,
  roadSegs = null,
  botEdgeDrop = 0,
  terrainSampler = null
) {
  const c00 = topPoly[0];
  const c10 = topPoly[topPoly.length - 1];
  const c01 = botPoly[0];
  const c11 = botPoly[botPoly.length - 1];
  const ang = uvAngle !== null ? uvAngle : Math.atan2(c10[1] - c00[1], c10[0] - c00[0]);
  const cosA = Math.cos(ang);
  const sinA = Math.sin(ang);

  const polyLen = (pts) => {
    let s = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      s += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    }
    return s;
  };

  const maxU = Math.max(polyLen(topPoly), polyLen(botPoly));
  const maxV = Math.max(polyLen(leftPoly), polyLen(rightPoly));
  const cellTarget = roadSegs ? 2.2 : 3.2;
  const effNx = Math.max(nx, Math.min(56, Math.ceil(maxU / cellTarget)));
  const effNz = Math.max(nz, Math.min(56, Math.ceil(maxV / cellTarget)));

  const topS = preSamplePolyline(topPoly, effNx);
  const botS = preSamplePolyline(botPoly, effNx);
  const leftS = preSamplePolyline(leftPoly, effNz);
  const rightS = preSamplePolyline(rightPoly, effNz);

  const nVerts = (effNx + 1) * (effNz + 1);
  const verts = new Float32Array(nVerts * 3);
  const uvs = new Float32Array(nVerts * 2);
  const baseElevs = new Float32Array(nVerts);
  const roadDists = roadSegs ? new Float32Array(nVerts) : null;

  let vi = 0;
  for (let j = 0; j <= effNz; j++) {
    const v = j / effNz;
    const lx = leftS[j * 2];
    const lz = leftS[j * 2 + 1];
    const rx = rightS[j * 2];
    const rz = rightS[j * 2 + 1];
    for (let i = 0; i <= effNx; i++) {
      const u = i / effNx;
      const tx = topS[i * 2];
      const tz = topS[i * 2 + 1];
      const bx = botS[i * 2];
      const bz = botS[i * 2 + 1];
      const x =
        (1 - v) * tx + v * bx + (1 - u) * lx + u * rx -
        ((1 - u) * (1 - v) * c00[0] + u * (1 - v) * c10[0] + (1 - u) * v * c01[0] + u * v * c11[0]);
      const z =
        (1 - v) * tz + v * bz + (1 - u) * lz + u * rz -
        ((1 - u) * (1 - v) * c00[1] + u * (1 - v) * c10[1] + (1 - u) * v * c01[1] + u * v * c11[1]);
      const e = getElevation(x, z);
      let y = e + yOff;
      if (botEdgeDrop && j === effNz) {
        y -= botEdgeDrop;
      }
      if (roadSegs) {
        const d = distToRoadSegments(x, z, roadSegs);
        if (d < 1.95) {
          y = e - 0.09;
        } else if (d < 2.55) {
          y = e - 0.09 + ((d - 1.95) / 0.60) * (0.09 + yOff);
        }
        roadDists[vi] = d;
      }
      baseElevs[vi] = e;
      verts[vi * 3] = x;
      verts[vi * 3 + 1] = y;
      verts[vi * 3 + 2] = z;
      uvs[vi * 2] = (x * cosA + z * sinA) / uvScale;
      uvs[vi * 2 + 1] = (-x * sinA + z * cosA) / uvScale;
      vi++;
    }
  }

  const indices = new Uint32Array(effNx * effNz * 6);
  const stride = effNx + 1;
  let ii = 0;
  for (let j = 0; j < effNz; j++) {
    for (let i = 0; i < effNx; i++) {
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
        indices[ii++] = i00;
        indices[ii++] = i01;
        indices[ii++] = i11;
        indices[ii++] = i00;
        indices[ii++] = i11;
        indices[ii++] = i10;
      } else {
        indices[ii++] = i00;
        indices[ii++] = i11;
        indices[ii++] = i01;
        indices[ii++] = i00;
        indices[ii++] = i10;
        indices[ii++] = i11;
      }
    }
  }

  // Universal exact convex-ridge lift pass over the 5 m terrain mesh lattice
  const clearance = roadSegs ? 0.042 : 0.048;
  const surfY = (x, z) => (terrainSampler ? terrainSampler.getSurfaceUpperY(x, z) : getElevation(x, z));
  const inCaminoBox = (x, z) => x >= 56.0 && x <= 268.0 && z >= -90.0 && z <= -54.0;
  const isBlockedSample = (x, z) =>
    (roadSegs && distToRoadSegments(x, z, roadSegs) < 2.62) ||
    (inCaminoBox(x, z) && isOnCaminoSanVicente(x, z, 0.25));

  const checkEdge = (ax, ay, az, bx, by, bz) => {
    let worst = 0;
    const fxA = (ax - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP;
    const fzA = (az - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP;
    const fxB = (bx - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP;
    const fzB = (bz - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP;

    const testT = (t) => {
      if (t <= 1e-4 || t >= 1 - 1e-4) return;
      const px = ax + (bx - ax) * t;
      const py = ay + (by - ay) * t;
      const pz = az + (bz - az) * t;
      if (isBlockedSample(px, pz)) return;
      const poke = surfY(px, pz) + clearance - py;
      if (poke > worst) worst = poke;
    };

    const dfx = fxB - fxA;
    if (Math.abs(dfx) > 1e-5) {
      const lo = Math.floor(Math.min(fxA, fxB)) + 1;
      const hi = Math.ceil(Math.max(fxA, fxB)) - 1;
      for (let c = lo; c <= hi; c++) testT((c - fxA) / dfx);
    }
    const dfz = fzB - fzA;
    if (Math.abs(dfz) > 1e-5) {
      const lo = Math.floor(Math.min(fzA, fzB)) + 1;
      const hi = Math.ceil(Math.max(fzA, fzB)) - 1;
      for (let r = lo; r <= hi; r++) testT((r - fzA) / dfz);
    }
    const sA = fxA + fzA;
    const sB = fxB + fzB;
    const ds = sB - sA;
    if (Math.abs(ds) > 1e-5) {
      const lo = Math.floor(Math.min(sA, sB)) + 1;
      const hi = Math.ceil(Math.max(sA, sB)) - 1;
      for (let k = lo; k <= hi; k++) testT((k - sA) / ds);
    }
    return worst;
  };

  for (let pass = 0; pass < 2; pass++) {
    const lifts = new Float32Array(nVerts);
    let anyLift = false;
    for (let t = 0; t < indices.length; t += 3) {
      const i0 = indices[t];
      const i1 = indices[t + 1];
      const i2 = indices[t + 2];
      const x0 = verts[i0 * 3];
      const y0 = verts[i0 * 3 + 1];
      const z0 = verts[i0 * 3 + 2];
      const x1 = verts[i1 * 3];
      const y1 = verts[i1 * 3 + 1];
      const z1 = verts[i1 * 3 + 2];
      const x2 = verts[i2 * 3];
      const y2 = verts[i2 * 3 + 1];
      const z2 = verts[i2 * 3 + 2];

      let worstPoke = Math.max(
        checkEdge(x0, y0, z0, x1, y1, z1),
        checkEdge(x1, y1, z1, x2, y2, z2),
        checkEdge(x2, y2, z2, x0, y0, z0)
      );

      // Centroid check (catches curved road/grading blends inside triangle)
      const cx = (x0 + x1 + x2) / 3;
      const cy = (y0 + y1 + y2) / 3;
      const cz = (z0 + z1 + z2) / 3;
      if (!isBlockedSample(cx, cz)) {
        const cpoke = surfY(cx, cz) + clearance - cy;
        if (cpoke > worstPoke) worstPoke = cpoke;
      }

      // Exact 5 m DEM lattice vertices strictly inside the triangle
      const cMin = Math.max(0, Math.ceil((Math.min(x0, x1, x2) - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP));
      const cMax = Math.min(
        TERRAIN_GRID_N - 1,
        Math.floor((Math.max(x0, x1, x2) - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP)
      );
      const rMin = Math.max(0, Math.ceil((Math.min(z0, z1, z2) - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP));
      const rMax = Math.min(
        TERRAIN_GRID_N - 1,
        Math.floor((Math.max(z0, z1, z2) - TERRAIN_GRID_MIN) / TERRAIN_GRID_STEP)
      );
      if (cMin <= cMax && rMin <= rMax) {
        const det = (z1 - z2) * (x0 - x2) + (x2 - x1) * (z0 - z2);
        if (Math.abs(det) > 1e-6) {
          for (let r = rMin; r <= rMax; r++) {
            const gz = TERRAIN_GRID_MIN + r * TERRAIN_GRID_STEP;
            for (let c = cMin; c <= cMax; c++) {
              const gx = TERRAIN_GRID_MIN + c * TERRAIN_GRID_STEP;
              const w0 = ((z1 - z2) * (gx - x2) + (x2 - x1) * (gz - z2)) / det;
              const w1 = ((z2 - z0) * (gx - x2) + (x0 - x2) * (gz - z2)) / det;
              const w2 = 1 - w0 - w1;
              if (w0 >= -1e-4 && w1 >= -1e-4 && w2 >= -1e-4 && !isBlockedSample(gx, gz)) {
                const py = w0 * y0 + w1 * y1 + w2 * y2;
                const poke = surfY(gx, gz) + clearance - py;
                if (poke > worstPoke) worstPoke = poke;
              }
            }
          }
        }
      }

      if (worstPoke > 0) {
        for (const idx of [i0, i1, i2]) {
          if (botEdgeDrop && Math.floor(idx / stride) === effNz) continue;
          if (inCaminoBox(verts[idx * 3], verts[idx * 3 + 2]) && isOnCaminoSanVicente(verts[idx * 3], verts[idx * 3 + 2], 0.25)) continue;
          let cap = 1.25;
          if (roadSegs) {
            const d = roadDists[idx];
            if (d < 2.75) continue;
            cap = d < 6.5 ? ((d - 2.75) / 3.75) * 0.35 : 1.25;
          }
          const curOff = verts[idx * 3 + 1] - baseElevs[idx];
          const allowed = Math.max(0, cap + yOff - curOff);
          const dl = Math.min(worstPoke, allowed);
          if (dl > lifts[idx]) {
            lifts[idx] = dl;
            anyLift = true;
          }
        }
      }
    }
    if (!anyLift) break;
    for (let idx = 0; idx < nVerts; idx++) {
      if (lifts[idx] > 0) verts[idx * 3 + 1] += lifts[idx];
    }
  }

  // Keep asphalt road shoulders crisp and free of lifted grass
  if (roadSegs) {
    const barySamples = [
      [1 / 3, 1 / 3, 1 / 3],
      [0.5, 0.5, 0],
      [0.5, 0, 0.5],
      [0, 0.5, 0.5],
    ];
    for (let pass = 0; pass < 2; pass++) {
      const drops = new Float32Array(nVerts);
      for (let t = 0; t < indices.length; t += 3) {
        const i0 = indices[t];
        const i1 = indices[t + 1];
        const i2 = indices[t + 2];
        let worstOver = 0;
        for (let s = 0; s < barySamples.length; s++) {
          const [w0, w1, w2] = barySamples[s];
          const px = w0 * verts[i0 * 3] + w1 * verts[i1 * 3] + w2 * verts[i2 * 3];
          const py = w0 * verts[i0 * 3 + 1] + w1 * verts[i1 * 3 + 1] + w2 * verts[i2 * 3 + 1];
          const pz = w0 * verts[i0 * 3 + 2] + w1 * verts[i1 * 3 + 2] + w2 * verts[i2 * 3 + 2];
          if (distToRoadSegments(px, pz, roadSegs) >= 2.65) continue;
          const over = py - (getElevation(px, pz) + 0.105);
          if (over > worstOver) worstOver = over;
        }
        if (worstOver > 0) {
          for (const idx of [i0, i1, i2]) {
            if (roadDists[idx] < 3.6 && worstOver > drops[idx]) {
              drops[idx] = worstOver;
            }
          }
        }
      }
      for (let idx = 0; idx < nVerts; idx++) {
        if (drops[idx] > 0) verts[idx * 3 + 1] -= drops[idx];
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = false;
  mesh.userData.isWalkableGround = true;
  return mesh;
}

/**
 * 29 verified agricultural forage field parcels matching the dry-stone wall
 * grid across NW/North/West/East Ligüerre de Ara (zero folds, yOff = 0.042).
 */
const FORAGE_FIELD_PARCELS = [
  {
    name: 'P01_CrescentInner', shade: 'forageLushDeep', nx: 14, nz: 12,
    top: [[-42, -242], [-10, -232], [10, -235], [16, -239]],
    bot: [[-48, -150], [-36, -138], [-18, -130]],
    left: [[-42, -242], [-62, -234], [-84, -222], [-102, -206], [-102, -194], [-88, -180], [-70, -165], [-48, -150]],
    right: [[16, -239], [25, -214], [32, -188], [22, -164], [4, -142], [-18, -130]],
  },
  {
    name: 'P02a_UpperBand', shade: 'forageFreshSpring', nx: 14, nz: 12, uvAngle: 0.25,
    top: [[-128, -228], [-114, -240], [-88, -252], [-60, -250], [-42, -242]],
    bot: [[-142, -198], [-122, -202], [-102, -206], [-84, -222], [-62, -234], [-42, -242]],
    left: [[-128, -228], [-132, -218], [-142, -198]],
    right: [[-42, -242], [-42, -242]],
  },
  {
    name: 'P02b_MidGreen', shade: 'forageFreshSpring', nx: 14, nz: 12, uvAngle: 0.25,
    top: [[-142, -198], [-122, -202], [-102, -206], [-102, -194], [-88, -180], [-70, -165], [-48, -150]],
    bot: [[-156, -174], [-144, -148], [-132, -136], [-118, -124], [-96, -122], [-78, -118], [-64, -114]],
    left: [[-142, -198], [-156, -174]],
    right: [[-48, -150], [-56, -132], [-64, -114]],
  },
  {
    name: 'P03a_WedgeWN1', shade: 'forageEmeraldClover', nx: 10, nz: 10, uvAngle: -0.35,
    top: [[-196, -172], [-168, -188], [-144, -206], [-128, -228]],
    bot: [[-196, -172], [-156, -174], [-142, -198], [-132, -218], [-128, -228]],
    left: [[-196, -172], [-196, -172]],
    right: [[-128, -228], [-128, -228]],
  },
  {
    name: 'P03_WestGreen', shade: 'forageEmeraldClover', nx: 14, nz: 12, uvAngle: -0.35, roadside: true,
    top: [[-196, -172], [-156, -174], [-144, -148], [-132, -136], [-118, -124]],
    bot: [[-225.5, -127.0], [-211.0, -104.5], [-196.5, -81.5], [-182.5, -63.8], [-164.0, -49.2], [-141.5, -34.6]],
    left: [[-196, -172], [-218, -148], [-225.5, -127.0]],
    right: [[-118, -124], [-123, -104], [-128, -82], [-132, -62], [-137, -48], [-141.5, -34.6]],
  },
  {
    name: 'P04_BigCentralTan', shade: 'forageSunAgostado', nx: 14, nz: 12, roadside: true,
    top: [[-118, -124], [-96, -122], [-74, -117]],
    bot: [[-141.5, -34.6], [-126.0, -25.0], [-108.0, -14.2], [-92.0, -4.4]],
    left: [[-118, -124], [-123, -104], [-128, -82], [-132, -62], [-137, -48], [-141.5, -34.6]],
    right: [[-74, -117], [-72, -96], [-69, -81], [-61, -76], [-66, -54], [-74, -36], [-84, -22], [-92.0, -4.4]],
  },
  {
    name: 'P05_UpperEastTan', shade: 'forageYellowingMix', nx: 10, nz: 10,
    top: [[-74, -117], [-64, -114], [-44, -109], [-26, -106], [-12, -102]],
    bot: [[-69, -81], [-44, -76], [-22, -71], [-12, -68]],
    left: [[-74, -117], [-72, -96], [-69, -81]],
    right: [[-12, -102], [-7, -96], [-7, -78], [-12, -68]],
  },
  {
    name: 'P06_MidEastTan', shade: 'forageSunAgostado', nx: 10, nz: 10,
    top: [[-69, -81], [-44, -76], [-22, -71], [-8, -66]],
    bot: [[-70, -46], [-50, -44], [-30, -42], [-16, -42]],
    left: [[-69, -81], [-61, -76], [-66, -54], [-70, -46]],
    right: [[-8, -66], [-12, -54], [-16, -42]],
  },
  {
    name: 'P07_LowerEastMeadow', shade: 'forageYellowingMix', nx: 10, nz: 10,
    top: [[-70, -46], [-50, -44], [-30, -42], [-16, -42]],
    bot: [[-86, -18], [-66, -21], [-46, -22], [-28, -22]],
    left: [[-70, -46], [-74, -36], [-84, -22], [-86, -18]],
    right: [[-16, -42], [-22, -32], [-28, -22]],
  },
  {
    name: 'P08_HuertosLeft', shade: 'forageSoftOlive', nx: 12, nz: 10, roadside: true,
    top: [[-86, -18], [-66, -21], [-52, -22], [-45.8, -13.0]],
    bot: [[-92.0, -4.4], [-78.0, 4.4], [-68.5, 10.6], [-61.0, 14.0], [-53.2, 12.6]],
    left: [[-86, -18], [-92.0, -4.4]],
    right: [[-45.8, -13.0], [-47.8, -6.2], [-49.8, 0.5], [-51.8, 7.2], [-53.2, 12.6]],
  },
  {
    name: 'P09_HuertosRight', shade: 'forageLushDeep', nx: 10, nz: 8, roadside: true,
    top: [[-52, -22], [-28, -22]],
    bot: [[-45.8, -13.0], [-36.0, -14.5], [-26.5, -15.2]],
    left: [[-52, -22], [-45.8, -13.0]],
    right: [[-28, -22], [-26.5, -15.2]],
  },
  {
    name: 'P10_NorthTriangle', shade: 'forageYellowingMix', nx: 10, nz: 10,
    top: [[-48, -150], [-36, -138], [-18, -130]],
    bot: [[-64, -114], [-44, -109], [-26, -106]],
    left: [[-48, -150], [-56, -132], [-64, -114]],
    right: [[-18, -130], [-22, -118], [-26, -106]],
  },
  {
    name: 'P11_NETanField', shade: 'forageSunAgostado', nx: 36, nz: 20, botEdgeDrop: 0.055,
    top: [[16, -239], [28, -249], [46, -264]],
    bot: [[41.35, -163.95], [42.45, -167.20], [44.81, -172.40], [49.31, -180.31], [55.96, -191.59], [63.69, -204.65], [70.37, -216.10], [77.97, -229.11], [80.23, -232.96]],
    left: [[16, -239], [25, -214], [34, -186], [38, -174], [41.35, -163.95]],
    right: [[46, -264], [48.90, -261.31], [64.15, -247.51], [79.40, -233.71], [80.23, -232.96]],
  },
  {
    name: 'P12_UpperNorthEast', shade: 'forageYellowingMix', nx: 14, nz: 12,
    top: [[-80, -342], [-62, -334], [-34, -308], [0, -278], [26, -262], [46, -264]],
    bot: [[-86, -252], [-60, -250], [-36, -242], [-10, -232], [10, -235], [28, -249], [46, -264]],
    left: [[-80, -342], [-93, -330], [-86, -314], [-68, -296], [-82, -274], [-86, -252]],
    right: [[46, -264], [46, -264]],
  },
  {
    name: 'P13_UpperNorthCenter', shade: 'forageSoftOlive', nx: 14, nz: 12,
    top: [[-192, -342], [-162, -340], [-132, -334], [-108, -342], [-80, -342]],
    bot: [[-196, -172], [-168, -188], [-144, -206], [-128, -228], [-114, -240], [-86, -252]],
    left: [[-192, -342], [-202, -318], [-200, -296], [-194, -268], [-212, -248], [-232, -226], [-204, -198], [-196, -172]],
    right: [[-80, -342], [-93, -330], [-86, -314], [-68, -296], [-82, -274], [-86, -252]],
  },
  {
    name: 'P14_FarNW_UpperGreen', shade: 'forageLushDeep', nx: 14, nz: 12, roadside: true,
    top: [[-266.0, -354.0], [-226, -354], [-192, -342]],
    bot: [[-289.5, -304.0], [-242, -274], [-212, -248], [-194, -268]],
    left: [[-266.0, -354.0], [-277.3, -330.0], [-289.5, -304.0]],
    right: [[-192, -342], [-202, -318], [-200, -296], [-194, -268]],
  },
  {
    name: 'P15_FarNW_InnerRect', shade: 'forageFreshSpring', nx: 10, nz: 10, roadside: true,
    top: [[-289.5, -304.0], [-242, -274]],
    bot: [[-311.5, -260.0], [-288, -254], [-266, -248]],
    left: [[-289.5, -304.0], [-301.3, -280.0], [-311.5, -260.0]],
    right: [[-242, -274], [-266, -248]],
  },
  {
    name: 'P16_FarNW_LowerC36', shade: 'forageYellowingMix', nx: 10, nz: 10, roadside: true,
    top: [[-311.5, -260.0], [-288, -254], [-266, -248], [-242, -274], [-212, -248]],
    bot: [[-287.5, -211.0], [-260, -204], [-232, -226], [-212, -248]],
    left: [[-311.5, -260.0], [-302.5, -234.0], [-287.5, -211.0]],
    right: [[-212, -248], [-212, -248]],
  },
  {
    name: 'P16b_NorthC36', shade: 'forageSoftOlive', nx: 10, nz: 10,
    top: [[-260, -204], [-232, -226]],
    bot: [[-246, -184], [-222, -198], [-204, -198]],
    left: [[-260, -204], [-246, -184]],
    right: [[-232, -226], [-204, -198]],
  },
  {
    name: 'P17a_WestUpper', shade: 'forageEmeraldClover', nx: 10, nz: 10, roadside: true,
    top: [[-376, -296], [-344, -286], [-307.5, -272.0]],
    bot: [[-374, -242], [-346, -256], [-312.5, -260.0]],
    left: [[-376, -296], [-374, -242]],
    right: [[-307.5, -272.0], [-312.5, -260.0]],
  },
  {
    name: 'P17b_WestLower', shade: 'forageSunAgostado', nx: 10, nz: 10, roadside: true,
    top: [[-374, -242], [-346, -256], [-312.5, -260.0]],
    bot: [[-346, -214], [-322, -196], [-296, -218]],
    left: [[-374, -242], [-346, -214]],
    right: [[-312.5, -260.0], [-308, -240], [-296, -218]],
  },
  {
    name: 'P18_SWTriangularTan', shade: 'forageSunAgostado', nx: 12, nz: 10, roadside: true,
    top: [[-252, -104], [-227.5, -126.0], [-208.5, -99.5], [-195.5, -79.5], [-182.5, -63.8], [-166.5, -50.8], [-149.0, -39.5]],
    bot: [[-260, -88], [-242, -72], [-212, -55], [-180, -45], [-149.0, -39.5]],
    left: [[-252, -104], [-260, -88]],
    right: [[-149.0, -39.5], [-149.0, -39.5]],
  },
  {
    name: 'P19_SWGreenWest', shade: 'forageFreshSpring', nx: 14, nz: 12, roadside: true,
    top: [[-260, -88], [-242, -72], [-212, -55], [-180, -45], [-149.0, -39.5]],
    bot: [[-260, -58], [-232, -38], [-198, -18], [-168, 4]],
    left: [[-260, -88], [-260, -58]],
    right: [[-149.0, -39.5], [-158, -14], [-168, 4]],
  },
  {
    name: 'P20_SWGreenEast', shade: 'forageEmeraldClover', nx: 14, nz: 12, roadside: true,
    top: [[-149.0, -39.5], [-132.0, -29.0], [-112.0, -16.8], [-92.0, -4.4], [-78.0, 4.4], [-68.5, 10.6], [-60.0, 15.2]],
    bot: [[-168, 4], [-146, 20], [-124, 34], [-96, 35], [-60.2, 35]],
    left: [[-149.0, -39.5], [-158, -14], [-168, 4]],
    right: [[-60.0, 15.2], [-60.2, 26.5], [-60.2, 35]],
  },
  {
    name: 'P21_EastPasture', shade: 'forageYellowingMix', nx: 14, nz: 12,
    top: [[112, -52], [126, -54], [138, -54]],
    bot: [[84, 22], [104, 42], [134, 32], [156, 8]],
    left: [[112, -52], [96, -30], [84, -18], [92, 0], [84, 22]],
    right: [[138, -54], [156, -38], [170, -24], [156, 8]],
  },
  {
    name: 'P22_NorthField1', shade: 'forageSoftOlive', nx: 10, nz: 10,
    top: [[-8, -66], [10, -60.5], [25, -55.8], [39.8, -51.2]],
    bot: [[-8, -51], [10, -48.5], [26, -45.5], [35.6, -43.2]],
    left: [[-8, -66], [-8, -51]],
    right: [[39.8, -51.2], [37.6, -47.2], [35.6, -43.2]],
  },
  {
    name: 'P23_NorthField2', shade: 'forageFreshSpring', nx: 18, nz: 16,
    top: [[-7.0, -95.5], [-2.5, -91.5], [0.24, -88.21], [4.80, -88.82], [9.35, -89.48], [13.19, -90.19], [15.85, -88.55], [23.3, -87.4], [30.8, -86.3]],
    bot: [[-8, -66], [10, -60.5], [25, -55.8], [39.8, -51.2]],
    left: [[-7.0, -95.5], [-7, -78], [-8, -66]],
    right: [[30.8, -86.3], [35.9, -80.7], [41.3, -74.8], [46.1, -69.1], [50.1, -63.8], [47.1, -58.7], [44.8, -56.0], [39.8, -51.2]],
  },
  {
    name: 'P24_TopCenterTan', shade: 'forageSunAgostado', nx: 14, nz: 12, roadside: true,
    top: [[-246.0, -394.0], [-166, -394], [-98, -376]],
    bot: [[-266.0, -354.0], [-226, -354], [-192, -342], [-162, -340], [-132, -334]],
    left: [[-246.0, -394.0], [-258.8, -370.0], [-266.0, -354.0]],
    right: [[-98, -376], [-114, -356], [-132, -334]],
  },
  {
    name: 'P25_SWFarMeadow', shade: 'forageLushDeep', nx: 10, nz: 10, roadside: true,
    top: [[-316, -116], [-284, -106], [-252, -104]],
    bot: [[-326, -62], [-290, -58], [-260, -58]],
    left: [[-316, -116], [-322, -88], [-326, -62]],
    right: [[-252, -104], [-260, -88], [-260, -58]],
  },
  {
    name: 'P26_NorthBridgeTan', shade: 'forageSunAgostado', nx: 14, nz: 12, roadside: true,
    top: [[-216.0, -438.5], [-195.0, -433.5], [-175.0, -428.0], [-150.0, -419.0], [-125.0, -407.0], [-105.0, -396.0]],
    bot: [[-246.0, -394.0], [-166, -394], [-98, -376]],
    left: [[-216.0, -438.5], [-223.1, -430.0], [-235.4, -410.0], [-246.0, -394.0]],
    right: [[-105.0, -396.0], [-98, -376]],
  },
  // --- West / NW / SW farm valley parcels (around C-36..C-42) ---
  {
    name: 'W01_FarNW_BigMeadow', shade: 'forageEmeraldClover', nx: 14, nz: 12,
    top: [[-452, -496], [-375, -496], [-322, -474]],
    bot: [[-444, -412], [-418, -398], [-358, -414]],
    left: [[-452, -496], [-496, -462], [-464, -440], [-444, -412]],
    right: [[-322, -474], [-340, -444], [-358, -414]],
  },
  {
    name: 'W02_NW_WestC41', shade: 'forageBrightMeadow', nx: 12, nz: 10,
    top: [[-322, -474], [-286, -454]],
    bot: [[-358, -414], [-330, -392]],
    left: [[-322, -474], [-340, -444], [-358, -414]],
    right: [[-286, -454], [-306, -430], [-330, -392]],
  },
  {
    name: 'W03_FarNW_WestTrack', shade: 'forageSunAgostado', nx: 10, nz: 10,
    top: [[-498, -452], [-468, -434]],
    bot: [[-498, -356], [-416, -356]],
    left: [[-498, -452], [-498, -404], [-498, -356]],
    right: [[-468, -434], [-446, -400], [-416, -356]],
  },
  {
    name: 'W04a_NorthC42', shade: 'forageSoftOlive', nx: 10, nz: 8,
    top: [[-418, -398], [-358, -414], [-330, -392]],
    bot: [[-412, -396], [-372, -398], [-340, -374]],
    left: [[-418, -398], [-412, -396]],
    right: [[-330, -392], [-340, -374]],
  },
  {
    name: 'W04b_MidWest_EastTrack', shade: 'forageYellowingMix', nx: 12, nz: 12, roadside: true,
    top: [[-344, -370], [-322, -364], [-314, -338], [-284, -326]],
    bot: [[-340, -285], [-324, -278], [-307.5, -272.0]],
    left: [[-344, -370], [-356, -336], [-340, -285]],
    right: [[-284, -326], [-296, -300], [-307.5, -272.0]],
  },
  {
    name: 'W04c_MidWest_WestTrackWedge', shade: 'forageBrightMeadow', nx: 8, nz: 8, roadside: true,
    top: [[-386, -336], [-368, -320]],
    bot: [[-376, -296], [-348, -288]],
    left: [[-386, -336], [-382, -310], [-376, -296]],
    right: [[-368, -320], [-348, -288]],
  },
  {
    name: 'W05a_FarWest_UpperBand', shade: 'forageSoftOlive', nx: 12, nz: 8,
    top: [[-498, -356], [-416, -356]],
    bot: [[-498, -310], [-382, -310]],
    left: [[-498, -356], [-498, -310]],
    right: [[-416, -356], [-398, -332], [-382, -310]],
  },
  {
    name: 'W05b_FarWest_NorthC40', shade: 'forageLushDeep', nx: 14, nz: 12,
    top: [[-498, -310], [-382, -310]],
    bot: [[-498, -282], [-456, -242], [-432, -216], [-374, -242]],
    left: [[-498, -310], [-498, -282]],
    right: [[-382, -310], [-376, -296], [-374, -242]],
  },
  {
    name: 'W06a_FarWest_TrackWedge', shade: 'forageFreshSpring', nx: 10, nz: 8,
    top: [[-498, -268], [-462, -220]],
    bot: [[-498, -200], [-454, -208]],
    left: [[-498, -268], [-498, -200]],
    right: [[-462, -220], [-454, -208]],
  },
  {
    name: 'W06b_FarWest_SouthMeadow', shade: 'forageEmeraldClover', nx: 10, nz: 12,
    top: [[-498, -200], [-454, -208], [-434, -196]],
    bot: [[-498, -108], [-446, -112]],
    left: [[-498, -200], [-498, -154], [-498, -108]],
    right: [[-434, -196], [-440, -154], [-446, -112]],
  },
  {
    name: 'W07a_SouthC40_Upper', shade: 'forageBrightMeadow', nx: 10, nz: 10,
    top: [[-434, -196], [-398, -172], [-364, -148]],
    bot: [[-444, -126], [-388, -126]],
    left: [[-434, -196], [-440, -160], [-444, -126]],
    right: [[-364, -148], [-388, -126]],
  },
  {
    name: 'W07b_SouthC40_Lower', shade: 'forageSunAgostado', nx: 10, nz: 8,
    top: [[-444, -126], [-388, -126]],
    bot: [[-446, -92], [-398, -80]],
    left: [[-444, -126], [-446, -92]],
    right: [[-388, -126], [-398, -80]],
  },
  {
    name: 'W08_BigSouthBarnMeadow', shade: 'forageFreshSpring', nx: 14, nz: 12, roadside: true,
    top: [[-364, -148], [-340, -126], [-316, -116]],
    bot: [[-398, -80], [-362, -62], [-326, -56]],
    left: [[-364, -148], [-388, -126], [-398, -80]],
    right: [[-316, -116], [-322, -88], [-326, -56]],
  },
  {
    name: 'W09_NorthOfC38C37', shade: 'forageForestSage', nx: 10, nz: 8, roadside: true,
    top: [[-346, -214], [-322, -196], [-296, -218]],
    bot: [[-354, -190], [-318, -172], [-276, -182]],
    left: [[-346, -214], [-354, -190]],
    right: [[-296, -218], [-286, -200], [-276, -182]],
  },
  {
    name: 'W10_EastC37_RoadWedge', shade: 'forageLushDeep', nx: 10, nz: 8, roadside: true,
    top: [[-296, -218], [-266, -182]],
    bot: [[-276, -182], [-252, -158]],
    left: [[-296, -218], [-276, -182]],
    right: [[-266, -182], [-252, -158]],
  },
  // --- East / SE pastures of Ligüerre ---
  {
    name: 'E01_EastUpperMid', shade: 'forageFreshSpring', nx: 28, nz: 18, roadside: true,
    top: [
      [134.32, -60.28], [138.08, -62.05], [145.09, -65.97], [152.12, -69.73],
      [159.19, -73.38], [166.36, -76.84], [173.62, -80.17], [180.88, -83.35],
      [184.59, -84.78], [187.36, -84.62], [194.01, -80.72], [201.12, -76.83],
      [204.75, -75.00], [208.0, -73.62],
    ],
    bot: [[138, -54], [156, -38], [172, -26], [208, -14]],
    left: [[134.32, -60.28], [138, -54]],
    right: [[208.0, -73.62], [208, -45], [208, -14]],
  },
  {
    name: 'E02_EastGreenBench', shade: 'forageEmeraldClover', nx: 24, nz: 18, roadside: true,
    top: [
      [208.0, -73.62], [212.67, -72.27], [216.84, -71.85], [224.71, -71.37],
      [232.57, -70.32], [240.15, -68.54], [247.44, -65.77], [254.17, -61.89],
      [257.58, -59.81], [262.0, -57.10], [282.0, -56.0],
    ],
    bot: [[208, -14], [242, -14]],
    left: [[208.0, -73.62], [208, -45], [208, -14]],
    right: [[282, -56], [258, -36], [242, -14]],
  },
  {
    name: 'E03_EastRoadLoop', shade: 'forageBrightMeadow', nx: 12, nz: 14, roadside: true,
    top: [[296.5, -40.5], [312, -28]],
    bot: [[295, 46], [336, 52]],
    left: [[296.5, -40.5], [279.0, -30.5], [267.5, -19.0], [261.2, 0.8], [272, 22], [295, 46]],
    right: [[312, -28], [316, 4], [338, 34], [336, 52]],
  },
  {
    name: 'E04_SE_LowerSloped', shade: 'forageSoftOlive', nx: 12, nz: 12, roadside: true,
    top: [[295, 46], [336, 52]],
    bot: [[309.0, 79.0], [340, 98], [372, 124]],
    left: [[295, 46], [299.4, 51.8], [300.6, 67.4], [309.0, 79.0]],
    right: [[336, 52], [364, 86], [372, 124]],
  },
  {
    name: 'E05_MidSouthStrip', shade: 'forageSunAgostado', nx: 10, nz: 8,
    top: [[156, 32], [198, 16], [234, 14]],
    bot: [[154, 50], [192, 54], [220, 56]],
    left: [[156, 32], [154, 50]],
    right: [[234, 14], [220, 56]],
  },
  {
    name: 'E06_SouthWestLower', shade: 'forageLushDeep', nx: 10, nz: 10,
    top: [[154, 50], [192, 54], [220, 56]],
    bot: [[142, 96], [222, 98]],
    left: [[154, 50], [142, 96]],
    right: [[220, 56], [222, 98]],
  },
  {
    name: 'E07_SouthEastLower', shade: 'forageForestSage', nx: 10, nz: 10,
    top: [[234, 14], [248, 18], [280, 54]],
    bot: [[222, 98], [280, 98]],
    left: [[234, 14], [220, 56], [222, 98]],
    right: [[280, 54], [280, 98]],
  },
  // --- NE across-the-river terrace fields (around C-43) ---
  {
    name: 'NE01a_NorthRiverWedge', shade: 'forageSoftOlive', nx: 10, nz: 8,
    top: [[126, -498], [198, -498]],
    bot: [[142, -482], [186, -468]],
    left: [[126, -498], [142, -482]],
    right: [[198, -498], [186, -468]],
  },
  {
    name: 'NE01b_NorthRiverPlateau', shade: 'forageBrightMeadow', nx: 14, nz: 12,
    top: [[198, -498], [302, -498]],
    bot: [[186, -468], [220, -452], [258, -424], [298, -400], [320, -394], [358, -450]],
    left: [[198, -498], [186, -468]],
    right: [[302, -498], [358, -450]],
  },
  {
    name: 'NE02_NorthC43Wedge', shade: 'forageLushDeep', nx: 10, nz: 8,
    top: [[302, -498], [386, -498]],
    bot: [[358, -450], [382, -448]],
    left: [[302, -498], [358, -450]],
    right: [[386, -498], [394, -476], [382, -448]],
  },
  {
    name: 'NE03_SWOfC43', shade: 'forageFreshSpring', nx: 10, nz: 10,
    top: [[360, -448], [406, -426]],
    bot: [[320, -394], [356, -370]],
    left: [[360, -448], [340, -418], [320, -394]],
    right: [[406, -426], [380, -398], [356, -370]],
  },
  {
    name: 'NE04_SouthOfC43', shade: 'forageEmeraldClover', nx: 14, nz: 12,
    top: [[406, -426], [468, -404]],
    bot: [[356, -370], [402, -348], [446, -328]],
    left: [[406, -426], [380, -398], [356, -370]],
    right: [[468, -404], [456, -366], [446, -328]],
  },
  {
    name: 'NE05_LowerRiverTerrace', shade: 'forageSunAgostado', nx: 12, nz: 10,
    top: [[356, -370], [402, -348], [446, -328]],
    bot: [[358, -338], [386, -302], [426, -264]],
    left: [[356, -370], [358, -338]],
    right: [[446, -328], [450, -304], [426, -264]],
  },
  {
    name: 'NE06_FarEastStrip', shade: 'forageYellowingMix', nx: 8, nz: 14,
    top: [[482, -396], [498, -396]],
    bot: [[462, -222], [498, -222]],
    left: [[482, -396], [470, -336], [462, -222]],
    right: [[498, -396], [498, -310], [498, -222]],
  },
];

/**
 * Builds all 35 batched dry-stone forage field boundary walls (with jumpable
 * collisions), 62 satellite-matched small leafy broadleaved hedgerow trees,
 * 29 mosaic forage grass parcels (6 natural green & yellowing shades), and
 * instanced 3D wild grass tufts along the walls and tree bases.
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

  // =========================================================================
  // 3. 29 MOSAIC FORAGE GRASS PARCELS (6 green & yellowing/agostando shades)
  // =========================================================================
  const forageMats = createForageFieldMaterials();
  const forageGroup = new THREE.Group();
  forageGroup.name = 'forage_mosaic_grass';
  const westRoadSegs = [
    ...buildRoadCenterlineSegments(WEST_ASPHALT_ROAD_WAYPOINTS),
    ...buildRoadCenterlineSegments(WEST_ASPHALT_SPUR_WAYPOINTS),
    ...buildRoadCenterlineSegments(NW_DIRT_TRACK_WAYPOINTS),
    ...buildRoadCenterlineSegments(EAST_ROAD_WAYPOINTS),
  ];
  const terrainSampler = createTerrainMeshSampler(getElevation);
  for (const p of FORAGE_FIELD_PARCELS) {
    const mat = forageMats[p.shade];
    const patch = buildForageCoonsPatch(
      p.top,
      p.bot,
      p.left,
      p.right,
      p.nx,
      p.nz,
      p.roadside ? 0.048 : 0.055,
      getElevation,
      mat,
      14.0,
      p.uvAngle ?? null,
      p.roadside ? westRoadSegs : null,
      p.botEdgeDrop ?? 0,
      terrainSampler
    );
    patch.name = p.name;
    forageGroup.add(patch);
  }
  group.add(forageGroup);

  // =========================================================================
  // 4. SINGLE INSTANCEDMESH OF 3D WILD GRASS TUFTS ALONG WALLS & TREE BASES
  // =========================================================================
  if (materials.sanVicenteGrassTuft) {
    const p1 = new THREE.PlaneGeometry(1, 1);
    const p2 = new THREE.PlaneGeometry(1, 1);
    p2.rotateY(Math.PI * 0.45);
    const n1 = p1.toNonIndexed();
    const n2 = p2.toNonIndexed();
    const vCount = n1.attributes.position.count + n2.attributes.position.count;
    const tPos = new Float32Array(vCount * 3);
    const tNorm = new Float32Array(vCount * 3);
    const tUv = new Float32Array(vCount * 2);
    tPos.set(n1.attributes.position.array, 0);
    tPos.set(n2.attributes.position.array, n1.attributes.position.array.length);
    tNorm.set(n1.attributes.normal.array, 0);
    tNorm.set(n2.attributes.normal.array, n1.attributes.normal.array.length);
    tUv.set(n1.attributes.uv.array, 0);
    tUv.set(n2.attributes.uv.array, n1.attributes.uv.array.length);
    const tuftGeo = new THREE.BufferGeometry();
    tuftGeo.setAttribute('position', new THREE.BufferAttribute(tPos, 3));
    tuftGeo.setAttribute('normal', new THREE.BufferAttribute(tNorm, 3));
    tuftGeo.setAttribute('uv', new THREE.BufferAttribute(tUv, 2));

    const tRng = mulberry32(419001);
    const tufts = [];

    // Along both sides of dry-stone field walls (spaced ~12–14 m)
    for (const pts of FIELD_WALL_POLYLINES) {
      for (let i = 0; i < pts.length - 1; i++) {
        const pA = pts[i];
        const pB = pts[i + 1];
        const dx = pB[0] - pA[0];
        const dz = pB[1] - pA[1];
        const segLen = Math.hypot(dx, dz);
        if (segLen < 4.0) continue;
        const nx = dz / segLen;
        const nz = -dx / segLen;
        const count = Math.max(1, Math.round(segLen / 13.0));
        for (let k = 0; k < count; k++) {
          const t = (k + 0.18 + tRng() * 0.64) / count;
          const bx = pA[0] + dx * t;
          const bz = pA[1] + dz * t;
          const side = tRng() > 0.5 ? 1 : -1;
          const off = 0.46 + tRng() * 0.36;
          const h = 0.26 + tRng() * 0.20;
          const w = 0.58 + tRng() * 0.37;
          const tx = bx + nx * side * off;
          const tz = bz + nz * side * off;
          const ry = tRng() * Math.PI * 2;
          const r = 0.72 + tRng() * 0.38;
          const g = 0.96 + tRng() * 0.20;
          const b = 0.45 + tRng() * 0.23;
          if (distToRoadSegments(tx, tz, westRoadSegs) >= 2.85 && !isOnCaminoSanVicente(tx, tz, 0.45)) {
            tufts.push({
              x: tx,
              y: getElevation(tx, tz) + 0.04 + h * 0.38,
              z: tz,
              sx: w,
              sy: h,
              ry,
              r,
              g,
              b,
            });
          }
        }
      }
    }

    // Clustered near bases of the 62 satellite-matched leafy hedgerow trees
    for (const [fx, fz] of FIELD_LEAFY_TREES) {
      const nNear = 2 + (tRng() > 0.6 ? 1 : 0);
      for (let k = 0; k < nNear; k++) {
        const ang = tRng() * Math.PI * 2;
        const rad = 0.8 + tRng() * 1.0;
        const tx = fx + Math.cos(ang) * rad;
        const tz = fz + Math.sin(ang) * rad;
        const h = 0.26 + tRng() * 0.20;
        const w = 0.58 + tRng() * 0.37;
        const ry = tRng() * Math.PI * 2;
        const r = 0.72 + tRng() * 0.38;
        const g = 0.96 + tRng() * 0.20;
        const b = 0.45 + tRng() * 0.23;
        if (distToRoadSegments(tx, tz, westRoadSegs) >= 2.85 && !isOnCaminoSanVicente(tx, tz, 0.45)) {
          tufts.push({
            x: tx,
            y: getElevation(tx, tz) + 0.04 + h * 0.38,
            z: tz,
            sx: w,
            sy: h,
            ry,
            r,
            g,
            b,
          });
        }
      }
    }

    const tuftInst = new THREE.InstancedMesh(tuftGeo, materials.sanVicenteGrassTuft, tufts.length);
    tuftInst.receiveShadow = true;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    tufts.forEach((tf, idx) => {
      dummy.position.set(tf.x, tf.y, tf.z);
      dummy.rotation.set(0, tf.ry, 0);
      dummy.scale.set(tf.sx, tf.sy, tf.sx);
      dummy.updateMatrix();
      tuftInst.setMatrixAt(idx, dummy.matrix);
      color.setRGB(tf.r, tf.g, tf.b);
      tuftInst.setColorAt(idx, color);
    });
    tuftInst.instanceMatrix.needsUpdate = true;
    if (tuftInst.instanceColor) tuftInst.instanceColor.needsUpdate = true;
    group.add(tuftInst);
  }

  return group;
}
