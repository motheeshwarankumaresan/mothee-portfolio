import { Download, ExternalLink, FileText, FolderOpen } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  CERTIFICATION_TARGETS,
  FIELD_OPERATIONS,
  RED_TEAM_ROADMAP,
} from '../data/experience';
import { PROFILE_LINKS } from '../data/navigation';

export function OperationsAndCertsSection() {
  const [showDrivePreview, setShowDrivePreview] = useState(false);

  return (
    <>
      {/* CTF & Bug Bounty Field Operations + Resume Section */}
      <section
        id="resume"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Field Operations */}
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
              FIELD OPERATIONS // CTF &amp; BUG BOUNTY
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Competitive &amp; Time-Constrained Testing
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
              {FIELD_OPERATIONS.map((op, index) => (
                <article key={op.id} className="cyber-card p-6">
                  <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3 font-mono text-[11px] text-[var(--text-muted)]">
                    <span className="text-[var(--accent-secondary)]">
                      OP-0{index + 1}
                    </span>
                    <span>FIELD LOG</span>
                  </div>
                  <h3 className="mt-4 font-mono text-lg font-bold text-[var(--text-primary)]">
                    {op.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--accent-primary)]">
                    {op.context}
                  </p>
                  <ul className="mt-4 space-y-2 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                    {op.details.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="font-mono text-xs text-[var(--accent-primary)]"
                        >
                          &gt;
                        </span>
                        <span className="tabular-nums">{line}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            {/* Personnel Record / Resume */}
            <div className="mt-16 border-t border-[var(--border-subtle)] pt-14">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
                    05 · RESUME // PERSONNEL RECORD
                  </p>
                  <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                    Curriculum Vitae — Motheeshwaran Kumaresan
                  </h2>
                </div>

                <a
                  href={PROFILE_LINKS.resumePdf}
                  download="Motheeshwaran.pdf"
                  className="inline-flex items-center justify-center gap-2 border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-5 py-3 font-mono text-xs font-semibold tracking-wider text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>[ DOWNLOAD RESUME ]</span>
                </a>
              </div>

              <div className="mt-8 border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-6 py-3 font-mono text-xs">
                  <div className="flex items-center gap-2 text-[var(--accent-primary)]">
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>FILE: Motheeshwaran.pdf</span>
                  </div>
                  <span className="text-[var(--text-muted)]">
                    PERSONNEL SUMMARY &amp; CREDENTIALS
                  </span>
                </div>

                <div className="grid grid-cols-1 divide-y divide-[var(--border-subtle)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
                  <div className="space-y-6 p-6">
                    <div>
                      <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                        PROFESSIONAL SUMMARY
                      </h3>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                        Computer Science and Cybersecurity student building
                        practical capability in web application penetration
                        testing, network enumeration, and mobile security
                        analysis, backed by full-stack React.js development and
                        architectural flaw review experience.
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                        EDUCATION
                      </h3>
                      <p className="mt-2 font-mono text-xs font-medium text-[var(--text-primary)] sm:text-sm">
                        B.E. Computer Science and Engineering (Cybersecurity)
                      </p>
                      <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                        Sri Shanmugha College of Engineering and Technology ·
                        2024 – Present
                      </p>
                    </div>

                    <div>
                      <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                        TECHNICAL SKILLS
                      </h3>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                        Burp Suite · OWASP ZAP · Nmap · SQLmap · Gobuster ·
                        Nuclei · Metasploit · Wireshark · MobSF · JADX · Kali
                        Linux · Python · React.js · JavaScript · REST APIs
                      </p>
                    </div>
                  </div>

                  <div className="space-y-6 p-6">
                    <div>
                      <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                        PROFESSIONAL EXPERIENCE
                      </h3>
                      <ul className="mt-2 space-y-2 font-mono text-xs text-[var(--text-muted)] sm:text-[13px]">
                        <li>
                          <span className="font-medium text-[var(--text-primary)]">
                            Esperiya Studio
                          </span>{' '}
                          — Software Project Design (Sep 2025 – Jan 2026)
                        </li>
                        <li>
                          <span className="font-medium text-[var(--text-primary)]">
                            Infoziant
                          </span>{' '}
                          — Web Development Intern (Jan 2025 – Jun 2025)
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                        PRACTICAL &amp; CTF ACHIEVEMENTS
                      </h3>
                      <ul className="mt-2 space-y-1.5 font-mono text-xs text-[var(--text-muted)] sm:text-[13px]">
                        <li>
                          TryHackMe (Top 30%, 14 rooms) · Hack The Box (Level
                          10) · OffSec PG Play (Level 3)
                        </li>
                        <li>
                          BroncoCTF 2026 (26/45 challenges, #208, Team Tuxors) ·
                          CREST CTF 2026 · CDAC 2026 Bug Bounty
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                        LEADERSHIP EXPERIENCE
                      </h3>
                      <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                        One-year personal mentorship under Dr. V. Iraiyanbu
                        (Ex-IAS Officer), focusing on professional ethics,
                        strategic thinking, discipline, and decision-making.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CERTS: Certificates & Event Documentation + Certification Targets + Red Team Roadmap */}
      <section
        id="certs"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs tracking-[0.18em] text-[var(--accent-primary)]">
              06 · CERTS &amp; ROADMAP
            </p>
            <h2 className="mt-2 font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Certificates, Targets &amp; Red Team Roadmap
            </h2>

            {/* Certificates & Event Documentation */}
            <div className="mt-8 border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                    CERTIFICATES &amp; EVENT DOCUMENTATION
                  </p>
                  <h3 className="mt-1 font-sans text-xl font-semibold text-[var(--text-primary)]">
                    CTF &amp; Event Participation Archive
                  </h3>
                  <p className="mt-1 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
                    Participation certificates and event documentation stored in
                    a shared read-only Google Drive archive (distinct from
                    professional industry certifications).
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={PROFILE_LINKS.ctfDriveFolder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] whitespace-nowrap"
                  >
                    <FolderOpen className="h-4 w-4" aria-hidden="true" />
                    <span>[ VIEW CTF CERTIFICATES ]</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowDrivePreview((prev) => !prev)}
                    aria-expanded={showDrivePreview}
                    className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono text-xs tracking-wider text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] whitespace-nowrap cursor-pointer"
                  >
                    {showDrivePreview
                      ? 'HIDE FOLDER PREVIEW'
                      : 'EMBED FOLDER PREVIEW'}
                  </button>
                </div>
              </div>

              {showDrivePreview && (
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-5">
                  <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                    <span>READ-ONLY GOOGLE DRIVE EMBED</span>
                    <a
                      href={PROFILE_LINKS.ctfDriveFolder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      Open directly in Google Drive if blocked by browser
                    </a>
                  </div>
                  <iframe
                    title="CTF Certificates and Event Documentation Google Drive Folder"
                    src={PROFILE_LINKS.ctfDriveEmbed}
                    className="h-72 w-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]"
                  />
                </div>
              )}
            </div>

            {/* A. Certification Targets & B. Red Team Roadmap */}
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Subsection A: Certification Targets */}
              <div className="lg:col-span-5">
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                  <p className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                    A. CERTIFICATION TARGETS
                  </p>
                  <h3 className="mt-1 font-sans text-xl font-semibold text-[var(--text-primary)]">
                    Future Learning Goals
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    Planned industry certifications targeted along the offensive
                    security progression path (not yet completed).
                  </p>

                  <ul className="mt-5 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                    {CERTIFICATION_TARGETS.map((cert) => (
                      <li key={cert.code} className="py-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                            {cert.code}
                          </span>
                          <span className="font-mono text-[11px] tracking-wider text-[var(--accent-primary)]">
                            TARGET GOAL
                          </span>
                        </div>
                        <p className="mt-0.5 font-mono text-xs text-[var(--text-muted)]">
                          {cert.name} · {cert.focus}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Subsection B: Red Team Roadmap */}
              <div className="lg:col-span-7">
                <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                  <p className="font-mono text-xs tracking-wider text-[var(--accent-primary)]">
                    B. RED TEAM ROADMAP
                  </p>
                  <h3 className="mt-1 font-sans text-xl font-semibold text-[var(--text-primary)]">
                    5-Phase Progression Architecture
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    Structured capability sequence from foundational systems to
                    full Red Team operations.
                  </p>

                  <ol className="mt-6 space-y-4">
                    {RED_TEAM_ROADMAP.map((step) => (
                      <li
                        key={step.phase}
                        className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 transition-colors hover:border-[var(--accent-primary)]/60"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={`h-2.5 w-2.5 ${
                                step.stage === 'active'
                                  ? 'bg-[var(--accent-primary)]'
                                  : step.stage === 'next'
                                    ? 'border border-[var(--accent-secondary)] bg-[var(--accent-secondary)]/30'
                                    : 'border border-[var(--accent-secondary)] bg-transparent'
                              }`}
                            />
                            <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)]">
                              {step.phase} — {step.title}
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-[var(--accent-secondary)]">
                            {step.stage === 'active'
                              ? 'ACTIVE FOCUS'
                              : step.stage === 'next'
                                ? 'UPCOMING'
                                : 'NORTH STAR'}
                          </span>
                        </div>

                        <p className="mt-2.5 pl-5 font-mono text-xs text-[var(--text-primary)]/90">
                          {step.topics.join(' | ')}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
