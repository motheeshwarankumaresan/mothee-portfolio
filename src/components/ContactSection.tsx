import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState, type FormEvent } from 'react';
import { PROFILE_LINKS } from '../data/navigation';
import {
  buildMailtoHref,
  formatDispatchClipboardText,
  validateContactForm,
  type ContactFormInput,
  type ContactValidationErrors,
} from '../utils/portfolio';

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [preparedPayload, setPreparedPayload] =
    useState<ContactFormInput | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setPreparedPayload(null);
      return;
    }

    setPreparedPayload({ ...formData });
  };

  const handleCopyPayload = async () => {
    if (!preparedPayload) return;
    try {
      await navigator.clipboard.writeText(
        formatDispatchClipboardText(preparedPayload)
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setPreparedPayload(null);
    setCopied(false);
  };

  return (
    <section
      id="contact"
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
            08 · CONTACT // ESTABLISH CONNECTION
          </p>
          <h2 className="mt-2 text-balance font-sans text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            IF THE EVIDENCE HOLDS UP, LET&apos;S TALK.
          </h2>
          <p className="mt-3 max-w-2xl font-mono text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
            Open to cybersecurity opportunities, collaborations, technical
            discussions, and learning from the security community.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Direct Channels & Social Profiles */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                  DIRECT CHANNELS
                </h3>

                <ul className="mt-5 space-y-4 font-mono text-xs sm:text-[13px]">
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        EMAIL
                      </p>
                      <a
                        href={`mailto:${PROFILE_LINKS.email}`}
                        className="break-all text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        {PROFILE_LINKS.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        PHONE
                      </p>
                      <a
                        href={PROFILE_LINKS.phoneHref}
                        className="tabular-nums text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                      >
                        {PROFILE_LINKS.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] text-[var(--text-muted)]">
                        LOCATION
                      </p>
                      <p className="text-[var(--text-primary)]">
                        {PROFILE_LINKS.location}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6">
                <h3 className="font-mono text-xs tracking-wider text-[var(--accent-secondary)]">
                  SECURITY &amp; SOCIAL PROFILES
                </h3>

                <ul className="mt-4 divide-y divide-[var(--border-subtle)] font-mono text-xs">
                  <li className="py-2.5">
                    <a
                      href={PROFILE_LINKS.tryhackme}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <span>TRYHACKME</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li className="py-2.5">
                    <a
                      href={PROFILE_LINKS.hackthebox}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <span>HACK THE BOX</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li className="py-2.5">
                    <a
                      href={PROFILE_LINKS.offsec}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[var(--text-primary)] transition-colors hover:text-[var(--accent-primary)]"
                    >
                      <span>OFFSEC PG PLAY</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li className="flex items-center justify-between py-2.5 text-[var(--text-muted)]">
                    <span>LINKEDIN</span>
                    <span className="text-[11px]">
                      {PROFILE_LINKS.linkedin ? (
                        <a
                          href={PROFILE_LINKS.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent-primary)] hover:underline"
                        >
                          VIEW PROFILE
                        </a>
                      ) : (
                        'URL PLACEHOLDER (NOT YET LINKED)'
                      )}
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-2.5 text-[var(--text-muted)]">
                    <span>GITHUB</span>
                    <span className="text-[11px]">
                      {PROFILE_LINKS.github ? (
                        <a
                          href={PROFILE_LINKS.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent-primary)] hover:underline"
                        >
                          VIEW PROFILE
                        </a>
                      ) : (
                        'URL PLACEHOLDER (NOT YET LINKED)'
                      )}
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Validated Contact Form */}
            <div className="lg:col-span-7">
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-8">
                <div className="border-b border-[var(--border-subtle)] pb-4">
                  <h3 className="font-mono text-xs tracking-wider text-[var(--accent-primary)]">
                    MESSAGE DISPATCH FORM
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                    Static portfolio build: validating here prepares your
                    message for your mail client or clipboard without claiming
                    server-side email delivery.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5 font-mono"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs tracking-wider text-[var(--text-muted)]"
                      >
                        NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        aria-invalid={Boolean(errors.name)}
                        placeholder="Your full name"
                        className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)]/50 focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
                      />
                      {errors.name && (
                        <p
                          role="alert"
                          className="mt-1.5 font-mono text-xs text-[#F87171]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs tracking-wider text-[var(--text-muted)]"
                      >
                        EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@domain.com"
                        className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)]/50 focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
                      />
                      {errors.email && (
                        <p
                          role="alert"
                          className="mt-1.5 font-mono text-xs text-[#F87171]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-xs tracking-wider text-[var(--text-muted)]"
                    >
                      SUBJECT *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="Internship / Collaboration / Security Discussion"
                      className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)]/50 focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
                    />
                    {errors.subject && (
                      <p
                        role="alert"
                        className="mt-1.5 font-mono text-xs text-[#F87171]"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs tracking-wider text-[var(--text-muted)]"
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Write your message..."
                      className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 font-mono text-xs text-[var(--text-primary)] placeholder-[var(--text-muted)]/50 focus:border-[var(--accent-primary)] focus:outline-none sm:text-sm"
                    />
                    {errors.message && (
                      <p
                        role="alert"
                        className="mt-1.5 font-mono text-xs text-[#F87171]"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>PREPARE &amp; SEND MESSAGE</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2.5 font-mono text-xs tracking-wider text-[var(--text-muted)] transition-colors hover:border-[var(--accent-primary)]/60 hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      CLEAR
                    </button>
                  </div>
                </form>

                {preparedPayload && (
                  <div
                    role="status"
                    className="mt-6 border border-[var(--accent-primary)] bg-[var(--bg-secondary)] p-4"
                  >
                    <p className="font-mono text-xs font-semibold text-[var(--accent-primary)]">
                      VALIDATION PASSED — READY FOR DISPATCH
                    </p>
                    <p className="mt-1 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                      No backend mail server is connected to this static
                      portfolio, so your message was not transmitted
                      automatically. Use your mail client or copy the formatted
                      message below:
                    </p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      <a
                        href={buildMailtoHref(
                          PROFILE_LINKS.email,
                          preparedPayload
                        )}
                        className="inline-flex items-center gap-2 border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-4 py-2 font-mono text-xs font-semibold text-[var(--bg-primary)] transition-colors hover:bg-[var(--accent-hover)] hover:border-[var(--accent-hover)]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>OPEN EMAIL CLIENT</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPayload}
                        className="inline-flex items-center gap-2 border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-2 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check
                              className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                              aria-hidden="true"
                            />
                            <span>COPIED TO CLIPBOARD</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>COPY FORMATTED MESSAGE</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
