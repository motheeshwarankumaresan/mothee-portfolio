import { useEffect, useState } from 'react';
import { ShieldAlert, Terminal, Unlock, X } from 'lucide-react';
import { soundFx } from '../game/soundFx';
import type { BreachChallengeSpec } from '../game/worldEngine';

interface BreachChallengeModalProps {
  challenge: BreachChallengeSpec;
  districtCode: string;
  districtTitle: string;
  onSuccess: (bonusXp: number) => void;
  onCancel: () => void;
}

export function BreachChallengeModal({
  challenge,
  districtCode,
  districtTitle,
  onSuccess,
  onCancel,
}: BreachChallengeModalProps) {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const attemptOption = (idx: number) => {
    const opt = challenge.options[idx];
    if (!opt) return;
    if (opt.isCorrect) {
      onSuccess(50);
    } else {
      soundFx.playError();
      setShowHint(true);
      setErrorMsg(
        `PAYLOAD REJECTED (${opt.code}) — HINT: ${challenge.hint}`
      );
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '1') {
        e.preventDefault();
        attemptOption(0);
      } else if (e.key === '2') {
        e.preventDefault();
        attemptOption(1);
      } else if (e.key === '3') {
        e.preventDefault();
        attemptOption(2);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onCancel();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Breach Challenge ${districtCode}`}
      className="fixed inset-0 z-40 flex items-center justify-center bg-[var(--bg-primary)]/88 p-4"
    >
      <div className="w-full max-w-xl border border-[var(--accent-secondary)] bg-[var(--bg-secondary)] p-5 sm:p-6 font-mono shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[var(--accent-secondary)]">
              <Terminal className="h-3.5 w-3.5" />
              {districtCode} // {challenge.terminalTitle}
            </div>
            <h2 className="mt-1 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              DECRYPT {districtTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Abort breach"
            className="border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
          {challenge.prompt}
        </p>

        <div className="mt-4 space-y-2.5">
          {challenge.options.map((opt, idx) => (
            <button
              key={opt.code}
              type="button"
              onClick={() => attemptOption(idx)}
              className="group flex w-full items-center justify-between gap-3 border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-3 text-left transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-semibold text-[var(--accent-primary)]">
                  [{idx + 1}] {opt.label}
                </div>
                <div className="mt-0.5 truncate text-xs text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
                  $ {opt.code}
                </div>
              </div>
              <span className="shrink-0 border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] text-[var(--text-muted)] group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)]">
                EXEC
              </span>
            </button>
          ))}
        </div>

        {errorMsg && (
          <div className="mt-4 flex items-start gap-2 border border-rose-500/60 bg-rose-950/40 px-3 py-2.5 text-xs text-rose-200">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 text-[11px]">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="text-[var(--text-muted)] hover:text-[var(--accent-primary)] cursor-pointer"
          >
            {showHint ? `HINT: ${challenge.hint}` : '[?] SHOW FIELD HINT'}
          </button>

          <button
            type="button"
            onClick={() => onSuccess(0)}
            className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] px-3 py-1.5 text-[var(--text-muted)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] cursor-pointer"
          >
            <Unlock className="h-3.5 w-3.5" />
            AUTO-BYPASS (+0 BONUS XP)
          </button>
        </div>
      </div>
    </div>
  );
}
