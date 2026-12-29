const COMPASS_LABELS = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];

export function createUI(callbacks) {
  const loadingOverlay = document.getElementById('loading-overlay');
  const loadingStatus = document.getElementById('loading-status');
  const loadingBarFill = document.getElementById('loading-bar-fill');

  const hudHeader = document.getElementById('hud-header');
  const hudMinimapWrap = document.getElementById('hud-minimap-wrap');
  const hudToolbar = document.getElementById('hud-toolbar');
  const controlsHint = document.getElementById('controls-hint');
  const touchControls = document.getElementById('touch-controls');

  const hudAlt = document.getElementById('hud-alt');
  const hudCompass = document.getElementById('hud-compass');
  const hudDeg = document.getElementById('hud-deg');
  const hudZone = document.getElementById('hud-zone');

  const minimapToggleBtn = document.getElementById('minimap-toggle-btn');
  const poiList = document.getElementById('poi-list');

  const modeThirdBtn = document.getElementById('mode-third-btn');
  const modeFirstBtn = document.getElementById('mode-first-btn');
  const modeDroneBtn = document.getElementById('mode-drone-btn');
  const timeButtons = [...document.querySelectorAll('.time-btn')];
  const inspectToggleBtn = document.getElementById('inspect-toggle-btn');
  const immersiveBtn = document.getElementById('immersive-btn');

  const inspector = document.getElementById('house-inspector');
  const inspCloseBtn = document.getElementById('insp-close-btn');
  const inspId = document.getElementById('insp-id');
  const inspIdInline = document.getElementById('insp-id-inline');
  const inspLabel = document.getElementById('insp-label');
  const inspRef = document.getElementById('insp-ref');
  const inspUse = document.getElementById('insp-use');
  const inspFloors = document.getElementById('insp-floors');
  const inspYear = document.getElementById('insp-year');
  const inspWall = document.getElementById('insp-wall');
  const inspStyle = document.getElementById('insp-style');
  const inspPhotoInput = document.getElementById('insp-photo-input');
  const inspResetPhotoBtn = document.getElementById('insp-reset-photo-btn');
  const inspFocusBtn = document.getElementById('insp-focus-btn');
  const inspPreviewWrap = document.getElementById('insp-photo-preview-wrap');
  const inspPreview = document.getElementById('insp-photo-preview');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  let currentBuildingId = null;
  let currentWallKey = null;

  function showToast(msg, ms = 2800) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), ms);
  }

  function setProgress(pct, text) {
    loadingBarFill.style.width = `${pct}%`;
    if (text) loadingStatus.textContent = text;
  }

  function finishLoading(pois) {
    // Populate POI pills
    poiList.innerHTML = '';
    for (const poi of pois) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'poi-btn';
      btn.textContent = poi.name;
      btn.addEventListener('click', () => callbacks.onTeleportPoi(poi));
      poiList.appendChild(btn);
    }

    hudHeader.classList.remove('hidden');
    hudMinimapWrap.classList.remove('hidden');
    hudToolbar.classList.remove('hidden');
    controlsHint.classList.remove('hidden');

    if ('ontouchstart' in window || window.innerWidth <= 720) {
      touchControls.classList.remove('hidden');
    }

    loadingOverlay.classList.add('fade-out');
    setTimeout(() => loadingOverlay.classList.add('hidden'), 500);
  }

  function updateTelemetry(altMeters, deg, mode, nearZone) {
    hudAlt.textContent = `${Math.round(altMeters)} m`;
    const idx = Math.round(deg / 45) % 8;
    hudCompass.textContent = COMPASS_LABELS[idx];
    hudDeg.textContent = `${deg}°`;
    hudZone.textContent = mode === 'drone' ? 'Vista aérea' : nearZone;
  }

  function setModeActive(mode) {
    modeThirdBtn.classList.toggle('active', mode === 'third');
    modeFirstBtn.classList.toggle('active', mode === 'first');
    modeDroneBtn.classList.toggle('active', mode === 'drone');
  }

  function setInspectMode(active) {
    inspectToggleBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  function openInspector(entry, wallInfo = null) {
    const activeWall = wallInfo || entry.mainFacade;
    currentBuildingId = entry.data.id;
    currentWallKey = activeWall ? activeWall.wallKey : null;
    const b = entry.data;
    inspId.textContent = b.id;
    inspIdInline.textContent = b.id;
    inspLabel.textContent = b.label;
    inspRef.textContent = b.ref;
    inspUse.textContent = b.useLabel;
    inspFloors.textContent = b.maxFloors === 0 ? 'Patio / muro' : `${b.maxFloors} ${b.maxFloors === 1 ? 'planta' : 'plantas'}`;
    inspYear.textContent = b.year ? `${b.year}` : '—';
    inspWall.textContent = activeWall ? activeWall.label : 'Sin pared editable';

    const hasWallPhoto = !!(activeWall && activeWall.hasPhoto);
    inspStyle.textContent = hasWallPhoto
      ? 'Foto de prueba aplicada en esta pared'
      : entry.customStyleLabel
      ? entry.customStyleLabel
      : b.condition === 'declined'
      ? 'Ruina de piedra tradicional'
      : 'Piedra tradicional pirenaica';
    inspResetPhotoBtn.disabled = !hasWallPhoto;

    if (activeWall && activeWall.photoDataUrl) {
      inspPreview.src = activeWall.photoDataUrl;
      inspPreviewWrap.classList.remove('hidden');
    } else {
      inspPreviewWrap.classList.add('hidden');
    }

    inspector.classList.remove('hidden');
    if (window.innerWidth <= 900) {
      hudMinimapWrap.classList.add('collapsed');
      minimapToggleBtn.textContent = '+';
    }
  }

  function closeInspector() {
    currentBuildingId = null;
    currentWallKey = null;
    inspector.classList.add('hidden');
  }

  // Wire buttons
  minimapToggleBtn.addEventListener('click', () => {
    const collapsed = hudMinimapWrap.classList.toggle('collapsed');
    minimapToggleBtn.textContent = collapsed ? '+' : '−';
  });

  modeThirdBtn.addEventListener('click', () => {
    setModeActive('third');
    callbacks.onModeChange('third');
  });
  modeFirstBtn.addEventListener('click', () => {
    setModeActive('first');
    callbacks.onModeChange('first');
  });
  modeDroneBtn.addEventListener('click', () => {
    setModeActive('drone');
    callbacks.onModeChange('drone');
  });

  for (const btn of timeButtons) {
    btn.addEventListener('click', () => {
      timeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      callbacks.onTimeChange(btn.dataset.time);
    });
  }

  inspectToggleBtn.addEventListener('click', () => {
    callbacks.onToggleInspect();
  });

  immersiveBtn.addEventListener('click', () => {
    callbacks.onRequestImmersive();
    showToast('Modo inmersivo: mueve el ratón libremente (ESC para salir)');
  });

  inspCloseBtn.addEventListener('click', () => {
    closeInspector();
    callbacks.onCloseInspector();
  });

  inspPhotoInput.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !currentBuildingId) return;
    callbacks.onApplyPhoto(currentBuildingId, currentWallKey, file);
    inspPhotoInput.value = '';
  });

  inspResetPhotoBtn.addEventListener('click', () => {
    if (!currentBuildingId) return;
    callbacks.onResetPhoto(currentBuildingId, currentWallKey);
  });

  inspFocusBtn.addEventListener('click', () => {
    if (!currentBuildingId) return;
    callbacks.onFocusBuilding(currentBuildingId);
  });

  // Touch buttons
  for (const btn of touchControls.querySelectorAll('.touch-btn')) {
    const code = btn.dataset.key;
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      callbacks.onVirtualKey(code, true);
    });
    const release = () => callbacks.onVirtualKey(code, false);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);
  }

  return {
    setProgress,
    finishLoading,
    updateTelemetry,
    setModeActive,
    setInspectMode,
    openInspector,
    closeInspector,
    showToast,
  };
}
