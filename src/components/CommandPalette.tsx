import { ArrowRight, Download, Mail, Terminal, X } from 'lucide-react';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { NAV_SECTIONS, PROFILE_LINKS } from '../data/navigation';
import { filterNavigationCommands } from '../utils/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onNavigateSection,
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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#070912]/85 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl border border-[#22304A] bg-[#0D1220] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-[#22304A] px-4 py-2.5">
          <div className="flex items-center gap-2 font-mono text-xs text-[#22D3EE]">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>root@mothee:~/command-palette</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-[#A8B3CF] transition-colors hover:text-[#F8FAFC] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="flex items-center gap-2 border-b border-[#22304A] bg-[#070912] px-4 py-3">
          <span className="font-mono text-xs text-[#FACC15]" aria-hidden="true">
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
            className="w-full bg-transparent font-mono text-sm text-[#F8FAFC] placeholder-[#A8B3CF]/60 focus:outline-none"
          />
        </div>

        {/* Navigation Targets */}
        <div className="max-h-72 overflow-y-auto p-2">
          {filteredSections.length === 0 ? (
            <div className="px-3 py-6 text-center font-mono text-xs text-[#A8B3CF]">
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
                          ? 'border border-[#22D3EE] bg-[#070912] text-[#F8FAFC]'
                          : 'border border-transparent text-[#A8B3CF] hover:bg-[#070912]/60 hover:text-[#F8FAFC]'
                      }`}
                    >
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs font-semibold tracking-wider text-[#22D3EE]">
                            {item.label}
                          </span>
                          <span className="font-mono text-[11px] text-[#FACC15]/90">
                            {item.command}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#A8B3CF]">
                          {item.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected ? 'text-[#22D3EE]' : 'text-[#22304A]'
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

        {/* Quick Actions Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#22304A] bg-[#070912] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PROFILE_LINKS.resumePdf}
              download="Motheeshwaran.pdf"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A8B3CF] transition-colors hover:text-[#22D3EE]"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>DOWNLOAD RESUME</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#A8B3CF] transition-colors hover:text-[#22D3EE] cursor-pointer"
            >
              <Mail className="h-3 w-3" aria-hidden="true" />
              <span>{copiedEmail ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
            </button>
          </div>
          <span className="font-mono text-[10px] text-[#A8B3CF]/70">
            ↑↓ NAVIGATE · ENTER SELECT · ESC CLOSE
          </span>
        </div>
      </div>
    </div>
  );
}
