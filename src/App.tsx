import { useCallback, useEffect, useState } from 'react';
import { ArsenalSection } from './components/ArsenalSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { CyberWorldGame } from './components/CyberWorldGame';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntelSection } from './components/IntelSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OperationsAndCertsSection } from './components/OperationsAndCertsSection';
import { SkillsAndPlatformsSection } from './components/SkillsAndPlatformsSection';
import { WhoamiSection } from './components/WhoamiSection';
import { NAV_SECTIONS } from './data/navigation';
import { CYBER_THEMES, type CyberThemeId } from './data/themes';

function getInitialTheme(): CyberThemeId {
  try {
    const saved = window.localStorage.getItem('mothee_theme');
    if (saved && CYBER_THEMES.some((t) => t.id === saved)) {
      return saved as CyberThemeId;
    }
  } catch {
    // Ignore storage access failures in sandboxed contexts
  }
  return 'cyber-night';
}

function isAutostartRequested(): boolean {
  try {
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [themeId, setThemeId] = useState<CyberThemeId>(getInitialTheme);
  const [autostartGame] = useState<boolean>(isAutostartRequested);
  const [worldOpen, setWorldOpen] = useState<boolean>(isAutostartRequested);

  // Sync active theme attribute to root element
  useEffect(() => {
    document.documentElement.dataset.theme = themeId;
    try {
      window.localStorage.setItem('mothee_theme', themeId);
    } catch {
      // Ignore storage access failures
    }
  }, [themeId]);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  const handleOpenWorld = useCallback(() => {
    setCommandPaletteOpen(false);
    setWorldOpen(true);
  }, []);

  const handleExitWorld = useCallback(
    (targetSectionId?: string) => {
      setWorldOpen(false);
      if (targetSectionId) {
        window.setTimeout(() => {
          navigateToSection(targetSectionId);
        }, 60);
      }
    },
    [navigateToSection]
  );

  // Global CTRL+K / CMD+K command palette shortcut (disabled while inside full-viewport game shell)
  useEffect(() => {
    if (worldOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [worldOpen]);

  // Active section tracking via IntersectionObserver when in dossier view
  useEffect(() => {
    if (worldOpen) return;
    const sectionElements = NAV_SECTIONS.map((sec) =>
      document.getElementById(sec.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [worldOpen]);

  if (worldOpen) {
    return (
      <CyberWorldGame
        themeId={themeId}
        autostart={autostartGame}
        onExitToPortfolio={handleExitWorld}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Subtle CRT terminal scanline layer for dossier view */}
      <div
        aria-hidden="true"
        className="cyber-scanlines pointer-events-none fixed inset-0 z-30 opacity-40"
      />

      <Navbar
        activeSection={activeSection}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onLaunchWorld={handleOpenWorld}
      />

      <main>
        <Hero
          themeId={themeId}
          onChangeTheme={setThemeId}
          onLaunchWorld={handleOpenWorld}
        />
        <WhoamiSection />
        <JourneySection />
        <ArsenalSection />
        <SkillsAndPlatformsSection />
        <OperationsAndCertsSection />
        <IntelSection />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onNavigateSection={navigateToSection}
        onLaunchWorld={handleOpenWorld}
        themeId={themeId}
        onChangeTheme={setThemeId}
      />
    </div>
  );
}
