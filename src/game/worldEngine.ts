export type GamePhase = 'title' | 'playing' | 'paused' | 'gameover';

export type DistrictId =
  | 'whoami'
  | 'journey'
  | 'arsenal'
  | 'skills'
  | 'platforms'
  | 'operations'
  | 'certs'
  | 'intel';

export interface DistrictNode {
  id: DistrictId;
  code: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  radius: number;
  unlocked: boolean;
  xpReward: number;
}

export interface CityBlock {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  heightMeters: number;
}

export type EnemyKind = 'scanner_drone' | 'firewall_hunter' | 'packet_turret';

export interface EnemyUnit {
  id: string;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  homeX: number;
  homeY: number;
  patrolAngle: number;
  hp: number;
  maxHp: number;
  stunTimer: number;
  overloadTimer: number;
  telegraphTimer: number;
  cooldownTimer: number;
  attackActiveTimer: number;
  hitFlashTimer: number;
  facingAngle: number;
}

export type EquipmentId = 'blaster' | 'railgun' | 'cloak';

export interface ExploitBolt {
  id: string;
  kind: 'blaster' | 'railgun';
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  radius: number;
  pierceIds: string[];
}

export interface CollectibleItem {
  id: string;
  kind: 'shard' | 'core' | 'crate';
  x: number;
  y: number;
  collected: boolean;
}

export interface StreetInformant {
  id: string;
  name: string;
  role: string;
  x: number;
  y: number;
  message: string;
  activated: boolean;
}

export interface TrafficVehicle {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  axis: 'x' | 'y';
  minBound: number;
  maxBound: number;
  speed: number;
  dir: 1 | -1;
  facingAngle: number;
  hueVariant: 'primary' | 'secondary' | 'white';
}

export interface ParticleSlot {
  active: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  size: number;
  colorType: 'primary' | 'secondary' | 'danger' | 'white';
}

export interface PulseRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  kind: 'player' | 'enemy';
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  facingAngle: number;
  gaitPhase: number;
  hp: number;
  maxHp: number;
  ghostHp: number;
  energy: number;
  maxEnergy: number;
  activeEquipment: EquipmentId;
  railgunAmmo: number;
  maxRailgunAmmo: number;
  cloakTimer: number;
  cloakCooldown: number;
  dashTimer: number;
  dashCooldown: number;
  pulseCooldown: number;
  boltCooldown: number;
  invulnTimer: number;
  hitFlashTimer: number;
}

export interface CompanionState {
  x: number;
  y: number;
  hoverPhase: number;
  guideAngle: number;
}

export interface InputSnapshot {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  cameraYaw?: number;
  dashPressed: boolean;
  pulsePressed: boolean;
  boltPressed?: boolean;
  selectEquipment?: EquipmentId | null;
  activateCloakPressed?: boolean;
  interactPressed: boolean;
  aimAngle?: number;
}

export interface WorldEvents {
  unlockedDistrict: DistrictNode | null;
  pickedUpItem: 'shard' | 'core' | 'crate' | null;
  activatedInformant: StreetInformant | null;
  playerHit: boolean;
  playerDashed: boolean;
  playerPulsed: boolean;
  playerFiredBolt: boolean;
  playerFiredRailgun: boolean;
  playerCloaked: boolean;
  enemyOverloaded: boolean;
  enemyTelegraphStarted: boolean;
  secondaryBonusAwarded: boolean;
  outcome: 'none' | 'victory' | 'defeat';
}

export interface BreachOption {
  label: string;
  code: string;
  isCorrect: boolean;
}

export interface BreachChallengeSpec {
  districtId: DistrictId;
  terminalTitle: string;
  prompt: string;
  hint: string;
  options: BreachOption[];
}

export interface MissionProgressSummary {
  districtsUnlocked: number;
  districtsTotal: number;
  overloadsCount: number;
  overloadsTarget: number;
  cratesCollected: number;
  cratesTarget: number;
  informantsActivated: number;
  informantsTarget: number;
  secondaryCompleted: boolean;
  nearestDistrict: DistrictNode | null;
  nearestDistanceMeters: number;
}

export interface CyberWorldState {
  phase: GamePhase;
  elapsedSeconds: number;
  score: number;
  bestScore: number;
  overloadsCount: number;
  cratesCollected: number;
  informantsActivated: number;
  secondaryBonusAwarded: boolean;
  alertLevel: 0 | 1 | 2 | 3;
  alertDecayTimer: number;
  hitstopTimer: number;
  shakeTrauma: number;
  player: PlayerState;
  companion: CompanionState;
  districts: DistrictNode[];
  blocks: CityBlock[];
  enemies: EnemyUnit[];
  informants: StreetInformant[];
  vehicles: TrafficVehicle[];
  bolts: ExploitBolt[];
  collectibles: CollectibleItem[];
  particles: ParticleSlot[];
  particleCursor: number;
  pulseRings: PulseRing[];
  activeDistrictId: DistrictId | null;
  nearbyDistrictId: DistrictId | null;
  nearbyInformantId: string | null;
  lastInformantMessage: string | null;
  victory: boolean;
}

export const WORLD_WIDTH = 2200;
export const WORLD_HEIGHT = 1500;
const MAX_PARTICLES = 150;
let boltCounter = 0;

export const INITIAL_BLOCKS: CityBlock[] = [
  { x: 420, y: 260, w: 180, h: 130, label: 'RELAY-01', heightMeters: 16 },
  { x: 960, y: 210, w: 220, h: 120, label: 'CORE-AUTH', heightMeters: 21 },
  { x: 1580, y: 250, w: 190, h: 140, label: 'PROXY-WEST', heightMeters: 17 },
  { x: 430, y: 690, w: 170, h: 160, label: 'NET-VAULT', heightMeters: 19 },
  { x: 780, y: 650, w: 140, h: 140, label: 'NEXUS-WEST', heightMeters: 23 },
  { x: 1280, y: 650, w: 140, h: 140, label: 'NEXUS-EAST', heightMeters: 23 },
  { x: 1560, y: 690, w: 180, h: 150, label: 'APK-FORGE', heightMeters: 18 },
  { x: 450, y: 1110, w: 200, h: 120, label: 'CTF-NODE', heightMeters: 15 },
  { x: 1540, y: 1110, w: 210, h: 120, label: 'UPLINK-TX', heightMeters: 20 },
];

export const INITIAL_DISTRICTS: Omit<DistrictNode, 'unlocked'>[] = [
  {
    id: 'whoami',
    code: 'NODE-01',
    title: 'WHOAMI HQ',
    subtitle: 'Identity & Dossier',
    x: 1100,
    y: 550,
    radius: 56,
    xpReward: 150,
  },
  {
    id: 'journey',
    code: 'NODE-02',
    title: 'JOURNEY ARCHIVE',
    subtitle: 'Esperiya · Infoziant · CET',
    x: 720,
    y: 350,
    radius: 52,
    xpReward: 150,
  },
  {
    id: 'arsenal',
    code: 'NODE-03',
    title: 'ARSENAL ARMORY',
    subtitle: '36 Security Tools',
    x: 300,
    y: 510,
    radius: 54,
    xpReward: 200,
  },
  {
    id: 'skills',
    code: 'NODE-04',
    title: 'OFFENSIVE LAB',
    subtitle: 'Web · Infra · Mobile',
    x: 1450,
    y: 420,
    radius: 52,
    xpReward: 150,
  },
  {
    id: 'platforms',
    code: 'NODE-05',
    title: 'TRAINING ARENA',
    subtitle: 'THM · HTB · OffSec PG',
    x: 1880,
    y: 520,
    radius: 54,
    xpReward: 200,
  },
  {
    id: 'operations',
    code: 'NODE-06',
    title: 'FIELD OPS PLAZA',
    subtitle: 'BroncoCTF · CREST · CDAC',
    x: 290,
    y: 1030,
    radius: 54,
    xpReward: 200,
  },
  {
    id: 'certs',
    code: 'NODE-07',
    title: 'ROADMAP CITADEL',
    subtitle: 'Cert Targets & Resume PDF',
    x: 1100,
    y: 1200,
    radius: 56,
    xpReward: 200,
  },
  {
    id: 'intel',
    code: 'NODE-08',
    title: 'INTEL & UPLINK',
    subtitle: 'Field Reports & Contact',
    x: 1880,
    y: 1040,
    radius: 54,
    xpReward: 200,
  },
];

export const BREACH_CHALLENGES: Record<DistrictId, BreachChallengeSpec> = {
  whoami: {
    districtId: 'whoami',
    terminalTitle: 'AUTH GATEWAY // IDENTITY CHECK',
    prompt:
      'Execute the command sequence that verifies the current shell operator identity and privileges:',
    hint: 'Standard Unix identity & group enumeration command.',
    options: [
      { label: 'Query User & UID', code: 'whoami && id', isCorrect: true },
      { label: 'Flush DNS Cache', code: 'resolvectl flush-caches', isCorrect: false },
      { label: 'Reset Interface', code: 'ip link set eth0 down', isCorrect: false },
    ],
  },
  journey: {
    districtId: 'journey',
    terminalTitle: 'TIMELINE VAULT // DESIGN REVIEW',
    prompt:
      'During Esperiya Studio architecture review, which action catches authentication & logic misconfigurations earliest?',
    hint: 'Reviewing trust boundaries before deployment.',
    options: [
      { label: 'Architecture Threat Review', code: 'audit --trust-boundaries', isCorrect: true },
      { label: 'Disable TLS Logs', code: 'chmod 777 /var/log/tls', isCorrect: false },
      { label: 'Expose Debug Port', code: 'expose --port 9229 --public', isCorrect: false },
    ],
  },
  arsenal: {
    districtId: 'arsenal',
    terminalTitle: 'PROXY NODE // TRAFFIC INTERCEPT',
    prompt:
      'Select the default intercept proxy listener address used by Burp Suite to capture browser HTTP/HTTPS requests:',
    hint: 'Loopback IP on standard proxy port 8080.',
    options: [
      { label: 'Loopback Proxy', code: '127.0.0.1:8080', isCorrect: true },
      { label: 'SSH Daemon', code: '0.0.0.0:22', isCorrect: false },
      { label: 'DNS Resolver', code: '8.8.8.8:53', isCorrect: false },
    ],
  },
  skills: {
    districtId: 'skills',
    terminalTitle: 'RECON ENGINE // SERVICE PROBE',
    prompt:
      'Choose the Nmap command that performs SYN stealth scan with service version detection across open ports:',
    hint: '-sS for SYN scan, -sV for service versions.',
    options: [
      { label: 'Stealth + Version Scan', code: 'nmap -sS -sV -T4 target', isCorrect: true },
      { label: 'Local File Copy', code: 'cp -rf /etc/hosts /tmp/', isCorrect: false },
      { label: 'Archive Logs', code: 'tar -czf logs.tgz /var/log', isCorrect: false },
    ],
  },
  platforms: {
    districtId: 'platforms',
    terminalTitle: 'LAB TELEMETRY // WEB DISCOVERY',
    prompt:
      'Which Gobuster mode enumerates hidden HTTP directories and endpoints on a TryHackMe / HTB web target?',
    hint: 'Directory brute-force subcommand.',
    options: [
      { label: 'Directory Mode', code: 'gobuster dir -u http://target -w wordlist.txt', isCorrect: true },
      { label: 'Kernel Module', code: 'modprobe tun', isCorrect: false },
      { label: 'Disk Usage', code: 'df -h /dev/sda1', isCorrect: false },
    ],
  },
  operations: {
    districtId: 'operations',
    terminalTitle: 'CTF TELEMETRY // PACKET CAPTURE',
    prompt:
      'In a time-boxed CTF forensic challenge, which filter isolates HTTP POST traffic inside Wireshark?',
    hint: 'Filter by protocol and request method.',
    options: [
      { label: 'HTTP Method Filter', code: 'http.request.method == "POST"', isCorrect: true },
      { label: 'ARP Broadcast', code: 'arp.opcode == 1', isCorrect: false },
      { label: 'ICMP Echo', code: 'icmp.type == 8', isCorrect: false },
    ],
  },
  certs: {
    districtId: 'certs',
    terminalTitle: 'APK SANDBOX // MOBILE AUDIT',
    prompt:
      'Which toolkit combination inspects decompiled Android Java/Kotlin sources alongside automated MASVS checks?',
    hint: 'Static decompiler + Mobile Security Framework.',
    options: [
      { label: 'Decompile & Audit', code: 'jadx-gui app.apk && mobsf-scan', isCorrect: true },
      { label: 'Audio Mixer', code: 'alsamixer -c 0', isCorrect: false },
      { label: 'Partition Table', code: 'fdisk -l /dev/nvme0n1', isCorrect: false },
    ],
  },
  intel: {
    districtId: 'intel',
    terminalTitle: 'DISPATCH UPLINK // PRIVILEGE CHECK',
    prompt:
      'On a Linux lab host, which command lists allowed sudo privileges for the current user during escalation triage?',
    hint: 'Sudo list flag.',
    options: [
      { label: 'List Sudo Rules', code: 'sudo -l', isCorrect: true },
      { label: 'Print Date', code: 'date -u', isCorrect: false },
      { label: 'Clear Terminal', code: 'tput reset', isCorrect: false },
    ],
  },
};

function createParticlePool(): ParticleSlot[] {
  const pool: ParticleSlot[] = [];
  for (let i = 0; i < MAX_PARTICLES; i++) {
    pool.push({
      active: false,
      x: 0,
      y: 0,
      z: 0,
      vx: 0,
      vy: 0,
      vz: 0,
      life: 0,
      maxLife: 0.4,
      size: 3,
      colorType: 'primary',
    });
  }
  return pool;
}

function createInitialEnemies(): EnemyUnit[] {
  return [
    {
      id: 'drone-west',
      kind: 'scanner_drone',
      x: 910,
      y: 550,
      vx: 0,
      vy: 0,
      radius: 17,
      homeX: 910,
      homeY: 550,
      patrolAngle: 0,
      hp: 2,
      maxHp: 2,
      stunTimer: 0,
      overloadTimer: 0,
      telegraphTimer: 0,
      cooldownTimer: 0.6,
      attackActiveTimer: 0,
      hitFlashTimer: 0,
      facingAngle: 0,
    },
    {
      id: 'drone-east',
      kind: 'scanner_drone',
      x: 1320,
      y: 550,
      vx: 0,
      vy: 0,
      radius: 17,
      homeX: 1320,
      homeY: 550,
      patrolAngle: Math.PI,
      hp: 2,
      maxHp: 2,
      stunTimer: 0,
      overloadTimer: 0,
      telegraphTimer: 0,
      cooldownTimer: 0.8,
      attackActiveTimer: 0,
      hitFlashTimer: 0,
      facingAngle: Math.PI,
    },
    {
      id: 'hunter-north',
      kind: 'firewall_hunter',
      x: 1280,
      y: 360,
      vx: 0,
      vy: 0,
      radius: 19,
      homeX: 1280,
      homeY: 360,
      patrolAngle: 0,
      hp: 2,
      maxHp: 2,
      stunTimer: 0,
      overloadTimer: 0,
      telegraphTimer: 0,
      cooldownTimer: 1.1,
      attackActiveTimer: 0,
      hitFlashTimer: 0,
      facingAngle: 0,
    },
    {
      id: 'hunter-south',
      kind: 'firewall_hunter',
      x: 780,
      y: 980,
      vx: 0,
      vy: 0,
      radius: 19,
      homeX: 780,
      homeY: 980,
      patrolAngle: 1.2,
      hp: 2,
      maxHp: 2,
      stunTimer: 0,
      overloadTimer: 0,
      telegraphTimer: 0,
      cooldownTimer: 1.0,
      attackActiveTimer: 0,
      hitFlashTimer: 0,
      facingAngle: 0,
    },
    {
      id: 'turret-southwest',
      kind: 'packet_turret',
      x: 560,
      y: 940,
      vx: 0,
      vy: 0,
      radius: 20,
      homeX: 560,
      homeY: 940,
      patrolAngle: 0,
      hp: 2,
      maxHp: 2,
      stunTimer: 0,
      overloadTimer: 0,
      telegraphTimer: 0,
      cooldownTimer: 1.4,
      attackActiveTimer: 0,
      hitFlashTimer: 0,
      facingAngle: 0,
    },
    {
      id: 'turret-southeast',
      kind: 'packet_turret',
      x: 1640,
      y: 940,
      vx: 0,
      vy: 0,
      radius: 20,
      homeX: 1640,
      homeY: 940,
      patrolAngle: 0,
      hp: 2,
      maxHp: 2,
      stunTimer: 0,
      overloadTimer: 0,
      telegraphTimer: 0,
      cooldownTimer: 1.6,
      attackActiveTimer: 0,
      hitFlashTimer: 0,
      facingAngle: 0,
    },
  ];
}

function createInitialInformants(): StreetInformant[] {
  return [
    {
      id: 'inf-boulevard',
      name: 'KAI-7',
      role: 'Recon Broker',
      x: 985,
      y: 745,
      message:
        'Tip: Press [2] to draw the Railbreaker Rifle — 1 piercing shot overloads any Sentinel instantly.',
      activated: false,
    },
    {
      id: 'inf-west',
      name: 'VEX-NODE',
      role: 'Packet Analyst',
      x: 630,
      y: 635,
      message:
        'Tip: Press [3] to engage Stealth Cloak — sentinels lose lock while you slip past road patrols.',
      activated: false,
    },
    {
      id: 'inf-east',
      name: 'NULL-BYTE',
      role: 'Red Team Scout',
      x: 1525,
      y: 625,
      message:
        'Tip: Supply Crates around Nexus blocks restore Integrity and reload +4 Railbreaker rounds.',
      activated: false,
    },
    {
      id: 'inf-south',
      name: 'SPECTRE',
      role: 'CTF Strategist',
      x: 960,
      y: 1120,
      message:
        'Tip: Drag anywhere on screen for full 360-degree camera orbit; WASD always moves where you look.',
      activated: false,
    },
  ];
}

function createInitialTraffic(): TrafficVehicle[] {
  return [
    {
      id: 'car-west-ave',
      x: 690,
      y: 260,
      vx: 0,
      vy: 150,
      axis: 'y',
      minBound: 140,
      maxBound: 1360,
      speed: 150,
      dir: 1,
      facingAngle: Math.PI / 2,
      hueVariant: 'primary',
    },
    {
      id: 'car-east-ave',
      x: 1490,
      y: 1220,
      vx: 0,
      vy: -165,
      axis: 'y',
      minBound: 140,
      maxBound: 1360,
      speed: 165,
      dir: -1,
      facingAngle: -Math.PI / 2,
      hueVariant: 'secondary',
    },
    {
      id: 'car-south-blvd',
      x: 360,
      y: 905,
      vx: 190,
      vy: 0,
      axis: 'x',
      minBound: 160,
      maxBound: 2040,
      speed: 190,
      dir: 1,
      facingAngle: 0,
      hueVariant: 'white',
    },
    {
      id: 'car-north-ring',
      x: 1840,
      y: 155,
      vx: -175,
      vy: 0,
      axis: 'x',
      minBound: 160,
      maxBound: 2040,
      speed: 175,
      dir: -1,
      facingAngle: Math.PI,
      hueVariant: 'primary',
    },
  ];
}

function createInitialCollectibles(): CollectibleItem[] {
  const shards: Array<[number, number]> = [
    [900, 480],
    [1310, 560],
    [680, 520],
    [1420, 740],
    [740, 740],
    [1100, 960],
    [310, 780],
    [1880, 780],
    [820, 1210],
    [1380, 1210],
  ];
  const cores: Array<[number, number]> = [
    [250, 260],
    [1920, 260],
    [1100, 705],
  ];
  const crates: Array<[number, number]> = [
    [945, 620],
    [1255, 860],
    [630, 1020],
    [1640, 460],
  ];

  return [
    ...shards.map(([x, y], i) => ({
      id: `shard-${i}`,
      kind: 'shard' as const,
      x,
      y,
      collected: false,
    })),
    ...cores.map(([x, y], i) => ({
      id: `core-${i}`,
      kind: 'core' as const,
      x,
      y,
      collected: false,
    })),
    ...crates.map(([x, y], i) => ({
      id: `crate-${i}`,
      kind: 'crate' as const,
      x,
      y,
      collected: false,
    })),
  ];
}

export function createInitialWorldState(
  initialPhase: GamePhase = 'title',
  bestScore = 0
): CyberWorldState {
  return {
    phase: initialPhase,
    elapsedSeconds: 0,
    score: 0,
    bestScore,
    overloadsCount: 0,
    cratesCollected: 0,
    informantsActivated: 0,
    secondaryBonusAwarded: false,
    alertLevel: 0,
    alertDecayTimer: 0,
    hitstopTimer: 0,
    shakeTrauma: 0,
    player: {
      x: 1100,
      y: 805,
      vx: 0,
      vy: 0,
      radius: 16,
      facingAngle: -Math.PI / 2,
      gaitPhase: 0,
      hp: 5,
      maxHp: 5,
      ghostHp: 5,
      energy: 100,
      maxEnergy: 100,
      activeEquipment: 'blaster',
      railgunAmmo: 6,
      maxRailgunAmmo: 12,
      cloakTimer: 0,
      cloakCooldown: 0,
      dashTimer: 0,
      dashCooldown: 0,
      pulseCooldown: 0,
      boltCooldown: 0,
      invulnTimer: 0,
      hitFlashTimer: 0,
    },
    companion: {
      x: 1070,
      y: 825,
      hoverPhase: 0,
      guideAngle: -Math.PI / 2,
    },
    districts: INITIAL_DISTRICTS.map((d) => ({ ...d, unlocked: false })),
    blocks: INITIAL_BLOCKS.map((b) => ({ ...b })),
    enemies: createInitialEnemies(),
    informants: createInitialInformants(),
    vehicles: createInitialTraffic(),
    bolts: [],
    collectibles: createInitialCollectibles(),
    particles: createParticlePool(),
    particleCursor: 0,
    pulseRings: [],
    activeDistrictId: null,
    nearbyDistrictId: null,
    nearbyInformantId: null,
    lastInformantMessage: null,
    victory: false,
  };
}

export function spawnParticles(
  state: CyberWorldState,
  x: number,
  y: number,
  count: number,
  speed: number,
  colorType: ParticleSlot['colorType']
) {
  for (let i = 0; i < count; i++) {
    const slot = state.particles[state.particleCursor];
    state.particleCursor = (state.particleCursor + 1) % state.particles.length;
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const mag = speed * (0.45 + Math.random() * 0.75);
    slot.active = true;
    slot.x = x;
    slot.y = y;
    slot.z = 8 + Math.random() * 14;
    slot.vx = Math.cos(angle) * mag;
    slot.vy = Math.sin(angle) * mag;
    slot.vz = 35 + Math.random() * 65;
    slot.maxLife = 0.28 + Math.random() * 0.25;
    slot.life = slot.maxLife;
    slot.size = 2.5 + Math.random() * 2.5;
    slot.colorType = colorType;
  }
}

export function resolveCircleRectCollision(
  entity: { x: number; y: number; radius: number },
  rect: { x: number; y: number; w: number; h: number }
) {
  const closestX = Math.max(rect.x, Math.min(entity.x, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(entity.y, rect.y + rect.h));
  const dx = entity.x - closestX;
  const dy = entity.y - closestY;
  const distSq = dx * dx + dy * dy;

  if (distSq < entity.radius * entity.radius) {
    const dist = Math.sqrt(distSq);
    if (dist > 0.0001) {
      const overlap = entity.radius - dist;
      entity.x += (dx / dist) * overlap;
      entity.y += (dy / dist) * overlap;
    } else {
      entity.y = rect.y - entity.radius;
    }
  }
}

export function unlockDistrictNode(
  state: CyberWorldState,
  districtId: DistrictId,
  bonusXp = 0
): { unlockedNow: DistrictNode | null; victory: boolean } {
  const target = state.districts.find((d) => d.id === districtId) ?? null;
  if (!target) {
    return { unlockedNow: null, victory: false };
  }

  let unlockedNow: DistrictNode | null = null;
  if (!target.unlocked) {
    target.unlocked = true;
    state.score += target.xpReward + bonusXp;
    state.bestScore = Math.max(state.bestScore, state.score);
    state.player.hp = Math.min(state.player.maxHp, state.player.hp + 1);
    state.hitstopTimer = 0.045;
    state.shakeTrauma = Math.min(1, state.shakeTrauma + 0.35);
    spawnParticles(state, target.x, target.y, 24, 240, 'secondary');
    unlockedNow = target;
  }

  state.activeDistrictId = target.id;
  if (state.districts.every((d) => d.unlocked)) {
    state.victory = true;
    state.phase = 'gameover';
    return { unlockedNow, victory: true };
  }

  return { unlockedNow, victory: false };
}

export function findNearestLockedDistrict(
  state: CyberWorldState
): DistrictNode | null {
  let best: DistrictNode | null = null;
  let bestDist = Infinity;
  for (const d of state.districts) {
    if (d.unlocked) continue;
    const dist = Math.hypot(d.x - state.player.x, d.y - state.player.y);
    if (dist < bestDist) {
      bestDist = dist;
      best = d;
    }
  }
  return best;
}

export function getMissionProgress(
  state: CyberWorldState
): MissionProgressSummary {
  const nearestDistrict = findNearestLockedDistrict(state);
  const distUnits = nearestDistrict
    ? Math.hypot(
        nearestDistrict.x - state.player.x,
        nearestDistrict.y - state.player.y
      )
    : 0;
  return {
    districtsUnlocked: state.districts.filter((d) => d.unlocked).length,
    districtsTotal: state.districts.length,
    overloadsCount: state.overloadsCount,
    overloadsTarget: 4,
    cratesCollected: state.cratesCollected,
    cratesTarget: 3,
    informantsActivated: state.informantsActivated,
    informantsTarget: 2,
    secondaryCompleted:
      state.overloadsCount >= 4 &&
      state.cratesCollected >= 3 &&
      state.informantsActivated >= 2,
    nearestDistrict,
    nearestDistanceMeters: Math.round(distUnits * 0.1),
  };
}

function checkAndAwardSecondaryBonus(
  state: CyberWorldState,
  events: WorldEvents
) {
  if (state.secondaryBonusAwarded) return;
  if (
    state.overloadsCount >= 4 &&
    state.cratesCollected >= 3 &&
    state.informantsActivated >= 2
  ) {
    state.secondaryBonusAwarded = true;
    state.score += 250;
    state.bestScore = Math.max(state.bestScore, state.score);
    events.secondaryBonusAwarded = true;
  }
}

export function stepCyberWorld(
  state: CyberWorldState,
  rawDt: number,
  input: InputSnapshot
): WorldEvents {
  const events: WorldEvents = {
    unlockedDistrict: null,
    pickedUpItem: null,
    activatedInformant: null,
    playerHit: false,
    playerDashed: false,
    playerPulsed: false,
    playerFiredBolt: false,
    playerFiredRailgun: false,
    playerCloaked: false,
    enemyOverloaded: false,
    enemyTelegraphStarted: false,
    secondaryBonusAwarded: false,
    outcome: 'none',
  };

  if (state.phase !== 'playing') {
    return events;
  }

  const dt = Math.min(Math.max(rawDt, 0), 0.05);

  // Decay camera shake and ghost HP bar in real dt even during hitstop
  state.shakeTrauma = Math.max(0, state.shakeTrauma - dt * 1.9);
  state.player.ghostHp = Math.max(
    state.player.hp,
    state.player.ghostHp - dt * 1.6
  );

  // Update particles & pulse rings in real dt
  for (let i = 0; i < state.particles.length; i++) {
    const p = state.particles[i];
    if (!p.active) continue;
    p.life -= dt;
    if (p.life <= 0) {
      p.active = false;
      continue;
    }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.z = Math.max(0, p.z + p.vz * dt);
    p.vz -= 190 * dt;
    p.vx *= 0.92;
    p.vy *= 0.92;
  }

  for (let i = state.pulseRings.length - 1; i >= 0; i--) {
    const ring = state.pulseRings[i];
    ring.radius += dt * (ring.kind === 'player' ? 540 : 320);
    ring.alpha = Math.max(0, 1 - ring.radius / ring.maxRadius);
    if (ring.radius >= ring.maxRadius) {
      state.pulseRings.splice(i, 1);
    }
  }

  if (state.hitstopTimer > 0) {
    state.hitstopTimer = Math.max(0, state.hitstopTimer - dt);
    return events;
  }

  state.elapsedSeconds += dt;
  const p = state.player;
  p.dashTimer = Math.max(0, p.dashTimer - dt);
  p.dashCooldown = Math.max(0, p.dashCooldown - dt);
  p.pulseCooldown = Math.max(0, p.pulseCooldown - dt);
  p.boltCooldown = Math.max(0, p.boltCooldown - dt);
  p.cloakTimer = Math.max(0, p.cloakTimer - dt);
  p.cloakCooldown = Math.max(0, p.cloakCooldown - dt);
  p.invulnTimer = Math.max(0, p.invulnTimer - dt);
  p.hitFlashTimer = Math.max(0, p.hitFlashTimer - dt);
  p.energy = Math.min(p.maxEnergy, p.energy + dt * 18);

  // Threat alert decay
  if (state.alertLevel > 0) {
    state.alertDecayTimer -= dt;
    if (state.alertDecayTimer <= 0) {
      state.alertLevel = (state.alertLevel - 1) as 0 | 1 | 2 | 3;
      state.alertDecayTimer = state.alertLevel > 0 ? 7.5 : 0;
    }
  }

  // Equipment Selection & Stealth Cloak activation
  if (input.selectEquipment) {
    p.activeEquipment = input.selectEquipment;
    if (
      input.selectEquipment === 'cloak' &&
      p.cloakCooldown <= 0 &&
      p.energy >= 28
    ) {
      p.cloakTimer = 4.5;
      p.cloakCooldown = 8.0;
      p.energy -= 28;
      state.alertLevel = 0;
      events.playerCloaked = true;
      spawnParticles(state, p.x, p.y, 14, 150, 'primary');
    }
  } else if (
    input.activateCloakPressed &&
    p.cloakCooldown <= 0 &&
    p.energy >= 28
  ) {
    p.activeEquipment = 'cloak';
    p.cloakTimer = 4.5;
    p.cloakCooldown = 8.0;
    p.energy -= 28;
    state.alertLevel = 0;
    events.playerCloaked = true;
    spawnParticles(state, p.x, p.y, 14, 150, 'primary');
  }

  // Camera-relative movement vector
  const rawX = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const rawY = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  let moveX = rawX;
  let moveY = rawY;
  const rawLen = Math.hypot(rawX, rawY);
  if (rawLen > 0) {
    const yaw = input.cameraYaw ?? 0;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    moveX = (rawX * cosY + rawY * sinY) / rawLen;
    moveY = (-rawX * sinY + rawY * cosY) / rawLen;
    p.facingAngle = Math.atan2(moveY, moveX);
  }

  // Edge-triggered Dash
  if (input.dashPressed && p.dashCooldown <= 0 && p.energy >= 20) {
    p.dashTimer = 0.16;
    p.dashCooldown = 0.65;
    p.invulnTimer = Math.max(p.invulnTimer, 0.18);
    p.energy -= 20;
    events.playerDashed = true;
    spawnParticles(state, p.x, p.y, 10, 180, 'primary');
  }

  // Edge-triggered EMP Recon Pulse
  if (input.pulsePressed && p.pulseCooldown <= 0 && p.energy >= 35) {
    p.pulseCooldown = 1.25;
    p.energy -= 35;
    events.playerPulsed = true;
    state.hitstopTimer = 0.035;
    state.shakeTrauma = Math.min(1, state.shakeTrauma + 0.25);
    state.pulseRings.push({
      x: p.x,
      y: p.y,
      radius: 16,
      maxRadius: 230,
      alpha: 1,
      kind: 'player',
    });
    spawnParticles(state, p.x, p.y, 18, 220, 'primary');

    for (const enemy of state.enemies) {
      if (enemy.overloadTimer > 0) continue;
      const dist = Math.hypot(enemy.x - p.x, enemy.y - p.y);
      if (dist <= 230) {
        enemy.stunTimer = 3.2;
        enemy.telegraphTimer = 0;
        spawnParticles(state, enemy.x, enemy.y, 10, 150, 'secondary');
      }
    }
  }

  // Edge-triggered Equipment Attack (Exploit Blaster vs Railbreaker Rifle vs Cloak Trigger)
  if (input.boltPressed && p.boltCooldown <= 0) {
    const useRailgun =
      p.activeEquipment === 'railgun' && p.railgunAmmo > 0;
    const energyCost = useRailgun ? 16 : 12;

    if (p.activeEquipment === 'cloak' && p.cloakCooldown <= 0 && p.energy >= 28) {
      p.cloakTimer = 4.5;
      p.cloakCooldown = 8.0;
      p.energy -= 28;
      state.alertLevel = 0;
      events.playerCloaked = true;
      spawnParticles(state, p.x, p.y, 14, 150, 'primary');
    } else if (p.energy >= energyCost) {
      p.boltCooldown = useRailgun ? 0.44 : 0.26;
      p.energy -= energyCost;
      if (useRailgun) {
        p.railgunAmmo -= 1;
        events.playerFiredRailgun = true;
        state.shakeTrauma = Math.min(1, state.shakeTrauma + 0.16);
      } else {
        events.playerFiredBolt = true;
      }

      let fireAngle =
        typeof input.aimAngle === 'number' ? input.aimAngle : p.facingAngle;
      if (typeof input.aimAngle !== 'number') {
        let bestDist = useRailgun ? 480 : 340;
        for (const enemy of state.enemies) {
          if (enemy.overloadTimer > 0) continue;
          const dist = Math.hypot(enemy.x - p.x, enemy.y - p.y);
          if (dist < bestDist) {
            bestDist = dist;
            fireAngle = Math.atan2(enemy.y - p.y, enemy.x - p.x);
          }
        }
        p.facingAngle = fireAngle;
      }

      const boltSpeed = useRailgun ? 1150 : 760;
      state.bolts.push({
        id: `bolt-${++boltCounter}`,
        kind: useRailgun ? 'railgun' : 'blaster',
        x: p.x + Math.cos(fireAngle) * (p.radius + 10),
        y: p.y + Math.sin(fireAngle) * (p.radius + 10),
        vx: Math.cos(fireAngle) * boltSpeed,
        vy: Math.sin(fireAngle) * boltSpeed,
        life: useRailgun ? 0.85 : 0.72,
        radius: useRailgun ? 10 : 7,
        pierceIds: [],
      });
      spawnParticles(
        state,
        p.x + Math.cos(fireAngle) * 18,
        p.y + Math.sin(fireAngle) * 18,
        useRailgun ? 10 : 5,
        useRailgun ? 170 : 110,
        useRailgun ? 'secondary' : 'primary'
      );
    }
  }

  const baseSpeed = p.cloakTimer > 0 ? 345 : 285;
  const speed = p.dashTimer > 0 ? 640 : baseSpeed;
  p.vx = rawLen > 0 ? moveX * speed : 0;
  p.vy = rawLen > 0 ? moveY * speed : 0;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  if (rawLen > 0) {
    p.gaitPhase += Math.hypot(p.vx * dt, p.vy * dt) * 0.09;
  }

  // Clamp to world bounds
  p.x = Math.max(p.radius + 24, Math.min(WORLD_WIDTH - p.radius - 24, p.x));
  p.y = Math.max(p.radius + 24, Math.min(WORLD_HEIGHT - p.radius - 24, p.y));

  for (const block of state.blocks) {
    resolveCircleRectCollision(p, block);
  }

  // Update Companion Drone (Cipher-0X)
  state.companion.hoverPhase += dt * 2.6;
  const targetCompX =
    p.x -
    Math.cos(p.facingAngle) * 38 +
    Math.cos(state.companion.hoverPhase * 0.6) * 14;
  const targetCompY =
    p.y -
    Math.sin(p.facingAngle) * 38 +
    Math.sin(state.companion.hoverPhase * 0.6) * 14;
  const compLerp = 1 - Math.exp(-6.5 * dt);
  state.companion.x += (targetCompX - state.companion.x) * compLerp;
  state.companion.y += (targetCompY - state.companion.y) * compLerp;
  const nextLocked = findNearestLockedDistrict(state);
  if (nextLocked) {
    state.companion.guideAngle = Math.atan2(
      nextLocked.y - state.companion.y,
      nextLocked.x - state.companion.x
    );
  } else {
    state.companion.guideAngle = p.facingAngle;
  }

  // Update Autonomous Cyber Traffic Cruisers
  for (const v of state.vehicles) {
    v.x += v.vx * dt;
    v.y += v.vy * dt;
    if (v.axis === 'y') {
      if (v.y > v.maxBound) {
        v.y = v.minBound;
      } else if (v.y < v.minBound) {
        v.y = v.maxBound;
      }
    } else {
      if (v.x > v.maxBound) {
        v.x = v.minBound;
      } else if (v.x < v.minBound) {
        v.x = v.maxBound;
      }
    }
  }

  // Update Exploit Bolts & Railbreaker Beams
  for (let i = state.bolts.length - 1; i >= 0; i--) {
    const bolt = state.bolts[i];
    bolt.life -= dt;
    bolt.x += bolt.vx * dt;
    bolt.y += bolt.vy * dt;

    let removeBolt =
      bolt.life <= 0 ||
      bolt.x < 24 ||
      bolt.x > WORLD_WIDTH - 24 ||
      bolt.y < 24 ||
      bolt.y > WORLD_HEIGHT - 24;

    if (!removeBolt) {
      for (const block of state.blocks) {
        if (
          bolt.x >= block.x &&
          bolt.x <= block.x + block.w &&
          bolt.y >= block.y &&
          bolt.y <= block.y + block.h
        ) {
          removeBolt = true;
          spawnParticles(state, bolt.x, bolt.y, 6, 120, 'primary');
          break;
        }
      }
    }

    if (!removeBolt) {
      for (const enemy of state.enemies) {
        if (enemy.overloadTimer > 0) continue;
        if (bolt.pierceIds.includes(enemy.id)) continue;
        const dist = Math.hypot(enemy.x - bolt.x, enemy.y - bolt.y);
        if (dist <= enemy.radius + bolt.radius) {
          bolt.pierceIds.push(enemy.id);
          if (bolt.kind === 'blaster') {
            removeBolt = true;
          }
          enemy.hitFlashTimer = 0.14;
          const dmg =
            bolt.kind === 'railgun' || enemy.stunTimer > 0 ? 2 : 1;
          enemy.hp = Math.max(0, enemy.hp - dmg);
          enemy.telegraphTimer = 0;

          state.alertLevel = Math.min(3, state.alertLevel + 1) as 0 | 1 | 2 | 3;
          state.alertDecayTimer = 8.5;

          if (enemy.hp <= 0) {
            enemy.overloadTimer = 6.5;
            enemy.stunTimer = 0;
            state.overloadsCount += 1;
            state.score += 45;
            state.bestScore = Math.max(state.bestScore, state.score);
            state.hitstopTimer = 0.035;
            state.shakeTrauma = Math.min(1, state.shakeTrauma + 0.25);
            events.enemyOverloaded = true;
            spawnParticles(state, enemy.x, enemy.y, 18, 220, 'secondary');
            checkAndAwardSecondaryBonus(state, events);
          } else {
            enemy.stunTimer = Math.max(enemy.stunTimer, 0.7);
            spawnParticles(state, enemy.x, enemy.y, 8, 160, 'primary');
          }
          if (removeBolt) break;
        }
      }
    }

    if (removeBolt) {
      state.bolts.splice(i, 1);
    }
  }

  // Check proximity to Districts
  let nearest: DistrictNode | null = null;
  let nearestDist = Infinity;
  for (const d of state.districts) {
    const dist = Math.hypot(d.x - p.x, d.y - p.y);
    if (dist <= d.radius + p.radius + 26 && dist < nearestDist) {
      nearest = d;
      nearestDist = dist;
    }
  }
  state.nearbyDistrictId = nearest ? nearest.id : null;

  // Check proximity to Street Informants
  let nearestInf: StreetInformant | null = null;
  let nearestInfDist = Infinity;
  for (const inf of state.informants) {
    const dist = Math.hypot(inf.x - p.x, inf.y - p.y);
    if (dist <= 52 && dist < nearestInfDist) {
      nearestInf = inf;
      nearestInfDist = dist;
    }
  }
  state.nearbyInformantId = nearestInf ? nearestInf.id : null;

  if (input.interactPressed) {
    if (nearest) {
      const { unlockedNow, victory } = unlockDistrictNode(state, nearest.id);
      if (unlockedNow) {
        events.unlockedDistrict = unlockedNow;
      }
      if (victory) {
        events.outcome = 'victory';
        return events;
      }
    } else if (nearestInf) {
      if (!nearestInf.activated) {
        nearestInf.activated = true;
        state.informantsActivated += 1;
        state.score += 35;
        state.bestScore = Math.max(state.bestScore, state.score);
        checkAndAwardSecondaryBonus(state, events);
      }
      state.lastInformantMessage = `${nearestInf.name}: ${nearestInf.message}`;
      events.activatedInformant = nearestInf;
      spawnParticles(state, nearestInf.x, nearestInf.y, 12, 130, 'primary');
    }
  }

  // Collectibles (Shards, Cores, Supply Crates)
  for (const item of state.collectibles) {
    if (item.collected) continue;
    const dist = Math.hypot(item.x - p.x, item.y - p.y);
    if (dist <= p.radius + 18) {
      item.collected = true;
      if (item.kind === 'shard') {
        state.score += 25;
        spawnParticles(state, item.x, item.y, 8, 130, 'primary');
      } else if (item.kind === 'core') {
        state.score += 50;
        p.hp = Math.min(p.maxHp, p.hp + 1);
        p.energy = Math.min(p.maxEnergy, p.energy + 35);
        spawnParticles(state, item.x, item.y, 12, 160, 'secondary');
      } else {
        // Supply Crate
        state.score += 60;
        state.cratesCollected += 1;
        p.hp = Math.min(p.maxHp, p.hp + 1);
        p.energy = Math.min(p.maxEnergy, p.energy + 45);
        p.railgunAmmo = Math.min(p.maxRailgunAmmo, p.railgunAmmo + 4);
        spawnParticles(state, item.x, item.y, 16, 185, 'secondary');
        checkAndAwardSecondaryBonus(state, events);
      }
      state.bestScore = Math.max(state.bestScore, state.score);
      events.pickedUpItem = item.kind;
    }
  }

  // Enemy AI & Telegraph Attacks (Stealth Cloak suppresses aggro!)
  const unlockedCount = state.districts.filter((d) => d.unlocked).length;
  const speedScale = 1 + unlockedCount * 0.05 + state.alertLevel * 0.06;
  const playerCloaked = p.cloakTimer > 0;
  let activeAttackTokens = state.enemies.filter(
    (e) => e.telegraphTimer > 0 || e.attackActiveTimer > 0
  ).length;

  for (const enemy of state.enemies) {
    enemy.hitFlashTimer = Math.max(0, enemy.hitFlashTimer - dt);

    if (enemy.overloadTimer > 0) {
      enemy.overloadTimer = Math.max(0, enemy.overloadTimer - dt);
      if (enemy.overloadTimer <= 0) {
        enemy.hp = enemy.maxHp;
        enemy.cooldownTimer = 1.2;
      }
      continue;
    }

    if (enemy.stunTimer > 0) {
      enemy.stunTimer = Math.max(0, enemy.stunTimer - dt);
      continue;
    }
    enemy.cooldownTimer = Math.max(0, enemy.cooldownTimer - dt);
    enemy.attackActiveTimer = Math.max(0, enemy.attackActiveTimer - dt);

    const dx = p.x - enemy.x;
    const dy = p.y - enemy.y;
    const distToPlayer = Math.hypot(dx, dy);

    if (enemy.kind === 'scanner_drone') {
      enemy.patrolAngle += dt * 0.85 * speedScale;
      const targetX = enemy.homeX + Math.cos(enemy.patrolAngle) * 140;
      const targetY = enemy.homeY + Math.sin(enemy.patrolAngle) * 105;
      enemy.vx = (targetX - enemy.x) * 3.2;
      enemy.vy = (targetY - enemy.y) * 3.2;
      enemy.x += enemy.vx * dt;
      enemy.y += enemy.vy * dt;
      enemy.facingAngle = Math.atan2(enemy.vy, enemy.vx);
    } else if (enemy.kind === 'firewall_hunter') {
      if (enemy.telegraphTimer > 0) {
        enemy.telegraphTimer -= dt;
        if (enemy.telegraphTimer <= 0) {
          enemy.attackActiveTimer = 0.28;
          const angle = Math.atan2(dy, dx);
          enemy.vx = Math.cos(angle) * 430 * speedScale;
          enemy.vy = Math.sin(angle) * 430 * speedScale;
        }
      } else if (enemy.attackActiveTimer > 0) {
        enemy.x += enemy.vx * dt;
        enemy.y += enemy.vy * dt;
      } else if (!playerCloaked && distToPlayer < 330) {
        const angle = Math.atan2(dy, dx);
        enemy.facingAngle = angle;
        enemy.vx = Math.cos(angle) * 145 * speedScale;
        enemy.vy = Math.sin(angle) * 145 * speedScale;
        enemy.x += enemy.vx * dt;
        enemy.y += enemy.vy * dt;

        if (
          distToPlayer < 165 &&
          enemy.cooldownTimer <= 0 &&
          activeAttackTokens < 3
        ) {
          enemy.telegraphTimer = 0.48;
          enemy.cooldownTimer = 2.1;
          activeAttackTokens++;
          events.enemyTelegraphStarted = true;
        }
      } else {
        const hdx = enemy.homeX - enemy.x;
        const hdy = enemy.homeY - enemy.y;
        const hDist = Math.hypot(hdx, hdy);
        if (hDist > 8) {
          enemy.x += (hdx / hDist) * 110 * dt;
          enemy.y += (hdy / hDist) * 110 * dt;
          enemy.facingAngle = Math.atan2(hdy, hdx);
        }
      }
      for (const block of state.blocks) {
        resolveCircleRectCollision(enemy, block);
      }
    } else if (enemy.kind === 'packet_turret') {
      if (!playerCloaked) {
        enemy.facingAngle = Math.atan2(dy, dx);
      }
      if (enemy.telegraphTimer > 0) {
        enemy.telegraphTimer -= dt;
        if (enemy.telegraphTimer <= 0) {
          enemy.attackActiveTimer = 0.25;
          state.pulseRings.push({
            x: enemy.x,
            y: enemy.y,
            radius: 18,
            maxRadius: 155,
            alpha: 1,
            kind: 'enemy',
          });
          if (distToPlayer <= 155 && p.invulnTimer <= 0 && !playerCloaked) {
            applyPlayerDamage(state, enemy.x, enemy.y, events);
          }
        }
      } else if (
        !playerCloaked &&
        distToPlayer < 220 &&
        enemy.cooldownTimer <= 0 &&
        activeAttackTokens < 3
      ) {
        enemy.telegraphTimer = 0.6;
        enemy.cooldownTimer = 2.6;
        activeAttackTokens++;
        events.enemyTelegraphStarted = true;
      }
    }

    // Contact hazard check (Cloak avoids turret sensors, direct contact still hits unless invuln)
    if (
      !playerCloaked &&
      p.invulnTimer <= 0 &&
      Math.hypot(p.x - enemy.x, p.y - enemy.y) < p.radius + enemy.radius
    ) {
      applyPlayerDamage(state, enemy.x, enemy.y, events);
    }

    if (p.hp <= 0) {
      state.phase = 'gameover';
      state.victory = false;
      events.outcome = 'defeat';
      return events;
    }
  }

  return events;
}

function applyPlayerDamage(
  state: CyberWorldState,
  sourceX: number,
  sourceY: number,
  events: WorldEvents
) {
  const p = state.player;
  p.hp = Math.max(0, p.hp - 1);
  p.invulnTimer = 1.1;
  p.hitFlashTimer = 0.14;
  state.hitstopTimer = 0.055;
  state.shakeTrauma = Math.min(1, state.shakeTrauma + 0.55);
  events.playerHit = true;

  const angle = Math.atan2(p.y - sourceY, p.x - sourceX);
  p.x += Math.cos(angle) * 24;
  p.y += Math.sin(angle) * 24;
  spawnParticles(state, p.x, p.y, 14, 210, 'danger');
}
