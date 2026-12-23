import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroBackdropSceneProps {
  isDark: boolean;
  reducedMotion: boolean;
}

/**
 * Lightweight atmospheric Three.js 3D orbital glass rings & soft neural particles
 * floating behind the hero portrait to provide subtle cinematic depth without
 * competing with the real photograph.
 */
export function HeroBackdropScene({ isDark, reducedMotion }: HeroBackdropSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const darkRef = useRef(isDark);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    darkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0, 7.6);

    const ambient = new THREE.AmbientLight('#f2dbe6', 0.85);
    scene.add(ambient);
    const point = new THREE.PointLight('#e5a6bf', 2.0, 20);
    point.position.set(3.5, 2.5, 4);
    scene.add(point);

    const root = new THREE.Group();
    scene.add(root);

    // Sculpted subtle metallic rings framing the portrait space
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: '#e5a6bf',
      metalness: 0.78,
      roughness: 0.28,
      transparent: true,
      opacity: 0.26,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.012, 10, 110), ring1Mat);
    ring1.position.set(1.4, 0.1, -1.6);
    ring1.rotation.set(1.18, 0.34, 0.25);
    root.add(ring1);

    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#c9b6df',
      metalness: 0.72,
      roughness: 0.32,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.25, 0.009, 10, 120), ring2Mat);
    ring2.position.set(1.4, -0.1, -2.2);
    ring2.rotation.set(-0.96, 0.42, -0.2);
    root.add(ring2);

    // Fine ambient dust particles
    const count = 85;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      positions[i * 3 + 2] = -0.5 - Math.random() * 4.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#e6b9c7',
      size: 0.048,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    root.add(particles);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.45;
      pointer.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.3;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      // Center rings behind stacked mobile portrait
      const targetX = w < 1024 ? 0 : 1.75;
      ring1.position.x = targetX;
      ring2.position.x = targetX;
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let prev = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const mult = reducedRef.current ? 0.08 : 1;

      ring1Mat.opacity = darkRef.current ? 0.28 : 0.22;
      ring2Mat.opacity = darkRef.current ? 0.2 : 0.16;
      pMat.opacity = darkRef.current ? 0.44 : 0.28;
      pMat.color.set(darkRef.current ? '#e6b9c7' : '#8a3f5e');

      ring1.rotation.z += dt * 0.14 * mult;
      ring2.rotation.z -= dt * 0.09 * mult;
      particles.rotation.y += dt * 0.028 * mult;

      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, pointer.x * 0.24, 1 - Math.exp(-2.5 * dt));
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, pointer.y * 0.18, 1 - Math.exp(-2.5 * dt));

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />;
}
