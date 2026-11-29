# Domain ticket 15 — Academics types

## Parent

`tickets/45-academics-redesign`

## Why

The admin grid and the public Academics table render the same data. Types and the grid-building and item-splitting helpers live in the domain package so both apps agree.

## End state

`packages/domain/src/academics/` exports:

- `CourseLevel`, `CourseSubject`, `CourseCell`, `TimetableSlot` (camelCase mirrors of the rows).
- `ACADEMICS_MAX_COLUMNS = 5`, `ACADEMICS_WIDE_WARNING_ABOVE = 4`, `ACADEMICS_LONG_LIST = 12`.
- `splitCourseItems(text): string[]`: splits at commas not inside `[]` or `()`, trims, drops empties. Display-only; the stored text is never rewritten.
- `buildCourseGrid({ levels, subjects, cells })`: drops archived levels and subjects, sorts by `sortOrder`, returns `{ levels, rows: { subject, cells: Record<levelId, { cellId?: string; text: string }> }[] }`; a missing cell is `{ text: "" }`.
- `TimetableSchedule` (`id, schoolId, heading, sortOrder, archivedAt, publishedAt`); `TimetableSlot` gains `scheduleId`.
- `ACADEMICS_MAX_SCHEDULES = 3`.
- `hasPlaceholderText` is reused from `athletics`.

Files: `academics.types.ts`, `academics.constants.ts`, `academics.utils.ts`, `index.ts`; re-export from `src/index.ts`.

## QA

- [ ] `splitCourseItems("Art, music (band, choir), [to be confirmed]")` gives three items
- [ ] `buildCourseGrid` ignores archived levels and fills missing cells with empty text
- [ ] `pnpm -r typecheck` passes
