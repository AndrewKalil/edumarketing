# Ticket 00 — Foundation

## Why this ticket exists
Nothing else can start until the workspace, tooling and quality gates exist. This ticket creates the empty monorepo so every later ticket lands in a repo that already lints, type-checks and tests.

## Goals
- pnpm workspace with `apps/sites/<school>`, `apps/admin`, `backend`, `packages/domain`
- Shared `tsconfig.base.json`, `@kalortech/eslint-config`, Prettier
- Supabase project initialised in `backend/` and runnable locally
- CI skeleton that runs typecheck, lint and unit tests on every PR
- `git init`, `.gitignore`, `.env.example`

## Scope
In: tooling and empty app shells that boot. Out: any feature code, any migration beyond `supabase init`.

## What this builds on
Nothing.

## Children
| Area | Ticket |
|---|---|
| backend | `backend/tickets/00-supabase-init` |
| packages/domain | `packages/domain/tickets/00-package-setup` |
| apps/sites/sunland | `apps/sites/sunland/tickets/00-app-setup` |
| apps/admin | `apps/admin/tickets/00-app-setup` |
| CI | `backend/tickets/27-ci-and-environments` (CI skeleton part) |

## References
- `docs/architecture.md` (layout)
- `CLAUDE.md` (rules and commands)
- Setup to copy: `../adullam/frontend/{package.json,eslint.config.js,tsconfig*.json,vite.config.ts,tailwind.config.js,postcss.config.js}`
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §1, §12, §13
