import { useState } from 'react';

interface GameGuideModalProps {
  onClose: () => void;
}

type GuideTab = 'mission' | 'equipment' | 'controls' | 'threats';

export function GameGuideModal({ onClose }: GameGuideModalProps) {
  const [tab, setTab] = useState<GuideTab>('mission');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Operator Field Manual"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--bg-primary)]/90 p-4"
    >
      <div className="flex max-h-[88vh] w-full max-w-2xl flex-col border border-[var(--accent-primary)] bg-[var(--bg-secondary)] font-mono text-[var(--text-primary)]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <div>
            <div className="text-[10px] tracking-widest text-[var(--accent-primary)]">
              MOTHEE // OPERATOR FIELD MANUAL [G]
            </div>
            <h2 className="mt-0.5 text-lg font-bold tracking-wide text-[var(--text-primary)]">
              CYBER DISTRICT 3D — TACTICAL GUIDE
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Field Manual"
            className="border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-muted)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] cursor-pointer"
          >
            CLOSE [ESC]
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-4 border-b border-[var(--border-subtle)] text-[11px] sm:text-xs">
          {(
            [
              ['mission', 'MISSIONS'],
              ['equipment', 'EQUIPMENT'],
              ['controls', '360° CONTROLS'],
              ['threats', 'SENTINELS'],
            ] as Array<[GuideTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`border-r last:border-r-0 border-[var(--border-subtle)] py-2.5 font-bold tracking-wider cursor-pointer transition-colors ${
                tab === id
                  ? 'bg-[var(--accent-primary)] text-[var(--bg-primary)]'
                  : 'bg-[var(--bg-primary)]/50 text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 text-xs leading-relaxed">
          {tab === 'mission' && (
            <div className="space-y-4">
              <div className="border border-[var(--accent-primary)]/50 bg-[var(--bg-primary)]/70 p-4">
                <div className="text-[11px] font-bold tracking-wider text-[var(--accent-primary)]">
                  PRIMARY OBJECTIVE · DECRYPT ALL 8 DISTRICT NODES
                </div>
                <p className="mt-1.5 text-[var(--text-secondary)]">
                  Follow your CIPHER-0X companion drone pointer and the HUD
                  distance compass to reach all 8 sector monoliths. Stand inside
                  the glowing perimeter and press <strong className="text-[var(--text-primary)]">[E]</strong> to
                  solve the security terminal challenge and unlock that
                  portfolio dossier.
                </p>
              </div>

              <div className="border border-[var(--accent-secondary)]/50 bg-[var(--bg-primary)]/70 p-4">
                <div className="text-[11px] font-bold tracking-wider text-[var(--accent-secondary)]">
                  SECONDARY FIELD OPS (+250 XP MASTER BONUS)
                </div>
                <ul className="mt-2 space-y-2 text-[var(--text-secondary)]">
                  <li>
                    <span className="font-bold text-[var(--text-primary)]">
                      01 · OVERLOAD 4 SENTINELS:
                    </span>{' '}
                    Neutralize Drone, Hunter, or Turret patrols using Exploit
                    Bolts or the Railbreaker Rifle.
                  </li>
                  <li>
                    <span className="font-bold text-[var(--text-primary)]">
                      02 · LOOT 3 SUPPLY CRATES:
                    </span>{' '}
                    Collect armored tactical crates along city avenues for +1
                    Integrity, +45 Energy, and +4 Railgun Ammo.
                  </li>
                  <li>
                    <span className="font-bold text-[var(--text-primary)]">
                      03 · SYNC 2 STREET INFORMANTS:
                    </span>{' '}
                    Locate hooded cyber brokers (KAI-7, VEX-NODE, NULL-BYTE,
                    SPECTRE) on street plazas and press <strong className="text-[var(--text-primary)]">[E]</strong> for
                    tactical intel and XP.
                  </li>
                </ul>
              </div>

              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-3.5 text-[var(--text-muted)]">
                TIP: Engaging sentinels raises your City Threat Stars (1–3),
                accelerating patrols. Trigger Stealth Cloak [3] to clear aggro
                and reset Threat Stars immediately.
              </div>
            </div>
          )}

          {tab === 'equipment' && (
            <div className="space-y-3">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--accent-primary)]">
                    [1] EXPLOIT BLASTER (WRIST EMITTER)
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    12 ENERGY · UNLIMITED
                  </span>
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Rapid-fire cyber plasma bolts. Deals 1 damage normally or 2
                  instant overload damage against targets stunned by EMP [Q].
                </p>
              </div>

              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--accent-secondary)]">
                    [2] RAILBREAKER HEAVY RIFLE
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    16 ENERGY · 1 AMMO / SHOT
                  </span>
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">
                  High-velocity piercing plasma lance that 1-hit overloads any
                  sentinel and penetrates multiple targets in a line. Refill
                  ammo from Supply Crates.
                </p>
              </div>

              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[var(--accent-primary)]">
                    [3] OPTIC STEALTH CLOAK
                  </span>
                  <span className="text-[10px] text-[var(--text-muted)]">
                    28 ENERGY · 4.5s ACTIVE · 8s CD
                  </span>
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Projects a translucent wireframe cloak dome, boosts sprint
                  speed, suppresses Firewall Hunter & Packet Turret sensors, and
                  clears all Threat Stars.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3">
                  <div className="font-bold text-[var(--text-primary)]">
                    [Q] EMP RECON PULSE
                  </div>
                  <p className="mt-1 text-[var(--text-muted)]">
                    35 Energy · 230px AoE shockwave that interrupts telegraphs
                    and stuns nearby sentinels for 3.2s.
                  </p>
                </div>
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3">
                  <div className="font-bold text-[var(--text-primary)]">
                    [SHIFT / SPACE] PHASE DASH
                  </div>
                  <p className="mt-1 text-[var(--text-muted)]">
                    20 Energy · High-speed invulnerable dodge through Hunter
                    lunges and Turret shockwaves.
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === 'controls' && (
            <div className="space-y-3">
              <div className="border border-[var(--accent-primary)]/50 bg-[var(--bg-primary)]/70 p-4">
                <div className="font-bold text-[var(--accent-primary)]">
                  FULL 360° FREE-ORBIT CAMERA
                </div>
                <ul className="mt-2 space-y-1.5 text-[var(--text-secondary)]">
                  <li>
                    <strong className="text-[var(--text-primary)]">
                      MOUSE DRAG:
                    </strong>{' '}
                    Click & drag anywhere on the city to rotate 360° horizontally
                    and tilt camera elevation up/down.
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">
                      MOUSE WHEEL:
                    </strong>{' '}
                    Zoom smoothly between street-level close-up and rooftop view.
                  </li>
                  <li>
                    <strong className="text-[var(--text-primary)]">
                      [C] CAMERA PRESETS:
                    </strong>{' '}
                    Cycle between CHASE, TACTICAL OVERHEAD, and HERO CLOSE
                    third-person follow.
                  </li>
                </ul>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3">
                  <div className="font-bold text-[var(--text-primary)]">
                    MOVEMENT & NAVIGATION
                  </div>
                  <p className="mt-1 text-[var(--text-muted)]">
                    WASD / Arrow Keys move relative to your active 360° camera
                    facing. Left-Click any street or node to set an auto-nav
                    waypoint.
                  </p>
                </div>
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/60 p-3">
                  <div className="font-bold text-[var(--text-primary)]">
                    COMBAT & INTERACTION
                  </div>
                  <p className="mt-1 text-[var(--text-muted)]">
                    [F] or Right-Click to fire active weapon · [1][2][3] swap
                    gear · [E] breach nodes or talk to Informants · [P] Pause ·
                    [M] Mute · [R] Reset.
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === 'threats' && (
            <div className="space-y-3">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5">
                <div className="font-bold text-[var(--accent-primary)]">
                  SCANNER DRONE (AERIAL PATROL)
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Orbits district plazas with a downward red search cone. Watch
                  its flight path or snipe from range with the Railbreaker.
                </p>
              </div>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5">
                <div className="font-bold text-[var(--accent-secondary)]">
                  FIREWALL HUNTER (MECH CHASER)
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Pursues operators within range and raises both slam arms with
                  a flashing ring before lunging. Counter with [SHIFT] Dash or
                  stun mid-windup with [Q] EMP.
                </p>
              </div>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-3.5">
                <div className="font-bold text-[var(--text-primary)]">
                  PACKET TURRET (PERIMETER SENTRY)
                </div>
                <p className="mt-1 text-[var(--text-secondary)]">
                  Projects a wide perimeter ring telegraph before unleashing a
                  shockwave blast. Step outside the ring, trigger Stealth Cloak
                  [3], or overload it with [2] Railbreaker.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-5 py-3 text-[11px] text-[var(--text-muted)]">
          <span>PRESS [G] ANYTIME TO TOGGLE THIS FIELD MANUAL</span>
          <button
            type="button"
            onClick={onClose}
            className="bg-[var(--accent-primary)] px-4 py-1.5 font-bold text-[var(--bg-primary)] cursor-pointer"
          >
            RETURN TO CITY
          </button>
        </div>
      </div>
    </div>
  );
}
