import { ExternalLink, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import { PLATFORM_PROFILES, SKILL_GROUPS } from '../data/experience';

export function SkillsAndPlatformsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#22304A] bg-[#0D1220] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Offensive Security Skills */}
          <p className="font-mono text-xs tracking-[0.18em] text-[#22D3EE]">
            04 · SKILLS
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Developing Offensive Security Capabilities
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#A8B3CF] sm:text-base">
            Core technical areas actively practiced across university coursework,
            controlled lab environments, CTF competitions, and vulnerability
            research.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="border border-[#22304A] bg-[#070912] p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[#22304A] pb-4">
                  <div>
                    <h3 className="font-sans text-lg font-semibold text-[#F8FAFC]">
                      {group.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[#A8B3CF]">
                      {group.subtitle}
                    </p>
                  </div>
                  <ShieldAlert
                    className="h-4 w-4 shrink-0 text-[#FACC15]"
                    aria-hidden="true"
                  />
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 text-sm text-[#A8B3CF]"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-xs text-[#22D3EE]"
                      >
                        &gt;
                      </span>
                      <span className="text-[#F8FAFC]/90">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Hands-on Experience — Platform Profiles */}
          <div className="mt-16 border-t border-[#22304A] pt-14">
            <p className="font-mono text-xs tracking-[0.18em] text-[#FACC15]">
              HANDS-ON EXPERIENCE // VERIFIED PLATFORM PROFILES
            </p>
            <h3 className="mt-2 font-sans text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
              Practical Lab Platforms
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-[#A8B3CF]">
              Direct links to public training profiles documenting current room
              completions, tracks, and machine exploitation practice.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {PLATFORM_PROFILES.map((platform) => (
                <article
                  key={platform.id}
                  className="flex flex-col justify-between border border-[#22304A] bg-[#070912] p-6 transition-colors hover:border-[#22D3EE]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#22304A] pb-3">
                      <h4 className="font-mono text-base font-bold tracking-wider text-[#F8FAFC]">
                        {platform.name}
                      </h4>
                      <span className="font-mono text-[11px] text-[#22D3EE]">
                        ACTIVE
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3">
                      {platform.stats.map((stat) => (
                        <li
                          key={stat}
                          className="flex items-start gap-2.5 text-sm text-[#A8B3CF]"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#FACC15]"
                          >
                            [✓]
                          </span>
                          <span className="tabular-nums text-[#F8FAFC]/90">
                            {stat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-[#22304A] pt-4">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-between border border-[#22304A] bg-[#0D1220] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#22D3EE] transition-colors hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#070912]"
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
