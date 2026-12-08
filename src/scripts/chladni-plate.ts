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

const PARTICLE_VERT = /* glsl */ `
  precision mediump float;

  attribute vec2 aPos;
  attribute float aSize;
  attribute float aEnergy;
  attribute float aSeed;

  uniform vec2 uScale;
  uniform float uPixelRatio;
  uniform float uTime;

  varying float vEnergy;
  varying float vSeed;
  varying float vShimmer;

  void main() {
    vEnergy = aEnergy;
    vSeed = aSeed;
    vShimmer = 0.5 + 0.5 * sin(uTime * 2.1 + aSeed * 37.0 + aPos.x * 4.5 + aPos.y * 4.5);

    gl_Position = vec4(aPos * uScale, 0.0, 1.0);
    float size = aSize * uPixelRatio * (1.0 + aEnergy * 0.42);
    gl_PointSize = clamp(size, 1.25, 5.2);
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  precision mediump float;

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

const LINE_VERT = /* glsl */ `
  precision mediump float;

  attribute vec2 aPos;
  uniform vec2 uScale;

  void main() {
    gl_Position = vec4(aPos * uScale, 0.0, 1.0);
  }
`;

const LINE_FRAG = /* glsl */ `
  precision mediump float;

  uniform vec4 uColor;

  void main() {
    gl_FragColor = uColor;
  }
`;

const PLATE_LIMIT = 0.96;
const FRAME_EXTENT = 1.01;
const CAMERA_PAD = 1.05;

function compileProgram(
  gl: WebGLRenderingContext,
  vertSrc: string,
  fragSrc: string
): WebGLProgram | null {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  if (!vs || !fs) return null;

  gl.shaderSource(vs, vertSrc);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.shaderSource(fs, fragSrc);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  const prog = gl.createProgram();
  if (!prog) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

export function mountChladniPlate(
  container: HTMLElement,
  modes: ChladniMode[],
  initialModeIndex = 0
): ChladniController | null {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotionQuery.matches) {
    return null;
  }

  // Measure container BEFORE inserting canvas to avoid a forced synchronous reflow
  const initialRect = container.getBoundingClientRect();
  const isCompact = window.innerWidth < 768;
  const particleCount = isCompact ? 8500 : 22000;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.className = 'chladni-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const gl = canvas.getContext('webgl', {
    antialias: true,
    alpha: true,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
    preserveDrawingBuffer: false,
  });

  if (!gl) {
    return null;
  }

  const particleProg = compileProgram(gl, PARTICLE_VERT, PARTICLE_FRAG);
  const lineProg = compileProgram(gl, LINE_VERT, LINE_FRAG);
  if (!particleProg || !lineProg) {
    if (particleProg) gl.deleteProgram(particleProg);
    if (lineProg) gl.deleteProgram(lineProg);
    return null;
  }

  // Etched square plate bezel + 4 mid-edge tuning notches
  const framePts = new Float32Array([
    -FRAME_EXTENT, -FRAME_EXTENT,
     FRAME_EXTENT, -FRAME_EXTENT,
     FRAME_EXTENT,  FRAME_EXTENT,
    -FRAME_EXTENT,  FRAME_EXTENT,
  ]);

  const tick = 0.045;
  const tickPts = new Float32Array([
    0, FRAME_EXTENT, 0, FRAME_EXTENT - tick,
    0, -FRAME_EXTENT, 0, -FRAME_EXTENT + tick,
    FRAME_EXTENT, 0, FRAME_EXTENT - tick, 0,
    -FRAME_EXTENT, 0, -FRAME_EXTENT + tick, 0,
  ]);

  const frameBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, frameBuf);
  gl.bufferData(gl.ARRAY_BUFFER, framePts, gl.STATIC_DRAW);

  const tickBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, tickBuf);
  gl.bufferData(gl.ARRAY_BUFFER, tickPts, gl.STATIC_DRAW);

  const positions = new Float32Array(particleCount * 2);
  const velocities = new Float32Array(particleCount * 2);
  const sizes = new Float32Array(particleCount);
  const energies = new Float32Array(particleCount);
  const seeds = new Float32Array(particleCount);

  let rngState = 1337429;
  const rand = (): number => {
    rngState = (rngState * 1664525 + 1013904223) >>> 0;
    return rngState / 4294967296;
  };

  // Tail-order the 14% warm tungsten shimmer grains so NormalBlending keeps them visible
  const warmStart = Math.floor(particleCount * 0.86);
  for (let i = 0; i < particleCount; i++) {
    const i2 = i * 2;
    const isWarm = i >= warmStart;
    positions[i2] = (rand() * 2 - 1) * PLATE_LIMIT;
    positions[i2 + 1] = (rand() * 2 - 1) * PLATE_LIMIT;
    sizes[i] = isWarm ? 2.1 + rand() * 1.1 : 1.35 + rand() * 1.35;
    energies[i] = 0.22;
    seeds[i] = isWarm ? 0.85 + rand() * 0.15 : rand() * 0.83;
  }

  const posBuf = gl.createBuffer();
  const sizeBuf = gl.createBuffer();
  const energyBuf = gl.createBuffer();
  const seedBuf = gl.createBuffer();

  gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf);
  gl.bufferData(gl.ARRAY_BUFFER, sizes, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
  gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
  gl.bufferData(gl.ARRAY_BUFFER, positions, gl.DYNAMIC_DRAW);

  gl.bindBuffer(gl.ARRAY_BUFFER, energyBuf);
  gl.bufferData(gl.ARRAY_BUFFER, energies, gl.DYNAMIC_DRAW);

  const pLoc = {
    aPos: gl.getAttribLocation(particleProg, 'aPos'),
    aSize: gl.getAttribLocation(particleProg, 'aSize'),
    aEnergy: gl.getAttribLocation(particleProg, 'aEnergy'),
    aSeed: gl.getAttribLocation(particleProg, 'aSeed'),
    uScale: gl.getUniformLocation(particleProg, 'uScale'),
    uPixelRatio: gl.getUniformLocation(particleProg, 'uPixelRatio'),
    uTime: gl.getUniformLocation(particleProg, 'uTime'),
  };

  const lLoc = {
    aPos: gl.getAttribLocation(lineProg, 'aPos'),
    uScale: gl.getUniformLocation(lineProg, 'uScale'),
    uColor: gl.getUniformLocation(lineProg, 'uColor'),
  };

  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  let targetM = modes[initialModeIndex]?.m ?? 2;
  let targetN = modes[initialModeIndex]?.n ?? 5;
  let currentM = targetM;
  let currentN = targetN;

  let globalExcite = 0.22;
  let paused = false;
  let isVisible = true;
  let disposed = false;
  let rafId = 0;
  let elapsed = 0;
  let scaleX = 1 / CAMERA_PAD;
  let scaleY = 1 / CAMERA_PAD;

  // Spread initial crystalization across early animation frames instead of one blocking tick
  let warmupStepsRemaining = isCompact ? 16 : 20;
  let activeFramesLeft = 180;
  let lastIdleDraw = 0;

  const pointer = { x: 0, y: 0, active: false, pressing: false, speed: 0 };

  const wakePhysics = (frames = 180) => {
    activeFramesLeft = Math.max(activeFramesLeft, frames);
  };

  const runSettlePasses = (passes: number) => {
    const halfPi = Math.PI * 0.5;
    const mPi = currentM * Math.PI;
    const nPi = currentN * Math.PI;
    for (let s = 0; s < passes; s++) {
      for (let i = 0; i < particleCount; i++) {
        const i2 = i * 2;
        let x = positions[i2];
        let y = positions[i2 + 1];
        const u = (x + 1) * 0.5;
        const v = (y + 1) * 0.5;

        const cnu = Math.cos(nPi * u);
        const cmv = Math.cos(mPi * v);
        const cmu = Math.cos(mPi * u);
        const cnv = Math.cos(nPi * v);
        const z = cnu * cmv + cmu * cnv;
        const absZ = Math.abs(z);

        const dzdx = -currentN * halfPi * Math.sin(nPi * u) * cmv - currentM * halfPi * Math.sin(mPi * u) * cnv;
        const dzdy = -currentM * halfPi * cnu * Math.sin(mPi * v) - currentN * halfPi * cmu * Math.sin(nPi * v);
        const gradMag = Math.sqrt(dzdx * dzdx + dzdy * dzdy);

        if (gradMag < 0.36) {
          x += (rand() - 0.5) * 0.16;
          y += (rand() - 0.5) * 0.16;
        } else {
          const step = 0.056 / (gradMag + 0.18);
          x -= z * dzdx * step + (rand() - 0.5) * absZ * 0.02;
          y -= z * dzdy * step + (rand() - 0.5) * absZ * 0.02;
        }

        if (x < -PLATE_LIMIT || x > PLATE_LIMIT) x = (rand() * 2 - 1) * (PLATE_LIMIT - 0.03);
        if (y < -PLATE_LIMIT || y > PLATE_LIMIT) y = (rand() * 2 - 1) * (PLATE_LIMIT - 0.03);
        positions[i2] = x;
        positions[i2 + 1] = y;
        energies[i] = Math.min(1, absZ * 0.42);
      }
    }
  };

  // Run just 5 fast passes before first draw so the Chladni pattern is immediately recognizable
  // without causing a long main-thread task; remaining passes finish smoothly over early frames.
  runSettlePasses(5);

  const uploadDynamicBuffers = () => {
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, positions);
    gl.bindBuffer(gl.ARRAY_BUFFER, energyBuf);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, energies);
  };

  uploadDynamicBuffers();

  const applySize = (width: number, height: number) => {
    const w = Math.max(1, Math.floor(width));
    const h = Math.max(1, Math.floor(height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);

    const aspect = w / h;
    if (aspect >= 1) {
      scaleX = 1 / (CAMERA_PAD * aspect);
      scaleY = 1 / CAMERA_PAD;
    } else {
      scaleX = 1 / CAMERA_PAD;
      scaleY = aspect / CAMERA_PAD;
    }
  };

  applySize(initialRect.width, initialRect.height);

  const drawScene = () => {
    gl.clear(gl.COLOR_BUFFER_BIT);

    // 1. Etched obsidian plate bezel + amber tuning ticks
    gl.useProgram(lineProg);
    gl.uniform2f(lLoc.uScale, scaleX, scaleY);
    gl.enableVertexAttribArray(lLoc.aPos);

    gl.bindBuffer(gl.ARRAY_BUFFER, frameBuf);
    gl.vertexAttribPointer(lLoc.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform4f(lLoc.uColor, 0.145, 0.173, 0.231, 0.78);
    gl.drawArrays(gl.LINE_LOOP, 0, 4);

    gl.bindBuffer(gl.ARRAY_BUFFER, tickBuf);
    gl.vertexAttribPointer(lLoc.aPos, 2, gl.FLOAT, false, 0, 0);
    gl.uniform4f(lLoc.uColor, 0.898, 0.576, 0.282, 0.55);
    gl.drawArrays(gl.LINES, 0, 8);

    // 2. Quartz & tungsten sand grains
    gl.useProgram(particleProg);
    gl.uniform2f(pLoc.uScale, scaleX, scaleY);
    gl.uniform1f(pLoc.uPixelRatio, dpr);
    gl.uniform1f(pLoc.uTime, elapsed);

    gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
    gl.enableVertexAttribArray(pLoc.aPos);
    gl.vertexAttribPointer(pLoc.aPos, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, sizeBuf);
    gl.enableVertexAttribArray(pLoc.aSize);
    gl.vertexAttribPointer(pLoc.aSize, 1, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, energyBuf);
    gl.enableVertexAttribArray(pLoc.aEnergy);
    gl.vertexAttribPointer(pLoc.aEnergy, 1, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
    gl.enableVertexAttribArray(pLoc.aSeed);
    gl.vertexAttribPointer(pLoc.aSeed, 1, gl.FLOAT, false, 0, 0);

    gl.drawArrays(gl.POINTS, 0, particleCount);
  };

  drawScene();
  container.appendChild(canvas);
  container.dataset.webgl = 'active';

  const resizeObserver = new ResizeObserver((entries) => {
    const cr = entries[0]?.contentRect;
    if (!cr || cr.width <= 0 || cr.height <= 0) return;
    applySize(cr.width, cr.height);
    drawScene();
  });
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
    const px = nx / scaleX;
    const py = ny / scaleY;

    const dx = px - pointer.x;
    const dy = py - pointer.y;
    pointer.speed = Math.min(1, Math.hypot(dx, dy) * 7.5);
    pointer.x = px;
    pointer.y = py;
    pointer.active = Math.abs(px) <= FRAME_EXTENT && Math.abs(py) <= FRAME_EXTENT;
    if (pointer.active) {
      wakePhysics(120);
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    updatePointerFromClient(e.clientX, e.clientY);
  };
  const onPointerDown = (e: PointerEvent) => {
    updatePointerFromClient(e.clientX, e.clientY);
    if (pointer.active) {
      pointer.pressing = true;
      globalExcite = Math.max(globalExcite, 0.48);
      wakePhysics(200);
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

    if (warmupStepsRemaining > 0) {
      const batch = Math.min(warmupStepsRemaining, isCompact ? 3 : 4);
      runSettlePasses(batch);
      warmupStepsRemaining -= batch;
      uploadDynamicBuffers();
      return;
    }

    currentM += (targetM - currentM) * 0.14 * scale;
    currentN += (targetN - currentN) * 0.14 * scale;

    globalExcite *= Math.pow(0.955, scale);
    pointer.speed *= Math.pow(0.86, scale);

    const halfPi = Math.PI * 0.5;
    const mPi = currentM * Math.PI;
    const nPi = currentN * Math.PI;

    const baseDrive = 0.012 + globalExcite * 0.062;
    const damping = Math.pow(0.8, scale);
    const pointerRadiusSq = pointer.pressing ? 0.14 : 0.068;
    const pointerForce = pointer.pressing ? 0.05 : 0.02 * (0.35 + pointer.speed);

    for (let i = 0; i < particleCount; i++) {
      const i2 = i * 2;
      let x = positions[i2];
      let y = positions[i2 + 1];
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

      const dzdx = -currentN * halfPi * Math.sin(nPi * u) * cmv - currentM * halfPi * Math.sin(mPi * u) * cnv;
      const dzdy = -currentM * halfPi * cnu * Math.sin(mPi * v) - currentN * halfPi * cmu * Math.sin(nPi * v);
      const gradMag = Math.sqrt(dzdx * dzdx + dzdy * dzdy);

      if (gradMag < 0.34) {
        vx += (rand() - 0.5) * 0.042 * scale;
        vy += (rand() - 0.5) * 0.042 * scale;
      } else {
        const pull = ((0.0155 + globalExcite * 0.012) * scale) / (gradMag + 0.15);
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

      positions[i2] = x;
      positions[i2 + 1] = y;
      velocities[i2] = vx;
      velocities[i2 + 1] = vy;

      const speed = Math.sqrt(vx * vx + vy * vy);
      const targetEnergy = Math.min(1, speed * 44 + pointerBoost * 0.85 + absZ * 0.12);
      energies[i] += (targetEnergy - energies[i]) * 0.25;
    }

    uploadDynamicBuffers();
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

    const modeSettled =
      Math.abs(currentM - targetM) < 0.004 &&
      Math.abs(currentN - targetN) < 0.004 &&
      globalExcite < 0.008;

    const needsPhysics =
      warmupStepsRemaining > 0 || !modeSettled || pointer.active || pointer.pressing || activeFramesLeft > 0;

    if (needsPhysics) {
      if (activeFramesLeft > 0) activeFramesLeft--;
      stepPhysics(dt);
      drawScene();
    } else if (now - lastIdleDraw >= 45) {
      // Settled idle state: GPU-only tungsten shimmer at ~22fps with near-zero CPU cost
      elapsed += Math.min(dt, 0.1);
      lastIdleDraw = now;
      drawScene();
    }
  };

  rafId = requestAnimationFrame(renderFrame);

  return {
    setMode(index: number, exciteBurst = true) {
      const next = modes[index];
      if (!next) return;
      const changed = next.m !== targetM || next.n !== targetN;
      targetM = next.m;
      targetN = next.n;
      warmupStepsRemaining = 0;
      if (paused) {
        paused = false;
        lastTime = performance.now();
      }
      if (exciteBurst && changed) {
        globalExcite = 0.96;
      }
      wakePhysics(240);
    },
    bowPulse() {
      warmupStepsRemaining = 0;
      globalExcite = 1.0;
      for (let i = 0; i < particleCount; i++) {
        const i2 = i * 2;
        const x = positions[i2];
        const y = positions[i2 + 1];
        const angle = rand() * Math.PI * 2;
        const burst = 0.018 + rand() * 0.044;
        const radial = 0.012 * (0.4 + rand() * 0.6);
        const dist = Math.hypot(x, y) + 0.08;
        velocities[i2] += Math.cos(angle) * burst + (x / dist) * radial;
        velocities[i2 + 1] += Math.sin(angle) * burst + (y / dist) * radial;
        energies[i] = Math.min(1, 0.72 + rand() * 0.28);
      }
      uploadDynamicBuffers();
      if (paused) {
        paused = false;
        lastTime = performance.now();
      }
      wakePhysics(260);
    },
    setPaused(nextPaused: boolean) {
      paused = nextPaused;
      if (!paused) {
        lastTime = performance.now();
        wakePhysics(90);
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
      gl.deleteBuffer(frameBuf);
      gl.deleteBuffer(tickBuf);
      gl.deleteBuffer(posBuf);
      gl.deleteBuffer(sizeBuf);
      gl.deleteBuffer(energyBuf);
      gl.deleteBuffer(seedBuf);
      gl.deleteProgram(particleProg);
      gl.deleteProgram(lineProg);
      canvas.remove();
      delete container.dataset.webgl;
    },
  };
}
