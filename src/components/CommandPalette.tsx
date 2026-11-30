import { ArrowRight, Download, Gamepad2, Mail, Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { NAV_SECTIONS, PROFILE_LINKS } from '../data/navigation';
import { CYBER_THEMES, type CyberThemeId } from '../data/themes';
import { filterNavigationCommands } from '../utils/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onLaunchWorld: () => void;
  themeId: CyberThemeId;
  onChangeTheme: (id: CyberThemeId) => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigateSection,
  onLaunchWorld,
  themeId,
  onChangeTheme,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredSections = filterNavigationCommands(NAV_SECTIONS, query);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setCopiedEmail(false);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const handleSelectSection = (id: string) => {
    onClose();
    onNavigateSection(id);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleInputKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (filteredSections.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredSections.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredSections.length) % filteredSections.length
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = filteredSections[selectedIndex] ?? filteredSections[0];
      if (target) {
        handleSelectSection(target.id);
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Navigation Palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[var(--bg-primary)]/85 px-4 pt-[10vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-primary)]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>root@mothee:~/command-palette</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3">
          <span
            className="font-mono text-xs text-[var(--accent-secondary)]"
            aria-hidden="true"
          >
            $
          </span>
          <label htmlFor="cmd-palette-input" className="sr-only">
            Type a section name or command
          </label>
          <input
            id="cmd-palette-input"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Type a section (e.g. arsenal, whoami, intel, contact)..."
            className="w-full bg-transparent font-mono text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)]/60 focus:outline-none"
          />
        </div>

        {/* Highlighted Open World Launch Bar */}
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-2">
          <button
            type="button"
            onClick={onLaunchWorld}
            className="flex w-full items-center justify-between border border-[var(--accent-primary)]/60 bg-[var(--accent-primary)]/10 px-3 py-2 text-left font-mono text-xs text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-semibold">
              <Gamepad2 className="h-4 w-4" aria-hidden="true" />
              <span>EXEC ./cyber-district --open-world</span>
            </span>
            <span className="text-[11px]">PLAYABLE PORTFOLIO</span>
          </button>
        </div>

        {/* Navigation Targets */}
        <div className="max-h-64 overflow-y-auto p-2">
          {filteredSections.length === 0 ? (
            <div className="px-3 py-6 text-center font-mono text-xs text-[var(--text-muted)]">
              No matching command found for &quot;{query}&quot;.
            </div>
          ) : (
            <ul role="listbox" aria-label="Available sections" className="space-y-1">
              {filteredSections.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectSection(item.id)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`flex w-full items-center justify-between px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'border border-[var(--accent-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)]'
                          : 'border border-transparent text-[var(--text-muted)] hover:bg-[var(--bg-primary)]/60 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)]">
                            {item.label}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--accent-secondary)]/90">
                            {item.command}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate font-mono text-xs text-[var(--text-muted)]">
                          {item.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected
                            ? 'text-[var(--accent-primary)]'
                            : 'text-[var(--border-subtle)]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Theme Switcher & Quick Actions Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE_LINKS.resumePdf}
              download="Motheeshwaran.pdf"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>RESUME PDF</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)] cursor-pointer"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              <span>{copiedEmail ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[10px]">
            {CYBER_THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTheme(t.id)}
                className={`border px-1.5 py-0.5 cursor-pointer ${
                  themeId === t.id
                    ? 'border-[var(--accent-primary)] text-[var(--accent-primary)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
