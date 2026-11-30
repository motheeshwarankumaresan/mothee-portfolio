import { ExternalLink, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { PLATFORM_PROFILES, SKILL_GROUPS } from '../data/experience';

export function SkillsAndPlatformsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Offensive Security Skills */}
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
            04 · SKILLS
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Developing Offensive Security Capabilities
          </h2>
          <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
            Core technical areas actively practiced across university coursework,
            controlled lab environments, CTF competitions, and vulnerability
            research.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.35,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors hover:border-[var(--accent-primary)]"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                      {group.subtitle}
                    </p>
                  </div>
                  <ShieldAlert
                    className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]"
                    aria-hidden="true"
                  />
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 font-mono text-xs sm:text-[13px]">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-[var(--text-muted)]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[var(--accent-primary)]"
                      >
                        &gt;
                      </span>
                      <span className="text-[var(--text-primary)]/90">
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Hands-on Experience — Platform Profiles */}
          <div className="mt-16 border-t border-[var(--border-subtle)] pt-14">
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-secondary)]">
              HANDS-ON EXPERIENCE // VERIFIED PLATFORM PROFILES
            </p>
            <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              Practical Lab Platforms
            </h3>
            <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
              Direct links to public training profiles documenting current room
              completions, tracks, and machine exploitation practice.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {PLATFORM_PROFILES.map((platform) => (
                <article
                  key={platform.id}
                  className="flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 transition-colors hover:border-[var(--accent-primary)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                      <h4 className="font-mono text-base font-bold tracking-wider text-[var(--text-primary)]">
                        {platform.name}
                      </h4>
                      <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                        ACTIVE
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3 font-mono text-xs sm:text-[13px]">
                      {platform.stats.map((stat) => (
                        <li
                          key={stat}
                          className="flex items-start gap-2.5 text-[var(--text-muted)]"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[var(--accent-secondary)]"
                          >
                            [✓]
                          </span>
                          <span className="tabular-nums text-[var(--text-primary)]/90">
                            {stat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-between border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]"
                    >
                      <span>{platform.buttonLabel}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
