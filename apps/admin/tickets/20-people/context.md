# Ticket 20 — People

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Staff and student leaders appear on the website with photo, name and title. Students need **recorded parental consent** before they can be published; the label ("Head girl") must reflect gender with a manual override.

## What you will have at the end
Staff and Students tabs; drag-sortable list (the website order); edit screens with label preview; the consent card; year filter for students; the edge cases in the design (second principal warning, removing consent, previous-year students).

## What this builds on
Tickets 08–10, 14; backend 10; `packages/domain/05-people-labels`.

## Key concepts
**Consent is data and a gate.** The "Parental consent recorded" checkbox sets `consent_recorded_at` (the database records who and when) and a free-text note. A student draft without consent can exist, but it fails publish validation; the UI shows it disabled-with-reason in the review screen ("Can't be published until parental consent is recorded.") and a "Needs consent" badge. Never ask staff to upload consent forms: help text says "Keep them in the school office."

**Removing consent on a live student:** dialog "Remove consent? This student will be taken off the website immediately." On confirm the screen records **two changes in one batch**: clear consent and archive the student, so publishing them together keeps the database constraint satisfied (consent may be null only when archived).

**Label preview.** "On the website: **Mrs. Chantal Williams**, Senior mistress, elementary school" from `getPersonDisplayName`/`getPersonTitle`; "Use automatic title" clears `display_title`.

**Ordering = website order** (`sort_order`), drag on drop.

## Affected files
`src/pages/{PeoplePage,PersonEditPage}/*`, subcomponents `PeopleList`, `ConsentCard`, `LabelPreview`, services `people`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11, §6.7, §8.2 (Needs consent badge)
- `sunland-design-pdfs/03_admin/16_people-staff-list.pdf`, `17_people-student-consent.pdf`
- Backend `10-people-athletics`
