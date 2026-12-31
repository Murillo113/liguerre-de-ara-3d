import * as THREE from 'three';

function decodeBase64Uint16(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    bytes[i] = bin.charCodeAt(i);
  }
  return new Uint16Array(bytes.buffer);
}

function buildElevGrid(json) {
  const u16 = decodeBase64Uint16(json.data);
  const heights = new Float32Array(u16.length);
  const { minY, scale, cols, rows, originY } = json;
  for (let i = 0; i < u16.length; i++) {
    heights[i] = minY + u16[i] * scale - originY;
  }
  const { minX, maxX, minZ, maxZ } = json.bboxLocal;
  return {
    cols,
    rows,
    minX,
    maxX,
    minZ,
    maxZ,
    width: maxX - minX,
    depth: maxZ - minZ,
    minY: json.minY,
    maxY: json.maxY,
    originY,
    heights,
    sample(x, z) {
      const fx = ((x - minX) / (maxX - minX)) * (cols - 1);
      const fz = ((z - minZ) / (maxZ - minZ)) * (rows - 1);
      const cx = Math.max(0, Math.min(cols - 1.0001, fx));
      const cz = Math.max(0, Math.min(rows - 1.0001, fz));
      const x0 = Math.floor(cx);
      const z0 = Math.floor(cz);
      const x1 = Math.min(cols - 1, x0 + 1);
      const z1 = Math.min(rows - 1, z0 + 1);
      const tx = cx - x0;
      const tz = cz - z0;
      const v00 = heights[z0 * cols + x0];
      const v10 = heights[z0 * cols + x1];
      const v01 = heights[z1 * cols + x0];
      const v11 = heights[z1 * cols + x1];
      if (tx + tz <= 1) {
        return v00 + (v10 - v00) * tx + (v01 - v00) * tz;
      }
      return v11 + (v01 - v11) * (1 - tx) + (v10 - v11) * (1 - tz);
    },
  };
}

function loadTexture(loader, url) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        resolve(tex);
      },
      undefined,
      reject
    );
  });
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Loads IGN inner (1km x 1km) and outer (12km x 12km) elevation + PNOA orthophotos,
 * builds seamless dual-resolution terrain meshes, and exposes bilinear getElevation(x, z).
 */
export async function createTerrain(scene, materials) {
  const [innerJson, outerJson] = await Promise.all([
    fetch('./data/elev_inner.json').then((r) => r.json()),
    fetch('./data/elev_outer.json').then((r) => r.json()),
  ]);

  const innerGrid = buildElevGrid(innerJson);

  // Flatten the 3x3 DEM grid nodes covering Casa C-10's East forecourt and Calle de San Ramón
  // (x in [-18, -7], z in [22, 33]) directly in innerGrid.heights so the 5m terrain mesh,
  // stone flagstone sheets, C-05 garden wall, and C-10's arched main doorway share an exact
  // level surface at y = 13.95 m (zero slope cutting across the door, zero terrain poke-through).
  {
    const stepX = innerGrid.width / (innerGrid.cols - 1);
    const stepZ = innerGrid.depth / (innerGrid.rows - 1);
    for (let r = 0; r < innerGrid.rows; r++) {
      const vz = innerGrid.minZ + r * stepZ;
      if (vz < 22.0 || vz > 33.0) continue;
      for (let c = 0; c < innerGrid.cols; c++) {
        const vx = innerGrid.minX + c * stepX;
        if (vx < -18.0 || vx > -7.0) continue;
        innerGrid.heights[r * innerGrid.cols + c] = 13.95;
      }
    }
  }

  // Two-tier DEM grading in Casa C-45's local (u, v) frame (p3=[29.01,-147.70] -> p2=[37.56,-142.14]):
  // - South front lawn (v >= 0.2): flat at y = -0.72 m
  // - North lower garage level & driveway (u in [2.0, 19.0], v in [-12.5, -0.5]): excavated flat at y = -4.85 m
  //   so the full 3-story North facade & both garage doors sit cleanly at Road 1C level with zero earth mound.
  {
    const p3x = 29.01;
    const p3z = -147.70;
    const ux = 0.838275;
    const uz = 0.545248;
    const nx = -uz;
    const nz = ux;
    const stepX = innerGrid.width / (innerGrid.cols - 1);
    const stepZ = innerGrid.depth / (innerGrid.rows - 1);
    for (let r = 0; r < innerGrid.rows; r++) {
      const vz = innerGrid.minZ + r * stepZ;
      if (vz < -160.0 || vz > -132.0) continue;
      for (let c = 0; c < innerGrid.cols; c++) {
        const vx = innerGrid.minX + c * stepX;
        if (vx < 24.0 || vx > 52.0) continue;
        const u = (vx - p3x) * ux + (vz - p3z) * uz;
        const v = (vx - p3x) * nx + (vz - p3z) * nz;
        if (u >= -1.6 && u <= 17.2 && v >= 0.2 && v <= 9.2) {
          innerGrid.heights[r * innerGrid.cols + c] = -0.72;
        } else if (u >= 2.0 && u <= 19.0 && v >= -12.5 && v <= -0.5) {
          innerGrid.heights[r * innerGrid.cols + c] = -4.85;
        }
      }
    }
  }

  const outerGrid = buildElevGrid(outerJson);

  const texLoader = new THREE.TextureLoader();
  const [innerTex, outerTex] = await Promise.all([
    loadTexture(texLoader, './data/ortho_inner.jpg'),
    loadTexture(texLoader, './data/ortho_outer.jpg'),
  ]);

  const innerHalfX = innerGrid.width * 0.5;
  const innerHalfZ = innerGrid.depth * 0.5;
  const blendStart = Math.min(innerHalfX, innerHalfZ) - 35;
  const blendEnd = Math.min(innerHalfX, innerHalfZ);

  function getElevation(x, z) {
    const d = Math.max(Math.abs(x), Math.abs(z));
    let rawY;
    if (d <= blendStart) {
      rawY = innerGrid.sample(x, z);
    } else if (d >= blendEnd) {
      rawY = outerGrid.sample(x, z);
    } else {
      const t = smoothstep(blendStart, blendEnd, d);
      const yi = innerGrid.sample(x, z);
      const yo = outerGrid.sample(x, z);
      rawY = yi + (yo - yi) * t;
    }

    // Local cut-and-fill flat terrace pad for Casa C-33 (Borda Afueras nº 1)
    const c33Dx = x + 62.27;
    const c33Dz = z - 110.705;
    const c33Df = c33Dx * 0.8832 + c33Dz * 0.4690;
    const c33Dr = c33Dx * 0.4690 - c33Dz * 0.8832;
    const c33Ox = Math.max(0, -16.0 - c33Df, c33Df - 10.5);
    const c33Oy = Math.max(0, -11.0 - c33Dr, c33Dr - 11.5);
    const c33Dist = Math.hypot(c33Ox, c33Oy);
    if (c33Dist < 9.0) {
      const w = 1.0 - smoothstep(0.0, 9.0, c33Dist);
      return rawY + (31.85 - rawY) * w;
    }

    // Local cut-and-fill terrace pad strictly on C-32's uphill South/East terrace (leaves North 3-story slope untouched)
    const c32Dx = x + 108.33;
    const c32Dz = z - 50.17;
    const c32U = c32Dx * -0.9255 + c32Dz * -0.3787;
    const c32V = c32Dx * -0.3787 + c32Dz * 0.9255;
    const c32Ou = Math.max(0, -14.8 - c32U, c32U - 10.5);
    const c32Ov = Math.max(0, 6.2 - c32V, c32V - 15.6);
    const c32Dist = Math.hypot(c32Ou, c32Ov);
    if (c32Dist < 4.5) {
      const w = 1.0 - smoothstep(0.0, 4.5, c32Dist);
      return rawY + (22.72 - rawY) * w;
    }
    return rawY;
  }

  // 1. Inner high-resolution mesh (1km x 1km)
  const innerGeo = new THREE.PlaneGeometry(
    innerGrid.width,
    innerGrid.depth,
    innerGrid.cols - 1,
    innerGrid.rows - 1
  );
  innerGeo.rotateX(-Math.PI / 2);
  // After rotateX(-PI/2): local x goes -W/2..+W/2, local z goes -D/2 (row 0 = North) .. +D/2 (last row = South)
  const iPos = innerGeo.attributes.position;
  for (let i = 0; i < iPos.count; i++) {
    const vx = iPos.getX(i);
    const vz = iPos.getZ(i);
    iPos.setY(i, getElevation(vx, vz));
  }
  innerGeo.computeVertexNormals();

  const innerMat = new THREE.MeshStandardMaterial({
    map: innerTex,
    bumpMap: materials.groundDetailBump,
    bumpScale: 0.08,
    roughness: 0.96,
    metalness: 0.0,
  });
  const innerMesh = new THREE.Mesh(innerGeo, innerMat);
  innerMesh.receiveShadow = true;
  innerMesh.name = 'terrain_inner';
  scene.add(innerMesh);

  // 2. Outer Pyrenees panorama mesh (12km x 12km)
  const outerGeo = new THREE.PlaneGeometry(
    outerGrid.width,
    outerGrid.depth,
    outerGrid.cols - 1,
    outerGrid.rows - 1
  );
  outerGeo.rotateX(-Math.PI / 2);
  const oPos = outerGeo.attributes.position;
  for (let i = 0; i < oPos.count; i++) {
    const vx = oPos.getX(i);
    const vz = oPos.getZ(i);
    let y = outerGrid.sample(vx, vz);
    const d = Math.max(Math.abs(vx), Math.abs(vz));
    // Depress strictly beneath the inner mesh to avoid any z-fighting
    if (d < blendEnd + 20) {
      const recess = (1.0 - smoothstep(blendStart - 20, blendEnd + 20, d)) * 4.0;
      y -= recess;
    }
    oPos.setY(i, y);
  }
  outerGeo.computeVertexNormals();

  const outerMat = new THREE.MeshStandardMaterial({
    map: outerTex,
    roughness: 0.98,
    metalness: 0.0,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.receiveShadow = false;
  outerMesh.name = 'terrain_outer';
  scene.add(outerMesh);

  return {
    originY: innerJson.originY,
    innerBounds: innerJson.bboxLocal,
    outerBounds: outerJson.bboxLocal,
    getElevation,
    innerMesh,
    outerMesh,
  };
}
