# Ticket 17 — Events and term dates

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Two sections: **Events** (list + edit) and **Term dates** (a board by school year). Both feed the public Calendar and Home "Coming up".

## What you will have at the end
- **Events list:** tabs Upcoming / Past this year / All, month headings, date block, title, time or "All day", category chip, status; category filter; empty states
- **Event edit** (autosave): Event card, Date and time card (all-day toggle, starts/ends with the preview sentence), Visibility ("Hide from the website"), Photo; Duplicate
- **Term dates board:** school-year selector, term table (name, begins, ends, mid-term note), add/reorder/remove, "Copy from previous year" with blank dates, overlap warning, empty year state

## What this builds on
Tickets 08–10, 14; backend 07, 29 (blank dates).

## Key concepts
**Times in school time.** Date-time inputs are in the school's timezone ("Freeport time" shown once per form) and stored as UTC through `zonedDateToUtc`; the preview sentence uses `formatDateRange`.

**Warnings, not errors.** Past start on a new event: "This date has passed. It will show as a past event." Overlapping terms: warning only. End before start is rejected at publish by the database (`ends_after_start`) and shown softly in the field as soon as both are set: "The end must be after the start."

**Hidden is not archived.** `isHidden` keeps an event in the admin but off the site; archive removes it from lists by default.

**Duplicate** creates a draft copy with "(copy)" appended (client-side: `createRow` with the copied values).

**Terms** use the repeater pattern (`useAutosaveList`): adding a term focuses its first field; reorder on drop; remove is an `archive`/`delete` change with an undo toast ("Term removed. Undo" within 6 seconds, implemented as undoing that change).

## Affected files
`src/pages/{EventsPage,EventEditPage,TermsPage}/*`, `src/components/{DateTimeField,SortableList}/*` (shared), services `events`, `terms`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.6–11.8, §8.4 (date fields), §8.9 (sortable list), §6.8
- `sunland-design-pdfs/03_admin/10_events-list.pdf`, `11_event-edit-validation-errors.pdf`
- Backend `07-calendar`, `29-year-rollover-rpc`
