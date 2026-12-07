# Ticket 33 — Technical implementation

State: one `useFormik` with a flat `{ label, startsOn, endsOn, archiveStudents, archiveBookLists, copyTerms, makeCurrent, themeText, themeReference }`; suggested next label from the current year's dates shifted one year, labelled with `getSchoolYearLabelFor` (domain). Step 2 calls `previewSchoolYearRollover` once step 2 opens and whenever an option toggles (react-query key, no debounce: toggles are discrete; theme text is excluded from the key) and shows counts: "archive 4 student leaders from 2026–27", "archive 13 book lists", "copy 3 terms with blank dates", "keep staff, teams, uniforms, admissions as they are".

Confirm: `startSchoolYearToDraft(...)` then navigate to Success; no hero photo in the wizard (see context).

Guards: route is `RequireScreen capability={PublishDraft}`; label uniqueness checked against existing years (soft) with the database as final guard (unique `(school_id, label)`).

## Tests
Suggested year logic; options toggling updates the preview counts; confirm records one batch (draft contains the expected change counts); success screen links; label collision message; non-admin guard; axe; 390px.
