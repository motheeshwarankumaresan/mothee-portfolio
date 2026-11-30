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
    <footer className="bg-[#070912] py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#22304A] pb-12 lg:grid-cols-12">
          {/* Brand & Terminal Exit */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-base font-bold tracking-wider text-[#F8FAFC]">
              MOTHEE.LOG
            </p>
            <p className="font-mono text-xs tracking-wider text-[#22D3EE]">
              ASPIRING PENETRATION TESTER // ASPIRING RED TEAMER
            </p>
            <p className="text-sm text-[#A8B3CF]">
              Hack Legally. Learn Continuously. Secure Digitally.
            </p>

            <div className="border border-[#22304A] bg-[#0D1220] p-4 font-mono text-xs">
              <div>
                <span className="text-[#22D3EE]">root@mothee:~$</span>{' '}
                <span className="text-[#F8FAFC]">exit</span>
              </div>
              <div className="mt-1.5 text-[#A8B3CF]">
                <span className="text-[#FACC15]">&gt; </span>Session closed.
              </div>
              <div className="text-[#A8B3CF]">
                <span className="text-[#FACC15]">&gt; </span>Keep learning. Keep
                building. Keep securing.
                <span aria-hidden="true" className="terminal-cursor ml-1.5" />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wider text-[#FACC15]">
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
                  className="text-[#A8B3CF] transition-colors hover:text-[#22D3EE]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Direct Contact */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs tracking-wider text-[#FACC15]">
              CONNECT
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs">
              <li>
                <a
                  href={`mailto:${PROFILE_LINKS.email}`}
                  className="break-all text-[#A8B3CF] transition-colors hover:text-[#22D3EE]"
                >
                  {PROFILE_LINKS.email}
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_LINKS.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A8B3CF] transition-colors hover:text-[#22D3EE]"
                >
                  TryHackMe
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_LINKS.hackthebox}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A8B3CF] transition-colors hover:text-[#22D3EE]"
                >
                  Hack The Box
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_LINKS.offsec}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A8B3CF] transition-colors hover:text-[#22D3EE]"
                >
                  OffSec PG Play
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 font-mono text-[11px] text-[#A8B3CF] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {currentYear} Motheeshwaran Kumaresan (MOTHEE).
          </p>
          <p>Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
