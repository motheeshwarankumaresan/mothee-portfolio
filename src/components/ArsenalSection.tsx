import {
  Code2,
  Database,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Network,
  Radar,
  Search,
  Shield,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  ARSENAL_TABS,
  ARSENAL_TOOLS,
  type ArsenalCategory,
  type ToolIconKey,
} from '../data/arsenal';
import { countArsenalByCategory, filterArsenalTools } from '../utils/portfolio';

function renderToolIcon(icon: ToolIconKey) {
  const iconClass = 'h-4 w-4 text-[var(--accent-primary)]';
  switch (icon) {
    case 'proxy':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'scanner':
      return <Radar className={iconClass} aria-hidden="true" />;
    case 'network':
      return <Network className={iconClass} aria-hidden="true" />;
    case 'database':
      return <Database className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'search':
      return <Search className={iconClass} aria-hidden="true" />;
    case 'lock':
      return <Lock className={iconClass} aria-hidden="true" />;
    case 'layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'terminal':
    default:
      return <Terminal className={iconClass} aria-hidden="true" />;
  }
}

export function ArsenalSection() {
  const [activeCategory, setActiveCategory] = useState<ArsenalCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = useMemo(
    () => filterArsenalTools(ARSENAL_TOOLS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  return (
    <section
      id="arsenal"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
                03 · ARSENAL
              </p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Security Toolkit &amp; Lab Environment
              </h2>
              <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                Tools used and explored across web application security,
                infrastructure testing, mobile analysis, and development
                workflows during practical labs and CTFs.
              </p>
            </div>

            <div className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
              DISPLAYING{' '}
              <span className="text-[var(--accent-secondary)]">
                {filteredTools.length}
              </span>{' '}
              / {ARSENAL_TOOLS.length} TOOLS
            </div>
          </div>

          {/* Filter Tabs + Search */}
          <div className="mt-8 flex flex-col gap-4 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="tablist"
              aria-label="Filter security tools by category"
              className="flex flex-wrap items-center gap-2"
            >
              {ARSENAL_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                const count = countArsenalByCategory(ARSENAL_TOOLS, tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`inline-flex items-center gap-2 border px-3 py-2 font-mono text-xs tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-semibold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>[ {tab.label} ]</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        isSelected
                          ? 'text-[var(--bg-primary)]/80'
                          : 'text-[var(--accent-secondary)]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <label htmlFor="arsenal-search" className="sr-only">
                Search security tools
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <input
                id="arsenal-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tools (e.g. Burp, Nmap, JADX)..."
                className="w-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2 pl-9 pr-3 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)]/60 focus:border-[var(--accent-primary)] focus:outline-none"
              />
            </div>
          </div>

          {/* Tool Cards Grid */}
          {filteredTools.length === 0 ? (
            <div className="mt-6 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-10 text-center">
              <p className="font-mono text-sm text-[var(--text-primary)]">
                No tools matched &quot;{searchQuery}&quot; in this category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('ALL');
                  setSearchQuery('');
                }}
                className="mt-4 border border-[var(--accent-primary)] px-4 py-2 font-mono text-xs text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] cursor-pointer"
              >
                RESET ARSENAL FILTERS
              </button>
            </div>
          ) : (
            <div
              data-testid="arsenal-grid"
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredTools.map((tool) => (
                <article
                  key={tool.id}
                  className="cyber-card group flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-primary)] transition-colors group-hover:border-[var(--accent-primary)]/70">
                          {renderToolIcon(tool.icon)}
                        </div>
                        <div>
                          <h3 className="font-sans text-base font-semibold text-[var(--text-primary)]">
                            {tool.name}
                          </h3>
                          <p className="font-mono text-[11px] text-[var(--accent-primary)]">
                            {tool.primaryCategoryLabel}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 font-mono text-[11px]">
                    <span className="text-[var(--text-muted)]">
                      {tool.contextNote}
                    </span>
                    {tool.docsUrl && (
                      <a
                        href={tool.docsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Official documentation for ${tool.name}`}
                        className="inline-flex items-center gap-1 text-[var(--accent-secondary)] transition-colors hover:text-[var(--accent-primary)] whitespace-nowrap shrink-0"
                      >
                        <span>DOCS</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
