# 45 — Academics redesign

## Summary

Build the admin Academics board from the approved mockup (artifact "Academics board mockup"): a **Courses** card laid out like the public table (subject areas down the side, up to five grade bands across) and a **School day** timetable card. Everything autosaves into the user's draft. Text in `[square brackets]` is a placeholder the school must confirm; rows holding one get a "Needs confirming" chip and the topbar shows a total.

This replaces the plan in `apps/admin/tickets/24-academics` (written before the draft engine, `RepeaterCard` and the Admissions board existed). Where this ticket differs from `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.15 / §6.5 and old ticket 24, this ticket wins:

| Old ticket / spec says | This project does |
|---|---|
| Backend 13 already exists | It did not. Tables, policies and draft-engine registration are built here (backend 13 and 42) |
| `course_cells` keyed `(subject_id, level_id)` | Surrogate `id` plus `unique (subject_id, level_id)` so the draft engine has a single-column key (already decided in backend 13) |
| Grid cells are one input each | Cells read like the public table: each comma-separated item shows as a chip; click opens a text area; Enter or blur saves. Splitting is display-only, the stored value is the typed text |
| "Add row" button under the grid | Plus icon button in the Courses card header ("Add subject"), per the mockup |
| Row ✕ / drag only | Row overflow menu: Move up, Move down, Duplicate, Remove (6 s undo toast via shared `UndoToast`), plus drag grip |
| Removing a column: "will be deleted" | Archives the level; dialog states how many subjects have text in it; Undo restores the column and its cells until publish |
| Timetable: bespoke repeater | `RepeaterCard` (admin 61) with Time and Activity columns, labelled fields above |
| Notes inside Academics | Notes, intro and section copy live in Page text (ticket 26); an info strip and a card note link there |
| Unit tests, axe | Paused project-wide |
| Gaps invisible | "Needs confirming" chips and a topbar count (`hasPlaceholderText` from the domain) |

## Change after review: several school-day schedules

Elementary and high school run different bells, so the school day is not one list. A new table `timetable_schedules` (heading, sort order, archivable) owns the slots: each `timetable_slots` row gets a `schedule_id`. The board shows **one School day card per schedule**, titled by its heading, two per row from desktop width up (half each) and stacked on tablet and phone. Capped at 3 schedules. The office can rename, add and remove schedules; the public Academics page shows each one.

Seed: "Elementary" keeps the existing mockup times (unconfirmed, the owner works in the high school department); "High school" is 8:45 First period, 9:45 Second period, 10:45 to 11:00 Break, 11:00 Third period, 1:00 pm Lunch, 2:05 pm to 3:00 pm Last period.

New children: `backend/tickets/43-timetable-schedules`, and changes to 13, 42, domain 15, admin 64 and 24 (listed in each).

## Goals

- The office edits the course table the way parents read it.
- Anything still unconfirmed is visible without reading every cell.
- The board works on a phone: one card per subject.

## Scope

In: four tables, policies, draft-engine registration, domain types and `buildCourseGrid`, admin services, course grid editor (desktop + mobile), timetable card, Academics page, route wiring.

Out: page intro, section headings and notes (Page text, ticket 26); public Academics page; tests.

## Children

| Ticket | Folder | Description |
|---|---|---|
| 13-academics | `backend/tickets/13-academics` | Four tables and policies |
| 42-academics-editable-tables | `backend/tickets/42-academics-editable-tables` | Register tables with the draft engine; regenerate types |
| 15-academics-types | `packages/domain/tickets/15-academics-types` | Types, `splitCourseItems`, `buildCourseGrid` |
| 64-timetable-card | `apps/admin/tickets/64-timetable-card` | School day card on `RepeaterCard` |
| 63-course-grid-editor | `apps/admin/tickets/63-course-grid-editor` | Courses card: desktop grid, mobile cards, column dialog |
| 24-academics | `apps/admin/tickets/24-academics` | Services, page, route wiring (rewritten) |

## Order

Backend 13 → backend 42 → `pnpm db:types` → domain 15 → admin 64 → admin 63 → admin 24.

## References

- Mockup artifact: https://claude.ai/artifact/VsqkErJXtP5Sqp55AA8qRZ
- `docs/schema.md` §2.9
- `tickets/44-admissions-redesign` (board precedent), `apps/admin/tickets/61-repeater-card`
- `CLAUDE.md` → "Typography rules (admin)", "What not to add"
