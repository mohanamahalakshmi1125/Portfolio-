import { useEffect, useRef } from 'react';

/**
 * Scroll-driven delicate glitter ribbon flowing exclusively along the far
 * right viewport margin so it never obstructs text, cards, images, or forms.
 */
export function ScrollMagicRibbon({ reducedMotion }: { reducedMotion: boolean }) {
  const pathRef = useRef<SVGPathElement>(null);
  const beadRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const bead = beadRef.current;
    if (!path || !bead || reducedMotion) return;

    const totalLen = path.getTotalLength();
    path.style.strokeDasharray = `${totalLen}`;
    path.style.strokeDashoffset = `${totalLen}`;

    let raf = 0;
    const update = () => {
      raf = 0;
      const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, window.scrollY / docH));
      path.style.strokeDashoffset = `${totalLen * (1 - progress)}`;
      const pt = path.getPointAtLength(totalLen * progress);
      bead.setAttribute('cx', pt.x.toFixed(1));
      bead.setAttribute('cy', pt.y.toFixed(1));
      bead.style.opacity = progress > 0.01 ? '0.9' : '0';
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reducedMotion]);

  return (
    <svg
      className="pointer-events-none fixed right-1 top-20 z-[15] hidden h-[calc(100vh-140px)] w-9 opacity-65 xl:block"
      viewBox="0 0 36 600"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="magicRibbonGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#c9b6df" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#e5a6bf" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#b77b91" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* Ghost guide track */}
      <path
        d="M18 0 C 4 85, 32 170, 18 255 S 4 425, 18 510 S 30 570, 18 600"
        fill="none"
        stroke="rgba(229,166,191,0.12)"
        strokeWidth="1.2"
      />
      {/* Illuminated scroll-driven ribbon */}
      <path
        ref={pathRef}
        d="M18 0 C 4 85, 32 170, 18 255 S 4 425, 18 510 S 30 570, 18 600"
        fill="none"
        stroke="url(#magicRibbonGrad)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Glowing tip spark */}
      <circle ref={beadRef} cx="18" cy="0" r="3.4" fill="#f7dce6" opacity="0" />
    </svg>
  );
}
