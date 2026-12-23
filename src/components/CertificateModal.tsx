import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, Image as ImageIcon, Minus, Plus, RotateCcw, X } from 'lucide-react';
import type { CertificationItem } from '../types/portfolio';

interface CertificateModalProps {
  certificate: CertificationItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState<'image' | 'pdf'>('image');

  useEffect(() => {
    setZoom(1);
    if (certificate) {
      setViewMode(certificate.imageUrl ? 'image' : 'pdf');
    }
    if (!certificate) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[78] flex items-center justify-center bg-black/82 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-6">
              <div>
                <h3
                  id="cert-modal-title"
                  className="font-display text-lg font-semibold text-[var(--text-primary)]"
                >
                  {certificate.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {certificate.issuer}
                  {certificate.issuedDate ? `  •  Issued ${certificate.issuedDate}` : ''}
                  {certificate.regNo ? `  •  Reg No: ${certificate.regNo}` : ''}
                  {certificate.scoreNote ? `  •  ${certificate.scoreNote}` : ''}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {/* Toggle between Image and Full PDF (e.g. Statement of Marks on Page 2) */}
                {certificate.imageUrl && certificate.pdfUrl && (
                  <div className="mr-1 flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setViewMode('image')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold transition-colors ${
                        viewMode === 'image' ? 'bg-[var(--deep-burgundy)] text-white' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <ImageIcon className="h-3 w-3" />
                      Cert
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('pdf')}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold transition-colors ${
                        viewMode === 'pdf' ? 'bg-[var(--deep-burgundy)] text-white' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      <FileText className="h-3 w-3" />
                      Full PDF
                    </button>
                  </div>
                )}

                {viewMode === 'image' && certificate.imageUrl && (
                  <>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                      aria-label="Zoom out"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[44px] text-center text-xs font-medium text-[var(--text-muted)]">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoom((z) => Math.min(2.25, +(z + 0.25).toFixed(2)))}
                      aria-label="Zoom in"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setZoom(1)}
                      aria-label="Reset zoom"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Viewer */}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#0c080e]/90 p-5 sm:p-6">
              {viewMode === 'pdf' && certificate.pdfUrl ? (
                <iframe
                  src={`${certificate.pdfUrl}#navpanes=0`}
                  title={`${certificate.title} PDF document`}
                  className="h-[68vh] w-full rounded-xl border border-white/10 bg-white"
                />
              ) : certificate.imageUrl ? (
                <img
                  src={certificate.imageUrl}
                  alt={`${certificate.title} issued by ${certificate.issuer}`}
                  className="max-h-[68vh] w-auto rounded-xl border border-white/10 shadow-2xl transition-transform duration-200"
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                />
              ) : (
                <div className="max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center">
                  <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {certificate.credentialType}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">{certificate.detailNote}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            {(certificate.verifyUrl || certificate.pdfUrl || certificate.detailNote) && (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-3.5 sm:px-6">
                <p className="text-xs text-[var(--text-muted)]">{certificate.detailNote}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {certificate.pdfUrl && (
                    <>
                      <a
                        href={certificate.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-[var(--accent)]" />
                        Open PDF
                      </a>
                      <a
                        href={certificate.pdfUrl}
                        download
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/55 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--deep-burgundy)]/85"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    </>
                  )}
                  {certificate.verifyUrl && (
                    <a
                      href={certificate.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/45 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--deep-burgundy)]/75"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Verify Credential
                    </a>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
