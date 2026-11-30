import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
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
      className="border-b border-[#22304A] bg-[#0D1220] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs tracking-[0.18em] text-[#22D3EE]">
            08 · CONTACT // ESTABLISH CONNECTION
          </p>
          <h2 className="mt-2 text-balance font-sans text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            IF THE EVIDENCE HOLDS UP, LET&apos;S TALK.
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#A8B3CF] sm:text-base">
            Open to cybersecurity opportunities, collaborations, technical
            discussions, and learning from the security community.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Direct Channels & Social Profiles */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#22304A] bg-[#070912] p-6">
                <h3 className="font-mono text-xs tracking-wider text-[#FACC15]">
                  DIRECT CHANNELS
                </h3>

                <ul className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <Mail
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-[#A8B3CF]">
                        EMAIL
                      </p>
                      <a
                        href={`mailto:${PROFILE_LINKS.email}`}
                        className="break-all text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
                      >
                        {PROFILE_LINKS.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] text-[#A8B3CF]">
                        PHONE
                      </p>
                      <a
                        href={PROFILE_LINKS.phoneHref}
                        className="tabular-nums text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
                      >
                        {PROFILE_LINKS.phone}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-[11px] text-[#A8B3CF]">
                        LOCATION
                      </p>
                      <p className="text-[#F8FAFC]">{PROFILE_LINKS.location}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="border border-[#22304A] bg-[#070912] p-6">
                <h3 className="font-mono text-xs tracking-wider text-[#FACC15]">
                  SECURITY &amp; SOCIAL PROFILES
                </h3>

                <ul className="mt-4 divide-y divide-[#22304A] font-mono text-xs">
                  <li className="py-2.5">
                    <a
                      href={PROFILE_LINKS.tryhackme}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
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
                      className="flex items-center justify-between text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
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
                      className="flex items-center justify-between text-[#F8FAFC] transition-colors hover:text-[#22D3EE]"
                    >
                      <span>OFFSEC PG PLAY</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                  <li className="flex items-center justify-between py-2.5 text-[#A8B3CF]">
                    <span>LINKEDIN</span>
                    <span className="text-[11px]">
                      {PROFILE_LINKS.linkedin ? (
                        <a
                          href={PROFILE_LINKS.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#22D3EE] hover:underline"
                        >
                          VIEW PROFILE
                        </a>
                      ) : (
                        'URL PLACEHOLDER (NOT YET LINKED)'
                      )}
                    </span>
                  </li>
                  <li className="flex items-center justify-between py-2.5 text-[#A8B3CF]">
                    <span>GITHUB</span>
                    <span className="text-[11px]">
                      {PROFILE_LINKS.github ? (
                        <a
                          href={PROFILE_LINKS.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#22D3EE] hover:underline"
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
              <div className="border border-[#22304A] bg-[#070912] p-6 sm:p-8">
                <div className="border-b border-[#22304A] pb-4">
                  <h3 className="font-mono text-xs tracking-wider text-[#22D3EE]">
                    MESSAGE DISPATCH FORM
                  </h3>
                  <p className="mt-1 text-xs text-[#A8B3CF]">
                    Static portfolio build: validating here prepares your
                    message for your mail client or clipboard without claiming
                    server-side email delivery.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-6 space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs tracking-wider text-[#A8B3CF]"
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
                        className="mt-2 w-full border border-[#22304A] bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3CF]/50 focus:border-[#22D3EE] focus:outline-none"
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
                        className="block font-mono text-xs tracking-wider text-[#A8B3CF]"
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
                        className="mt-2 w-full border border-[#22304A] bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3CF]/50 focus:border-[#22D3EE] focus:outline-none"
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
                      className="block font-mono text-xs tracking-wider text-[#A8B3CF]"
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
                      className="mt-2 w-full border border-[#22304A] bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3CF]/50 focus:border-[#22D3EE] focus:outline-none"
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
                      className="block font-mono text-xs tracking-wider text-[#A8B3CF]"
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
                      className="mt-2 w-full border border-[#22304A] bg-[#0D1220] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#A8B3CF]/50 focus:border-[#22D3EE] focus:outline-none"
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
                      className="inline-flex items-center gap-2 border border-[#22D3EE] bg-[#22D3EE] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#070912] transition-colors hover:bg-[#38BDF8] hover:border-[#38BDF8] cursor-pointer"
                    >
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>PREPARE &amp; SEND MESSAGE</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="border border-[#22304A] bg-[#0D1220] px-4 py-2.5 font-mono text-xs tracking-wider text-[#A8B3CF] transition-colors hover:border-[#22D3EE]/60 hover:text-[#F8FAFC] cursor-pointer"
                    >
                      CLEAR
                    </button>
                  </div>
                </form>

                {preparedPayload && (
                  <div
                    role="status"
                    className="mt-6 border border-[#22D3EE] bg-[#0D1220] p-4"
                  >
                    <p className="font-mono text-xs font-semibold text-[#22D3EE]">
                      VALIDATION PASSED — READY FOR DISPATCH
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#A8B3CF]">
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
                        className="inline-flex items-center gap-2 border border-[#22D3EE] bg-[#22D3EE] px-4 py-2 font-mono text-xs font-semibold text-[#070912] transition-colors hover:bg-[#38BDF8] hover:border-[#38BDF8]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>OPEN EMAIL CLIENT</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyPayload}
                        className="inline-flex items-center gap-2 border border-[#22304A] bg-[#070912] px-4 py-2 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE] cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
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
