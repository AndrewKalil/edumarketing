# Domain 31 — Honour fields

## Parent
`tickets/73-section-menus/context.md`

## Why
The admin and site share the Honour type and the featured cap.

## End state
- `Honour` (in `packages/domain/src/athletics/`) gains `description`, `imageMediaId`, `isFeatured`. `needsPhoto` is derived by `honourNeedsPhoto` (no photo).
- `isHonoursFeaturedLimitReached(honours)` counts live featured honours against the cap.
- `HONOURS_FEATURED_MAX = 3`, mirroring SQL.
- Year grouping and excerpt helpers reused from achievements; honours keep `groupHonoursByYear`.

## Builds on
`packages/domain/tickets/30-achievements`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
