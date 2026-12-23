import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ExternalLink, FileText, Layers, Lightbulb, Target, X } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-strong relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-12">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--deep-burgundy)]/45 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  Project {project.index}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-muted)]">
                  {project.category}
                </span>
                {project.deployment && (
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1 text-[11px] font-medium text-emerald-300">
                    {project.deployment}
                  </span>
                )}
              </div>

              <h3
                id="project-modal-title"
                className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{project.tagline}</p>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {project.description}
            </p>

            {/* Problem & Solution */}
            {(project.problemStatement || project.proposedSolution) && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.problemStatement && (
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-4">
                    <h4 className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      <Target className="h-3.5 w-3.5" />
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.problemStatement}
                    </p>
                  </div>
                )}
                {project.proposedSolution && (
                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/50 p-4">
                    <h4 className="flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      <Lightbulb className="h-3.5 w-3.5" />
                      Proposed Solution
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.proposedSolution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Architecture Flow Diagram */}
            <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/55 p-5">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <Layers className="h-4 w-4" />
                System Architecture Overview
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-4 sm:items-center">
                {project.architectureFlow.map((node, idx) => (
                  <div key={node.label} className="relative flex items-center gap-2">
                    <div className="w-full rounded-xl border border-[var(--border-strong)]/80 bg-[var(--bg-elevated)] px-3.5 py-3 text-center">
                      <p className="font-display text-xs font-semibold text-[var(--text-primary)]">
                        {node.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{node.sub}</p>
                    </div>
                    {idx < project.architectureFlow.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 shrink-0 text-[var(--accent)]/80 sm:block" />
                    )}
                  </div>
                ))}
              </div>
              <p className="mt-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {project.architectureNote}
              </p>
            </div>

            {/* Key Features */}
            <div className="mt-7">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                Key Features
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-7">
              <h4 className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                Technologies
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Documentation PDF Slot Notice (only when PDF not attached yet) */}
            {!project.reportPdfUrl && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-dashed border-[var(--border-strong)]/60 bg-[var(--bg-elevated)]/40 px-4 py-3 text-xs text-[var(--text-muted)]">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>
                  Project report PDF slot ready at{' '}
                  <code className="text-[var(--text-secondary)]">public/project-reports/{project.id}/</code>. Once uploaded, a{' '}
                  <strong className="text-[var(--text-secondary)]">View Project Report</strong> button will appear here automatically.
                </span>
              </div>
            )}

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live Demo
                </a>
              )}
              {project.reportPdfUrl && (
                <a
                  href={project.reportPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <FileText className="h-4 w-4 text-[var(--accent)]" />
                  {project.id === 'datasentinel-ai' ? 'Inspection Summary (PDF)' : 'View Project Report'}
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
