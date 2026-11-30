import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  getThemeCanvasColors,
  type CyberThemeId,
  type CyberThemeOption,
} from '../data/themes';
import {
  animateCompanionRig,
  animateCyberVehicleRig,
  animateEnemyRig,
  animateInformantRig,
  animateOperatorRig,
  createCompanionRig,
  createCyberVehicleRig,
  createEnemyRig,
  createInformantRig,
  createOperatorRig,
  type CompanionRig,
  type CyberVehicleRig,
  type EnemyRig,
  type InformantRig,
  type OperatorRig,
} from './threeCharacters';
import {
  createBillboardTexture,
  createCyberTexturePack,
  createDistrictSignTexture,
  type CyberTexturePack,
} from './threeTextures';
import type { CyberWorldState, DistrictId } from './worldEngine';

export type CameraPreset = 'chase' | 'tactical' | 'hero';

export type ScenePickResult =
  | { kind: 'district'; districtId: DistrictId; worldX: number; worldY: number }
  | { kind: 'informant'; informantId: string; worldX: number; worldY: number }
  | { kind: 'enemy'; enemyId: string; worldX: number; worldY: number }
  | { kind: 'ground'; worldX: number; worldY: number }
  | null;

interface DistrictVisual {
  id: DistrictId;
  root: THREE.Group;
  coreMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  beamMesh: THREE.Mesh;
  beamMat: THREE.MeshBasicMaterial;
  coreMat: THREE.MeshStandardMaterial;
  ringMat: THREE.MeshStandardMaterial;
  sprite: THREE.Sprite;
  spriteMat: THREE.SpriteMaterial;
  hitProxy: THREE.Mesh;
  lastUnlocked: boolean;
  lastNear: boolean;
  lastThemeId: CyberThemeId;
}

interface CollectibleVisual {
  id: string;
  kind: 'shard' | 'core' | 'crate';
  mesh: THREE.Group;
  innerMat: THREE.MeshStandardMaterial;
}

interface DataPacketPulse {
  mesh: THREE.Mesh;
  startX: number;
  startZ: number;
  endX: number;
  endZ: number;
  phase: number;
  speed: number;
}

interface BuildingAABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  maxY: number;
}

interface BillboardEntry {
  mat: THREE.MeshBasicMaterial;
  headline: string;
  subline: string;
}

// Pre-allocated scratch vectors/matrices (zero GC allocations inside render loop)
const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _lookCurrent = new THREE.Vector3();
const _rayDir = new THREE.Vector3();
const _dummyObj = new THREE.Object3D();
const _colorTmp = new THREE.Color();
const _ndcVec = new THREE.Vector2();

function to3DX(worldX: number): number {
  return (worldX - 1100) * 0.1;
}

function to3DZ(worldY: number): number {
  return (worldY - 750) * 0.1;
}

function toWorldX(x3d: number): number {
  return x3d * 10 + 1100;
}

function toWorldY(z3d: number): number {
  return z3d * 10 + 750;
}

function createSkyDomeTexture(
  bgHex: string,
  primaryHex: string,
  secondaryHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.0, '#02040a');
  grad.addColorStop(0.42, bgHex);
  grad.addColorStop(0.55, primaryHex);
  grad.addColorStop(0.66, secondaryHex);
  grad.addColorStop(1.0, bgHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Darken horizon slightly so it melts cleanly into FogExp2
  ctx.fillStyle = 'rgba(4, 7, 16, 0.72)';
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function intersectSegmentAABB(
  ox: number,
  oy: number,
  oz: number,
  dx: number,
  dy: number,
  dz: number,
  box: BuildingAABB
): number | null {
  let tMin = 0;
  let tMax = 1;

  // X slab
  if (Math.abs(dx) < 1e-6) {
    if (ox < box.minX || ox > box.maxX) return null;
  } else {
    const inv = 1 / dx;
    let t1 = (box.minX - ox) * inv;
    let t2 = (box.maxX - ox) * inv;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  // Y slab (minY = 0)
  if (Math.abs(dy) < 1e-6) {
    if (oy < 0 || oy > box.maxY) return null;
  } else {
    const inv = 1 / dy;
    let t1 = (0 - oy) * inv;
    let t2 = (box.maxY - oy) * inv;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  // Z slab
  if (Math.abs(dz) < 1e-6) {
    if (oz < box.minZ || oz > box.maxZ) return null;
  } else {
    const inv = 1 / dz;
    let t1 = (box.minZ - oz) * inv;
    let t2 = (box.maxZ - oz) * inv;
    if (t1 > t2) [t1, t2] = [t2, t1];
    tMin = Math.max(tMin, t1);
    tMax = Math.min(tMax, t2);
    if (tMin > tMax) return null;
  }

  return tMin > 0 && tMin < 1 ? tMin : null;
}

export class CyberWorldThreeScene {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private pmremGenerator: THREE.PMREMGenerator;
  private envRenderTarget: THREE.WebGLRenderTarget;

  private isSoftwareGl: boolean;
  private texPack: CyberTexturePack;
  private skyTex: THREE.CanvasTexture;
  private skyMat: THREE.MeshBasicMaterial;
  private themeColors: CyberThemeOption['canvasColors'];
  private themeId: CyberThemeId;

  // Lighting
  private hemiLight: THREE.HemisphereLight;
  private dirLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;

  // World Geometry & Props
  private floorMesh: THREE.Mesh;
  private floorMat: THREE.MeshStandardMaterial;
  private perimeterBorderMat: THREE.MeshBasicMaterial;
  private buildingMat: THREE.MeshStandardMaterial;
  private buildingTrimMat: THREE.MeshStandardMaterial;
  private streetLampBulbMat: THREE.MeshBasicMaterial;
  private skylineMesh: THREE.InstancedMesh;
  private highwayMat: THREE.MeshBasicMaterial;
  private dataPackets: DataPacketPulse[] = [];
  private buildingBoxes: BuildingAABB[] = [];
  private billboards: BillboardEntry[] = [];

  // Characters & Entities
  private operatorRig: OperatorRig;
  private companionRig: CompanionRig;
  private enemyRigs = new Map<string, EnemyRig>();
  private informantRigs = new Map<string, InformantRig>();
  private vehicleRigs = new Map<string, CyberVehicleRig>();
  private districtVisuals = new Map<DistrictId, DistrictVisual>();
  private collectibleVisuals = new Map<string, CollectibleVisual>();

  // Pooled Dynamic VFX
  private boltPool: THREE.Mesh[] = [];
  private blasterBoltMat: THREE.MeshBasicMaterial;
  private railgunBoltMat: THREE.MeshBasicMaterial;
  private ringPool: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }> = [];
  private particlePool: Array<{ mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }> = [];

  // Waypoint Click Marker
  private waypointMesh: THREE.Mesh;
  private waypointMat: THREE.MeshBasicMaterial;

  // Interaction & Full 360° Free-Orbit Camera Controls
  private raycaster = new THREE.Raycaster();
  private pickTargets: THREE.Object3D[] = [];
  private cameraPreset: CameraPreset = 'chase';
  private orbitYaw = 0;
  private orbitPitch = 0.56;
  private zoomOffset = 0;
  private lastEffectiveYaw = 0;
  private disposed = false;

  constructor(
    container: HTMLElement,
    initialWorld: CyberWorldState,
    initialTheme: CyberThemeId
  ) {
    this.container = container;
    this.themeId = initialTheme;
    this.themeColors = getThemeCanvasColors(initialTheme);

    // Software WebGL Guard
    const probeCanvas = document.createElement('canvas');
    const probeGl = (probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl')) as WebGLRenderingContext | null;
    const debugInfo = probeGl?.getExtension('WEBGL_debug_renderer_info');
    const glRenderer = debugInfo
      ? String(probeGl?.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) ?? '')
      : '';
    this.isSoftwareGl =
      /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(glRenderer);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    const rect = container.getBoundingClientRect();
    this.renderer.setSize(
      Math.max(1, Math.floor(rect.width || 1280)),
      Math.max(1, Math.floor(rect.height || 720))
    );
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.tabIndex = 0;
    this.renderer.domElement.setAttribute(
      'aria-label',
      'MOTHEE Cyber District 3D Open World'
    );
    this.renderer.domElement.className = 'h-full w-full block focus:outline-none';
    container.appendChild(this.renderer.domElement);

    // Scene, Sky Dome & Atmospheric Horizon Fog
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.themeColors.bg);
    this.scene.fog = new THREE.FogExp2(this.themeColors.bg, 0.0046);

    this.skyTex = createSkyDomeTexture(
      this.themeColors.bg,
      this.themeColors.primary,
      this.themeColors.secondary
    );
    this.skyMat = new THREE.MeshBasicMaterial({
      map: this.skyTex,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
    });
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(310, 24, 16),
      this.skyMat
    );
    this.scene.add(skyDome);

    this.camera = new THREE.PerspectiveCamera(
      48,
      (rect.width || 1280) / Math.max(1, rect.height || 720),
      0.5,
      460
    );
    this.camera.position.set(0, 20, 32);
    _lookCurrent.set(0, 1.5, 5.5);
    this.camera.lookAt(_lookCurrent);

    // PMREM Studio RoomEnvironment for glass & metal reflections
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.envRenderTarget = this.pmremGenerator.fromScene(
      new RoomEnvironment(),
      0.04
    );
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = 0.78;

    // 3-Point City Lighting Rig
    this.hemiLight = new THREE.HemisphereLight(0x9bd2ff, 0x0b101b, 0.72);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xf8fafc, 1.95);
    this.dirLight.position.set(32, 52, 28);
    this.dirLight.castShadow = !this.isSoftwareGl;
    this.dirLight.shadow.mapSize.set(1024, 1024);
    this.dirLight.shadow.camera.near = 5;
    this.dirLight.shadow.camera.far = 150;
    this.dirLight.shadow.camera.left = -48;
    this.dirLight.shadow.camera.right = 48;
    this.dirLight.shadow.camera.top = 48;
    this.dirLight.shadow.camera.bottom = -48;
    this.dirLight.shadow.bias = -0.0005;
    this.scene.add(this.dirLight);
    this.scene.add(this.dirLight.target);

    this.rimLight = new THREE.DirectionalLight(
      this.themeColors.primary,
      0.95
    );
    this.rimLight.position.set(-42, 24, -36);
    this.scene.add(this.rimLight);

    // Procedural Textures
    this.texPack = createCyberTexturePack(
      this.renderer.capabilities.getMaxAnisotropy(),
      this.themeColors
    );

    // 1. Urban Asphalt & Damp Puddle Floor Plane (color 0xffffff with roughnessMap)
    this.floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.texPack.floorGrid,
      roughnessMap: this.texPack.floorRoughness,
      roughness: 0.92,
      metalness: 0.16,
    });
    this.floorMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(600, 600),
      this.floorMat
    );
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.receiveShadow = true;
    this.floorMesh.userData = { pickKind: 'ground' };
    this.scene.add(this.floorMesh);
    this.pickTargets.push(this.floorMesh);

    // 2. Paved GTA-Style City Streets, Lane Markings, Crosswalks & Sidewalk Curbs
    this.streetLampBulbMat = new THREE.MeshBasicMaterial({
      color: this.themeColors.primary,
    });
    this.buildCityStreetsAndLamps();

    // 3. Playable District Perimeter Border
    this.perimeterBorderMat = new THREE.MeshBasicMaterial({
      color: this.themeColors.primary,
      transparent: true,
      opacity: 0.55,
    });
    this.buildArenaPerimeter();

    // 4. Distant Metropolis Skyline (InstancedMesh — 92 high-rise towers outside arena)
    this.buildingMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.texPack.buildingFacade,
      roughnessMap: this.texPack.buildingRoughness,
      roughness: 0.95,
      metalness: 0.42,
    });
    this.buildingTrimMat = new THREE.MeshStandardMaterial({
      color: this.themeColors.primary,
      emissive: this.themeColors.primary,
      emissiveIntensity: 1.5,
      roughness: 0.3,
      metalness: 0.4,
    });
    this.skylineMesh = this.buildSkylineInstanced();
    this.scene.add(this.skylineMesh);

    // 5. Realistic Multi-Tier Architectural Skyscrapers (Inner City Blocks)
    this.buildServerBlocks(initialWorld);

    // 6. Data Highway Conduits & Moving Packet Pulses
    this.highwayMat = new THREE.MeshBasicMaterial({
      color: this.themeColors.primary,
      transparent: true,
      opacity: 0.28,
    });
    this.buildDataHighways(initialWorld);

    // 7. 8 Interactive District Monolith Shrines
    this.buildDistricts(initialWorld);

    // 8. Collectibles (Shards, Recovery Cores, Supply Crates)
    this.buildCollectibles(initialWorld);

    // 9. Characters, Street Informants, & Traffic Cruisers
    this.operatorRig = createOperatorRig(
      this.themeColors,
      this.texPack.contactShadow
    );
    this.scene.add(this.operatorRig.root);

    this.companionRig = createCompanionRig(
      this.themeColors,
      this.texPack.contactShadow
    );
    this.scene.add(this.companionRig.root);

    for (const enemy of initialWorld.enemies) {
      const rig = createEnemyRig(
        enemy.kind,
        this.themeColors,
        this.texPack.contactShadow
      );
      rig.root.userData = { pickKind: 'enemy', enemyId: enemy.id };
      rig.root.traverse((obj) => {
        obj.userData = { pickKind: 'enemy', enemyId: enemy.id };
      });
      this.enemyRigs.set(enemy.id, rig);
      this.scene.add(rig.root);
      this.pickTargets.push(rig.root);
    }

    for (const inf of initialWorld.informants) {
      const rig = createInformantRig(
        inf,
        this.themeColors,
        this.texPack.contactShadow
      );
      rig.root.userData = {
        pickKind: 'informant',
        informantId: inf.id,
        worldX: inf.x,
        worldY: inf.y,
      };
      rig.root.traverse((obj) => {
        obj.userData = {
          pickKind: 'informant',
          informantId: inf.id,
          worldX: inf.x,
          worldY: inf.y,
        };
      });
      this.informantRigs.set(inf.id, rig);
      this.scene.add(rig.root);
      this.pickTargets.push(rig.root);
    }

    for (const veh of initialWorld.vehicles) {
      const rig = createCyberVehicleRig(
        veh,
        this.themeColors,
        this.texPack.contactShadow
      );
      this.vehicleRigs.set(veh.id, rig);
      this.scene.add(rig.root);
    }

    // 10. Pre-Allocated Pooled VFX (Blaster Bolts, Railgun Beams, Shockwave Rings, Sparks)
    this.blasterBoltMat = new THREE.MeshBasicMaterial({
      color: this.themeColors.primary,
    });
    this.railgunBoltMat = new THREE.MeshBasicMaterial({
      color: this.themeColors.secondary,
    });
    const boltGeo = new THREE.CapsuleGeometry(0.24, 0.9, 4, 8);
    boltGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 20; i++) {
      const m = new THREE.Mesh(boltGeo, this.blasterBoltMat);
      m.visible = false;
      this.boltPool.push(m);
      this.scene.add(m);
    }

    const ringGeo = new THREE.TorusGeometry(1, 0.055, 8, 36);
    ringGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: this.themeColors.primary,
        transparent: true,
        opacity: 0.8,
      });
      const mesh = new THREE.Mesh(ringGeo, mat);
      mesh.visible = false;
      this.ringPool.push({ mesh, mat });
      this.scene.add(mesh);
    }

    const partGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
    for (let i = 0; i < 150; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: this.themeColors.primary,
        transparent: true,
        opacity: 1,
      });
      const mesh = new THREE.Mesh(partGeo, mat);
      mesh.visible = false;
      this.particlePool.push({ mesh, mat });
      this.scene.add(mesh);
    }

    // 11. Waypoint Ring Indicator
    this.waypointMat = new THREE.MeshBasicMaterial({
      color: this.themeColors.primary,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    this.waypointMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.05, 24),
      this.waypointMat
    );
    this.waypointMesh.rotation.x = -Math.PI / 2;
    this.waypointMesh.position.y = 0.08;
    this.scene.add(this.waypointMesh);
  }

  private buildCityStreetsAndLamps() {
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x0d121d,
      roughness: 0.72,
      metalness: 0.14,
    });
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x263145,
      roughness: 0.84,
      metalness: 0.12,
    });
    const dashYellowMat = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
    });
    const crosswalkWhiteMat = new THREE.MeshBasicMaterial({
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.82,
    });

    // Verified road coordinates (clear of all 9 buildings & 8 districts)
    // Vertical avenues: West Ave x=690 (x3d=-41), East Ave x=1490 (x3d=39)
    // Horizontal boulevards: South Blvd y=905 (z3d=15.5), North Ring y=155 (z3d=-59.5)
    const roadWidth = 13;
    const nsLen = 128;
    const ewLen = 194;

    const addRoad = (
      x: number,
      z: number,
      w: number,
      d: number,
      vertical: boolean
    ) => {
      const road = new THREE.Mesh(new THREE.BoxGeometry(w, 0.03, d), roadMat);
      road.position.set(x, 0.015, z);
      road.receiveShadow = true;
      this.scene.add(road);

      // Raised Sidewalk Curbs along edges
      const curbOffset = roadWidth * 0.5 + 0.55;
      if (vertical) {
        for (const s of [-1, 1]) {
          const curb = new THREE.Mesh(
            new THREE.BoxGeometry(0.95, 0.14, d),
            curbMat
          );
          curb.position.set(x + s * curbOffset, 0.07, z);
          curb.receiveShadow = true;
          this.scene.add(curb);
        }
      } else {
        for (const s of [-1, 1]) {
          const curb = new THREE.Mesh(
            new THREE.BoxGeometry(w, 0.14, 0.95),
            curbMat
          );
          curb.position.set(x, 0.07, z + s * curbOffset);
          curb.receiveShadow = true;
          this.scene.add(curb);
        }
      }
    };

    const westX = to3DX(690);
    const eastX = to3DX(1490);
    const southZ = to3DZ(905);
    const northZ = to3DZ(155);

    addRoad(westX, 0, roadWidth, nsLen, true);
    addRoad(eastX, 0, roadWidth, nsLen, true);
    addRoad(0, southZ, ewLen, roadWidth, false);
    addRoad(0, northZ, ewLen, roadWidth, false);

    // Center Lane Dashes via InstancedMesh
    const dashGeo = new THREE.BoxGeometry(0.28, 0.02, 2.4);
    const dashPositions: Array<{ x: number; z: number; rotY: number }> = [];
    for (let z = -60; z <= 60; z += 6) {
      dashPositions.push({ x: westX, z, rotY: 0 });
      dashPositions.push({ x: eastX, z, rotY: 0 });
    }
    for (let x = -92; x <= 92; x += 6) {
      dashPositions.push({ x, z: southZ, rotY: Math.PI / 2 });
      dashPositions.push({ x, z: northZ, rotY: Math.PI / 2 });
    }
    const dashInst = new THREE.InstancedMesh(
      dashGeo,
      dashYellowMat,
      dashPositions.length
    );
    dashPositions.forEach((p, i) => {
      _dummyObj.position.set(p.x, 0.045, p.z);
      _dummyObj.rotation.set(0, p.rotY, 0);
      _dummyObj.scale.set(1, 1, 1);
      _dummyObj.updateMatrix();
      dashInst.setMatrixAt(i, _dummyObj.matrix);
    });
    dashInst.instanceMatrix.needsUpdate = true;
    dashInst.computeBoundingSphere();
    this.scene.add(dashInst);

    // Pedestrian Crosswalks at all 4 Major Intersections
    const zebraGeo = new THREE.BoxGeometry(0.75, 0.025, 2.8);
    const intersections: Array<[number, number]> = [
      [westX, southZ],
      [eastX, southZ],
      [westX, northZ],
      [eastX, northZ],
    ];
    const zebraItems: Array<{ x: number; z: number; rotY: number }> = [];
    for (const [ix, iz] of intersections) {
      for (const offset of [-8.2, 8.2]) {
        for (let stripe = -4.2; stripe <= 4.2; stripe += 1.68) {
          zebraItems.push({ x: ix + stripe, z: iz + offset, rotY: 0 });
          zebraItems.push({
            x: ix + offset,
            z: iz + stripe,
            rotY: Math.PI / 2,
          });
        }
      }
    }
    const zebraInst = new THREE.InstancedMesh(
      zebraGeo,
      crosswalkWhiteMat,
      zebraItems.length
    );
    zebraItems.forEach((zItem, i) => {
      _dummyObj.position.set(zItem.x, 0.048, zItem.z);
      _dummyObj.rotation.set(0, zItem.rotY, 0);
      _dummyObj.scale.set(1, 1, 1);
      _dummyObj.updateMatrix();
      zebraInst.setMatrixAt(i, _dummyObj.matrix);
    });
    zebraInst.instanceMatrix.needsUpdate = true;
    zebraInst.computeBoundingSphere();
    this.scene.add(zebraInst);

    // Streetlamp Poles & Glowing Lamp Heads along Boulevards (InstancedMesh)
    const lampSpots: Array<{ x: number; z: number; armDirX: number; armDirZ: number }> = [];
    for (let z = -48; z <= 48; z += 24) {
      lampSpots.push({ x: westX - 7.3, z, armDirX: 1, armDirZ: 0 });
      lampSpots.push({ x: eastX + 7.3, z, armDirX: -1, armDirZ: 0 });
    }
    for (let x = -72; x <= 72; x += 24) {
      if (Math.abs(x - westX) < 10 || Math.abs(x - eastX) < 10) continue;
      lampSpots.push({ x, z: southZ + 7.3, armDirX: 0, armDirZ: -1 });
      lampSpots.push({ x, z: northZ - 7.3, armDirX: 0, armDirZ: 1 });
    }

    const poleGeo = new THREE.CylinderGeometry(0.11, 0.16, 6.2, 6);
    const poleMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.45,
      metalness: 0.78,
    });
    const poleInst = new THREE.InstancedMesh(poleGeo, poleMat, lampSpots.length);
    const armGeo = new THREE.BoxGeometry(1.4, 0.12, 0.14);
    const armInst = new THREE.InstancedMesh(armGeo, poleMat, lampSpots.length);
    const bulbGeo = new THREE.BoxGeometry(0.7, 0.12, 0.3);
    const bulbInst = new THREE.InstancedMesh(
      bulbGeo,
      this.streetLampBulbMat,
      lampSpots.length
    );

    lampSpots.forEach((spot, i) => {
      _dummyObj.position.set(spot.x, 3.1, spot.z);
      _dummyObj.rotation.set(0, 0, 0);
      _dummyObj.scale.set(1, 1, 1);
      _dummyObj.updateMatrix();
      poleInst.setMatrixAt(i, _dummyObj.matrix);

      const rotY = spot.armDirX !== 0 ? 0 : Math.PI / 2;
      _dummyObj.position.set(
        spot.x + spot.armDirX * 0.65,
        6.15,
        spot.z + spot.armDirZ * 0.65
      );
      _dummyObj.rotation.set(0, rotY, 0);
      _dummyObj.updateMatrix();
      armInst.setMatrixAt(i, _dummyObj.matrix);

      _dummyObj.position.set(
        spot.x + spot.armDirX * 1.15,
        6.06,
        spot.z + spot.armDirZ * 1.15
      );
      _dummyObj.rotation.set(0, rotY, 0);
      _dummyObj.updateMatrix();
      bulbInst.setMatrixAt(i, _dummyObj.matrix);
    });
    poleInst.instanceMatrix.needsUpdate = true;
    poleInst.computeBoundingSphere();
    armInst.instanceMatrix.needsUpdate = true;
    armInst.computeBoundingSphere();
    bulbInst.instanceMatrix.needsUpdate = true;
    bulbInst.computeBoundingSphere();
    this.scene.add(poleInst, armInst, bulbInst);
  }

  private buildArenaPerimeter() {
    const halfW = 108;
    const halfD = 73;
    const barGeoH = new THREE.BoxGeometry(halfW * 2, 0.25, 0.45);
    const barGeoV = new THREE.BoxGeometry(0.45, 0.25, halfD * 2);

    const north = new THREE.Mesh(barGeoH, this.perimeterBorderMat);
    north.position.set(0, 0.13, -halfD);
    const south = new THREE.Mesh(barGeoH, this.perimeterBorderMat);
    south.position.set(0, 0.13, halfD);
    const west = new THREE.Mesh(barGeoV, this.perimeterBorderMat);
    west.position.set(-halfW, 0.13, 0);
    const east = new THREE.Mesh(barGeoV, this.perimeterBorderMat);
    east.position.set(halfW, 0.13, 0);

    this.scene.add(north, south, west, east);
  }

  private buildSkylineInstanced(): THREE.InstancedMesh {
    const count = 92;
    const geo = new THREE.BoxGeometry(1, 1, 1);
    const mesh = new THREE.InstancedMesh(geo, this.buildingMat, count);

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.035;
      const ringDist = 128 + (i % 4) * 28;
      const sx = Math.cos(angle) * ringDist * 1.18;
      const sz = Math.sin(angle) * ringDist * 0.88;
      const w = 10 + (i % 5) * 4;
      const d = 10 + ((i * 3) % 5) * 4;
      const h = 24 + ((i * 7) % 48);

      _dummyObj.position.set(sx, h * 0.5, sz);
      _dummyObj.scale.set(w, h, d);
      _dummyObj.rotation.set(0, (i % 4) * 0.14, 0);
      _dummyObj.updateMatrix();
      mesh.setMatrixAt(i, _dummyObj.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
    return mesh;
  }

  private buildServerBlocks(world: CyberWorldState) {
    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.82,
      metalness: 0.18,
    });
    const lobbyGlassMat = new THREE.MeshStandardMaterial({
      color: 0x071324,
      roughness: 0.16,
      metalness: 0.72,
    });
    const rooftopMechMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.65,
      metalness: 0.45,
    });

    const billboardSpecs: Record<string, { headline: string; subline: string }> = {
      'NEXUS-WEST': {
        headline: 'MOTHEE // RED TEAM',
        subline: 'ETHICAL OFFENSIVE SECURITY',
      },
      'NEXUS-EAST': {
        headline: 'CYBER DISTRICT 3D',
        subline: '8 NODES · CTF · PENTEST LAB',
      },
      'CORE-AUTH': {
        headline: 'ZERO TRUST AUDIT',
        subline: 'EXPLORE · EXPLOIT · SECURE',
      },
    };

    for (const block of world.blocks) {
      const cx = to3DX(block.x + block.w * 0.5);
      const cz = to3DZ(block.y + block.h * 0.5);
      const bw = block.w * 0.1;
      const bd = block.h * 0.1;
      const bh = block.heightMeters;

      this.buildingBoxes.push({
        minX: cx - bw * 0.48,
        maxX: cx + bw * 0.48,
        minZ: cz - bd * 0.48,
        maxZ: cz + bd * 0.48,
        maxY: bh + 2.6,
      });

      const group = new THREE.Group();
      group.position.set(cx, 0, cz);

      // 1. Concrete Sidewalk Podium Base
      const podium = new THREE.Mesh(
        new THREE.BoxGeometry(bw + 1.0, 0.28, bd + 1.0),
        concreteMat
      );
      podium.position.y = 0.14;
      podium.receiveShadow = true;
      group.add(podium);

      // 2. Ground-Floor Recessed Glass Lobby + Exterior Colonnade Pillars + Neon Awning
      const lobbyH = 2.6;
      const lobbyCore = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.84, lobbyH, bd * 0.84),
        lobbyGlassMat
      );
      lobbyCore.position.y = 0.28 + lobbyH * 0.5;
      lobbyCore.castShadow = true;
      lobbyCore.receiveShadow = true;
      group.add(lobbyCore);

      const pillarOffsets: Array<[number, number]> = [
        [-bw * 0.45, -bd * 0.45],
        [bw * 0.45, -bd * 0.45],
        [-bw * 0.45, bd * 0.45],
        [bw * 0.45, bd * 0.45],
        [0, -bd * 0.45],
        [0, bd * 0.45],
      ];
      for (const [px, pz] of pillarOffsets) {
        const pillar = new THREE.Mesh(
          new THREE.BoxGeometry(0.65, lobbyH + 0.1, 0.65),
          concreteMat
        );
        pillar.position.set(px, 0.28 + lobbyH * 0.5, pz);
        pillar.castShadow = true;
        group.add(pillar);
      }

      const canopy = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.96, 0.22, bd * 0.96),
        concreteMat
      );
      canopy.position.y = 0.28 + lobbyH + 0.11;
      group.add(canopy);

      const lobbyNeon = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.98, 0.08, bd * 0.98),
        this.buildingTrimMat
      );
      lobbyNeon.position.y = 0.28 + lobbyH + 0.24;
      group.add(lobbyNeon);

      // 3. Lower Main Curtain-Wall Skyscraper Shaft
      const lowerShaftH = bh * 0.72;
      const lowerShaft = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.92, lowerShaftH, bd * 0.92),
        this.buildingMat
      );
      lowerShaft.position.y = 0.28 + lobbyH + 0.25 + lowerShaftH * 0.5;
      lowerShaft.castShadow = true;
      lowerShaft.receiveShadow = true;
      group.add(lowerShaft);

      // 4. Stepped Upper Skyscraper Tier (architectural silhouette setback)
      const upperShaftH = bh * 0.28;
      const upperBaseY = 0.28 + lobbyH + 0.25 + lowerShaftH;
      const setbackLedge = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.95, 0.3, bd * 0.95),
        concreteMat
      );
      setbackLedge.position.y = upperBaseY + 0.15;
      group.add(setbackLedge);

      const upperShaft = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.76, upperShaftH, bd * 0.76),
        this.buildingMat
      );
      upperShaft.position.y = upperBaseY + 0.3 + upperShaftH * 0.5;
      upperShaft.castShadow = true;
      upperShaft.receiveShadow = true;
      group.add(upperShaft);

      // 5. Detailed Rooftop (Crown Trim, Parapet, AC Chiller Units, Spire, Helipad / Billboard)
      const roofY = upperBaseY + 0.3 + upperShaftH;
      const roofCap = new THREE.Mesh(
        new THREE.BoxGeometry(bw * 0.8, 0.38, bd * 0.8),
        this.buildingTrimMat
      );
      roofCap.position.y = roofY + 0.19;
      group.add(roofCap);

      // HVAC Chiller Pods
      for (const [ax, az] of [
        [-bw * 0.2, bd * 0.15],
        [-bw * 0.05, bd * 0.18],
      ]) {
        const hvac = new THREE.Mesh(
          new THREE.BoxGeometry(1.4, 0.9, 1.1),
          rooftopMechMat
        );
        hvac.position.set(ax, roofY + 0.82, az);
        hvac.castShadow = true;
        group.add(hvac);
      }

      // Helipad on tall towers
      if (bh >= 20) {
        const heliPad = new THREE.Mesh(
          new THREE.CylinderGeometry(2.3, 2.3, 0.12, 16),
          concreteMat
        );
        heliPad.position.set(0, roofY + 0.44, -bd * 0.06);
        group.add(heliPad);

        const heliRing = new THREE.Mesh(
          new THREE.RingGeometry(1.65, 1.95, 24),
          this.buildingTrimMat
        );
        heliRing.rotation.x = -Math.PI / 2;
        heliRing.position.set(0, roofY + 0.52, -bd * 0.06);
        group.add(heliRing);
      }

      // Comms Spire + Beacon
      const spire = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.28, 4.4, 6),
        concreteMat
      );
      spire.position.set(bw * 0.24, roofY + 2.55, -bd * 0.22);
      group.add(spire);

      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 8, 8),
        this.buildingTrimMat
      );
      beacon.position.set(bw * 0.24, roofY + 4.85, -bd * 0.22);
      group.add(beacon);

      // Holographic Billboard on Key Downtown Skyscrapers
      const bSpec = billboardSpecs[block.label];
      if (bSpec) {
        const bbTex = createBillboardTexture(
          bSpec.headline,
          bSpec.subline,
          this.themeColors.primary
        );
        const bbMat = new THREE.MeshBasicMaterial({
          map: bbTex,
          side: THREE.DoubleSide,
        });
        const bbFrame = new THREE.Mesh(
          new THREE.BoxGeometry(bw * 0.78, 3.1, 0.22),
          concreteMat
        );
        bbFrame.position.set(0, upperBaseY - 1.2, bd * 0.475);
        group.add(bbFrame);

        const bbScreen = new THREE.Mesh(
          new THREE.PlaneGeometry(bw * 0.74, 2.75),
          bbMat
        );
        bbScreen.position.set(0, upperBaseY - 1.2, bd * 0.49);
        group.add(bbScreen);

        this.billboards.push({
          mat: bbMat,
          headline: bSpec.headline,
          subline: bSpec.subline,
        });
      }

      this.scene.add(group);
    }
  }

  private buildDataHighways(world: CyberWorldState) {
    const hub = world.districts[0];
    const hx = to3DX(hub.x);
    const hz = to3DZ(hub.y);
    const packetGeo = new THREE.SphereGeometry(0.32, 8, 8);

    for (let i = 1; i < world.districts.length; i++) {
      const d = world.districts[i];
      const dx = to3DX(d.x);
      const dz = to3DZ(d.y);
      const len = Math.hypot(dx - hx, dz - hz);
      const midX = (hx + dx) * 0.5;
      const midZ = (hz + dz) * 0.5;

      const strip = new THREE.Mesh(
        new THREE.PlaneGeometry(0.4, len),
        this.highwayMat
      );
      strip.rotation.x = -Math.PI / 2;
      strip.rotation.z = -Math.atan2(dx - hx, dz - hz);
      strip.position.set(midX, 0.055, midZ);
      this.scene.add(strip);

      const pkt = new THREE.Mesh(packetGeo, this.buildingTrimMat);
      pkt.position.set(hx, 0.35, hz);
      this.scene.add(pkt);
      this.dataPackets.push({
        mesh: pkt,
        startX: hx,
        startZ: hz,
        endX: dx,
        endZ: dz,
        phase: i * 0.14,
        speed: 0.28 + (i % 3) * 0.06,
      });
    }
  }

  private buildDistricts(world: CyberWorldState) {
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.52,
      metalness: 0.58,
    });
    const proxyMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    for (const d of world.districts) {
      const root = new THREE.Group();
      root.position.set(to3DX(d.x), 0, to3DZ(d.y));

      const shrineRadius = d.radius * 0.1;
      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(shrineRadius * 0.72, shrineRadius * 0.85, 0.5, 6),
        baseMat
      );
      plinth.position.y = 0.25;
      plinth.receiveShadow = true;
      root.add(plinth);

      const accentColor = d.unlocked
        ? this.themeColors.primary
        : this.themeColors.secondary;

      const ringMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 1.5,
        roughness: 0.3,
        metalness: 0.6,
      });
      const floorRing = new THREE.Mesh(
        new THREE.TorusGeometry(shrineRadius * 0.92, 0.14, 8, 36),
        ringMat
      );
      floorRing.rotation.x = Math.PI / 2;
      floorRing.position.y = 0.16;
      root.add(floorRing);

      const coreMat = new THREE.MeshStandardMaterial({
        color: accentColor,
        emissive: accentColor,
        emissiveIntensity: 2.0,
        roughness: 0.25,
        metalness: 0.45,
      });
      const coreMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.4, 0),
        coreMat
      );
      coreMesh.position.y = 3.2;
      coreMesh.castShadow = true;
      root.add(coreMesh);

      const ringMesh = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.1, 8, 28),
        ringMat
      );
      ringMesh.position.y = 3.2;
      root.add(ringMesh);

      const beamMat = new THREE.MeshBasicMaterial({
        color: accentColor,
        transparent: true,
        opacity: 0.14,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const beamMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 1.35, 22, 12, 1, true),
        beamMat
      );
      beamMesh.position.y = 11.2;
      root.add(beamMesh);

      const signTex = createDistrictSignTexture(
        d.code,
        d.title,
        accentColor,
        d.unlocked,
        false
      );
      const spriteMat = new THREE.SpriteMaterial({
        map: signTex,
        transparent: true,
        depthTest: true,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(0, 6.2, 0);
      sprite.scale.set(8.0, 2.0, 1);
      root.add(sprite);

      const hitProxy = new THREE.Mesh(
        new THREE.CylinderGeometry(shrineRadius, shrineRadius, 8, 8),
        proxyMat
      );
      hitProxy.position.y = 4;
      hitProxy.userData = {
        pickKind: 'district',
        districtId: d.id,
        worldX: d.x,
        worldY: d.y,
      };
      root.add(hitProxy);
      this.pickTargets.push(hitProxy);

      this.scene.add(root);
      this.districtVisuals.set(d.id, {
        id: d.id,
        root,
        coreMesh,
        ringMesh,
        beamMesh,
        beamMat,
        coreMat,
        ringMat,
        sprite,
        spriteMat,
        hitProxy,
        lastUnlocked: d.unlocked,
        lastNear: false,
        lastThemeId: this.themeId,
      });
    }
  }

  private buildCollectibles(world: CyberWorldState) {
    const shardGeo = new THREE.OctahedronGeometry(0.65, 0);
    const coreGeo = new THREE.BoxGeometry(0.95, 0.95, 0.95);
    const coreRingGeo = new THREE.TorusGeometry(1.05, 0.08, 6, 20);
    const crateShellMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.4,
      metalness: 0.78,
    });
    const crateBoxGeo = new THREE.BoxGeometry(1.55, 1.15, 1.35);
    const crateStrapGeo = new THREE.BoxGeometry(1.62, 0.22, 1.42);
    const crateEmblemGeo = new THREE.OctahedronGeometry(0.45, 0);

    for (const item of world.collectibles) {
      const group = new THREE.Group();
      group.position.set(
        to3DX(item.x),
        item.kind === 'crate' ? 0.65 : 1.35,
        to3DZ(item.y)
      );

      const colorHex =
        item.kind === 'shard'
          ? this.themeColors.primary
          : this.themeColors.secondary;
      const innerMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 2.0,
        roughness: 0.25,
        metalness: 0.3,
      });

      if (item.kind === 'crate') {
        const chest = new THREE.Mesh(crateBoxGeo, crateShellMat);
        chest.castShadow = true;
        group.add(chest);

        const strap = new THREE.Mesh(crateStrapGeo, innerMat);
        strap.position.y = 0.2;
        group.add(strap);

        const emblem = new THREE.Mesh(crateEmblemGeo, innerMat);
        emblem.position.y = 1.25;
        group.add(emblem);
      } else {
        const body = new THREE.Mesh(
          item.kind === 'shard' ? shardGeo : coreGeo,
          innerMat
        );
        group.add(body);

        if (item.kind === 'core') {
          const ring = new THREE.Mesh(coreRingGeo, innerMat);
          ring.rotation.x = Math.PI / 3;
          group.add(ring);
        }
      }

      this.scene.add(group);
      this.collectibleVisuals.set(item.id, {
        id: item.id,
        kind: item.kind,
        mesh: group,
        innerMat,
      });
    }
  }

  public applyTheme(themeId: CyberThemeId) {
    if (this.themeId === themeId) return;
    this.themeId = themeId;
    this.themeColors = getThemeCanvasColors(themeId);

    _colorTmp.set(this.themeColors.bg);
    (this.scene.background as THREE.Color).copy(_colorTmp);
    if (this.scene.fog instanceof THREE.FogExp2) {
      this.scene.fog.color.copy(_colorTmp);
    }

    const oldSky = this.skyTex;
    this.skyTex = createSkyDomeTexture(
      this.themeColors.bg,
      this.themeColors.primary,
      this.themeColors.secondary
    );
    this.skyMat.map = this.skyTex;
    this.skyMat.needsUpdate = true;
    oldSky.dispose();

    this.rimLight.color.set(this.themeColors.primary);
    this.perimeterBorderMat.color.set(this.themeColors.primary);
    this.buildingTrimMat.color.set(this.themeColors.primary);
    this.buildingTrimMat.emissive.set(this.themeColors.primary);
    this.streetLampBulbMat.color.set(this.themeColors.primary);
    this.highwayMat.color.set(this.themeColors.primary);
    this.blasterBoltMat.color.set(this.themeColors.primary);
    this.railgunBoltMat.color.set(this.themeColors.secondary);
    this.waypointMat.color.set(this.themeColors.primary);

    for (const bb of this.billboards) {
      const oldMap = bb.mat.map;
      bb.mat.map = createBillboardTexture(
        bb.headline,
        bb.subline,
        this.themeColors.primary
      );
      bb.mat.needsUpdate = true;
      oldMap?.dispose();
    }

    // Regenerate floor & building textures cleanly
    const oldTex = this.texPack;
    this.texPack = createCyberTexturePack(
      this.renderer.capabilities.getMaxAnisotropy(),
      this.themeColors
    );
    this.floorMat.map = this.texPack.floorGrid;
    this.floorMat.roughnessMap = this.texPack.floorRoughness;
    this.floorMat.needsUpdate = true;
    this.buildingMat.map = this.texPack.buildingFacade;
    this.buildingMat.roughnessMap = this.texPack.buildingRoughness;
    this.buildingMat.needsUpdate = true;
    oldTex.dispose();

    this.operatorRig.setTheme(this.themeColors);
    this.companionRig.setTheme(this.themeColors);
    for (const rig of this.enemyRigs.values()) {
      rig.setTheme(this.themeColors);
    }
    for (const rig of this.informantRigs.values()) {
      rig.setTheme(this.themeColors);
    }
  }

  public setCameraPreset(preset: CameraPreset) {
    this.cameraPreset = preset;
    if (preset === 'tactical') {
      this.orbitPitch = 1.05;
    } else if (preset === 'hero') {
      this.orbitPitch = 0.36;
    } else {
      this.orbitPitch = 0.56;
    }
  }

  public addOrbitDelta(deltaYaw: number, deltaPitch = 0) {
    this.orbitYaw += deltaYaw;
    this.orbitPitch = Math.max(
      0.22,
      Math.min(1.24, this.orbitPitch + deltaPitch)
    );
  }

  public addZoomDelta(delta: number) {
    this.zoomOffset = Math.max(-8, Math.min(18, this.zoomOffset + delta));
  }

  public getEffectiveCameraYaw(): number {
    return this.lastEffectiveYaw;
  }

  public triggerBoltRecoil() {
    this.operatorRig.recoilTimer = 0.16;
  }

  public getDomElement(): HTMLCanvasElement {
    return this.renderer.domElement;
  }

  public getIsSoftwareGl(): boolean {
    return this.isSoftwareGl;
  }

  public afterDraw(callback: () => void) {
    if (this.disposed) return;
    if (this.isSoftwareGl) {
      const gl = this.renderer.getContext();
      gl.finish();
      window.setTimeout(callback, 35);
    } else {
      requestAnimationFrame(callback);
    }
  }

  public resize(width: number, height: number) {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  public raycastAtClientPoint(
    clientX: number,
    clientY: number
  ): ScenePickResult {
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    _ndcVec.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(_ndcVec, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickTargets, true);
    if (hits.length === 0) return null;

    for (const hit of hits) {
      const ud = hit.object.userData;
      if (ud?.pickKind === 'district') {
        return {
          kind: 'district',
          districtId: ud.districtId as DistrictId,
          worldX: ud.worldX as number,
          worldY: ud.worldY as number,
        };
      }
      if (ud?.pickKind === 'informant') {
        return {
          kind: 'informant',
          informantId: ud.informantId as string,
          worldX: ud.worldX as number,
          worldY: ud.worldY as number,
        };
      }
      if (ud?.pickKind === 'enemy') {
        return {
          kind: 'enemy',
          enemyId: ud.enemyId as string,
          worldX: toWorldX(hit.point.x),
          worldY: toWorldY(hit.point.z),
        };
      }
    }

    const groundHit = hits[0];
    return {
      kind: 'ground',
      worldX: toWorldX(groundHit.point.x),
      worldY: toWorldY(groundHit.point.z),
    };
  }

  public syncAndRender(
    world: CyberWorldState,
    dt: number,
    elapsed: number,
    waypoint: { x: number; y: number } | null
  ) {
    if (this.disposed) return;

    // 1. Operator & Companion
    this.operatorRig.root.visible = world.phase !== 'title';
    this.companionRig.root.visible = world.phase !== 'title';
    if (world.phase !== 'title') {
      animateOperatorRig(this.operatorRig, world.player, dt, elapsed);
      animateCompanionRig(this.companionRig, world.companion, dt);
    }

    // 2. Enemies
    for (const enemy of world.enemies) {
      const rig = this.enemyRigs.get(enemy.id);
      if (rig) {
        animateEnemyRig(rig, enemy, this.themeColors, dt, elapsed);
      }
    }

    // 3. Street Informants
    for (const inf of world.informants) {
      const rig = this.informantRigs.get(inf.id);
      if (rig) {
        animateInformantRig(
          rig,
          inf,
          world.nearbyInformantId === inf.id,
          this.themeColors,
          elapsed
        );
      }
    }

    // 4. Autonomous Cyber Traffic Cruisers
    for (const veh of world.vehicles) {
      const rig = this.vehicleRigs.get(veh.id);
      if (rig) {
        animateCyberVehicleRig(rig, veh, dt);
      }
    }

    // 5. Districts
    for (const d of world.districts) {
      const vis = this.districtVisuals.get(d.id);
      if (!vis) continue;
      const isNear = world.nearbyDistrictId === d.id;

      vis.coreMesh.rotation.y += dt * (d.unlocked ? 1.8 : 0.9);
      vis.coreMesh.position.y = 3.2 + Math.sin(elapsed * 2.4 + d.x) * 0.35;
      vis.ringMesh.rotation.x += dt * 1.4;
      vis.ringMesh.rotation.y -= dt * 0.9;
      vis.beamMat.opacity = d.unlocked ? 0.24 : isNear ? 0.2 : 0.11;

      if (
        vis.lastUnlocked !== d.unlocked ||
        vis.lastNear !== isNear ||
        vis.lastThemeId !== this.themeId
      ) {
        const accentColor = d.unlocked
          ? this.themeColors.primary
          : this.themeColors.secondary;
        vis.coreMat.color.set(accentColor);
        vis.coreMat.emissive.set(accentColor);
        vis.ringMat.color.set(accentColor);
        vis.ringMat.emissive.set(accentColor);
        vis.beamMat.color.set(accentColor);

        const prevTex = vis.spriteMat.map;
        vis.spriteMat.map = createDistrictSignTexture(
          d.code,
          d.title,
          accentColor,
          d.unlocked,
          isNear
        );
        vis.spriteMat.needsUpdate = true;
        prevTex?.dispose();

        vis.lastUnlocked = d.unlocked;
        vis.lastNear = isNear;
        vis.lastThemeId = this.themeId;
      }
    }

    // 6. Collectibles (Shards, Cores, Supply Crates)
    for (const item of world.collectibles) {
      const vis = this.collectibleVisuals.get(item.id);
      if (!vis) continue;
      vis.mesh.visible = !item.collected;
      if (!item.collected) {
        if (vis.kind === 'crate') {
          vis.mesh.position.y = 0.65 + Math.sin(elapsed * 2.6 + item.x) * 0.08;
          vis.mesh.rotation.y += dt * 0.7;
        } else {
          vis.mesh.position.y = 1.35 + Math.sin(elapsed * 3.2 + item.x) * 0.25;
          vis.mesh.rotation.y += dt * 2.2;
        }
        const c =
          item.kind === 'shard'
            ? this.themeColors.primary
            : this.themeColors.secondary;
        vis.innerMat.color.set(c);
        vis.innerMat.emissive.set(c);
      }
    }

    // 7. Data Highway Pulses
    for (const p of this.dataPackets) {
      const t = (elapsed * p.speed + p.phase) % 1;
      p.mesh.position.x = p.startX + (p.endX - p.startX) * t;
      p.mesh.position.z = p.startZ + (p.endZ - p.startZ) * t;
    }

    // 8. Pooled Exploit Bolts & Railgun Beams
    for (let i = 0; i < this.boltPool.length; i++) {
      const mesh = this.boltPool[i];
      const bolt = world.bolts[i];
      if (!bolt) {
        mesh.visible = false;
        continue;
      }
      mesh.visible = true;
      mesh.material =
        bolt.kind === 'railgun' ? this.railgunBoltMat : this.blasterBoltMat;
      mesh.scale.set(
        bolt.kind === 'railgun' ? 1.35 : 1,
        bolt.kind === 'railgun' ? 1.35 : 1,
        bolt.kind === 'railgun' ? 2.6 : 1
      );
      mesh.position.set(to3DX(bolt.x), 1.65, to3DZ(bolt.y));
      mesh.rotation.y = Math.atan2(bolt.vx, bolt.vy);
    }

    // 9. Pooled Shockwave Rings
    for (let i = 0; i < this.ringPool.length; i++) {
      const slot = this.ringPool[i];
      const ring = world.pulseRings[i];
      if (!ring) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      slot.mesh.position.set(to3DX(ring.x), 0.32, to3DZ(ring.y));
      const r3d = Math.max(0.2, ring.radius * 0.1);
      slot.mesh.scale.set(r3d, 1, r3d);
      slot.mat.color.set(
        ring.kind === 'player'
          ? this.themeColors.primary
          : this.themeColors.danger
      );
      slot.mat.opacity = ring.alpha * 0.85;
    }

    // 10. Pooled 3D Spark Particles
    for (let i = 0; i < this.particlePool.length; i++) {
      const slot = this.particlePool[i];
      const pt = world.particles[i];
      if (!pt || !pt.active) {
        slot.mesh.visible = false;
        continue;
      }
      slot.mesh.visible = true;
      slot.mesh.position.set(to3DX(pt.x), pt.z * 0.08 + 0.3, to3DZ(pt.y));
      const alpha = Math.max(0.05, pt.life / pt.maxLife);
      const s = (pt.size / 3.2) * alpha;
      slot.mesh.scale.setScalar(s);
      slot.mat.opacity = alpha;
      slot.mat.color.set(
        pt.colorType === 'primary'
          ? this.themeColors.primary
          : pt.colorType === 'secondary'
            ? this.themeColors.secondary
            : pt.colorType === 'danger'
              ? this.themeColors.danger
              : this.themeColors.text
      );
    }

    // 11. Waypoint Ring
    if (waypoint && world.phase === 'playing') {
      this.waypointMesh.position.set(
        to3DX(waypoint.x),
        0.08,
        to3DZ(waypoint.y)
      );
      this.waypointMat.opacity = 0.68;
      this.waypointMesh.scale.setScalar(1 + Math.sin(elapsed * 8) * 0.15);
    } else {
      this.waypointMat.opacity = 0;
    }

    // 12. 360° Free-Orbit Camera + Pitch + Zoom + Wall Collision Pull-In
    const px3d = to3DX(world.player.x);
    const pz3d = to3DZ(world.player.y);

    if (world.phase === 'title') {
      const tourAngle = elapsed * 0.2;
      _camGoal.set(
        Math.cos(tourAngle) * 52,
        24,
        Math.sin(tourAngle) * 40 - 8
      );
      _lookGoal.set(0, 4.0, -14);
    } else {
      const baseDist =
        this.cameraPreset === 'hero'
          ? 14
          : this.cameraPreset === 'tactical'
            ? 38
            : 26;
      const dist = Math.max(9, baseDist + this.zoomOffset);
      const horizDist = Math.cos(this.orbitPitch) * dist;
      const height = Math.max(2.6, Math.sin(this.orbitPitch) * dist + 1.6);

      const angle =
        this.cameraPreset === 'hero'
          ? Math.PI / 2 - world.player.facingAngle + Math.PI + this.orbitYaw
          : this.orbitYaw;
      this.lastEffectiveYaw = angle;

      _camGoal.set(
        px3d + Math.sin(angle) * horizDist,
        height,
        pz3d + Math.cos(angle) * horizDist
      );

      if (this.cameraPreset === 'hero') {
        _lookGoal.set(
          px3d + Math.cos(world.player.facingAngle) * 3.0,
          2.2,
          pz3d + Math.sin(world.player.facingAngle) * 3.0
        );
      } else {
        _lookGoal.set(px3d, 1.8, pz3d);
      }

      // Camera-Wall Collision Pull-In against skyscrapers
      _rayDir.subVectors(_camGoal, _lookGoal);
      let minT = 1;
      for (const box of this.buildingBoxes) {
        const hitT = intersectSegmentAABB(
          _lookGoal.x,
          _lookGoal.y,
          _lookGoal.z,
          _rayDir.x,
          _rayDir.y,
          _rayDir.z,
          box
        );
        if (hitT !== null && hitT < minT) {
          minT = hitT;
        }
      }
      if (minT < 1) {
        const safeT = Math.max(0.22, minT - 0.08);
        _camGoal.copy(_lookGoal).addScaledVector(_rayDir, safeT);
      }
    }

    // Camera Shake Trauma
    const shakeMag = world.shakeTrauma * world.shakeTrauma * 1.1;
    if (shakeMag > 0.001) {
      _camGoal.x += (Math.random() - 0.5) * 2 * shakeMag;
      _camGoal.y += (Math.random() - 0.5) * 1.4 * shakeMag;
      _camGoal.z += (Math.random() - 0.5) * 2 * shakeMag;
    }

    const dampLambda = world.phase === 'title' ? 3 : 10;
    this.camera.position.x = THREE.MathUtils.damp(
      this.camera.position.x,
      _camGoal.x,
      dampLambda,
      dt
    );
    this.camera.position.y = THREE.MathUtils.damp(
      this.camera.position.y,
      _camGoal.y,
      dampLambda,
      dt
    );
    this.camera.position.z = THREE.MathUtils.damp(
      this.camera.position.z,
      _camGoal.z,
      dampLambda,
      dt
    );

    _lookCurrent.x = THREE.MathUtils.damp(
      _lookCurrent.x,
      _lookGoal.x,
      dampLambda + 2,
      dt
    );
    _lookCurrent.y = THREE.MathUtils.damp(
      _lookCurrent.y,
      _lookGoal.y,
      dampLambda + 2,
      dt
    );
    _lookCurrent.z = THREE.MathUtils.damp(
      _lookCurrent.z,
      _lookGoal.z,
      dampLambda + 2,
      dt
    );
    this.camera.lookAt(_lookCurrent);

    // Move shadow-casting directional light cleanly with player
    this.dirLight.position.set(px3d + 32, 52, pz3d + 28);
    this.dirLight.target.position.set(px3d, 0, pz3d);
    this.dirLight.target.updateMatrixWorld();

    this.renderer.render(this.scene, this.camera);
  }

  public dispose() {
    if (this.disposed) return;
    this.disposed = true;

    this.texPack.dispose();
    this.skyTex.dispose();
    for (const vis of this.districtVisuals.values()) {
      vis.spriteMat.map?.dispose();
    }
    for (const rig of this.informantRigs.values()) {
      rig.spriteMat.map?.dispose();
    }
    for (const bb of this.billboards) {
      bb.mat.map?.dispose();
    }

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Sprite) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material?.dispose();
        }
      }
    });

    this.envRenderTarget.dispose();
    this.pmremGenerator.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
