import { motion } from 'framer-motion';
import { Award, BookOpen, CheckCircle2, Download, ExternalLink, Eye, FileText, Users } from 'lucide-react';
import { RESEARCH } from '../data/portfolio';
import type { CertificationItem } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { ResearchVisual } from '../components/ResearchVisual';
import { SectionBackground } from '../components/SectionBackground';

interface ResearchSectionProps {
  onPreviewCertificate?: (cert: CertificationItem) => void;
}

export function ResearchSection({ onPreviewCertificate }: ResearchSectionProps) {
  return (
    <section id="research" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="research" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="RESEARCH & PUBLICATIONS"
          title="Conference research & certificate"
          description="Co-authored research presented at ICAISDA – 2026 (Atlantis Press / Springer Nature) at Puducherry Technological University."
        />

        <motion.article
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="glass-panel mt-12 grid items-start gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
        >
          {/* Left: Verified Metadata + Conference Certificate */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/60 px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
                <BookOpen className="h-3.5 w-3.5" />
                {RESEARCH.conference}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {RESEARCH.status}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-semibold leading-snug text-[var(--text-primary)] sm:text-3xl">
              {RESEARCH.title}
            </h3>

            <p className="mt-2.5 flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]">
              <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <span>{RESEARCH.authors}</span>
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {RESEARCH.summary}
            </p>

            <ul className="mt-4 space-y-2">
              {RESEARCH.contributions.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {RESEARCH.themes.map((theme) => (
                <span
                  key={theme}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {theme}
                </span>
              ))}
            </div>

            {/* Verified Conference Presentation Certificate */}
            <div className="mt-7 space-y-2.5 border-t border-[var(--border-subtle)] pt-5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <Award className="h-3.5 w-3.5" />
                Conference Certificate &amp; Research Paper
              </p>

              {RESEARCH.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                        {doc.label}
                      </p>
                      <span className="rounded border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/45 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {doc.fileFormat}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{doc.dateNote}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]/90">
                      {doc.note}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {onPreviewCertificate && doc.fileFormat === 'PDF' && (
                      <button
                        type="button"
                        onClick={() =>
                          onPreviewCertificate({
                            id: doc.id,
                            title: doc.label,
                            issuer: 'Puducherry Technological University • Atlantis Press / Springer Nature',
                            issuedDate: 'November 12–13, 2026',
                            completionYear: '2026',
                            credentialType: 'Certificate of Appreciation — Paper Presentation',
                            category: 'Other Professional Certifications',
                            pdfUrl: doc.fileUrl,
                            detailNote: doc.note,
                          })
                        }
                        className="btn-primary inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold"
                        data-cursor="View"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </button>
                    )}

                    <a
                      href={doc.fileUrl}
                      download
                      className="btn-secondary inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {doc.fileFormat === 'PDF' ? 'PDF' : 'Download Paper (DOCX)'}
                    </a>
                  </div>
                </div>
              ))}

              {RESEARCH.publishedPdfUrl && (
                <a
                  href={RESEARCH.publishedPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--accent)]" />
                  View Published Paper
                </a>
              )}
            </div>
          </div>

          {/* Right: Animated Scientific Flow Visual */}
          <div className="lg:col-span-5">
            <ResearchVisual />
          </div>
        </motion.article>
      </div>
    </section>
  );
}
