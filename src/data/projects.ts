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
  version: string;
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
    stackLabel: 'Python 3.12+ · v0.1.1',
    statusTag: 'MIT · deterministic validation',
    summary:
      'Evidence-backed, deterministic locale-aware execution boundary for structured tool calls from local and small language models.',
    problem:
      'Compact models routinely corrupt locale-sensitive tool arguments—parsing 1.234,56 € as 1.23 (1000× scale loss), flipping DD/MM and MM/DD dates, fabricating omitted years or currencies, and mishandling DST transitions.',
    details: [
      'Exact-quote evidence grounding before any tool call executes',
      'Explicit locale profiles (hr-HR, en-US, en-GB) for numeric, currency, and date parsing',
      'Semantic-role checks, DST fold/gap hardening, adversarial input handling, and explicit user confirmation',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/Crynspier/localegate', kind: 'repo' },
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
    stackLabel: 'Rust · crates.io 0.6.6',
    statusTag: 'MIT OR Apache-2.0 · Sigstore verified',
    summary:
      'Modern, GPG-free alternative to git-crypt written in pure Rust using age v1, existing SSH keys, and hardware tokens.',
    problem:
      'Encrypting repository secrets with GPG requires fragile keyrings and manual setup across machines; teams need transparent Git filters backed by modern cryptography and verifiable releases.',
    details: [
      'Transparent Git smudge/clean encryption for *.secret.env, secrets/**, certs, and configs',
      'Recipient workflows via existing SSH keys and YubiKey/hardware tokens with key rotation',
      'Client-side and server/CI secret leakage checks; cross-platform releases with Sigstore provenance',
    ],
    links: [
      { label: 'crates.io (agecrypt 0.6.6)', href: 'https://crates.io/crates/agecrypt', kind: 'registry' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/git-agecrypt', kind: 'repo' },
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
    stackLabel: 'Rust · crates.io 0.2.0',
    statusTag: 'MIT OR Apache-2.0 · #![forbid(unsafe_code)]',
    summary:
      'Zero-dependency Rust core (#![forbid(unsafe_code)]) modernizing Diff Match Patch with linear-space Myers bisect, deterministic DoS budgets, and Rust, C ABI v3, WASM/JS, and Python bindings.',
    problem:
      'Historical Diff Match Patch ports rely on diverging UTF-16 indexing, 65k u16 line caps, and wall-clock timeouts without strict resource budgets or multi-language ABI discipline.',
    details: [
      'O(N + M) Myers bisect with u32 line-ID mode, max_work budgets, ResourcePolicy::Strict, and cooperative CancelToken',
      'Explicit Unicode-scalar and UTF-16 (DmpJavaScript / DmpJava) compatibility profiles with DMP wire-format fuzzy patch apply',
      'Single core powering crates.io (diffloom 0.2.0), C ABI v3, WebAssembly/JS, and Python bindings with fuzz targets and docs.rs API docs',
    ],
    links: [
      { label: 'crates.io (diffloom 0.2.0)', href: 'https://crates.io/crates/diffloom', kind: 'registry' },
      { label: 'docs.rs', href: 'https://docs.rs/diffloom', kind: 'repo' },
      { label: 'GitHub', href: 'https://github.com/Crynspier/diffloom', kind: 'repo' },
    ],
    featured: true,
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
    version: '0.1.5',
    repo: 'https://github.com/Crynspier/ee-first-modern',
    npm: 'https://www.npmjs.com/package/ee-first-modern',
    summary: 'Wait for the first event across multiple EventEmitters with automatic listener cleanup, Promise, and AbortSignal APIs.',
  },
  {
    name: 'delegates-modern',
    version: '0.1.2',
    repo: 'https://github.com/Crynspier/delegates-modern',
    npm: 'https://www.npmjs.com/package/delegates-modern',
    summary: 'Modern delegates@1.0.0 core API with ESM/CJS, first-party TypeScript types, symbol support, and additive auto() delegation.',
  },
  {
    name: 'toidentifier-modern',
    version: '0.2.1',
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
