# crynspier.github.io

Personal portfolio and technical workshop for Leon Zjakić (`Crynspier`), built as a static Astro site with an interactive WebGL Chladni standing-wave particle plate.

**Live site:** [crynspier.github.io](https://crynspier.github.io)

## Overview

- **Interactive Chladni Plate (`src/scripts/chladni-plate.ts`)**: Zero-dependency WebGL GPU particle simulation (`22,000` grains on desktop, `8,500` below `768px`, DPR capped at `2`) mapping eleven resonant eigenmodes `(m, n)` to featured systems (`localegate`, `lockgauge`, `modalsdf`, `git-agecrypt`, `kadvlak`, `seedforge`, `spectremap`, `cadenzal`, `diffloom`, `kajzajest`, and `digestory · npm`) via a scrollable right-hand mode rail with a custom vertical slider.
- **Reduced-Motion & No-WebGL Fallback (`src/scripts/chladni-math.ts`)**: Generates exact marching-squares SVG nodal contours server-side when `prefers-reduced-motion: reduce` is enabled or WebGL is unavailable, alongside viewport/tab auto-pause and a manual pause/excite toggle.
- **Self-Hosted Typography (`public/fonts/`)**: Ships local `.woff2` subsets (`latin` and `latin-ext`) for `Bricolage Grotesque`, `Atkinson Hyperlegible`, and `Fragment Mono`.

## Prerequisites

- **Node.js 22+** and `npm` (matches `.github/workflows/deploy.yml`)

## Local Development

```bash
npm ci
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local Astro development server (`astro dev`). |
| `npm test` | Run unit tests for Chladni eigenmode math and project catalog integrity (`node --test`). |
| `npm run build` | Run Astro/TypeScript checks and build static output to `./dist` (`astro check && astro build`). |
| `npm run preview` | Serve the built `./dist` output locally (`astro preview`). |

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build and deploy workflow
├── astro.config.mjs               # Static Astro config (site URL, _astro assets)
├── wrangler.jsonc                 # Optional Cloudflare Workers static assets config
├── public/
│   ├── favicon.svg
│   └── fonts/                     # Self-hosted .woff2 fonts
├── src/
│   ├── data/projects.ts           # Flagship systems, npm primitives, profile metadata
│   ├── layouts/BaseLayout.astro   # Base HTML shell, metadata, font preloads
│   ├── pages/
│   │   ├── index.astro            # Single-page portfolio and plate stage
│   │   └── 404.astro              # Custom 404 page
│   ├── scripts/
│   │   ├── chladni-math.ts        # Chladni eigenmode math and polyline SVG paths
│   │   └── chladni-plate.ts       # Zero-dependency WebGL particle physics and GLSL shaders
│   └── styles/
│       ├── tokens.css             # Design tokens
│       └── global.css             # Layout and component styles
├── PRODUCT.md                     # Product brief and content architecture
└── DESIGN.md                      # Obsidian Chladni Plate design system specification
```

## Deployment

- **GitHub Pages (active CI)**: Pushing to `main` (or triggering `workflow_dispatch`) runs `.github/workflows/deploy.yml` on Node.js 22, builds `./dist` via `npm run build`, and deploys to `https://crynspier.github.io`.
- **Cloudflare Workers Static Assets**: `wrangler.jsonc` is included to serve `./dist` with `not_found_handling: "404-page"` if deployed via Wrangler (not installed as a project dependency).

## Documentation

- [PRODUCT.md](PRODUCT.md) — Product direction, content hierarchy, and constraints
- [DESIGN.md](DESIGN.md) — Visual system, palette, typography, and motion tokens
