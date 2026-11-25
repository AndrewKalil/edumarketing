# 42 — Athletics redesign

## Summary

Build the admin Athletics page: one board with a **Teams** card and an **Honours** card. Teams are a sortable list in the website order; each team opens in a modal (`?edit=<id>`) that autosaves into the user's draft and shows a live "On the website" preview. Honours read as a ledger grouped by year, newest first, matching the public list. A coach (athletics + events section editor) can maintain the whole page without help.

This replaces `apps/admin/tickets/21-athletics` (side-panel design, never built). Where this ticket differs from `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.12 and the old ticket 21, this ticket wins:

| Spec / old ticket 21 shows | This project does |
|---|---|
| Team edits in a side panel (desktop) / full screen (mobile) | Edit in a modal at `?edit=<id>`, same as People and Documents. Fields autosave; footer has only **Done** |
| Honours: one flat sortable list with inline Year + Title | Honours auto-grouped by year (newest first). Drag only reorders titles inside a year. Editing a year moves the row to its group |
| No website preview | A live preview card that looks like the public team box (photo, name, groups, coach) |
| Add buttons inside each card | Topbar icon-only primary plus = "Add team". "Add an honour" is the footer action of the Honours card |
| Gaps only visible inside the editor | Issue chips on rows: "No photo", "No coach", "Needs confirming" (text with a `[placeholder]`) |
| `coach_either` as an immediate CHECK | Deferred constraint trigger (swap is two draft changes applied one at a time at publish), same pattern as `student_consent` |

## Goals

- A coach sees who coaches what, in the website order, and changes the order by dragging.
- Anything missing on a team is visible on its row without opening it.
- Adding or editing a team never leaves the page.
- Honours in the admin look like the public honours list, so there are no surprises after publish.
- Choosing a coach from staff or typing a name is one clear choice, never both.

## Scope

In scope: `teams` and `honours` tables, policies, draft-engine registration; domain types and helpers; admin Athletics page, team modal, coach picker; route wiring (replace the placeholder).

Out of scope:
- Coach dashboard cards (`apps/admin/tickets/06-dashboards-per-role`).
- Public `/athletics` page (`apps/web/tickets/08-athletics`).
- Attaching the athletics form document (uses `44-document-picker` later).
- Year rollover behaviour (`backend/tickets/29-year-rollover-rpc` leaves teams untouched).
- Tests (paused project-wide).

## Children

| Ticket | Folder | Description |
|---|---|---|
| 38-athletics-tables | `backend/tickets/38-athletics-tables` | `teams` and `honours` tables, same-school guards, content policies |
| 39-athletics-editable-tables | `backend/tickets/39-athletics-editable-tables` | Register both tables with the draft engine; regenerate types |
| 12-athletics-helpers | `packages/domain/tickets/12-athletics-helpers` | `Team` / `Honour` types, `groupHonoursByYear`, coach name, placeholder detection |
| 58-athletics-board | `apps/admin/tickets/58-athletics-board` | Services, page, teams list, honours ledger, route wiring, empty states |
| 59-team-dialog | `apps/admin/tickets/59-team-dialog` | Team modal: fields, coach picker, photo, live preview, header actions, `?edit=` deep link |

## Order

Backend 38 → backend 39 → `pnpm db:types` → domain 12 → admin 58 → admin 59.

## References

- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.12, §13.2
- `docs/schema.md` §2.8, §2.11
- `backend/tickets/10-people-athletics/technical-implementation.md` (original teams/honours SQL)
- `tickets/41-people-redesign` (modal, preview card and issue-chip precedent)
- `apps/web/tickets/08-athletics` (what the public page shows)
- `CLAUDE.md` → "Topbar interaction model", "Typography rules (admin)", "What not to add"
