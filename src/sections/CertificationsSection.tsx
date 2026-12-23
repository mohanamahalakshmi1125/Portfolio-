import { motion } from 'framer-motion';
import { Award, ExternalLink, Eye, FileText, Globe2, Sparkles, Terminal } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';
import type { CertificateCategory, CertificationItem } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';

interface CertificationsSectionProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

const CATEGORY_ORDER: CertificateCategory[] = [
  'Technical Certifications',
  'AI & Technology Certifications',
  'French Language Certifications',
  'Other Professional Certifications',
];

const CATEGORY_ICONS: Record<CertificateCategory, typeof Award> = {
  'Technical Certifications': Terminal,
  'AI & Technology Certifications': Sparkles,
  'French Language Certifications': Globe2,
  'Other Professional Certifications': Award,
};

export function CertificationsSection({ onSelectCertificate }: CertificationsSectionProps) {
  // Show only categories that actually contain entries
  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: CERTIFICATIONS.filter((c) => c.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <section id="certifications" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="certifications" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="CERTIFICATIONS & ACHIEVEMENTS"
          title="Verified credentials"
          description="Compact overview of verified diplomas, AI credentials, French language attestations, and internship certificates. Click any entry to inspect the full scan or PDF."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {grouped.map(({ category, items }, gIdx) => {
            const CatIcon = CATEGORY_ICONS[category];
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.5, delay: gIdx * 0.06 }}
                className="glass-panel rounded-3xl p-5 sm:p-6"
              >
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/55 text-[var(--accent)]">
                      <CatIcon className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)] sm:text-base">
                      {category}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]">
                    {items.length}
                  </span>
                </div>

                {/* Compact Certificate Rows (no large inline images!) */}
                <ul className="divide-y divide-[var(--border-subtle)]/70">
                  {items.map((cert) => {
                    const hasDoc = Boolean(cert.imageUrl || cert.pdfUrl);
                    return (
                      <li
                        key={cert.id}
                        className="flex flex-col gap-3 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
                              {cert.title}
                            </p>
                            {cert.pdfUrl && (
                              <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                                <FileText className="h-2.5 w-2.5" />
                                PDF
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                            {cert.issuer}
                            {cert.completionYear ? ` • ${cert.completionYear}` : ''}
                            {cert.scoreNote ? ` • ${cert.scoreNote}` : ''}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          {hasDoc && (
                            <button
                              type="button"
                              onClick={() => onSelectCertificate(cert)}
                              className="btn-secondary inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[11px] font-semibold"
                              data-cursor="View"
                            >
                              <Eye className="h-3.5 w-3.5 text-[var(--accent)]" />
                              View Certificate
                            </button>
                          )}
                          {cert.verifyUrl && (
                            <a
                              href={cert.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Verify ${cert.title}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                              title="Verify external credential"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
