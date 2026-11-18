# Ticket 00 — Web app setup

## Parent
`tickets/00-foundation/context.md`

## Why this ticket exists
An empty, lint-clean, type-checked Vite app that boots, resolves the shared packages, and has the folder structure every page ticket will fill.

## What you will have at the end
- `apps/web` (Vite + React 19 + TypeScript strict + react-router-dom v7 + react-query v5)
- Aliases (`~components`, `~services`, `~hooks`, `~utils`, `~constants`, `~providers`, `~pages`, `~types`)
- SCSS Modules + Tailwind v3 + `classnames` as `cn`; Open Sans self-hosted
- `@kalortech/eslint-config`, Prettier, Vitest + Testing Library
- Environment constants in `src/constants/env.ts`
- A "School not found" fallback page

## What this builds on
Root workspace (ticket 00), `packages/domain` (setup), `backend` (types).

## Key concepts
**No antd on the public site.** Visual fidelity to the design and a small visitor bundle matter more than component reuse here; the site is styled with SCSS Modules + Tailwind on the theme CSS variables. `@kalortech/shared-components` is used only if a needed input exists and is light (the contact form uses plain inputs styled per design spec §3.19). Flag any exception in the PR description.

**Fonts.** Open Sans variable (`woff2`, normal + italic) self-hosted in `public/fonts`, preloaded; `font-display: swap`.

**Env.** `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SCHOOL_SLUG`, `VITE_SITE_URL`: read once in `src/constants/env.ts`; nothing else touches `import.meta.env`.

## Affected files
`apps/web/{package.json,vite.config.ts,tsconfig*.json,tailwind.config.js,postcss.config.js,eslint.config.js,index.html}`, `src/{main.tsx,App.tsx,constants/env.ts,styles/globals.scss}`, `public/fonts/`

## References
- `~/.claude/knowledge_center/frontend/01-stack.md`, `02-folder-structure.md`, `08-styling.md`
- `../adullam/frontend/` (config baseline)
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §2.2 (typography), §2.5 (breakpoints)
- `sunland-website-project/design-reference/assets/fonts/OFL.txt`
