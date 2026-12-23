import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';

export function EducationSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.05, 1]);

  return (
    <section id="education" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="education" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Structured training in Artificial Intelligence, Data Science, computing fundamentals, and engineering problem-solving."
        />

        <div ref={timelineRef} className="relative mt-14">
          {/* Ghost base vertical track */}
          <div
            className="absolute bottom-4 left-5 top-4 w-px bg-[var(--border-subtle)] md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />
          {/* Scroll-linked glowing progress rail */}
          <motion.div
            style={{ scaleY: railScaleY }}
            className="absolute bottom-4 left-5 top-4 w-[2px] origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--dusty-rose)] to-[var(--accent-lavender)] shadow-[0_0_12px_rgba(229,166,191,0.55)] md:left-1/2 md:-translate-x-px"
            aria-hidden="true"
          />

          <div className="space-y-10 md:space-y-14">
            {EDUCATION.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.article
                  key={entry.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.6, delay: idx * 0.12 }}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline node with soft glow pulse */}
                  <span
                    className="absolute left-5 top-7 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-primary)] shadow-[0_0_22px_rgba(229,166,191,0.5)] md:left-1/2"
                    aria-hidden="true"
                  >
                    {entry.current && (
                      <span className="cursor-beacon absolute inset-[-4px] rounded-full border border-[var(--accent)]/45" />
                    )}
                    <span className={`h-2 w-2 rounded-full ${entry.current ? 'bg-[var(--accent)]' : 'bg-[var(--dusty-rose)]'}`} />
                  </span>

                  <div
                    className={`pl-12 md:pl-0 ${
                      isLeft ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
                    }`}
                  >
                    <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:p-7">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'justify-start'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/50 px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
                          <Calendar className="h-3 w-3" />
                          {entry.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
                          <Award className="h-3 w-3 text-[var(--accent)]" />
                          {entry.score}
                        </span>
                      </div>

                      <h3 className="mt-4 flex items-center gap-2.5 font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl md:block">
                        <GraduationCap className="h-5 w-5 shrink-0 text-[var(--accent)] md:hidden" />
                        <span>{entry.institution}</span>
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--accent)]">{entry.degree}</p>

                      {entry.location && (
                        <p
                          className={`mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] ${
                            isLeft ? 'md:flex-row-reverse' : ''
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5 text-[var(--dusty-rose)]" />
                          <span>{entry.location}</span>
                        </p>
                      )}

                      <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--text-muted)]">
                        {entry.details.map((d) => (
                          <li key={d} className="leading-relaxed">
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
