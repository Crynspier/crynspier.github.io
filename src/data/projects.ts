export interface ProjectLink {
  label: string;
  href: string;
  kind: 'repo' | 'registry' | 'live';
}

export interface ProjectEntry {
  id: string;
  slug: string;
  name: string;
  mode: [number, number];
  modeLabel: string;
  shortClaim: string;
  stackLabel: string;
  statusTag: string;
  summary: string;
  problem: string;
  details: string[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface NpmPrimitive {
  name: string;
  repo: string;
  npm: string;
  summary: string;
}

export const FLAGSHIP_PROJECTS: ProjectEntry[] = [
  {
    id: 'localegate',
    slug: 'localegate',
    name: 'localegate',
    mode: [2, 5],
    modeLabel: '2 · 5',
    shortClaim: 'Fail-closed verification for local LLM tool calls',
    stackLabel: 'Python 3.12+',
    statusTag: 'MIT · deterministic validation',
    summary:
      'Evidence-backed, deterministic locale-aware execution boundary for structured tool calls from local and small language models.',
    problem:
      'Compact models routinely corrupt locale-sensitive tool arguments—parsing 1.234,56 € as 1.23 (1000× scale loss), flipping DD/MM and MM/DD dates, fabricating omitted years or currencies, and mishandling DST transitions.',
    details: [
      'Exact-quote evidence grounding, enforced write-confirmation policies, and streamed audit-chain checks before any tool call executes',
      'Explicit locale profiles (hr-HR, en-US, en-GB) across ISO 4217 currencies, numeric formats, temporal disambiguation, and DST fold/gap hardening',
      'Evaluated on a 60-case stratified live benchmark with compact local models (0.0% unsafe executions) alongside a modular web dashboard',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Crynspier/localegate', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'lockgauge',
    slug: 'lockgauge',
    name: 'lockgauge',
    mode: [1, 4],
    modeLabel: '1 · 4',
    shortClaim: 'Cross-OS & cross-boundary file-locking diagnostic probe',
    stackLabel: 'Rust · Zero-dep CLI',
    statusTag: 'MIT OR Apache-2.0 · 28 probes',
    summary:
      'Single, zero-dependency Rust binary (~550 KiB) that empirically verifies what file-locking guarantees an OS, filesystem, container mount, or network share actually enforces.',
    problem:
      'Silent data corruption occurs when SQLite, build tools, or lockfile daemons run on mounts (Docker, WSL2, SMB, NFS, FUSE, OverlayFS) that treat flock/fcntl as no-ops, drop locks on unrelated close(), fail 64-bit offsets, or serve stale caches across boundaries.',
    details: [
      'Pure Rust std + direct OS FFI (LockFileEx / CreateFileMappingW / Job Objects on Windows; flock / fcntl / OFD locks / mmap / fork on Linux & macOS)',
      '28 behavioral probes with two-axis classification (observed behavior vs. conformance verdict) mapped to 6 workload profiles including SQLite WAL, LMDB/BoltDB, and Git',
      '4 coordination transports (local pipe, zero-port --exec bridge for Docker/WSL/SSH, HMAC-SHA256 TCP, and lockless file-channel) with confined canary workspaces',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Crynspier/lockgauge', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'modalsdf',
    slug: 'modalsdf',
    name: 'modalsdf',
    mode: [3, 4],
    modeLabel: '3 · 4',
    shortClaim: 'Sub-20 KB modal audio engine from 2D/3D SDFs',
    stackLabel: 'C99 · Wasm · WebGL2 · Live',
    statusTag: 'MIT · 15.35 KB no_std Wasm',
    summary:
      'Zero-dependency procedural modal audio engine that extracts vibrational eigenmodes directly from 2D & 3D Signed Distance Fields to synthesize strike-position-dependent ringing and surface scraping in real time.',
    problem:
      'Shipping megabytes of static audio samples breaks down when objects change shape or strike points; computing real modal acoustics typically demands heavy tetrahedral meshing and dense matrix solvers.',
    details: [
      'Single-header C99 core with zero heap allocations (caller-provided scratch arena) and a 15.35 KB no_std WebAssembly + AudioWorklet runtime',
      'Matrix-free Neumann/biharmonic thin-shell stiffness operator with preconditioned LOBPCG eigensolver (0.57% max analytical error across lowest 7 2D modes)',
      'Real-time 48 kHz synthesis (<1 KB RAM/voice) paired with an interactive WebGL2 raymarched playground and live 3D Chladni nodal overlays',
    ],
    links: [
      { label: 'Launch 3D Audio Demo', href: 'https://crynspier.github.io/modalsdf/', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/modalsdf', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'git-agecrypt',
    slug: 'git-agecrypt',
    name: 'git-agecrypt',
    mode: [2, 4],
    modeLabel: '2 · 4',
    shortClaim: 'Transparent Git secret encryption with age + SSH',
    stackLabel: 'Rust · crates.io',
    statusTag: 'MIT OR Apache-2.0 · Sigstore verified',
    summary:
      'Modern, GPG-free alternative to git-crypt written in pure Rust using age, existing SSH keys, and hardware tokens.',
    problem:
      'Encrypting repository secrets with GPG requires fragile keyrings and manual setup across machines; teams need transparent Git filters backed by modern cryptography and verifiable releases.',
    details: [
      'Transparent Git smudge/clean encryption for *.secret.env, secrets/**, certs, and configs',
      'Recipient workflows via existing SSH keys and YubiKey/hardware tokens with key rotation',
      'Client-side and server/CI secret leakage checks; cross-platform releases with Sigstore provenance',
    ],
    links: [
      { label: 'crates.io (agecrypt)', href: 'https://crates.io/crates/agecrypt', kind: 'registry' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/git-agecrypt', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'kadvlak',
    slug: 'kadvlak',
    name: 'kadvlak',
    mode: [1, 6],
    modeLabel: '1 · 6',
    shortClaim: 'Offline-first rail timetable, RAPTOR router & live track map',
    stackLabel: 'TypeScript · MapLibre · Live',
    statusTag: 'MIT · RAPTOR routing · Cloudflare D1',
    summary:
      'Independent open-source Web + PWA passenger rail planner pairing full-day multi-leg RAPTOR transfer routing over official GTFS schedules with interactive curved-track maps and rail-replacement bus routing.',
    problem:
      'Legacy rail timetable portals make multi-transfer itinerary planning opaque, bury track-work replacement bus detours in plain-text notices, and fail under patchy mobile signal aboard trains.',
    details: [
      'Full-day RAPTOR routing engine (0–3 transfers) across 460 stations and stops with delay-simulation transfer risk scoring and live station departure/arrival boards',
      'MapLibre GL + OpenFreeMap rail corridor visualization displaying schedule-estimated trains, focused trip geometry, and OSRM road routes for rail-replacement buses alongside dimmed closed track',
      'Automated 15-minute advisory ingestion and 30-day delay analytics on Cloudflare Workers (Hono) + D1, paired with a compact offline-cached bilingual PWA and browser-only location history',
    ],
    links: [
      { label: 'Launch Web App', href: 'https://kadvlak.pages.dev', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/kadvlak', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'seedforge',
    slug: 'seedforge',
    name: 'seedforge',
    mode: [2, 6],
    modeLabel: '2 · 6',
    shortClaim: '72-byte inverse-procedural PBR texture micro-codec',
    stackLabel: 'Rust · C99 · Wasm · Live',
    statusTag: 'MIT · 6.07 KB no_std Wasm',
    summary:
      'Asymmetric inverse-procedural micro-codec compiling tileable textures into 64–256 byte deterministic toroidal bytecode programs (.sfg) that decode at infinite resolution into Albedo, Height, Roughness, and Normal maps.',
    problem:
      'Static PNG and WebP tiling textures consume megabytes and blur under magnification, yet hand-authoring compact shader graphs for arbitrary surface photos is slow and unportable.',
    details: [
      '72-byte binary bytecode programs (>21,000× smaller than raw 1024×1024 RGB) that fit directly inside shareable #sfg= URL hashes with zero backend storage',
      'Zero-dependency native Rust inverse encoder using 28 perceptual descriptors + adaptive evolutionary optimization (~0.7s per 256×256 material)',
      'Cross-platform decoders in single-header C99, GLSL/WGSL fragment shaders, and a 6.07 KB no_std Wasm studio supporting 800% zoom and live browser evolution',
    ],
    links: [
      { label: 'Launch Texture Studio', href: 'https://crynspier.github.io/seedforge/', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/seedforge', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'spectremap',
    slug: 'spectremap',
    name: 'spectremap',
    mode: [4, 5],
    modeLabel: '4 · 5',
    shortClaim: 'Zero-alloc O(log r) aperiodic Spectre monotile engine',
    stackLabel: 'C99 · Rust · GLSL · Live',
    statusTag: 'MIT · 9.71 KB no_std Wasm',
    summary:
      'Zero-allocation stateless spatial query engine and GLSL/WGSL/Wasm library for the chiral aperiodic Spectre monotile, mapping any 2D coordinate directly to its canonical tile ID, species, rotation, UV, and neighbors.',
    problem:
      'Tiling large procedural worlds without visible grid repetition usually requires cached geometry, heavy lookup structures, or mirrored Wang tiles that break non-symmetric normal maps and 3D assets.',
    details: [
      'Exact Z[ζ₁₂] algebraic integer arithmetic across 18 hierarchy levels (>20.8M tile radius in int32_t) with 0 bytes of heap RAM and ~1.0 µs C99 query latency',
      'Strictly chiral positive handedness (zero reflections) with bit-exact parity across single-header C99, GLSL, WGSL, and a 9.71 KB no_std Wasm binary',
      'Verified against a 559-tile Gen-3 oracle and 10,000 multi-scale checks, paired with a split-screen WebGL2 playground comparing Square Grid, Wang, and Spectre',
    ],
    links: [
      { label: 'Launch Interactive Demo', href: 'https://crynspier.github.io/spectremap/', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/spectremap', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'cadenzal',
    slug: 'cadenzal',
    name: 'cadenzal',
    mode: [2, 3],
    modeLabel: '2 · 3',
    shortClaim: 'Vocal-aware infinite music player in the browser',
    stackLabel: 'TypeScript · Web Audio · Live',
    statusTag: 'Client-side MIR · 60fps visualizers',
    summary:
      'Stereo- and vocal-aware infinite music player and harmonic canonizer running 100% client-side in Web Workers with sub-millisecond phase-locked branching.',
    problem:
      'Naive beat-jumping loops cut loud choruses into quiet verses or chop vocals mid-word; doing real music analysis usually requires a heavy server.',
    details: [
      'Pure-TypeScript Web Worker MIR: stereo Mid/Side STFT-HPSS, SuperFlux onsets, MFCCs, and 4-beat phrase windows',
      'Sub-millisecond waveform phase locking across four 60fps HiDPI visualizers (Platter, Orbital, Wave) + Canon mode',
      'Zero backend required for local audio or Audius streaming, plus optional local FastAPI + librosa server',
    ],
    links: [
      { label: 'Launch Web App', href: 'https://crynspier.github.io/cadenzal/', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/cadenzal', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'diffloom',
    slug: 'diffloom',
    name: 'diffloom',
    mode: [3, 5],
    modeLabel: '3 · 5',
    shortClaim: 'Zero-dep Rust diff, match & fuzzy patch engine',
    stackLabel: 'Rust · crates.io',
    statusTag: 'MIT OR Apache-2.0 · safe Rust',
    summary:
      'Zero-dependency safe Rust core modernizing Diff Match Patch with linear-space Myers bisect, deterministic DoS budgets, and Rust, C ABI, WASM/JS, and Python bindings.',
    problem:
      'Historical Diff Match Patch ports rely on diverging UTF-16 indexing, 65k u16 line caps, and wall-clock timeouts without strict resource budgets or multi-language ABI discipline.',
    details: [
      'O(N + M) Myers bisect with u32 line-ID mode, max_work budgets, ResourcePolicy::Strict, and cooperative CancelToken',
      'Explicit Unicode-scalar and UTF-16 (DmpJavaScript / DmpJava) compatibility profiles with DMP wire-format fuzzy patch apply',
      'Single core powering crates.io (diffloom), C ABI, WebAssembly/JS, and Python bindings with fuzz targets and docs.rs API docs',
    ],
    links: [
      { label: 'crates.io (diffloom)', href: 'https://crates.io/crates/diffloom', kind: 'registry' },
      { label: 'docs.rs', href: 'https://docs.rs/diffloom', kind: 'repo' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/diffloom', kind: 'repo' },
    ],
    featured: true,
  },
  {
    id: 'kajzajest',
    slug: 'kajzajest',
    name: 'kajzajest',
    mode: [1, 5],
    modeLabel: '1 · 5',
    shortClaim: 'Real-time campus dining queue & menu telemetry PWA',
    stackLabel: 'Next.js · Supabase · Live',
    statusTag: 'Production PWA · crowdsourced telemetry',
    summary:
      'Real-time Progressive Web App tracking live multi-line campus dining queue lengths, automated weekly menu ingestion with change detection, and crowdsourced item availability.',
    problem:
      'Students face unpredictable dining queues and unlisted mid-day dish substitutions or sell-outs, while naive crowdsourced trackers are trivially poisoned by off-site spam reports.',
    details: [
      'Anti-spoofing integrity: 2-zone geofenced reporting, weighted-median queue estimation with historical fallback, active meal-window locking, and a 5-user distinct quorum for sold-out flags',
      'Automated weekly menu scraping with mid-week diff tracking, per-dish availability confidence, daily ratings, and instant client-side Mon–Sun preloading',
      'Zero-friction anonymous usage plus optional persistent profiles (Google, Discord, or Email Magic Link) built on Next.js 15, React 19, Zod, and Supabase',
    ],
    links: [
      { label: 'Launch Web App', href: 'https://kajzajest.vercel.app', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/kajzajest', kind: 'repo' },
    ],
    featured: false,
  },
  {
    id: 'digestory',
    slug: 'digestory',
    name: 'digestory · npm',
    mode: [3, 6],
    modeLabel: '3 · 6',
    shortClaim: 'RFC 7616 HTTP digest auth & modern Node primitives',
    stackLabel: 'Ruby · TypeScript · 3 npm pkgs',
    statusTag: 'Protocol & ecosystem maintenance',
    summary:
      'Modern RFC 7616 HTTP Digest Authentication for Ruby alongside three zero-dependency TypeScript-first modernizations of classic Node.js primitives.',
    problem:
      'Foundational protocol libraries and small Node utilities often freeze on decade-old specs (RFC 2617 MD5, legacy CommonJS without types) despite remaining widely depended on.',
    details: [
      'digestory (Ruby, GitHub): RFC 7616 + RFC 5987, SHA-256 / SHA-512-256, qop=auth-int, UTF-8 NFC, replay protection, Net::HTTP adapter',
      'Modern npm trilogy: zero-dependency ESM + CJS + first-party TypeScript declarations with AbortSignal and Symbol support',
    ],
    links: [
      { label: 'digestory on GitHub', href: 'https://github.com/Crynspier/digestory', kind: 'repo' },
    ],
    featured: false,
  },
];

export const NPM_PRIMITIVES: NpmPrimitive[] = [
  {
    name: 'ee-first-modern',
    repo: 'https://github.com/Crynspier/ee-first-modern',
    npm: 'https://www.npmjs.com/package/ee-first-modern',
    summary: 'Wait for the first event across multiple EventEmitters with automatic listener cleanup, Promise, and AbortSignal APIs.',
  },
  {
    name: 'delegates-modern',
    repo: 'https://github.com/Crynspier/delegates-modern',
    npm: 'https://www.npmjs.com/package/delegates-modern',
    summary: 'Modern delegates core API with ESM/CJS, first-party TypeScript types, symbol support, and additive auto() delegation.',
  },
  {
    name: 'toidentifier-modern',
    repo: 'https://github.com/Crynspier/toidentifier-modern',
    npm: 'https://www.npmjs.com/package/toidentifier-modern',
    summary: 'Unicode-aware (NFKC) JavaScript identifier converter supporting pascal and camel styles plus binding validation.',
  },
];

export const PROFILE_DATA = {
  name: 'Leon Zjakić',
  handle: 'Crynspier',
  email: 'leon.zjakic@gmail.com',
  github: 'https://github.com/Crynspier',
  linkedin: 'https://www.linkedin.com/in/leonzjakic',
  focus:
    'Undergraduate informatics student at FOI (University of Zagreb) focusing on trustworthy AI, security, and software systems.',
  methodSummary:
    'Implementation across my repositories is AI-assisted. My direct contribution is problem selection, requirements and scope definition, architectural trade-offs, verification criteria, and directing iterative development.',
  education: [
    {
      program: 'B.Sc. Information and Business Systems (Full-time)',
      institution: 'University of Zagreb — Faculty of Organization and Informatics (FOI)',
      period: '2025 – Present (expected 2028–2029)',
      note: 'Completed coursework: Computer Programming 1 & 2, Information and Computer Systems, Databases 1, English for IT.',
    },
    {
      program: 'Computer Technician (Tehničar za računalstvo)',
      institution: 'Four-year vocational secondary qualification',
      period: 'Completed 2025',
      note: 'Foundational systems, networking, and computer technology qualification.',
    },
  ],
  researchInterests: [
    'Trustworthy AI & LLM tool-use reliability',
    'AI systems safety & deterministic execution boundaries',
    'Applied cryptography & software security',
    'Programming languages & software systems',
  ],
  skills: {
    intermediate: ['Python', 'C', 'C++', 'SQL'],
    beginner: ['Java', 'JavaScript', 'TypeScript', 'Rust'],
    tools: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'PostgreSQL', 'Node.js', 'AI-assisted workflows'],
  },
};
