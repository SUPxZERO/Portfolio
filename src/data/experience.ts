import type { ExperienceItem } from './types';

export const experiences: ExperienceItem[] = [
  {
    id: 'jl-enterprise-bayon',
    role: 'Full-Stack & Systems Engineer',
    company: 'JL Enterprise / Bayon Solution',
    location: 'Phnom Penh, Cambodia',
    startDate: 'Jun 2026',
    endDate: 'Present',
    periodLabel: 'Jun 2026 — Present',
    type: 'Commercial / Engineering',
    summary:
      'Architecting commercial retail/wholesale POS, multi-company FinOps software, B2B brand studios, encrypted cloud social publishing automation, and programmatic video pipelines across JL Enterprise, Bayon Solution, and Thea Sreyneth Fish operations.',
    highlights: [
      'Architected the Gen-2 Nuxt 3/Prisma/Dexie POS prototype and delivered 182 non-merge commits to Hyper-POS / TRE3POS (160-model PostgreSQL ERP) across offline-first sync hardening, Telegram approval bots, dynamic approval condition editors, tenant migrations, and double-entry GL failsafes.',
      'Built a Python + Gemini 2.5 Flash Vision OCR CLI digitizing handwritten Khmer wet-market daily fish stock ledgers into formula-preserving multi-sheet Excel workbooks with automated continuity checks.',
      'Solo-architected the SEPAKAM JL multi-company Payment & Operations platform (Hono OpenAPI 132 routes, Prisma 7 / 53 models, PostgreSQL FORCE RLS, Better Auth + TOTP, Nuxt 3 SPA, 60/60 PGlite + Vitest tests, AES-256 pg_dump recovery drills).',
      'Designed and built the Bayon Solution B2B Studio Showcase (6 architectural silhouettes, 12 compiled targets, 6 live ungated Cambodian POS/loan/ERP simulators) and the $0 AES-256-GCM MarketingHub cloud publisher spanning Meta, TikTok, YouTube, and Telegram.',
      'Co-engineered deterministic 60fps programmatic motion pipelines (HyperFrames, Three.js, GSAP 3, Python NumPy/SciPy DSP, FFmpeg -14 LUFS mastering) shipping 33+ commercial films with automated DOM cursor-hit verification.',
    ],
    stack: [
      'TypeScript',
      'Next.js 15',
      'Nuxt 3 / Vue 3',
      'Hono & Nitro',
      'PostgreSQL 16 (RLS)',
      'Prisma 6/7',
      'Dexie.js',
      'Python & Gemini AI',
      'Three.js & GSAP 3',
      'Docker & Railway',
    ],
  },
  {
    id: 'norton-university-intern',
    role: 'Frontend Developer Intern',
    company: 'Norton University',
    location: 'Phnom Penh, Cambodia',
    startDate: 'Jul 2025',
    endDate: 'Present',
    periodLabel: 'Jul 2025 — Present',
    type: 'Internship',
    summary:
      'Building accessible, responsive web interfaces and integrating modular frontend components with institutional backend services alongside senior university developers.',
    highlights: [
      'Engineered responsive, cross-browser web interfaces in TypeScript, HTML5, CSS3, and modern component systems with consistent layout parity across desktop, tablet, and mobile viewports.',
      'Collaborated with senior developers to wire UI views into backend REST endpoints while upholding shared design-system conventions, semantic accessibility, and maintainable code structure.',
      'Executed systematic cross-browser QA, layout regression testing, and rendering performance tuning prior to campus deployments.',
    ],
    stack: [
      'TypeScript',
      'React',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'REST Integration',
      'Accessibility & QA',
    ],
  },
];
