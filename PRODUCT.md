# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output to `./dist`) + vanilla Three.js, loaded only for the interactive scene. Deployed to Cloudflare Workers Static Assets via `wrangler.jsonc` (`assets.directory: ./dist`) from the GitHub repo `Crynspier/crynspier.github.io`. No backend.

## Users

1. **Internship reviewers** (recruiters, engineering leads, professors) opening the link from a CV, email, or GitHub profile. They have under a minute and need to know who Leon is, what he has shipped, and how to reach him.
2. **Open-source developers** arriving from a repo or registry page who want to judge whether the projects are serious, and to jump to the code.
3. **Leon himself**: the site is his personal digital workshop, a place he wants to return to and extend.

## Product Purpose

The personal site and GitHub profile README of Leon Zjakić (`Crynspier`), a first-cycle undergraduate in Information and Business Systems at FOI (University of Zagreb, Varaždin). It shows his shipped open-source work across Rust, Python, TypeScript, Ruby and Node, and opens doors to internships and open-source credibility. Success: a reviewer leaves knowing his focus (trustworthy AI, security, software systems), has opened at least one project, and has his email.

## Positioning

A student who conceives, specifies and directs real systems projects, built with AI assistance, and says so openly. That covers LLM tool-call verification (`localegate`), Git secret encryption on crates.io (`git-agecrypt`), a diff/patch engine with a C ABI (`diffloom`), RFC 7616 digest auth (`digestory`), a live browser DSP music player (`cadenzal`) and modernized npm primitives. The breadth across domains and the honesty about method are his alone.

## Operating Context

- The link is opened from a CV, email signature, GitHub profile, or repo README, on desktop and phone.
- The companion `Crynspier/Crynspier` profile README renders on github.com in GitHub's light and dark themes; it can't run scripts, so only Markdown and self-contained SVG work there.
- `https://crynspier.github.io/cadenzal/` is a separate live GitHub Pages app; it stays where it is and gets linked to.

## Capabilities and Constraints

- Static site; must work without WebGL (mobile, low-power devices, `prefers-reduced-motion`), and all content must be readable without the 3D scene.
- Binding interaction requirement from Leon: genuinely interactive Three.js/WebGL, **not a game** (no driving or walking around a 3D world).
- No custom domain for now: served from the Cloudflare `*.workers.dev` URL and the `Crynspier/crynspier.github.io` repo.
- No third-party runtime widgets (stats cards, visitor counters).
- **No location or regional heritage motifs (binding):** Avoid mentioning Varaždin, Osijek, Croatia, or Glagolitic motifs in public site or GitHub README copy (keep education simply as FOI / University of Zagreb without geographic emphasis).
- **Dark, controlled register (binding):** Avoid overly bright/light grounds or gold/brass palettes; commit to a deep obsidian/anodized dark palette with high-craft GPU interactivity.
- Contact: email `leon.zjakic@gmail.com`, GitHub (`github.com/Crynspier`), and LinkedIn (`linkedin.com/in/leonzjakic`). **No resume PDF on the site** (Leon's decision).

## Brand Commitments

- Name: Leon Zjakić; handle `Crynspier`.
- Voice: plain, specific, understated. No "passionate developer" filler and no seniority inflation.
- **Honesty about method is binding:** his resume states that implementation was AI-assisted and that his own contribution is conception, problem selection, requirements and scope, design decisions, and directing development. The site must not contradict this (never "Rust expert", never invented roles).

## Evidence on Hand

Verified 2026-11-30:
- `agecrypt` on crates.io (v0.6.6): https://crates.io/crates/agecrypt; repo `Crynspier/git-agecrypt`, CI + release workflows, Sigstore provenance badge, MIT OR Apache-2.0.
- `diffloom` & `diffloom-core` on crates.io (v0.2.0): https://crates.io/crates/diffloom · https://docs.rs/diffloom; zero-dep `#![forbid(unsafe_code)]`, linear-space Myers bisect, C ABI v3, WASM/JS, Python bindings.
- npm: `ee-first-modern` 0.1.5, `delegates-modern` 0.1.2, `toidentifier-modern` 0.2.1.
- Live app: https://crynspier.github.io/cadenzal/
- Repos with substantial READMEs: `localegate` (v0.1.1, MIT, Python 3.12+), `digestory` (Ruby, RFC 7616).
- Resume: `C:\Users\leonz\Downloads\Leon_Zjakic_Resume.pdf` (education, skills, research interests); used as a text source only.

Absences (do not fabricate): `digestory` is **not published on RubyGems**; `localegate` is **not on PyPI**. No stars, downloads, users, testimonials, employers, or awards worth citing. GitHub stars are 0–1.

## Product Principles

1. Show the artifact, then the claim: every project links to code, a registry, or a live demo.
2. Honest scale: a student's workshop, ambitious and precise, never dressed up as a senior engineer's.
3. The interaction shows how he thinks, and the content stays reachable without it.
4. One identity across the site and the GitHub profile README.

## Accessibility & Inclusion

WCAG 2.2 AA contrast (including text over any canvas), full keyboard access, visible focus, `prefers-reduced-motion` respected with a static equivalent, and content that works with WebGL disabled.
