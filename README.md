# Seng Sok Ang — Architectural Portfolio

Personal engineering portfolio of **Seng Sok Ang** — Full-Stack Systems Architect & Creative Engineer based in Phnom Penh, Cambodia.

Built as an interactive dark-studio architectural showcase pairing a live Three.js WebGL spatial stage with verified case studies across multi-tenant enterprise SaaS, offline-first POS, FinOps platforms, WCAG design token systems, and programmatic motion pipelines.

## Tech Stack

- **Framework & Build:** React 19, TypeScript, Vite 6
- **Styling & Design System:** Tailwind CSS v4 (`@tailwindcss/vite`) with Concrete Obsidian palette tokens (`#0a0b0d` studio canvas, `#eceef2` editorial ink, `#c8ff00` restrained signal accent) and Space Grotesk / Inter / JetBrains Mono / Noto Sans Khmer typography
- **3D & Motion:** Three.js (isolated vendor chunk), Framer Motion, Lenis smooth scroll
- **Icons & Tooling:** Lucide React, ESLint 9 flat config (`typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Verification & Production Build

```bash
# Type-check and build production bundle
npm run build

# Preview production build locally
npm run preview

# Lint TypeScript & React sources
npm run lint
```

## Structure

- `src/three/` — Three.js architectural stage, procedural artifacts, camera/scroll choreography, and GPU cleanup
- `src/data/` — Strictly typed profile, flagship case studies, archive projects, experience, skills, and education data
- `src/components/` — Editorial HUD, case-study drawers, printable A4 CV modal, and accessible navigation
- `public/projects/` — Compressed WebP project visuals
