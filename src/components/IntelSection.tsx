import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import {
  INTEL_ARTICLES,
  INTEL_CATEGORIES,
  type IntelArticle,
  type IntelCategory,
} from '../data/intel';
import { filterIntelArticles } from '../utils/portfolio';

export function IntelSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<IntelCategory>('All');
  const [activeArticle, setActiveArticle] = useState<IntelArticle | null>(null);

  const visibleArticles = useMemo(
    () => filterIntelArticles(INTEL_ARTICLES, selectedCategory, ''),
    [selectedCategory]
  );

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeArticle]);

  return (
    <section
      id="intel"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
                07 · INTEL
              </p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                FIELD REPORTS // TECHNICAL INTELLIGENCE
              </h2>
              <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                Structured technical write-up and project archive. Entries below
                are clearly marked placeholder templates ready for future
                published field reports.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[var(--accent-secondary)]">
              {visibleArticles.length} REPORT
              {visibleArticles.length === 1 ? '' : 'S'}
            </span>
          </div>

          {/* Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter field reports by category"
            className="mt-8 flex flex-wrap gap-2 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3"
          >
            {INTEL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-3 py-1.5 font-mono text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--bg-primary)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-muted)] hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Articles Grid */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="cyber-card flex flex-col justify-between p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-secondary)]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3 className="mt-3 font-sans text-lg font-semibold leading-snug text-[var(--text-primary)]">
                    {article.title}
                  </h3>

                  <p className="mt-3 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    STACK: {article.technologies.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-secondary)] cursor-pointer"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>READ MORE</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="intel-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-primary)]/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-4">
              <div className="font-mono text-xs text-[var(--accent-secondary)]">
                {activeArticle.category} · {activeArticle.publishedAt}
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close field report"
                className="p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div>
                <h3
                  id="intel-modal-title"
                  className="font-sans text-2xl font-bold text-[var(--text-primary)]"
                >
                  {activeArticle.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                  TECHNOLOGIES: {activeArticle.technologies.join(' · ')}
                </p>
              </div>

              <p className="font-mono text-xs leading-relaxed text-[var(--text-primary)]/90 sm:text-sm">
                {activeArticle.summary}
              </p>

              {activeArticle.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="border-t border-[var(--border-subtle)] pt-4"
                >
                  <h4 className="font-mono text-xs tracking-wider text-[var(--accent-primary)]">
                    {sec.heading.toUpperCase()}
                  </h4>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                    {sec.body}
                  </p>
                  {sec.codeSnippet && (
                    <pre className="mt-3 overflow-x-auto border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 font-mono text-xs text-[var(--accent-primary)]">
                      <code>{sec.codeSnippet}</code>
                    </pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
