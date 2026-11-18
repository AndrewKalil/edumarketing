# Ticket 33 — Technical implementation

State: one `useFormik` with `{ label, startsOn, endsOn, options: { archiveStudents, archiveBookLists, copyTerms, makeCurrent }, theme: { themeText, themeReference, heroMediaId } }`; suggested next label from `getSchoolYearLabelFor(addYear(currentYear.startsOn))` (domain). Step 2 calls `previewSchoolYearRollover` whenever options change (debounced) and shows counts: "archive 4 student leaders from 2026–27", "archive 13 book lists", "copy 3 terms with blank dates", "keep staff, teams, uniforms, admissions as they are".

Confirm: `startSchoolYearToDraft(...)` then navigate to Success; the hero photo uses `ImageField` (optional, skippable).

Guards: only `can.publish`; label uniqueness checked against existing years (soft) with the database as final guard (unique `(school_id, label)`).

## Tests
Suggested year logic; options toggling updates the preview counts; confirm records one batch (draft contains the expected change counts); success screen links; label collision message; non-admin guard; axe; 390px.
