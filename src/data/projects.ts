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
    shortClaim: 'Fail-closed check for local LLM tool calls',
    stackLabel: 'Python 3.12+',
    statusTag: 'MIT · deterministic validation',
    summary:
      'Deterministic, locale-aware verifier that blocks malformed tool calls from small and local language models before they run.',
    problem:
      'Small models regularly misparse locale-sensitive inputs: reading 1.234,56 € as 1.23 (1000× off), swapping DD/MM and MM/DD dates, inventing missing years or currencies, and breaking on DST boundaries.',
    details: [
      'Requires exact-quote grounding, write-confirmation policies, and audit-chain checks before a tool call executes',
      'Explicit locale profiles (hr-HR, en-US, en-GB) for ISO 4217 currencies, numbers, dates, and DST fold/gap edge cases',
      'Tested on a 60-case stratified live benchmark with small local models (0.0% unsafe runs), plus a web evaluation dashboard',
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
    shortClaim: 'Cross-OS & mount file-locking diagnostic CLI',
    stackLabel: 'Rust · Zero-dep CLI',
    statusTag: 'MIT OR Apache-2.0 · 28 probes',
    summary:
      'Single ~550 KiB zero-dependency Rust binary that tests what file-locking guarantees an OS, filesystem, container mount, or network share actually keeps.',
    problem:
      'SQLite, build tools, and lockfile daemons silently corrupt data on mounts (Docker, WSL2, SMB, NFS, FUSE, OverlayFS) where flock/fcntl is a no-op, unrelated close() drops locks, 64-bit offsets fail, or caches go stale across boundaries.',
    details: [
      'Pure Rust std plus direct OS FFI: LockFileEx, CreateFileMappingW, and Job Objects on Windows; flock, fcntl, OFD locks, mmap, and fork on Linux and macOS',
      '28 probes separating observed behavior from conformance verdicts, mapped to 6 workload profiles (SQLite WAL, LMDB/BoltDB, Git, and more)',
      '4 coordination transports (local pipe, zero-port --exec bridge for Docker/WSL/SSH, HMAC-SHA256 TCP, and lockless file-channel) in confined canary dirs',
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
      'Zero-dependency procedural audio engine that extracts vibrational eigenmodes from 2D and 3D Signed Distance Fields for real-time strike ringing and surface scraping.',
    problem:
      'Static sound samples take megabytes and break when object geometry or strike position changes, while real modal acoustics usually requires tetrahedral meshing and dense matrix solvers.',
    details: [
      'Single-header C99 core with zero heap allocations (caller-owned scratch arena) and a 15.35 KB no_std WebAssembly + AudioWorklet runtime',
      'Matrix-free Neumann/biharmonic thin-shell stiffness operator with a preconditioned LOBPCG eigensolver (0.57% max error on the lowest 7 2D modes)',
      '48 kHz real-time synthesis (<1 KB RAM per voice) with a raymarched WebGL2 playground and live 3D Chladni nodal overlays',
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
      'GPG-free alternative to git-crypt written in pure Rust using age encryption, existing SSH keys, and hardware tokens.',
    problem:
      'Managing GPG keyrings across machines is brittle and slow. Teams need transparent Git secret filters built on modern crypto with verifiable release builds.',
    details: [
      'Transparent Git smudge/clean encryption for *.secret.env, secrets/**, certs, and config files',
      'Recipient management using existing SSH keys and YubiKey/hardware tokens, with key rotation',
      'Client-side and CI secret leak checks, plus cross-platform releases signed with Sigstore provenance',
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
    shortClaim: 'Offline-first rail timetable, RAPTOR router & map',
    stackLabel: 'TypeScript · MapLibre · Live',
    statusTag: 'MIT · RAPTOR routing · Cloudflare D1',
    summary:
      'Open-source Web + PWA passenger rail planner combining multi-leg RAPTOR transfer routing over official GTFS timetables with curved-track maps and replacement-bus routes.',
    problem:
      'Legacy rail portals hide faster transfer routes, bury rail-replacement bus detours in plain-text notices, and break under weak mobile signal on trains.',
    details: [
      'Full-day RAPTOR router (0–3 transfers) over 460 stations and stops with delay-simulated transfer risk scoring and station boards',
      'MapLibre GL + OpenFreeMap corridor map plotting schedule-estimated trains, trip geometry, and OSRM road routes for replacement buses over closed track',
      '15-minute advisory ingestion and 30-day delay history on Cloudflare Workers (Hono) + D1, backed by an offline-cached bilingual PWA',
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
    shortClaim: '72-byte procedural PBR texture micro-codec',
    stackLabel: 'Rust · C99 · Wasm · Live',
    statusTag: 'MIT · 6.07 KB no_std Wasm',
    summary:
      'Inverse-procedural codec that fits tileable textures into 64–256 byte deterministic bytecode programs (.sfg) decoding at any resolution into Albedo, Height, Roughness, and Normal maps.',
    problem:
      'Static PNG and WebP tiling textures eat megabytes and pixelate on zoom, while hand-writing compact shader graphs for arbitrary surface photos is tedious and hard to port.',
    details: [
      '72-byte bytecode programs (>21,000× smaller than raw 1024×1024 RGB) small enough to share in a #sfg= URL hash with no backend',
      'Zero-dependency Rust encoder using 28 perceptual descriptors and adaptive evolutionary search (~0.7s per 256×256 input)',
      'Decoders in single-header C99, GLSL/WGSL shaders, and a 6.07 KB no_std Wasm studio with 800% zoom and live browser evolution',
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
    shortClaim: 'Zero-alloc O(log r) Spectre monotile engine',
    stackLabel: 'C99 · Rust · GLSL · Live',
    statusTag: 'MIT · 9.71 KB no_std Wasm',
    summary:
      'Stateless spatial query library for the chiral aperiodic Spectre monotile: give it any 2D coordinate and get back its tile ID, species, rotation, local UV, and neighbors with zero heap allocation.',
    problem:
      'Tiling large procedural surfaces without visible grid repetition usually demands cached geometry, big lookup tables, or mirrored Wang tiles that flip normal maps and 3D assets.',
    details: [
      'Exact Z[ζ₁₂] algebraic integer math across 18 hierarchy levels (>20.8M tile radius in int32_t), 0 bytes heap RAM, and ~1.0 µs C99 query time',
      'Strictly chiral positive handedness (no reflections) with bit-exact parity across single-header C99, GLSL, WGSL, and a 9.71 KB no_std Wasm module',
      'Checked against a 559-tile Gen-3 oracle and 10,000 multi-scale queries, with a split-screen WebGL2 playground comparing Square, Wang, and Spectre',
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
      'Browser-based infinite music player and harmonic canonizer running fully client-side in Web Workers with sub-millisecond phase-locked transitions.',
    problem:
      'Simple beat-jumping loops cut loud choruses straight into quiet verses or chop vocals mid-word, while proper music analysis usually gets pushed to a server.',
    details: [
      'Pure-TypeScript Web Worker MIR: stereo Mid/Side STFT-HPSS, SuperFlux onsets, MFCCs, and 4-beat phrase windows',
      'Sub-millisecond waveform phase locking across four 60fps HiDPI visualizers (Platter, Orbital, Wave) plus Canon mode',
      'No backend needed for local files or Audius streams, with an optional local FastAPI + librosa server',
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
      'Zero-dependency safe Rust diff, match, and fuzzy patch engine with linear-space Myers bisect, deterministic work budgets, and Rust, C ABI, WASM/JS, and Python bindings.',
    problem:
      'Older Diff Match Patch ports diverge on UTF-16 indexing, hit 65k line caps, and rely on wall-clock timeouts instead of hard work budgets or clean cross-language ABIs.',
    details: [
      'O(N + M) Myers bisect with u32 line-ID mode, max_work budgets, ResourcePolicy::Strict, and cooperative CancelToken',
      'Explicit Unicode-scalar and UTF-16 (DmpJavaScript / DmpJava) profiles with DMP wire-format fuzzy patch apply',
      'One core powering crates.io (diffloom), C ABI, WebAssembly/JS, and Python bindings, backed by fuzz targets and docs.rs docs',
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
    shortClaim: 'Live campus dining queue & menu tracker PWA',
    stackLabel: 'Next.js · Supabase · Live',
    statusTag: 'Production PWA · crowdsourced telemetry',
    summary:
      'Live Progressive Web App tracking multi-line campus dining queues, automated weekly menu changes, and crowdsourced dish availability.',
    problem:
      'Dining queues swing wildly and dishes sell out without notice, while open crowdsourced trackers are easy to poison with fake off-site reports.',
    details: [
      '2-zone geofenced reporting, weighted-median wait estimates with historical fallback, active meal-window locks, and a 5-person quorum for sold-out flags',
      'Automated weekly menu scraping with mid-week diff tracking, availability confidence, daily ratings, and client-side Mon–Sun preloading',
      'Works without login, with optional Google, Discord, or Email Magic Link profiles on Next.js 15, React 19, Zod, and Supabase',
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
      'RFC 7616 HTTP Digest Authentication for Ruby alongside three zero-dependency TypeScript rewrites of classic Node.js utilities.',
    problem:
      'Small protocol libraries and core Node helpers often stay stuck on decade-old specs (RFC 2617 MD5, untyped CommonJS) even while projects still depend on them.',
    details: [
      'digestory (Ruby, GitHub): RFC 7616 + RFC 5987, SHA-256 / SHA-512-256, qop=auth-int, UTF-8 NFC, replay protection, and a Net::HTTP adapter',
      'Three published npm packages: zero-dependency ESM + CJS with first-party TypeScript types, AbortSignal, and Symbol support',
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
    'Code across these repositories is written with AI assistance. My work is picking the problems, defining scope and constraints, making architectural trade-offs, setting verification checks, and steering iteration.',
  education: [
    {
      program: 'B.Sc. Information and Business Systems (Full-time)',
      institution: 'University of Zagreb, Faculty of Organization and Informatics (FOI)',
      period: '2025 – Present (expected 2028–2029)',
      note: 'Completed coursework: Computer Programming 1 & 2, Information and Computer Systems, Databases 1, English for IT.',
    },
    {
      program: 'Computer Technician (Tehničar za računalstvo)',
      institution: 'Four-year vocational secondary qualification (EQF Level 4)',
      period: 'Completed 2025',
      note: 'Computer networks (OSI/TCP-IP, subnetting, routing & switching, VLANs, DNS/DHCP, firewalls), OS administration, relational databases, systems security, and digital logic.',
    },
  ],
  researchInterests: [
    'Trustworthy & Explainable AI (XAI), LLM tool-use reliability',
    'AI systems safety & deterministic execution boundaries',
    'Foundational machine learning & statistical evaluation',
    'Applied cryptography & software security',
    'Programming languages & software systems',
  ],
  skills: {
    intermediate: ['Python', 'C', 'C++', 'SQL'],
    beginner: ['Java', 'JavaScript', 'TypeScript', 'Rust'],
    tools: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'PostgreSQL', 'Node.js', 'AI-assisted workflows'],
  },
};
