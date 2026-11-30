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
      className="border-b border-[#22304A] bg-[#070912] py-20 lg:py-24"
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
              <p className="font-mono text-xs tracking-[0.18em] text-[#22D3EE]">
                07 · INTEL
              </p>
              <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                FIELD REPORTS // TECHNICAL INTELLIGENCE
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#A8B3CF] sm:text-base">
                Structured technical write-up and project archive. Entries below
                are clearly marked placeholder templates ready for future
                published field reports.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#FACC15]">
              {visibleArticles.length} REPORT
              {visibleArticles.length === 1 ? '' : 'S'}
            </span>
          </div>

          {/* Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter field reports by category"
            className="mt-8 flex flex-wrap gap-2 border border-[#22304A] bg-[#0D1220] p-3"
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
                      ? 'border-[#22D3EE] bg-[#22D3EE] text-[#070912] font-semibold'
                      : 'border-[#22304A] bg-[#070912] text-[#A8B3CF] hover:border-[#22D3EE]/60 hover:text-[#F8FAFC]'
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
                className="flex flex-col justify-between border border-[#22304A] bg-[#0D1220] p-6 transition-colors hover:border-[#22D3EE]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#A8B3CF]">
                    <span className="text-[#FACC15]">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedAt}</span>
                  </div>

                  <h3 className="mt-3 font-sans text-lg font-semibold leading-snug text-[#F8FAFC]">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#A8B3CF]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#22304A] pt-4">
                  <p className="font-mono text-[11px] text-[#A8B3CF]">
                    STACK: {article.technologies.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="mt-4 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#22D3EE] transition-colors hover:text-[#FACC15] cursor-pointer"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070912]/90 p-4 backdrop-blur-sm"
          onClick={() => setActiveArticle(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#22304A] bg-[#0D1220]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#22304A] bg-[#070912] px-6 py-4">
              <div className="font-mono text-xs text-[#FACC15]">
                {activeArticle.category} · {activeArticle.publishedAt}
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close field report"
                className="p-1 text-[#A8B3CF] transition-colors hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div>
                <h3
                  id="intel-modal-title"
                  className="font-sans text-2xl font-bold text-[#F8FAFC]"
                >
                  {activeArticle.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#A8B3CF]">
                  TECHNOLOGIES: {activeArticle.technologies.join(' · ')}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#F8FAFC]/90">
                {activeArticle.summary}
              </p>

              {activeArticle.sections.map((sec) => (
                <div
                  key={sec.heading}
                  className="border-t border-[#22304A] pt-4"
                >
                  <h4 className="font-mono text-xs tracking-wider text-[#22D3EE]">
                    {sec.heading.toUpperCase()}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8B3CF]">
                    {sec.body}
                  </p>
                  {sec.codeSnippet && (
                    <pre className="mt-3 overflow-x-auto border border-[#22304A] bg-[#070912] p-4 font-mono text-xs text-[#22D3EE]">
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
