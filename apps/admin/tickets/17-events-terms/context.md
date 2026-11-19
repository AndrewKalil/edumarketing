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

## As built
- Pages: `EventsPage` (tab and category filter in the URL, month groups via `groupEventsByMonth`), `EventEditPage` (`EventCard`, `DateTimeCard`, `VisibilityCard`, `PhotoCard`, `EventActions` with Archive/Restore, Duplicate, Delete) and `TermsPage` (school-year selector, `TermsList` of `TermRow`s, `TermsEmptyState`, `UndoToast`). Overlay hook `useEventOverlay`; services `events`, `terms`, `schoolYears`.
- **Time zone fixed.** `DateTimeField` now picks and shows the school's wall clock (via `useCurrentSchool`) whatever the browser's zone, and `isDateOnly` stores midnight of the picked day in the school's zone (all-day events). Needed `zonedDateTimeToUtc` and `getZonedDateTimeParts` in the domain (`packages/domain/tickets/09-calendar-rules`). The all-day switch normalises `starts_at` and `ends_at` to school midnight in one batch.
- **Own `SortableList`** (`components/SortableList`, `@dnd-kit` added to the admin) instead of the shared `DragSortCardList`: that one puts `role="button"` on the whole card, which nests the term inputs inside a button (axe `nested-interactive`). Ours has a labelled drag handle and keyboard sorting.
- Text and date fields take an optional `inputId`, so the same column on many term rows has unique ids.
- Removing a term archives it (or deletes it when made in this draft). The toast's Undo calls `undo_change` on that saved change; if the change is still in the save queue, an archive is restored and a delete asks to try again.
- Review screen: table labels, `FIELD_LABELS`, `CONSTRAINT_MESSAGES` (`ends_after_start`, `term_dates`, `terms_year_name`, empty title/name), live row names for events and terms, a school-time renderer for timestamps (`ValueKind.DateTime`; announcements' dates use it too) and **"Moved to position N"** for reorders.
- Differences from this ticket's text: the "Past this year" tab uses the current school year's dates (all past events when the school has no current year); a new term is created in the draft with name and order only; "Add 2027–28" is left to the year rollover (ticket 33), so a school with no school year sees an explanation instead. The "(Freeport time)" note reads "Times are in Nassau time." (city from the IANA zone name). Backend: `backend/tickets/07-calendar`.
- Not done: tests (paused); comparing with `10_events-list.pdf` and `11_event-edit-validation-errors.pdf` (no PDF renderer here).
