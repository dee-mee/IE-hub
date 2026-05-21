# IE Hub Africa

A continental digital platform for disability-inclusive education across Africa, hosted by LM International's Regional Hub Africa.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/ie-hub run dev` — run the frontend (port varies)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/scripts run seed` — seed the database with sample data
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET` — session secret

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Wouter routing, TanStack Query, Tailwind CSS v4, shadcn/ui
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Accessibility: WCAG 2.2 AA — skip links, ARIA landmarks, focus management, keyboard navigation, high-contrast mode, dyslexia font, text size control
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — source of truth for API contract
- `lib/db/src/schema/` — all 4 DB schema tables (resources, news, research, training)
- `lib/api-client-react/src/generated/api.ts` — generated TanStack Query hooks
- `lib/api-zod/src/generated/api.ts` — generated Zod schemas for server validation
- `artifacts/api-server/src/routes/` — all Express route handlers
- `artifacts/ie-hub/src/pages/` — all 10 page components
- `artifacts/ie-hub/src/components/layout/` — Header, Footer, Layout wrapper
- `artifacts/ie-hub/src/components/a11y-toolbar.tsx` — Accessibility toolbar
- `scripts/src/seed.ts` — database seeder

## Architecture decisions

- Contract-first API: OpenAPI spec → Orval codegen → typed React Query hooks + Zod server validators
- No mocked data: all content served from PostgreSQL via real API routes
- Accessibility toolbar floats on every page; uses CSS classes (.a11y-high-contrast, .a11y-dyslexia) on `<html>`
- Training table has no `publishedAt` — uses `createdAt`; Zod schema for training excludes date serialization
- `featured` flag on resources and news drives homepage featured sections

## Product

- **Home**: Hero, live platform stats, featured resources, latest news, upcoming events, CTA
- **Resources**: Filterable library by category, language, country; search; download tracking
- **Research & Policy**: Research papers, policy briefs, reports with type filter
- **Training**: Open/closed enrollment program cards with level, duration, language, topics
- **News & Events**: Tabbed news/events feed with dates and location
- **Members Forum**: Community of Practice info, membership application CTA
- **About**: Platform mission, 13-member steering committee, 11 country offices, target users
- **Contact**: Form with Zod validation + API submission
- **Donate**: Impact areas + contact-to-donate
- **Accessibility Statement**: WCAG 2.2 AA conformance, toolbar features, testing methodology

## Gotchas

- Always run `pnpm --filter @workspace/api-spec run codegen` after editing `openapi.yaml`
- Always run `pnpm --filter @workspace/db run push` after editing DB schema files
- Training response from API does not serialize date fields (no `publishedAt`), so `ListTrainingResponse.parse(items)` works directly
- `resources.tsx` imports `BookOpen as BookOpenIcon` from lucide-react (no local SVG)

## User preferences

- African-inspired color palette: Terracotta primary (`hsl(14 60% 43%)`), Deep Navy secondary (`hsl(215 56% 23%)`), Golden accent (`hsl(46 65% 52%)`)
- Font: Inter (sans) + Playfair Display (serif, headings)
- WCAG 2.2 AA compliance required throughout
- Platform serves educators, policymakers, OPDs and learners across Africa in 5 languages (English, French, Arabic, Swahili, Portuguese)
