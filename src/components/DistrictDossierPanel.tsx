import { Download, ExternalLink, X } from 'lucide-react';
import { ARSENAL_TOOLS } from '../data/arsenal';
import {
  CERTIFICATION_TARGETS,
  FIELD_OPERATIONS,
  JOURNEY_ENTRIES,
  PLATFORM_PROFILES,
  RED_TEAM_ROADMAP,
  SKILL_GROUPS,
} from '../data/experience';
import { INTEL_ARTICLES } from '../data/intel';
import { PROFILE_LINKS } from '../data/navigation';
import { type DistrictId } from '../game/worldEngine';

interface DistrictDossierPanelProps {
  districtId: DistrictId;
  onClose: () => void;
  onJumpToPortfolioSection: (sectionId: string) => void;
}

export function DistrictDossierPanel({
  districtId,
  onClose,
  onJumpToPortfolioSection,
}: DistrictDossierPanelProps) {
  const renderBody = () => {
    switch (districtId) {
      case 'whoami':
        return (
          <div className="space-y-4 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
            <p className="text-[var(--text-primary)]">
              Motheeshwaran Kumaresan (MOTHEE) — Aspiring Penetration Tester &amp;
              Aspiring Red Teamer.
            </p>
            <p>
              Computer Science and Cybersecurity student at Sri Shanmugha
              College of Engineering and Technology (2024 – Present), Tamil
              Nadu, India.
            </p>
            <p>
              Started in web development and expanded into offensive security
              through labs, CTFs, bug bounty events, and vulnerability research.
            </p>
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-[var(--accent-secondary)]">
              PHILOSOPHY: HACK LEGALLY. LEARN RELENTLESSLY. SECURE DIGITALLY.
            </div>
          </div>
        );

      case 'journey':
        return (
          <div className="space-y-3 font-mono text-xs">
            {JOURNEY_ENTRIES.map((item) => (
              <div
                key={item.id}
                className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
              >
                <div className="flex flex-wrap justify-between gap-2 text-[var(--accent-secondary)]">
                  <span>{item.organization}</span>
                  <span>{item.period}</span>
                </div>
                <p className="mt-1 text-[var(--accent-primary)]">{item.role}</p>
                <ul className="mt-2 space-y-1 text-[var(--text-muted)]">
                  {item.highlights.map((h) => (
                    <li key={h}>&gt; {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 'arsenal':
        return (
          <div className="space-y-4 font-mono text-xs">
            <p className="text-[var(--text-muted)]">
              {ARSENAL_TOOLS.length} tools explored across Web Security,
              Infrastructure, Mobile Security, Operating Systems, and
              Development:
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {ARSENAL_TOOLS.slice(0, 14).map((tool) => (
                <div
                  key={tool.id}
                  className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5"
                >
                  <div className="font-semibold text-[var(--text-primary)]">
                    {tool.name}
                  </div>
                  <div className="text-[11px] text-[var(--accent-primary)]">
                    {tool.primaryCategoryLabel}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onJumpToPortfolioSection('arsenal')}
              className="border border-[var(--accent-primary)] px-3 py-2 text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] cursor-pointer"
            >
              OPEN FULL 36-TOOL ARSENAL IN DOSSIER
            </button>
          </div>
        );

      case 'skills':
        return (
          <div className="grid grid-cols-1 gap-3 font-mono text-xs sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.id}
                className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
              >
                <div className="font-semibold text-[var(--accent-primary)]">
                  {group.title}
                </div>
                <ul className="mt-2 space-y-1 text-[var(--text-muted)]">
                  {group.items.map((item) => (
                    <li key={item}>&gt; {item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 'platforms':
        return (
          <div className="space-y-3 font-mono text-xs">
            {PLATFORM_PROFILES.map((plat) => (
              <div
                key={plat.id}
                className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {plat.name}
                  </span>
                  <a
                    href={plat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--accent-primary)] hover:underline"
                  >
                    <span>PROFILE</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
                <p className="mt-1.5 text-[var(--text-muted)]">
                  {plat.stats.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        );

      case 'operations':
        return (
          <div className="space-y-3 font-mono text-xs">
            {FIELD_OPERATIONS.map((op) => (
              <div
                key={op.id}
                className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
              >
                <div className="font-semibold text-[var(--accent-secondary)]">
                  {op.title}
                </div>
                <div className="text-[11px] text-[var(--accent-primary)]">
                  {op.context}
                </div>
                <ul className="mt-2 space-y-1 text-[var(--text-muted)]">
                  {op.details.map((d) => (
                    <li key={d}>&gt; {d}</li>
                  ))}
                </ul>
              </div>
            ))}
            <a
              href={PROFILE_LINKS.ctfDriveFolder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[var(--accent-primary)] px-3 py-2 text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)]"
            >
              <span>[ VIEW CTF CERTIFICATES ]</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        );

      case 'certs':
        return (
          <div className="space-y-4 font-mono text-xs">
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
              <div className="text-[var(--accent-secondary)]">
                CERTIFICATION TARGETS (FUTURE GOALS)
              </div>
              <p className="mt-1.5 text-[var(--text-primary)]">
                {CERTIFICATION_TARGETS.map((c) => c.code).join(' · ')}
              </p>
            </div>
            <div className="space-y-2">
              {RED_TEAM_ROADMAP.map((r) => (
                <div
                  key={r.phase}
                  className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5"
                >
                  <span className="text-[var(--accent-primary)]">
                    {r.phase} — {r.title}:{' '}
                  </span>
                  <span className="text-[var(--text-muted)]">
                    {r.topics.join(' | ')}
                  </span>
                </div>
              ))}
            </div>
            <a
              href={PROFILE_LINKS.resumePdf}
              download="Motheeshwaran.pdf"
              className="inline-flex items-center gap-2 bg-[var(--accent-primary)] px-4 py-2 font-semibold text-[var(--bg-primary)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>[ DOWNLOAD RESUME ]</span>
            </a>
          </div>
        );

      case 'intel':
      default:
        return (
          <div className="space-y-4 font-mono text-xs">
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3">
              <div className="text-[var(--accent-secondary)]">
                DIRECT UPLINK // CONTACT
              </div>
              <p className="mt-1 text-[var(--text-primary)]">
                Email: {PROFILE_LINKS.email}
              </p>
              <p className="text-[var(--text-muted)]">
                Phone: {PROFILE_LINKS.phone} · {PROFILE_LINKS.location}
              </p>
            </div>
            <div className="space-y-2">
              <div className="text-[var(--accent-primary)]">
                FIELD REPORTS ARCHIVE ({INTEL_ARTICLES.length} TEMPLATES)
              </div>
              {INTEL_ARTICLES.slice(0, 3).map((art) => (
                <div
                  key={art.id}
                  className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2.5"
                >
                  <div className="text-[var(--text-primary)]">{art.title}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {art.category}
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onJumpToPortfolioSection('contact')}
              className="border border-[var(--accent-primary)] px-3 py-2 text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-primary)] cursor-pointer"
            >
              OPEN CONTACT DISPATCH FORM
            </button>
          </div>
        );
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Decrypted District Dossier"
      className="fixed inset-0 z-30 flex items-center justify-center bg-[var(--bg-primary)]/85 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[82vh] w-full max-w-2xl overflow-y-auto border border-[var(--accent-primary)] bg-[var(--bg-secondary)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-3">
          <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-primary)]">
            NODE DECRYPTED // {districtId.toUpperCase()}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close district dossier and resume mission"
            className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <span>RESUME [ESC]</span>
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5">{renderBody()}</div>
      </div>
    </div>
  );
}
