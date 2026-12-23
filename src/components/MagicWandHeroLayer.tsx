import { useEffect, useRef, useState } from 'react';

interface MagicWandHeroLayerProps {
  reducedMotion: boolean;
  /** Optional transparent PNG/WebP hand illustration URL for future upgrade */
  handImageUrl?: string;
}

type Formation = 'star' | 'heart' | 'mandala';
const FORMATIONS: Formation[] = ['star', 'heart', 'mandala'];

interface Particle {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  color: string;
  targetX: number | null;
  targetY: number | null;
  life: number;
  burst: boolean;
}

const PALETTE = ['#e5a6bf', '#e6b9c7', '#c9b6df', '#b77b91', '#f7dce6'];

function buildFormationPoints(kind: Formation, cx: number, cy: number, count: number, radius: number) {
  const pts: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    if (kind === 'star') {
      const spikes = 5;
      const angle = t - Math.PI / 2;
      const starR = radius * (i % 2 === 0 ? 1 : 0.44);
      const smoothR = starR * (0.85 + 0.15 * Math.cos(spikes * angle));
      pts.push({ x: cx + Math.cos(angle) * smoothR, y: cy + Math.sin(angle) * smoothR });
    } else if (kind === 'heart') {
      const s = radius / 16.5;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      pts.push({ x: cx + hx * s, y: cy + hy * s });
    } else {
      const petal = radius * (0.58 + 0.42 * Math.cos(6 * t));
      pts.push({ x: cx + Math.cos(t) * petal, y: cy + Math.sin(t) * petal });
    }
  }
  return pts;
}

export function MagicWandHeroLayer({ reducedMotion, handImageUrl }: MagicWandHeroLayerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const formationIdxRef = useRef(0);
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const heroEl = canvas.closest('section');
    if (!heroEl) return;

    const isMobile = window.innerWidth < 768;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = heroEl.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Seed ambient hero stardust positioned along decorative outer margins & curves
    const ambientCount = isMobile ? 28 : 68;
    const particles: Particle[] = [];

    const makeAmbient = (i: number): Particle => {
      const spreadSide = i % 2 === 0;
      const hx = spreadSide
        ? Math.random() * width * 0.24
        : width * 0.72 + Math.random() * width * 0.26;
      const hy = height * 0.14 + Math.random() * height * 0.72;
      return {
        x: hx,
        y: hy,
        homeX: hx,
        homeY: hy,
        vx: 0,
        vy: 0,
        size: 1.2 + Math.random() * 2.1,
        alpha: 0.3 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        color: PALETTE[i % PALETTE.length],
        targetX: null,
        targetY: null,
        life: 0,
        burst: false,
      };
    };

    for (let i = 0; i < ambientCount; i++) {
      particles.push(makeAmbient(i));
    }

    // Intro glitter curve trail released from wand tip (top-right edge)
    const burstPool: Particle[] = [];
    const spawnBurst = (cx: number, cy: number, kind: Formation) => {
      const count = isMobile ? 26 : 52;
      const radius = isMobile ? 54 : 84;
      const pts = buildFormationPoints(kind, cx, cy, count, radius);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
        const speed = 1.6 + Math.random() * 2.8;
        burstPool.push({
          x: cx,
          y: cy,
          homeX: cx,
          homeY: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.6 + Math.random() * 2.6,
          alpha: 0.95,
          phase: Math.random() * Math.PI * 2,
          color: PALETTE[i % PALETTE.length],
          targetX: pts[i].x,
          targetY: pts[i].y,
          life: 1,
          burst: true,
        });
      }
      // Cap total burst particles to keep GPU super light
      while (burstPool.length > (isMobile ? 60 : 140)) {
        burstPool.shift();
      }
    };

    // Subtle intro curve arc from upper-right wand position
    const wandTipX = width * (isMobile ? 0.86 : 0.9);
    const wandTipY = height * (isMobile ? 0.16 : 0.19);
    let introArcProgress = 0;

    const pointer = { x: -9999, y: -9999, active: false };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const onHeroClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      // Never intercept clicks on links, buttons, images, nav, inputs, or modals
      if (target?.closest('a, button, input, textarea, select, [role="button"], nav, img')) {
        return;
      }
      const me = e as MouseEvent;
      const rect = heroEl.getBoundingClientRect();
      const cx = me.clientX - rect.left;
      const cy = me.clientY - rect.top;
      const kind = FORMATIONS[formationIdxRef.current % FORMATIONS.length];
      formationIdxRef.current += 1;
      spawnBurst(cx, cy, kind);
    };

    const ro = new ResizeObserver(() => resize());
    ro.observe(heroEl);
    heroEl.addEventListener('pointermove', onPointerMove as EventListener, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave);
    heroEl.addEventListener('click', onHeroClick);

    let rafId = 0;
    let time = 0;
    let prev = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      time += dt;

      ctx.clearRect(0, 0, width, height);

      // Gentle intro curved glitter stream sweeping from the wand tip
      if (introArcProgress < 1) {
        introArcProgress = Math.min(1, introArcProgress + dt * 0.48);
        const t = introArcProgress;
        const p0x = wandTipX;
        const p0y = wandTipY;
        const p1x = width * 0.72;
        const p1y = height * 0.06;
        const p2x = width * 0.48;
        const p2y = height * 0.14;
        const u = 1 - t;
        const sx = u * u * p0x + 2 * u * t * p1x + t * t * p2x;
        const sy = u * u * p0y + 2 * u * t * p1y + t * t * p2y;

        burstPool.push({
          x: sx + (Math.random() - 0.5) * 6,
          y: sy + (Math.random() - 0.5) * 6,
          homeX: sx,
          homeY: sy,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.6 - 0.25,
          size: 1.5 + Math.random() * 2.2,
          alpha: 0.9,
          phase: Math.random() * Math.PI * 2,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          targetX: null,
          targetY: null,
          life: 0.95,
          burst: true,
        });
      }

      // Draw & update ambient interactive scatter particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const driftX = Math.sin(time * 0.6 + p.phase) * 9;
        const driftY = Math.cos(time * 0.5 + p.phase) * 11;
        const tx = p.homeX + driftX;
        const ty = p.homeY + driftY;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115 && dist > 1) {
            const push = (1 - dist / 115) * 2.6;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        // Gentle spring back home
        p.vx += (tx - p.x) * 0.025;
        p.vy += (ty - p.y) * 0.025;
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        const twinkle = 0.55 + 0.45 * Math.sin(time * 2.6 + p.phase);
        ctx.globalAlpha = p.alpha * twinkle;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw & update click-to-cast formation burst particles
      for (let i = burstPool.length - 1; i >= 0; i--) {
        const p = burstPool[i];
        p.life -= dt * 0.42;
        if (p.life <= 0) {
          burstPool.splice(i, 1);
          continue;
        }
        if (p.targetX !== null && p.targetY !== null && p.life < 0.86) {
          p.vx += (p.targetX - p.x) * 0.08;
          p.vy += (p.targetY - p.y) * 0.08;
          p.vx *= 0.82;
          p.vy *= 0.82;
        } else {
          p.vx *= 0.96;
          p.vy *= 0.96;
        }
        p.x += p.vx;
        p.y += p.vy;

        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.6 + p.life * 0.5), 0, Math.PI * 2);
        ctx.fill();

        // Tiny soft twinkle cross on brightest sparks
        if (p.size > 2.4 && p.life > 0.35) {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x - p.size * 2, p.y);
          ctx.lineTo(p.x + p.size * 2, p.y);
          ctx.moveTo(p.x, p.y - p.size * 2);
          ctx.lineTo(p.x, p.y + p.size * 2);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      heroEl.removeEventListener('pointermove', onPointerMove as EventListener);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      heroEl.removeEventListener('click', onHeroClick);
    };
  }, [reducedMotion]);

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {/* Interactive glitter Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle decorative wand (or future transparent hand illustration) in upper-right margin */}
      <div
        className={`absolute right-4 top-24 hidden transition-all duration-1000 sm:right-8 sm:top-24 lg:block ${
          introDone ? 'opacity-70' : 'opacity-100'
        }`}
        style={{
          transform: introDone ? 'rotate(-16deg) translateY(0)' : 'rotate(-8deg) translateY(-4px)',
        }}
      >
        {handImageUrl ? (
          <img src={handImageUrl} alt="" className="h-24 w-auto object-contain opacity-85" />
        ) : (
          <svg width="76" height="76" viewBox="0 0 80 80" fill="none" className="gentle-float">
            <defs>
              <linearGradient id="wandShaft" x1="16" y1="64" x2="58" y2="22" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#451b36" />
                <stop offset="65%" stopColor="#b77b91" />
                <stop offset="100%" stopColor="#e6b9c7" />
              </linearGradient>
              <radialGradient id="wandGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f7dce6" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#e5a6bf" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#c9b6df" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* Tip aura */}
            <circle cx="58" cy="22" r="16" fill="url(#wandGlow)" className="ambient-pulse-soft" />
            {/* Sleek wand shaft */}
            <line x1="14" y1="66" x2="56" y2="24" stroke="url(#wandShaft)" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="48" y1="32" x2="56" y2="24" stroke="#f7dce6" strokeWidth="3.8" strokeLinecap="round" />
            {/* Delicate 4-point star tip */}
            <path
              d="M58 12 L60.2 19.8 L68 22 L60.2 24.2 L58 32 L55.8 24.2 L48 22 L55.8 19.8 Z"
              fill="#f7dce6"
            />
            <circle cx="42" cy="14" r="1.6" fill="#c9b6df" className="ambient-pulse-soft" />
            <circle cx="70" cy="36" r="1.4" fill="#e5a6bf" />
          </svg>
        )}
      </div>
    </div>
  );
}
