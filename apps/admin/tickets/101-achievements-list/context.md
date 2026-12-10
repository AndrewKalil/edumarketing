# Admin 101 — Achievements list

## Parent
`tickets/71-achievements/context.md`

## Why
Staff need a list to see, order and open academic achievements.

## End state
- New **Achievements** entry in the Academics section menu, between Courses and People (`Trophy` icon, section key `Academics`). Route `/academics/achievements`.
- A sheet page in the ticket 88 look: search bar and one list on a white sheet, rows grouped by year label (group order from `groupByYearLabel`), thin row lines, tools visible on hover and focus.
- Row: drag handle (reorders within its year), thumbnail, title, a one-line description excerpt. Normal state carries no tag; only exceptions show: **Featured**, **Needs a photo** (featured but no photo), **Hidden** (archived, shown under a filter chip "Archived").
- Topbar: breadcrumb "Academics › Achievements", count badge, "Saved to your draft", icon-only primary plus button (tooltip "New achievement") that opens the dialog from admin 102.
- Empty state in the same style as `AthleticsEmptyState`.
- Row actions in the dialog and a row overflow-free hover tool: Archive / Restore as an icon button, as on Honours rows.
- Footer note under the list: "Drag to reorder within a year. Up to 3 featured achievements show as highlights on the website." The cap number comes from `ACHIEVEMENTS_FEATURED_MAX`.
- Read-only when the draft is locked by someone else (`useIsReadOnly()`).

## Rules
- No hex literals; tokens only. Page reads and writes go through `~services/achievements` (draft overlay pattern as `honours`), never Supabase in components.
- Athletic honours are **not** listed here; they stay under Athletics.

## Builds on
`apps/admin/src/pages/AcademicsPage/` (`SectionMenu`, `SectionSheet`, `ACADEMICS_SECTIONS`), `pages/AthleticsPage/HonoursCard`, `HonourYearGroup`, `HonourRow`, `AthleticsEmptyState`, `components/SortableList`, `FilterChip`, `SearchBar`, `services/honours/`. Needs backend 64 and domain 30.
