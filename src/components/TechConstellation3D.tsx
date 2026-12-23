import { useEffect, useMemo, useRef, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import type { SkillLevel } from '../types/portfolio';

interface Node3D {
  name: string;
  category: string;
  categoryId: string;
  level: SkillLevel;
  note?: string;
  x: number;
  y: number;
  z: number;
}

interface Projected {
  node: Node3D;
  sx: number;
  sy: number;
  depth: number; // -1 (back) to +1 (front)
  scale: number;
}

/**
 * Interactive pointer-rotatable 3D Spherical Technology Constellation.
 * Uses pure Canvas 2D 3D projection so it adds ZERO extra WebGL contexts.
 * Displays strictly verified skills, categories, and levels (no fake percentages).
 */
export function TechConstellation3D({
  onCategoryFocus,
}: {
  onCategoryFocus?: (categoryId: string | null) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeNode, setActiveNode] = useState<Node3D | null>(null);
  const activeNodeRef = useRef<Node3D | null>(null);
  const projectedRef = useRef<Projected[]>([]);

  useEffect(() => {
    activeNodeRef.current = activeNode;
    onCategoryFocus?.(activeNode?.categoryId ?? null);
  }, [activeNode, onCategoryFocus]);

  const nodes = useMemo<Node3D[]>(() => {
    const flat = SKILL_CATEGORIES.flatMap((cat) =>
      cat.skills.map((skill) => ({
        name: skill.name,
        category: cat.title,
        categoryId: cat.id,
        level: skill.level,
        note: skill.note,
      }))
    );
    const total = flat.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return flat.map((item, i) => {
      const y = 1 - (i / Math.max(total - 1, 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...item,
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
      };
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let radius = 120;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      radius = Math.min(width * 0.36, height * 0.38, 152);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let yaw = 0;
    let pitch = 0.18;
    let velYaw = reduced ? 0 : 0.0042;
    let velPitch = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const findNearest = (mx: number, my: number): Node3D | null => {
      let best: Node3D | null = null;
      let bestDist = 28;
      for (const p of projectedRef.current) {
        const d = Math.hypot(mx - p.sx, my - p.sy);
        if (d < bestDist) {
          bestDist = d;
          best = p.node;
        }
      }
      return best;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        yaw += dx * 0.0075;
        pitch = Math.max(-0.9, Math.min(0.9, pitch + dy * 0.0065));
        velYaw = dx * 0.002;
        velPitch = dy * 0.0015;
      } else if (e.pointerType === 'mouse') {
        const hit = findNearest(mx, my);
        if (hit?.name !== activeNodeRef.current?.name) {
          setActiveNode(hit);
        }
      }
    };

    const onPointerUp = () => {
      dragging = false;
    };

    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const hit = findNearest(e.clientX - rect.left, e.clientY - rect.top);
      setActiveNode((prev) => (hit && prev?.name === hit.name ? null : hit));
    };

    const onLeave = () => {
      dragging = false;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);

    let rafId = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

      if (!dragging) {
        yaw += velYaw;
        pitch = Math.max(-0.85, Math.min(0.85, pitch + velPitch));
        velYaw += ((reduced ? 0 : 0.0038) - velYaw) * 0.02;
        velPitch *= 0.94;
      }

      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      // Soft central sphere halo
      const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, radius * 1.18);
      halo.addColorStop(0, isDark ? 'rgba(97, 38, 75, 0.28)' : 'rgba(229, 166, 191, 0.28)');
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Subtle latitude ring
      ctx.strokeStyle = isDark ? 'rgba(229, 166, 191, 0.14)' : 'rgba(138, 63, 94, 0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.02, radius * 0.3, 0.12, 0, Math.PI * 2);
      ctx.stroke();

      // Project 3D coordinates to 2D
      const projected: Projected[] = nodes.map((node) => {
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.x * sinY + node.z * cosY;
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = node.y * sinX + z1 * cosX;
        const perspective = 3.2 / (3.2 - z2 * 0.85);
        return {
          node,
          sx: cx + x1 * radius * perspective,
          sy: cy + y2 * radius * perspective,
          depth: z2,
          scale: perspective,
        };
      });

      projectedRef.current = projected;
      const focusedCat = activeNodeRef.current?.categoryId ?? null;
      const focusedName = activeNodeRef.current?.name ?? null;

      // Draw edges connecting nodes within the same category
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          if (a.node.categoryId !== b.node.categoryId) continue;
          const avgDepth = (a.depth + b.depth) / 2;
          const isLit = focusedCat === a.node.categoryId;
          const alpha = isLit
            ? 0.36 + (avgDepth + 1) * 0.25
            : 0.08 + (avgDepth + 1) * 0.07;
          ctx.strokeStyle = isDark
            ? `rgba(229, 166, 191, ${alpha.toFixed(3)})`
            : `rgba(116, 45, 86, ${alpha.toFixed(3)})`;
          ctx.lineWidth = isLit ? 1.3 : 0.8;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
      }

      // Draw sorted back-to-front nodes & labels
      const sorted = [...projected].sort((a, b) => a.depth - b.depth);
      for (const p of sorted) {
        const isActive = focusedName === p.node.name;
        const isSameCat = focusedCat === p.node.categoryId;
        const depthAlpha = Math.max(0.28, Math.min(1, (p.depth + 1.15) / 2.0));
        const dotR = (isActive ? 5.2 : isSameCat ? 3.8 : 2.9) * p.scale;

        if (isActive || isSameCat) {
          ctx.fillStyle = isDark ? 'rgba(229, 166, 191, 0.26)' : 'rgba(138, 63, 94, 0.22)';
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, dotR * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = isActive ? 1 : focusedCat && !isSameCat ? depthAlpha * 0.45 : depthAlpha;
        ctx.fillStyle = isActive
          ? isDark ? '#fff5f8' : '#451b36'
          : isSameCat
          ? isDark ? '#e5a6bf' : '#742d56'
          : isDark ? '#c9b6df' : '#695682';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotR, 0, Math.PI * 2);
        ctx.fill();

        const fontSize = Math.round((isActive ? 13 : 11) * Math.min(1.12, Math.max(0.82, p.scale)));
        ctx.font = `${isActive ? 600 : 500} ${fontSize}px "Space Grotesk", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isActive
          ? isDark ? '#ffffff' : '#1a1019'
          : isDark ? '#e9dce5' : '#3a2234';
        ctx.fillText(p.node.name, p.sx, p.sy - dotR - 9);
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onClick);
    };
  }, [nodes]);

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-4 sm:p-5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Interactive 3D Technology Universe
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Drag to rotate • Hover or tap any node to illuminate its category
          </p>
        </div>

        <div className="min-h-[28px]">
          {activeNode ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/50 bg-[var(--deep-burgundy)]/55 px-3 py-1 text-[11px] font-semibold text-white">
              <span>{activeNode.name}</span>
              <span className="text-[#e6b9c7]">•</span>
              <span className="font-normal text-[#f5dee6]">
                {activeNode.category} ({activeNode.note ? `${activeNode.level}, ${activeNode.note}` : activeNode.level})
              </span>
            </span>
          ) : (
            <span className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] text-[var(--text-muted)]">
              {nodes.length} verified technologies
            </span>
          )}
        </div>
      </div>

      <div className="relative h-[300px] w-full cursor-grab active:cursor-grabbing sm:h-[360px]">
        <canvas
          ref={canvasRef}
          className="h-full w-full touch-pan-y"
          aria-label="Interactive 3D constellation sphere of verified technical skills"
        />
      </div>
    </div>
  );
}
