import './style.css';
import * as THREE from 'three';
import { createMaterialLibrary, createPhotoFacadeMaterial } from './textures.js';
import { createTerrain } from './terrain.js';
import { buildVillageBuildings } from './buildings.js';
import { buildVillageStreetsAndEntrancePlot } from './streets.js';
import { buildVegetationAndProps } from './vegetation.js';
import { buildForageFieldsWallsAndTrees } from './fields.js';
import { buildRioAraBridgeAndRiverbank } from './bridge_river.js';
import { buildEastBarranco } from './barranco.js';
import { buildNorthStonePathAndPark } from './park.js';
import { createExplorerController } from './controls.js';
import { createPyreneanHiker } from './character.js';
import { createMinimap } from './minimap.js';
import { createUI } from './ui.js';

const TIME_PRESETS = {
  dawn: {
    zenith: 0x3b4d78,
    horizon: 0xe8a87c,
    fog: 0xdca989,
    fogDensity: 0.00018,
    sunColor: 0xffb37d,
    sunIntensity: 1.55,
    sunPos: [2200, 480, -1400],
    hemiSky: 0xd9a896,
    hemiGround: 0x4b4238,
    hemiIntensity: 0.68,
    exposure: 1.0,
    lantern: 0.8,
  },
  morning: {
    zenith: 0x3c76b3,
    horizon: 0xd7e7f2,
    fog: 0xcbdde8,
    fogDensity: 0.00013,
    sunColor: 0xfff3dc,
    sunIntensity: 2.35,
    sunPos: [1800, 1450, 950],
    hemiSky: 0xcbe2f5,
    hemiGround: 0x5c5b48,
    hemiIntensity: 0.85,
    exposure: 1.05,
    lantern: 0.0,
  },
  noon: {
    zenith: 0x2f6cb0,
    horizon: 0xcde1f0,
    fog: 0xc9dbe8,
    fogDensity: 0.00011,
    sunColor: 0xffffff,
    sunIntensity: 2.6,
    sunPos: [350, 2600, 900],
    hemiSky: 0xdcf0ff,
    hemiGround: 0x626252,
    hemiIntensity: 0.92,
    exposure: 1.0,
    lantern: 0.0,
  },
  dusk: {
    zenith: 0x26345c,
    horizon: 0xdf885f,
    fog: 0xa6786b,
    fogDensity: 0.00017,
    sunColor: 0xff9a5c,
    sunIntensity: 1.9,
    sunPos: [-2100, 480, 650],
    hemiSky: 0xb68d90,
    hemiGround: 0x453b33,
    hemiIntensity: 0.82,
    exposure: 1.12,
    lantern: 1.0,
  },
};

function createSkyDome() {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      topColor: { value: new THREE.Color(TIME_PRESETS.morning.zenith) },
      bottomColor: { value: new THREE.Color(TIME_PRESETS.morning.horizon) },
      sunDir: { value: new THREE.Vector3(0.6, 0.5, 0.3).normalize() },
      sunColor: { value: new THREE.Color(0xfff1d6) },
    },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 bottomColor;
      uniform vec3 sunDir;
      uniform vec3 sunColor;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y * 1.15, 0.0, 1.0);
        vec3 col = mix(bottomColor, topColor, pow(h, 0.62));
        float sunAmt = max(dot(dir, normalize(sunDir)), 0.0);
        col += sunColor * pow(sunAmt, 14.0) * 0.28;
        col += sunColor * pow(sunAmt, 380.0) * 0.9;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(9500, 32, 18), mat);
  mesh.name = 'sky_dome';
  return { mesh, mat };
}

async function init() {
  const canvas = document.getElementById('scene-canvas');

  let explorer = null;
  let buildingsApi = null;
  let minimap = null;
  let selectedBuildingId = null;
  let inspectMode = false;

  const ui = createUI({
    onModeChange: (mode) => {
      if (explorer) explorer.setMode(mode);
    },
    onTimeChange: (presetKey) => applyTimePreset(presetKey),
    onTeleportPoi: (poi) => {
      if (!explorer) return;
      explorer.teleport(poi.x, poi.z, poi.yaw, poi.pitch, true);
      ui.setModeActive(explorer.state.mode);
      ui.showToast(`Ubicación: ${poi.name}`);
    },
    onToggleInspect: () => {
      inspectMode = !inspectMode;
      ui.setInspectMode(inspectMode);
      if (buildingsApi) {
        for (const [id, entry] of buildingsApi.buildingsMap.entries()) {
          entry.highlightMesh.visible = inspectMode || id === selectedBuildingId;
        }
      }
      ui.showToast(
        inspectMode
          ? 'Modo casas activo: haz clic en cualquier edificio para ver su código o probar una foto'
          : 'Resaltado de casas desactivado'
      );
    },
    onRequestImmersive: () => {
      if (explorer) explorer.requestPointerLock();
    },
    onCloseInspector: () => {
      selectedBuildingId = null;
      if (buildingsApi) {
        for (const entry of buildingsApi.buildingsMap.values()) {
          entry.highlightMesh.visible = inspectMode;
        }
      }
    },
    onApplyPhoto: (buildingId, wallKey, file) => applyPhotoToBuilding(buildingId, wallKey, file),
    onResetPhoto: (buildingId, wallKey) => resetBuildingPhoto(buildingId, wallKey),
    onFocusBuilding: (buildingId) => focusOnBuilding(buildingId),
    onVirtualKey: (code, pressed) => {
      if (explorer) explorer.setVirtualKey(code, pressed);
    },
  });

  // Three.js Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = TIME_PRESETS.morning.exposure;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(TIME_PRESETS.morning.horizon);
  const fog = new THREE.FogExp2(TIME_PRESETS.morning.fog, TIME_PRESETS.morning.fogDensity);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.3, 16000);

  // Sky & lights
  const sky = createSkyDome();
  scene.add(sky.mesh);

  const hemiLight = new THREE.HemisphereLight(
    TIME_PRESETS.morning.hemiSky,
    TIME_PRESETS.morning.hemiGround,
    TIME_PRESETS.morning.hemiIntensity
  );
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(
    TIME_PRESETS.morning.sunColor,
    TIME_PRESETS.morning.sunIntensity
  );
  sunLight.position.set(...TIME_PRESETS.morning.sunPos);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 200;
  sunLight.shadow.camera.far = 6000;
  const sBound = 290;
  sunLight.shadow.camera.left = -sBound;
  sunLight.shadow.camera.right = sBound;
  sunLight.shadow.camera.top = sBound;
  sunLight.shadow.camera.bottom = -sBound;
  sunLight.shadow.bias = -0.00045;
  scene.add(sunLight);

  let vegApi = null;
  let parkApi = null;

  function applyTimePreset(key) {
    const p = TIME_PRESETS[key] || TIME_PRESETS.morning;
    sky.mat.uniforms.topColor.value.setHex(p.zenith);
    sky.mat.uniforms.bottomColor.value.setHex(p.horizon);
    sky.mat.uniforms.sunDir.value.set(...p.sunPos).normalize();
    sky.mat.uniforms.sunColor.value.setHex(p.sunColor);

    scene.background.setHex(p.horizon);
    fog.color.setHex(p.fog);
    fog.density = p.fogDensity;

    sunLight.color.setHex(p.sunColor);
    sunLight.intensity = p.sunIntensity;
    sunLight.position.set(...p.sunPos);

    hemiLight.color.setHex(p.hemiSky);
    hemiLight.groundColor.setHex(p.hemiGround);
    hemiLight.intensity = p.hemiIntensity;

    renderer.toneMappingExposure = p.exposure;
    if (vegApi) vegApi.setLanternGlow(p.lantern);
    if (parkApi) parkApi.setLanternGlow(p.lantern);
    if (buildingsApi && buildingsApi.setLanternGlow) buildingsApi.setLanternGlow(p.lantern);
  }

  // Load real geospatial assets progressively
  ui.setProgress(18, 'Generando texturas de piedra y losa pirenaica…');
  const materials = createMaterialLibrary();

  ui.setProgress(38, 'Descargando relieve IGN (Peña Canciás y Valle del Ara)…');
  const terrain = await createTerrain(scene, materials);

  ui.setProgress(68, 'Cargando huellas reales del Catastro…');
  const villageUrl =
    typeof __VILLAGE_DATA_HASH__ !== 'undefined'
      ? `./data/village.json?v=${__VILLAGE_DATA_HASH__}`
      : './data/village.json';
  const villageData = await fetch(villageUrl, { cache: 'no-cache' }).then((r) => r.json());

  ui.setProgress(82, 'Levantando casas tradicionales e Iglesia de la Asunción…');
  buildingsApi = buildVillageBuildings(scene, villageData, terrain.getElevation, materials);

  const streetsApi = buildVillageStreetsAndEntrancePlot(
    scene,
    terrain.getElevation,
    materials,
    buildingsApi.collisionPolys,
    buildingsApi.clickableMeshes
  );
  buildForageFieldsWallsAndTrees(scene, terrain.getElevation, materials, buildingsApi.collisionPolys);
  const riverBridgeApi = buildRioAraBridgeAndRiverbank(
    scene,
    terrain.getElevation,
    materials,
    buildingsApi.collisionPolys,
    buildingsApi.walkSurfaces
  );
  const barrancoApi = buildEastBarranco(
    scene,
    terrain.getElevation,
    terrain.getBarrancoBedY,
    materials,
    buildingsApi.collisionPolys,
    terrain.getUpperBarrancoBedY
  );
  parkApi = buildNorthStonePathAndPark(scene, terrain.getElevation, materials, buildingsApi.collisionPolys);

  ui.setProgress(92, 'Plantando pinares y quejigales reales…');
  vegApi = buildVegetationAndProps(scene, villageData, terrain.getElevation, buildingsApi.isBlocked);
  applyTimePreset('morning');

  // Raycaster for clicking on specific building walls
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function selectBuilding(id, wallKey = null) {
    const entry = buildingsApi.buildingsMap.get(id);
    if (!entry) return;
    selectedBuildingId = id;
    for (const [bid, e] of buildingsApi.buildingsMap.entries()) {
      e.highlightMesh.visible = inspectMode || bid === id;
    }
    const wallInfo = (wallKey && entry.walls && entry.walls.get(wallKey)) || entry.mainFacade;
    ui.openInspector(entry, wallInfo);
  }

  function onCanvasTap(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(buildingsApi.clickableMeshes, false);
    if (hits.length > 0) {
      const hit = hits[0];
      if (hit.distance < 280) {
        const gate = hit.object.userData && hit.object.userData.interactiveGate;
        if (gate) {
          const opened = gate.toggle();
          ui.showToast(opened ? 'Puerta metálica abierta' : 'Puerta metálica cerrada');
          return;
        }
        const bid = hit.object.userData && hit.object.userData.buildingId;
        const wk = hit.object.userData && hit.object.userData.wallKey;
        if (bid) {
          selectBuilding(bid, wk || null);
        }
      }
    }
  }

  function applyPhotoToBuilding(buildingId, wallKey, file) {
    const entry = buildingsApi.buildingsMap.get(buildingId);
    const wallInfo = (entry && wallKey && entry.walls && entry.walls.get(wallKey)) || (entry && entry.mainFacade);
    if (!entry || !wallInfo) {
      ui.showToast('Esta pared no admite foto de vista previa');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const mat = createPhotoFacadeMaterial(img, wallInfo.width, wallInfo.height);
        wallInfo.overlayMesh.material = mat;
        wallInfo.overlayMesh.visible = true;
        if (wallInfo.decGroup) wallInfo.decGroup.visible = false;
        wallInfo.hasPhoto = true;
        wallInfo.photoDataUrl = dataUrl;
        ui.openInspector(entry, wallInfo);
        ui.showToast(`Foto aplicada en ${entry.data.id} (${wallInfo.label})`);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  function resetBuildingPhoto(buildingId, wallKey) {
    const entry = buildingsApi.buildingsMap.get(buildingId);
    const wallInfo = (entry && wallKey && entry.walls && entry.walls.get(wallKey)) || (entry && entry.mainFacade);
    if (!entry || !wallInfo) return;
    wallInfo.overlayMesh.visible = false;
    if (wallInfo.decGroup) wallInfo.decGroup.visible = true;
    wallInfo.hasPhoto = false;
    wallInfo.photoDataUrl = null;
    ui.openInspector(entry, wallInfo);
    ui.showToast(`Restaurado acabado original en ${entry.data.id}`);
  }

  function focusOnBuilding(buildingId) {
    const entry = buildingsApi.buildingsMap.get(buildingId);
    if (!entry || !explorer) return;
    if (entry.customFocus) {
      const cf = entry.customFocus;
      const yaw = Math.atan2(-(cf.lookX - cf.x), -(cf.lookZ - cf.z));
      explorer.teleport(cf.x, cf.z, yaw, cf.pitch ?? 0.16, true);
    } else if (entry.mainFacade) {
      const mf = entry.mainFacade;
      const standDist = Math.max(10, Math.min(20, mf.width * 1.12));
      const tx = mf.midX + mf.nx * standDist;
      const tz = mf.midZ + mf.nz * standDist;
      const yaw = Math.atan2(-(mf.midX - tx), -(mf.midZ - tz));
      explorer.teleport(tx, tz, yaw, 0.08, true);
    } else {
      explorer.teleport(entry.centerX + 12, entry.centerZ + 12, null, 0.04, true);
    }
    ui.setModeActive(explorer.state.mode);
  }

  // Collect tagged walkable ground meshes (streets, asphalt, plazas, forage fields) with XZ bounds for exact foot snapping
  const walkableGroundEntries = [];
  const tmpWalkBox = new THREE.Box3();
  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.userData || !obj.userData.isWalkableGround || !obj.geometry) return;
    obj.updateWorldMatrix(true, false);
    if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
    if (!obj.geometry.boundingBox) return;
    tmpWalkBox.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
    walkableGroundEntries.push({
      mesh: obj,
      minX: tmpWalkBox.min.x - 0.1,
      maxX: tmpWalkBox.max.x + 0.1,
      minZ: tmpWalkBox.min.z - 0.1,
      maxZ: tmpWalkBox.max.z + 0.1,
    });
  });

  const walkRaycaster = new THREE.Raycaster();
  const walkRayOrigin = new THREE.Vector3();
  const walkRayDir = new THREE.Vector3(0, -1, 0);
  let lastWalkRx = NaN;
  let lastWalkRz = NaN;
  let lastWalkResult = 0;

  function getWalkableElevation(px, pz, refGroundY = null, exactGround = false) {
    const surfaceY = buildingsApi.getSurfaceElevation(px, pz, refGroundY);
    if (!exactGround || walkableGroundEntries.length === 0) return surfaceY;
    const terrainY = terrain.getElevation(px, pz);
    if (surfaceY > terrainY + 0.32) return surfaceY;
    if (Math.abs(px - lastWalkRx) < 0.008 && Math.abs(pz - lastWalkRz) < 0.008) {
      return Math.max(surfaceY, lastWalkResult);
    }
    const candidates = [];
    for (let i = 0; i < walkableGroundEntries.length; i++) {
      const e = walkableGroundEntries[i];
      if (px >= e.minX && px <= e.maxX && pz >= e.minZ && pz <= e.maxZ) {
        candidates.push(e.mesh);
      }
    }
    let bestHitY = -Infinity;
    if (candidates.length > 0) {
      walkRayOrigin.set(px, terrainY + 1.2, pz);
      walkRaycaster.set(walkRayOrigin, walkRayDir);
      walkRaycaster.near = 0;
      walkRaycaster.far = 2.4;
      const hits = walkRaycaster.intersectObjects(candidates, false);
      const minValid = terrainY - 0.35;
      const maxValid = terrainY + 0.65;
      for (let i = 0; i < hits.length; i++) {
        const hy = hits[i].point.y;
        if (hy >= minValid && hy <= maxValid && hy > bestHitY) {
          bestHitY = hy;
        }
      }
    }
    lastWalkRx = px;
    lastWalkRz = pz;
    lastWalkResult = bestHitY > -Infinity ? bestHitY : terrainY;
    return Math.max(surfaceY, lastWalkResult);
  }

  // Stylized Pyrenean hiker character for third-person & drone views
  const hiker = createPyreneanHiker();
  scene.add(hiker.group);

  // Controls
  explorer = createExplorerController(
    camera,
    canvas,
    getWalkableElevation,
    buildingsApi.isBlocked,
    villageData.spawn,
    onCanvasTap,
    {
      character: hiker,
      onModeChange: (mode, fromShortcut) => {
        ui.setModeActive(mode);
        if (fromShortcut) {
          ui.showToast(mode === 'third' ? 'Vista: 3ª persona (tecla V)' : 'Vista: 1ª persona (tecla V)');
        }
      },
    }
  );

  // Optional direct camera/view placement via ?tp=x,z[,yaw[,pitch[,mode[,y]]]]
  const tpParam = new URLSearchParams(window.location.search).get('tp');
  if (tpParam) {
    const parts = tpParam.split(',');
    const tx = parseFloat(parts[0]);
    const tz = parseFloat(parts[1]);
    const tyaw = parts[2] !== undefined && parts[2] !== '' ? parseFloat(parts[2]) : null;
    const tpitch = parts[3] !== undefined && parts[3] !== '' ? parseFloat(parts[3]) : null;
    const tmode = parts[4] || null;
    const talt = parts[5] !== undefined && parts[5] !== '' ? parseFloat(parts[5]) : null;
    if (Number.isFinite(tx) && Number.isFinite(tz)) {
      if (tmode === 'third' || tmode === 'first' || tmode === 'drone') {
        explorer.setMode(tmode);
        ui.setModeActive(explorer.state.mode);
      }
      explorer.teleport(tx, tz, Number.isFinite(tyaw) ? tyaw : null, Number.isFinite(tpitch) ? tpitch : null, false);
      if (explorer.state.transition) {
        explorer.state.pos.copy(explorer.state.transition.toPos);
        explorer.state.yaw = explorer.state.transition.toYaw;
        explorer.state.pitch = explorer.state.transition.toPitch;
        if (explorer.state.transition.toCharYaw !== undefined) {
          explorer.state.charYaw = explorer.state.transition.toCharYaw;
        }
        explorer.state.transition = null;
      }
      if (explorer.state.mode === 'drone' && Number.isFinite(talt)) {
        explorer.state.pos.y = talt;
      }
    }
  }

  // Minimap
  const minimapCanvas = document.getElementById('minimap-canvas');
  minimap = createMinimap(minimapCanvas, villageData, (wx, wz) => {
    explorer.teleport(wx, wz, null, null, false);
    ui.showToast('Desplazado al punto seleccionado en el mapa');
  });

  // Resize handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Show HUD & dismiss loader
  ui.setProgress(100, '¡Listo para pasear!');
  ui.finishLoading(villageData.pois);

  // Find nearest zone label for telemetry
  function nearestZoneLabel(x, z) {
    let bestName = 'Ligüerre de Ara';
    let bestDist = Infinity;
    for (const p of villageData.pois) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < bestDist) {
        bestDist = d;
        bestName = p.name;
      }
    }
    return bestDist > 180 ? 'Entorno del valle' : bestName;
  }

  // Expose minimal read-only/navigation debug hook for automated verification
  window.__LIGUERRE__ = {
    villageMeta: villageData.meta,
    buildingsCount: villageData.buildings.length,
    treesCount: villageData.trees.length,
    selectBuilding(id, wk = null) {
      selectBuilding(id, wk);
    },
    focusBuilding(id) {
      selectBuilding(id, null);
      focusOnBuilding(id);
    },
    selectFirstResidential() {
      const found = villageData.buildings.find((b) => b.use === '1_residential') || villageData.buildings[0];
      if (found) selectBuilding(found.id);
      return found ? found.id : null;
    },
    setMode(mode) {
      explorer.setMode(mode);
      ui.setModeActive(explorer.state.mode);
    },
    teleport(x, z, yaw = null, pitch = null, forceWalk = false, instant = false) {
      explorer.teleport(x, z, yaw, pitch, forceWalk);
      if (instant && explorer.state.transition) {
        const tr = explorer.state.transition;
        if (tr.kind === 'cam-to-ground') {
          explorer.state.camPos.copy(tr.toPos);
        } else if (tr.toPos) {
          explorer.state.pos.copy(tr.toPos);
        }
        if (tr.toYaw !== undefined) explorer.state.yaw = tr.toYaw;
        if (tr.toPitch !== undefined) explorer.state.pitch = tr.toPitch;
        if (tr.toCharYaw !== undefined) explorer.state.charYaw = tr.toCharYaw;
        explorer.state.transition = null;
      }
    },
    getState() {
      return {
        mode: explorer.state.mode,
        x: Math.round(explorer.state.pos.x * 10) / 10,
        y: Math.round((explorer.state.pos.y + terrain.originY) * 10) / 10,
        z: Math.round(explorer.state.pos.z * 10) / 10,
        charYaw: Math.round(explorer.state.charYaw * 1000) / 1000,
        cameraDist: Math.round(explorer.state.currentCamDist * 100) / 100,
        jumpOffset: Math.round(explorer.state.jumpOffset * 100) / 100,
        isGrounded: explorer.state.isGrounded,
        characterVisible: hiker.group.visible,
        selectedBuildingId,
      };
    },
    getGates() {
      return (streetsApi.interactiveGates || []).map((g) => ({
        id: g.id,
        label: g.label,
        isOpen: g.isOpen,
        curAngle: Math.round(g.curAngle * 1000) / 1000,
      }));
    },
    toggleGate(id = 'ENTRANCE-FIELD-GATE', forceState = null) {
      const gate = (streetsApi.interactiveGates || []).find((g) => g.id === id);
      if (!gate) return null;
      const opened = gate.toggle(forceState);
      ui.showToast(opened ? 'Puerta metálica abierta' : 'Puerta metálica cerrada');
      return opened;
    },
  };

  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyE' || e.repeat) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (!streetsApi || !streetsApi.interactiveGates) return;
    const px = explorer.state.pos.x;
    const pz = explorer.state.pos.z;
    for (const g of streetsApi.interactiveGates) {
      const gp = g.getPosition();
      if (Math.hypot(px - gp.x, pz - gp.z) <= 4.8) {
        const opened = g.toggle();
        ui.showToast(opened ? 'Puerta metálica abierta' : 'Puerta metálica cerrada');
        break;
      }
    }
  });

  let lastTime = performance.now();
  let hudAccum = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) * 0.001);
    lastTime = now;

    explorer.update(dt);
    if (riverBridgeApi) riverBridgeApi.update(dt);
    if (barrancoApi) barrancoApi.update(dt);
    if (parkApi) parkApi.update(dt);
    if (streetsApi && streetsApi.interactiveGates) {
      for (const g of streetsApi.interactiveGates) g.update(dt);
    }
    sky.mesh.position.copy(camera.position);

    hudAccum += dt;
    if (hudAccum > 0.08) {
      hudAccum = 0;
      const px = explorer.state.pos.x;
      const pz = explorer.state.pos.z;
      const alt = explorer.state.pos.y + terrain.originY;
      ui.updateTelemetry(alt, explorer.getHeadingDegrees(), explorer.state.mode, nearestZoneLabel(px, pz));
      minimap.render(px, pz, explorer.state.yaw, selectedBuildingId);
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(animate);
}

init().catch((err) => {
  console.error('Error inicializando Ligüerre de Ara 3D:', err);
  const status = document.getElementById('loading-status');
  if (status) {
    status.textContent = `Error al cargar la escena: ${err.message}`;
  }
});
