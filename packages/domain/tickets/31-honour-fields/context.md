# Domain 31 — Honour fields

## Parent
`tickets/73-section-menus/context.md`

## Why
The admin and site share the Honour type and the featured cap.

## End state
- `Honour` gains `description`, `imageMediaId`, `isFeatured`, `needsPhoto` (derived: no photo).
- `HONOURS_FEATURED_MAX = 3`, mirroring SQL.
- Year grouping and excerpt helpers reused from achievements; honours use the same `groupByYear`.

## Builds on
`packages/domain/tickets/30-achievements`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
