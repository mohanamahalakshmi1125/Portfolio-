import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolio';
import type { SkillItem } from '../types/portfolio';
import { SectionHeading } from '../components/SectionHeading';
import { SectionBackground } from '../components/SectionBackground';
import { TechConstellation3D } from '../components/TechConstellation3D';
import { TechIcon } from '../components/TechIcon';

function TiltSkillCard({
  skill,
  idx,
  isHighlighted,
  onHover,
}: {
  skill: SkillItem;
  idx: number;
  isHighlighted: boolean;
  onHover: (active: boolean) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);
    setTilt({
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 14,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const onLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
    onHover(false);
  };

  const badgeTone =
    skill.level === 'Hands-on'
      ? 'border-[var(--accent)]/40 bg-[var(--deep-burgundy)]/50 text-[var(--accent)]'
      : skill.level === 'Foundational'
      ? 'border-[var(--accent-lavender)]/35 bg-[var(--accent-lavender)]/12 text-[var(--accent-lavender)]'
      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: idx * 0.03 }}
      onPointerEnter={() => onHover(true)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        transform: `perspective(650px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: tilt.active ? 'transform 0.08s linear' : 'transform 0.4s ease',
        boxShadow: isHighlighted ? '0 0 26px -6px rgba(229,166,191,0.38)' : undefined,
      }}
      className={`glass-panel group relative overflow-hidden rounded-2xl p-4 transition-colors ${
        isHighlighted ? 'border-[var(--accent)]/60' : 'hover:border-[var(--border-strong)]'
      }`}
    >
      {/* Interactive sheen spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229,166,191,0.16), transparent 62%)`,
        }}
        aria-hidden="true"
      />
      <div className="relative flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 text-[var(--accent)] transition-transform duration-300 group-hover:scale-110">
          <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
            {skill.name}
          </p>
          <span className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeTone}`}>
            {skill.note ? `${skill.level} • ${skill.note}` : skill.level}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeConstellation, setActiveConstellation] = useState<string | null>(null);

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="section-ambient relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <SectionBackground variant="skills" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Interactive technology universe"
            description="Verified languages, frameworks, databases, and tools—honestly distinguishing hands-on technologies from foundational knowledge."
          />

          {/* Honest proficiency legend */}
          <div className="flex flex-wrap gap-2 text-[11px] font-medium">
            <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--deep-burgundy)]/45 px-3 py-1 text-[var(--accent)]">
              Hands-on
            </span>
            <span className="rounded-full border border-[var(--accent-lavender)]/35 bg-[var(--accent-lavender)]/12 px-3 py-1 text-[var(--accent-lavender)]">
              Foundational
            </span>
            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[var(--text-muted)]">
              Workflow Tool
            </span>
          </div>
        </div>

        {/* Interactive 3D Spherical Technology Constellation */}
        <div className="mt-10">
          <TechConstellation3D onCategoryFocus={setActiveConstellation} />
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
              selectedCategory === 'all'
                ? 'border-[var(--accent)] bg-[var(--deep-burgundy)]/70 text-white'
                : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Ecosystem
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'border-[var(--accent)] bg-[var(--deep-burgundy)]/70 text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-glass)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Ecosystem Grid */}
        <div className="relative mt-10 space-y-10">
          {/* Interactive connecting constellation SVG behind desktop grid */}
          <svg
            className="pointer-events-none absolute inset-0 hidden h-full w-full transition-opacity duration-500 lg:block"
            style={{ opacity: activeConstellation ? 0.34 : 0.14 }}
            preserveAspectRatio="none"
            viewBox="0 0 1200 600"
            aria-hidden="true"
          >
            <path
              d="M 80 120 C 360 120, 420 260, 620 260 S 880 140, 1120 140"
              fill="none"
              stroke="#e5a6bf"
              strokeWidth={activeConstellation ? '1.8' : '1.2'}
              strokeDasharray="6 8"
            />
            <path
              d="M 140 420 C 400 320, 660 490, 1080 390"
              fill="none"
              stroke="#c9b6df"
              strokeWidth={activeConstellation ? '1.8' : '1.2'}
              strokeDasharray="5 9"
            />
            <circle cx="80" cy="120" r="4" fill="#e5a6bf" className="ambient-pulse-soft" />
            <circle cx="620" cy="260" r="5" fill="#f7dce6" className="ambient-pulse-soft" />
            <circle cx="1120" cy="140" r="4" fill="#c9b6df" className="ambient-pulse-soft" />
            <circle cx="140" cy="420" r="4" fill="#c9b6df" className="ambient-pulse-soft" />
            <circle cx="1080" cy="390" r="4" fill="#e5a6bf" className="ambient-pulse-soft" />
          </svg>

          {visibleCategories.map((category) => (
            <div key={category.id} className="relative z-10">
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {category.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{category.subtitle}</p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {category.skills.map((skill, idx) => (
                  <TiltSkillCard
                    key={skill.name}
                    skill={skill}
                    idx={idx}
                    isHighlighted={activeConstellation === category.id}
                    onHover={(active) => setActiveConstellation(active ? category.id : null)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
