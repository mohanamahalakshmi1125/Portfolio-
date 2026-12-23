import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, Briefcase, Calendar, CheckCircle2, Eye } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import type { CertificationItem } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';

interface ExperienceSectionProps {
  onPreviewLetter?: (cert: CertificationItem) => void;
}

export function ExperienceSection({ onPreviewLetter }: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section id="experience" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="experience" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship experience"
          description="Verified software development and web engineering internships backed by official completion letters and certificates."
        />

        <div ref={timelineRef} className="relative mt-12 space-y-6 pl-8 sm:pl-10">
          {/* Ghost vertical track */}
          <div
            className="absolute bottom-4 left-2.5 top-4 w-px bg-[var(--border-subtle)]"
            aria-hidden="true"
          />
          {/* Scroll-linked glowing progress rail */}
          <motion.div
            style={{ scaleY: railScaleY }}
            className="absolute bottom-4 left-2.5 top-4 w-[2px] origin-top bg-gradient-to-b from-[var(--accent)] via-[var(--dusty-rose)] to-[var(--accent-lavender)] shadow-[0_0_12px_rgba(229,166,191,0.5)]"
            aria-hidden="true"
          />

          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55, delay: idx * 0.12 }}
              className="relative"
            >
              <span
                className="absolute -left-[29px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--accent)] bg-[var(--bg-primary)] shadow-[0_0_16px_rgba(229,166,191,0.45)] sm:-left-[37px]"
                aria-hidden="true"
              >
                <span className="cursor-beacon absolute inset-[-3px] rounded-full border border-[var(--accent)]/40" />
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </span>

              <div className="glass-panel rounded-3xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--border-strong)] sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/55 text-[var(--accent)]">
                      <Briefcase className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent)]">{item.company}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
                      <Calendar className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {item.period}
                    </span>
                    {item.gradeNote && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-300">
                        <Award className="h-3.5 w-3.5" />
                        {item.gradeNote}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {item.certificateImageUrl && onPreviewLetter && (
                    <button
                      type="button"
                      onClick={() =>
                        onPreviewLetter({
                          id: `exp-letter-${item.id}`,
                          title: item.certificateTitle ?? item.role,
                          issuer: item.certificateIssuer ?? item.company,
                          durationNote: item.period,
                          scoreNote: item.gradeNote,
                          credentialType: 'Verified Internship Document',
                          category: 'Other Professional Certifications',
                          imageUrl: item.certificateImageUrl,
                          detailNote: `${item.role} at ${item.company} (${item.period}).`,
                        })
                      }
                      className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                      data-cursor="Letter"
                    >
                      <Eye className="h-3.5 w-3.5 text-[var(--accent)]" />
                      View Document
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
