import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Cpu,
  ExternalLink,
  FileText,
  Hand,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import type { ProjectItem } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectSchematicPreview({ project }: { project: ProjectItem }) {
  const Icon =
    project.id === 'codeshield-ai'
      ? ShieldCheck
      : project.id === 'gestureos'
      ? Hand
      : project.id === 'enviroforge-ai'
      ? Cpu
      : BarChart3;

  return (
    <div className="relative min-h-[12rem] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[#231024] via-[#170e1b] to-[#2e1427] p-5">
      {/* Subtle geometric grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(230,185,199,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,185,199,0.5) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-45 blur-2xl"
        style={{ background: 'radial-gradient(circle, #b77b91 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Top row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#e5a6bf]">
          {project.index} / {project.category}
        </span>
        <span className="rounded-full border border-white/15 bg-black/30 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#d9cbd7]">
          Architecture Preview
        </span>
      </div>

      {/* Center stylized node schematic */}
      <div className="relative z-10 mt-6 flex items-center justify-between gap-2">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#e5a6bf]/45 bg-[#451b36]/75 text-[#f7dce6] shadow-lg transition-transform duration-500 group-hover:scale-110">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex flex-1 flex-col gap-1.5 px-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#61264b] via-[#e5a6bf] to-[#c9b6df]" />
          </div>
          <div className="h-1.5 w-4/5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#b77b91] to-[#e6b9c7]" />
          </div>
        </div>
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#e5a6bf]">
          <Layers className="h-4 w-4" />
        </div>
      </div>

      {/* Bottom pipeline chips */}
      <div className="relative z-10 mt-6 flex flex-wrap gap-1.5">
        {project.architectureFlow.slice(0, 3).map((step) => (
          <span
            key={step.label}
            className="rounded-md border border-white/12 bg-black/35 px-2 py-0.5 text-[10px] font-medium text-[#e9d8e1]"
          >
            {step.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt({
      rx: (0.5 - py) * 7.5,
      ry: (px - 0.5) * 7.5,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false })}
      style={{
        transform: `perspective(1050px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transformStyle: 'preserve-3d',
        transition: tilt.active ? 'transform 0.08s linear' : 'transform 0.45s ease',
        boxShadow: tilt.active ? '0 26px 56px -22px rgba(183, 123, 145, 0.32)' : undefined,
      }}
      className="glass-panel group relative flex h-full flex-col overflow-hidden rounded-3xl p-5 transition-colors hover:border-[var(--accent)]/55 sm:p-6"
    >
      {/* Pointer-tracked soft reflective lighting & border aura */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229,166,191,0.16), transparent 58%)`,
        }}
        aria-hidden="true"
      />
      {/* Subtle magical mist sweep dissolving cleanly on hover */}
      <div
        className="pointer-events-none absolute -inset-1 z-20 opacity-45 transition-all duration-700 ease-out group-hover:translate-x-full group-hover:opacity-0"
        style={{
          background:
            'linear-gradient(115deg, transparent 22%, rgba(229,166,191,0.13) 48%, rgba(201,182,223,0.08) 58%, transparent 78%)',
        }}
        aria-hidden="true"
      />
      <div className="relative z-10 transition-transform duration-300 group-hover:[transform:translateZ(18px)]">
        <ProjectSchematicPreview project={project} />
      </div>

      <div className="relative z-10 mt-5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[var(--accent)]">{project.tagline}</p>
          </div>
          {project.liveUrl && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Live
            </span>
          )}
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{project.summary}</p>

        {/* Tech Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 6 && (
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-muted)]">
              +{project.technologies.length - 6}
            </span>
          )}
        </div>

        {/* Actions — ONLY verified Live Demo, Project Details & conditional PDF Report */}
        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4 mt-6">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
              data-cursor="Live Demo"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Live Demo
            </a>
          )}

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold"
            data-cursor="Details"
          >
            Details
            <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
          </button>

          {project.reportPdfUrl && (
            <a
              href={project.reportPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              data-cursor="PDF"
            >
              <FileText className="h-3.5 w-3.5 text-[var(--accent)]" />
              {project.id === 'datasentinel-ai' ? 'Inspection Summary' : 'View Project Report'}
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [techFilter, setTechFilter] = useState<string>('All');

  const categories = ['All', 'AI & Security', 'AI & HCI', 'AI & Data', 'AI & DevOps'];
  const featuredTechs = useMemo(
    () => ['All', 'React', 'FastAPI', 'Python', 'PostgreSQL', 'TypeScript'],
    []
  );

  const filtered = useMemo(() => {
    return PROJECTS.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      const techOk =
        techFilter === 'All' ||
        p.technologies.some((t) => t.toLowerCase().includes(techFilter.toLowerCase()));
      return catOk && techOk;
    });
  }, [categoryFilter, techFilter]);

  return (
    <section id="projects" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="projects" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Live deployed AI & software work"
            description="All four platforms are live and deployed. Explore each project's live application, architecture overview, and verified report."
          />

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  categoryFilter === cat
                    ? 'border-[var(--accent)] bg-[var(--deep-burgundy)]/70 text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Sub-Filter */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Tech:
          </span>
          {featuredTechs.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setTechFilter(tech)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                techFilter === tech
                  ? 'border-[var(--accent)]/70 bg-[var(--accent)]/15 text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-transparent text-[var(--text-muted)] hover:border-[var(--border-strong)]'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={onSelectProject}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="glass-panel mt-10 rounded-2xl p-10 text-center">
            <p className="text-sm text-[var(--text-muted)]">
              No projects match this filter combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('All');
                setTechFilter('All');
              }}
              className="btn-secondary mt-4 rounded-full px-4 py-2 text-xs font-semibold"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
