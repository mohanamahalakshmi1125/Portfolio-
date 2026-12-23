import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Globe2, Layers, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';

const AboutOrbScene = lazy(() =>
  import('../components/AboutOrbScene').then((m) => ({ default: m.AboutOrbScene }))
);

interface AboutSectionProps {
  isDark: boolean;
  reducedMotion: boolean;
}

const HIGHLIGHT_ICONS = [Brain, Code2, Layers, Sparkles];

export function AboutSection({ isDark, reducedMotion }: AboutSectionProps) {
  return (
    <section id="about" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="about" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Curious mind. Grounded engineering."
          description="Blending Artificial Intelligence foundations with modern full-stack development to build clear, practical technology."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative + Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <p className="text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {PROFILE.summary}
              </p>

              <div className="mt-6 grid gap-5 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Development Philosophy
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {PROFILE.philosophy}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Learning Mindset &amp; Goals
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {PROFILE.goals}
                  </p>
                </div>
              </div>

              {/* Languages & Soft Skills */}
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-5">
                {PROFILE.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {skill}
                  </span>
                ))}
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/40 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                  <Globe2 className="h-3 w-3" />
                  English &amp; French (Basic)
                </span>
              </div>
            </div>

            {/* 4 Professional Highlight Pillars */}
            <div className="grid gap-4 sm:grid-cols-2">
              {PROFILE.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="glass-panel group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)]"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/55 text-[var(--accent)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Profile Card + Interactive 3D Neural Object */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Interactive 3D Technology Core */}
            <div className="glass-panel relative overflow-hidden rounded-3xl p-4">
              <div className="relative h-64 w-full sm:h-72">
                <Suspense
                  fallback={<div className="h-full w-full animate-pulse rounded-2xl bg-[var(--bg-elevated)]" />}
                >
                  <AboutOrbScene isDark={isDark} reducedMotion={reducedMotion} />
                </Suspense>
                <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center">
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                    Interactive 3D Core — Move Pointer
                  </span>
                </div>
              </div>
            </div>

            {/* Professional Interests */}
            <div className="glass-panel rounded-2xl p-5">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                Core Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)]/50"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
