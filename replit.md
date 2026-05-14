# Cleopatra LLP

Corporate website for Cleopatra LLP — a sustainable sewage treatment solutions and road building projects company based in Paderborn, Germany.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/cleopatra-llp run dev` — run the frontend (reads PORT env)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- Required env: `DATABASE_URL` — Postgres connection string (not yet provisioned; contact form works without DB)

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React 19 + Vite + Tailwind CSS + framer-motion + wouter
- API: Express 5
- DB: PostgreSQL + Drizzle ORM (not yet provisioned)
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle for API), Vite (frontend)

## Where things live

- `artifacts/cleopatra-llp/src/` — React frontend
  - `pages/` — all page components (11 pages)
  - `components/layout/` — Navbar, Footer
  - `contexts/LanguageContext.tsx` — bilingual i18n state (EN/DE) with localStorage persistence
- `artifacts/api-server/src/routes/contact.ts` — contact form POST endpoint
- `lib/api-spec/openapi.yaml` — API contract (health + contact endpoints)
- `lib/api-client-react/src/generated/` — generated React Query hooks
- `lib/api-zod/src/generated/` — generated Zod validation schemas

## Architecture decisions

- Bilingual (EN/DE) using a simple in-memory translations object + React context; no external i18n library needed for this scale.
- Contact form is handled via the Express API (`POST /api/contact`) — currently logs and returns success; can be wired to an email service later.
- Color palette: Deep navy (#0A1628), off-white (#F8F6F1), royal green (#1B5E20), gold/brass (#B8860B).
- Blueprint grid CSS texture used as decorative background on dark hero sections.
- framer-motion used for scroll-triggered entrance animations on all sections.

## Product

Multi-page corporate website with 11 pages:
- **Homepage** — hero, stats, services, projects, ecosystem/carbon footprint, testimonials, CTA
- **About Us** — history timeline, mission, values, sustainability
- **Services** — sewage treatment, road building, environmental engineering, consulting
- **Projects** — filterable portfolio with 8 case studies
- **Team** — CEO message, 10 team member profiles
- **Certifications** — 6 ISO/EU certifications, industry memberships
- **Careers** — 5 open positions, culture section
- **Reviews** — 6 client testimonials with star ratings
- **Contact** — form (with API submission), Google Maps embed, office info
- **Partners** — 8 partner organizations, partnership inquiry CTA
- **Privacy Policy** — full GDPR-compliant text in EN and DE

## User preferences

- Multi-page website (not single-page)
- Bilingual: English (EN) and German (DE) with flag switcher in navbar
- Color scheme: Blue/navy, off-white, royal green
- No emojis in main UI text (only flag emojis in language switcher are permitted)

## Gotchas

- Codegen must be re-run after any OpenAPI spec change: `pnpm --filter @workspace/api-spec run codegen`
- Language is stored in localStorage under key `cleopatra-lang`
- The contact route does not yet send email — it logs and returns success. Wire to SMTP/SendGrid when ready.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
