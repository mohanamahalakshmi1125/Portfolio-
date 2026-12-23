import { Globe, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { Magnetic } from '../components/Magnetic';

const ICON_MAP = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
  portfolio: Globe,
};

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70 py-14">
      {/* Subtle 3D-feel horizon orb glow */}
      <div
        className="pointer-events-none absolute -bottom-28 left-1/2 h-56 w-[640px] -translate-x-1/2 rounded-full opacity-30 blur-[90px]"
        style={{
          background: 'radial-gradient(ellipse, #b77b91 0%, #451b36 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(680px,80%)] -translate-x-1/2 bg-gradient-to-r from-transparent via-[var(--accent)]/60 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
            Designed &amp; Developed by {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Artificial Intelligence &amp; Data Science  •  {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map((link) => {
            const Icon = ICON_MAP[link.id];
            const isExternal = link.href.startsWith('http');
            return (
              <Magnetic key={link.id} strength={0.3}>
                <a
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={link.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-secondary)] transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] hover:shadow-[0_0_16px_rgba(229,166,191,0.3)]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              </Magnetic>
            );
          })}
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          &copy; {year} {PROFILE.name}
        </p>
      </div>
    </footer>
  );
}
