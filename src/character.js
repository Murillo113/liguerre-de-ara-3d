import * as THREE from 'three';

const UP = new THREE.Vector3(0, 1, 0);

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function createSoftShadowTexture() {
  const size = 128;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, 'rgba(18, 20, 22, 0.48)');
  grad.addColorStop(0.55, 'rgba(18, 20, 22, 0.22)');
  grad.addColorStop(1, 'rgba(18, 20, 22, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function enableShadows(obj) {
  obj.castShadow = true;
  obj.receiveShadow = true;
  return obj;
}

/**
 * Stylized articulated 3D Pyrenean hiker (~1.76 m tall).
 *
 * Coordinate contract:
 * - Local origin y = 0.00 sits strictly at the bottom of the boot soles.
 * - Forward direction is local -Z (face, cap brim, jacket zipper, boot toes face -Z; backpack sits on +Z).
 * - Right-hand rule limb signs (limbs hang along -Y, torso rises along +Y):
 *   - Hip/shoulder swinging forward (-Z): rotation.x > 0
 *   - Knee bending backward (+Z): rotation.x < 0
 *   - Elbow bending forward (-Z): rotation.x > 0
 *   - Torso leaning forward (-Z): rotation.x < 0
 */
export function createPyreneanHiker() {
  const group = new THREE.Group();
  group.name = 'pyrenean_hiker';

  // Ground contact shadow aligned independently to terrain normal
  const shadowHolder = new THREE.Group();
  shadowHolder.position.set(0, 0.012, 0);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: createSoftShadowTexture(),
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
  const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(0.46, 20), shadowMat);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowHolder.add(shadowDisc);
  group.add(shadowHolder);

  // Body hierarchy rotated by charYaw
  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'hiker_body';
  group.add(bodyGroup);

  // Materials — earthy Pyrenean palette contrasting cleanly against limestone and slate
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0xc45a36, roughness: 0.82, metalness: 0.02 });
  const yokeMat = new THREE.MeshStandardMaterial({ color: 0x2c3438, roughness: 0.86, metalness: 0.04 });
  const creamCollarMat = new THREE.MeshStandardMaterial({ color: 0xe8decb, roughness: 0.9 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x5c6658, roughness: 0.88, metalness: 0.02 });
  const kneePatchMat = new THREE.MeshStandardMaterial({ color: 0x485144, roughness: 0.92 });
  const leatherDarkMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.84 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc89b52, roughness: 0.38, metalness: 0.65 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdfb08d, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x473123, roughness: 0.9 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e1a18, roughness: 0.35 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x4e5c47, roughness: 0.86 });
  const capBandMat = new THREE.MeshStandardMaterial({ color: 0xc28546, roughness: 0.8 });
  const packMat = new THREE.MeshStandardMaterial({ color: 0x46664b, roughness: 0.86 });
  const packPocketMat = new THREE.MeshStandardMaterial({ color: 0x38523c, roughness: 0.88 });
  const strapMat = new THREE.MeshStandardMaterial({ color: 0xd19852, roughness: 0.78 });
  const matRollMat = new THREE.MeshStandardMaterial({ color: 0x879997, roughness: 0.9 });
  const canteenMat = new THREE.MeshStandardMaterial({ color: 0x4e83a8, roughness: 0.35, metalness: 0.45 });
  const bootUpperMat = new THREE.MeshStandardMaterial({ color: 0x7a5032, roughness: 0.82 });
  const bootCuffMat = new THREE.MeshStandardMaterial({ color: 0xb07e52, roughness: 0.84 });
  const bootSoleMat = new THREE.MeshStandardMaterial({ color: 0x22201e, roughness: 0.96 });

  // Pelvis root (y = 0.89 m)
  const PELVIS_BASE_Y = 0.89;
  const pelvis = new THREE.Group();
  pelvis.position.set(0, PELVIS_BASE_Y, 0);
  bodyGroup.add(pelvis);

  const hipBlock = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.165, 0.15, 14), pantsMat));
  hipBlock.scale.set(1.16, 1, 0.78);
  hipBlock.position.set(0, -0.02, 0);
  pelvis.add(hipBlock);

  // Waist belt + brass buckle at -Z
  const belt = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.162, 0.042, 16), leatherDarkMat));
  belt.scale.set(1.18, 1, 0.8);
  belt.position.set(0, 0.035, 0);
  pelvis.add(belt);

  const buckle = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.048, 0.022), brassMat));
  buckle.position.set(0, 0.035, -0.132);
  pelvis.add(buckle);

  // Torso (child of pelvis, y = 0.04)
  const torso = new THREE.Group();
  torso.position.set(0, 0.04, 0);
  pelvis.add(torso);

  const jacketBody = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.155, 0.44, 14), jacketMat));
  jacketBody.scale.set(1.18, 1, 0.72);
  jacketBody.position.set(0, 0.22, 0);
  torso.add(jacketBody);

  // Rounded jacket hem
  const jacketHem = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.164, 0.055, 14), jacketMat));
  jacketHem.scale.set(1.18, 1, 0.74);
  jacketHem.position.set(0, 0.015, 0);
  torso.add(jacketHem);

  // Dark slate upper shoulder yoke & rounded shoulder bar
  const yokeBody = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.19, 0.135, 14), yokeMat));
  yokeBody.scale.set(1.19, 1, 0.74);
  yokeBody.position.set(0, 0.375, 0);
  torso.add(yokeBody);

  const shoulderBar = enableShadows(new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.3, 6, 12), yokeMat));
  shoulderBar.rotation.z = Math.PI / 2;
  shoulderBar.scale.set(1, 1, 0.92);
  shoulderBar.position.set(0, 0.40, 0.004);
  torso.add(shoulderBar);

  // Outer collar & warm cream inner scarf/collar
  const outerCollar = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.118, 0.08, 14), yokeMat));
  outerCollar.position.set(0, 0.465, 0.005);
  torso.add(outerCollar);

  const innerCollar = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.092, 0.045, 14), creamCollarMat));
  innerCollar.position.set(0, 0.495, 0.002);
  torso.add(innerCollar);

  // Front zipper seam along -Z (tilted slightly to match tapered jacket front)
  const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.42, 0.014), yokeMat);
  zipper.position.set(0, 0.22, -0.125);
  zipper.rotation.x = 0.048;
  torso.add(zipper);

  // Subtle chest pocket seam on left side (-Z)
  const chestPocket = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.014, 0.012), leatherDarkMat);
  chestPocket.position.set(0.095, 0.295, -0.13);
  torso.add(chestPocket);

  // Twin front shoulder straps connecting backpack over both shoulders
  for (const side of [-1, 1]) {
    const frontStrap = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.36, 0.022), strapMat));
    frontStrap.position.set(side * 0.112, 0.255, -0.133);
    frontStrap.rotation.x = 0.045;
    torso.add(frontStrap);

    const topStrap = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.026, 0.22), strapMat));
    topStrap.position.set(side * 0.112, 0.456, 0.01);
    topStrap.rotation.x = -0.12;
    torso.add(topStrap);

    const strapBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.024, 0.028), leatherDarkMat);
    strapBuckle.position.set(side * 0.112, 0.155, -0.131);
    torso.add(strapBuckle);
  }

  // Chest sternum strap
  const chestStrap = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.018), leatherDarkMat);
  chestStrap.position.set(0, 0.31, -0.143);
  torso.add(chestStrap);

  // Hiking backpack mounted on +Z
  const backpack = new THREE.Group();
  backpack.name = 'backpack';
  backpack.position.set(0, 0.255, 0.205);
  torso.add(backpack);

  const packMain = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.38, 0.175), packMat));
  backpack.add(packMain);

  // Rounded side bolsters so pack silhouette reads soft & organic
  for (const side of [-1, 1]) {
    const bolster = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.084, 0.084, 0.36, 10), packMat));
    bolster.scale.set(0.42, 1, 1);
    bolster.position.set(side * 0.138, 0, 0);
    backpack.add(bolster);
  }

  // Top lid flap
  const lid = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.32, 12), packPocketMat));
  lid.rotation.z = Math.PI / 2;
  lid.scale.set(0.85, 1, 1.05);
  lid.position.set(0, 0.185, 0.006);
  backpack.add(lid);

  // Outer rear pocket
  const outerPocket = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.19, 0.055), packPocketMat));
  outerPocket.position.set(0, -0.04, 0.102);
  backpack.add(outerPocket);

  // Vertical ochre leather straps + buckles
  for (const side of [-1, 1]) {
    const lidStrap = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.29, 0.016), strapMat));
    lidStrap.position.set(side * 0.082, 0.06, 0.13);
    backpack.add(lidStrap);

    const lidBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.028, 0.022), brassMat);
    lidBuckle.position.set(side * 0.082, -0.02, 0.134);
    backpack.add(lidBuckle);

    const topLoop = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.018, 0.13), strapMat));
    topLoop.position.set(side * 0.082, 0.242, 0.045);
    topLoop.rotation.x = 0.22;
    backpack.add(topLoop);
  }

  // Rolled sleeping mat / fleece strapped along the bottom of the pack
  const matRoll = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.34, 12), matRollMat));
  matRoll.rotation.z = Math.PI / 2;
  matRoll.position.set(0, -0.225, 0.032);
  backpack.add(matRoll);

  for (const side of [-1, 1]) {
    const rollStrap = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.061, 0.061, 0.022, 12), strapMat));
    rollStrap.rotation.z = Math.PI / 2;
    rollStrap.position.set(side * 0.085, -0.225, 0.032);
    backpack.add(rollStrap);
  }

  // Side mesh pocket + metallic steel-blue canteen
  const sidePocket = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.13, 0.115), yokeMat));
  sidePocket.position.set(0.17, -0.09, 0.005);
  backpack.add(sidePocket);

  const canteen = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.135, 12), canteenMat));
  canteen.position.set(0.174, -0.015, 0.005);
  backpack.add(canteen);

  const canteenCap = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.024, 0.028, 10), leatherDarkMat);
  canteenCap.position.set(0.174, 0.064, 0.005);
  backpack.add(canteenCap);

  // Small brass trekker emblem / grab handle on top
  const grabHandle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.018, 0.018), leatherDarkMat);
  grabHandle.position.set(0, 0.258, -0.03);
  backpack.add(grabHandle);

  // Head pivot (child of torso, y = 0.50 -> world y = 1.43)
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.50, 0);
  torso.add(headPivot);

  const neck = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.064, 0.11, 12), skinMat));
  neck.position.set(0, 0.04, 0);
  headPivot.add(neck);

  const head = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), skinMat));
  head.scale.set(0.94, 1.06, 0.98);
  head.position.set(0, 0.16, -0.005);
  headPivot.add(head);

  // Ears
  for (const side of [-1, 1]) {
    const ear = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), skinMat));
    ear.scale.set(0.6, 1.1, 0.85);
    ear.position.set(side * 0.114, 0.155, 0.005);
    headPivot.add(ear);
  }

  // Nose, eyes, eyebrows, subtle smile facing -Z
  const nose = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), skinMat));
  nose.scale.set(0.85, 1.05, 1.2);
  nose.position.set(0, 0.152, -0.122);
  headPivot.add(nose);

  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), eyeMat);
    eye.position.set(side * 0.042, 0.175, -0.112);
    headPivot.add(eye);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.01, 0.012), hairMat);
    brow.position.set(side * 0.042, 0.201, -0.112);
    brow.rotation.z = side * -0.08;
    headPivot.add(brow);
  }

  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.009, 0.01), new THREE.MeshStandardMaterial({ color: 0xa46c56, roughness: 0.78 }));
  mouth.position.set(0, 0.116, -0.114);
  headPivot.add(mouth);

  // Hair wrapping back & sides (tucked cleanly beneath the cap band)
  const hairBack = enableShadows(
    new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), hairMat)
  );
  hairBack.scale.set(0.96, 0.96, 0.96);
  hairBack.rotation.x = 1.06;
  hairBack.position.set(0, 0.154, 0.008);
  headPivot.add(hairBack);

  // Trekking cap (olive-khaki crown + ochre trim band + curved brim facing -Z)
  const capCrown = enableShadows(
    new THREE.Mesh(new THREE.SphereGeometry(0.138, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.54), capMat)
  );
  capCrown.scale.set(0.99, 0.92, 1.06);
  capCrown.position.set(0, 0.207, 0.004);
  capCrown.rotation.x = 0.02;
  headPivot.add(capCrown);

  const capBand = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.138, 0.139, 0.028, 16), capBandMat));
  capBand.scale.set(0.99, 1, 1.06);
  capBand.position.set(0, 0.209, 0.004);
  capBand.rotation.x = 0.02;
  headPivot.add(capBand);

  const capBrim = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.129, 0.016, 14, 1, false, Math.PI * 0.58, Math.PI * 0.84), capMat));
  capBrim.scale.set(1.02, 1, 1.48);
  capBrim.position.set(0, 0.199, -0.02);
  capBrim.rotation.x = 0.08;
  headPivot.add(capBrim);

  const capButton = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 6), capBandMat);
  capButton.position.set(0, 0.333, 0.006);
  headPivot.add(capButton);

  // Arms helper
  function buildArm(side) {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.235, 0.40, 0);
    torso.add(shoulder);

    const shoulderCap = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 10), yokeMat));
    shoulder.add(shoulderCap);

    const upperArm = enableShadows(new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.21, 6, 10), jacketMat));
    upperArm.position.set(0, -0.14, 0);
    shoulder.add(upperArm);

    const elbow = new THREE.Group();
    elbow.position.set(0, -0.26, 0);
    shoulder.add(elbow);

    const elbowJoint = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.054, 12, 10), jacketMat));
    elbow.add(elbowJoint);

    const forearm = enableShadows(new THREE.Mesh(new THREE.CapsuleGeometry(0.050, 0.18, 6, 10), jacketMat));
    forearm.position.set(0, -0.095, 0);
    elbow.add(forearm);

    const cuff = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.050, 0.045, 0.036, 10), yokeMat));
    cuff.position.set(0, -0.192, 0);
    elbow.add(cuff);

    const hand = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), skinMat));
    hand.scale.set(0.84, 1.12, 0.94);
    hand.position.set(0, -0.24, -0.004);
    elbow.add(hand);

    return { shoulder, elbow };
  }

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);

  // Legs helper (0.89 - 0.02 - 0.41 - 0.46 = 0.00 exact ground contact)
  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.105, -0.02, 0);
    pelvis.add(hip);

    const hipJoint = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), pantsMat));
    hip.add(hipJoint);

    const thigh = enableShadows(new THREE.Mesh(new THREE.CapsuleGeometry(0.074, 0.30, 6, 10), pantsMat));
    thigh.position.set(0, -0.21, 0);
    hip.add(thigh);

    const knee = new THREE.Group();
    knee.position.set(0, -0.41, 0);
    hip.add(knee);

    const kneeJoint = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), pantsMat));
    knee.add(kneeJoint);

    const kneePatch = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.08, 0.036), kneePatchMat));
    kneePatch.position.set(0, 0.012, -0.056);
    knee.add(kneePatch);

    const shin = enableShadows(new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.28, 6, 10), pantsMat));
    shin.position.set(0, -0.16, 0);
    knee.add(shin);

    // Boot cuff & rugged Pyrenean hiking boot (sole bottom strictly at y = -0.46)
    const bootCuff = enableShadows(new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.068, 0.048, 12), bootCuffMat));
    bootCuff.position.set(0, -0.322, 0.002);
    knee.add(bootCuff);

    const bootAnkle = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.10, 0.145), bootUpperMat));
    bootAnkle.position.set(0, -0.378, -0.008);
    knee.add(bootAnkle);

    const bootToe = enableShadows(new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 8), bootUpperMat));
    bootToe.scale.set(0.92, 0.72, 1.38);
    bootToe.position.set(0, -0.398, -0.092);
    knee.add(bootToe);

    const sole = enableShadows(new THREE.Mesh(new THREE.BoxGeometry(0.126, 0.04, 0.248), bootSoleMat));
    sole.position.set(0, -0.44, -0.05);
    knee.add(sole);

    return { hip, knee };
  }

  const leftLeg = buildLeg(-1);
  const rightLeg = buildLeg(1);

  // Animation state
  let smoothSpeed = 0;
  let sprintWeight = 0;
  let walkPhase = 0;
  let idleTime = 0;
  let airWeight = 0;
  const tmpQuat = new THREE.Quaternion();
  const tmpNormal = new THREE.Vector3(0, 1, 0);

  function setPose(x, groundY, z, charYaw, terrainNormal) {
    group.position.set(x, groundY + 0.014, z);
    bodyGroup.rotation.y = charYaw;
    if (terrainNormal) {
      tmpNormal.copy(terrainNormal).normalize();
      tmpQuat.setFromUnitVectors(UP, tmpNormal);
      shadowHolder.quaternion.copy(tmpQuat);
    } else {
      shadowHolder.quaternion.identity();
    }
  }

  function update(
    dt,
    {
      speed = 0,
      maxWalkSpeed = 5.6,
      isSprinting = false,
      jumpOffset = 0,
      jumpVel = 0,
      isGrounded = true,
      landImpact = 0,
    } = {}
  ) {
    const safeDt = Math.max(0, Math.min(0.1, dt));
    const speedBlend = 1 - Math.exp(-10 * safeDt);
    smoothSpeed += (speed - smoothSpeed) * speedBlend;

    const targetSprint = isSprinting || smoothSpeed > maxWalkSpeed * 1.15 ? 1 : 0;
    sprintWeight += (targetSprint - sprintWeight) * (1 - Math.exp(-8 * safeDt));

    const moveWeight = clamp(smoothSpeed / 1.2, 0, 1);

    // Keep shadowHolder anchored on the ground while bodyGroup rises during jumps
    const safeJumpOffset = Math.max(0, jumpOffset);
    bodyGroup.position.y = safeJumpOffset;
    const airHeightFactor = clamp(safeJumpOffset / 1.35, 0, 1);
    shadowDisc.scale.setScalar(lerp(1.0, 0.70, airHeightFactor));
    shadowMat.opacity = lerp(1.0, 0.32, airHeightFactor);

    const airRate = isGrounded ? 14 : 18;
    airWeight += ((isGrounded ? 0 : 1) - airWeight) * (1 - Math.exp(-airRate * safeDt));

    // Distance-driven stride phase prevents foot skating when blocked or air-pedaling
    walkPhase += smoothSpeed * safeDt * 1.48 * (1 - airWeight);
    idleTime += safeDt;

    const crouch = clamp(landImpact, 0, 1) * (1 - airWeight);

    // Grounded walk/idle pose + landing absorption crouch (hip +0.42, knee -0.84, pelvis -0.076)
    const hipAmp = lerp(0.56, 0.92, sprintWeight) * moveWeight;
    const kneeAmp = lerp(0.58, 1.05, sprintWeight) * moveWeight;

    const groundLeftHip = Math.sin(walkPhase) * hipAmp + 0.42 * crouch;
    const groundRightHip = Math.sin(walkPhase + Math.PI) * hipAmp + 0.42 * crouch;

    const groundLeftKnee = -(Math.max(0, Math.cos(walkPhase)) * kneeAmp + 0.06 * moveWeight) - 0.84 * crouch;
    const groundRightKnee = -(Math.max(0, Math.cos(walkPhase + Math.PI)) * kneeAmp + 0.06 * moveWeight) - 0.84 * crouch;

    const armAmp = lerp(0.44, 0.80, sprintWeight) * moveWeight;
    const groundLeftArmX = Math.sin(walkPhase + Math.PI) * armAmp;
    const groundRightArmX = Math.sin(walkPhase) * armAmp;

    const groundLeftArmZ = -0.075 - 0.03 * sprintWeight * moveWeight - 0.10 * crouch;
    const groundRightArmZ = 0.075 + 0.03 * sprintWeight * moveWeight + 0.10 * crouch;

    const elbowSwingAmp = lerp(0.32, 0.68, sprintWeight);
    const groundLeftElbowX = 0.14 + (0.14 + Math.max(0, Math.sin(walkPhase + Math.PI)) * elbowSwingAmp) * moveWeight;
    const groundRightElbowX = 0.14 + (0.14 + Math.max(0, Math.sin(walkPhase)) * elbowSwingAmp) * moveWeight;

    const strideBob = (Math.abs(Math.cos(walkPhase)) * 0.032 - 0.018) * moveWeight;
    const breathBob = Math.sin(idleTime * 2.1) * 0.008 * (1 - moveWeight);
    const groundPelvisY = PELVIS_BASE_Y + strideBob - 0.076 * crouch;
    const groundPelvisRoll = Math.cos(walkPhase) * 0.032 * moveWeight;

    const groundLean = -lerp(0.06, 0.16, sprintWeight) * moveWeight - 0.12 * crouch;
    const groundTorsoTwist = Math.sin(walkPhase) * 0.09 * moveWeight;

    // Airborne jump pose
    const riseNorm = clamp(jumpVel / 8.4, -1, 1);
    const riseT = clamp((riseNorm + 0.5) / 1.5, 0, 1);
    const strideBias = clamp(smoothSpeed / 3.0, 0, 1);
    const leadSign = Math.sin(walkPhase) >= 0 ? 1 : -1;

    const airBaseHip = lerp(0.32, 0.62, riseT);
    const airLeftHip = airBaseHip + leadSign * 0.24 * strideBias;
    const airRightHip = airBaseHip - leadSign * 0.24 * strideBias;

    const airBaseKnee = lerp(-0.48, -1.06, riseT);
    const airLeftKnee = airBaseKnee - (leadSign > 0 ? 0.14 : 0) * strideBias;
    const airRightKnee = airBaseKnee - (leadSign < 0 ? 0.14 : 0) * strideBias;

    const airBaseArmX = lerp(0.45, 0.92, clamp((riseNorm + 0.6) / 1.6, 0, 1));
    const airLeftArmX = airBaseArmX - leadSign * 0.24 * strideBias;
    const airRightArmX = airBaseArmX + leadSign * 0.24 * strideBias;
    const airArmSpread = 0.34 + 0.14 * Math.max(0, riseNorm);
    const airElbowX = lerp(0.55, 0.88, riseT);

    const airPelvisY = PELVIS_BASE_Y + 0.03 * Math.max(0, riseNorm);
    const airPelvisRoll = leadSign * 0.03 * strideBias;
    const airTorsoLean = -0.13 - 0.08 * strideBias;
    const airTorsoTwist = leadSign * 0.08 * strideBias;

    // Blend joints smoothly between grounded (+crouch) and airborne pose
    leftLeg.hip.rotation.x = lerp(groundLeftHip, airLeftHip, airWeight);
    rightLeg.hip.rotation.x = lerp(groundRightHip, airRightHip, airWeight);
    leftLeg.knee.rotation.x = lerp(groundLeftKnee, airLeftKnee, airWeight);
    rightLeg.knee.rotation.x = lerp(groundRightKnee, airRightKnee, airWeight);

    leftArm.shoulder.rotation.x = lerp(groundLeftArmX, airLeftArmX, airWeight);
    rightArm.shoulder.rotation.x = lerp(groundRightArmX, airRightArmX, airWeight);
    leftArm.shoulder.rotation.z = lerp(groundLeftArmZ, -airArmSpread, airWeight);
    rightArm.shoulder.rotation.z = lerp(groundRightArmZ, airArmSpread, airWeight);
    leftArm.elbow.rotation.x = lerp(groundLeftElbowX, airElbowX, airWeight);
    rightArm.elbow.rotation.x = lerp(groundRightElbowX, airElbowX, airWeight);

    pelvis.position.y = lerp(groundPelvisY, airPelvisY, airWeight);
    pelvis.rotation.z = lerp(groundPelvisRoll, airPelvisRoll, airWeight);

    torso.position.y = 0.04 + breathBob * (1 - airWeight);
    torso.rotation.x = lerp(groundLean, airTorsoLean, airWeight);
    torso.rotation.y = lerp(groundTorsoTwist, airTorsoTwist, airWeight);

    // Stabilize head against final torso lean/twist + gentle idle glance
    const idleGlance = Math.sin(idleTime * 0.65) * 0.06 * (1 - moveWeight);
    headPivot.rotation.x =
      -torso.rotation.x * 0.72 + Math.sin(idleTime * 1.1) * 0.015 * (1 - moveWeight) * (1 - airWeight);
    headPivot.rotation.y = -torso.rotation.y * 0.65 + idleGlance * (1 - airWeight);
  }

  function setVisible(visible) {
    group.visible = visible;
  }

  return {
    group,
    setPose,
    update,
    setVisible,
  };
}
