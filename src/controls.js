import * as THREE from 'three';

const EYE_HEIGHT = 1.68;
const THIRD_PIVOT_HEIGHT = 1.20;
const THIRD_DEFAULT_DIST = 4.7;
const THIRD_MIN_DIST = 2.2;
const THIRD_MAX_DIST = 9.5;
const THIRD_DEFAULT_PITCH = -0.20;
const CAM_COLLISION_RADIUS = 0.42;
const CAM_COLLISION_STEPS = 18;
const CAM_MIN_SAFE_DIST = 0.65;
const CHAR_HIDE_DIST = 0.85;
const JUMP_VELOCITY = 8.4; // m/s (~1.72 m peak height, ~0.82 s air time to vault walls cleanly)
const JUMP_GRAVITY = 20.5; // m/s^2
const JUMP_BUFFER_TIME = 0.12; // seconds

/**
 * Triple-mode explorer controller:
 * - "third" (default): third-person follow camera orbiting a Pyrenean hiker character,
 *   with obstacle/terrain collision pullback and wheel zoom.
 * - "first": first-person walking snapped to IGN elevation with sliding polygon collision.
 * - "drone": smooth free aerial flight over Ligüerre de Ara while the hiker stays on the street.
 *
 * Supports click-and-drag looking everywhere, optional Pointer Lock, WASD/Arrows movement,
 * Shift sprint, Space jump in 3rd/1st person (Space/E/Q elevation in drone mode), V shortcut
 * to toggle 1st/3rd person, and click detection (distinguishes quick clicks from look-drags cleanly).
 */
export function createExplorerController(camera, canvas, getElevation, isBlocked, spawn, onTapClick, options = {}) {
  const character = options.character || null;
  const onModeChange = options.onModeChange || null;

  const startX = spawn.x;
  const startZ = spawn.z;
  const startGroundY = getElevation(startX, startZ, null, true);

  const state = {
    mode: 'third',
    lastWalkMode: 'third',
    pos: new THREE.Vector3(startX, startGroundY + EYE_HEIGHT, startZ),
    currentGroundY: startGroundY,
    groundPos: { x: startX, z: startZ },
    footY: startGroundY,
    velY: 0,
    isGrounded: true,
    jumpOffset: 0,
    jumpBuffer: 0,
    landImpact: 0,
    yaw: spawn.yaw || 0,
    charYaw: spawn.yaw || 0,
    pitch: THIRD_DEFAULT_PITCH,
    cameraDist: THIRD_DEFAULT_DIST,
    currentCamDist: THIRD_DEFAULT_DIST,
    camPos: new THREE.Vector3(),
    bobPhase: 0,
    pointerLocked: false,
    dragging: false,
    dragMoved: 0,
    lastX: 0,
    lastY: 0,
    keys: new Set(),
    transition: null,
  };

  camera.rotation.order = 'YXZ';

  const terrainNormal = new THREE.Vector3(0, 1, 0);
  const tmpCamOut = { pos: new THREE.Vector3(), safeDist: THIRD_DEFAULT_DIST };

  function clampPitchForMode(p, mode = state.mode) {
    if (mode === 'third') {
      return Math.max(-1.15, Math.min(0.55, p));
    }
    return Math.max(-1.42, Math.min(1.42, p));
  }

  function normalizeMode(mode) {
    if (mode === 'walk') return state.lastWalkMode || 'third';
    if (mode === 'third' || mode === 'first' || mode === 'drone') return mode;
    return state.lastWalkMode || 'third';
  }

  function shortestAngleDelta(from, to) {
    let d = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function computeTerrainNormal(x, z, out, refY = null) {
    const d = 0.35;
    const hL = getElevation(x - d, z, refY);
    const hR = getElevation(x + d, z, refY);
    const hD = getElevation(x, z - d, refY);
    const hU = getElevation(x, z + d, refY);
    return out.set(hL - hR, 2 * d, hD - hU).normalize();
  }

  function computeLookDir(yaw, pitch) {
    const cp = Math.cos(pitch);
    return {
      x: -Math.sin(yaw) * cp,
      y: Math.sin(pitch),
      z: -Math.cos(yaw) * cp,
    };
  }

  function computeSafeCameraDist(pivotX, pivotY, pivotZ, yaw, pitch, desiredDist) {
    const look = computeLookDir(yaw, pitch);
    let prevDist = 0;
    for (let i = 1; i <= CAM_COLLISION_STEPS; i++) {
      const t = 0.08 + (0.92 * i) / CAM_COLLISION_STEPS;
      const dist = desiredDist * t;
      const sx = pivotX - look.x * dist;
      const sy = pivotY - look.y * dist;
      const sz = pivotZ - look.z * dist;
      if (isBlocked(sx, sz, CAM_COLLISION_RADIUS, { ignoreJumpable: true, refGroundY: sy }) || sy < getElevation(sx, sz, null) + CAM_COLLISION_RADIUS) {
        return Math.max(CAM_MIN_SAFE_DIST, prevDist || CAM_MIN_SAFE_DIST);
      }
      prevDist = dist;
    }
    return desiredDist;
  }

  function computeThirdPersonPlacement(px, pz, yaw, pitch, desiredDist, outObj, refY = null) {
    const groundY = getElevation(px, pz, refY);
    const pivotY = groundY + THIRD_PIVOT_HEIGHT;
    const safeDist = computeSafeCameraDist(px, pivotY, pz, yaw, pitch, desiredDist);
    const look = computeLookDir(yaw, pitch);
    const cx = px - look.x * safeDist;
    const cz = pz - look.z * safeDist;
    const cy = Math.max(pivotY - look.y * safeDist, getElevation(cx, cz, null) + 0.48);
    outObj.pos.set(cx, cy, cz);
    outObj.safeDist = safeDist;
    return outObj;
  }

  function minGroundZ(x) {
    return x >= -235 && x <= -175 ? -526 : -465;
  }

  function maxGroundX(z) {
    return z >= 145 && z <= 215 ? 496 : 465;
  }

  function findNearestFreePoint(x, z, radius = 0.85) {
    let tx = Math.max(-460, Math.min(maxGroundX(z), x));
    let tz = Math.max(minGroundZ(tx), Math.min(460, z));
    if (!isBlocked(tx, tz, radius)) return { x: tx, z: tz };
    for (let r = 2; r <= 24; r += 2) {
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const cz = Math.max(minGroundZ(tx), Math.min(460, tz + Math.sin(ang) * r));
        const cx = Math.max(-460, Math.min(maxGroundX(cz), tx + Math.cos(ang) * r));
        if (!isBlocked(cx, cz, radius)) return { x: cx, z: cz };
      }
    }
    return { x: spawn.x, z: spawn.z };
  }

  function syncCrosshair() {
    const ch = document.getElementById('crosshair');
    if (ch) ch.classList.toggle('hidden', !(state.pointerLocked && state.mode === 'first'));
  }

  function resetJumpState(groundY) {
    state.footY = groundY;
    state.velY = 0;
    state.isGrounded = true;
    state.jumpOffset = 0;
    state.jumpBuffer = 0;
    state.landImpact = 0;
  }

  function queueJump() {
    if (state.mode === 'third' || state.mode === 'first') {
      state.jumpBuffer = JUMP_BUFFER_TIME;
    }
  }

  function syncCharacter(dt, speed, isSprinting) {
    if (!character) return;
    const isDrone = state.mode === 'drone';
    const cx = isDrone ? state.groundPos.x : state.pos.x;
    const cz = isDrone ? state.groundPos.z : state.pos.z;
    const refY = isDrone ? null : state.currentGroundY;
    const groundY = isDrone ? getElevation(cx, cz, null, true) : state.currentGroundY;
    computeTerrainNormal(cx, cz, terrainNormal, refY);
    character.setPose(cx, groundY, cz, state.charYaw, terrainNormal);
    character.update(dt, {
      speed,
      maxWalkSpeed: 5.6,
      isSprinting,
      jumpOffset: isDrone ? 0 : state.jumpOffset,
      jumpVel: isDrone ? 0 : state.velY,
      isGrounded: isDrone ? true : state.isGrounded,
      landImpact: isDrone ? 0 : state.landImpact,
    });
    const shouldHide =
      state.mode === 'first' || (state.mode === 'third' && state.currentCamDist < CHAR_HIDE_DIST);
    character.setVisible(!shouldHide);
  }

  function setMode(rawMode) {
    const mode = normalizeMode(rawMode);
    if (state.mode === mode) return;
    const prevMode = state.mode;
    state.mode = mode;
    if (mode === 'third' || mode === 'first') {
      state.lastWalkMode = mode;
    }
    state.transition = null;
    syncCrosshair();

    if (mode === 'drone') {
      // Lift smoothly from the live camera position so there is zero jump
      const anchorX = prevMode === 'drone' ? state.groundPos.x : state.pos.x;
      const anchorZ = prevMode === 'drone' ? state.groundPos.z : state.pos.z;
      state.groundPos.x = anchorX;
      state.groundPos.z = anchorZ;
      resetJumpState(getElevation(anchorX, anchorZ, null));
      const targetPos = new THREE.Vector3(
        anchorX - 45,
        Math.max(getElevation(anchorX, anchorZ, null) + 58, 75),
        anchorZ + 65
      );
      const lookX = 0;
      const lookZ = -10;
      const dx = lookX - targetPos.x;
      const dz = lookZ - targetPos.z;
      const targetYaw = Math.atan2(-dx, -dz);
      const dist = Math.hypot(dx, dz);
      const dy = getElevation(lookX, lookZ, null) - targetPos.y;
      const targetPitch = clampPitchForMode(Math.atan2(dy, dist), 'drone');
      state.transition = {
        kind: 'drone',
        fromPos: camera.position.clone(),
        toPos: targetPos,
        fromYaw: state.yaw,
        toYaw: targetYaw,
        fromPitch: state.pitch,
        toPitch: targetPitch,
        t: 0,
        dur: 0.9,
      };
      return;
    }

    if (prevMode === 'drone') {
      // Descend from drone back onto ground outside any building
      const clampedX = Math.max(-440, Math.min(440, state.pos.x));
      const clampedZ = Math.max(minGroundZ(clampedX), Math.min(440, state.pos.z));
      const safe = findNearestFreePoint(clampedX, clampedZ, 0.9);
      const groundY = getElevation(safe.x, safe.z, null, true);
      state.currentGroundY = groundY;
      const targetPitch = mode === 'third' ? THIRD_DEFAULT_PITCH : -0.02;
      state.groundPos.x = safe.x;
      state.groundPos.z = safe.z;
      resetJumpState(groundY);
      state.charYaw = state.yaw;
      const toPlayerPos = new THREE.Vector3(safe.x, groundY + EYE_HEIGHT, safe.z);
      const toCamPos =
        mode === 'third'
          ? computeThirdPersonPlacement(safe.x, safe.z, state.yaw, targetPitch, state.cameraDist, tmpCamOut, groundY).pos.clone()
          : toPlayerPos.clone();
      state.pos.copy(toPlayerPos);
      state.currentCamDist = mode === 'third' ? tmpCamOut.safeDist : 0;
      state.transition = {
        kind: 'cam-to-ground',
        fromPos: camera.position.clone(),
        toPos: toCamPos,
        fromYaw: state.yaw,
        toYaw: state.yaw,
        fromPitch: state.pitch,
        toPitch: targetPitch,
        t: 0,
        dur: 0.75,
      };
      return;
    }

    // Smooth ground mode switch: 'third' <-> 'first'
    if (mode === 'third') {
      state.charYaw = state.yaw;
      const targetPitch =
        state.pitch > -0.08 && state.pitch < 0.14
          ? THIRD_DEFAULT_PITCH
          : clampPitchForMode(state.pitch, 'third');
      if (Math.abs(targetPitch - state.pitch) > 0.01) {
        state.transition = {
          kind: 'pitch',
          fromPitch: state.pitch,
          toPitch: targetPitch,
          t: 0,
          dur: 0.3,
        };
      }
    } else {
      const targetPitch = Math.max(-0.5, clampPitchForMode(state.pitch, 'first'));
      if (Math.abs(targetPitch - state.pitch) > 0.01) {
        state.transition = {
          kind: 'pitch',
          fromPitch: state.pitch,
          toPitch: targetPitch,
          t: 0,
          dur: 0.25,
        };
      }
    }
  }

  function teleport(x, z, yaw = null, pitch = null, forceWalk = false) {
    const prevMode = state.mode;
    if (forceWalk && state.mode === 'drone') {
      state.mode = state.lastWalkMode || 'third';
      syncCrosshair();
      if (onModeChange) onModeChange(state.mode, false);
    }

    const clampedX = Math.max(-460, Math.min(maxGroundX(z), x));
    const clampedZ = Math.max(minGroundZ(clampedX), Math.min(460, z));
    const safe =
      state.mode === 'drone' ? { x: clampedX, z: clampedZ } : findNearestFreePoint(clampedX, clampedZ, 0.85);
    const groundY = getElevation(safe.x, safe.z, null, true);
    if (state.mode !== 'drone') {
      state.currentGroundY = groundY;
    }
    const targetYaw = yaw !== null ? yaw : state.yaw;

    let targetPitch = state.pitch;
    if (pitch !== null) {
      targetPitch = state.mode === 'third' ? Math.max(-0.65, Math.min(0.25, pitch - 0.14)) : pitch;
    }
    targetPitch = clampPitchForMode(targetPitch, state.mode);

    if (state.mode === 'drone') {
      const targetY = Math.max(groundY + 28, state.pos.y);
      state.transition = {
        kind: 'drone',
        fromPos: camera.position.clone(),
        toPos: new THREE.Vector3(safe.x, targetY, safe.z),
        fromYaw: state.yaw,
        toYaw: targetYaw,
        fromPitch: state.pitch,
        toPitch: targetPitch,
        t: 0,
        dur: 0.6,
      };
      return;
    }

    state.groundPos.x = safe.x;
    state.groundPos.z = safe.z;
    resetJumpState(groundY);
    const prevCharYaw = state.charYaw;
    if (yaw !== null && prevMode === 'drone') {
      state.charYaw = targetYaw;
    }

    const targetPlayerPos = new THREE.Vector3(safe.x, groundY + EYE_HEIGHT, safe.z);
    if (prevMode === 'drone') {
      const toCamPos =
        state.mode === 'third'
          ? computeThirdPersonPlacement(safe.x, safe.z, targetYaw, targetPitch, state.cameraDist, tmpCamOut, groundY).pos.clone()
          : targetPlayerPos.clone();
      state.pos.copy(targetPlayerPos);
      state.currentCamDist = state.mode === 'third' ? tmpCamOut.safeDist : 0;
      state.transition = {
        kind: 'cam-to-ground',
        fromPos: camera.position.clone(),
        toPos: toCamPos,
        fromYaw: state.yaw,
        toYaw: targetYaw,
        fromPitch: state.pitch,
        toPitch: targetPitch,
        t: 0,
        dur: 0.65,
      };
      return;
    }

    state.transition = {
      kind: 'player',
      fromPos: state.pos.clone(),
      toPos: targetPlayerPos,
      fromYaw: state.yaw,
      toYaw: targetYaw,
      fromCharYaw: prevCharYaw,
      toCharYaw: targetYaw,
      fromPitch: state.pitch,
      toPitch: targetPitch,
      t: 0,
      dur: 0.6,
    };
  }

  function requestPointerLock() {
    if (canvas.requestPointerLock) {
      try {
        canvas.requestPointerLock();
      } catch {
        // Fallback silently to drag look
      }
    }
  }

  // Keyboard events
  const onKeyDown = (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.code === 'Space') {
      e.preventDefault();
      if (e.target && e.target.tagName === 'BUTTON') {
        e.target.blur();
      }
      if (!e.repeat) {
        queueJump();
      }
      state.keys.add(e.code);
      return;
    }
    const isToggleViewKey =
      e.code === 'KeyV' || (!e.ctrlKey && !e.metaKey && !e.altKey && e.key && e.key.toLowerCase() === 'v');
    if (isToggleViewKey && !e.repeat) {
      if (state.mode === 'drone') {
        setMode('third');
      } else {
        setMode(state.mode === 'third' ? 'first' : 'third');
      }
      if (onModeChange) onModeChange(state.mode, true);
      return;
    }
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    state.keys.add(e.code);
  };
  const onKeyUp = (e) => state.keys.delete(e.code);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    state.keys.clear();
    state.jumpBuffer = 0;
  });

  // Pointer lock changes
  const onLockChange = () => {
    state.pointerLocked = document.pointerLockElement === canvas;
    document.body.classList.toggle('pointer-locked', state.pointerLocked);
    syncCrosshair();
  };
  document.addEventListener('pointerlockchange', onLockChange);

  // Mouse / touch drag look
  const onPointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    state.dragging = true;
    state.dragMoved = 0;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
  };
  const onPointerMove = (e) => {
    if (state.pointerLocked) {
      state.yaw -= e.movementX * 0.0024;
      state.pitch = clampPitchForMode(state.pitch - e.movementY * 0.0024);
      state.transition = null;
      return;
    }
    if (!state.dragging) return;
    const dx = e.clientX - state.lastX;
    const dy = e.clientY - state.lastY;
    state.lastX = e.clientX;
    state.lastY = e.clientY;
    state.dragMoved += Math.hypot(dx, dy);
    if (state.dragMoved > 3) {
      state.yaw -= dx * 0.0042;
      state.pitch = clampPitchForMode(state.pitch - dy * 0.0042);
      state.transition = null;
    }
  };
  const onPointerUp = (e) => {
    const wasClick = state.dragging && state.dragMoved < 6;
    state.dragging = false;
    if (wasClick && onTapClick) {
      onTapClick(e.clientX, e.clientY);
    }
  };
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('dblclick', () => requestPointerLock());

  // Wheel zoom in third-person & drone modes
  const onWheel = (e) => {
    if (state.mode === 'third') {
      e.preventDefault();
      state.cameraDist = Math.max(
        THIRD_MIN_DIST,
        Math.min(THIRD_MAX_DIST, state.cameraDist + Math.sign(e.deltaY) * 0.55)
      );
      return;
    }
    if (state.mode !== 'drone') return;
    e.preventDefault();
    const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
    const step = -Math.sign(e.deltaY) * 10;
    state.pos.addScaledVector(forward, step * 0.6);
    state.pos.y = Math.max(
      getElevation(state.pos.x, state.pos.z, null) + 4,
      Math.min(900, state.pos.y + Math.sign(e.deltaY) * 4)
    );
  };
  canvas.addEventListener('wheel', onWheel, { passive: false });

  function update(dt) {
    const safeDt = Math.max(0, Math.min(0.05, dt));
    const prevX = state.pos.x;
    const prevZ = state.pos.z;
    let camOverridePos = null;

    if (state.transition) {
      state.transition.t += safeDt;
      const p = Math.min(1, state.transition.t / state.transition.dur);
      const ease = 1 - Math.pow(1 - p, 3);
      if (state.transition.kind === 'pitch') {
        state.pitch = state.transition.fromPitch + (state.transition.toPitch - state.transition.fromPitch) * ease;
      } else if (state.transition.kind === 'cam-to-ground') {
        camOverridePos = state.camPos.lerpVectors(state.transition.fromPos, state.transition.toPos, ease);
        state.yaw = state.transition.fromYaw + shortestAngleDelta(state.transition.fromYaw, state.transition.toYaw) * ease;
        state.pitch = state.transition.fromPitch + (state.transition.toPitch - state.transition.fromPitch) * ease;
      } else {
        state.pos.lerpVectors(state.transition.fromPos, state.transition.toPos, ease);
        state.yaw = state.transition.fromYaw + shortestAngleDelta(state.transition.fromYaw, state.transition.toYaw) * ease;
        state.pitch = state.transition.fromPitch + (state.transition.toPitch - state.transition.fromPitch) * ease;
        if (state.transition.kind === 'player' && state.transition.fromCharYaw !== undefined) {
          state.charYaw =
            state.transition.fromCharYaw +
            shortestAngleDelta(state.transition.fromCharYaw, state.transition.toCharYaw) * ease;
        }
      }
      if (p >= 1) state.transition = null;
    }

    const forwardInput =
      (state.keys.has('KeyW') || state.keys.has('ArrowUp') ? 1 : 0) -
      (state.keys.has('KeyS') || state.keys.has('ArrowDown') ? 1 : 0);
    const strafeInput =
      (state.keys.has('KeyD') || state.keys.has('ArrowRight') ? 1 : 0) -
      (state.keys.has('KeyA') || state.keys.has('ArrowLeft') ? 1 : 0);
    const sprint = state.keys.has('ShiftLeft') || state.keys.has('ShiftRight');

    const fwdX = -Math.sin(state.yaw);
    const fwdZ = -Math.cos(state.yaw);
    const rightX = Math.cos(state.yaw);
    const rightZ = -Math.sin(state.yaw);

    const isGroundMode = state.mode === 'third' || state.mode === 'first';
    const isMovingInput = forwardInput !== 0 || strafeInput !== 0;

    if (isMovingInput) {
      state.transition = null;
      camOverridePos = null;
      const len = Math.hypot(forwardInput, strafeInput) || 1;
      const dirX = (fwdX * forwardInput + rightX * strafeInput) / len;
      const dirZ = (fwdZ * forwardInput + rightZ * strafeInput) / len;
      const speed = isGroundMode ? (sprint ? 12.5 : 5.6) : sprint ? 95.0 : 38.0;
      const mx = dirX * speed * safeDt;
      const mz = dirZ * speed * safeDt;

      if (isGroundMode) {
        const nextX = Math.max(-465, Math.min(maxGroundX(state.pos.z), state.pos.x + mx));
        const nextZ = Math.max(minGroundZ(nextX), Math.min(465, state.pos.z + mz));
        const walkRefY = Math.max(state.currentGroundY, state.footY);
        const isOverlappingJumpableWall =
          !isBlocked(state.pos.x, state.pos.z, 0.7, { ignoreJumpable: true, refGroundY: walkRefY }) &&
          isBlocked(state.pos.x, state.pos.z, 0.7, { refGroundY: walkRefY });
        const allowWallVault =
          !state.isGrounded ||
          state.jumpBuffer > 0 ||
          state.jumpOffset > 0.05 ||
          isOverlappingJumpableWall;
        const moveBlockOpts = allowWallVault
          ? { ignoreJumpable: true, refGroundY: walkRefY }
          : { refGroundY: walkRefY };
        if (!isBlocked(nextX, nextZ, 0.7, moveBlockOpts)) {
          state.pos.x = nextX;
          state.pos.z = nextZ;
        } else if (!isBlocked(nextX, state.pos.z, 0.7, moveBlockOpts)) {
          state.pos.x = nextX;
        } else if (!isBlocked(state.pos.x, nextZ, 0.7, moveBlockOpts)) {
          state.pos.z = nextZ;
        }
        state.groundPos.x = state.pos.x;
        state.groundPos.z = state.pos.z;
        if (state.isGrounded) {
          state.bobPhase += safeDt * (sprint ? 12 : 7.5);
        }

        if (state.mode === 'third') {
          const moveYaw = Math.atan2(-dirX, -dirZ);
          const turnBlend = 1 - Math.exp(-12 * safeDt);
          state.charYaw += shortestAngleDelta(state.charYaw, moveYaw) * turnBlend;
        } else {
          state.charYaw = state.yaw;
        }
      } else {
        state.pos.x = Math.max(-3200, Math.min(3200, state.pos.x + mx));
        state.pos.z = Math.max(-3200, Math.min(3200, state.pos.z + mz));
      }
    }

    let actualSpeed = 0;
    if (isGroundMode) {
      let refY = Math.max(state.currentGroundY, state.footY);
      const stepDist = Math.hypot(state.pos.x - prevX, state.pos.z - prevZ);
      if (stepDist > 0.25) {
        const midY = getElevation((prevX + state.pos.x) * 0.5, (prevZ + state.pos.z) * 0.5, refY);
        if (midY > refY) refY = midY;
      }
      const groundY = getElevation(state.pos.x, state.pos.z, refY, true);
      state.currentGroundY = groundY;
      state.landImpact = Math.max(0, state.landImpact - safeDt * 5.2);

      if (state.transition && state.transition.kind !== 'pitch') {
        if (state.jumpBuffer > 0) {
          state.transition = null;
          camOverridePos = null;
        } else {
          resetJumpState(groundY);
        }
      }

      if (!state.transition || state.transition.kind === 'pitch') {
        if (state.isGrounded) {
          state.footY = groundY;
          state.velY = 0;
          if (state.jumpBuffer > 0) {
            state.isGrounded = false;
            state.velY = JUMP_VELOCITY;
            state.jumpBuffer = 0;
            state.landImpact = 0;
          }
        }
        if (!state.isGrounded) {
          state.footY += state.velY * safeDt - 0.5 * JUMP_GRAVITY * safeDt * safeDt;
          state.velY -= JUMP_GRAVITY * safeDt;
          if (state.footY < groundY && state.velY > 0) {
            state.footY = groundY;
          }
          if (state.footY <= groundY && state.velY <= 0) {
            const impactSpeed = -state.velY;
            state.footY = groundY;
            state.velY = 0;
            state.isGrounded = true;
            state.landImpact = Math.min(1, Math.max(0.32, impactSpeed / 9.5));
          }
        }
      }

      state.jumpBuffer = Math.max(0, state.jumpBuffer - safeDt);
      state.jumpOffset = Math.max(0, state.footY - groundY);
      const bob =
        state.mode === 'first' && isMovingInput && state.isGrounded ? Math.sin(state.bobPhase) * 0.045 : 0;
      const firstLandDip = state.mode === 'first' ? -state.landImpact * 0.075 : 0;
      state.pos.y = state.footY + EYE_HEIGHT + bob + firstLandDip;

      // Measure actual horizontal displacement so animation never skates against walls
      if (!state.transition || state.transition.kind === 'pitch') {
        actualSpeed = Math.hypot(state.pos.x - prevX, state.pos.z - prevZ) / Math.max(safeDt, 1e-4);
      }

      if (camOverridePos) {
        camera.position.copy(camOverridePos);
      } else if (state.mode === 'third') {
        const pivotY = groundY + state.jumpOffset * 0.75 + THIRD_PIVOT_HEIGHT;
        const safeDist = computeSafeCameraDist(
          state.pos.x,
          pivotY,
          state.pos.z,
          state.yaw,
          state.pitch,
          state.cameraDist
        );
        const rate = safeDist < state.currentCamDist ? 22 : 7;
        state.currentCamDist += (safeDist - state.currentCamDist) * (1 - Math.exp(-rate * safeDt));
        if (Math.abs(safeDist - state.currentCamDist) < 0.005) state.currentCamDist = safeDist;
        const look = computeLookDir(state.yaw, state.pitch);
        const camX = state.pos.x - look.x * state.currentCamDist;
        const camZ = state.pos.z - look.z * state.currentCamDist;
        const camY = Math.max(pivotY - look.y * state.currentCamDist, getElevation(camX, camZ, null) + 0.48);
        camera.position.set(camX, camY, camZ);
      } else {
        // First-person mode: smoothly pull camera forward to eye height
        if (state.currentCamDist > 0.02) {
          state.currentCamDist += (0 - state.currentCamDist) * (1 - Math.exp(-16 * safeDt));
          if (state.currentCamDist < 0.02) state.currentCamDist = 0;
          const distRatio = Math.min(1, state.currentCamDist / Math.max(THIRD_MIN_DIST, 0.1));
          const pivotY = state.footY + EYE_HEIGHT + (THIRD_PIVOT_HEIGHT - EYE_HEIGHT) * distRatio;
          const look = computeLookDir(state.yaw, state.pitch);
          const camX = state.pos.x - look.x * state.currentCamDist;
          const camZ = state.pos.z - look.z * state.currentCamDist;
          const camY = Math.max(pivotY - look.y * state.currentCamDist, getElevation(camX, camZ, null) + 0.48);
          camera.position.set(camX, camY, camZ);
        } else {
          state.currentCamDist = 0;
          camera.position.copy(state.pos);
        }
      }
    } else {
      const vert =
        (state.keys.has('Space') || state.keys.has('KeyE') ? 1 : 0) -
        (state.keys.has('KeyQ') || state.keys.has('KeyC') ? 1 : 0);
      if (vert !== 0) {
        state.transition = null;
        state.pos.y += vert * (sprint ? 75 : 32) * safeDt;
      }
      const floor = getElevation(state.pos.x, state.pos.z, null) + 4.0;
      if (state.pos.y < floor) state.pos.y = floor;
      if (state.pos.y > 1200) state.pos.y = 1200;
      camera.position.copy(state.pos);
    }

    camera.rotation.y = state.yaw;
    camera.rotation.x = state.pitch;

    syncCharacter(safeDt, actualSpeed, sprint && actualSpeed > 7.0);
  }

  // Initial placement on frame 0
  const initPlacement = computeThirdPersonPlacement(
    state.pos.x,
    state.pos.z,
    state.yaw,
    state.pitch,
    state.cameraDist,
    tmpCamOut,
    state.currentGroundY
  );
  state.currentCamDist = initPlacement.safeDist;
  camera.position.copy(initPlacement.pos);
  camera.rotation.y = state.yaw;
  camera.rotation.x = state.pitch;
  syncCharacter(0, 0, false);

  return {
    state,
    update,
    setMode,
    teleport,
    requestPointerLock,
    setVirtualKey(code, pressed) {
      if (code === 'Space' && pressed && !state.keys.has('Space')) {
        queueJump();
      }
      if (pressed) state.keys.add(code);
      else state.keys.delete(code);
    },
    getHeadingDegrees() {
      // yaw=0 points North (-Z), turning right decreases yaw -> East (+X) = 90°
      let deg = (-state.yaw * 180) / Math.PI;
      deg = ((deg % 360) + 360) % 360;
      return Math.round(deg);
    },
  };
}
