import { useCallback, useEffect, useState } from 'react';
import { ArsenalSection } from './components/ArsenalSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IntelSection } from './components/IntelSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OperationsAndCertsSection } from './components/OperationsAndCertsSection';
import { SkillsAndPlatformsSection } from './components/SkillsAndPlatformsSection';
import { WhoamiSection } from './components/WhoamiSection';
import { NAV_SECTIONS } from './data/navigation';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);

  const navigateToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  // Global CTRL+K / CMD+K command palette shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Active section tracking via IntersectionObserver
  useEffect(() => {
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
  }, []);

  return (
    <div className="min-h-screen bg-[#070912] text-[#F8FAFC]">
      <Navbar
        activeSection={activeSection}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      <main>
        <Hero />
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
      />
    </div>
  );
}
