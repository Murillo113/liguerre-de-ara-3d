import * as THREE from 'three';

/**
 * Añade una caja con sombras opcionales en las coordenadas locales del contenedor padre.
 */
export function addBox(parent, w, h, d, mat, x, y, z, cast = false, receive = true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  parent.add(mesh);
  return mesh;
}

/**
 * Construye un plano vertical de pared orientado hacia el exterior según la normal (nx, 0, nz).
 * Cuando fullUV = true mapea la izquierda del observador (p2) a u=0 y la derecha (p1) a u=1
 * para evitar efecto espejo al previsualizar fotos.
 */
export function buildWallQuad(p1, p2, baseY, topY, tileMeters = 3.5, fullUV = false) {
  const [x1, z1] = p1;
  const [x2, z2] = p2;
  const len = Math.hypot(x2 - x1, z2 - z1);
  const h = topY - baseY;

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
  const uvs = fullUV
    ? new Float32Array([1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0])
    : new Float32Array([0, 0, 0, maxV, maxU, maxV, 0, 0, maxU, maxV, maxU, 0]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.computeVertexNormals();
  return geom;
}

/**
 * Devuelve una etiqueta legible de orientación cardinal para mostrar en el Inspector de edificio.
 */
export function getCardinalLabel(nx, nz, edgeLen) {
  let dir = 'Norte';
  if (Math.abs(nx) > Math.abs(nz)) {
    dir = nx > 0 ? 'Este' : 'Oeste';
  } else {
    dir = nz < 0 ? 'Norte' : 'Sur';
  }
  return `Cara ${dir} · ${edgeLen.toFixed(1).replace('.', ',')} m`;
}

/**
 * Registra el polígono exterior (y patios interiores si los hay) para colisiones de paseo.
 */
export function registerCollisionPoly(collisionPolys, buildingId, part, options = {}) {
  const ext = part.exterior;
  const poly = {
    buildingId,
    exterior: ext,
    holes: part.holes || [],
    minX: Math.min(...ext.map((p) => p[0])),
    maxX: Math.max(...ext.map((p) => p[0])),
    minZ: Math.min(...ext.map((p) => p[1])),
    maxZ: Math.max(...ext.map((p) => p[1])),
    jumpable: Boolean(options.jumpable !== undefined ? options.jumpable : part.jumpable),
  };
  const maxY = options.maxY !== undefined ? options.maxY : part.maxY;
  const maxRadius = options.maxRadius !== undefined ? options.maxRadius : part.maxRadius;
  if (maxY !== undefined) poly.maxY = maxY;
  if (maxRadius !== undefined) poly.maxRadius = maxRadius;
  collisionPolys.push(poly);
}

/**
 * Crea un asistente para posicionar puertas, ventanas, balcones, etc. sobre una fachada concreta.
 * s = 0 corresponde a fp2 (izquierda del observador) y s = 1 a fp1 (derecha del observador).
 */
export function createFacadePlacer(fp1, fp2, fnx, fnz, getElevation) {
  const flen = Math.hypot(fp2[0] - fp1[0], fp2[1] - fp1[1]);
  const fYaw = Math.atan2(fnx, fnz);

  const placeOnFacade = (s, y, depthOut = 0.0) => {
    const x = fp2[0] + (fp1[0] - fp2[0]) * s + fnx * depthOut;
    const z = fp2[1] + (fp1[1] - fp2[1]) * s + fnz * depthOut;
    const holder = new THREE.Group();
    holder.position.set(x, y, z);
    holder.rotation.y = fYaw;
    return holder;
  };

  const groundAtS = (s) => {
    const x = fp2[0] + (fp1[0] - fp2[0]) * s;
    const z = fp2[1] + (fp1[1] - fp2[1]) * s;
    return getElevation(x, z);
  };

  return { fYaw, flen, placeOnFacade, groundAtS };
}

/**
 * Añade una cubierta unificada a dos aguas alineada con un OBB calculado a partir de la fachada.
 */
export function addUnifiedGableRoof(group, obb, eaveY, pitchSlope, roofMat, gableMat, materials, frontSignV, withDetails = false) {
  const eave = 0.48;
  const halfL = obb.lenU * 0.5 + eave;
  const halfW = obb.lenV * 0.5 + eave;
  const ridgeH = Math.min(3.5, Math.max(1.5, obb.lenV * 0.5 * pitchSlope));

  const pt = (u, v, y) => [
    obb.cx + u * obb.ux + v * obb.vx,
    y,
    obb.cz + u * obb.uz + v * obb.vz,
  ];

  const r0 = pt(-halfL, 0, eaveY + ridgeH);
  const r1 = pt(+halfL, 0, eaveY + ridgeH);
  const a0 = pt(-halfL, -halfW, eaveY - 0.14);
  const a1 = pt(+halfL, -halfW, eaveY - 0.14);
  const b0 = pt(-halfL, +halfW, eaveY - 0.14);
  const b1 = pt(+halfL, +halfW, eaveY - 0.14);

  const slopeLen = Math.hypot(halfW, ridgeH + 0.14);
  const roofU = (halfL * 2) / 3.2;
  const roofV = slopeLen / 2.5;

  const roofGeo = new THREE.BufferGeometry();
  const rPos = new Float32Array([
    ...a0, ...a1, ...r1,
    ...a0, ...r1, ...r0,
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
  const mat = roofMat.clone();
  mat.side = THREE.DoubleSide;
  const roofMesh = new THREE.Mesh(roofGeo, mat);
  roofMesh.castShadow = true;
  roofMesh.receiveShadow = true;
  group.add(roofMesh);

  // Cumbrera
  const ridgeGeo = new THREE.CylinderGeometry(0.12, 0.12, halfL * 2 + 0.1, 6);
  ridgeGeo.rotateZ(Math.PI / 2);
  const ridgeMesh = new THREE.Mesh(ridgeGeo, materials.darkTimber);
  ridgeMesh.position.set(obb.cx, eaveY + ridgeH + 0.05, obb.cz);
  ridgeMesh.rotation.y = Math.atan2(-obb.uz, obb.ux);
  group.add(ridgeMesh);

  // Hastiales triangulares cerrados
  const gL = obb.lenU * 0.5 - 0.03;
  const gW = obb.lenV * 0.5;
  const g0L = pt(-gL, -gW, eaveY);
  const g0R = pt(-gL, +gW, eaveY);
  const g0T = pt(-gL, 0, eaveY + ridgeH);
  const g1L = pt(+gL, +gW, eaveY);
  const g1R = pt(+gL, -gW, eaveY);
  const g1T = pt(+gL, 0, eaveY + ridgeH);

  const gGeo = new THREE.BufferGeometry();
  const gPos = new Float32Array([...g0R, ...g0L, ...g0T, ...g1R, ...g1L, ...g1T]);
  const gUv = new Float32Array([
    0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5,
    0, 0, (gW * 2) / 3.5, 0, gW / 3.5, ridgeH / 3.5,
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

  if (withDetails) {
    // Canalón metálico en alero delantero
    const gutterPos = pt(0, frontSignV * (halfW - 0.02), eaveY - 0.16);
    const gutter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, halfL * 2, 8),
      materials.iron
    );
    gutter.rotation.z = Math.PI / 2;
    gutter.position.set(gutterPos[0], gutterPos[1], gutterPos[2]);
    gutter.rotation.y = Math.atan2(-obb.uz, obb.ux);
    group.add(gutter);

    // Chimenea tradicional en vertiente derecha
    const chPos = pt(obb.lenU * 0.34, frontSignV * 0.85, eaveY + ridgeH * 0.72);
    const chGroup = new THREE.Group();
    chGroup.position.set(chPos[0], chPos[1], chPos[2]);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 2.0, 10), materials.c01CreamPlaster);
    shaft.position.y = 0.85;
    shaft.castShadow = true;
    chGroup.add(shaft);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.65, 10), mat);
    cap.position.y = 2.05;
    cap.castShadow = true;
    chGroup.add(cap);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 7, 7), materials.lintelStone);
    finial.position.y = 2.4;
    chGroup.add(finial);
    group.add(chGroup);
  }
}

/**
 * Añade una cubierta plana extruida para anejos traseros escalonados.
 */
export function addFlatWingRoofCap(group, exterior, topY, roofMat, tileScale = 3.2) {
  const shape = new THREE.Shape();
  exterior.forEach(([x, z], idx) => {
    if (idx === 0) shape.moveTo(x, -z);
    else shape.lineTo(x, -z);
  });
  shape.closePath();
  const exGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.32,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.24,
    bevelSegments: 2,
  });
  exGeo.rotateX(-Math.PI / 2);
  const pos = exGeo.attributes.position;
  const uv = exGeo.attributes.uv;
  for (let k = 0; k < pos.count; k++) {
    uv.setXY(k, pos.getX(k) / tileScale, pos.getZ(k) / tileScale);
  }
  uv.needsUpdate = true;
  const cap = new THREE.Mesh(exGeo, roofMat);
  cap.position.y = topY - 0.04;
  cap.castShadow = true;
  cap.receiveShadow = true;
  group.add(cap);
}
