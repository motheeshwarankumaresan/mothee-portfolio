import { useCallback, useEffect, useRef, useState } from 'react';
import { getThemeCanvasColors, type CyberThemeId } from '../data/themes';
import { soundFx } from '../game/soundFx';
import {
  CyberWorldThreeScene,
  type CameraPreset,
} from '../game/threeWorldScene';
import {
  BREACH_CHALLENGES,
  createInitialWorldState,
  getMissionProgress,
  stepCyberWorld,
  unlockDistrictNode,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  type CyberWorldState,
  type DistrictId,
  type EquipmentId,
  type GamePhase,
  type InputSnapshot,
} from '../game/worldEngine';
import { BreachChallengeModal } from './BreachChallengeModal';
import { DistrictDossierPanel } from './DistrictDossierPanel';
import { GameGuideModal } from './GameGuideModal';

interface CyberWorldGameProps {
  themeId: CyberThemeId;
  autostart?: boolean;
  onExitToPortfolio: (targetSectionId?: string) => void;
}

interface HudSnapshot {
  phase: GamePhase;
  hp: number;
  maxHp: number;
  ghostHp: number;
  energy: number;
  score: number;
  bestScore: number;
  overloadsCount: number;
  overloadsTarget: number;
  cratesCollected: number;
  cratesTarget: number;
  informantsActivated: number;
  informantsTarget: number;
  secondaryCompleted: boolean;
  alertLevel: 0 | 1 | 2 | 3;
  unlockedCount: number;
  totalDistricts: number;
  nearestCode: string | null;
  nearestDistanceMeters: number;
  elapsedSeconds: number;
  nearbyTitle: string | null;
  nearbyUnlocked: boolean;
  nearbyInformantName: string | null;
  activeDistrictId: DistrictId | null;
  activeEquipment: EquipmentId;
  railgunAmmo: number;
  cloakTimer: number;
  cloakCooldown: number;
  victory: boolean;
  dashReady: boolean;
  pulseReady: boolean;
  boltReady: boolean;
}

const CAMERA_PRESET_ORDER: CameraPreset[] = ['chase', 'tactical', 'hero'];
const CAMERA_PRESET_LABELS: Record<CameraPreset, string> = {
  chase: 'CHASE 360°',
  tactical: 'TACTICAL',
  hero: 'HERO CLOSE',
};

export function CyberWorldGame({
  themeId,
  autostart = false,
  onExitToPortfolio,
}: CyberWorldGameProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<CyberWorldThreeScene | null>(null);

  const worldRef = useRef<CyberWorldState>(
    createInitialWorldState(autostart ? 'playing' : 'title', 0)
  );
  const themeRef = useRef<CyberThemeId>(themeId);
  themeRef.current = themeId;

  const heldKeysRef = useRef<Set<string>>(new Set());
  const oneShotRef = useRef<{
    dash: boolean;
    pulse: boolean;
    bolt: boolean;
    aimAngle?: number;
    interact: boolean;
    selectEquipment: EquipmentId | null;
    activateCloak: boolean;
  }>({
    dash: false,
    pulse: false,
    bolt: false,
    interact: false,
    selectEquipment: null,
    activateCloak: false,
  });

  const waypointRef = useRef<{ x: number; y: number } | null>(null);

  const [muted, setMuted] = useState(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('chase');
  const [guideOpen, setGuideOpen] = useState(false);
  const guideOpenRef = useRef(false);
  guideOpenRef.current = guideOpen;

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [pendingBreachId, setPendingBreachId] = useState<DistrictId | null>(null);
  const pendingBreachRef = useRef<DistrictId | null>(null);
  pendingBreachRef.current = pendingBreachId;

  const [hud, setHud] = useState<HudSnapshot>(() => ({
    phase: autostart ? 'playing' : 'title',
    hp: 5,
    maxHp: 5,
    ghostHp: 5,
    energy: 100,
    score: 0,
    bestScore: 0,
    overloadsCount: 0,
    overloadsTarget: 4,
    cratesCollected: 0,
    cratesTarget: 3,
    informantsActivated: 0,
    informantsTarget: 2,
    secondaryCompleted: false,
    alertLevel: 0,
    unlockedCount: 0,
    totalDistricts: 8,
    nearestCode: 'NODE-01',
    nearestDistanceMeters: 25,
    elapsedSeconds: 0,
    nearbyTitle: null,
    nearbyUnlocked: false,
    nearbyInformantName: null,
    activeDistrictId: null,
    activeEquipment: 'blaster',
    railgunAmmo: 6,
    cloakTimer: 0,
    cloakCooldown: 0,
    victory: false,
    dashReady: true,
    pulseReady: true,
    boltReady: true,
  }));

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const syncHudFromWorld = useCallback(() => {
    const w = worldRef.current;
    const progress = getMissionProgress(w);
    const nearby = w.nearbyDistrictId
      ? w.districts.find((d) => d.id === w.nearbyDistrictId) ?? null
      : null;
    const nearbyInf = w.nearbyInformantId
      ? w.informants.find((inf) => inf.id === w.nearbyInformantId) ?? null
      : null;

    setHud({
      phase: w.phase,
      hp: w.player.hp,
      maxHp: w.player.maxHp,
      ghostHp: w.player.ghostHp,
      energy: Math.round(w.player.energy),
      score: w.score,
      bestScore: w.bestScore,
      overloadsCount: progress.overloadsCount,
      overloadsTarget: progress.overloadsTarget,
      cratesCollected: progress.cratesCollected,
      cratesTarget: progress.cratesTarget,
      informantsActivated: progress.informantsActivated,
      informantsTarget: progress.informantsTarget,
      secondaryCompleted: progress.secondaryCompleted,
      alertLevel: w.alertLevel,
      unlockedCount: progress.districtsUnlocked,
      totalDistricts: progress.districtsTotal,
      nearestCode: progress.nearestDistrict
        ? progress.nearestDistrict.code
        : null,
      nearestDistanceMeters: progress.nearestDistanceMeters,
      elapsedSeconds: Math.floor(w.elapsedSeconds),
      nearbyTitle: nearby ? `${nearby.code} · ${nearby.title}` : null,
      nearbyUnlocked: nearby ? nearby.unlocked : false,
      nearbyInformantName: nearbyInf ? nearbyInf.name : null,
      activeDistrictId: w.activeDistrictId,
      activeEquipment: w.player.activeEquipment,
      railgunAmmo: w.player.railgunAmmo,
      cloakTimer: w.player.cloakTimer,
      cloakCooldown: w.player.cloakCooldown,
      victory: w.victory,
      dashReady: w.player.dashCooldown <= 0 && w.player.energy >= 20,
      pulseReady: w.player.pulseCooldown <= 0 && w.player.energy >= 35,
      boltReady: w.player.boltCooldown <= 0 && w.player.energy >= 12,
    });
  }, []);

  // Mirror game state to document.body.dataset.state
  useEffect(() => {
    document.body.dataset.state = hud.phase;
    return () => {
      delete document.body.dataset.state;
    };
  }, [hud.phase]);

  // Sync theme changes live to the 3D scene
  useEffect(() => {
    sceneRef.current?.applyTheme(themeId);
  }, [themeId]);

  const cycleCameraPreset = useCallback(() => {
    setCameraPreset((prev) => {
      const next =
        CAMERA_PRESET_ORDER[
          (CAMERA_PRESET_ORDER.indexOf(prev) + 1) % CAMERA_PRESET_ORDER.length
        ];
      sceneRef.current?.setCameraPreset(next);
      return next;
    });
  }, []);

  const selectEquipmentSlot = useCallback((equip: EquipmentId) => {
    oneShotRef.current.selectEquipment = equip;
    if (equip === 'cloak') {
      oneShotRef.current.activateCloak = true;
    }
  }, []);

  const triggerContextInteract = useCallback(() => {
    const w = worldRef.current;
    if (w.phase !== 'playing') return;

    if (w.nearbyDistrictId) {
      const nearby = w.districts.find((d) => d.id === w.nearbyDistrictId);
      if (!nearby) return;

      heldKeysRef.current.clear();
      waypointRef.current = null;

      if (nearby.unlocked) {
        w.activeDistrictId = nearby.id;
        syncHudFromWorld();
      } else {
        setPendingBreachId(nearby.id);
      }
      return;
    }

    if (w.nearbyInformantId) {
      oneShotRef.current.interact = true;
    }
  }, [syncHudFromWorld]);

  const startOrRestartGame = useCallback(() => {
    const best = worldRef.current.bestScore;
    worldRef.current = createInitialWorldState('playing', best);
    heldKeysRef.current.clear();
    waypointRef.current = null;
    oneShotRef.current = {
      dash: false,
      pulse: false,
      bolt: false,
      interact: false,
      selectEquipment: null,
      activateCloak: false,
    };
    setPendingBreachId(null);
    setGuideOpen(false);
    setToastMsg(null);
    document.body.dataset.state = 'playing';
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    sceneRef.current?.getDomElement().focus();
    syncHudFromWorld();
  }, [syncHudFromWorld]);

  const startFromTitle = useCallback(() => {
    const w = worldRef.current;
    if (w.phase === 'title') {
      w.phase = 'playing';
      heldKeysRef.current.clear();
      waypointRef.current = null;
      oneShotRef.current = {
        dash: false,
        pulse: false,
        bolt: false,
        interact: false,
        selectEquipment: null,
        activateCloak: false,
      };
      setGuideOpen(false);
      document.body.dataset.state = 'playing';
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      sceneRef.current?.getDomElement().focus();
      syncHudFromWorld();
    } else {
      startOrRestartGame();
    }
  }, [startOrRestartGame, syncHudFromWorld]);

  const togglePause = useCallback(() => {
    if (guideOpenRef.current) {
      setGuideOpen(false);
      sceneRef.current?.getDomElement().focus();
      return;
    }
    const w = worldRef.current;
    if (pendingBreachRef.current) {
      setPendingBreachId(null);
      return;
    }
    if (w.activeDistrictId) {
      w.activeDistrictId = null;
      syncHudFromWorld();
      return;
    }
    if (w.phase === 'playing') {
      w.phase = 'paused';
      heldKeysRef.current.clear();
      syncHudFromWorld();
    } else if (w.phase === 'paused') {
      w.phase = 'playing';
      heldKeysRef.current.clear();
      sceneRef.current?.getDomElement().focus();
      syncHudFromWorld();
    }
  }, [syncHudFromWorld]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundFx.setMuted(next);
      return next;
    });
  }, []);

  // Keyboard & blur hygiene
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const w = worldRef.current;

      if (pendingBreachRef.current) {
        return;
      }

      if (key === 'g' && !w.activeDistrictId) {
        e.preventDefault();
        heldKeysRef.current.clear();
        setGuideOpen((prev) => !prev);
        return;
      }

      if (guideOpenRef.current) {
        if (e.key === 'Escape') {
          e.preventDefault();
          setGuideOpen(false);
          sceneRef.current?.getDomElement().focus();
        }
        return;
      }

      if (w.phase === 'title' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        startFromTitle();
        return;
      }

      if (e.key === 'Escape' || key === 'p') {
        if (w.phase === 'playing' || w.phase === 'paused') {
          e.preventDefault();
          togglePause();
          return;
        }
      }

      if (key === 'm') {
        e.preventDefault();
        toggleMute();
        return;
      }

      if (key === 'c' && w.phase === 'playing' && !w.activeDistrictId) {
        e.preventDefault();
        cycleCameraPreset();
        return;
      }

      if (key === 'r' && (w.phase === 'playing' || w.phase === 'paused')) {
        e.preventDefault();
        startOrRestartGame();
        return;
      }

      if (w.phase !== 'playing' || w.activeDistrictId) {
        return;
      }

      if (
        ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)
      ) {
        e.preventDefault();
      }

      if (
        ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(
          key
        )
      ) {
        waypointRef.current = null;
      }

      if (!heldKeysRef.current.has(key)) {
        if (key === '1') {
          selectEquipmentSlot('blaster');
        }
        if (key === '2') {
          selectEquipmentSlot('railgun');
        }
        if (key === '3') {
          selectEquipmentSlot('cloak');
        }
        if (key === 'shift' || key === ' ') {
          oneShotRef.current.dash = true;
        }
        if (key === 'q') {
          oneShotRef.current.pulse = true;
        }
        if (key === 'f') {
          oneShotRef.current.bolt = true;
          oneShotRef.current.aimAngle = undefined;
        }
        if (key === 'e') {
          oneShotRef.current.interact = true;
        }
      }
      heldKeysRef.current.add(key);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      heldKeysRef.current.delete(e.key.toLowerCase());
    };

    const clearInputs = () => {
      heldKeysRef.current.clear();
      oneShotRef.current = {
        dash: false,
        pulse: false,
        bolt: false,
        interact: false,
        selectEquipment: null,
        activateCloak: false,
      };
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clearInputs);
    document.addEventListener('visibilitychange', clearInputs);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clearInputs);
      document.removeEventListener('visibilitychange', clearInputs);
    };
  }, [
    cycleCameraPreset,
    selectEquipmentSlot,
    startFromTitle,
    startOrRestartGame,
    toggleMute,
    togglePause,
  ]);

  // 3D Three.js WebGL Mount + Simulation Loop + 360° Free-Orbit & Raycasting Pointer Controls
  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const threeScene = new CyberWorldThreeScene(
      mount,
      worldRef.current,
      themeRef.current
    );
    sceneRef.current = threeScene;
    const dom = threeScene.getDomElement();

    const resizeHandler = () => {
      const rect = mount.getBoundingClientRect();
      threeScene.resize(rect.width || 1280, rect.height || 720);
    };
    const ro = new ResizeObserver(resizeHandler);
    ro.observe(mount);

    let pointerDown = false;
    let pointerButton = 0;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragged = false;

    const onPointerDown = (e: PointerEvent) => {
      if (worldRef.current.phase !== 'playing') return;
      if (
        worldRef.current.activeDistrictId ||
        pendingBreachRef.current ||
        guideOpenRef.current
      ) {
        return;
      }
      pointerDown = true;
      pointerButton = e.button;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragged = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.hypot(e.clientX - startX, e.clientY - startY) > 6) {
        dragged = true;
      }
      if (dragged) {
        threeScene.addOrbitDelta(-dx * 0.0068, dy * 0.0046);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!pointerDown) return;
      pointerDown = false;
      if (dragged) return;
      if (worldRef.current.phase !== 'playing') return;
      if (
        worldRef.current.activeDistrictId ||
        pendingBreachRef.current ||
        guideOpenRef.current
      ) {
        return;
      }

      const pick = threeScene.raycastAtClientPoint(e.clientX, e.clientY);
      if (!pick) return;

      const p = worldRef.current.player;
      if (pointerButton === 2 || pick.kind === 'enemy') {
        oneShotRef.current.bolt = true;
        oneShotRef.current.aimAngle = Math.atan2(
          pick.worldY - p.y,
          pick.worldX - p.x
        );
        return;
      }

      if (pick.kind === 'district') {
        const d = worldRef.current.districts.find(
          (node) => node.id === pick.districtId
        );
        if (d) {
          const dist = Math.hypot(d.x - p.x, d.y - p.y);
          if (dist <= d.radius + p.radius + 32) {
            triggerContextInteract();
          } else {
            waypointRef.current = { x: d.x, y: d.y };
          }
        }
        return;
      }

      if (pick.kind === 'informant') {
        const dist = Math.hypot(pick.worldX - p.x, pick.worldY - p.y);
        if (dist <= 56) {
          oneShotRef.current.interact = true;
        } else {
          waypointRef.current = { x: pick.worldX, y: pick.worldY };
        }
        return;
      }

      waypointRef.current = {
        x: Math.max(40, Math.min(WORLD_WIDTH - 40, pick.worldX)),
        y: Math.max(40, Math.min(WORLD_HEIGHT - 40, pick.worldY)),
      };
    };

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onWheel = (e: WheelEvent) => {
      if (worldRef.current.phase !== 'playing') return;
      threeScene.addZoomDelta(e.deltaY * 0.015);
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('contextmenu', onContextMenu);
    dom.addEventListener('wheel', onWheel, { passive: true });

    let stopped = false;
    let lastTime = performance.now();
    let totalElapsed = 0;
    let hudTick = 0;

    const tick = () => {
      if (stopped) return;

      const now = performance.now();
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      totalElapsed += dt;

      const w = worldRef.current;

      if (
        w.phase === 'playing' &&
        !w.activeDistrictId &&
        !pendingBreachRef.current &&
        !guideOpenRef.current
      ) {
        if (oneShotRef.current.interact && w.nearbyDistrictId) {
          oneShotRef.current.interact = false;
          triggerContextInteract();
        } else {
          const interactForEngine =
            oneShotRef.current.interact && !w.nearbyDistrictId;
          oneShotRef.current.interact = false;

          const held = heldKeysRef.current;
          let up = held.has('w') || held.has('arrowup');
          let down = held.has('s') || held.has('arrowdown');
          let left = held.has('a') || held.has('arrowleft');
          let right = held.has('d') || held.has('arrowright');

          let usingWaypoint = false;
          const wp = waypointRef.current;
          if (!up && !down && !left && !right && wp) {
            const dx = wp.x - w.player.x;
            const dy = wp.y - w.player.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 18) {
              waypointRef.current = null;
            } else {
              usingWaypoint = true;
              if (dx > 8) right = true;
              if (dx < -8) left = true;
              if (dy > 8) down = true;
              if (dy < -8) up = true;
            }
          }

          const input: InputSnapshot = {
            up,
            down,
            left,
            right,
            cameraYaw: usingWaypoint
              ? 0
              : threeScene.getEffectiveCameraYaw(),
            dashPressed: oneShotRef.current.dash,
            pulsePressed: oneShotRef.current.pulse,
            boltPressed: oneShotRef.current.bolt,
            selectEquipment: oneShotRef.current.selectEquipment,
            activateCloakPressed: oneShotRef.current.activateCloak,
            aimAngle: oneShotRef.current.aimAngle,
            interactPressed: interactForEngine,
          };
          oneShotRef.current = {
            dash: false,
            pulse: false,
            bolt: false,
            interact: false,
            selectEquipment: null,
            activateCloak: false,
          };

          const events = stepCyberWorld(w, dt, input);
          if (events.playerDashed) soundFx.playDash();
          if (events.playerPulsed) soundFx.playPulse();
          if (events.playerFiredBolt) {
            soundFx.playBolt();
            threeScene.triggerBoltRecoil();
          }
          if (events.playerFiredRailgun) {
            soundFx.playRailgun();
            threeScene.triggerBoltRecoil();
          }
          if (events.playerCloaked) {
            soundFx.playCloak();
            showToast('STEALTH CLOAK ACTIVE // THREAT SENSORS BYPASSED');
          }
          if (events.enemyOverloaded) soundFx.playOverload();
          if (events.pickedUpItem === 'crate') {
            soundFx.playCrate();
            showToast('SUPPLY CRATE LOOTED // +4 RAILGUN AMMO · +1 HP · +60 XP');
          } else if (events.pickedUpItem) {
            soundFx.playPickup();
          }
          if (events.activatedInformant) {
            soundFx.playInformant();
            showToast(
              `${events.activatedInformant.name}: ${events.activatedInformant.message}`
            );
          }
          if (events.secondaryBonusAwarded) {
            soundFx.playUnlock();
            showToast('SECONDARY OPS COMPLETE // +250 XP MASTER BONUS!');
          }
          if (events.enemyTelegraphStarted) soundFx.playTelegraph();
          if (events.playerHit) soundFx.playHit();
          if (events.unlockedDistrict) soundFx.playUnlock();
          if (events.outcome === 'victory') soundFx.playVictory();
        }
      }

      threeScene.syncAndRender(w, dt, totalElapsed, waypointRef.current);

      // Update Corner Minimap
      const mini = minimapRef.current;
      if (mini && w.phase === 'playing') {
        const mCtx = mini.getContext('2d');
        if (mCtx) {
          const colors = getThemeCanvasColors(themeRef.current);
          const mw = mini.width;
          const mh = mini.height;
          const sx = mw / WORLD_WIDTH;
          const sy = mh / WORLD_HEIGHT;

          mCtx.fillStyle = colors.bg;
          mCtx.fillRect(0, 0, mw, mh);

          // Verified Street Lanes on Radar
          mCtx.fillStyle = 'rgba(255,255,255,0.06)';
          mCtx.fillRect(625 * sx, 140 * sy, 130 * sx, 1220 * sy);
          mCtx.fillRect(1425 * sx, 140 * sy, 130 * sx, 1220 * sy);
          mCtx.fillRect(140 * sx, 845 * sy, 1920 * sx, 120 * sy);
          mCtx.fillRect(140 * sx, 95 * sy, 1920 * sx, 120 * sy);

          mCtx.fillStyle = colors.blockStroke;
          for (const b of w.blocks) {
            mCtx.fillRect(b.x * sx, b.y * sy, b.w * sx, b.h * sy);
          }

          for (const item of w.collectibles) {
            if (item.collected || item.kind !== 'crate') continue;
            mCtx.fillStyle = colors.secondary;
            mCtx.fillRect(item.x * sx - 1.5, item.y * sy - 1.5, 3, 3);
          }

          for (const inf of w.informants) {
            mCtx.fillStyle = inf.activated ? colors.muted : colors.primary;
            mCtx.fillRect(inf.x * sx - 1.5, inf.y * sy - 1.5, 3, 3);
          }

          for (const d of w.districts) {
            mCtx.fillStyle = d.unlocked ? colors.primary : colors.secondary;
            mCtx.beginPath();
            mCtx.arc(d.x * sx, d.y * sy, 3.2, 0, Math.PI * 2);
            mCtx.fill();
          }

          for (const en of w.enemies) {
            mCtx.fillStyle =
              en.overloadTimer > 0 ? colors.muted : colors.danger;
            mCtx.fillRect(en.x * sx - 1.5, en.y * sy - 1.5, 3, 3);
          }

          mCtx.fillStyle = '#FFFFFF';
          mCtx.beginPath();
          mCtx.arc(w.player.x * sx, w.player.y * sy, 3.5, 0, Math.PI * 2);
          mCtx.fill();
        }
      }

      hudTick += dt;
      if (hudTick >= 0.1) {
        hudTick = 0;
        syncHudFromWorld();
      }

      threeScene.afterDraw(tick);
    };

    threeScene.afterDraw(tick);

    return () => {
      stopped = true;
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('contextmenu', onContextMenu);
      dom.removeEventListener('wheel', onWheel);
      threeScene.dispose();
      sceneRef.current = null;
    };
  }, [showToast, syncHudFromWorld, triggerContextInteract]);

  const handleTouchMove = (key: string, down: boolean) => {
    waypointRef.current = null;
    if (down) {
      heldKeysRef.current.add(key);
    } else {
      heldKeysRef.current.delete(key);
    }
  };

  const pendingDistrict = pendingBreachId
    ? worldRef.current.districts.find((d) => d.id === pendingBreachId) ?? null
    : null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)] select-none"
      data-testid="cyber-world-shell"
    >
      {/* Isolated WebGL Mount — Zero sibling elements or backdrop-filter overlays inside */}
      <div ref={mountRef} className="absolute inset-0" />

      {/* TITLE SCREEN */}
      {hud.phase === 'title' && (
        <div className="absolute inset-0 z-20 flex flex-col justify-between bg-[var(--bg-primary)]/72 p-6 sm:p-10">
          <div />

          <div className="mx-auto max-w-2xl text-center">
            <svg
              viewBox="0 0 640 120"
              className="mx-auto h-auto w-full max-w-lg"
              role="img"
              aria-label="MOTHEE Cyber District 3D Open World"
            >
              <rect
                x="12"
                y="14"
                width="616"
                height="92"
                fill="var(--bg-secondary)"
                fillOpacity="0.92"
                stroke="var(--accent-primary)"
                strokeWidth="2"
              />
              <path
                d="M12 34 L12 14 L32 14 M608 14 L628 14 L628 34 M12 86 L12 106 L32 106 M608 106 L628 106 L628 86"
                stroke="var(--accent-secondary)"
                strokeWidth="3"
                fill="none"
              />
              <text
                x="320"
                y="56"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                fontSize="27"
                letterSpacing="4"
              >
                MOTHEE // CYBER DISTRICT 3D
              </text>
              <text
                x="320"
                y="84"
                textAnchor="middle"
                fill="var(--accent-primary)"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
                fontSize="12.5"
                letterSpacing="2.5"
              >
                360° OPEN WORLD · 8 NODES · RAILGUN · STEALTH CLOAK
              </text>
            </svg>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                data-start="true"
                onClick={startFromTitle}
                className="border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-7 py-3.5 font-mono text-sm font-bold tracking-wider text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                START MISSION
              </button>

              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="border border-[var(--accent-primary)] bg-[var(--bg-secondary)] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] cursor-pointer"
              >
                GAME GUIDE [G]
              </button>

              <button
                type="button"
                onClick={() => onExitToPortfolio()}
                className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-3.5 font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] cursor-pointer"
              >
                EXIT TO DOSSIER
              </button>
            </div>
          </div>

          <p className="text-center font-mono text-xs tracking-wider text-[var(--text-muted)]">
            Drag 360° Orbit · Wheel Zoom · WASD Move · [1][2][3] Gear · [F] Fire · [Q] EMP · [E] Breach/Talk · [G] Guide
          </p>
        </div>
      )}

      {/* PLAYING HUD */}
      {hud.phase === 'playing' && (
        <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between p-3 sm:p-4">
          {/* Top Perimeter Row */}
          <div className="flex items-start justify-between gap-2 sm:gap-4">
            {/* Top-Left Cluster: Integrity + Threat Stars + Mission Tasks */}
            <div className="pointer-events-auto flex flex-col gap-1.5">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2.5 py-2 sm:px-3 sm:py-2">
                <div className="flex items-center gap-2.5 sm:gap-3.5">
                  <div>
                    <div className="font-mono text-[9px] tracking-wider text-[var(--text-muted)]">
                      INTEGRITY
                    </div>
                    <div
                      className="mt-1 flex items-center gap-0.5 sm:gap-1"
                      aria-label={`Integrity ${hud.hp} of ${hud.maxHp}`}
                    >
                      {Array.from({ length: hud.maxHp }).map((_, idx) => {
                        const filled = idx < hud.hp;
                        return (
                          <svg
                            key={idx}
                            viewBox="0 0 24 24"
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          >
                            <polygon
                              points="12,2 21,7 21,17 12,22 3,17 3,7"
                              fill={filled ? 'var(--accent-primary)' : 'none'}
                              stroke={
                                filled
                                  ? 'var(--accent-primary)'
                                  : 'var(--border-subtle)'
                              }
                              strokeWidth="2"
                            />
                          </svg>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-l border-[var(--border-subtle)] pl-2.5 sm:pl-3">
                    <div className="font-mono text-[9px] tracking-wider text-[var(--text-muted)]">
                      NODES
                    </div>
                    <div className="font-mono text-sm sm:text-base font-bold tabular-nums text-[var(--accent-secondary)]">
                      {hud.unlockedCount}/{hud.totalDistricts}
                    </div>
                  </div>

                  <div className="border-l border-[var(--border-subtle)] pl-2.5 sm:pl-3">
                    <div className="font-mono text-[9px] tracking-wider text-[var(--text-muted)]">
                      XP
                    </div>
                    <div className="font-mono text-sm sm:text-base font-bold tabular-nums text-[var(--text-primary)]">
                      {hud.score}
                    </div>
                  </div>

                  {hud.alertLevel > 0 && (
                    <div className="border-l border-[var(--border-subtle)] pl-2.5 sm:pl-3">
                      <div className="font-mono text-[9px] tracking-wider text-rose-400">
                        ALERT
                      </div>
                      <div className="font-mono text-xs font-bold tracking-widest text-rose-400">
                        {'★'.repeat(hud.alertLevel)}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-1.5 h-1.5 w-full bg-[var(--border-subtle)]">
                  <div
                    className="h-full bg-[var(--accent-primary)] transition-transform duration-75 origin-left"
                    style={{ transform: `scaleX(${hud.energy / 100})` }}
                  />
                </div>
              </div>

              {/* Compact Mission Tasks Tracker */}
              <div className="hidden sm:block border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-3 py-1.5 font-mono text-[10px] leading-snug">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[var(--accent-primary)] font-bold">
                    {hud.nearestCode
                      ? `OBJ · ${hud.nearestCode}`
                      : 'OBJ · COMPLETE'}
                  </span>
                  {hud.nearestCode && (
                    <span className="tabular-nums text-[var(--accent-secondary)]">
                      {hud.nearestDistanceMeters}m
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-center gap-2.5 text-[var(--text-muted)]">
                  <span
                    className={
                      hud.overloadsCount >= hud.overloadsTarget
                        ? 'text-[var(--accent-primary)]'
                        : ''
                    }
                  >
                    KO {hud.overloadsCount}/{hud.overloadsTarget}
                  </span>
                  <span
                    className={
                      hud.cratesCollected >= hud.cratesTarget
                        ? 'text-[var(--accent-primary)]'
                        : ''
                    }
                  >
                    CRATES {hud.cratesCollected}/{hud.cratesTarget}
                  </span>
                  <span
                    className={
                      hud.informantsActivated >= hud.informantsTarget
                        ? 'text-[var(--accent-primary)]'
                        : ''
                    }
                  >
                    INTEL {hud.informantsActivated}/{hud.informantsTarget}
                  </span>
                </div>
              </div>
            </div>

            {/* Top-Center Non-Blocking Intel / Crate Toast */}
            {toastMsg && (
              <div className="hidden md:block max-w-md border border-[var(--accent-secondary)] bg-[var(--bg-primary)]/95 px-3.5 py-2 text-center font-mono text-[11px] font-semibold text-[var(--accent-secondary)]">
                {toastMsg}
              </div>
            )}

            {/* Top-Right Cluster */}
            <div className="pointer-events-auto flex flex-col items-end gap-2">
              <div className="grid grid-cols-2 gap-1 sm:flex sm:items-center sm:gap-1.5">
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    setGuideOpen(true);
                  }}
                  aria-label="Open Field Manual [G]"
                  className="border border-[var(--accent-primary)] bg-[var(--bg-primary)]/90 px-2 py-1 sm:px-2.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-bold text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] cursor-pointer whitespace-nowrap"
                >
                  GUIDE [G]
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    toggleMute();
                  }}
                  aria-label="Toggle sound [M]"
                  className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2 py-1 sm:px-2.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer whitespace-nowrap"
                >
                  {muted ? 'MUTED [M]' : 'SFX [M]'}
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    togglePause();
                  }}
                  aria-label="Pause mission [P]"
                  className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2 py-1 sm:px-2.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer whitespace-nowrap"
                >
                  PAUSE [P]
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    startOrRestartGame();
                  }}
                  aria-label="Restart mission [R]"
                  className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2 py-1 sm:px-2.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer whitespace-nowrap"
                >
                  RESET [R]
                </button>
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    onExitToPortfolio();
                  }}
                  className="border border-[var(--accent-secondary)] bg-[var(--bg-primary)]/90 px-2 py-1 sm:px-2.5 sm:py-1.5 font-mono text-[10px] sm:text-[11px] text-[var(--accent-secondary)] hover:bg-[var(--accent-secondary)] hover:text-[var(--bg-primary)] cursor-pointer whitespace-nowrap"
                >
                  DOSSIER
                </button>
              </div>

              <canvas
                ref={minimapRef}
                width={154}
                height={105}
                aria-label="Cyber District Radar Minimap"
                className="hidden sm:block border border-[var(--border-subtle)]"
              />
            </div>
          </div>

          {/* Bottom Perimeter Row: Equipment Slots + Combat + Camera + Context Action */}
          <div className="flex items-end justify-between gap-2 sm:gap-4">
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-2.5 py-2 font-mono text-[10px] sm:text-[11px]">
              {/* Swappable 3D Equipment Bar */}
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  selectEquipmentSlot('blaster');
                }}
                className={`border px-2 py-1 cursor-pointer ${
                  hud.activeEquipment === 'blaster'
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] font-bold text-[var(--bg-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-primary)]'
                }`}
              >
                [1] BLASTER
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  selectEquipmentSlot('railgun');
                }}
                className={`border px-2 py-1 cursor-pointer tabular-nums ${
                  hud.activeEquipment === 'railgun'
                    ? 'border-[var(--accent-secondary)] bg-[var(--accent-secondary)] font-bold text-[var(--bg-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--accent-secondary)]'
                }`}
              >
                [2] RAIL ({hud.railgunAmmo})
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  selectEquipmentSlot('cloak');
                }}
                className={`border px-2 py-1 cursor-pointer tabular-nums ${
                  hud.cloakTimer > 0
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] font-bold text-[var(--bg-primary)]'
                    : hud.cloakCooldown <= 0
                      ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                {hud.cloakTimer > 0
                  ? `[3] CLOAK ${hud.cloakTimer.toFixed(1)}s`
                  : hud.cloakCooldown > 0
                    ? `[3] CD ${Math.ceil(hud.cloakCooldown)}s`
                    : '[3] CLOAK'}
              </button>

              <span className="hidden sm:inline text-[var(--border-subtle)]">
                |
              </span>

              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  oneShotRef.current.bolt = true;
                  oneShotRef.current.aimAngle = undefined;
                }}
                className={`border px-2 py-1 cursor-pointer ${
                  hud.boltReady
                    ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                [F] FIRE
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  oneShotRef.current.pulse = true;
                }}
                className={`border px-2 py-1 cursor-pointer ${
                  hud.pulseReady
                    ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                [Q] EMP
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  oneShotRef.current.dash = true;
                }}
                className={`border px-2 py-1 cursor-pointer ${
                  hud.dashReady
                    ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                }`}
              >
                [SHIFT] DASH
              </button>
              <button
                type="button"
                tabIndex={-1}
                onClick={(e) => {
                  e.currentTarget.blur();
                  cycleCameraPreset();
                }}
                aria-label="Cycle 3D camera angle [C]"
                className="border border-[var(--border-subtle)] px-2 py-1 text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
              >
                [C] {CAMERA_PRESET_LABELS[cameraPreset]}
              </button>

              {(hud.nearbyTitle || hud.nearbyInformantName) && (
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    triggerContextInteract();
                  }}
                  className="border border-[var(--accent-secondary)] bg-[var(--accent-secondary)] px-2.5 py-1 font-bold text-[var(--bg-primary)] cursor-pointer"
                >
                  {hud.nearbyTitle
                    ? `[E] ${hud.nearbyUnlocked ? 'OPEN' : 'BREACH'} ${hud.nearbyTitle}`
                    : `[E] TALK TO ${hud.nearbyInformantName}`}
                </button>
              )}
            </div>

            {/* Touch D-Pad (shown on mobile/narrow viewports) */}
            <div className="pointer-events-auto grid grid-cols-3 gap-1 sm:hidden shrink-0">
              <div />
              <button
                type="button"
                onPointerDown={() => handleTouchMove('w', true)}
                onPointerUp={() => handleTouchMove('w', false)}
                onPointerLeave={() => handleTouchMove('w', false)}
                aria-label="Move Up"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 font-mono text-xs text-[var(--accent-primary)]"
              >
                ▲
              </button>
              <div />
              <button
                type="button"
                onPointerDown={() => handleTouchMove('a', true)}
                onPointerUp={() => handleTouchMove('a', false)}
                onPointerLeave={() => handleTouchMove('a', false)}
                aria-label="Move Left"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 font-mono text-xs text-[var(--accent-primary)]"
              >
                ◀
              </button>
              <button
                type="button"
                onPointerDown={() => handleTouchMove('s', true)}
                onPointerUp={() => handleTouchMove('s', false)}
                onPointerLeave={() => handleTouchMove('s', false)}
                aria-label="Move Down"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 font-mono text-xs text-[var(--accent-primary)]"
              >
                ▼
              </button>
              <button
                type="button"
                onPointerDown={() => handleTouchMove('d', true)}
                onPointerUp={() => handleTouchMove('d', false)}
                onPointerLeave={() => handleTouchMove('d', false)}
                aria-label="Move Right"
                className="flex h-10 w-10 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 font-mono text-xs text-[var(--accent-primary)]"
              >
                ▶
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OPERATOR FIELD MANUAL / GAME GUIDE [G] */}
      {guideOpen && (
        <GameGuideModal
          onClose={() => {
            setGuideOpen(false);
            sceneRef.current?.getDomElement().focus();
          }}
        />
      )}

      {/* TERMINAL BREACH CHALLENGE MODAL */}
      {pendingBreachId && pendingDistrict && (
        <BreachChallengeModal
          challenge={BREACH_CHALLENGES[pendingBreachId]}
          districtCode={pendingDistrict.code}
          districtTitle={pendingDistrict.title}
          onCancel={() => {
            setPendingBreachId(null);
            sceneRef.current?.getDomElement().focus();
          }}
          onSuccess={(bonusXp) => {
            const targetId = pendingBreachId;
            setPendingBreachId(null);
            const { victory } = unlockDistrictNode(
              worldRef.current,
              targetId,
              bonusXp
            );
            soundFx.playUnlock();
            if (victory) {
              worldRef.current.activeDistrictId = null;
              soundFx.playVictory();
            }
            syncHudFromWorld();
          }}
        />
      )}

      {/* IN-GAME DISTRICT DOSSIER MODAL */}
      {hud.activeDistrictId && (
        <DistrictDossierPanel
          districtId={hud.activeDistrictId}
          onClose={() => {
            worldRef.current.activeDistrictId = null;
            sceneRef.current?.getDomElement().focus();
            syncHudFromWorld();
          }}
          onJumpToPortfolioSection={(sectionId) => {
            worldRef.current.activeDistrictId = null;
            onExitToPortfolio(sectionId);
          }}
        />
      )}

      {/* PAUSED MODAL */}
      {hud.phase === 'paused' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mission Paused"
          className="fixed inset-0 z-30 flex items-center justify-center bg-[var(--bg-primary)]/85 p-4"
        >
          <div className="w-full max-w-md border border-[var(--accent-primary)] bg-[var(--bg-secondary)] p-6 text-center font-mono">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              MISSION PAUSED
            </h2>
            <div className="mt-4 grid grid-cols-3 gap-2 border-y border-[var(--border-subtle)] py-4 text-xs">
              <div>
                <div className="text-[var(--text-muted)]">NODES</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-[var(--accent-secondary)]">
                  {hud.unlockedCount}/{hud.totalDistricts}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">XP</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-[var(--accent-primary)]">
                  {hud.score}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">OVERLOADS</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-[var(--text-primary)]">
                  {hud.overloadsCount}
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={togglePause}
                className="bg-[var(--accent-primary)] py-2.5 text-xs font-bold text-[var(--bg-primary)] cursor-pointer"
              >
                RESUME MISSION
              </button>
              <button
                type="button"
                onClick={() => setGuideOpen(true)}
                className="border border-[var(--accent-primary)] py-2.5 text-xs text-[var(--accent-primary)] cursor-pointer"
              >
                GAME GUIDE [G]
              </button>
              <button
                type="button"
                onClick={startOrRestartGame}
                className="border border-[var(--border-subtle)] py-2.5 text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)] cursor-pointer"
              >
                RESTART
              </button>
              <button
                type="button"
                onClick={() => onExitToPortfolio()}
                className="border border-[var(--border-subtle)] py-2.5 text-xs text-[var(--text-muted)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] cursor-pointer"
              >
                EXIT TO PORTFOLIO DOSSIER
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VICTORY / GAME OVER MODAL */}
      {hud.phase === 'gameover' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={hud.victory ? 'Network Decrypted' : 'Signal Compromised'}
          className="fixed inset-0 z-30 flex items-center justify-center bg-[var(--bg-primary)]/88 p-4"
        >
          <div className="w-full max-w-md border border-[var(--accent-primary)] bg-[var(--bg-secondary)] p-6 text-center font-mono">
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              {hud.victory ? 'ALL NODES DECRYPTED' : 'SIGNAL COMPROMISED'}
            </h2>
            <p className="mt-1 text-xs text-[var(--accent-primary)]">
              {hud.victory
                ? 'Full Motheeshwaran Kumaresan cyber dossier unlocked.'
                : 'Integrity depleted by sector patrols.'}
            </p>

            <div className="mt-5 grid grid-cols-4 gap-2 border-y border-[var(--border-subtle)] py-4 text-xs">
              <div>
                <div className="text-[var(--text-muted)]">NODES</div>
                <div className="mt-1 text-base font-bold tabular-nums text-[var(--accent-secondary)]">
                  {hud.unlockedCount}/{hud.totalDistricts}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">XP</div>
                <div className="mt-1 text-base font-bold tabular-nums text-[var(--accent-primary)]">
                  {hud.score}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">CRATES</div>
                <div className="mt-1 text-base font-bold tabular-nums text-[var(--text-primary)]">
                  {hud.cratesCollected}/{hud.cratesTarget}
                </div>
              </div>
              <div>
                <div className="text-[var(--text-muted)]">TIME</div>
                <div className="mt-1 text-base font-bold tabular-nums text-[var(--text-primary)]">
                  {hud.elapsedSeconds}s
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                data-start="true"
                onClick={startOrRestartGame}
                className="bg-[var(--accent-primary)] py-3 text-xs font-bold text-[var(--bg-primary)] cursor-pointer"
              >
                {hud.victory ? 'PLAY AGAIN' : 'TRY AGAIN'}
              </button>
              <button
                type="button"
                onClick={() => onExitToPortfolio()}
                className="border border-[var(--border-subtle)] py-2.5 text-xs text-[var(--text-primary)] hover:border-[var(--accent-secondary)] cursor-pointer"
              >
                RETURN TO PORTFOLIO DOSSIER
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
