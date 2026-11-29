# Ticket 24 — Technical implementation

- Services: `services/academics/` with table constants, a query-key object, a field enum and one `get*` function per table (`course_levels`, `course_subjects`, `course_cells`, `timetable_slots`), same shape as `services/admissions`. Types are the domain types.
- `useAcademicsPage`: four `useQuery` calls, each wrapped in `useOverlayRows`, archived rows hidden, sorted by `sortOrder`; computes subject count, time count and the "needs confirming" total (subject names, cells, column headings, times, activities via `hasPlaceholderText`).
- `AcademicsPage.constants.ts`: copy strings, info-strip text, `TIMETABLE_COLUMNS`. No literals in the page file.
- `AcademicsPage.tsx` composes `BoardPage`, the info strip, `CourseGrid` and `TimetableCard`.
- Title badges via `useSetTitleBadge`: subjects, times, amber "need confirming" (hidden at zero). On a phone the times tag is hidden, as in the mockup.
- Route: lazy `AcademicsPage` in `AppRoutes.tsx` inside `RequireScreen section={SectionKey.Academics}`; remove the placeholder.
- Page text link uses the Page text route from `~constants`.
- Typecheck: `pnpm --filter admin typecheck`; lint with `npx eslint --fix` on touched files, zero warnings.

Tests are paused project-wide.
