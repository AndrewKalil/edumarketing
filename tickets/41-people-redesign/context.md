# 41 — People redesign

## Summary

Build the admin People area as one page with Staff and Students tabs. Everything is edited in a modal on that page (no edit pages). The list is the website order: drag to reorder. Each person opens in a modal that autosaves into the user's draft and shows a live "On the website" preview card. Students cannot be published without recorded parental consent, and the page makes that gap visible and fixable in one click.

This replaces `apps/admin/tickets/20-people` (old edit-page design, never built). Where this ticket differs from `sunland-design-pdfs/03_admin/16_people-staff-list.pdf` and `17_people-student-consent.pdf` and `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11, this ticket wins:

| Spec / PDF shows | This project does |
|---|---|
| In-page "People" title, "Reference:" banner, "Add a staff member" text button | Breadcrumb is the title. Icon-only primary plus in the topbar, tooltip follows the active tab ("Add staff member" / "Add student leader"). No banner |
| Edit on a separate page (`People / Students / Raia Cargill`) | Edit in a modal at `?edit=<id>`; fields autosave; footer has only **Done** |
| Plain green "On the website" strip | A live preview card that looks like the public person card (4:5 photo, name, title) |
| Consent only visible inside the edit screen | "Needs consent" chip on the row, a filter chip, a topbar count badge, and a deep link (`?edit=<id>&focus=consent`) |
| Student school-year filter | Same; previous years are read-only and never reorderable |
| Division "Elementary" | Same wording for `lower_school`, from `packages/domain` |
| `profile_url` on staff | Dropped from v1 |
| Item actions in the page topbar | Icon buttons in the modal header (Archive/Restore, Delete); never an overflow menu |

## Goals

- Staff see who is on the website and in what order, and change the order by dragging.
- Anything that blocks publishing a person (no consent, no photo, hidden, second principal) is visible on the list row without opening it.
- Adding or editing a person never leaves the page.
- The wording rule (gender-worded titles, manual override) is visible in the preview card, not explained in help text.
- Students without consent cannot be published, and the reason is next to the status, not only in a tooltip.

## Scope

In scope: `apps/admin` People page and person modal; the people service; draft-engine registration of `people`; domain option lists and division labels.

Out of scope:
- Athletics (ticket 21). It will reuse a person picker later; not built here.
- Year rollover archiving (ticket 33).
- Tests (paused project-wide).
- Consent documents. Never uploaded; help text says "Keep them in the school office."

## Children

| Ticket | Folder | Description |
|---|---|---|
| 10-people-athletics | `backend/tickets/10-people-athletics` | Existing. The `people` table, constraints, consent trigger. **Must land first** (no migration exists yet) |
| 37-people-editable-tables | `backend/tickets/37-people-editable-tables` | Register `people` with the draft engine; regenerate types |
| 11-people-form-options | `packages/domain/tickets/11-people-form-options` | Role option lists per category, division labels, gender options. Builds on existing `05-people-labels` |
| 55-people-roster | `apps/admin/tickets/55-people-roster` | Service, page, tabs, filters, sortable rows, issue chips, empty states, topbar badge |
| 56-person-dialog | `apps/admin/tickets/56-person-dialog` | Person modal: fields, live preview card, photo, header actions, `?edit=` deep link |
| 57-person-consent | `apps/admin/tickets/57-person-consent` | Consent card, remove-consent batch, Review-screen blocking reason, dashboard hook-up |

## Order

Backend 10 → backend 37 → `pnpm db:types` → domain 05 (existing) → domain 11 → admin 55 → 56 → 57.

## References

- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11, §6.7, §8.2
- `sunland-design-pdfs/03_admin/16_people-staff-list.pdf`, `17_people-student-consent.pdf`
- `docs/schema.md` §2.8, §2.11
- `tickets/38-documents-redesign` (modal-at-`?edit=` precedent), `tickets/40-uniforms-ux-polish` (title badge and issue chips precedent)
- `CLAUDE.md` → "Topbar interaction model", "Sticky list headers", "Typography rules (admin)", "What not to add"
