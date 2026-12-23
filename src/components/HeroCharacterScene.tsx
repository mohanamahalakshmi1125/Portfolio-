import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type InteractionZone = 'none' | 'left' | 'right' | 'center';

export type CharacterAnimState =
  | 'working'
  | 'look_left'
  | 'return_from_left'
  | 'look_right'
  | 'return_from_right'
  | 'notice'
  | 'excited'
  | 'remove_headset'
  | 'place_headset'
  | 'wave'
  | 'point_down'
  | 'idle_greeted';

interface HeroCharacterSceneProps {
  zone: InteractionZone;
  triggerGreetingNonce: number;
  reducedMotion: boolean;
  isDark: boolean;
  onStateChange: (state: CharacterAnimState, message: string | null) => void;
}

function damp(current: number, target: number, lambda: number, dt: number): number {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function createKnitTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 8) {
    const grad = ctx.createLinearGradient(x, 0, x + 8, 0);
    grad.addColorStop(0, '#5a5a5a');
    grad.addColorStop(0.5, '#b8b8b8');
    grad.addColorStop(1, '#5a5a5a');
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 8, 256);
  }
  ctx.strokeStyle = 'rgba(40,40,40,0.22)';
  ctx.lineWidth = 1.5;
  for (let y = 0; y < 256; y += 12) {
    for (let x = 0; x < 256; x += 8) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 4, y + 6);
      ctx.lineTo(x + 8, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createLaptopScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;
  const bg = ctx.createLinearGradient(0, 0, 512, 320);
  bg.addColorStop(0, '#1e1022');
  bg.addColorStop(1, '#3b1833');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Subtle top bar
  ctx.fillStyle = 'rgba(230,185,199,0.16)';
  ctx.fillRect(0, 0, 512, 24);
  ['#e5a6bf', '#c9b6df', '#b77b91'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(18 + i * 16, 12, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Minimal abstract code lines
  const lines = [
    [32, 54, 150, '#e5a6bf'],
    [54, 78, 230, '#f3dce5'],
    [54, 102, 180, '#c9b6df'],
    [76, 126, 260, '#b77b91'],
    [76, 150, 140, '#e6b9c7'],
    [54, 174, 210, '#f3dce5'],
    [32, 198, 110, '#e5a6bf'],
    [32, 234, 190, '#c9b6df'],
    [54, 258, 250, '#e6b9c7'],
    [54, 282, 160, '#b77b91'],
  ] as const;
  for (const [x, y, w, color] of lines) {
    ctx.fillStyle = color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.roundRect(x, y, w, 9, 4);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Soft AI preview card on right side
  ctx.fillStyle = 'rgba(229,166,191,0.12)';
  ctx.strokeStyle = 'rgba(229,166,191,0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(350, 56, 132, 196, 14);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#e5a6bf';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(416, 128, 30, 0, Math.PI * 1.45);
  ctx.stroke();

  ctx.fillStyle = 'rgba(230,185,199,0.55)';
  ctx.beginPath();
  ctx.roundRect(374, 182, 84, 8, 4);
  ctx.fill();
  ctx.fillStyle = 'rgba(201,182,223,0.45)';
  ctx.beginPath();
  ctx.roundRect(384, 202, 64, 7, 3.5);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface ArmRig {
  shoulder: THREE.Group;
  elbow: THREE.Group;
  wrist: THREE.Group;
  fingers: THREE.Group[];
  indexFinger: THREE.Group;
  thumb: THREE.Group;
}

function buildArm(
  side: -1 | 1,
  sweaterMat: THREE.Material,
  cuffMat: THREE.Material,
  skinMat: THREE.Material
): ArmRig {
  const shoulder = new THREE.Group();
  shoulder.position.set(side * 0.5, 0.72, 0.02);

  // Smooth shoulder cap
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.165, 24, 20), sweaterMat);
  cap.scale.set(1.0, 0.96, 0.98);
  shoulder.add(cap);

  // Upper arm
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.34, 12, 20), sweaterMat);
  upper.position.set(0, -0.24, 0);
  shoulder.add(upper);

  const elbow = new THREE.Group();
  elbow.position.set(0, -0.45, 0);
  shoulder.add(elbow);

  const elbowCap = new THREE.Mesh(new THREE.SphereGeometry(0.108, 18, 16), sweaterMat);
  elbow.add(elbowCap);

  // Forearm
  const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.32, 12, 20), sweaterMat);
  forearm.position.set(0, -0.22, 0);
  elbow.add(forearm);

  // Ribbed cuff
  const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.024, 10, 22), cuffMat);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.set(0, -0.39, 0);
  elbow.add(cuff);

  const wrist = new THREE.Group();
  wrist.position.set(0, -0.44, 0);
  elbow.add(wrist);

  // Sculpted hand palm
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.088, 20, 16), skinMat);
  palm.scale.set(0.86, 1.05, 0.52);
  palm.position.set(0, -0.055, 0);
  wrist.add(palm);

  const fingers: THREE.Group[] = [];
  let indexFinger!: THREE.Group;

  // 4 fingers (index is idx 0 closest to inner side)
  const fingerXOffsets = side === 1 ? [-0.052, -0.017, 0.018, 0.05] : [0.052, 0.017, -0.018, -0.05];
  const fingerLengths = [0.095, 0.105, 0.096, 0.078];
  fingerXOffsets.forEach((fx, idx) => {
    const fGroup = new THREE.Group();
    fGroup.position.set(fx, -0.115, 0);
    const seg = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.016, fingerLengths[idx], 6, 10),
      skinMat
    );
    seg.position.set(0, -fingerLengths[idx] * 0.52, 0);
    fGroup.add(seg);
    wrist.add(fGroup);
    fingers.push(fGroup);
    if (idx === 0) indexFinger = fGroup;
  });

  // Thumb
  const thumb = new THREE.Group();
  thumb.position.set(side * -0.072, -0.05, 0.025);
  thumb.rotation.z = side * -0.58;
  const thumbMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.019, 0.068, 6, 10), skinMat);
  thumbMesh.position.set(0, -0.036, 0);
  thumb.add(thumbMesh);
  wrist.add(thumb);

  return { shoulder, elbow, wrist, fingers, indexFinger, thumb };
}

function buildCompleteHeadset(
  bandMat: THREE.Material,
  cupMat: THREE.Material,
  roseGoldMat: THREE.Material,
  cushionMat: THREE.Material
): THREE.Group {
  const headset = new THREE.Group();

  // Padded headband arc sweeping cleanly over the crown of her head
  const bandCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.56, 0.05, 0),
    new THREE.Vector3(-0.52, 0.44, 0),
    new THREE.Vector3(-0.28, 0.65, 0),
    new THREE.Vector3(0, 0.71, 0),
    new THREE.Vector3(0.28, 0.65, 0),
    new THREE.Vector3(0.52, 0.44, 0),
    new THREE.Vector3(0.56, 0.05, 0),
  ]);
  const band = new THREE.Mesh(new THREE.TubeGeometry(bandCurve, 44, 0.044, 14, false), bandMat);
  headset.add(band);

  // Inner soft cushion strip under headband crown
  const innerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.32, 0.57, 0),
    new THREE.Vector3(0, 0.662, 0),
    new THREE.Vector3(0.32, 0.57, 0),
  ]);
  const innerPad = new THREE.Mesh(new THREE.TubeGeometry(innerCurve, 24, 0.028, 10, false), cushionMat);
  headset.add(innerPad);

  // Left & Right ear cups + slider forks
  ([-1, 1] as const).forEach((side) => {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.14, 12), roseGoldMat);
    fork.position.set(side * 0.555, 0.05, 0);
    headset.add(fork);

    const cupGroup = new THREE.Group();
    cupGroup.position.set(side * 0.51, -0.02, 0.01);

    // Outer matte burgundy shell
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.18, 0.115, 28), cupMat);
    shell.rotation.z = Math.PI / 2;
    shell.scale.set(1.08, 1, 0.94);
    cupGroup.add(shell);

    // Rose-gold outer accent ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.012, 12, 32), roseGoldMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(side * 0.058, 0, 0);
    ring.scale.set(1, 1.06, 1);
    cupGroup.add(ring);

    // Center subtle metallic medallion
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.016, 20), roseGoldMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(side * 0.062, 0, 0);
    cupGroup.add(cap);

    // Plush ear cushion facing inward
    const pad = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.048, 14, 28), cushionMat);
    pad.rotation.y = Math.PI / 2;
    pad.position.set(side * -0.065, 0, 0);
    pad.scale.set(1, 1.06, 1);
    cupGroup.add(pad);

    headset.add(cupGroup);
  });

  return headset;
}

export function HeroCharacterScene({
  zone,
  triggerGreetingNonce,
  reducedMotion,
  isDark,
  onStateChange,
}: HeroCharacterSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const zoneRef = useRef<InteractionZone>(zone);
  const onStateChangeRef = useRef(onStateChange);
  const reducedMotionRef = useRef(reducedMotion);
  const greetingNonceRef = useRef(triggerGreetingNonce);
  const lightingThemeRef = useRef(isDark);

  useEffect(() => {
    zoneRef.current = zone;
  }, [zone]);

  useEffect(() => {
    onStateChangeRef.current = onStateChange;
  }, [onStateChange]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    greetingNonceRef.current = triggerGreetingNonce;
  }, [triggerGreetingNonce]);

  useEffect(() => {
    lightingThemeRef.current = isDark;
  }, [isDark]);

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      32,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 1.42, 6.85);
    camera.lookAt(0, 1.12, 0);

    // ===== CINEMATIC 3-POINT + SCREEN LIGHTING =====
    const ambient = new THREE.AmbientLight('#f2dbe6', 0.58);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff0f5', 1.85);
    keyLight.position.set(-2.8, 4.2, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 15;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Warm blush-rose signature rim light behind hair & shoulders
    const rimLight = new THREE.DirectionalLight('#e6b9c7', 1.55);
    rimLight.position.set(2.8, 2.9, -3.2);
    scene.add(rimLight);

    const backLeftRim = new THREE.DirectionalLight('#c9b6df', 0.95);
    backLeftRim.position.set(-3.2, 2.2, -2.5);
    scene.add(backLeftRim);

    const hemi = new THREE.HemisphereLight('#f0d8e4', '#261124', 0.65);
    scene.add(hemi);

    // Soft screen bounce light illuminating face & hands while working
    const screenLight = new THREE.PointLight('#e5a6bf', 1.15, 3.2);
    screenLight.position.set(0, 0.72, 1.0);
    scene.add(screenLight);

    // ===== MATERIALS =====
    const knitTex = createKnitTexture();
    const screenTex = createLaptopScreenTexture();

    const skinMat = new THREE.MeshStandardMaterial({
      color: '#d99e81',
      roughness: 0.56,
      metalness: 0.02,
      emissive: '#3e1e26',
      emissiveIntensity: 0.06,
    });
    const cheekMat = new THREE.MeshBasicMaterial({
      color: '#df7b8e',
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: '#1b1118',
      roughness: 0.42,
      metalness: 0.08,
      emissive: '#140812',
      emissiveIntensity: 0.14,
    });
    const sweaterMat = new THREE.MeshStandardMaterial({
      color: '#4a1c3a',
      roughness: 0.86,
      metalness: 0.04,
      bumpMap: knitTex,
      bumpScale: 0.018,
    });
    const cuffMat = new THREE.MeshStandardMaterial({
      color: '#3c152e',
      roughness: 0.9,
      metalness: 0.04,
    });
    const roseGoldMat = new THREE.MeshStandardMaterial({
      color: '#e8c0cc',
      roughness: 0.24,
      metalness: 0.86,
    });
    const headsetBandMat = new THREE.MeshStandardMaterial({
      color: '#3e1931',
      roughness: 0.42,
      metalness: 0.35,
    });
    const headsetCupMat = new THREE.MeshStandardMaterial({
      color: '#5a2346',
      roughness: 0.32,
      metalness: 0.48,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: '#21141e',
      roughness: 0.84,
      metalness: 0.05,
    });
    const scleraMat = new THREE.MeshStandardMaterial({
      color: '#fffafa',
      roughness: 0.12,
      metalness: 0.02,
    });
    const irisMat = new THREE.MeshStandardMaterial({
      color: '#3b211a',
      roughness: 0.15,
      metalness: 0.05,
    });
    const pupilMat = new THREE.MeshBasicMaterial({ color: '#0c080a' });
    const catchlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });
    const browMat = new THREE.MeshStandardMaterial({ color: '#1b1116', roughness: 0.65 });
    const lipMat = new THREE.MeshStandardMaterial({
      color: '#c96f82',
      roughness: 0.42,
      metalness: 0.05,
    });
    const laptopBodyMat = new THREE.MeshStandardMaterial({
      color: '#221825',
      roughness: 0.3,
      metalness: 0.72,
    });
    const keyMat = new THREE.MeshStandardMaterial({
      color: '#171019',
      roughness: 0.65,
      metalness: 0.25,
    });
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });

    // ===== ATMOSPHERIC 3D BACKGROUND RINGS & PARTICLES =====
    const envGroup = new THREE.Group();
    scene.add(envGroup);

    const ring1Mat = new THREE.MeshStandardMaterial({
      color: '#e5a6bf',
      roughness: 0.28,
      metalness: 0.75,
      transparent: true,
      opacity: 0.28,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.012, 12, 100), ring1Mat);
    ring1.position.set(0, 1.32, -1.65);
    ring1.rotation.set(1.18, 0.28, 0.25);
    envGroup.add(ring1);

    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#c9b6df',
      roughness: 0.32,
      metalness: 0.7,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.009, 10, 110), ring2Mat);
    ring2.position.set(0, 1.25, -2.1);
    ring2.rotation.set(-0.92, 0.35, -0.18);
    envGroup.add(ring2);

    // Subtle floating glow halo behind her head
    const haloMat = new THREE.MeshBasicMaterial({
      color: '#b77b91',
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(1.75, 28, 28), haloMat);
    halo.position.set(0, 1.48, -2.4);
    halo.scale.set(1.25, 1.0, 0.2);
    envGroup.add(halo);

    // Soft ambient neural particles
    const particleCount = 65;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + Math.random() * 2.6;
      const theta = Math.random() * Math.PI * 2;
      pPositions[i * 3] = Math.cos(theta) * r * 1.15;
      pPositions[i * 3 + 1] = 0.2 + Math.random() * 2.9;
      pPositions[i * 3 + 2] = -0.8 - Math.random() * 2.8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: '#e6b9c7',
      size: 0.045,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    envGroup.add(particles);

    // ===== CHARACTER ROOT =====
    const characterRoot = new THREE.Group();
    characterRoot.position.set(0, 0.0, 0);
    scene.add(characterRoot);

    // Minimal floating obsidian glass desk plane (sized to stay unclipped inside canvas)
    const deskMat = new THREE.MeshStandardMaterial({
      color: '#1b121f',
      roughness: 0.26,
      metalness: 0.45,
      transparent: true,
      opacity: 0.9,
    });
    const desk = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.68, 0.08, 48), deskMat);
    desk.position.set(0, 0.06, 0.68);
    desk.scale.set(1.12, 1, 0.56);
    desk.receiveShadow = true;
    characterRoot.add(desk);

    const deskTrim = new THREE.Mesh(
      new THREE.TorusGeometry(1.63, 0.0085, 10, 64),
      new THREE.MeshBasicMaterial({ color: '#e5a6bf', transparent: true, opacity: 0.36 })
    );
    deskTrim.rotation.x = Math.PI / 2;
    deskTrim.position.set(0, 0.102, 0.68);
    deskTrim.scale.set(1.12, 0.56, 1);
    characterRoot.add(deskTrim);

    // ===== TORSO =====
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.22, -0.1);
    characterRoot.add(torsoGroup);

    // Sculpted waist-up sweater torso using LatheGeometry for smooth feminine shoulders
    const torsoPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.40, 0.28),
      new THREE.Vector2(0.44, 0.56),
      new THREE.Vector2(0.49, 0.76),
      new THREE.Vector2(0.32, 0.89),
      new THREE.Vector2(0.18, 0.94),
      new THREE.Vector2(0.0, 0.95),
    ];
    const torsoMesh = new THREE.Mesh(new THREE.LatheGeometry(torsoPoints, 32), sweaterMat);
    torsoMesh.scale.set(1.06, 1.0, 0.66);
    torsoMesh.castShadow = true;
    torsoGroup.add(torsoMesh);

    // Cozy ribbed turtleneck collar
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.195, 0.18, 28), cuffMat);
    collar.position.set(0, 0.97, 0.02);
    collar.scale.set(1.02, 1, 0.92);
    torsoGroup.add(collar);

    const collarRim = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.025, 12, 28), cuffMat);
    collarRim.rotation.x = Math.PI / 2;
    collarRim.position.set(0, 1.055, 0.02);
    torsoGroup.add(collarRim);

    // Minimalist subtle rose-gold necklace pendant resting just over sweater
    const pendantChain = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.0045, 8, 28, Math.PI), roseGoldMat);
    pendantChain.position.set(0, 0.91, 0.2);
    pendantChain.rotation.set(0.36, 0, Math.PI);
    torsoGroup.add(pendantChain);
    const pendant = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), roseGoldMat);
    pendant.position.set(0, 0.74, 0.27);
    torsoGroup.add(pendant);

    // ===== NECK & HEAD =====
    const headPivot = new THREE.Group();
    headPivot.position.set(0, 1.08, 0.02);
    torsoGroup.add(headPivot);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.125, 0.24, 24), skinMat);
    neck.position.set(0, 0.06, 0);
    headPivot.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.44, 0.03);
    headPivot.add(headGroup);

    // Smooth sculpted face sphere slightly tapered to chin
    const faceGeo = new THREE.SphereGeometry(0.42, 40, 36);
    const posAttr = faceGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      let x = posAttr.getX(i);
      let y = posAttr.getY(i);
      let z = posAttr.getZ(i);
      // Slight gentle heart-shaped chin taper for friendly stylized silhouette
      if (y < 0) {
        const taper = 1 - Math.abs(y) * 0.32;
        x *= taper;
        if (z > 0) z *= 0.96 + Math.abs(y) * 0.08;
      }
      posAttr.setXYZ(i, x * 0.94, y * 1.04, z * 0.96);
    }
    faceGeo.computeVertexNormals();
    const headMesh = new THREE.Mesh(faceGeo, skinMat);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Soft ears + tiny gold stud earrings
    ([-1, 1] as const).forEach((side) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 14), skinMat);
      ear.scale.set(0.48, 0.96, 0.72);
      ear.position.set(side * 0.39, -0.02, -0.02);
      headGroup.add(ear);

      const stud = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), roseGoldMat);
      stud.position.set(side * 0.4, -0.085, 0.0);
      headGroup.add(stud);
    });

    // Cute soft nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 14), skinMat);
    nose.scale.set(0.88, 0.76, 1.08);
    nose.position.set(0, -0.045, 0.39);
    headGroup.add(nose);

    // Warm rosy blush cheeks
    const leftCheek = new THREE.Mesh(new THREE.CircleGeometry(0.078, 24), cheekMat);
    leftCheek.position.set(-0.20, -0.095, 0.335);
    leftCheek.rotation.y = -0.5;
    leftCheek.scale.set(1.25, 0.78, 1);
    headGroup.add(leftCheek);

    const rightCheek = leftCheek.clone();
    rightCheek.position.set(0.20, -0.095, 0.335);
    rightCheek.rotation.y = 0.5;
    headGroup.add(rightCheek);

    // Layered expressive eyes with animated gaze & eyelids
    const pupils: THREE.Group[] = [];
    const eyelids: THREE.Mesh[] = [];
    const brows: THREE.Mesh[] = [];

    ([-1, 1] as const).forEach((side) => {
      const eyeSocket = new THREE.Group();
      eyeSocket.position.set(side * 0.145, 0.045, 0.352);
      eyeSocket.rotation.y = side * 0.18;

      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.068, 24, 20), scleraMat);
      sclera.scale.set(1.02, 0.94, 0.56);
      eyeSocket.add(sclera);

      const pupilGroup = new THREE.Group();
      pupilGroup.position.set(0, 0, 0.029);
      const iris = new THREE.Mesh(new THREE.CircleGeometry(0.042, 22), irisMat);
      pupilGroup.add(iris);

      const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.024, 18), pupilMat);
      pupil.position.z = 0.002;
      pupilGroup.add(pupil);

      const catch1 = new THREE.Mesh(new THREE.CircleGeometry(0.011, 12), catchlightMat);
      catch1.position.set(0.014, 0.016, 0.004);
      pupilGroup.add(catch1);

      const catch2 = new THREE.Mesh(new THREE.CircleGeometry(0.0055, 10), catchlightMat);
      catch2.position.set(-0.013, -0.012, 0.004);
      pupilGroup.add(catch2);

      eyeSocket.add(pupilGroup);
      pupils.push(pupilGroup);

      // Eyelash arch
      const lashCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.068, 0.012, 0.022),
        new THREE.Vector3(0, 0.068, 0.036),
        new THREE.Vector3(0.068, 0.014, 0.02),
      ]);
      const lash = new THREE.Mesh(new THREE.TubeGeometry(lashCurve, 16, 0.01, 8, false), browMat);
      eyeSocket.add(lash);

      // Eyelid mesh for blinking
      const lid = new THREE.Mesh(
        new THREE.SphereGeometry(0.072, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
        skinMat
      );
      lid.scale.set(1.04, 0.98, 0.62);
      lid.position.set(0, 0.008, 0.004);
      lid.rotation.x = -0.95; // open position
      eyeSocket.add(lid);
      eyelids.push(lid);

      headGroup.add(eyeSocket);

      // Expressive eyebrow
      const browCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.065, -0.01, 0),
        new THREE.Vector3(0, 0.016, 0.01),
        new THREE.Vector3(0.065, -0.008, 0),
      ]);
      const brow = new THREE.Mesh(new THREE.TubeGeometry(browCurve, 14, 0.014, 8, false), browMat);
      brow.position.set(side * 0.148, 0.155, 0.365);
      brow.rotation.y = side * 0.18;
      headGroup.add(brow);
      brows.push(brow);
    });

    // Dynamic smile mouth group
    const mouthGroup = new THREE.Group();
    mouthGroup.position.set(0, -0.17, 0.372);
    headGroup.add(mouthGroup);

    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.095, 0.015, -0.015),
      new THREE.Vector3(-0.045, -0.025, 0.006),
      new THREE.Vector3(0, -0.036, 0.012),
      new THREE.Vector3(0.045, -0.025, 0.006),
      new THREE.Vector3(0.095, 0.015, -0.015),
    ]);
    const mouthMesh = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 22, 0.016, 10, false), lipMat);
    mouthGroup.add(mouthMesh);

    // Subtle open-smile fill (visible when excited / waving)
    const openSmileMat = new THREE.MeshBasicMaterial({
      color: '#fff6f8',
      transparent: true,
      opacity: 0,
    });
    const openSmile = new THREE.Mesh(
      new THREE.CircleGeometry(0.055, 18, Math.PI, Math.PI),
      openSmileMat
    );
    openSmile.position.set(0, -0.008, 0.003);
    openSmile.scale.set(1.25, 0.72, 1);
    mouthGroup.add(openSmile);

    // ===== SCULPTED DARK WAVY HALF-UP HAIR =====
    const hairGroup = new THREE.Group();
    headGroup.add(hairGroup);

    // Crown volume cap (kept high and swept back so eyes & brows are 100% clear)
    const crownCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.425, 36, 30, 0, Math.PI * 2, 0, Math.PI * 0.52),
      hairMat
    );
    crownCap.position.set(0, 0.11, -0.075);
    crownCap.scale.set(0.99, 1.0, 1.02);
    crownCap.rotation.x = -0.68;
    hairGroup.add(crownCap);

    // Back voluminous hair body cascading down behind shoulders
    const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.48, 30, 24), hairMat);
    backHair.position.set(0, -0.18, -0.22);
    backHair.scale.set(1.04, 1.24, 0.62);
    hairGroup.add(backHair);

    // Soft side-parted curtain bangs framing temples cleanly (never obscuring eyes)
    ([-1, 1] as const).forEach((side) => {
      const bangCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.04, 0.44, 0.22),
        new THREE.Vector3(side * 0.24, 0.39, 0.26),
        new THREE.Vector3(side * 0.37, 0.18, 0.21),
        new THREE.Vector3(side * 0.39, -0.12, 0.10),
      ]);
      const bang = new THREE.Mesh(new THREE.TubeGeometry(bangCurve, 22, 0.068, 12, false), hairMat);
      bang.scale.set(1, 1, 0.62);
      hairGroup.add(bang);

      // Flowing wavy locks cascading over back shoulders
      for (let k = 0; k < 3; k++) {
        const xBase = side * (0.24 + k * 0.095);
        const lockCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(xBase, 0.24, -0.08 - k * 0.04),
          new THREE.Vector3(xBase + side * 0.09, -0.05, -0.18 - k * 0.02),
          new THREE.Vector3(xBase + side * 0.03, -0.38, -0.12 - k * 0.03),
          new THREE.Vector3(xBase + side * 0.12, -0.68, -0.16),
        ]);
        const lock = new THREE.Mesh(
          new THREE.TubeGeometry(lockCurve, 24, 0.085 - k * 0.01, 10, false),
          hairMat
        );
        hairGroup.add(lock);
      }
    });

    // Subtle rose-gold hair clip accent for the half-up look
    const hairClip = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.12, 6, 10), roseGoldMat);
    hairClip.position.set(0.24, 0.33, 0.26);
    hairClip.rotation.set(0.2, 0.3, -0.95);
    hairGroup.add(hairClip);

    // ===== COMPLETE HEADSET (lives in torsoGroup so it can travel smoothly from head → neck!) =====
    const headsetGroup = buildCompleteHeadset(headsetBandMat, headsetCupMat, roseGoldMat, cushionMat);
    torsoGroup.add(headsetGroup);

    // ===== ARMS =====
    const leftArm = buildArm(-1, sweaterMat, cuffMat, skinMat);
    const rightArm = buildArm(1, sweaterMat, cuffMat, skinMat);
    torsoGroup.add(leftArm.shoulder);
    torsoGroup.add(rightArm.shoulder);

    // ===== SLEEK METALLIC LAPTOP =====
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, 0.115, 0.88);
    characterRoot.add(laptopGroup);

    // Laptop base deck
    const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.045, 0.96), laptopBodyMat);
    laptopBase.castShadow = true;
    laptopBase.receiveShadow = true;
    laptopGroup.add(laptopBase);

    // Subtle rose-gold trim strip along front edge
    const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(1.53, 0.01, 0.97), roseGoldMat);
    baseTrim.position.y = -0.018;
    laptopGroup.add(baseTrim);

    // Minimal sculpted keyboard key rows on top
    for (let row = 0; row < 4; row++) {
      const cols = row === 3 ? 8 : 11;
      for (let col = 0; col < cols; col++) {
        const w = row === 3 && col === 3 ? 0.28 : 0.095;
        const xOffset = (col - (cols - 1) / 2) * 0.118;
        const key = new THREE.Mesh(new THREE.BoxGeometry(w, 0.018, 0.075), keyMat);
        key.position.set(xOffset, 0.03, -0.26 + row * 0.1);
        laptopGroup.add(key);
      }
    }

    // Trackpad
    const trackpad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.008, 0.24), keyMat);
    trackpad.position.set(0, 0.025, 0.28);
    laptopGroup.add(trackpad);

    // Open lid hinged toward viewer (compact sleek profile so gesturing hands stay visible!)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.024, 0.45);
    lidPivot.rotation.x = 0.28; // angled slightly toward her
    laptopGroup.add(lidPivot);

    const lidShell = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.80, 0.034), laptopBodyMat);
    lidShell.position.set(0, 0.40, 0);
    lidShell.castShadow = true;
    lidPivot.add(lidShell);

    // Glowing code screen facing HER (negative Z inside lid)
    const screenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.30, 0.68), screenMat);
    screenPlane.position.set(0, 0.40, -0.02);
    screenPlane.rotation.y = Math.PI;
    lidPivot.add(screenPlane);

    // Outer metallic rose-gold minimalist diamond emblem facing viewer
    const logoDiamond = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.082, 0),
      roseGoldMat
    );
    logoDiamond.scale.set(0.85, 1.12, 0.18);
    logoDiamond.position.set(0, 0.41, 0.023);
    lidPivot.add(logoDiamond);

    const logoGlow = new THREE.Mesh(
      new THREE.RingGeometry(0.105, 0.122, 28),
      new THREE.MeshBasicMaterial({
        color: '#e5a6bf',
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
      })
    );
    logoGlow.position.set(0, 0.41, 0.020);
    lidPivot.add(logoGlow);

    // ===== STATE MACHINE & ANIMATION TARGETS =====
    let animState: CharacterAnimState = 'working';
    let stateTimer = 0;
    let greetingCompleted = false;
    let lastNonce = greetingNonceRef.current;
    let lastReportedMsg: string | null = '__init__';
    let lastZone: InteractionZone = 'none';
    let blinkTimer = 2.4;
    let blinkPhase = 0;

    // Reusable vector math (zero GC per frame)
    const tmpWorldHeadPos = new THREE.Vector3();
    const tmpTorsoLocal = new THREE.Vector3();
    const headQuat = new THREE.Quaternion();
    const neckQuat = new THREE.Quaternion();
    const eulerTmp = new THREE.Euler();

    // Smooth current pose values
    const pose = {
      headYaw: 0,
      headPitch: 0.24,
      headRoll: 0,
      eyeX: 0,
      eyeY: -0.014,
      browLift: 0,
      browTilt: 0,
      smileOpen: 0,
      smileScaleX: 0.94,
      cheekOpacity: 0.24,
      torsoBob: 0,
      torsoTiltX: 0.04,
      torsoYaw: 0,
      headsetBlend: 0, // 0 = ON ears, 0.45 = lifted clear above/forward, 1 = resting naturally on neck
      headsetLift: 0,  // extra vertical lift during removal
      headsetSpread: 1, // slight earcup spread when clearing hair
      // Left arm
      lShX: -0.95, lShY: -0.18, lShZ: -0.22, lElX: -0.78, lWrX: 0.25, lWrZ: 0, lCurl: 0.35,
      // Right arm
      rShX: -0.95, rShY: 0.18, rShZ: 0.22, rElX: -0.78, rWrX: 0.25, rWrZ: 0, rCurl: 0.35,
      rIndexExtend: 0,
    };

    const reportState = (next: CharacterAnimState, msg: string | null) => {
      if (msg !== lastReportedMsg) {
        lastReportedMsg = msg;
        onStateChangeRef.current(next, msg);
      }
    };

    const startGreetingSequence = () => {
      if (
        animState === 'notice' ||
        animState === 'excited' ||
        animState === 'remove_headset' ||
        animState === 'place_headset' ||
        animState === 'wave' ||
        animState === 'point_down'
      ) {
        return;
      }
      animState = 'notice';
      stateTimer = 0;
      reportState('notice', "Hey, it's you!");
    };

    // Initial state notification
    reportState('working', null);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      // Pull camera back comfortably so ENTIRE desk platform, laptop & head always fit cleanly!
      if (w < 430) {
        camera.position.z = 8.4;
        camera.position.y = 1.54;
      } else if (w < 680) {
        camera.position.z = 7.55;
        camera.position.y = 1.46;
      } else {
        camera.position.z = 6.85;
        camera.position.y = 1.42;
      }
      camera.lookAt(0, 1.10, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();

    let rafId = 0;
    let prevTime = performance.now();
    let elapsed = 0;

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;
      const isReduced = reducedMotionRef.current;
      elapsed += isReduced ? dt * 0.25 : dt;
      stateTimer += dt;

      // Adjust light mood & material contrast smoothly for light/dark theme
      const darkMode = lightingThemeRef.current;
      ambient.intensity = damp(ambient.intensity, darkMode ? 0.62 : 0.96, 4, dt);
      ring1Mat.opacity = damp(ring1Mat.opacity, darkMode ? 0.28 : 0.30, 4, dt);
      ring2Mat.opacity = damp(ring2Mat.opacity, darkMode ? 0.20 : 0.22, 4, dt);
      haloMat.opacity = damp(haloMat.opacity, darkMode ? 0.14 : 0.08, 4, dt);
      particleMat.opacity = damp(particleMat.opacity, darkMode ? 0.52 : 0.38, 4, dt);
      deskMat.color.set(darkMode ? '#1b121f' : '#4f2c46');
      hairMat.color.set(darkMode ? '#1d1219' : '#35222c');
      hairMat.roughness = darkMode ? 0.42 : 0.34;
      laptopBodyMat.color.set(darkMode ? '#221825' : '#48344b');

      // Explicit greeting trigger (mobile tap / keyboard button)
      if (greetingNonceRef.current !== lastNonce) {
        lastNonce = greetingNonceRef.current;
        if (animState === 'idle_greeted') {
          animState = 'wave';
          stateTimer = 0;
          reportState('wave', "Let's explore what I build.");
        } else {
          startGreetingSequence();
        }
      }

      // React to cursor zone changes cleanly (no jitter restarts!)
      const currentZone = zoneRef.current;
      if (currentZone !== lastZone) {
        lastZone = currentZone;
        if (currentZone === 'center') {
          if (!greetingCompleted && (animState === 'working' || animState === 'look_left' || animState === 'look_right' || animState === 'return_from_left' || animState === 'return_from_right')) {
            startGreetingSequence();
          } else if (animState === 'idle_greeted') {
            animState = 'wave';
            stateTimer = 0;
            reportState('wave', 'Hiiii! Ready to explore?');
          }
        } else if (currentZone === 'left' && (animState === 'working' || animState === 'return_from_left' || animState === 'return_from_right')) {
          animState = 'look_left';
          stateTimer = 0;
          reportState('look_left', 'Anyone here on the left?');
        } else if (currentZone === 'right' && (animState === 'working' || animState === 'return_from_left' || animState === 'return_from_right')) {
          animState = 'look_right';
          stateTimer = 0;
          reportState('look_right', 'Anyone here on the right?');
        } else if (currentZone === 'left' && animState === 'idle_greeted') {
          animState = 'look_left';
          stateTimer = 0;
          reportState('look_left', 'Anyone here on the left?');
        } else if (currentZone === 'right' && animState === 'idle_greeted') {
          animState = 'look_right';
          stateTimer = 0;
          reportState('look_right', 'Anyone here on the right?');
        }
      }

      // Advance timed state transitions
      switch (animState) {
        case 'look_left':
          if (stateTimer > 2.6) {
            animState = greetingCompleted ? 'idle_greeted' : 'return_from_left';
            stateTimer = 0;
            reportState(animState, null);
          }
          break;
        case 'return_from_left':
          if (stateTimer > 0.9) {
            animState = 'working';
            stateTimer = 0;
          }
          break;
        case 'look_right':
          if (stateTimer > 2.6) {
            animState = greetingCompleted ? 'idle_greeted' : 'return_from_right';
            stateTimer = 0;
            reportState(animState, null);
          }
          break;
        case 'return_from_right':
          if (stateTimer > 0.9) {
            animState = 'working';
            stateTimer = 0;
          }
          break;
        case 'notice':
          if (stateTimer > 1.05) {
            animState = 'excited';
            stateTimer = 0;
            reportState('excited', 'Hiiii!');
          }
          break;
        case 'excited':
          if (stateTimer > 0.95) {
            animState = 'remove_headset';
            stateTimer = 0;
            reportState('remove_headset', 'Welcome to my portfolio.');
          }
          break;
        case 'remove_headset':
          if (stateTimer > 1.05) {
            animState = 'place_headset';
            stateTimer = 0;
          }
          break;
        case 'place_headset':
          if (stateTimer > 1.15) {
            animState = 'wave';
            stateTimer = 0;
            reportState('wave', "Let's explore what I build.");
          }
          break;
        case 'wave':
          if (stateTimer > 2.4) {
            animState = 'point_down';
            stateTimer = 0;
            reportState('point_down', "Let's explore what I build.");
          }
          break;
        case 'point_down':
          if (stateTimer > 2.5) {
            animState = 'idle_greeted';
            greetingCompleted = true;
            stateTimer = 0;
            reportState('idle_greeted', null);
          }
          break;
        default:
          break;
      }

      // ===== DEFINE TARGET POSE FOR EACH OF THE 12 STATES =====
      const breath = Math.sin(elapsed * 2.1) * 0.018;
      const typePulseL = Math.sin(elapsed * 11.2) * 0.045;
      const typePulseR = Math.cos(elapsed * 10.6 + 1.2) * 0.045;
      const waveOsc = Math.sin(elapsed * 9.8);

      let tHeadYaw = 0;
      let tHeadPitch = 0.09;
      let tHeadRoll = 0;
      let tEyeX = 0;
      let tEyeY = -0.008;
      let tBrowLift = 0;
      let tBrowTilt = 0;
      let tSmileOpen = 0;
      let tSmileX = 0.94;
      let tCheek = 0.22;
      let tTorsoBob = breath;
      let tTorsoTiltX = 0.045;
      let tTorsoYaw = 0;
      let tHeadsetBlend = greetingCompleted ? 1 : 0;
      let tHeadsetLift = 0;
      let tHeadsetSpread = 1;

      // Default typing arms
      let tlShX = -0.96 + typePulseL;
      let tlShY = -0.22;
      let tlShZ = -0.22;
      let tlElX = -0.82 - typePulseL * 0.8;
      let tlWrX = 0.3;
      let tlWrZ = 0;
      let tlCurl = 0.42;

      let trShX = -0.96 + typePulseR;
      let trShY = 0.22;
      let trShZ = 0.22;
      let trElX = -0.82 - typePulseR * 0.8;
      let trWrX = 0.3;
      let trWrZ = 0;
      let trCurl = 0.42;
      let trIndexExt = 0;

      if (animState === 'look_left') {
        tHeadYaw = -0.62;
        tHeadPitch = 0.02;
        tHeadRoll = 0.08;
        tEyeX = -0.022;
        tEyeY = 0.005;
        tBrowLift = 0.024;
        tBrowTilt = 0.14;
        tSmileX = 1.02;
        tTorsoYaw = -0.18;
        tTorsoTiltX = 0.01;
        // Pause typing smoothly
        tlShX = -0.86; tlElX = -0.78;
        trShX = -0.86; trElX = -0.78;
      } else if (animState === 'look_right') {
        tHeadYaw = 0.62;
        tHeadPitch = 0.02;
        tHeadRoll = -0.08;
        tEyeX = 0.022;
        tEyeY = 0.005;
        tBrowLift = 0.024;
        tBrowTilt = -0.14;
        tSmileX = 1.02;
        tTorsoYaw = 0.18;
        tTorsoTiltX = 0.01;
        tlShX = -0.86; tlElX = -0.78;
        trShX = -0.86; trElX = -0.78;
      } else if (animState === 'notice') {
        tHeadYaw = 0;
        tHeadPitch = -0.04;
        tHeadRoll = 0.04;
        tEyeX = 0;
        tEyeY = 0.004;
        tBrowLift = 0.042;
        tSmileOpen = 0.42;
        tSmileX = 1.06;
        tCheek = 0.34;
        tTorsoBob = breath + 0.032;
        tTorsoTiltX = -0.02;
        tHeadsetBlend = 0;
        tlShX = -0.72; trShX = -0.72;
        tlElX = -0.88; trElX = -0.88;
      } else if (animState === 'excited') {
        tHeadYaw = 0;
        tHeadPitch = -0.06;
        tHeadRoll = Math.sin(elapsed * 8) * 0.05;
        tEyeX = 0;
        tEyeY = 0.004;
        tBrowLift = 0.05;
        tSmileOpen = 0.92;
        tSmileX = 1.2;
        tCheek = 0.44;
        tTorsoBob = breath + Math.abs(Math.sin(elapsed * 6.5)) * 0.055;
        tTorsoTiltX = -0.04;
        tHeadsetBlend = 0;
        // Hands raise eagerly toward ear cups
        tlShX = -2.15; tlShY = -0.18; tlShZ = -0.58; tlElX = -1.42; tlWrX = -0.15; tlCurl = 0.25;
        trShX = -2.15; trShY = 0.18; trShZ = 0.58; trElX = -1.42; trWrX = -0.15; trCurl = 0.25;
      } else if (animState === 'remove_headset') {
        // Hands grip complete headset ears and lift up/forward cleanly over hair
        tHeadYaw = 0;
        tHeadPitch = 0.02;
        tEyeY = 0.002;
        tBrowLift = 0.03;
        tSmileOpen = 0.72;
        tSmileX = 1.15;
        tCheek = 0.38;
        tTorsoTiltX = -0.02;
        tHeadsetBlend = 0.34;
        tHeadsetLift = 0.22;
        tHeadsetSpread = 1.1;
        tlShX = -2.32; tlShY = -0.22; tlShZ = -0.52; tlElX = -1.25; tlWrX = 0.1; tlCurl = 0.65;
        trShX = -2.32; trShY = 0.22; trShZ = 0.52; trElX = -1.25; trWrX = 0.1; trCurl = 0.65;
      } else if (animState === 'place_headset') {
        // Complete headset arcs forward and smoothly rests down around her neck!
        tHeadYaw = 0;
        tHeadPitch = 0.08;
        tEyeY = 0;
        tBrowLift = 0.02;
        tSmileOpen = 0.55;
        tSmileX = 1.12;
        tCheek = 0.34;
        tTorsoTiltX = 0.0;
        tHeadsetBlend = 1.0;
        tHeadsetLift = 0;
        tHeadsetSpread = 1.03;
        tlShX = -1.25; tlShY = -0.35; tlShZ = -0.32; tlElX = -1.55; tlWrX = 0.1; tlCurl = 0.48;
        trShX = -1.25; trShY = 0.35; trShZ = 0.32; trElX = -1.55; trWrX = 0.1; trCurl = 0.48;
      } else if (animState === 'wave') {
        tHeadYaw = 0.08;
        tHeadPitch = -0.03;
        tHeadRoll = -0.08 + Math.sin(elapsed * 4.5) * 0.03;
        tEyeX = 0.002;
        tEyeY = 0.004;
        tBrowLift = 0.036;
        tSmileOpen = 0.88;
        tSmileX = 1.18;
        tCheek = 0.4;
        tTorsoTiltX = -0.02;
        tTorsoYaw = -0.06;
        tHeadsetBlend = 1.0;
        // Left hand relaxes near laptop edge
        tlShX = -0.78; tlShY = -0.22; tlShZ = -0.24; tlElX = -0.9; tlWrX = 0.35; tlCurl = 0.3;
        // Right arm raises cheerfully and waves!
        trShX = -0.42;
        trShY = 0.12;
        trShZ = 2.02 + waveOsc * 0.16;
        trElX = -0.18;
        trWrZ = waveOsc * 0.38;
        trWrX = 0.08;
        trCurl = 0.08;
      } else if (animState === 'point_down') {
        tHeadYaw = 0.04;
        tHeadPitch = 0.14;
        tHeadRoll = -0.04;
        tEyeY = -0.015;
        tBrowLift = 0.026;
        tSmileOpen = 0.48;
        tSmileX = 1.12;
        tCheek = 0.32;
        tTorsoTiltX = 0.05;
        tHeadsetBlend = 1.0;
        tlShX = -0.78; tlShY = -0.22; tlShZ = -0.24; tlElX = -0.9; tlWrX = 0.3; tlCurl = 0.32;
        // Right arm sweeps out clearly past laptop right edge pointing downward!
        trShX = -0.82;
        trShY = 0.34;
        trShZ = 0.88;
        trElX = -0.18;
        trWrX = 0.38;
        trWrZ = 0.12;
        trCurl = 0.94;
        trIndexExt = 1;
      } else if (animState === 'idle_greeted') {
        tHeadYaw = Math.sin(elapsed * 0.7) * 0.05;
        tHeadPitch = 0.02 + Math.sin(elapsed * 0.9) * 0.02;
        tHeadRoll = Math.sin(elapsed * 0.55) * 0.025;
        tEyeY = 0.002;
        tSmileX = 1.08;
        tSmileOpen = 0.25;
        tCheek = 0.28;
        tTorsoTiltX = 0.0;
        tHeadsetBlend = 1.0;
        tlShX = -0.78; tlElX = -0.88;
        trShX = -0.78; trElX = -0.88;
      }

      // Smooth damped interpolation
      const speed = animState === 'excited' || animState === 'wave' ? 6.5 : 4.8;
      pose.headYaw = damp(pose.headYaw, tHeadYaw, speed, dt);
      pose.headPitch = damp(pose.headPitch, tHeadPitch, speed, dt);
      pose.headRoll = damp(pose.headRoll, tHeadRoll, speed, dt);
      pose.eyeX = damp(pose.eyeX, tEyeX, 8, dt);
      pose.eyeY = damp(pose.eyeY, tEyeY, 8, dt);
      pose.browLift = damp(pose.browLift, tBrowLift, 6, dt);
      pose.browTilt = damp(pose.browTilt, tBrowTilt, 6, dt);
      pose.smileOpen = damp(pose.smileOpen, tSmileOpen, 6, dt);
      pose.smileScaleX = damp(pose.smileScaleX, tSmileX, 6, dt);
      pose.cheekOpacity = damp(pose.cheekOpacity, tCheek, 5, dt);
      pose.torsoBob = damp(pose.torsoBob, tTorsoBob, 5, dt);
      pose.torsoTiltX = damp(pose.torsoTiltX, tTorsoTiltX, 4.5, dt);
      pose.torsoYaw = damp(pose.torsoYaw, tTorsoYaw, 4.5, dt);

      pose.headsetBlend = damp(pose.headsetBlend, tHeadsetBlend, 3.8, dt);
      pose.headsetLift = damp(pose.headsetLift, tHeadsetLift, 5, dt);
      pose.headsetSpread = damp(pose.headsetSpread, tHeadsetSpread, 5, dt);

      pose.lShX = damp(pose.lShX, tlShX, 5.5, dt);
      pose.lShY = damp(pose.lShY, tlShY, 5.5, dt);
      pose.lShZ = damp(pose.lShZ, tlShZ, 5.5, dt);
      pose.lElX = damp(pose.lElX, tlElX, 5.5, dt);
      pose.lWrX = damp(pose.lWrX, tlWrX, 5.5, dt);
      pose.lWrZ = damp(pose.lWrZ, tlWrZ, 5.5, dt);
      pose.lCurl = damp(pose.lCurl, tlCurl, 6, dt);

      pose.rShX = damp(pose.rShX, trShX, 5.8, dt);
      pose.rShY = damp(pose.rShY, trShY, 5.8, dt);
      pose.rShZ = damp(pose.rShZ, trShZ, 5.8, dt);
      pose.rElX = damp(pose.rElX, trElX, 5.8, dt);
      pose.rWrX = damp(pose.rWrX, trWrX, 5.8, dt);
      pose.rWrZ = damp(pose.rWrZ, trWrZ, 5.8, dt);
      pose.rCurl = damp(pose.rCurl, trCurl, 6, dt);
      pose.rIndexExtend = damp(pose.rIndexExtend, trIndexExt, 7, dt);

      // Apply torso & head pose
      torsoGroup.position.y = 0.22 + pose.torsoBob;
      torsoGroup.rotation.x = pose.torsoTiltX;
      torsoGroup.rotation.y = pose.torsoYaw;

      headPivot.rotation.set(pose.headPitch, pose.headYaw, pose.headRoll);

      // Natural blinking
      blinkTimer -= dt;
      if (blinkTimer <= 0) {
        blinkPhase = 1;
        blinkTimer = 2.6 + Math.random() * 2.8;
      }
      if (blinkPhase > 0) {
        blinkPhase = Math.max(0, blinkPhase - dt * 5.2);
      }
      const lidClose = blinkPhase > 0 ? Math.sin(blinkPhase * Math.PI) : 0;
      eyelids.forEach((lid) => {
        lid.rotation.x = THREE.MathUtils.lerp(-1.22, 0.26, lidClose);
      });

      // Apply eye gaze & eyebrows & smile
      pupils.forEach((p) => {
        p.position.x = pose.eyeX;
        p.position.y = pose.eyeY;
      });
      brows.forEach((b, i) => {
        b.position.y = 0.155 + pose.browLift;
        b.rotation.z = (i === 0 ? 1 : -1) * pose.browTilt;
      });
      mouthGroup.scale.set(pose.smileScaleX, 1 + pose.smileOpen * 0.22, 1);
      openSmileMat.opacity = pose.smileOpen * 0.9;
      cheekMat.opacity = pose.cheekOpacity;

      // Apply arms & finger curls
      leftArm.shoulder.rotation.set(pose.lShX, pose.lShY, pose.lShZ);
      leftArm.elbow.rotation.set(pose.lElX, 0, 0);
      leftArm.wrist.rotation.set(pose.lWrX, 0, pose.lWrZ);
      leftArm.fingers.forEach((f) => {
        f.rotation.x = -pose.lCurl * 1.1;
      });

      rightArm.shoulder.rotation.set(pose.rShX, pose.rShY, pose.rShZ);
      rightArm.elbow.rotation.set(pose.rElX, 0, 0);
      rightArm.wrist.rotation.set(pose.rWrX, 0, pose.rWrZ);
      rightArm.fingers.forEach((f, idx) => {
        if (idx === 0) {
          // Index finger stays straight when pointing down!
          f.rotation.x = THREE.MathUtils.lerp(-pose.rCurl * 1.1, 0.05, pose.rIndexExtend);
        } else {
          f.rotation.x = -pose.rCurl * 1.15;
        }
      });

      // ===== CONTINUOUS PHYSICAL HEADSET INTERPOLATION (HEAD -> LIFTED -> NECK) =====
      torsoGroup.updateMatrixWorld(true);
      // Compute head position inside torsoGroup space
      headGroup.getWorldPosition(tmpWorldHeadPos);
      tmpTorsoLocal.copy(tmpWorldHeadPos);
      torsoGroup.worldToLocal(tmpTorsoLocal);

      // On-head quaternion inside torsoGroup
      headQuat.setFromEuler(eulerTmp.set(pose.headPitch, pose.headYaw, pose.headRoll));

      // Resting-around-neck transform inside torsoGroup (tilted forward around her turtleneck!)
      const neckPosX = 0;
      const neckPosY = 1.00;
      const neckPosZ = 0.25;
      neckQuat.setFromEuler(eulerTmp.set(1.26, 0, 0));

      const b = THREE.MathUtils.smoothstep(pose.headsetBlend, 0, 1);
      // Parabolic forward arc so the headset always clears her chin & hair naturally
      const arcZ = Math.sin(b * Math.PI) * 0.26;
      const arcY = pose.headsetLift + Math.sin(b * Math.PI) * 0.12;

      headsetGroup.position.set(
        THREE.MathUtils.lerp(tmpTorsoLocal.x, neckPosX, b),
        THREE.MathUtils.lerp(tmpTorsoLocal.y + 0.04, neckPosY, b) + arcY,
        THREE.MathUtils.lerp(tmpTorsoLocal.z, neckPosZ, b) + arcZ
      );
      headsetGroup.quaternion.slerpQuaternions(headQuat, neckQuat, b);
      const scaleNeck = THREE.MathUtils.lerp(1.0, 0.68, b);
      headsetGroup.scale.set(
        scaleNeck * pose.headsetSpread,
        scaleNeck * THREE.MathUtils.lerp(1.0, 0.78, b),
        scaleNeck
      );

      // Ambient orbital rings & particles
      ring1.rotation.z += dt * (isReduced ? 0.03 : 0.14);
      ring2.rotation.z -= dt * (isReduced ? 0.02 : 0.09);
      particles.rotation.y += dt * (isReduced ? 0.01 : 0.04);
      screenLight.intensity = 1.05 + Math.sin(elapsed * 3.1) * 0.12;

      // Subtle camera parallax per zone (character does NOT follow cursor!)
      const targetCamX = currentZone === 'left' ? -0.18 : currentZone === 'right' ? 0.18 : 0;
      camera.position.x = damp(camera.position.x, targetCamX, 1.8, dt);
      camera.lookAt(0, 1.12, 0);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      knitTex.dispose();
      screenTex.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) {
            mat.forEach((m) => m.dispose());
          } else {
            mat.dispose();
          }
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
      className="relative h-full w-full select-none"
      aria-label="Interactive 3D animated developer character sitting behind a laptop wearing a headset"
    />
  );
}
