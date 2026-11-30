import {
  ArrowDown,
  ArrowRight,
  FileText,
  Gamepad2,
  Palette,
  Pause,
  Play,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE_LINKS } from '../data/navigation';
import { CYBER_THEMES, type CyberThemeId } from '../data/themes';

interface TerminalLine {
  cmd: string;
  output: string;
}

interface HeroProps {
  themeId: CyberThemeId;
  onChangeTheme: (id: CyberThemeId) => void;
  onLaunchWorld: () => void;
}

const TERMINAL_SCRIPT: TerminalLine[] = [
  { cmd: 'whoami', output: 'Motheeshwaran Kumaresan' },
  { cmd: 'role', output: 'Aspiring Penetration Tester | Red Teamer' },
  { cmd: 'objective', output: 'Hack. Learn. Test. Exploit. Make It Legal.' },
];

export function Hero({ themeId, onChangeTheme, onLaunchWorld }: HeroProps) {
  const [visibleLines, setVisibleLines] = useState<number>(1);
  const [isVideoPaused, setIsVideoPaused] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setVisibleLines(TERMINAL_SCRIPT.length);
      if (videoRef.current) {
        videoRef.current.pause();
        setIsVideoPaused(true);
      }
      return;
    }

    const timers: number[] = [];
    TERMINAL_SCRIPT.forEach((_, index) => {
      if (index === 0) return;
      const t = window.setTimeout(() => {
        setVisibleLines(index + 1);
      }, index * 500);
      timers.push(t);
    });

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, []);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsVideoPaused(false);
    } else {
      video.pause();
      setIsVideoPaused(true);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]"
    >
      {/* Background Media Layer: Uploaded Animated MP4 Video */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="h-full w-full object-cover opacity-75"
        >
          <source src={PROFILE_LINKS.heroVideo} type="video/mp4" />
        </video>
        {/* Dynamic Theme Gradient Scrim for >7:1 text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--bg-primary) 95%, transparent) 0%, color-mix(in srgb, var(--bg-primary) 80%, transparent) 55%, color-mix(in srgb, var(--bg-primary) 62%, transparent) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, color-mix(in srgb, var(--bg-primary) 68%, transparent) 0%, transparent 45%, var(--bg-primary) 100%)',
          }}
        />
        {/* Subtle Cinematic Sweep Line */}
        <div
          aria-hidden="true"
          className="cyber-sweep-line absolute inset-x-0 top-0 h-24 opacity-60"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-secondary)]">
              IDENTITY AUTHENTICATED // MOTHEE · ALL LEGAL · ALL ETHICAL
            </p>

            <h1 className="mt-4 text-balance font-sans text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              MOTHEESHWARAN KUMARESAN
            </h1>

            <p className="mt-3 font-mono text-sm tracking-wider text-[var(--accent-primary)] sm:text-base">
              ASPIRING PENETRATION TESTER // ASPIRING RED TEAMER
            </p>

            <p className="mt-6 max-w-2xl font-mono text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              I&apos;m a cybersecurity student focused on understanding systems,
              discovering security weaknesses, and developing practical
              offensive security skills through labs, CTFs, vulnerability
              research, and hands-on testing.
            </p>

            <p className="mt-4 font-mono text-xs tracking-wider text-[var(--text-primary)]/90">
              RED TEAM MINDSET // ETHICAL HACKING // CONTINUOUS LEARNING
            </p>

            {/* Primary CTAs including Playable Open-World Game */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                data-open-world="true"
                onClick={onLaunchWorld}
                className="inline-flex items-center gap-2 border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-5 py-3 font-mono text-xs font-bold tracking-wider text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] whitespace-nowrap cursor-pointer"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden="true" />
                <span>[ LAUNCH OPEN WORLD ]</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('resume')}
                className="inline-flex items-center gap-2 border border-[var(--accent-secondary)] bg-[var(--bg-secondary)]/90 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[var(--accent-secondary)] transition-colors hover:bg-[var(--accent-secondary)] hover:text-[var(--bg-primary)] whitespace-nowrap cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>[ ACCESS RESUME ]</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('arsenal')}
                className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/90 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] whitespace-nowrap cursor-pointer"
              >
                <span>[ VIEW ARSENAL ]</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Cyber Theme Selector */}
            <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)] mr-1">
                <Palette
                  className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>THEME:</span>
              </span>
              {CYBER_THEMES.map((t) => {
                const active = themeId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    data-theme-btn={t.id}
                    aria-pressed={active}
                    onClick={() => onChangeTheme(t.id)}
                    className={`border px-2.5 py-1 tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/18 text-[var(--accent-primary)] font-semibold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 text-[var(--text-muted)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Terminal Session Card with Tactical Corner Brackets */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/92 backdrop-blur-md">
              {/* Tactical Corner Markers */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-[1px] -top-[1px] h-3 w-3 border-l-2 border-t-2 border-[var(--accent-primary)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-[1px] -top-[1px] h-3 w-3 border-r-2 border-t-2 border-[var(--accent-primary)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3 w-3 border-b-2 border-l-2 border-[var(--accent-secondary)]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3 w-3 border-b-2 border-r-2 border-[var(--accent-secondary)]"
              />

              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                  <Terminal
                    className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>mothee@kali:~/session</span>
                </div>
                <span className="font-mono text-[11px] text-[var(--accent-secondary)]">
                  TTY0
                </span>
              </div>

              <div className="space-y-4 p-5 font-mono text-xs sm:text-sm">
                {TERMINAL_SCRIPT.slice(0, visibleLines).map((line, index) => (
                  <motion.div
                    key={line.cmd}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-1"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[var(--accent-primary)]">
                        root@mothee:~$
                      </span>
                      <span className="text-[var(--text-primary)]">
                        {line.cmd}
                      </span>
                    </div>
                    <div className="pl-2 text-[var(--text-muted)]">
                      <span className="text-[var(--accent-secondary)]">&gt; </span>
                      <span className="text-[var(--text-primary)]/95">
                        {line.output}
                      </span>
                      {index === visibleLines - 1 && (
                        <span
                          aria-hidden="true"
                          className="terminal-cursor ml-1.5"
                        />
                      )}
                    </div>
                  </motion.div>
                ))}

                <div className="border-t border-[var(--border-subtle)] pt-3 text-[11px] tracking-wider text-[var(--text-muted)]">
                  PHILOSOPHY: HACK LEGALLY. LEARN RELENTLESSLY. SECURE DIGITALLY.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Prompt & Video Playback Toggle */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)]/80 pt-5">
          <button
            type="button"
            onClick={() => scrollToSection('whoami')}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)] cursor-pointer"
          >
            <ArrowDown
              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span>SCROLL TO INSPECT DOSSIER // WHOAMI</span>
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={toggleVideoPlayback}
              aria-label={
                isVideoPaused
                  ? 'Play background animation'
                  : 'Pause background animation'
              }
              className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              {isVideoPaused ? (
                <>
                  <Play
                    className="h-3 w-3 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>PLAY BG</span>
                </>
              ) : (
                <>
                  <Pause
                    className="h-3 w-3 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                  <span>PAUSE BG</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline font-mono text-[11px] text-[var(--text-muted)]">
              PRESS CTRL+K FOR COMMAND NAVIGATION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
