# Admin 90 — Gallery step in the year rollover wizard

## Parent
`tickets/61-gallery/context.md`

## Why
Public gallery photos belong to a school year. When a new year starts, last year's photos leave the public site unless staff carry them over. The rollover wizard is where staff make that choice.

## End state
- The wizard (`apps/admin/src/pages/YearRolloverPage/`) has a **Gallery** step listing the closing year's photos.
- Each photo is set to **Keep** (moves to the new year), **Evergreen** (every year) or **Leave behind** (stays in the old year, hidden from the public site).
- Defaults: pinned photos Keep, everything else Leave behind. Bulk actions: "Keep all", "Leave all".
- The choices go into `p_options.gallery` of `start_school_year_to_draft`. The preview shows the counts.

## Builds on
- `backend/tickets/54-gallery` (rollover option)
- `apps/admin/tickets/89-gallery-page`
- `tickets/59-rollover-carry-over/context.md`

## References
- `apps/admin/src/pages/YearRolloverPage/`
