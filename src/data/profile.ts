import type { ProfileInfo } from './types';

export const profile: ProfileInfo = {
  name: 'Seng Sok Ang',
  monogram: 'SA',
  handle: '@SUPxZERO',
  role: 'Full-Stack Systems Architect & Creative Engineer',
  headline: 'Multi-tenant systems, offline commerce, and spatial interfaces.',
  subheadline:
    'Designing resilient PostgreSQL RLS architectures, bilingual Khmer/English software, and real-time graphics from Phnom Penh.',
  location: 'Phnom Penh, Cambodia',
  coordinates: '11.5564° N, 104.9282° E',
  timezone: 'ICT · UTC+7',
  email: 'sengsokang093@gmail.com',
  phone: '+855 12 210 235',
  githubUrl: 'https://github.com/SUPxZERO',
  availability: {
    status: 'Available for Select Engineering Engagements',
    note: 'Full-stack architecture, multi-tenant SaaS, offline-first POS/ERP, and interactive WebGL frontends.',
    openToWork: true,
  },
  bio: 'Full-stack systems architect and B.S. Computer Science undergraduate in Phnom Penh building production enterprise platforms across HRIS compliance, multi-company FinOps, offline-first dual-currency retail/wholesale POS, and programmatic 3D motion pipelines.',
  thesis:
    'Software built for Southeast Asian operations cannot assume uninterrupted fiber or single-currency accounting. Every system I architect prioritizes database-enforced tenant isolation, deterministic offline continuity, strict WCAG typography across Khmer and Latin scripts, and verifiable audit trails.',
  principles: [
    {
      index: '01',
      title: 'Database-Enforced Isolation',
      detail:
        'Multi-tenancy lives in PostgreSQL FORCE ROW LEVEL SECURITY, immutable WORM audit hash chains, and strict OpenAPI 3.1 contracts — never scattered UI checks.',
    },
    {
      index: '02',
      title: 'Offline-First Operational Resilience',
      detail:
        'Retail counters, wet markets, and reception desks keep transacting when Wi-Fi drops via IndexedDB (Dexie.js), idempotent sync outboxes, and dual-currency USD/KHR ledgers.',
    },
    {
      index: '03',
      title: 'Bilingual Precision & Craft',
      detail:
        'First-class Khmer and English UX engineered with tabular numeric discipline, WCAG 2.1 AA token systems, Typst PDF pipelines, and GPU-accelerated interaction.',
    },
  ],
  stats: [
    {
      label: 'Flagship Systems',
      value: '07',
      note: 'Production SaaS, ERP, FinOps & creative engines',
    },
    {
      label: 'Largest Production Schema',
      value: '160',
      note: 'Prisma/PostgreSQL models in commercial POS ERP',
    },
    {
      label: 'WCAG Token Audits',
      value: '460/460',
      note: 'Passing contrast checks across 10 token systems',
    },
    {
      label: 'National Distinction',
      value: '2022',
      note: 'Gold Medal · National STEM Competition',
    },
  ],
  languages: [
    { name: 'Khmer', level: 'Native', code: 'KM' },
    { name: 'English', level: 'Professional', code: 'EN' },
    { name: 'French', level: 'Elementary', code: 'FR' },
  ],
};
