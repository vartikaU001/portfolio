import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeader from '../common/SectionHeader.jsx';
import { PROFILE } from '../../data/profile.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [openedMailClient, setOpenedMailClient] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Reset the "Copied" feedback state cleanly after 2 seconds
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (openedMailClient) {
      setOpenedMailClient(false);
    }
  }

  function validateForm() {
    const nextErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a short message.';
    } else if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setOpenedMailClient(false);
      return;
    }

    const subjectText =
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`;
    const bodyText = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoUrl;
    setOpenedMailClient(true);
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="07"
            eyebrow="Contact"
            title="Let's build something together"
            description="Open to software engineering internships, full-time entry-level developer roles, and backend/full-stack collaborations."
          />
        </Reveal>

        <Reveal delay={0.06}>
          <div className="rounded-2xl border border-line bg-surface/80 p-6 backdrop-blur-sm sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              {/* Prominent Direct Email & Actions */}
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Primary Contact
                </p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-2 inline-block break-all font-display text-2xl font-semibold text-ink transition-colors hover:text-accent sm:text-3xl"
                >
                  {PROFILE.email}
                </a>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition-all hover:-translate-y-0.5 hover:opacity-95"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send an Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-card px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent/55 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowForm((prev) => !prev)}
                    aria-expanded={showForm}
                    aria-controls="optional-contact-form"
                    className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-medium text-muted transition-colors hover:border-ink/40 hover:text-ink"
                  >
                    <span>{showForm ? 'Hide Message Form' : 'Compose Message'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        showForm ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>

              {/* Compact Profiles & Location (no phone number) */}
              <div className="flex flex-col gap-3 border-t border-line pt-6 text-sm lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 rounded-lg border border-line bg-card/75 px-4 py-2.5 text-ink transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 rounded-lg border border-line bg-card/75 px-4 py-2.5 text-ink transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>

                <span className="inline-flex items-center gap-2.5 px-1 pt-1 text-xs text-muted">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </span>
              </div>
            </div>

            {/* Optional Collapsible Mailto Form */}
            <AnimatePresence initial={false}>
              {showForm && (
                <motion.div
                  id="optional-contact-form"
                  initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 border-t border-line pt-8"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Alex Sharma"
                          aria-invalid={Boolean(errors.name)}
                          className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-accent" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                        >
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-accent" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                      >
                        Subject (Optional)
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Software Developer Opportunity"
                        className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
                      />
                    </div>

                    <div className="mt-5">
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-muted"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Hi Vartika, I'd like to connect regarding..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full resize-y rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/45"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-accent" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>Open Email App</span>
                      </button>

                      <span className="text-xs text-muted">
                        Opens your default email client with a pre-filled draft.
                      </span>
                    </div>

                    {openedMailClient && (
                      <p
                        role="status"
                        className="mt-4 rounded-lg border border-line bg-card px-4 py-3 text-xs leading-relaxed text-ink/90"
                      >
                        Your default email application was triggered with your message
                        pre-filled. If it did not open automatically, use the{' '}
                        <strong className="text-accent">Copy Email</strong> button above
                        to write to {PROFILE.email}.
                      </p>
                    )}
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
