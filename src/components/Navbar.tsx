import { Menu, Search, X } from 'lucide-react';
import { useState } from 'react';
import { NAV_SECTIONS } from '../data/navigation';

interface NavbarProps {
  activeSection: string;
  onOpenCommandPalette: () => void;
}

export function Navbar({ activeSection, onOpenCommandPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#22304A] bg-[#070912]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-mono text-sm font-semibold tracking-wider text-[#F8FAFC] transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
        >
          MOTHEE.LOG
        </a>

        {/* Center: Desktop Terminal Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3 xl:gap-5"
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
                    ? 'text-[#22D3EE]'
                    : 'text-[#A8B3CF] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#22D3EE]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Operational Status & CTRL+K */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden xl:inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#A8B3CF] whitespace-nowrap">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 bg-[#22D3EE]"
            />
            LIVE STATUS: <span className="text-[#FACC15]">OPERATIONAL</span>
          </span>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette (Ctrl + K)"
            className="inline-flex items-center gap-2 border border-[#22304A] bg-[#0D1220] px-2.5 py-1.5 font-mono text-[11px] tracking-wider text-[#A8B3CF] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            <span className="hidden sm:inline">CMD</span>
            <kbd className="text-[10px] text-[#F8FAFC]/80">CTRL+K</kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden items-center justify-center border border-[#22304A] bg-[#0D1220] p-2 text-[#F8FAFC] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] cursor-pointer"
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
          className="lg:hidden border-t border-[#22304A] bg-[#070912] px-4 py-4"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[#22304A] pb-3 font-mono text-[11px] tracking-wider text-[#A8B3CF]">
            <span>LIVE STATUS: <span className="text-[#FACC15]">OPERATIONAL</span></span>
            <span>MOTHEE.LOG</span>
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
                      ? 'border-[#22D3EE] bg-[#0D1220] text-[#22D3EE]'
                      : 'border-[#22304A] bg-[#0D1220]/60 text-[#A8B3CF] hover:border-[#22D3EE]/60 hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[10px] text-[#FACC15]">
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
