import { motion } from 'motion/react';

const IDENTITY_METADATA = [
  { label: 'FULL NAME', value: 'Motheeshwaran Kumaresan' },
  { label: 'HANDLE', value: 'MOTHEE' },
  {
    label: 'DEGREE',
    value: 'B.E. Computer Science and Engineering (Cybersecurity)',
  },
  {
    label: 'INSTITUTION',
    value: 'Sri Shanmugha College of Engineering and Technology',
  },
  { label: 'DURATION', value: '2024 – Present' },
  { label: 'LOCATION', value: 'Tamil Nadu, India' },
  { label: 'FOCUS', value: 'Red Teaming & Penetration Testing' },
];

export function WhoamiSection() {
  return (
    <section
      id="whoami"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
            01 · WHOAMI
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            IDENTITY VERIFIED.
          </h2>
          <p className="mt-2 font-mono text-xs tracking-wider text-[var(--text-muted)] sm:text-sm">
            Motheeshwaran Kumaresan · Aspiring Penetration Tester | Aspiring Red
            Teamer
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative */}
            <div className="space-y-5 font-mono text-sm leading-relaxed text-[var(--text-muted)] lg:col-span-7">
              <p className="text-[var(--text-primary)]/95">
                I&apos;m a Computer Science and Cybersecurity student passionate
                about offensive security, penetration testing, and understanding
                how real-world systems can be compromised and secured.
              </p>
              <p>
                My journey began with web development, giving me a foundation in
                application architecture, APIs, and software development.
              </p>
              <p>
                Currently, I&apos;m expanding my offensive security capabilities
                through structured training, independent research, CTF
                competitions, bug bounty events, and hands-on security labs.
              </p>
              <p>
                My long-term goal is to become a skilled penetration tester and
                Red Teamer capable of assessing web applications, mobile
                applications, networks, and enterprise infrastructure.
              </p>

              <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono text-xs text-[var(--text-primary)]">
                <span className="text-[var(--accent-secondary)]">
                  PHILOSOPHY &gt;{' '}
                </span>
                HACK LEGALLY. LEARN RELENTLESSLY. SECURE DIGITALLY.
              </div>
            </div>

            {/* Right Identity Dossier */}
            <div className="lg:col-span-5">
              <div className="cyber-card relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[1px] -top-[1px] h-2.5 w-2.5 border-l-2 border-t-2 border-[var(--accent-primary)]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-2.5 w-2.5 border-b-2 border-r-2 border-[var(--accent-secondary)]"
                />
                <div className="border-b border-[var(--border-subtle)] px-5 py-3 font-mono text-xs tracking-wider text-[var(--accent-primary)]">
                  PERSONNEL DOSSIER // PROFILE SPEC
                </div>
                <dl className="divide-y divide-[var(--border-subtle)]">
                  {IDENTITY_METADATA.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] sm:col-span-4">
                        {item.label}
                      </dt>
                      <dd className="font-mono text-xs font-medium text-[var(--text-primary)] sm:col-span-8 sm:text-sm">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
