# Ticket 04 — Domain package

## Why this ticket exists
Rules that both apps need (visibility, theme derivation, dates, labels, permissions) must exist exactly once. `packages/domain` is pure TypeScript with no React and no Supabase, so it is trivially testable and survives any future backend swap.

## Goals
- Domain types mirroring the database shapes (camelCase)
- Visibility/time rules as pure functions
- `deriveTheme()` ported from `design-reference/assets/theme.js` with contrast validation
- Nassau-timezone date helpers with DST tests
- People title derivation (gendered labels)
- Section keys and the role → permission map (mirrors SQL `can_edit`)

## Scope
In: `packages/domain` only. Out: React, Supabase calls.

## What this builds on
Ticket 00. Draft constants are in ticket 03's child `07-draft-constants`.

## Children (all under `packages/domain/tickets/`)
`00-package-setup` (shared with ticket 00), `01-domain-types`, `02-visibility-rules`, `03-derive-theme`, `04-dates`, `05-people-labels`, `06-permissions-map`, `08-public-snapshot`, `09-calendar-rules` (used by admin preview), `10-lunch` (lunch types, labels and week helpers); `07-draft-constants` belongs to ticket 03

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4, §5.9, §7b
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3, §9, §16
- `sunland-website-project/design-reference/assets/theme.js`, `theme-default.css`
- `sunland-website-project/content/content-model.ts`
