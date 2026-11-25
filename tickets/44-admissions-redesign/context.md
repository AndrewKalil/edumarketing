# 44 — Admissions redesign

## Summary

Build the admin Admissions board: four sortable cards (How to apply, Key dates, What to bring, Fees) plus a single Application form card. Everything autosaves into the user's draft. Text in `[square brackets]` is a placeholder the school must confirm; rows holding one get a "Needs confirming" chip and the topbar shows a total.

This replaces the plan in `apps/admin/tickets/23-admissions` (written before the draft engine, `SortableList` and the Athletics board existed). Where this ticket differs from `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.14 / §8.9 and the old ticket 23, this ticket wins:

| Old ticket / spec says | This project does |
|---|---|
| Backend 12 already exists | It did not. Tables, policies and draft-engine registration are built here (backend 12 and 41) |
| Shared `RepeaterCard` with `FieldDefinition[]` | Built (admin 61) on `SortableList`, `useAutosaveRow`, `useAutosaveList`, `CardSection`. Reused by Academics and About |
| "Add {item}" tertiary button under the list | Footer `AddItemButton`-style dashed button per card. No topbar plus: there are four lists, so the plus would be ambiguous |
| Remove = undo toast, row removed on save | Remove archives (or deletes a row made in this draft) with a 6 s undo toast, via the shared `UndoToast` (moved to `~components`) |
| Application form "picker (existing or upload)" | `DocumentPicker` needs an owning row and column; admissions has none. One card instead: shows the current `application_form` document, Replace opens the document modal, Upload uses the upload dialog with the type preset |
| Step "text" | Column is `body_md`: a compact multiline field, no toolbar |
| Page head / questions box not mentioned | Info strip links to Page text (ticket 26) |
| Unit tests, axe | Paused project-wide |
| Gaps invisible | "Needs confirming" chips and a topbar count (`hasPlaceholderText` from the domain) |
| Soft warning above 12 items | Kept: "Long lists are harder for parents to read." |

## Goals

- The office can keep all admissions content current from one screen.
- Anything still unconfirmed is visible without reading every field.
- The board looks like the public page it feeds (numbered steps, ledger of dates and fees).

## Scope

In: four tables, policies, draft-engine registration, domain types, admin services, `RepeaterCard`, Admissions page, application form card, route wiring.

Out: page intro and questions box (Page text, ticket 26); public page (`apps/web/tickets/07-admissions`); tests.

## Children

| Ticket | Folder | Description |
|---|---|---|
| 12-admissions | `backend/tickets/12-admissions` | Four tables and policies |
| 41-admissions-editable-tables | `backend/tickets/41-admissions-editable-tables` | Register the tables with the draft engine; regenerate types |
| 14-admissions-types | `packages/domain/tickets/14-admissions-types` | `AdmissionStep`, `AdmissionDate`, `Fee`, `RequiredDocument` |
| 61-repeater-card | `apps/admin/tickets/61-repeater-card` | Shared `RepeaterCard`, `UndoToast` moved to `~components` |
| 62-application-form-card | `apps/admin/tickets/62-application-form-card` | Single-form card |
| 23-admissions | `apps/admin/tickets/23-admissions` | Services, page, route wiring |

## Order

Backend 12 → backend 41 → `pnpm db:types` → domain 14 → admin 61 → admin 62 → admin 23.

## References

- `docs/schema.md` §2.9
- `tickets/42-athletics-redesign` (board precedent)
- `apps/web/tickets/07-admissions`
- `CLAUDE.md` → "Typography rules (admin)", "What not to add"
