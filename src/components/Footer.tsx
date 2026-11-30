import { NAV_SECTIONS, PROFILE_LINKS } from '../data/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[var(--bg-primary)] py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border-subtle)] pb-12 lg:grid-cols-12">
          {/* Brand & Terminal Exit */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-base font-bold tracking-wider text-[var(--text-primary)]">
              MOTHEE.LOG
            </p>
            <p className="font-mono text-xs tracking-wider text-[var(--accent-primary)]">
              ASPIRING PENETRATION TESTER // ASPIRING RED TEAMER
            </p>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              Hack Legally. Learn Continuously. Secure Digitally.
            </p>

            <div className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 font-mono text-xs">
              <div>
                <span className="text-[var(--accent-primary)]">
                  root@mothee:~$
                </span>{' '}
                <span className="text-[var(--text-primary)]">exit</span>
              </div>
              <div className="mt-1.5 text-[var(--text-muted)]">
                <span className="text-[var(--accent-secondary)]">&gt; </span>
                Session closed.
              </div>
              <div className="text-[var(--text-muted)]">
                <span className="text-[var(--accent-secondary)]">&gt; </span>
                Keep learning. Keep building. Keep securing.
                <span aria-hidden="true" className="terminal-cursor ml-1.5" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
              NAVIGATION
            </p>
            <nav
              aria-label="Footer navigation"
              className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-xs"
            >
              {NAV_SECTIONS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Direct Contact */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
              CONNECT
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs">
              <li>
                <a
                  href={`mailto:${PROFILE_LINKS.email}`}
                  className="break-all text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  {PROFILE_LINKS.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_LINKS.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  TryHackMe
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_LINKS.hackthebox}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  Hack The Box
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_LINKS.offsec}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent-primary)]"
                >
                  OffSec PG Play
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {currentYear} Motheeshwaran Kumaresan (MOTHEE).
          </p>
          <p>Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
