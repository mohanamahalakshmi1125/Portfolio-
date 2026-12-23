import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Globe,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';
import { Magnetic } from '../components/Magnetic';

const SOCIAL_ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
  portfolio: Globe,
};

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', companyTrap: '' });
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'subject' | 'message', string>>>({});
  const [draftPrepared, setDraftPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const [wishBurst, setWishBurst] = useState(0);

  const validate = () => {
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) next.message = 'Please write at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const formattedBody = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.companyTrap.trim()) return; // Honeypot spam check
    if (!validate()) return;

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      form.subject.trim()
    )}&body=${encodeURIComponent(formattedBody)}`;

    setDraftPrepared(true);
    setWishBurst((n) => n + 1);
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    const text = `To: ${PROFILE.email}\nSubject: ${form.subject || 'Portfolio Inquiry'}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="contact" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something thoughtful"
          description="Open to software development, full-stack, and AI/ML opportunities, internships, research discussions, and collaborations."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Verified Contact Cards & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Direct channels
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Based in Puducherry, India. Feel free to reach out via email or connect on LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-3">
                {SOCIAL_LINKS.map((link) => {
                  const Icon = SOCIAL_ICON_MAP[link.id];
                  const isExternal = link.href.startsWith('http');
                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-3.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/60"
                      data-cursor={link.label}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/55 text-[var(--accent)] transition-transform group-hover:scale-105">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-primary)]">
                          {link.label}
                        </p>
                        <p className="truncate text-xs text-[var(--text-muted)]">{link.handle}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-muted)]">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Validated Mailto Composer Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
              aria-label="Contact message composer"
            >
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="company_website"
                value={form.companyTrap}
                onChange={(e) => setForm((f) => ({ ...f, companyTrap: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition-all duration-200 focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(229,166,191,0.16)] focus:outline-none"
                  />
                  {errors.name && <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition-all duration-200 focus:border-[var(--accent)] focus:shadow-[0_0_0_3px_rgba(229,166,191,0.16)] focus:outline-none"
                  />
                  {errors.email && <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Opportunity, collaboration, or question"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.subject && <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me a little about the role, project, or idea…"
                  className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 transition-colors focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.message && <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>}
              </div>

              {/* Honest static-site notice */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 p-3 text-xs leading-relaxed text-[var(--text-muted)]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>
                  This static portfolio does not attach a hidden mail server. Clicking{' '}
                  <strong className="text-[var(--text-secondary)]">Compose in Email App</strong>{' '}
                  opens your mail client pre-filled with your message to{' '}
                  <span className="text-[var(--accent)]">{PROFILE.email}</span>.
                </span>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-3">
                {/* Subtle decorative wish sparkle burst on submit */}
                {wishBurst > 0 && (
                  <div key={wishBurst} className="pointer-events-none absolute -top-2 left-16 z-20" aria-hidden="true">
                    {Array.from({ length: 10 }).map((_, i) => {
                      const angle = (-150 + i * 16) * (Math.PI / 180);
                      const tx = Math.cos(angle) * (42 + (i % 3) * 18);
                      const ty = Math.sin(angle) * (44 + (i % 2) * 16);
                      return (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0.95, x: 0, y: 0, scale: 1 }}
                          animate={{ opacity: 0, x: tx, y: ty, scale: 0.25 }}
                          transition={{ duration: 0.85, ease: 'easeOut' }}
                          className="absolute h-2 w-2 rounded-full"
                          style={{ background: i % 2 === 0 ? '#e5a6bf' : '#c9b6df' }}
                        />
                      );
                    })}
                  </div>
                )}

                <Magnetic>
                  <button
                    type="submit"
                    className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    data-cursor="Compose"
                  >
                    <Send className="h-4 w-4" />
                    Compose in Email App
                  </button>
                </Magnetic>

                <Magnetic>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-[var(--accent)]" />
                        Copy Message
                      </>
                    )}
                  </button>
                </Magnetic>
              </div>

              {draftPrepared && (
                <p className="mt-4 rounded-xl border border-[var(--accent)]/35 bg-[var(--deep-burgundy)]/35 px-4 py-2.5 text-xs text-[var(--text-primary)]">
                  Your email client was launched with your draft message. If it did not open, use{' '}
                  <strong>Copy Message</strong> or write directly to {PROFILE.email}.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
