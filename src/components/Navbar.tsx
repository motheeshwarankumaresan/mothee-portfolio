import { Gamepad2, Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_SECTIONS } from '../data/navigation';

interface NavbarProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
  onLaunchWorld: () => void;
}

export function Navbar({
  activeSection,
  onOpenCommandPalette,
  onLaunchWorld,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-mono text-sm font-semibold tracking-wider text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)] whitespace-nowrap shrink-0"
        >
          MOTHEE.LOG
        </a>

        {/* Center: Desktop Terminal Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-4"
        >
          {NAV_SECTIONS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 font-mono text-[11px] xl:text-xs tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--accent-primary)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Play World CTA, Status & CTRL+K */}
        <div className="flex items-center gap-2.5 shrink-0">
          <span className="hidden 2xl:inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[var(--text-muted)] whitespace-nowrap">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 bg-[var(--accent-primary)]"
            />
            LIVE STATUS:{' '}
            <span className="text-[var(--accent-secondary)]">OPERATIONAL</span>
          </span>

          <button
            type="button"
            onClick={onLaunchWorld}
            className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--accent-primary)] bg-[var(--accent-primary)]/12 px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PLAY WORLD</span>
          </button>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl + K)"
            className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-1.5 font-mono text-[11px] tracking-wider text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search
              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="hidden sm:inline">CMD</span>
            <kbd className="text-[10px] text-[var(--text-primary)]/80">
              CTRL+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex lg:hidden items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-2 text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-4"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 font-mono text-[11px] tracking-wider text-[var(--text-muted)]">
            <span>
              LIVE STATUS:{' '}
              <span className="text-[var(--accent-secondary)]">OPERATIONAL</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onLaunchWorld();
              }}
              className="inline-flex items-center gap-1.5 border border-[var(--accent-primary)] px-2.5 py-1 font-semibold text-[var(--accent-primary)] cursor-pointer"
            >
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PLAY WORLD</span>
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between border px-3 py-2.5 font-mono text-xs tracking-wider transition-colors ${
                    isActive
                      ? 'border-[var(--accent-primary)] bg-[var(--bg-secondary)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 text-[var(--text-muted)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[var(--accent-secondary)]"
                  >
                    &gt;
                  </span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
