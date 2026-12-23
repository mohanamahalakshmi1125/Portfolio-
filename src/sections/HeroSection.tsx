import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagicWandHeroLayer } from '../components/MagicWandHeroLayer';
import { Magnetic } from '../components/Magnetic';

/**
 * Optional directional portrait sequence support:
 * If you later provide real multi-angle photos (left/right/up/down/center),
 * populate these paths to enable authentic frame-switching cursor tracking.
 * While undefined, the real single portrait uses honest, distortion-free
 * subtle parallax & directional lighting without faking head turns.
 */
const DIRECTIONAL_FRAMES: Partial<Record<'center' | 'left' | 'right' | 'up' | 'down', string>> = {
  center: PROFILE.profileImageUrl,
  // left: './assets/portrait-frames/left.jpg',
  // right: './assets/portrait-frames/right.jpg',
  // up: './assets/portrait-frames/up.jpg',
  // down: './assets/portrait-frames/down.jpg',
};

interface HeroSectionProps {
  reducedMotion: boolean;
}

export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  // Smooth requestAnimationFrame cursor-tracking parallax (zero React re-renders per mousemove!)
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer || reducedMotion) return;

    // Preload optional directional frames if provided
    Object.values(DIRECTIONAL_FRAMES).forEach((src) => {
      if (src && src !== PROFILE.profileImageUrl) {
        const preload = new Image();
        preload.src = src;
      }
    });

    let targetX = 0; // -1 .. 1 (relative to portrait center)
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let lastMoveTime = performance.now();
    let activeDir: keyof typeof DIRECTIONAL_FRAMES = 'center';
    let rafId = 0;

    const hasDirectionalSeq = Boolean(
      DIRECTIONAL_FRAMES.left && DIRECTIONAL_FRAMES.right
    );

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reducedRef.current) return;
      const el = frameRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Compute direction relative to portrait center across the whole viewport
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(window.innerWidth * 0.48, 220)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(window.innerHeight * 0.48, 220)));
      targetX = nx;
      targetY = ny;
      lastMoveTime = performance.now();

      if (hasDirectionalSeq && imgRef.current) {
        let nextDir: keyof typeof DIRECTIONAL_FRAMES = 'center';
        if (Math.abs(nx) < 0.22 && Math.abs(ny) < 0.22) nextDir = 'center';
        else if (Math.abs(nx) >= Math.abs(ny)) nextDir = nx < 0 ? 'left' : 'right';
        else nextDir = ny < 0 ? 'up' : 'down';

        const nextSrc = DIRECTIONAL_FRAMES[nextDir];
        if (nextDir !== activeDir && nextSrc) {
          activeDir = nextDir;
          imgRef.current.src = nextSrc;
        }
      }
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);

      // Smoothly drift back toward neutral resting gaze after cursor pauses ~2.4s
      if (now - lastMoveTime > 2400) {
        targetX *= 0.94;
        targetY *= 0.94;
        if (Math.abs(targetX) < 0.01 && Math.abs(targetY) < 0.01) {
          targetX = 0;
          targetY = 0;
        }
      }

      // Smooth damped interpolation
      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;

      if (frameRef.current) {
        const rotY = curX * 5.2;
        const rotX = -curY * 4.2;
        const shiftX = curX * 5;
        const shiftY = curY * 4;
        frameRef.current.style.transform = `perspective(1150px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }

      // Subtle inner-frame parallax preserving full head/shoulders (no face distortion)
      if (imgRef.current) {
        const imgShiftX = curX * 4.5;
        const imgShiftY = curY * 3.0;
        imgRef.current.style.transform = `scale(1.035) translate3d(${imgShiftX.toFixed(2)}px, ${imgShiftY.toFixed(2)}px, 0)`;
      }

      // Subtle directional ambient light sheen following gaze
      if (sheenRef.current) {
        const gx = 50 + curX * 36;
        const gy = 38 + curY * 28;
        const intensity = Math.min(0.22, Math.hypot(curX, curY) * 0.2);
        sheenRef.current.style.background = `radial-gradient(circle at ${gx.toFixed(1)}% ${gy.toFixed(1)}%, rgba(255,236,244,${intensity.toFixed(3)}), transparent 60%)`;
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [reducedMotion]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28 lg:pt-28 lg:pb-12"
      style={{ background: 'var(--hero-vignette)' }}
    >
      {/* Ambient animated layers + subtle Magic Wand glitter & click-to-cast */}
      <MagicWandHeroLayer reducedMotion={reducedMotion} />

      {/* Ambient radial lighting orbs */}
      <div
        className="pointer-events-none absolute left-[-10%] top-[18%] h-[420px] w-[420px] rounded-full opacity-30 blur-[120px]"
        style={{ background: '#451b36' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[2%] top-[10%] h-[500px] w-[500px] rounded-full opacity-30 blur-[140px]"
        style={{ background: '#b77b91' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-10%] left-[34%] h-[340px] w-[520px] rounded-full opacity-18 blur-[120px]"
        style={{ background: '#c9b6df' }}
        aria-hidden="true"
      />

      {/* Subtle architectural perspective grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(230,185,199,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(230,185,199,0.5) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 60% 48%, black 28%, transparent 76%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 60% 48%, black 28%, transparent 76%)',
        }}
        aria-hidden="true"
      />

      {/* Balanced 2-Column Hero Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Identity Column */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex min-w-0 flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
        >
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            {PROFILE.roleShort}
          </span>

          <h1 className="font-display text-[2.35rem] font-bold leading-[1.05] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]">
            <span className="block">Mohana</span>
            <span className="gradient-text block">Mahalakshmi S</span>
          </h1>

          <p className="mt-3 text-xs font-medium tracking-[0.04em] text-[var(--accent)] sm:text-sm">
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-xl font-editorial text-xl font-medium leading-snug text-[var(--text-primary)] sm:text-2xl">
            {PROFILE.tagline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15.5px]">
            {PROFILE.heroDescription}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
            <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{PROFILE.location}</span>
            <span className="mx-1.5 text-[var(--border-strong)]">•</span>
            <span>B.Tech AI &amp; DS (2023–2027)</span>
          </div>

          {/* Primary CTAs with subtle magnetic hover */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-primary inline-flex items-center gap-2 whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold"
                data-cursor="Explore"
              >
                Explore My Work
                <ArrowDown className="h-4 w-4" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href={PROFILE.resumeUrl}
                download="Mohana_Mahalakshmi_S_Resume.pdf"
                className="btn-secondary inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold"
                data-cursor="PDF"
              >
                <Download className="h-4 w-4 text-[var(--accent)]" />
                Download Resume
              </a>
            </Magnetic>

            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="btn-secondary inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold"
                data-cursor="Connect"
              >
                <Mail className="h-4 w-4 text-[var(--accent)]" />
                Let&apos;s Connect
              </button>
            </Magnetic>
          </div>
        </motion.div>

        {/* Right Column — Single Large Real Portrait Photograph with smooth cursor-reactive depth */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
          className="relative order-1 flex min-w-0 justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div
            ref={frameRef}
            className="group relative w-[265px] will-change-transform sm:w-[320px] md:w-[345px] lg:w-[360px] xl:w-[395px]"
          >
            {/* Soft outer burgundy & blush glow halo */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-[2.6rem] opacity-55 blur-2xl transition-opacity duration-500 group-hover:opacity-80"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(229,166,191,0.42), rgba(69,27,54,0.36) 52%, transparent 78%)',
              }}
              aria-hidden="true"
            />

            {/* Offset sculpted metallic border accent behind portrait */}
            <div
              className="pointer-events-none absolute -inset-2 rounded-[2.35rem] border border-[var(--accent)]/35 opacity-80"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-3.5 -right-3.5 h-28 w-28 rounded-br-[2.4rem] border-b-2 border-r-2 border-[var(--accent)]/55"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -left-3.5 -top-3.5 h-24 w-24 rounded-tl-[2.4rem] border-l-2 border-t-2 border-[var(--accent-lavender)]/50"
              aria-hidden="true"
            />

            {/* Portrait Container preserving exact natural 2:3 ratio (681×1024) — NO stretching or face cropping */}
            <div
              data-cursor="Mohana"
              className="relative overflow-hidden rounded-[2rem] border border-[var(--border-strong)] bg-gradient-to-b from-[#f3ecef] to-[#dfd1d8] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.75)]"
            >
              <div className="relative aspect-[2/3] w-full overflow-hidden">
                <img
                  ref={imgRef}
                  src={PROFILE.profileImageUrl}
                  alt="Portrait photograph of Mohana Mahalakshmi S"
                  className="h-full w-full object-cover object-top will-change-transform"
                  decoding="async"
                />

                {/* Subtle cursor-responsive directional ambient sheen */}
                <div
                  ref={sheenRef}
                  className="pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#100b12]/72 via-[#100b12]/22 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Minimal refined caption bar anchored cleanly below blazer area */}
              <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-2 rounded-2xl border border-white/20 bg-[#140d18]/78 px-4 py-2.5 backdrop-blur-md">
                <div>
                  <p className="font-display text-xs font-semibold tracking-wide text-white">
                    {PROFILE.name}
                  </p>
                  <p className="text-[10px] font-medium text-[#e6b9c7]">
                    AI &amp; Data Science Developer
                  </p>
                </div>
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e5a6bf]/45 bg-[#451b36]/80 font-display text-[10px] font-bold text-[#fceef4]">
                  {PROFILE.monogram}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <div className="relative z-10 mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          aria-label="Scroll to About section"
          className="gentle-float inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)]/75 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3 w-3" />
        </button>
      </div>
    </section>
  );
}
