# Ticket 00 — Admin app setup

## Parent
`tickets/00-foundation/context.md`

## Why this ticket exists
The admin SPA's skeleton, built exactly to the owner's standards so every later screen is a composition of existing pieces.

## What you will have at the end
- `apps/admin` (Vite + React 19 + TS strict + antd v6 + react-router-dom v7 + react-query v5 + formik/yup via `@kalortech/shared-logic`)
- `@kalortech/shared-components` and `@kalortech/shared-logic` installed, aliases and barrels in place
- SCSS Modules + Tailwind v3 + `cn`; Open Sans via antd token
- Supabase client (`~integrations/supabase`, anon key, `public` schema) with `Database` types
- Test setup (Vitest + Testing Library + `@kalortech/shared-components/testing`)
- Route table skeleton (lazy-loaded), `noindex` meta, env constants
- Playwright wired at the repo root (`e2e/admin`)

## What this builds on
Root workspace; `packages/domain`; `backend`.

## Key concepts
**Providers we use and skip.** Use `QueryProvider`, `TenantProvider`, `ThemeProvider` (light mode only; see theming ticket). **Do not use `PageSaveProvider`**: it is the save-button pattern, and this admin has no Save button (autosave, ticket 08).

**Standard-conflict notes.** The design system describes Save/Publish bars and a "Leave without saving?" dialog; both are superseded by autosave + review (see `CLAUDE.md`). Anything in the PDFs that depends on them is adapted in the specific ticket.

**Mobile first-class.** Every admin screen must work at 390px (design system §7.1).

## Affected files
`apps/admin/{package.json,vite.config.ts,tsconfig*.json,tailwind.config.js,eslint.config.js,index.html}`, `src/{main.tsx,App.tsx,constants/,integrations/supabase/,providers/,routes/}`

## References
- `~/.claude/knowledge_center/frontend/*` (all), `shared-packages/02-shared-components.md`
- `../adullam/frontend/package.json`, `eslint.config.js`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §7
