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
      className="border-b border-[#22304A] bg-[#070912] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.18em] text-[#22D3EE]">
            01 · WHOAMI
          </p>
          <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            IDENTITY VERIFIED.
          </h2>
          <p className="mt-2 font-mono text-xs tracking-wider text-[#A8B3CF] sm:text-sm">
            Motheeshwaran Kumaresan · Aspiring Penetration Tester | Aspiring Red Teamer
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Narrative */}
            <div className="space-y-5 text-base leading-relaxed text-[#A8B3CF] lg:col-span-7">
              <p className="text-[#F8FAFC]/95">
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

              <div className="border border-[#22304A] bg-[#0D1220] p-4 font-mono text-xs text-[#F8FAFC]">
                <span className="text-[#FACC15]">PHILOSOPHY &gt; </span>
                HACK LEGALLY. LEARN RELENTLESSLY. SECURE DIGITALLY.
              </div>
            </div>

            {/* Right Identity Dossier */}
            <div className="lg:col-span-5">
              <div className="border border-[#22304A] bg-[#0D1220]">
                <div className="border-b border-[#22304A] px-5 py-3 font-mono text-xs tracking-wider text-[#22D3EE]">
                  PERSONNEL DOSSIER // PROFILE SPEC
                </div>
                <dl className="divide-y divide-[#22304A]">
                  {IDENTITY_METADATA.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 gap-1 px-5 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="font-mono text-[11px] tracking-wider text-[#A8B3CF] sm:col-span-4">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#F8FAFC] sm:col-span-8">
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
