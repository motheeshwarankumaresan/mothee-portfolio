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
  const iconClass = 'h-4 w-4 text-[#22D3EE]';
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
      className="border-b border-[#22304A] bg-[#070912] py-20 lg:py-24"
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
              <p className="font-mono text-xs tracking-[0.18em] text-[#22D3EE]">
                03 · ARSENAL
              </p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                Security Toolkit &amp; Lab Environment
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#A8B3CF] sm:text-base">
                Tools used and explored across web application security,
                infrastructure testing, mobile analysis, and development
                workflows during practical labs and CTFs.
              </p>
            </div>

            <div className="font-mono text-xs tabular-nums text-[#A8B3CF]">
              DISPLAYING{' '}
              <span className="text-[#FACC15]">{filteredTools.length}</span> /{' '}
              {ARSENAL_TOOLS.length} TOOLS
            </div>
          </div>

          {/* Filter Tabs + Search */}
          <div className="mt-8 flex flex-col gap-4 border border-[#22304A] bg-[#0D1220] p-4 lg:flex-row lg:items-center lg:justify-between">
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
                        ? 'border-[#22D3EE] bg-[#22D3EE] text-[#070912] font-semibold'
                        : 'border-[#22304A] bg-[#070912] text-[#A8B3CF] hover:border-[#22D3EE]/60 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>[ {tab.label} ]</span>
                    <span
                      className={`tabular-nums text-[11px] ${
                        isSelected ? 'text-[#070912]/80' : 'text-[#FACC15]'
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
                className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#22D3EE]"
                aria-hidden="true"
              />
              <input
                id="arsenal-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tools (e.g. Burp, Nmap, JADX)..."
                className="w-full border border-[#22304A] bg-[#070912] py-2 pl-9 pr-3 font-mono text-xs text-[#F8FAFC] placeholder-[#A8B3CF]/60 focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>

          {/* Tool Cards Grid */}
          {filteredTools.length === 0 ? (
            <div className="mt-6 border border-[#22304A] bg-[#0D1220] p-10 text-center">
              <p className="font-mono text-sm text-[#F8FAFC]">
                No tools matched &quot;{searchQuery}&quot; in this category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('ALL');
                  setSearchQuery('');
                }}
                className="mt-4 border border-[#22D3EE] px-4 py-2 font-mono text-xs text-[#22D3EE] transition-colors hover:bg-[#22D3EE] hover:text-[#070912] cursor-pointer"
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
                  className="group flex flex-col justify-between border border-[#22304A] bg-[#0D1220] p-5 transition-colors hover:border-[#22D3EE]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#22304A] bg-[#070912] transition-colors group-hover:border-[#22D3EE]/70">
                          {renderToolIcon(tool.icon)}
                        </div>
                        <div>
                          <h3 className="font-sans text-base font-semibold text-[#F8FAFC]">
                            {tool.name}
                          </h3>
                          <p className="font-mono text-[11px] text-[#22D3EE]">
                            {tool.primaryCategoryLabel}
                          </p>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#A8B3CF]">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#22304A] pt-3 font-mono text-[11px]">
                    <span className="text-[#A8B3CF]">{tool.contextNote}</span>
                    {tool.docsUrl && (
                      <a
                        href={tool.docsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Official documentation for ${tool.name}`}
                        className="inline-flex items-center gap-1 text-[#FACC15] transition-colors hover:text-[#22D3EE] whitespace-nowrap shrink-0"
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
