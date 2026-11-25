# Admin ticket 58 — Athletics board

## Parent

`tickets/42-athletics-redesign`

## Why

The Athletics route still shows a placeholder. The coach needs to see the public page's shape (which teams, who coaches, what honours) and fix gaps without opening each item. This ticket builds the page; ticket 59 builds the team modal. The old ticket 21 planned a side panel and a flat honours list; this builds the redesign in the parent.

## End state

- Route `/athletics` (section `athletics`) shows the board. Breadcrumb "Athletics" is the only title.
- **Description line** under the breadcrumb: "Drag teams to change the order they appear on the website. Honours are listed by year, newest first." (Showing `school_profiles.athletics_name` is deferred: the admin has no school-profile service yet.)
- **Layout:** Teams card and Honours card side by side from 1280px (Teams wider), stacked below. Both use `CardSection`.
- **Topbar:** icon-only primary plus with tooltip "Add team". Clicking creates a draft team and opens its modal (ticket 59). The title badge shows the team count (`useSetTitleBadge`).
- **Teams card** (one sortable list, the website order):
  - Row: drag grip, 16:9 photo thumbnail or a quiet empty tile, team name, groups text, coach name (or nothing), issue chips, archive icon on hover. The whole row opens the modal (`?edit=<id>`); the grip, chips and archive icon do not.
  - **Issue chips** (warning style, sentence case): "No photo", "No coach", "Needs confirming" (any field with `[placeholder]` text). A chip opens the modal focused on the matching field (`?edit=<id>&focus=photo|coach|name|groups`).
  - **Archived teams:** collapsed "Archived (N)" section under the list with a Restore icon on each row. Hidden when N is 0.
  - **Reorder** persists on drop to `sort_order` in my draft.
  - **Empty state:** "No teams yet" / "Add each sport with a photo." / "Add a team".
- **Honours card** (a ledger):
  - Honours group by year, newest first (`groupHonoursByYear`). Each group has an accent rail on its left edge and a year heading in the primary colour.
  - Row: drag grip, inline Year field (narrow) and Title field (both autosave on blur), archive/delete icon (the optional `team_id` link is left out of the UI: the public page groups by year only), "Needs confirming" chip when a field has `[placeholder]` text.
  - Drag reorders titles only inside their year. Editing a year moves the row to its new group on blur.
  - **Footer action:** "Add an honour" (`AddItemButton`) creates a draft row in the newest year group and focuses its title field.
  - **Empty state:** "No honours yet" / "List championships and achievements, newest first." / "Add an honour".
- **Read-only state:** `useIsReadOnly()` disables grips, plus and inline fields.

## Builds on

- Tickets: backend 38 and 39, domain 12, `tickets/41-people-redesign` (roster precedent, `55-people-roster`)
- `apps/admin/src/components/SortableList`, `components/pagePatterns/BoardPage`, `components/CardSection`

## References

- `apps/admin/src/pages/PeoplePage` (page, hooks, rows, issue chips)
- `apps/admin/src/services/people` (service shape)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.12, §13.2
- `CLAUDE.md` → "Topbar interaction model", "Typography rules (admin)", "What not to add"
