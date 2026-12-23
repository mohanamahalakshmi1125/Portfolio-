import { motion } from 'framer-motion';
import { BellRing, Eye, Route, ShieldAlert } from 'lucide-react';

const STAGES = [
  { label: 'Vision Input', sub: 'Real-time feed', icon: Eye, cx: 80, cy: 130 },
  { label: 'AI Detection', sub: 'Incident model', icon: ShieldAlert, cx: 215, cy: 76 },
  { label: 'Alert Dispatch', sub: 'Emergency signal', icon: BellRing, cx: 350, cy: 130 },
  { label: 'Smart Rerouting', sub: 'Adaptive flow', icon: Route, cx: 215, cy: 196 },
];

export function ResearchVisual() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]/70 p-6">
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, #b77b91 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
        Conceptual Framework Diagram
      </p>

      <div className="relative mx-auto aspect-[430/265] w-full max-w-[430px]">
        <svg viewBox="0 0 430 265" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="resLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#61264b" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#e5a6bf" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#c9b6df" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
          {[45, 95, 145, 195, 245].map((y) => (
            <line
              key={y}
              x1="15"
              y1={y}
              x2="415"
              y2={y}
              stroke="rgba(230,185,199,0.06)"
              strokeDasharray="4 6"
            />
          ))}

          {/* Connecting loop paths */}
          <motion.path
            d="M 80 130 C 120 76, 175 76, 215 76 S 310 76, 350 130 S 265 196, 215 196 S 120 196, 80 130"
            fill="none"
            stroke="url(#resLine)"
            strokeWidth="2"
            strokeDasharray="8 6"
            initial={{ pathLength: 0, opacity: 0.25 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />

          {/* Orbiting pulse dot */}
          <circle r="5" fill="#e6b9c7">
            <animateMotion
              dur="6.5s"
              repeatCount="indefinite"
              path="M 80 130 C 120 76, 175 76, 215 76 S 310 76, 350 130 S 265 196, 215 196 S 120 196, 80 130"
            />
          </circle>

          {/* Center hub label */}
          <circle cx="215" cy="136" r="28" fill="rgba(69,27,54,0.65)" stroke="rgba(229,166,191,0.45)" />
          <text
            x="215"
            y="134"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.08em"
          >
            UNIFIED
          </text>
          <text
            x="215"
            y="146"
            textAnchor="middle"
            fill="#e5a6bf"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.1em"
          >
            AI CORE
          </text>
        </svg>

        {/* Accessible positioned node cards */}
        {STAGES.map((s) => {
          const Icon = s.icon;
          const leftPct = (s.cx / 430) * 100;
          const topPct = (s.cy / 265) * 100;
          return (
            <div
              key={s.label}
              className="glass-panel absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-xl px-2.5 py-2 sm:px-3"
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--deep-burgundy)]/70 text-[var(--accent)]">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="leading-tight">
                <p className="whitespace-nowrap font-display text-[10px] font-semibold text-[var(--text-primary)] sm:text-[11px]">
                  {s.label}
                </p>
                <p className="hidden whitespace-nowrap text-[9px] text-[var(--text-muted)] sm:block">
                  {s.sub}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
