# Admin 80 — Theme of the year card

## Parent
`tickets/57-theme-of-year`

## Why
Admins must be able to set this year's theme ("Equipped for every good work") without a developer.

## End state
- A "Theme of the year" card in Settings, below "School year", with two autosaved fields: Theme and Reference (for example "2 Timothy 3:17"). They edit the current school year's `theme_text` and `theme_reference`.
- With no current year chosen, the card says to choose one first and shows no fields.
- Changes go to the draft and show on Review & publish as "theme" and "theme reference".
- The first-run checklist has a second item, "Add the theme of the year", ticked when the current year has a theme (draft counts). It links to Settings. The checklist has 7 items again.

## Builds on
Admin 27 (settings), admin 07 (checklist). `school_years` already has both columns and `apply_content_policies`.

## References
`apps/admin/src/pages/SettingsPage/BankDetailsCard/`, `apps/admin/src/pages/SettingsPage/SchoolYearCard/`, `apps/sites/sunland/src/pages/HomePage/Hero/Hero.utils.ts`
