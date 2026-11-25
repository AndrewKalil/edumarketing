# Admin ticket 57 — Person consent

## Parent

`tickets/41-people-redesign`

## Why

A student must not be on the website without recorded parental consent. The database enforces it; the admin must make the rule easy to follow: show who is missing consent, let staff record it in one place, and handle the hard case, removing consent from a student who is already live.

## End state

- **Consent card** in the student modal (below Details), amber border while consent is missing, neutral once recorded. Title "Parental consent". Checkbox: "Parental consent for this student's name and photo on the website is recorded". Note field (optional): placeholder "e.g. Form on file, signed by mother, 2 Sep 2026". Help text: "Don't upload consent forms here. Keep them in the school office."
- Ticking writes `consent_recorded_at = now()` (ISO) and the database records who and when; unticking writes `null`. Once recorded, the card shows "Recorded {date} by {name}" (date from the row; name from the member lookup the draft history already uses).
- **Remove consent on a live student:** unticking opens a confirm dialog on top of the modal: "Remove consent? This student will be taken off the website immediately." Confirm records **two changes in one batch**: clear consent and archive the student (the constraint allows null consent only when archived). Cancel leaves the box ticked. The modal then shows the student as Archived with a Restore button.
- **Unticking on a student who is not live** (draft only, never published) just clears consent, no dialog, no archive.
- **Needs consent** is visible everywhere it matters: roster row chip and filter and topbar badge (ticket 55), modal header chip and reason line (ticket 56), the Review screen (below) and the dashboard item.
- **Review screen:** a student change without consent shows the row disabled-with-reason "Can't be published until parental consent is recorded." (existing validation message surface), with a link that opens `/people?edit=<id>&focus=consent`.
- **Dashboard** "students needing consent" item (already driven by `NeedsAttention` utils) links to `/people?tab=students&consent=missing`.

## Builds on

- `apps/admin/tickets/56-person-dialog`, `55-people-roster`
- `apps/admin/tickets/10-review-publish-screen`, `06-dashboards-per-role`
- `backend/tickets/10-people-athletics` (constraint, trigger), `37-people-editable-tables`

## References

- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11 (edge cases), §8.2 (Needs consent badge)
- `sunland-design-pdfs/03_admin/17_people-student-consent.pdf`
- `apps/admin/src/pages/DashboardPage/NeedsAttention/`
- `apps/admin/src/pages/ReviewPage/`
