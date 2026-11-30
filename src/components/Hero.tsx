import { ArrowDown, ArrowRight, FileText, Pause, Play, Terminal } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { PROFILE_LINKS } from '../data/navigation';

interface TerminalLine {
  cmd: string;
  output: string;
}

const TERMINAL_SCRIPT: TerminalLine[] = [
  { cmd: 'whoami', output: 'Motheeshwaran Kumaresan' },
  { cmd: 'role', output: 'Aspiring Penetration Tester | Red Teamer' },
  { cmd: 'objective', output: 'Hack. Learn. Test. Exploit. Make It Legal.' },
];

export function Hero() {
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
      }, index * 550);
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
      className="relative flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden border-b border-[#22304A] bg-[#070912]"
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
        {/* Measured Midnight Obsidian gradient scrim for >7:1 text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070912]/95 via-[#070912]/78 to-[#070912]/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#070912]/70 via-transparent to-[#070912]"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Identity Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.18em] text-[#FACC15]">
              IDENTITY AUTHENTICATED // MOTHEE · ALL LEGAL · ALL ETHICAL
            </p>

            <h1 className="mt-4 text-balance font-sans text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              MOTHEESHWARAN KUMARESAN
            </h1>

            <p className="mt-3 font-mono text-sm tracking-wider text-[#22D3EE] sm:text-base">
              ASPIRING PENETRATION TESTER // ASPIRING RED TEAMER
            </p>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
              I&apos;m a cybersecurity student focused on understanding systems,
              discovering security weaknesses, and developing practical
              offensive security skills through labs, CTFs, vulnerability
              research, and hands-on testing.
            </p>

            <p className="mt-4 font-mono text-xs tracking-wider text-[#F8FAFC]/85">
              RED TEAM MINDSET // ETHICAL HACKING // CONTINUOUS LEARNING
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('resume')}
                className="inline-flex items-center gap-2 border border-[#22D3EE] bg-[#22D3EE] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#070912] transition-colors hover:bg-[#38BDF8] hover:border-[#38BDF8] whitespace-nowrap cursor-pointer"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>[ ACCESS RESUME ]</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('arsenal')}
                className="inline-flex items-center gap-2 border border-[#22304A] bg-[#0D1220]/90 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] transition-colors hover:border-[#FACC15] hover:text-[#FACC15] whitespace-nowrap cursor-pointer"
              >
                <span>[ VIEW ARSENAL ]</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Right Terminal Session Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#22304A] bg-[#0D1220]/92 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#22304A] bg-[#070912]/90 px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-[#A8B3CF]">
                  <Terminal className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                  <span>mothee@kali:~/session</span>
                </div>
                <span className="font-mono text-[11px] text-[#FACC15]">
                  TTY0
                </span>
              </div>

              <div className="space-y-4 p-5 font-mono text-xs sm:text-sm">
                {TERMINAL_SCRIPT.slice(0, visibleLines).map((line, index) => (
                  <div key={line.cmd} className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[#22D3EE]">root@mothee:~$</span>
                      <span className="text-[#F8FAFC]">{line.cmd}</span>
                    </div>
                    <div className="pl-2 text-[#A8B3CF]">
                      <span className="text-[#FACC15]">&gt; </span>
                      <span className="text-[#F8FAFC]/95">{line.output}</span>
                      {index === visibleLines - 1 && (
                        <span
                          aria-hidden="true"
                          className="terminal-cursor ml-1.5"
                        />
                      )}
                    </div>
                  </div>
                ))}

                <div className="border-t border-[#22304A] pt-3 text-[11px] tracking-wider text-[#A8B3CF]">
                  PHILOSOPHY: HACK LEGALLY. LEARN RELENTLESSLY. SECURE DIGITALLY.
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Subtle Scroll Prompt & Video Playback Toggle */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#22304A]/80 pt-5">
          <button
            type="button"
            onClick={() => scrollToSection('whoami')}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#A8B3CF] transition-colors hover:text-[#22D3EE] cursor-pointer"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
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
              className="inline-flex items-center gap-1.5 border border-[#22304A] bg-[#0D1220]/85 px-2.5 py-1 font-mono text-[11px] text-[#A8B3CF] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] cursor-pointer"
            >
              {isVideoPaused ? (
                <>
                  <Play className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                  <span>PLAY BG</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-[#22D3EE]" aria-hidden="true" />
                  <span>PAUSE BG</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline font-mono text-[11px] text-[#A8B3CF]">
              PRESS CTRL+K FOR COMMAND NAVIGATION
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
