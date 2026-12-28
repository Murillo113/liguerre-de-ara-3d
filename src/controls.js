import * as THREE from 'three';

const EYE_HEIGHT = 1.68;

/**
 * Dual-mode explorer controller:
 * - "walk": first-person walking snapped to IGN elevation with sliding polygon collision.
 * - "drone": smooth free aerial flight over Ligüerre de Ara and the Pyrenees panorama.
 *
 * Supports click-and-drag looking everywhere (no permission required), optional Pointer Lock,
 * WASD/Arrows movement, Shift sprint, Space/E/Q elevation in drone mode, and click detection
 * (distinguishes quick clicks from look-drags cleanly).
 */
export function createExplorerController(camera, canvas, getElevation, isBlocked, spawn, onTapClick) {
  const state = {
    mode: 'walk',
    pos: new THREE.Vector3(spawn.x, getElevation(spawn.x, spawn.z) + EYE_HEIGHT, spawn.z),
    yaw: spawn.yaw || 0,
    pitch: spawn.pitch || -0.02,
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
  camera.position.copy(state.pos);
  camera.rotation.y = state.yaw;
  camera.rotation.x = state.pitch;

  function clampPitch(p) {
    return Math.max(-1.42, Math.min(1.42, p));
  }

  function setMode(mode) {
    if (state.mode === mode) return;
    state.mode = mode;
    state.transition = null;
    if (mode === 'drone') {
      // Smoothly lift above the village looking toward its heart
      const targetPos = new THREE.Vector3(state.pos.x - 45, Math.max(getElevation(state.pos.x, state.pos.z) + 58, 75), state.pos.z + 65);
      const lookX = 0,
        lookZ = -10;
      const dx = lookX - targetPos.x;
      const dz = lookZ - targetPos.z;
      const targetYaw = Math.atan2(-dx, -dz);
      const dist = Math.hypot(dx, dz);
      const dy = getElevation(lookX, lookZ) - targetPos.y;
      const targetPitch = clampPitch(Math.atan2(dy, dist));
      state.transition = {
        fromPos: state.pos.clone(),
        toPos: targetPos,
        fromYaw: state.yaw,
        toYaw: targetYaw,
        fromPitch: state.pitch,
        toPitch: targetPitch,
        t: 0,
        dur: 0.9,
      };
    } else {
      // Drop back onto ground nearest current XY (ensure safe outside building)
      let tx = Math.max(-440, Math.min(440, state.pos.x));
      let tz = Math.max(-440, Math.min(440, state.pos.z));
      if (isBlocked(tx, tz, 0.9)) {
        tx = spawn.x;
        tz = spawn.z;
      }
      const ty = getElevation(tx, tz) + EYE_HEIGHT;
      state.transition = {
        fromPos: state.pos.clone(),
        toPos: new THREE.Vector3(tx, ty, tz),
        fromYaw: state.yaw,
        toYaw: state.yaw,
        fromPitch: state.pitch,
        toPitch: -0.02,
        t: 0,
        dur: 0.75,
      };
    }
  }

  function teleport(x, z, yaw = null, pitch = null, forceWalk = false) {
    if (forceWalk) state.mode = 'walk';
    let tx = Math.max(-460, Math.min(460, x));
    let tz = Math.max(-460, Math.min(460, z));
    if (state.mode === 'walk' && isBlocked(tx, tz, 0.85)) {
      // Find nearest free point around target
      for (let r = 2; r <= 24; r += 2) {
        let found = false;
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2;
          const cx = tx + Math.cos(ang) * r;
          const cz = tz + Math.sin(ang) * r;
          if (!isBlocked(cx, cz, 0.85)) {
            tx = cx;
            tz = cz;
            found = true;
            break;
          }
        }
        if (found) break;
      }
    }
    const targetY =
      state.mode === 'walk'
        ? getElevation(tx, tz) + EYE_HEIGHT
        : Math.max(getElevation(tx, tz) + 28, state.pos.y);

    state.transition = {
      fromPos: state.pos.clone(),
      toPos: new THREE.Vector3(tx, targetY, tz),
      fromYaw: state.yaw,
      toYaw: yaw !== null ? yaw : state.yaw,
      fromPitch: state.pitch,
      toPitch: pitch !== null ? pitch : state.pitch,
      t: 0,
      dur: 0.6,
    };
  }

  function shortestAngleDelta(from, to) {
    let d = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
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
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
    }
    state.keys.add(e.code);
  };
  const onKeyUp = (e) => state.keys.delete(e.code);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => state.keys.clear());

  // Pointer lock changes
  const onLockChange = () => {
    state.pointerLocked = document.pointerLockElement === canvas;
    document.body.classList.toggle('pointer-locked', state.pointerLocked);
    const ch = document.getElementById('crosshair');
    if (ch) ch.classList.toggle('hidden', !state.pointerLocked);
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
      state.pitch = clampPitch(state.pitch - e.movementY * 0.0024);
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
      state.pitch = clampPitch(state.pitch - dy * 0.0042);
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

  // Wheel zoom/altitude in drone mode
  const onWheel = (e) => {
    if (state.mode !== 'drone') return;
    e.preventDefault();
    const forward = new THREE.Vector3(-Math.sin(state.yaw), 0, -Math.cos(state.yaw));
    const step = -Math.sign(e.deltaY) * 10;
    state.pos.addScaledVector(forward, step * 0.6);
    state.pos.y = Math.max(getElevation(state.pos.x, state.pos.z) + 4, Math.min(900, state.pos.y + Math.sign(e.deltaY) * 4));
  };
  canvas.addEventListener('wheel', onWheel, { passive: false });

  function update(dt) {
    if (state.transition) {
      state.transition.t += dt;
      const p = Math.min(1, state.transition.t / state.transition.dur);
      const ease = 1 - Math.pow(1 - p, 3);
      state.pos.lerpVectors(state.transition.fromPos, state.transition.toPos, ease);
      state.yaw = state.transition.fromYaw + shortestAngleDelta(state.transition.fromYaw, state.transition.toYaw) * ease;
      state.pitch = state.transition.fromPitch + (state.transition.toPitch - state.transition.fromPitch) * ease;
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

    if (forwardInput !== 0 || strafeInput !== 0) {
      state.transition = null;
      const len = Math.hypot(forwardInput, strafeInput) || 1;
      const speed = state.mode === 'walk' ? (sprint ? 12.5 : 5.6) : sprint ? 95.0 : 38.0;
      const mx = ((fwdX * forwardInput + rightX * strafeInput) / len) * speed * dt;
      const mz = ((fwdZ * forwardInput + rightZ * strafeInput) / len) * speed * dt;

      if (state.mode === 'walk') {
        const nextX = Math.max(-465, Math.min(465, state.pos.x + mx));
        const nextZ = Math.max(-465, Math.min(465, state.pos.z + mz));
        if (!isBlocked(nextX, nextZ, 0.7)) {
          state.pos.x = nextX;
          state.pos.z = nextZ;
        } else if (!isBlocked(nextX, state.pos.z, 0.7)) {
          state.pos.x = nextX;
        } else if (!isBlocked(state.pos.x, nextZ, 0.7)) {
          state.pos.z = nextZ;
        }
        state.bobPhase += dt * (sprint ? 12 : 7.5);
      } else {
        state.pos.x = Math.max(-3200, Math.min(3200, state.pos.x + mx));
        state.pos.z = Math.max(-3200, Math.min(3200, state.pos.z + mz));
      }
    }

    if (state.mode === 'walk') {
      const groundY = getElevation(state.pos.x, state.pos.z);
      const bob = forwardInput !== 0 || strafeInput !== 0 ? Math.sin(state.bobPhase) * 0.045 : 0;
      state.pos.y = groundY + EYE_HEIGHT + bob;
    } else {
      const vert =
        (state.keys.has('Space') || state.keys.has('KeyE') ? 1 : 0) -
        (state.keys.has('KeyQ') || state.keys.has('KeyC') ? 1 : 0);
      if (vert !== 0) {
        state.transition = null;
        state.pos.y += vert * (sprint ? 75 : 32) * dt;
      }
      const floor = getElevation(state.pos.x, state.pos.z) + 4.0;
      if (state.pos.y < floor) state.pos.y = floor;
      if (state.pos.y > 1200) state.pos.y = 1200;
    }

    camera.position.copy(state.pos);
    camera.rotation.y = state.yaw;
    camera.rotation.x = state.pitch;
  }

  return {
    state,
    update,
    setMode,
    teleport,
    requestPointerLock,
    setVirtualKey(code, pressed) {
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
