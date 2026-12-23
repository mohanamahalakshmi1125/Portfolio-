import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface AmbientWorldCanvasProps {
  activeSection: string;
  isDark: boolean;
  reducedMotion: boolean;
}

interface SectionMood {
  ringColor: string;
  accentColor: string;
  ringRotX: number;
  ringRotY: number;
  geoPosX: number;
  geoPosY: number;
  geoScale: number;
  camZ: number;
  lightIntensity: number;
  particleSpeed: number;
}

const SECTION_MOODS: Record<string, SectionMood> = {
  home: {
    ringColor: '#e5a6bf',
    accentColor: '#c9b6df',
    ringRotX: 1.15,
    ringRotY: 0.32,
    geoPosX: 2.8,
    geoPosY: 0.8,
    geoScale: 0.9,
    camZ: 8.5,
    lightIntensity: 1.4,
    particleSpeed: 0.032,
  },
  about: {
    ringColor: '#b77b91',
    accentColor: '#e6b9c7',
    ringRotX: 0.8,
    ringRotY: -0.45,
    geoPosX: -3.2,
    geoPosY: 0.4,
    geoScale: 1.15,
    camZ: 8.0,
    lightIntensity: 1.55,
    particleSpeed: 0.026,
  },
  education: {
    ringColor: '#c9b6df',
    accentColor: '#e5a6bf',
    ringRotX: 1.42,
    ringRotY: 0.2,
    geoPosX: 3.1,
    geoPosY: -0.5,
    geoScale: 0.85,
    camZ: 8.4,
    lightIntensity: 1.25,
    particleSpeed: 0.022,
  },
  skills: {
    ringColor: '#e5a6bf',
    accentColor: '#b77b91',
    ringRotX: 0.55,
    ringRotY: 0.65,
    geoPosX: -2.9,
    geoPosY: -0.6,
    geoScale: 1.2,
    camZ: 7.7,
    lightIntensity: 1.65,
    particleSpeed: 0.04,
  },
  projects: {
    ringColor: '#e6b9c7',
    accentColor: '#61264b',
    ringRotX: 1.05,
    ringRotY: -0.55,
    geoPosX: 3.4,
    geoPosY: 0.6,
    geoScale: 1.08,
    camZ: 8.2,
    lightIntensity: 1.5,
    particleSpeed: 0.028,
  },
  experience: {
    ringColor: '#b77b91',
    accentColor: '#c9b6df',
    ringRotX: 1.32,
    ringRotY: 0.4,
    geoPosX: -3.3,
    geoPosY: 0.7,
    geoScale: 0.88,
    camZ: 8.6,
    lightIntensity: 1.3,
    particleSpeed: 0.022,
  },
  research: {
    ringColor: '#c9b6df',
    accentColor: '#e6b9c7',
    ringRotX: 0.65,
    ringRotY: -0.3,
    geoPosX: 2.9,
    geoPosY: -0.2,
    geoScale: 1.25,
    camZ: 7.8,
    lightIntensity: 1.6,
    particleSpeed: 0.036,
  },
  certifications: {
    ringColor: '#e6b9c7',
    accentColor: '#b77b91',
    ringRotX: 1.18,
    ringRotY: 0.5,
    geoPosX: -2.8,
    geoPosY: -0.4,
    geoScale: 0.95,
    camZ: 8.5,
    lightIntensity: 1.35,
    particleSpeed: 0.024,
  },
  contact: {
    ringColor: '#e5a6bf',
    accentColor: '#c9b6df',
    ringRotX: 0.95,
    ringRotY: 0.15,
    geoPosX: 0,
    geoPosY: 0.1,
    geoScale: 1.32,
    camZ: 7.5,
    lightIntensity: 1.8,
    particleSpeed: 0.03,
  },
};

function damp(a: number, b: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(a, b, 1 - Math.exp(-lambda * dt));
}

/**
 * Single shared, GPU-friendly fixed WebGL 3D background canvas that smoothly morphs
 * its lighting, wireframe geometry, orbital rings, and particles as visitors scroll
 * through every portfolio section. Avoids spawning multiple heavy WebGL contexts.
 */
export function AmbientWorldCanvas({ activeSection, isDark, reducedMotion }: AmbientWorldCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef(activeSection);
  const darkRef = useRef(isDark);
  const reducedRef = useRef(reducedMotion);

  useEffect(() => {
    sectionRef.current = activeSection;
  }, [activeSection]);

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

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 45);
    camera.position.set(0, 0, 8.5);

    const ambient = new THREE.AmbientLight('#f2dbe6', 0.55);
    scene.add(ambient);
    const point1 = new THREE.PointLight('#e5a6bf', 1.4, 24);
    point1.position.set(4, 2.5, 5);
    scene.add(point1);
    const point2 = new THREE.PointLight('#c9b6df', 1.1, 24);
    point2.position.set(-4.5, -2.5, 4);
    scene.add(point2);

    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Floating wireframe geometric crystal (subtle AI motif)
    const crystalMat = new THREE.MeshBasicMaterial({
      color: '#e5a6bf',
      wireframe: true,
      transparent: true,
      opacity: 0.11,
    });
    const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 1), crystalMat);
    crystal.position.set(2.8, 0.8, -2.5);
    worldGroup.add(crystal);

    // Secondary delicate octahedron accent on opposite side
    const octMat = new THREE.MeshBasicMaterial({
      color: '#c9b6df',
      wireframe: true,
      transparent: true,
      opacity: 0.09,
    });
    const octa = new THREE.Mesh(new THREE.OctahedronGeometry(0.92, 0), octMat);
    octa.position.set(-3.8, -1.2, -3.2);
    worldGroup.add(octa);

    // Smooth metallic orbital ring
    const ringMat = new THREE.MeshStandardMaterial({
      color: '#e5a6bf',
      metalness: 0.78,
      roughness: 0.28,
      transparent: true,
      opacity: 0.16,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.011, 10, 120), ringMat);
    ring.position.set(0, 0, -3.8);
    ring.rotation.set(1.15, 0.32, 0.18);
    worldGroup.add(ring);

    // Subtle floating sphere orbs with depth
    const orb1Mat = new THREE.MeshStandardMaterial({
      color: '#61264b',
      emissive: '#451b36',
      emissiveIntensity: 0.4,
      roughness: 0.28,
      metalness: 0.65,
      transparent: true,
      opacity: 0.26,
    });
    const orb1 = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), orb1Mat);
    orb1.position.set(-4.2, 2.2, -3.0);
    worldGroup.add(orb1);

    const orb2 = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 22, 18),
      new THREE.MeshStandardMaterial({
        color: '#b77b91',
        emissive: '#61264b',
        emissiveIntensity: 0.35,
        roughness: 0.25,
        metalness: 0.7,
        transparent: true,
        opacity: 0.28,
      })
    );
    orb2.position.set(4.5, -2.0, -2.6);
    worldGroup.add(orb2);

    // GPU-friendly ambient particle field (halved on mobile)
    const particleCount = isMobile ? 55 : 120;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 18;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pPositions[i * 3 + 2] = -0.8 - Math.random() * 6.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: '#e6b9c7',
      size: isMobile ? 0.04 : 0.048,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    worldGroup.add(particles);

    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 0.7;
      pointer.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      const w = window.innerWidth;
      const h = Math.max(window.innerHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const targetRingColor = new THREE.Color();
    const targetAccentColor = new THREE.Color();
    let scrollY = window.scrollY;
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let prev = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;
      const reduced = reducedRef.current;
      const dark = darkRef.current;
      const speedMult = reduced ? 0.06 : 1;
      elapsed += dt * speedMult;

      const mood = SECTION_MOODS[sectionRef.current] ?? SECTION_MOODS.home;

      // Smoothly interpolate theme colors
      targetRingColor.set(dark ? mood.ringColor : '#8a3f5e');
      targetAccentColor.set(dark ? mood.accentColor : '#695682');
      ringMat.color.lerp(targetRingColor, 1 - Math.exp(-2 * dt));
      crystalMat.color.lerp(targetRingColor, 1 - Math.exp(-2 * dt));
      octMat.color.lerp(targetAccentColor, 1 - Math.exp(-2 * dt));
      pMat.color.lerp(targetRingColor, 1 - Math.exp(-2 * dt));

      const opacityScale = dark ? 1 : 0.72;
      crystalMat.opacity = damp(crystalMat.opacity, 0.11 * opacityScale, 2.5, dt);
      octMat.opacity = damp(octMat.opacity, 0.095 * opacityScale, 2.5, dt);
      ringMat.opacity = damp(ringMat.opacity, 0.16 * opacityScale, 2.5, dt);
      pMat.opacity = damp(pMat.opacity, 0.34 * opacityScale, 2.5, dt);
      orb1Mat.opacity = damp(orb1Mat.opacity, 0.24 * opacityScale, 2.5, dt);

      point1.intensity = damp(point1.intensity, mood.lightIntensity * (dark ? 1 : 0.8), 2, dt);
      camera.position.z = damp(camera.position.z, mood.camZ, 1.8, dt);

      // Gentle morph of crystal & orbital ring toward active section mood
      crystal.position.x = damp(crystal.position.x, isMobile ? 0 : mood.geoPosX, 1.4, dt);
      crystal.position.y = damp(crystal.position.y, mood.geoPosY + Math.sin(elapsed * 0.5) * 0.18, 1.6, dt);
      const nextScale = damp(crystal.scale.x, mood.geoScale * (isMobile ? 0.75 : 1), 1.8, dt);
      crystal.scale.setScalar(nextScale);

      crystal.rotation.y += dt * 0.16 * speedMult;
      crystal.rotation.x += dt * 0.1 * speedMult;
      octa.rotation.y -= dt * 0.2 * speedMult;
      octa.rotation.z += dt * 0.12 * speedMult;
      octa.position.y = -1.2 + Math.sin(elapsed * 0.6 + 1.4) * 0.28;

      orb1.position.y = 2.2 + Math.sin(elapsed * 0.45) * 0.26;
      orb2.position.y = -2.0 + Math.cos(elapsed * 0.52) * 0.26;

      ring.rotation.x = damp(ring.rotation.x, mood.ringRotX, 1.6, dt);
      ring.rotation.y = damp(ring.rotation.y, mood.ringRotY + (scrollY * 0.00025), 1.8, dt);
      ring.rotation.z += dt * 0.08 * speedMult;

      particles.rotation.y += dt * mood.particleSpeed * speedMult;
      particles.rotation.x = Math.sin(elapsed * 0.18) * 0.06;

      // Subtle interactive mouse parallax across entire page
      worldGroup.rotation.y = damp(worldGroup.rotation.y, pointer.x * 0.18, 2.2, dt);
      worldGroup.rotation.x = damp(worldGroup.rotation.x, pointer.y * 0.14, 2.2, dt);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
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

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
