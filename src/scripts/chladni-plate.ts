import * as THREE from 'three';

export interface ChladniMode {
  id: string;
  m: number;
  n: number;
}

export interface ChladniController {
  setMode: (index: number, exciteBurst?: boolean) => void;
  bowPulse: () => void;
  setPaused: (paused: boolean) => void;
  isPaused: () => boolean;
  dispose: () => void;
}

const VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aEnergy;
  attribute float aSeed;

  uniform float uPixelRatio;
  uniform float uTime;

  varying float vEnergy;
  varying float vSeed;
  varying float vShimmer;

  void main() {
    vEnergy = aEnergy;
    vSeed = aSeed;
    vShimmer = 0.5 + 0.5 * sin(uTime * 2.1 + aSeed * 37.0 + position.x * 4.5 + position.y * 4.5);

    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float size = aSize * uPixelRatio * (1.0 + aEnergy * 0.42);
    gl_PointSize = clamp(size, 1.25, 5.2);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying float vEnergy;
  varying float vSeed;
  varying float vShimmer;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    float grain = smoothstep(0.5, 0.14, d);

    vec3 settledCool = vec3(0.79, 0.83, 0.90);
    vec3 settledBright = vec3(0.96, 0.97, 0.99);
    vec3 baseColor = mix(settledCool, settledBright, vSeed);

    vec3 tungstenAmber = vec3(0.90, 0.58, 0.28);
    float kineticGlow = smoothstep(0.10, 0.82, vEnergy);
    float ambientAmber = step(0.84, vSeed) * (0.68 + 0.32 * vShimmer);
    float amberMix = clamp(max(kineticGlow * 0.92, ambientAmber), 0.0, 0.96);

    vec3 color = mix(baseColor, tungstenAmber, amberMix);
    float alpha = grain * mix(0.90, 0.78, kineticGlow) * (0.76 + 0.24 * vSeed);
    gl_FragColor = vec4(color, alpha);
  }
`;

const PLATE_LIMIT = 0.96;
const FRAME_EXTENT = 1.01;
const CAMERA_PAD = 1.05;

export function mountChladniPlate(
  container: HTMLElement,
  modes: ChladniMode[],
  initialModeIndex = 0
): ChladniController | null {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotionQuery.matches) {
    return null;
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  const isCompact = window.innerWidth < 768;
  const particleCount = isCompact ? 11500 : 25000;
  const maxDpr = Math.min(window.devicePixelRatio || 1, 2);

  renderer.setPixelRatio(maxDpr);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = 'chladni-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-CAMERA_PAD, CAMERA_PAD, CAMERA_PAD, -CAMERA_PAD, 0.1, 10);
  camera.position.z = 2;

  // Etched square plate bezel + corner tick marks rendered in exact plate coordinates
  // so sand grains (clamped to +/-0.96) can never overhang the frame at any viewport ratio.
  const framePts = new Float32Array([
    -FRAME_EXTENT, -FRAME_EXTENT, -0.1,
     FRAME_EXTENT, -FRAME_EXTENT, -0.1,
     FRAME_EXTENT,  FRAME_EXTENT, -0.1,
    -FRAME_EXTENT,  FRAME_EXTENT, -0.1,
  ]);
  const frameGeo = new THREE.BufferGeometry();
  frameGeo.setAttribute('position', new THREE.BufferAttribute(framePts, 3));
  const frameMat = new THREE.LineBasicMaterial({ color: 0x252c3b, transparent: true, opacity: 0.78 });
  const frameLoop = new THREE.LineLoop(frameGeo, frameMat);
  scene.add(frameLoop);

  const tick = 0.045;
  const tickPts = new Float32Array([
    // mid-edge tuning notches
    0, FRAME_EXTENT, -0.05, 0, FRAME_EXTENT - tick, -0.05,
    0, -FRAME_EXTENT, -0.05, 0, -FRAME_EXTENT + tick, -0.05,
    FRAME_EXTENT, 0, -0.05, FRAME_EXTENT - tick, 0, -0.05,
    -FRAME_EXTENT, 0, -0.05, -FRAME_EXTENT + tick, 0, -0.05,
  ]);
  const tickGeo = new THREE.BufferGeometry();
  tickGeo.setAttribute('position', new THREE.BufferAttribute(tickPts, 3));
  const tickMat = new THREE.LineBasicMaterial({ color: 0xe59348, transparent: true, opacity: 0.55 });
  const tickLines = new THREE.LineSegments(tickGeo, tickMat);
  scene.add(tickLines);

  const positions = new Float32Array(particleCount * 3);
  const velocities = new Float32Array(particleCount * 2);
  const sizes = new Float32Array(particleCount);
  const energies = new Float32Array(particleCount);
  const seeds = new Float32Array(particleCount);

  let rngState = 1337429;
  const rand = (): number => {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  const warmStart = Math.floor(particleCount * 0.86);
  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    const isWarm = i >= warmStart;
    // Map seed into [0, 0.83) for cool quartz and [0.85, 1.0) for warm tungsten grains drawn last
    const seed = isWarm ? 0.85 + rand() * 0.15 : rand() * 0.83;
    positions[i3] = (rand() * 2 - 1) * PLATE_LIMIT;
    positions[i3 + 1] = (rand() * 2 - 1) * PLATE_LIMIT;
    positions[i3 + 2] = isWarm ? 0.02 : 0;
    sizes[i] = isWarm ? 2.1 + rand() * 1.1 : 1.35 + rand() * 1.35;
    energies[i] = 0.16;
    seeds[i] = seed;
  }

  const geometry = new THREE.BufferGeometry();
  const positionAttr = new THREE.BufferAttribute(positions, 3);
  positionAttr.setUsage(THREE.DynamicDrawUsage);
  const energyAttr = new THREE.BufferAttribute(energies, 1);
  energyAttr.setUsage(THREE.DynamicDrawUsage);

  geometry.setAttribute('position', positionAttr);
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aEnergy', energyAttr);
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

  const material = new THREE.ShaderMaterial({
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    uniforms: {
      uPixelRatio: { value: maxDpr },
      uTime: { value: 0 },
    },
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  let targetM = modes[initialModeIndex]?.m ?? 1;
  let targetN = modes[initialModeIndex]?.n ?? 3;
  let currentM = targetM;
  let currentN = targetN;

  let globalExcite = 0.24;
  let paused = false;
  let isVisible = true;
  let disposed = false;
  let rafId = 0;
  let elapsed = 0;

  const pointer = { x: 0, y: 0, active: false, pressing: false, speed: 0 };

  const preSettle = (steps: number) => {
    const halfPi = Math.PI * 0.5;
    const mPi = currentM * Math.PI;
    const nPi = currentN * Math.PI;
    for (let s = 0; s < steps; s++) {
      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        let x = positions[i3];
        let y = positions[i3 + 1];
        const u = (x + 1) * 0.5;
        const v = (y + 1) * 0.5;

        const cnu = Math.cos(nPi * u);
        const cmv = Math.cos(mPi * v);
        const cmu = Math.cos(mPi * u);
        const cnv = Math.cos(nPi * v);
        const z = cnu * cmv + cmu * cnv;
        const absZ = Math.abs(z);

        const dzdx = (-currentN * halfPi * Math.sin(nPi * u) * cmv) - (currentM * halfPi * Math.sin(mPi * u) * cnv);
        const dzdy = (-currentM * halfPi * cnu * Math.sin(mPi * v)) - (currentN * halfPi * cmu * Math.sin(nPi * v));
        const gradMag = Math.sqrt(dzdx * dzdx + dzdy * dzdy);

        if (gradMag < 0.36) {
          // Escape zero-gradient crossings and saddles cleanly instead of clumping
          x += (rand() - 0.5) * 0.16;
          y += (rand() - 0.5) * 0.16;
        } else {
          const step = 0.052 / (gradMag + 0.18);
          x -= z * dzdx * step + (rand() - 0.5) * absZ * 0.022;
          y -= z * dzdy * step + (rand() - 0.5) * absZ * 0.022;
        }

        if (x < -PLATE_LIMIT || x > PLATE_LIMIT) x = (rand() * 2 - 1) * (PLATE_LIMIT - 0.03);
        if (y < -PLATE_LIMIT || y > PLATE_LIMIT) y = (rand() * 2 - 1) * (PLATE_LIMIT - 0.03);
        positions[i3] = x;
        positions[i3 + 1] = y;
        energies[i] = Math.min(1, absZ * 0.42);
      }
    }
    positionAttr.needsUpdate = true;
    energyAttr.needsUpdate = true;
  };

  preSettle(28);

  const resize = () => {
    const rect = container.getBoundingClientRect();
    const width = Math.max(1, Math.floor(rect.width));
    const height = Math.max(1, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    material.uniforms.uPixelRatio.value = dpr;

    const aspect = width / height;
    if (aspect >= 1) {
      camera.left = -CAMERA_PAD * aspect;
      camera.right = CAMERA_PAD * aspect;
      camera.top = CAMERA_PAD;
      camera.bottom = -CAMERA_PAD;
    } else {
      camera.left = -CAMERA_PAD;
      camera.right = CAMERA_PAD;
      camera.top = CAMERA_PAD / aspect;
      camera.bottom = -CAMERA_PAD / aspect;
    }
    camera.updateProjectionMatrix();
  };

  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { threshold: 0.02 }
  );
  intersectionObserver.observe(container);

  const updatePointerFromClient = (clientX: number, clientY: number) => {
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((clientY - rect.top) / rect.height) * 2 - 1);
    const aspect = rect.width / rect.height;
    const px = aspect >= 1 ? nx * CAMERA_PAD * aspect : nx * CAMERA_PAD;
    const py = aspect >= 1 ? ny * CAMERA_PAD : (ny * CAMERA_PAD) / aspect;

    const dx = px - pointer.x;
    const dy = py - pointer.y;
    pointer.speed = Math.min(1, Math.hypot(dx, dy) * 7.5);
    pointer.x = px;
    pointer.y = py;
    pointer.active = Math.abs(px) <= FRAME_EXTENT && Math.abs(py) <= FRAME_EXTENT;
  };

  const onPointerMove = (e: PointerEvent) => {
    updatePointerFromClient(e.clientX, e.clientY);
  };
  const onPointerDown = (e: PointerEvent) => {
    updatePointerFromClient(e.clientX, e.clientY);
    if (pointer.active) {
      pointer.pressing = true;
      globalExcite = Math.max(globalExcite, 0.48);
    }
  };
  const onPointerUp = () => {
    pointer.pressing = false;
  };
  const onPointerLeave = () => {
    pointer.active = false;
    pointer.pressing = false;
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  container.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp, { passive: true });
  container.addEventListener('pointerleave', onPointerLeave, { passive: true });

  const onVisibilityChange = () => {
    if (!document.hidden && !paused && !disposed) {
      lastTime = performance.now();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  let lastTime = performance.now();

  const stepPhysics = (dt: number) => {
    const clampedDt = Math.max(0.001, Math.min(dt, 0.033));
    const scale = clampedDt * 60;
    elapsed += clampedDt;
    material.uniforms.uTime.value = elapsed;

    currentM += (targetM - currentM) * 0.14 * scale;
    currentN += (targetN - currentN) * 0.14 * scale;

    globalExcite *= Math.pow(0.955, scale);
    pointer.speed *= Math.pow(0.86, scale);

    const halfPi = Math.PI * 0.5;
    const mPi = currentM * Math.PI;
    const nPi = currentN * Math.PI;

    const baseDrive = 0.012 + globalExcite * 0.062;
    const damping = Math.pow(0.80, scale);
    const pointerRadiusSq = pointer.pressing ? 0.14 : 0.068;
    const pointerForce = pointer.pressing ? 0.05 : 0.02 * (0.35 + pointer.speed);

    for (let i = 0; i < particleCount; i++) {
      const i2 = i * 2;
      const i3 = i * 3;
      let x = positions[i3];
      let y = positions[i3 + 1];
      let vx = velocities[i2];
      let vy = velocities[i2 + 1];

      const u = (x + 1) * 0.5;
      const v = (y + 1) * 0.5;
      const cnu = Math.cos(nPi * u);
      const cmv = Math.cos(mPi * v);
      const cmu = Math.cos(mPi * u);
      const cnv = Math.cos(nPi * v);
      const z = cnu * cmv + cmu * cnv;
      const absZ = Math.abs(z);

      const dzdx = (-currentN * halfPi * Math.sin(nPi * u) * cmv) - (currentM * halfPi * Math.sin(mPi * u) * cnv);
      const dzdy = (-currentM * halfPi * cnu * Math.sin(mPi * v)) - (currentN * halfPi * cmu * Math.sin(nPi * v));
      const gradMag = Math.sqrt(dzdx * dzdx + dzdy * dzdy);

      if (gradMag < 0.34) {
        // Crossing & saddle escape impulse prevents fuzz-ball clumping
        vx += (rand() - 0.5) * 0.042 * scale;
        vy += (rand() - 0.5) * 0.042 * scale;
      } else {
        const pull = (0.0155 + globalExcite * 0.012) * scale / (gradMag + 0.15);
        vx -= z * dzdx * pull;
        vy -= z * dzdy * pull;
      }

      const kick = absZ * baseDrive * scale;
      vx += (rand() - 0.5) * kick;
      vy += (rand() - 0.5) * kick;

      let pointerBoost = 0;
      if (pointer.active) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < pointerRadiusSq && dSq > 1e-6) {
          const invDist = 1 / Math.sqrt(dSq);
          const falloff = 1 - dSq / pointerRadiusSq;
          const swirl = pointer.pressing ? 0.015 : 0.005;
          vx += (dx * invDist * pointerForce - dy * invDist * swirl) * falloff * scale;
          vy += (dy * invDist * pointerForce + dx * invDist * swirl) * falloff * scale;
          pointerBoost = falloff;
        }
      }

      vx *= damping;
      vy *= damping;

      x += vx;
      y += vy;

      if (x < -PLATE_LIMIT) {
        x = -PLATE_LIMIT + rand() * 0.018;
        vx = Math.abs(vx) * 0.35;
      } else if (x > PLATE_LIMIT) {
        x = PLATE_LIMIT - rand() * 0.018;
        vx = -Math.abs(vx) * 0.35;
      }
      if (y < -PLATE_LIMIT) {
        y = -PLATE_LIMIT + rand() * 0.018;
        vy = Math.abs(vy) * 0.35;
      } else if (y > PLATE_LIMIT) {
        y = PLATE_LIMIT - rand() * 0.018;
        vy = -Math.abs(vy) * 0.35;
      }

      positions[i3] = x;
      positions[i3 + 1] = y;
      velocities[i2] = vx;
      velocities[i2 + 1] = vy;

      const speed = Math.sqrt(vx * vx + vy * vy);
      const targetEnergy = Math.min(1, speed * 44 + pointerBoost * 0.85 + absZ * 0.12);
      energies[i] += (targetEnergy - energies[i]) * 0.25;
    }

    positionAttr.needsUpdate = true;
    energyAttr.needsUpdate = true;
  };

  const renderFrame = (now: number) => {
    if (disposed) return;
    rafId = requestAnimationFrame(renderFrame);

    if (paused || !isVisible || document.hidden) {
      lastTime = now;
      return;
    }

    const dt = (now - lastTime) / 1000;
    lastTime = now;

    stepPhysics(dt);
    renderer.render(scene, camera);
  };

  renderer.render(scene, camera);
  container.dataset.webgl = 'active';
  rafId = requestAnimationFrame(renderFrame);

  return {
    setMode(index: number, exciteBurst = true) {
      const next = modes[index];
      if (!next) return;
      const changed = next.m !== targetM || next.n !== targetN;
      targetM = next.m;
      targetN = next.n;
      if (paused) {
        paused = false;
        lastTime = performance.now();
      }
      if (exciteBurst && changed) {
        globalExcite = 0.96;
      }
    },
    bowPulse() {
      globalExcite = 1.0;
      // Inject a direct acoustic shock into settled grains so nodal lines physically scatter and re-crystallize
      for (let i = 0; i < particleCount; i++) {
        const i2 = i * 2;
        const i3 = i * 3;
        const x = positions[i3];
        const y = positions[i3 + 1];
        const angle = rand() * Math.PI * 2;
        const burst = 0.018 + rand() * 0.044;
        const radial = 0.012 * (0.4 + rand() * 0.6);
        const dist = Math.hypot(x, y) + 0.08;
        velocities[i2] += Math.cos(angle) * burst + (x / dist) * radial;
        velocities[i2 + 1] += Math.sin(angle) * burst + (y / dist) * radial;
        energies[i] = Math.min(1, 0.72 + rand() * 0.28);
      }
      energyAttr.needsUpdate = true;
      if (paused) {
        paused = false;
        lastTime = performance.now();
      }
    },
    setPaused(nextPaused: boolean) {
      paused = nextPaused;
      if (!paused) {
        lastTime = performance.now();
      }
    },
    isPaused() {
      return paused;
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      frameGeo.dispose();
      frameMat.dispose();
      tickGeo.dispose();
      tickMat.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      delete container.dataset.webgl;
    },
  };
}
