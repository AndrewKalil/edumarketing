# Ticket 06 — Technical implementation

## Data (one hook per card; each a single small query)
`useNeedsAttentionInputs()` gathers counts with `select(..., { count: "exact", head: true })` queries (RLS-filtered): submitted drafts, old drafts, unread messages, next-Monday week existence, storage usage. `getNeedsAttention(inputs, context)` in `DashboardPage.utils.ts` turns them into the ordered, capped list `[{ key, label, count, href }]`.

## Selecting the dashboard
`getDashboardVariant(membership)` returns an enum: `Platform | SchoolAdmin | Editor | Canteen | Coach | SectionTiles`. Canteen = exactly `[lunch]`; Coach = `[athletics, events]` (any order) per design; otherwise generic tiles (one card per section with count, drafts, Open link). Cases beyond the three designed ones use tiles.

## Backup status for the platform card
Backend ticket 28 adds `platform_status` (key → jsonb) written by the backup workflow; `platform_health()` returns `{ health, lastBackup, rebuild }` for platform admins only. If either is missing the card shows "Unknown" rather than a green tick.

## Tests
- `getNeedsAttention`: each rule on/off, the Thursday boundary in the school's timezone, cap at 5, stable ordering
- Variant selection for every role/section combination
- Canteen dashboard shows this week and next week states and "Copy this week to next week" only when next is missing
- Platform card handles a failed health call without breaking the page
- Mobile tiles render for a section editor with 3 sections
- axe on all variants
