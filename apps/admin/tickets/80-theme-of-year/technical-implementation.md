# Technical implementation

## `services/schoolYears/`
- `SchoolYear`: add `themeText: string | null`, `themeReference: string | null`.
- `SchoolYearField`: add `ThemeText = "theme_text"`, `ThemeReference = "theme_reference"`.

## `pages/SettingsPage/ThemeOfYearCard/`
`CardSection` titled "Theme of the year", description "Shown on the home page. Applies to the current school year." Props: `currentYear: SchoolYear | null`.
Two `TextField`s with `tableName={SCHOOL_YEARS_TABLE}`, `rowId={currentYear.id}`: "Theme" (placeholder "Equipped for every good work") and "Reference" (placeholder "2 Timothy 3:17"). Without a current year: a muted line "Choose the current school year first." Copy in `.constants.ts`. Rendered in `SettingsPage` below `SchoolYearCard`; the page passes `years.find(isCurrent) ?? null`.

## First-run checklist (`pages/DashboardPage/FirstRunChecklist/`)
- `ChecklistKey.Theme`, second in `CHECKLIST_ORDER`; label "Add the theme of the year"; path Settings.
- `useChecklistInputs`: live years (`getSchoolYears`) + `useOverlayRows` on `school_years`; Theme is true when the non-archived current year has a non-blank `themeText`.

## Checks
`npx eslint --fix` on touched files; `tsc -p tsconfig.app.json --noEmit`.
