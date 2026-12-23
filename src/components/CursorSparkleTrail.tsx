import { useEffect, useRef } from 'react';

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  color: string;
}

const COLORS = ['#e5a6bf', '#e6b9c7', '#c9b6df', '#b77b91'];

/**
 * Lightweight desktop-only sparkle trail that follows mouse movement and emits
 * a gentle tiny burst on click. Strictly pointer-events-none so normal cursor
 * interactions, buttons, forms, and links remain 100% unaffected.
 */
export function CursorSparkleTrail({ reducedMotion }: { reducedMotion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine || reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pool: Sparkle[] = [];
    let lastSpawn = 0;

    const addSparkle = (x: number, y: number, burst = false) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 0.9 + Math.random() * 2.1 : 0.25 + Math.random() * 0.65;
      pool.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.25 : 0.15),
        size: burst ? 1.8 + Math.random() * 2 : 1.1 + Math.random() * 1.5,
        life: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
      while (pool.length > 90) pool.shift();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastSpawn > 32) {
        lastSpawn = now;
        addSparkle(e.clientX, e.clientY, false);
      }
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select')) return;
      for (let i = 0; i < 8; i++) {
        addSparkle(e.clientX, e.clientY, true);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let prev = performance.now();
    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      ctx.clearRect(0, 0, w, h);
      for (let i = pool.length - 1; i >= 0; i--) {
        const s = pool[i];
        s.life -= dt * 1.6;
        if (s.life <= 0) {
          pool.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        ctx.globalAlpha = s.life * 0.78;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[65] hidden md:block"
      aria-hidden="true"
    />
  );
}
