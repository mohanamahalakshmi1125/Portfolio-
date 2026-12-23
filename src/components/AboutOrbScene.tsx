import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AboutOrbSceneProps {
  isDark: boolean;
  reducedMotion: boolean;
}

export function AboutOrbScene({ isDark, reducedMotion }: AboutOrbSceneProps) {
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
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      30
    );
    camera.position.set(0, 0, 5.2);

    const ambient = new THREE.AmbientLight('#f2dbe6', 0.7);
    scene.add(ambient);
    const key = new THREE.PointLight('#e5a6bf', 2.4, 15);
    key.position.set(3, 3, 4);
    scene.add(key);
    const fill = new THREE.PointLight('#c9b6df', 1.6, 15);
    fill.position.set(-3, -2, 3);
    scene.add(fill);

    const root = new THREE.Group();
    scene.add(root);

    // Core faceted glass icosahedron
    const coreGeo = new THREE.IcosahedronGeometry(1.02, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: '#451b36',
      roughness: 0.22,
      metalness: 0.78,
      emissive: '#3b142d',
      emissiveIntensity: 0.35,
      flatShading: true,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    root.add(core);

    // Wireframe outer neural shell
    const wireGeo = new THREE.IcosahedronGeometry(1.38, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#e5a6bf',
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    root.add(wire);

    // Orbital rings with glowing data nodes
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: '#e6b9c7',
      metalness: 0.85,
      roughness: 0.25,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.015, 10, 90), ringMat1);
    ring1.rotation.set(1.1, 0.3, 0);
    root.add(ring1);

    const nodeMat = new THREE.MeshBasicMaterial({ color: '#e6b9c7' });
    const node1 = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 12), nodeMat);
    node1.position.set(1.75, 0, 0);
    ring1.add(node1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.011, 10, 96),
      new THREE.MeshBasicMaterial({ color: '#c9b6df', transparent: true, opacity: 0.35 })
    );
    ring2.rotation.set(-0.78, 0.55, 0.2);
    root.add(ring2);

    const node2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.052, 12, 10),
      new THREE.MeshBasicMaterial({ color: '#c9b6df' })
    );
    node2.position.set(0, 2.02, 0);
    ring2.add(node2);

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
      pointerTarget.x = ny * 0.45;
      pointerTarget.y = nx * 0.55;
    };
    const pointerTarget = { x: 0, y: 0 };
    container.addEventListener('pointermove', onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    let prev = performance.now();
    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const mult = reducedRef.current ? 0.12 : 1;

      coreMat.color.set(darkRef.current ? '#451b36' : '#6c2a53');
      wireMat.color.set(darkRef.current ? '#e5a6bf' : '#7c345a');
      wireMat.opacity = darkRef.current ? 0.36 : 0.42;

      core.rotation.y += dt * 0.32 * mult;
      core.rotation.x += dt * 0.18 * mult;
      wire.rotation.y -= dt * 0.2 * mult;
      ring1.rotation.z += dt * 0.42 * mult;
      ring2.rotation.z -= dt * 0.28 * mult;

      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, pointerTarget.x, 1 - Math.exp(-3 * dt));
      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, pointerTarget.y, 1 - Math.exp(-3 * dt));

      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', onPointerMove);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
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

  return <div ref={containerRef} className="h-full w-full" aria-hidden="true" />;
}
