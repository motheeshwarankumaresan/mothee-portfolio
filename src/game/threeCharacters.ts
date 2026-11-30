import * as THREE from 'three';
import type { CyberThemeOption } from '../data/themes';
import { createInformantSignTexture } from './threeTextures';
import type {
  CompanionState,
  EnemyUnit,
  PlayerState,
  StreetInformant,
  TrafficVehicle,
} from './worldEngine';

export interface OperatorRig {
  root: THREE.Group;
  bodyPivot: THREE.Group;
  leftLegPivot: THREE.Group;
  rightLegPivot: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  headPivot: THREE.Group;
  wristEmitter: THREE.Group;
  railgunGroup: THREE.Group;
  cloakDome: THREE.Mesh;
  cloakMat: THREE.MeshBasicMaterial;
  visorMat: THREE.MeshStandardMaterial;
  coreMat: THREE.MeshStandardMaterial;
  railAccentMat: THREE.MeshStandardMaterial;
  armorMat: THREE.MeshStandardMaterial;
  jacketMat: THREE.MeshStandardMaterial;
  dashAuraMesh: THREE.Mesh;
  dashAuraMat: THREE.MeshBasicMaterial;
  recoilTimer: number;
  setTheme: (colors: CyberThemeOption['canvasColors']) => void;
}

export interface CompanionRig {
  root: THREE.Group;
  hoverGroup: THREE.Group;
  outerRing: THREE.Mesh;
  innerRing: THREE.Mesh;
  guideChevron: THREE.Group;
  eyeMat: THREE.MeshStandardMaterial;
  ringMat: THREE.MeshStandardMaterial;
  setTheme: (colors: CyberThemeOption['canvasColors']) => void;
}

export interface InformantRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  kioskScreenMat: THREE.MeshStandardMaterial;
  sprite: THREE.Sprite;
  spriteMat: THREE.SpriteMaterial;
  lastActivated: boolean;
  lastNear: boolean;
  lastColor: string;
  setTheme: (colors: CyberThemeOption['canvasColors']) => void;
}

export interface CyberVehicleRig {
  root: THREE.Group;
  chassisMat: THREE.MeshStandardMaterial;
  neonMat: THREE.MeshBasicMaterial;
  wheels: THREE.Mesh[];
  setTheme: (colors: CyberThemeOption['canvasColors'], hueVariant: TrafficVehicle['hueVariant']) => void;
}

export interface EnemyRig {
  root: THREE.Group;
  kind: EnemyUnit['kind'];
  bodyGroup: THREE.Group;
  headGroup?: THREE.Group;
  leftLegPivot?: THREE.Group;
  rightLegPivot?: THREE.Group;
  leftArmPivot?: THREE.Group;
  rightArmPivot?: THREE.Group;
  rotors?: THREE.Mesh[];
  radarDish?: THREE.Group;
  scanCone?: THREE.Mesh;
  scanConeMat?: THREE.MeshBasicMaterial;
  telegraphRing?: THREE.Mesh;
  telegraphRingMat?: THREE.MeshBasicMaterial;
  armorMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
  setTheme: (colors: CyberThemeOption['canvasColors']) => void;
}

function createContactShadow(
  shadowTex: THREE.Texture,
  radius: number,
  radiusZ?: number
): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(
    radius * 2,
    (radiusZ ?? radius) * 2
  );
  const mat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.74,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.03;
  return mesh;
}

/**
 * MOTHEE Red Team Operator (Player) — Rounded articulated tactical character + swappable 3D equipment.
 */
export function createOperatorRig(
  colors: CyberThemeOption['canvasColors'],
  shadowTex: THREE.Texture
): OperatorRig {
  const root = new THREE.Group();
  root.add(createContactShadow(shadowTex, 1.45));

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const armorMat = new THREE.MeshStandardMaterial({
    color: 0x334766,
    roughness: 0.36,
    metalness: 0.68,
    transparent: true,
    opacity: 1,
  });
  const jacketMat = new THREE.MeshStandardMaterial({
    color: 0x162133,
    roughness: 0.76,
    metalness: 0.16,
    transparent: true,
    opacity: 1,
  });
  const bootMat = new THREE.MeshStandardMaterial({
    color: 0x0b101b,
    roughness: 0.58,
    metalness: 0.4,
    transparent: true,
    opacity: 1,
  });
  const gunmetalMat = new THREE.MeshStandardMaterial({
    color: 0x1f2937,
    roughness: 0.32,
    metalness: 0.85,
  });
  const coreMat = new THREE.MeshStandardMaterial({
    color: colors.primary,
    emissive: colors.primary,
    emissiveIntensity: 1.9,
    roughness: 0.28,
    metalness: 0.25,
  });
  const railAccentMat = new THREE.MeshStandardMaterial({
    color: colors.secondary,
    emissive: colors.secondary,
    emissiveIntensity: 2.2,
    roughness: 0.25,
    metalness: 0.4,
  });
  const visorMat = new THREE.MeshStandardMaterial({
    color: colors.secondary,
    emissive: colors.secondary,
    emissiveIntensity: 2.1,
    roughness: 0.25,
    metalness: 0.4,
  });

  // Articulated Rounded Legs (thigh, knee sphere joint, tapered shin, treaded boot)
  const buildLeg = (xOffset: number): THREE.Group => {
    const hip = new THREE.Group();
    hip.position.set(xOffset, 1.08, 0);

    const hipJoint = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 10, 10),
      armorMat
    );
    hip.add(hipJoint);

    const thigh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.14, 0.46, 10),
      jacketMat
    );
    thigh.position.y = -0.25;
    thigh.castShadow = true;
    hip.add(thigh);

    const knee = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 10, 10),
      armorMat
    );
    knee.position.set(0, -0.5, 0.03);
    knee.castShadow = true;
    hip.add(knee);

    const shin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.115, 0.4, 10),
      armorMat
    );
    shin.position.y = -0.73;
    shin.castShadow = true;
    hip.add(shin);

    const boot = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.2, 0.46),
      bootMat
    );
    boot.position.set(0, -0.97, 0.08);
    boot.castShadow = true;
    hip.add(boot);

    return hip;
  };

  const leftLegPivot = buildLeg(-0.25);
  const rightLegPivot = buildLeg(0.25);
  bodyPivot.add(leftLegPivot, rightLegPivot);

  // Pelvis + Tactical Utility Belt with Pouches
  const pelvis = new THREE.Mesh(
    new THREE.CylinderGeometry(0.38, 0.34, 0.3, 10),
    armorMat
  );
  pelvis.position.y = 1.15;
  pelvis.scale.set(1.15, 1, 0.72);
  pelvis.castShadow = true;
  bodyPivot.add(pelvis);

  const beltBuckle = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.14, 0.1),
    coreMat
  );
  beltBuckle.position.set(0, 1.24, 0.28);
  bodyPivot.add(beltBuckle);

  for (const px of [-0.4, 0.4]) {
    const pouch = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.22, 0.26),
      bootMat
    );
    pouch.position.set(px, 1.18, 0.04);
    bodyPivot.add(pouch);
  }

  // Tapered Cyber Trench Jacket Torso + Tactical Chest Rig
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.36, 0.92, 10),
    jacketMat
  );
  torso.position.y = 1.72;
  torso.scale.set(1.12, 1, 0.72);
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Coat tails flanking hips
  const coatTail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.48, 0.44, 10, 1, true, Math.PI * 0.65, Math.PI * 0.7),
    jacketMat
  );
  coatTail.position.y = 1.1;
  coatTail.scale.set(1.1, 1, 0.75);
  bodyPivot.add(coatTail);

  // Chest Plate & Glowing Reactor Core
  const chestPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.78, 0.56, 0.56),
    armorMat
  );
  chestPlate.position.set(0, 1.84, 0.04);
  chestPlate.castShadow = true;
  bodyPivot.add(chestPlate);

  const chestCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.14, 0),
    coreMat
  );
  chestCore.position.set(0, 1.86, 0.33);
  chestCore.scale.set(1, 1.25, 0.55);
  bodyPivot.add(chestCore);

  // Spine Cyber-Deck Pack + Glowing Conduit Bar
  const pack = new THREE.Mesh(
    new THREE.BoxGeometry(0.5, 0.68, 0.24),
    armorMat
  );
  pack.position.set(0, 1.82, -0.34);
  pack.castShadow = true;
  bodyPivot.add(pack);

  const spineBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.52, 0.08),
    coreMat
  );
  spineBar.position.set(0, 1.82, -0.47);
  bodyPivot.add(spineBar);

  // Articulated Rounded Arms
  const buildArm = (xOffset: number): THREE.Group => {
    const shoulder = new THREE.Group();
    shoulder.position.set(xOffset, 2.08, 0);

    const pauldron = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 10, 10),
      armorMat
    );
    pauldron.scale.set(1.05, 0.82, 1.05);
    pauldron.castShadow = true;
    shoulder.add(pauldron);

    const pauldronTrim = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.032, 6, 14, Math.PI),
      coreMat
    );
    pauldronTrim.rotation.y = Math.PI / 2;
    pauldronTrim.position.y = 0.04;
    shoulder.add(pauldronTrim);

    const upperArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.125, 0.11, 0.4, 8),
      jacketMat
    );
    upperArm.position.y = -0.24;
    upperArm.castShadow = true;
    shoulder.add(upperArm);

    const elbow = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      armorMat
    );
    elbow.position.y = -0.45;
    shoulder.add(elbow);

    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.1, 0.38, 8),
      armorMat
    );
    forearm.position.set(0, -0.62, 0.09);
    forearm.rotation.x = -0.42;
    forearm.castShadow = true;
    shoulder.add(forearm);

    const glove = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 8),
      bootMat
    );
    glove.position.set(0, -0.78, 0.19);
    shoulder.add(glove);

    return shoulder;
  };

  const leftArmPivot = buildArm(-0.62);
  const rightArmPivot = buildArm(0.62);
  bodyPivot.add(leftArmPivot, rightArmPivot);

  // Equipment 1: Wrist Exploit Emitter (attached to right forearm)
  const wristEmitter = new THREE.Group();
  wristEmitter.position.set(0.02, -0.72, 0.24);
  wristEmitter.rotation.x = -0.42;
  const emitterHousing = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.13, 0.34),
    coreMat
  );
  wristEmitter.add(emitterHousing);
  rightArmPivot.add(wristEmitter);

  // Equipment 2: Railbreaker Heavy Plasma Rifle (visible when slot 2 equipped)
  const railgunGroup = new THREE.Group();
  railgunGroup.position.set(-0.04, -0.74, 0.36);
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.22, 0.95),
    gunmetalMat
  );
  receiver.castShadow = true;
  railgunGroup.add(receiver);

  const upperRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.06, 1.35),
    armorMat
  );
  upperRail.position.set(0, 0.12, 0.35);
  railgunGroup.add(upperRail);

  const plasmaCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.08, 1.1),
    railAccentMat
  );
  plasmaCore.position.set(0, 0.04, 0.36);
  railgunGroup.add(plasmaCore);

  const scope = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.28, 8),
    gunmetalMat
  );
  scope.rotation.x = Math.PI / 2;
  scope.position.set(0, 0.2, 0.05);
  railgunGroup.add(scope);

  railgunGroup.visible = false;
  rightArmPivot.add(railgunGroup);

  // Head Pivot: Sculpted Hood Collar + Rounded Cyber Helmet + Panoramic Curved Visor + Headset
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 2.32, 0);
  bodyPivot.add(headPivot);

  const hoodCowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.45, 0.32, 10),
    jacketMat
  );
  hoodCowl.position.y = -0.02;
  hoodCowl.castShadow = true;
  headPivot.add(hoodCowl);

  const helm = new THREE.Mesh(
    new THREE.SphereGeometry(0.33, 12, 10),
    armorMat
  );
  helm.position.y = 0.26;
  helm.scale.set(0.95, 1.05, 1.05);
  helm.castShadow = true;
  headPivot.add(helm);

  // Curved Panoramic Visor Wrap
  const visor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.325, 0.325, 0.13, 12, 1, false, -0.95, 1.9),
    visorMat
  );
  visor.position.set(0, 0.27, 0.03);
  headPivot.add(visor);

  const earPod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.08, 8),
    coreMat
  );
  earPod.rotation.z = Math.PI / 2;
  earPod.position.set(-0.32, 0.26, -0.02);
  headPivot.add(earPod);

  const antenna = new THREE.Mesh(
    new THREE.CylinderGeometry(0.02, 0.03, 0.42, 6),
    coreMat
  );
  antenna.position.set(-0.32, 0.5, -0.06);
  headPivot.add(antenna);

  // Dash Holoshield Ring
  const dashAuraMat = new THREE.MeshBasicMaterial({
    color: colors.secondary,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
  });
  const dashAuraMesh = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.06, 8, 28),
    dashAuraMat
  );
  dashAuraMesh.rotation.x = Math.PI / 2;
  dashAuraMesh.position.y = 1.25;
  root.add(dashAuraMesh);

  // Stealth Cloak Hologram Dome
  const cloakMat = new THREE.MeshBasicMaterial({
    color: colors.primary,
    transparent: true,
    opacity: 0,
    wireframe: true,
  });
  const cloakDome = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.35, 1),
    cloakMat
  );
  cloakDome.position.y = 1.45;
  cloakDome.visible = false;
  root.add(cloakDome);

  return {
    root,
    bodyPivot,
    leftLegPivot,
    rightLegPivot,
    leftArmPivot,
    rightArmPivot,
    headPivot,
    wristEmitter,
    railgunGroup,
    cloakDome,
    cloakMat,
    visorMat,
    coreMat,
    railAccentMat,
    armorMat,
    jacketMat,
    dashAuraMesh,
    dashAuraMat,
    recoilTimer: 0,
    setTheme: (next) => {
      coreMat.color.set(next.primary);
      coreMat.emissive.set(next.primary);
      visorMat.color.set(next.secondary);
      visorMat.emissive.set(next.secondary);
      railAccentMat.color.set(next.secondary);
      railAccentMat.emissive.set(next.secondary);
      dashAuraMat.color.set(next.secondary);
      cloakMat.color.set(next.primary);
    },
  };
}

export function animateOperatorRig(
  rig: OperatorRig,
  player: PlayerState,
  dt: number,
  elapsed: number
) {
  rig.root.position.set((player.x - 1100) * 0.1, 0, (player.y - 750) * 0.1);
  rig.root.rotation.y = Math.PI / 2 - player.facingAngle;

  // Equipment Model Switching
  const isRailgun = player.activeEquipment === 'railgun';
  const isCloaked = player.cloakTimer > 0;
  rig.wristEmitter.visible = !isRailgun;
  rig.railgunGroup.visible = isRailgun;

  const speed = Math.hypot(player.vx, player.vy);
  const movingFactor = Math.min(1, speed / 260);

  const swing = Math.sin(player.gaitPhase) * 0.68 * movingFactor;
  rig.leftLegPivot.rotation.x = swing;
  rig.rightLegPivot.rotation.x = -swing;

  rig.recoilTimer = Math.max(0, rig.recoilTimer - dt);
  rig.leftArmPivot.rotation.x = isRailgun ? -0.45 : -swing * 0.85;
  if (rig.recoilTimer > 0) {
    rig.rightArmPivot.rotation.x = -1.35;
  } else if (isRailgun) {
    rig.rightArmPivot.rotation.x = -0.82;
  } else {
    rig.rightArmPivot.rotation.x = swing * 0.85;
  }

  const bob =
    movingFactor > 0.1
      ? Math.abs(Math.sin(player.gaitPhase)) * 0.14
      : Math.sin(elapsed * 2.5) * 0.04;
  rig.bodyPivot.position.y = bob;
  rig.bodyPivot.rotation.x = player.dashTimer > 0 ? 0.34 : movingFactor * 0.1;

  // Stealth Cloak translucent shader feel
  const targetOpacity = isCloaked ? 0.42 : 1;
  rig.armorMat.opacity = targetOpacity;
  rig.jacketMat.opacity = targetOpacity;
  rig.cloakDome.visible = isCloaked;
  if (isCloaked) {
    rig.cloakMat.opacity = 0.25 + Math.sin(elapsed * 12) * 0.08;
    rig.cloakDome.rotation.y += dt * 1.8;
  }

  if (player.hitFlashTimer > 0) {
    rig.armorMat.emissive.setHex(0xffffff);
    rig.armorMat.emissiveIntensity = 1.6;
    rig.jacketMat.emissive.setHex(0xffffff);
    rig.jacketMat.emissiveIntensity = 1.2;
  } else {
    rig.armorMat.emissive.setHex(0x000000);
    rig.armorMat.emissiveIntensity = 0;
    rig.jacketMat.emissive.setHex(0x000000);
    rig.jacketMat.emissiveIntensity = 0;
  }

  if (player.dashTimer > 0) {
    rig.dashAuraMat.opacity = 0.72;
    rig.dashAuraMesh.scale.setScalar(1.1 + Math.sin(elapsed * 30) * 0.08);
  } else {
    rig.dashAuraMat.opacity = 0;
  }
}

/**
 * CIPHER-0X Mentor Companion Drone — Gyroscopic orb + 2 gimbal rings + guidance arrow.
 */
export function createCompanionRig(
  colors: CyberThemeOption['canvasColors'],
  shadowTex: THREE.Texture
): CompanionRig {
  const root = new THREE.Group();
  root.add(createContactShadow(shadowTex, 0.85));

  const hoverGroup = new THREE.Group();
  hoverGroup.position.y = 2.6;
  root.add(hoverGroup);

  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x162033,
    roughness: 0.35,
    metalness: 0.75,
  });
  const eyeMat = new THREE.MeshStandardMaterial({
    color: colors.primary,
    emissive: colors.primary,
    emissiveIntensity: 2.2,
    roughness: 0.25,
    metalness: 0.2,
  });
  const ringMat = new THREE.MeshStandardMaterial({
    color: colors.secondary,
    emissive: colors.secondary,
    emissiveIntensity: 1.4,
    roughness: 0.3,
    metalness: 0.8,
  });

  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 1),
    shellMat
  );
  core.castShadow = true;
  hoverGroup.add(core);

  const lens = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 12, 12),
    eyeMat
  );
  lens.position.set(0, 0, 0.36);
  hoverGroup.add(lens);

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.66, 0.045, 8, 28),
    ringMat
  );
  outerRing.rotation.x = Math.PI / 3;
  hoverGroup.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.54, 0.035, 8, 24),
    eyeMat
  );
  innerRing.rotation.y = Math.PI / 4;
  hoverGroup.add(innerRing);

  const guideChevron = new THREE.Group();
  const pointerCone = new THREE.Mesh(
    new THREE.ConeGeometry(0.16, 0.44, 4),
    ringMat
  );
  pointerCone.rotation.x = Math.PI / 2;
  pointerCone.position.set(0, 0, 1.05);
  guideChevron.add(pointerCone);
  hoverGroup.add(guideChevron);

  return {
    root,
    hoverGroup,
    outerRing,
    innerRing,
    guideChevron,
    eyeMat,
    ringMat,
    setTheme: (next) => {
      eyeMat.color.set(next.primary);
      eyeMat.emissive.set(next.primary);
      ringMat.color.set(next.secondary);
      ringMat.emissive.set(next.secondary);
    },
  };
}

export function animateCompanionRig(
  rig: CompanionRig,
  companion: CompanionState,
  dt: number
) {
  rig.root.position.set(
    (companion.x - 1100) * 0.1,
    0,
    (companion.y - 750) * 0.1
  );
  rig.hoverGroup.position.y = 2.55 + Math.sin(companion.hoverPhase) * 0.28;
  rig.outerRing.rotation.z += dt * 2.1;
  rig.outerRing.rotation.y += dt * 1.1;
  rig.innerRing.rotation.x -= dt * 2.8;
  rig.guideChevron.rotation.y = Math.PI / 2 - companion.guideAngle;
}

/**
 * Street Informant NPC + Interactive Cyber Kiosk Terminal
 */
export function createInformantRig(
  informant: StreetInformant,
  colors: CyberThemeOption['canvasColors'],
  shadowTex: THREE.Texture
): InformantRig {
  const root = new THREE.Group();
  root.position.set((informant.x - 1100) * 0.1, 0, (informant.y - 750) * 0.1);
  root.add(createContactShadow(shadowTex, 1.3));

  const cloakMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.78,
    metalness: 0.15,
  });
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.45,
    metalness: 0.72,
  });
  const kioskScreenMat = new THREE.MeshStandardMaterial({
    color: colors.primary,
    emissive: colors.primary,
    emissiveIntensity: 1.6,
    roughness: 0.25,
    metalness: 0.2,
  });

  // Standing Kiosk Terminal beside Informant
  const kioskBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.52, 1.35, 6),
    metalMat
  );
  kioskBase.position.set(-0.9, 0.675, 0);
  kioskBase.castShadow = true;
  root.add(kioskBase);

  const kioskScreen = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.56, 0.1),
    kioskScreenMat
  );
  kioskScreen.position.set(-0.9, 1.62, 0.08);
  kioskScreen.rotation.x = -0.25;
  root.add(kioskScreen);

  // Hooded Broker NPC
  const bodyGroup = new THREE.Group();
  bodyGroup.position.set(0.35, 0, 0);
  root.add(bodyGroup);

  const legs = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 1.0, 8),
    metalMat
  );
  legs.position.y = 0.5;
  legs.castShadow = true;
  bodyGroup.add(legs);

  const coat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.42, 1.05, 8),
    cloakMat
  );
  coat.position.y = 1.45;
  coat.castShadow = true;
  bodyGroup.add(coat);

  const headGroup = new THREE.Group();
  headGroup.position.y = 2.15;
  bodyGroup.add(headGroup);

  const hood = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 10, 10),
    cloakMat
  );
  hood.castShadow = true;
  headGroup.add(hood);

  const eyeSlit = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.08, 0.14),
    kioskScreenMat
  );
  eyeSlit.position.set(0, 0, 0.22);
  headGroup.add(eyeSlit);

  const tex = createInformantSignTexture(
    informant.name,
    informant.role,
    colors.primary,
    informant.activated,
    false
  );
  const spriteMat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: true,
  });
  const sprite = new THREE.Sprite(spriteMat);
  sprite.position.set(0, 3.6, 0);
  sprite.scale.set(5.4, 1.55, 1);
  root.add(sprite);

  return {
    root,
    bodyGroup,
    headGroup,
    kioskScreenMat,
    sprite,
    spriteMat,
    lastActivated: informant.activated,
    lastNear: false,
    lastColor: colors.primary,
    setTheme: (next) => {
      const hex = informant.activated ? next.secondary : next.primary;
      kioskScreenMat.color.set(hex);
      kioskScreenMat.emissive.set(hex);
    },
  };
}

export function animateInformantRig(
  rig: InformantRig,
  informant: StreetInformant,
  isNear: boolean,
  colors: CyberThemeOption['canvasColors'],
  elapsed: number
) {
  rig.bodyGroup.position.y = Math.sin(elapsed * 2.2 + informant.x) * 0.04;
  rig.headGroup.rotation.y = Math.sin(elapsed * 1.1 + informant.y) * 0.35;

  const targetColor = informant.activated ? colors.secondary : colors.primary;
  if (
    rig.lastActivated !== informant.activated ||
    rig.lastNear !== isNear ||
    rig.lastColor !== targetColor
  ) {
    rig.kioskScreenMat.color.set(targetColor);
    rig.kioskScreenMat.emissive.set(targetColor);
    const oldTex = rig.spriteMat.map;
    rig.spriteMat.map = createInformantSignTexture(
      informant.name,
      informant.role,
      targetColor,
      informant.activated,
      isNear
    );
    rig.spriteMat.needsUpdate = true;
    oldTex?.dispose();

    rig.lastActivated = informant.activated;
    rig.lastNear = isNear;
    rig.lastColor = targetColor;
  }
}

/**
 * Autonomous Cyber Cruiser Vehicle (GTA-style City Street Traffic)
 */
export function createCyberVehicleRig(
  vehicle: TrafficVehicle,
  colors: CyberThemeOption['canvasColors'],
  shadowTex: THREE.Texture
): CyberVehicleRig {
  const root = new THREE.Group();
  root.add(createContactShadow(shadowTex, 1.55, 2.75));

  const bodyHue =
    vehicle.hueVariant === 'primary'
      ? 0x1e293b
      : vehicle.hueVariant === 'secondary'
        ? 0x262135
        : 0x334155;
  const accentHex =
    vehicle.hueVariant === 'secondary' ? colors.secondary : colors.primary;

  const chassisMat = new THREE.MeshStandardMaterial({
    color: bodyHue,
    roughness: 0.28,
    metalness: 0.82,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x09111e,
    roughness: 0.18,
    metalness: 0.6,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0f1218,
    roughness: 0.86,
    metalness: 0.1,
  });
  const neonMat = new THREE.MeshBasicMaterial({
    color: accentHex,
  });
  const tailMat = new THREE.MeshBasicMaterial({
    color: 0xf43f5e,
  });

  // Lower Aerodynamic Body
  const lowerHull = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.62, 4.4),
    chassisMat
  );
  lowerHull.position.y = 0.56;
  lowerHull.castShadow = true;
  root.add(lowerHull);

  // Sloped Glass Cabin
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 0.52, 2.15),
    glassMat
  );
  cabin.position.set(0, 1.08, -0.15);
  cabin.castShadow = true;
  root.add(cabin);

  // Neon Underglow Strip & Headlight/Taillight Bars
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(2.14, 0.08, 4.44),
    neonMat
  );
  trim.position.y = 0.34;
  root.add(trim);

  const headlights = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.12, 0.08),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
  );
  headlights.position.set(0, 0.56, 2.21);
  root.add(headlights);

  const taillights = new THREE.Mesh(
    new THREE.BoxGeometry(1.85, 0.12, 0.08),
    tailMat
  );
  taillights.position.set(0, 0.62, -2.21);
  root.add(taillights);

  // 4 Wheels
  const wheels: THREE.Mesh[] = [];
  const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelPos: Array<[number, number]> = [
    [-1.02, 1.35],
    [1.02, 1.35],
    [-1.02, -1.35],
    [1.02, -1.35],
  ];
  for (const [wx, wz] of wheelPos) {
    const w = new THREE.Mesh(wheelGeo, tireMat);
    w.position.set(wx, 0.36, wz);
    w.castShadow = true;
    root.add(w);
    wheels.push(w);
  }

  return {
    root,
    chassisMat,
    neonMat,
    wheels,
    setTheme: (next, variant) => {
      neonMat.color.set(
        variant === 'secondary' ? next.secondary : next.primary
      );
    },
  };
}

export function animateCyberVehicleRig(
  rig: CyberVehicleRig,
  vehicle: TrafficVehicle,
  dt: number
) {
  rig.root.position.set(
    (vehicle.x - 1100) * 0.1,
    0,
    (vehicle.y - 750) * 0.1
  );
  rig.root.rotation.y = Math.PI / 2 - vehicle.facingAngle;
  for (const w of rig.wheels) {
    w.rotation.x += dt * 10;
  }
}

/**
 * Enemy Composite 3D Rigs
 */
export function createEnemyRig(
  kind: EnemyUnit['kind'],
  colors: CyberThemeOption['canvasColors'],
  shadowTex: THREE.Texture
): EnemyRig {
  const root = new THREE.Group();
  root.add(
    createContactShadow(
      shadowTex,
      kind === 'packet_turret' ? 2.1 : kind === 'firewall_hunter' ? 1.8 : 1.5
    )
  );

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const armorMat = new THREE.MeshStandardMaterial({
    color: 0x262138,
    roughness: 0.42,
    metalness: 0.72,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x101420,
    roughness: 0.55,
    metalness: 0.65,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: colors.danger,
    emissive: colors.danger,
    emissiveIntensity: 2.0,
    roughness: 0.28,
    metalness: 0.3,
  });

  const telegraphRingMat = new THREE.MeshBasicMaterial({
    color: colors.secondary,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const telegraphRadius = kind === 'packet_turret' ? 15.5 : 4.2;
  const telegraphRing = new THREE.Mesh(
    new THREE.RingGeometry(telegraphRadius - 0.35, telegraphRadius, 36),
    telegraphRingMat
  );
  telegraphRing.rotation.x = -Math.PI / 2;
  telegraphRing.position.y = 0.08;
  root.add(telegraphRing);

  if (kind === 'scanner_drone') {
    bodyGroup.position.y = 2.4;

    const hull = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 1.0, 0.52, 8),
      armorMat
    );
    hull.castShadow = true;
    bodyGroup.add(hull);

    const topCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.82, 0.24, 8),
      darkMetalMat
    );
    topCap.position.y = 0.36;
    bodyGroup.add(topCap);

    const eye = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 12, 12),
      accentMat
    );
    eye.position.set(0, -0.05, 0.85);
    bodyGroup.add(eye);

    const rotors: THREE.Mesh[] = [];
    const offsets: Array<[number, number]> = [
      [-1.15, -1.15],
      [1.15, -1.15],
      [-1.15, 1.15],
      [1.15, 1.15],
    ];
    for (const [ox, oz] of offsets) {
      const arm = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.12, 1.45),
        darkMetalMat
      );
      arm.position.set(ox * 0.55, 0.14, oz * 0.55);
      arm.rotation.y = Math.atan2(ox, oz);
      arm.castShadow = true;
      bodyGroup.add(arm);

      const pod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.2, 0.24, 8),
        armorMat
      );
      pod.position.set(ox, 0.2, oz);
      bodyGroup.add(pod);

      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 0.04, 0.16),
        accentMat
      );
      blade.position.set(ox, 0.36, oz);
      bodyGroup.add(blade);
      rotors.push(blade);
    }

    const scanConeMat = new THREE.MeshBasicMaterial({
      color: colors.danger,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const scanCone = new THREE.Mesh(
      new THREE.ConeGeometry(2.4, 2.5, 16, 1, true),
      scanConeMat
    );
    scanCone.position.set(0, -1.15, 1.2);
    scanCone.rotation.x = -0.38;
    bodyGroup.add(scanCone);

    return {
      root,
      kind,
      bodyGroup,
      rotors,
      scanCone,
      scanConeMat,
      telegraphRing,
      telegraphRingMat,
      armorMat,
      accentMat,
      setTheme: (next) => {
        accentMat.color.set(next.danger);
        accentMat.emissive.set(next.danger);
        scanConeMat.color.set(next.danger);
        telegraphRingMat.color.set(next.secondary);
      },
    };
  }

  if (kind === 'firewall_hunter') {
    const buildMechLeg = (xOff: number): THREE.Group => {
      const hip = new THREE.Group();
      hip.position.set(xOff, 1.35, 0);

      const thigh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.22, 0.65, 8),
        armorMat
      );
      thigh.position.y = -0.32;
      thigh.castShadow = true;
      hip.add(thigh);

      const shin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.25, 0.58, 8),
        darkMetalMat
      );
      shin.position.y = -0.88;
      shin.castShadow = true;
      hip.add(shin);

      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(0.58, 0.28, 0.78),
        armorMat
      );
      foot.position.set(0, -1.21, 0.08);
      foot.castShadow = true;
      hip.add(foot);

      return hip;
    };

    const leftLegPivot = buildMechLeg(-0.55);
    const rightLegPivot = buildMechLeg(0.55);
    bodyGroup.add(leftLegPivot, rightLegPivot);

    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.65, 1.35, 1.15),
      armorMat
    );
    chassis.position.y = 2.1;
    chassis.castShadow = true;
    bodyGroup.add(chassis);

    const hazardCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.24, 8),
      accentMat
    );
    hazardCore.rotation.x = Math.PI / 2;
    hazardCore.position.set(0, 2.05, 0.58);
    bodyGroup.add(hazardCore);

    const headBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.56, 0.85),
      darkMetalMat
    );
    headBlock.position.set(0, 3.05, 0.08);
    headBlock.castShadow = true;
    bodyGroup.add(headBlock);

    const visor = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.18, 0.16),
      accentMat
    );
    visor.position.set(0, 3.05, 0.5);
    bodyGroup.add(visor);

    const buildMechArm = (xOff: number): THREE.Group => {
      const shoulder = new THREE.Group();
      shoulder.position.set(xOff, 2.6, 0);

      const pauldron = new THREE.Mesh(
        new THREE.BoxGeometry(0.65, 0.55, 0.82),
        armorMat
      );
      pauldron.castShadow = true;
      shoulder.add(pauldron);

      const ram = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.95, 0.62),
        darkMetalMat
      );
      ram.position.set(0, -0.72, 0.2);
      ram.castShadow = true;
      shoulder.add(ram);

      const tip = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.22, 0.35),
        accentMat
      );
      tip.position.set(0, -1.12, 0.42);
      shoulder.add(tip);

      return shoulder;
    };

    const leftArmPivot = buildMechArm(-1.12);
    const rightArmPivot = buildMechArm(1.12);
    bodyGroup.add(leftArmPivot, rightArmPivot);

    return {
      root,
      kind,
      bodyGroup,
      leftLegPivot,
      rightLegPivot,
      leftArmPivot,
      rightArmPivot,
      telegraphRing,
      telegraphRingMat,
      armorMat,
      accentMat,
      setTheme: (next) => {
        accentMat.color.set(next.danger);
        accentMat.emissive.set(next.danger);
        telegraphRingMat.color.set(next.secondary);
      },
    };
  }

  const basePlinth = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.85, 0.8, 6),
    armorMat
  );
  basePlinth.position.y = 0.4;
  basePlinth.castShadow = true;
  basePlinth.receiveShadow = true;
  bodyGroup.add(basePlinth);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.85, 0.95, 8),
    darkMetalMat
  );
  neck.position.y = 1.25;
  neck.castShadow = true;
  bodyGroup.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = 2.05;
  bodyGroup.add(headGroup);

  const turretHousing = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.92, 1.7),
    armorMat
  );
  turretHousing.castShadow = true;
  headGroup.add(turretHousing);

  for (const bx of [-0.42, 0.42]) {
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 1.45, 8),
      darkMetalMat
    );
    barrel.rotation.x = Math.PI / 2;
    barrel.position.set(bx, 0, 1.2);
    barrel.castShadow = true;
    headGroup.add(barrel);

    const muzzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.14, 8),
      accentMat
    );
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(bx, 0, 1.92);
    headGroup.add(muzzle);
  }

  const beacon = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.28, 0),
    accentMat
  );
  beacon.position.set(0, 0.78, -0.35);
  headGroup.add(beacon);

  const radarDish = new THREE.Group();
  radarDish.position.set(0.55, 0.65, -0.2);
  const dishBowl = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 0.28, 12),
    darkMetalMat
  );
  dishBowl.rotation.x = -Math.PI / 3;
  radarDish.add(dishBowl);
  headGroup.add(radarDish);

  return {
    root,
    kind,
    bodyGroup,
    headGroup,
    radarDish,
    telegraphRing,
    telegraphRingMat,
    armorMat,
    accentMat,
    setTheme: (next) => {
      accentMat.color.set(next.danger);
      accentMat.emissive.set(next.danger);
      telegraphRingMat.color.set(next.secondary);
    },
  };
}

export function animateEnemyRig(
  rig: EnemyRig,
  enemy: EnemyUnit,
  colors: CyberThemeOption['canvasColors'],
  dt: number,
  elapsed: number
) {
  rig.root.position.set((enemy.x - 1100) * 0.1, 0, (enemy.y - 750) * 0.1);

  const isOverloaded = enemy.overloadTimer > 0;
  const isStunned = enemy.stunTimer > 0;
  const isTelegraph = enemy.telegraphTimer > 0;
  const isFlashing = enemy.hitFlashTimer > 0;

  if (isFlashing) {
    rig.armorMat.emissive.setHex(0xffffff);
    rig.armorMat.emissiveIntensity = 1.6;
  } else {
    rig.armorMat.emissive.setHex(0x000000);
    rig.armorMat.emissiveIntensity = 0;
  }

  if (isOverloaded) {
    rig.accentMat.color.setHex(0x475569);
    rig.accentMat.emissive.setHex(0x1e293b);
    rig.accentMat.emissiveIntensity = 0.25;
  } else if (isStunned) {
    rig.accentMat.color.set(colors.primary);
    rig.accentMat.emissive.set(colors.primary);
    rig.accentMat.emissiveIntensity = 0.9;
  } else if (isTelegraph) {
    rig.accentMat.color.set(colors.secondary);
    rig.accentMat.emissive.set(colors.secondary);
    rig.accentMat.emissiveIntensity = 2.8;
  } else {
    rig.accentMat.color.set(colors.danger);
    rig.accentMat.emissive.set(colors.danger);
    rig.accentMat.emissiveIntensity = 1.9;
  }

  if (rig.telegraphRingMat && rig.telegraphRing) {
    if (isTelegraph) {
      rig.telegraphRingMat.opacity = 0.45 + Math.sin(elapsed * 26) * 0.25;
      rig.telegraphRing.scale.setScalar(
        0.85 + (1 - enemy.telegraphTimer / 0.6) * 0.2
      );
    } else {
      rig.telegraphRingMat.opacity = 0;
    }
  }

  const targetRotY = Math.PI / 2 - enemy.facingAngle;

  if (rig.kind === 'scanner_drone') {
    rig.root.rotation.y = targetRotY;
    if (isOverloaded) {
      rig.bodyGroup.position.y = 0.72;
      rig.bodyGroup.rotation.z = 0.42;
      rig.bodyGroup.rotation.x = 0.25;
    } else {
      rig.bodyGroup.position.y =
        2.35 + Math.sin(elapsed * 3.4 + enemy.homeX) * 0.22;
      rig.bodyGroup.rotation.z = isStunned ? Math.sin(elapsed * 28) * 0.16 : 0;
      rig.bodyGroup.rotation.x = isStunned ? 0 : 0.14;
      if (rig.rotors) {
        const spinSpeed = isStunned ? 4 : 26;
        for (let i = 0; i < rig.rotors.length; i++) {
          rig.rotors[i].rotation.y += dt * spinSpeed * (i % 2 === 0 ? 1 : -1);
        }
      }
    }
    if (rig.scanConeMat && rig.scanCone) {
      rig.scanCone.visible = !isOverloaded && !isStunned;
      rig.scanConeMat.opacity = 0.14;
    }
    return;
  }

  if (rig.kind === 'firewall_hunter') {
    rig.root.rotation.y = targetRotY;
    const speed = Math.hypot(enemy.vx, enemy.vy);
    const moveFactor =
      isOverloaded || isStunned ? 0 : Math.min(1, speed / 150);
    const gait = elapsed * 9.5;
    const swing = Math.sin(gait) * 0.55 * moveFactor;

    if (rig.leftLegPivot && rig.rightLegPivot) {
      rig.leftLegPivot.rotation.x = swing;
      rig.rightLegPivot.rotation.x = -swing;
    }
    if (rig.leftArmPivot && rig.rightArmPivot) {
      if (isTelegraph) {
        rig.leftArmPivot.rotation.x = -1.1;
        rig.rightArmPivot.rotation.x = -1.1;
      } else if (enemy.attackActiveTimer > 0) {
        rig.leftArmPivot.rotation.x = -0.35;
        rig.rightArmPivot.rotation.x = -0.35;
      } else {
        rig.leftArmPivot.rotation.x = -swing * 0.7;
        rig.rightArmPivot.rotation.x = swing * 0.7;
      }
    }

    if (isOverloaded) {
      rig.bodyGroup.rotation.x = 0.35;
      rig.bodyGroup.position.y = -0.25;
    } else if (isStunned) {
      rig.bodyGroup.rotation.x = 0.12;
      rig.bodyGroup.rotation.z = Math.sin(elapsed * 30) * 0.08;
      rig.bodyGroup.position.y = 0;
    } else {
      rig.bodyGroup.rotation.x =
        enemy.attackActiveTimer > 0 ? 0.28 : moveFactor * 0.08;
      rig.bodyGroup.rotation.z = 0;
      rig.bodyGroup.position.y = Math.abs(Math.sin(gait)) * 0.1 * moveFactor;
    }
    return;
  }

  if (rig.headGroup) {
    rig.headGroup.rotation.y = isOverloaded
      ? rig.headGroup.rotation.y
      : targetRotY;
    rig.headGroup.rotation.x = isOverloaded ? 0.38 : 0;
  }
  if (rig.radarDish && !isOverloaded && !isStunned) {
    rig.radarDish.rotation.y += dt * 2.4;
  }
}
