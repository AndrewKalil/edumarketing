# Ticket 00 — Domain package setup

## Parent
`tickets/00-foundation/context.md` (also serves `tickets/04-domain-package/context.md`)

## Why this ticket exists
`packages/domain` holds every rule both apps need exactly once: visibility, theme derivation, dates, labels, permissions, draft logic. It must be pure TypeScript (no React, no Supabase client, no DOM) so it is trivially testable, usable at build time for pre-rendering, and untouched by any future backend swap.

## What you will have at the end
- `packages/domain` as a pnpm workspace package `@edumarketing/domain`
- Module layout and barrel exports following the file-separation rules
- Vitest configured with coverage thresholds (100% for rules, ≥ 80% elsewhere)
- ESLint (`@kalortech/eslint-config`) and `tsc` clean
- A `contracts/` folder for fixtures shared with the database tests

## What this builds on
Ticket 00 root workspace.

## Key concepts
**Consumed as source.** `package.json` points `exports` at `src/index.ts`; Vite and `tsc` (`moduleResolution: bundler`) compile it with each app. No build step, no stale `dist`.

**Module shape** (every folder under `src/`):
```
src/dates/
  dates.ts            # public functions
  dates.types.ts
  dates.constants.ts
  dates.utils.ts      # private helpers
  dates.test.ts
  index.ts            # export * from ...
```

**Contract fixtures.** Rules that exist twice (TypeScript here, SQL in the database) are tested against one JSON file under `contracts/`. Vitest reads it; a generator writes the matching pgTAP file (tickets 02, 06, 07). If either side drifts, a test fails.

**Dependencies.** `ramda`, `ramda-adjunct` allowed (project standard). No runtime dependency on React, antd, supabase-js. Types only from `@edumarketing/backend/types`.

## Affected files
`packages/domain/{package.json,tsconfig.json,vitest.config.ts,eslint.config.js,src/index.ts,contracts/.gitkeep}`

## References
- `docs/architecture.md`
- `~/.claude/knowledge_center/general/02-file-separation.md`, `06-testing.md`
- `../adullam/frontend/eslint.config.js` and `tsconfig.app.json` as the lint/TS baseline
