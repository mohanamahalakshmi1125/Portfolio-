import { useRef, type ReactNode } from 'react';

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Subtle desktop-only magnetic hover pull for buttons and icons.
 * Uses direct DOM transforms (zero React re-renders per mouse move),
 * stays disabled on touch devices, and respects prefers-reduced-motion.
 */
export function Magnetic({ children, strength = 0.22, className = 'inline-flex' }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = Math.max(-24, Math.min(24, e.clientX - (rect.left + rect.width / 2)));
    const dy = Math.max(-24, Math.min(24, e.clientY - (rect.top + rect.height / 2)));
    el.style.transition = 'transform 0.12s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = `translate3d(${(dx * strength).toFixed(2)}px, ${(dy * strength).toFixed(2)}px, 0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)';
    el.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={className}>
      {children}
    </div>
  );
}
