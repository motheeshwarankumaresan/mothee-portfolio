import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BREACH_CHALLENGES,
  createInitialWorldState,
  findNearestLockedDistrict,
  getMissionProgress,
  stepCyberWorld,
  unlockDistrictNode,
  type InputSnapshot,
} from './worldEngine';

const IDLE_INPUT: InputSnapshot = {
  up: false,
  down: false,
  left: false,
  right: false,
  dashPressed: false,
  pulsePressed: false,
  boltPressed: false,
  interactPressed: false,
};

test('createInitialWorldState spawns 8 locked portfolio districts and 3 enemy archetypes', () => {
  const world = createInitialWorldState('playing');
  assert.equal(world.districts.length, 8);
  assert.ok(world.districts.every((d) => !d.unlocked));

  const kinds = new Set(world.enemies.map((e) => e.kind));
  assert.ok(kinds.has('scanner_drone'));
  assert.ok(kinds.has('firewall_hunter'));
  assert.ok(kinds.has('packet_turret'));
});

test('stepCyberWorld clamps delta time and moves player responsively', () => {
  const world = createInitialWorldState('playing');
  const startY = world.player.y;

  stepCyberWorld(world, 0.5, { ...IDLE_INPUT, up: true });
  // Clamped dt (0.05s) * speed (285) = ~14.25 units
  const moved = startY - world.player.y;
  assert.ok(moved > 10 && moved < 20);
});

test('cameraYaw rotates WASD movement smoothly for 360-degree camera orbit', () => {
  const world = createInitialWorldState('playing');
  const startX = world.player.x;
  const startY = world.player.y;

  stepCyberWorld(world, 0.05, {
    ...IDLE_INPUT,
    up: true,
    cameraYaw: Math.PI / 2,
  });

  assert.ok(startX - world.player.x > 10);
  assert.ok(Math.abs(world.player.y - startY) < 1);
});

test('interacting near a district unlocks it, awards XP, and opens its dossier', () => {
  const world = createInitialWorldState('playing');
  const whoami = world.districts.find((d) => d.id === 'whoami')!;
  world.player.x = whoami.x;
  world.player.y = whoami.y;

  const events = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    interactPressed: true,
  });

  assert.equal(events.unlockedDistrict?.id, 'whoami');
  assert.equal(whoami.unlocked, true);
  assert.equal(world.score, whoami.xpReward);
  assert.equal(world.activeDistrictId, 'whoami');
});

test('EMP recon pulse stuns nearby enemies and consumes energy', () => {
  const world = createInitialWorldState('playing');
  const drone = world.enemies[0];
  world.player.x = drone.x + 50;
  world.player.y = drone.y;

  const events = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    pulsePressed: true,
  });

  assert.equal(events.playerPulsed, true);
  assert.ok(drone.stunTimer > 2);
  assert.ok(world.player.energy < 100);
});

test('Exploit Bolt fires at enemies and overloads stunned sentinels for bonus XP', () => {
  const world = createInitialWorldState('playing');
  const drone = world.enemies[0];
  drone.stunTimer = 2.0;
  world.player.x = drone.x - 75;
  world.player.y = drone.y;

  const fireEvents = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    boltPressed: true,
    aimAngle: 0,
  });
  assert.equal(fireEvents.playerFiredBolt, true);
  assert.equal(world.bolts.length, 1);

  // Step forward so bolt impacts stunned enemy
  const hitEvents = stepCyberWorld(world, 0.045, IDLE_INPUT);
  assert.equal(hitEvents.enemyOverloaded, true);
  assert.ok(drone.overloadTimer > 5);
  assert.equal(world.overloadsCount, 1);
  assert.equal(world.score, 45);
});

test('Railbreaker Rifle 1-hit overloads full-HP sentinels and Stealth Cloak clears alert', () => {
  const world = createInitialWorldState('playing');
  const hunter = world.enemies.find((e) => e.kind === 'firewall_hunter')!;
  world.player.x = hunter.x - 85;
  world.player.y = hunter.y;
  const startAmmo = world.player.railgunAmmo;

  const railEvents = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    selectEquipment: 'railgun',
    boltPressed: true,
    aimAngle: 0,
  });
  assert.equal(railEvents.playerFiredRailgun, true);
  assert.equal(world.player.railgunAmmo, startAmmo - 1);

  stepCyberWorld(world, 0.05, IDLE_INPUT);
  stepCyberWorld(world, 0.05, IDLE_INPUT);
  assert.ok(hunter.overloadTimer > 5);
  assert.ok(world.alertLevel >= 1);

  const cloakEvents = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    selectEquipment: 'cloak',
  });
  assert.equal(cloakEvents.playerCloaked, true);
  assert.ok(world.player.cloakTimer > 3);
  assert.equal(world.alertLevel, 0);
});

test('Supply Crates and Street Informants advance city mission checklist', () => {
  const world = createInitialWorldState('playing');
  const crate = world.collectibles.find((c) => c.kind === 'crate')!;
  const ammoBefore = world.player.railgunAmmo;
  world.player.x = crate.x;
  world.player.y = crate.y;

  const crateEv = stepCyberWorld(world, 0.016, IDLE_INPUT);
  assert.equal(crateEv.pickedUpItem, 'crate');
  assert.equal(world.cratesCollected, 1);
  assert.equal(world.player.railgunAmmo, ammoBefore + 4);

  const inf = world.informants[0];
  world.player.x = inf.x;
  world.player.y = inf.y;
  const infEv = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    interactPressed: true,
  });
  assert.equal(infEv.activatedInformant?.id, inf.id);
  assert.equal(world.informantsActivated, 1);

  const summary = getMissionProgress(world);
  assert.equal(summary.cratesCollected, 1);
  assert.equal(summary.informantsActivated, 1);
  assert.ok(summary.nearestDistrict);
});

test('BREACH_CHALLENGES cover every district with exactly one valid solution', () => {
  const world = createInitialWorldState('playing');
  for (const d of world.districts) {
    const spec = BREACH_CHALLENGES[d.id];
    assert.ok(spec, `Missing breach challenge for ${d.id}`);
    assert.equal(spec.options.filter((o) => o.isCorrect).length, 1);
  }

  const nearest = findNearestLockedDistrict(world);
  assert.ok(nearest);
  const res = unlockDistrictNode(world, nearest.id, 50);
  assert.equal(res.unlockedNow?.id, nearest.id);
  assert.equal(world.score, nearest.xpReward + 50);
});

test('unlocking all 8 districts triggers victory gameover state', () => {
  const world = createInitialWorldState('playing');
  world.districts.slice(0, 7).forEach((d) => {
    d.unlocked = true;
  });
  const last = world.districts[7];
  world.player.x = last.x;
  world.player.y = last.y;

  const events = stepCyberWorld(world, 0.016, {
    ...IDLE_INPUT,
    interactPressed: true,
  });

  assert.equal(events.outcome, 'victory');
  assert.equal(world.victory, true);
  assert.equal(world.phase, 'gameover');
});

test('enemy collision reduces player HP and triggers defeat at 0 HP', () => {
  const world = createInitialWorldState('playing');
  world.player.hp = 1;
  world.player.x = world.enemies[0].x;
  world.player.y = world.enemies[0].y;

  const events = stepCyberWorld(world, 0.016, IDLE_INPUT);
  assert.equal(events.playerHit, true);
  assert.equal(world.player.hp, 0);
  assert.equal(events.outcome, 'defeat');
  assert.equal(world.phase, 'gameover');
});
