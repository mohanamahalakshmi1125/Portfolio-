import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea, [data-cursor]');
      setHovering(Boolean(interactive));
      const customLabel = interactive?.getAttribute('data-cursor') || null;
      setLabel(customLabel);
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onScroll = () => {
      setLabel(null);
      setHovering(false);
    };

    const tick = () => {
      raf = requestAnimationFrame(tick);
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border border-[var(--accent)]/60 transition-[width,height,background-color,border-color] duration-200"
        style={{
          width: label ? 76 : hovering ? 46 : pressed ? 28 : 34,
          height: label ? 32 : hovering ? 46 : pressed ? 28 : 34,
          backgroundColor: label
            ? 'rgba(69, 27, 54, 0.85)'
            : hovering
            ? 'rgba(229, 166, 191, 0.14)'
            : 'transparent',
          backdropFilter: label ? 'blur(8px)' : undefined,
        }}
      >
        {label && (
          <span className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fceef4]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-opacity duration-150"
        style={{ opacity: label ? 0 : 1 }}
      />
    </>
  );
}
