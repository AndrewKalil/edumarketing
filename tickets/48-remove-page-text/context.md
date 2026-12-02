# 48 — Remove Page text; one website per school

## Summary

Owner decision: schools differ too much for a generic text editor. One admin and one backend serve every school. Each school gets its own website that reads that school's data. Text that is not school data (page intros, headings, supplier note, fees note, timetable notes, home welcome, student leadership blurb, photo collage) is written into that school's website and changed by the developer on request. "Page text" is removed.

The two year labels that change every year are set in Settings: the current school year and the year admissions are open for.

## Goals

- No mention of Page text in the admin.
- The school can change both year labels without a developer.
- The documents describe one website per school.

## Scope

In: removing Page text from admin, domain and unbuilt tickets; admissions year column; a Settings screen with the school year card; `CLAUDE.md`, `docs/schema.md` and `docs/architecture.md`.

Out: building any school website; rewriting `apps/web` tickets for per-school sites (done when the first site starts); the other Settings cards (admin 27); creating a new school year (admin 33); removing the `pages` value from the database enum, because the `school_years` policies use it; editing tickets of already-built screens, which stay as history; tests.

## Children

| Ticket | Folder | Description |
|---|---|---|
| 45-admissions-year | `backend/tickets/45-admissions-year` | Admissions year column; regenerate types |
| 17-remove-page-text | `packages/domain/tickets/17-remove-page-text` | Remove the Page text navigation item; admissions year field |
| 68-remove-page-text | `apps/admin/tickets/68-remove-page-text` | Remove links, route and copy |
| 69-settings-school-year | `apps/admin/tickets/69-settings-school-year` | Settings screen with the School year card |

## Documents and unbuilt tickets

- Delete `apps/admin/tickets/26-page-text` and `backend/tickets/15-page-sections`.
- Remove `page_sections` and Page text from `backend/tickets/17-drafts-tables`, `19-public-api`, `21-seed`, `32-edge-preview-snapshot`, `packages/domain/tickets/08-public-snapshot`, `tickets/02-content-schema`, `tickets/08-admin-content-screens`.
- `docs/schema.md`: drop the page tables from §2.10 and the overview diagram; note the decision in the handoff mapping.
- `docs/architecture.md`: one website per school under `apps/sites/<school>`, sharing `packages/domain`.
- `CLAUDE.md`: "No school-specific values in components" applies to the admin and shared packages. A school's own website may hold its fixed copy; anything the admin edits still comes from data. Add the override row "Page text editor → fixed copy in each school's website".

## Order

Backend 45 → `pnpm db:types` → domain 17 → admin 68 → admin 69.
