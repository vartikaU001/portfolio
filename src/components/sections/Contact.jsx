import { useEffect, useState } from 'react';
import {
  Check,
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
  const [openedMailClient, setOpenedMailClient] = useState(false);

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
      // Fallback if clipboard permission is blocked in a restricted context
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear the error for this specific field once the user starts correcting it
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
    <section id="contact" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            number="07"
            eyebrow="Contact"
            title="Get in touch"
            description="Open to software development roles, full-stack engineering opportunities, and technical discussions."
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels (Email, LinkedIn, GitHub — no phone number) */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-line bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-2 block break-all text-lg font-medium text-ink transition-colors hover:text-accent"
              >
                {PROFILE.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line bg-card px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">
                Profiles &amp; Location
              </p>

              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-muted transition-colors hover:text-accent"
                  >
                    <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>LinkedIn — Vartika Upadhyay</span>
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 text-muted transition-colors hover:text-accent"
                  >
                    <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>GitHub — @vartikaU001</span>
                  </a>
                </li>
                <li className="inline-flex items-center gap-3 text-muted">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Validated Mailto Composer Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-ink">
                  Compose an email
                </h3>
              </div>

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
                    className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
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
                    className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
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
                  className="w-full rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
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
                  className="w-full resize-y rounded-lg border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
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
                  Your default email application was triggered with your message pre-filled.
                  If it did not open on your device, please use the{' '}
                  <strong className="text-accent">Copy Email</strong> button to send directly
                  to {PROFILE.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
