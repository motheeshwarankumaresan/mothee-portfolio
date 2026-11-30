import { motion } from 'motion/react';
import { JOURNEY_ENTRIES } from '../data/experience';

export function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
            02 · JOURNEY
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Experience, Education &amp; Mentorship
          </h2>
          <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
            Chronological progression from software engineering foundations into
            architectural security analysis and ethical discipline.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {JOURNEY_ENTRIES.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors hover:border-[var(--accent-primary)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-[var(--text-muted)]">
                    <span className="text-[var(--accent-secondary)]">
                      0{idx + 1} · {entry.category.toUpperCase()}
                    </span>
                    <span className="tabular-nums">{entry.period}</span>
                  </div>

                  <h3 className="mt-3 font-sans text-xl font-semibold text-[var(--text-primary)]">
                    {entry.organization}
                  </h3>
                  <p className="mt-1 font-mono text-xs tracking-wide text-[var(--accent-primary)]">
                    {entry.role}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                    {entry.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-0.5 font-mono text-xs text-[var(--accent-primary)]"
                        >
                          &gt;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
