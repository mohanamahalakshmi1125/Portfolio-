interface SectionBackgroundProps {
  variant:
    | 'about'
    | 'education'
    | 'skills'
    | 'projects'
    | 'experience'
    | 'research'
    | 'certifications'
    | 'contact';
}

/**
 * Unique, palette-harmonized layered atmospheric background for every portfolio section.
 * Uses GPU-friendly CSS gradients, soft glowing orbs, and lightweight inline SVG motifs.
 */
export function SectionBackground({ variant }: SectionBackgroundProps) {
  switch (variant) {
    case 'about':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-about absolute inset-0" />
          <div
            className="ambient-drift absolute -left-24 top-16 h-[380px] w-[380px] rounded-full opacity-28 blur-[110px]"
            style={{ background: 'radial-gradient(circle, #61264b 0%, transparent 72%)' }}
          />
          <div
            className="ambient-drift-reverse absolute -right-20 bottom-12 h-[360px] w-[360px] rounded-full opacity-22 blur-[120px]"
            style={{ background: 'radial-gradient(circle, #b77b91 0%, transparent 72%)' }}
          />
        </div>
      );

    case 'education':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-education absolute inset-0" />
          {/* Soft glowing vertical beam echoing timeline */}
          <div
            className="absolute inset-y-0 left-1/2 w-[320px] -translate-x-1/2 opacity-20 blur-[90px]"
            style={{ background: 'linear-gradient(180deg, transparent, #b77b91 45%, #451b36 80%, transparent)' }}
          />
          {/* Floating subtle geometric diamonds */}
          <svg className="absolute inset-0 h-full w-full opacity-[0.11]" preserveAspectRatio="none" viewBox="0 0 1440 700">
            <polygon points="180,140 198,158 180,176 162,158" fill="none" stroke="#e5a6bf" strokeWidth="1.2" className="ambient-pulse-soft" />
            <polygon points="1240,240 1264,264 1240,288 1216,264" fill="none" stroke="#c9b6df" strokeWidth="1.2" className="ambient-pulse-soft" />
            <polygon points="240,540 256,556 240,572 224,556" fill="none" stroke="#e6b9c7" strokeWidth="1.1" />
            <line x1="180" y1="176" x2="240" y2="540" stroke="rgba(229,166,191,0.22)" strokeDasharray="5 10" />
            <line x1="1240" y1="288" x2="1120" y2="560" stroke="rgba(201,182,223,0.2)" strokeDasharray="5 10" />
          </svg>
        </div>
      );

    case 'skills':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-skills absolute inset-0" />
          {/* Precision AI dot-matrix grid */}
          <div
            className="absolute inset-0 opacity-[0.14]"
            style={{
              backgroundImage: 'radial-gradient(rgba(229,166,191,0.75) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
              maskImage: 'radial-gradient(ellipse at 50% 50%, black 35%, transparent 82%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, black 35%, transparent 82%)',
            }}
          />
          <div
            className="ambient-drift absolute right-[-6%] top-[20%] h-[420px] w-[420px] rounded-full opacity-24 blur-[120px]"
            style={{ background: 'radial-gradient(circle, #61264b 0%, transparent 72%)' }}
          />
          <div
            className="ambient-drift-reverse absolute left-[-6%] bottom-[12%] h-[360px] w-[360px] rounded-full opacity-20 blur-[110px]"
            style={{ background: 'radial-gradient(circle, #c9b6df 0%, transparent 72%)' }}
          />
        </div>
      );

    case 'projects':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-projects absolute inset-0" />
          {/* Dramatic spotlight conic/radial beams behind project showcase */}
          <div
            className="ambient-pulse-soft absolute left-1/2 top-0 h-[440px] w-[960px] -translate-x-1/2 rounded-full opacity-26 blur-[130px]"
            style={{ background: 'radial-gradient(ellipse, #b77b91 0%, #451b36 48%, transparent 75%)' }}
          />
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(230,185,199,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,185,199,0.5) 1px, transparent 1px)',
              backgroundSize: '88px 88px',
              maskImage: 'linear-gradient(180deg, transparent, black 20%, black 80%, transparent)',
              WebkitMaskImage: 'linear-gradient(180deg, transparent, black 20%, black 80%, transparent)',
            }}
          />
        </div>
      );

    case 'experience':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-experience absolute inset-0" />
          <div
            className="ambient-drift absolute -left-24 bottom-10 h-[380px] w-[520px] rounded-full opacity-25 blur-[125px]"
            style={{ background: 'radial-gradient(ellipse, #61264b 0%, transparent 72%)' }}
          />
          <svg className="absolute inset-0 h-full w-full opacity-[0.14]" preserveAspectRatio="none" viewBox="0 0 1440 600">
            <path
              d="M 0 460 Q 420 340 760 410 T 1440 260"
              fill="none"
              stroke="rgba(229,166,191,0.38)"
              strokeWidth="1.2"
              strokeDasharray="6 8"
            />
            <circle cx="420" cy="382" r="4" fill="#e5a6bf" className="ambient-pulse-soft" />
            <circle cx="960" cy="368" r="4" fill="#c9b6df" className="ambient-pulse-soft" />
          </svg>
        </div>
      );

    case 'research':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-research absolute inset-0" />
          {/* Scientific molecular / neural constellation SVG */}
          <svg className="absolute inset-0 h-full w-full opacity-[0.17]" viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice">
            <g stroke="rgba(201,182,223,0.45)" strokeWidth="1" fill="none">
              <line x1="120" y1="160" x2="260" y2="230" />
              <line x1="260" y1="230" x2="180" y2="380" />
              <line x1="260" y1="230" x2="390" y2="190" />
              <line x1="1120" y1="140" x2="1270" y2="220" />
              <line x1="1270" y1="220" x2="1210" y2="370" />
              <line x1="1270" y1="220" x2="1360" y2="150" />
              <line x1="1120" y1="540" x2="1280" y2="600" />
              <line x1="1280" y1="600" x2="1210" y2="370" />
            </g>
            <g fill="#e5a6bf">
              <circle cx="120" cy="160" r="4" className="ambient-pulse-soft" />
              <circle cx="260" cy="230" r="6" />
              <circle cx="180" cy="380" r="3.5" className="ambient-pulse-soft" />
              <circle cx="390" cy="190" r="4" />
              <circle cx="1120" cy="140" r="4.5" />
              <circle cx="1270" cy="220" r="6.5" className="ambient-pulse-soft" />
              <circle cx="1210" cy="370" r="4" />
              <circle cx="1360" cy="150" r="3.5" />
              <circle cx="1120" cy="540" r="4" className="ambient-pulse-soft" />
              <circle cx="1280" cy="600" r="5" />
            </g>
          </svg>
          <div
            className="ambient-drift-reverse absolute right-[8%] top-[16%] h-[400px] w-[400px] rounded-full opacity-22 blur-[125px]"
            style={{ background: 'radial-gradient(circle, #c9b6df 0%, transparent 72%)' }}
          />
        </div>
      );

    case 'certifications':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-certifications absolute inset-0" />
          <div
            className="ambient-drift absolute left-[12%] top-[18%] h-[360px] w-[480px] rounded-full opacity-22 blur-[120px]"
            style={{ background: 'radial-gradient(ellipse, #b77b91 0%, transparent 74%)' }}
          />
          <div
            className="ambient-drift-reverse absolute right-[10%] bottom-[12%] h-[340px] w-[420px] rounded-full opacity-20 blur-[120px]"
            style={{ background: 'radial-gradient(ellipse, #61264b 0%, transparent 74%)' }}
          />
        </div>
      );

    case 'contact':
      return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="section-bg-contact absolute inset-0" />
          <div
            className="ambient-pulse-soft absolute left-1/2 top-[38%] h-[500px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[140px]"
            style={{ background: 'radial-gradient(ellipse, #b77b91 0%, #451b36 52%, transparent 78%)' }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent"
          />
        </div>
      );
  }
}
