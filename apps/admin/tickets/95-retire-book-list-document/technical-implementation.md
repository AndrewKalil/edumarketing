# Technical implementation (all paths under `apps/admin/src/`)

## Documents
- `services/documents/documents.constants.ts` lines 21, 38, 53: drop `DocumentType.BookList` from the type order, label map ("Book lists") and section map.
- `services/documents/documents.utils.ts:12`: remove the book-list "missing grade" rule.
- `utils/groupDocuments/groupDocuments.ts:19`: remove the same-type grade sort branch; keep the generic order.
- `utils/guessGradeFromFileName.ts`: delete if no other caller (grep first); delete its barrel export.
- `components/DocumentUploadPanel/DocumentUploadPanel.utils.ts:10`: remove `if (grade !== null) return { type: BookList, grade }`; a PDF without a hint defaults to type `other` as today.
- `components/DocumentSetupDialog/DocumentSetupForm/`: remove `isBookList`, `gradeMessage`, `gradeOptions` and the grade `FormControlLabel` block (`.tsx:72`, `.hooks.ts:48-54`). `DOCUMENT_MISSING_FIELD_COPY.grade` goes too if unused.
- Documents with an existing `grade` value: column untouched (out of scope), field hidden.

## Year rollover
- `pages/YearRolloverPage/`: remove `archiveBookLists` from `YearRolloverPage.constants.ts:48`, `.types.ts:16`, `.tsx:38,59`, `hooks/useYearRolloverPage.ts:88`, `ReviewChanges/ReviewChanges.{tsx,types.ts,constants.ts}`, `Confirm/Confirm.{constants,utils}.ts`, `Success/Success.constants.ts`.
- `services/rollover/rollover.types.ts` (`archiveBookLists`, `bookLists`) and `rollover.utils.ts:8,21`: remove both. Do not send `archive_book_lists`.

## First-run checklist
- `pages/DashboardPage/FirstRunChecklist/FirstRunChecklist.constants.ts` (`ChecklistKey.BookLists`, order list, label, route) and `hooks/useChecklistInputs.ts:113-115`: remove. Check the checklist's "N of M" total is derived, not hard-coded.

## Settings
- `pages/SettingsPage/SchoolYearCard/SchoolYearCard.constants.ts`: remove the book-list wording (grep `book`).

## Academics (keep, verify only)
`AcademicsPage/CourseEditPage/*` uses `course_grades.book_list`; leave untouched. `useCourseGrades` keeps `bookList`.

## Docs
- `docs/training/staff-guide.md:96`: "PDFs families download: forms, handbooks" (drop book lists). Add one line under Academics: book lists are typed on each course, per grade, one book per line; the website builds the Book lists page from them.
- Add "Retired by ticket 66" under `## Parent` in tickets 19, 33, 46, 47, 48.

```
pnpm --filter admin typecheck
npx eslint --fix <each changed file>
```
Only remove a util/hint file after grep shows no caller. At most 15 files per commit: split Documents / Rollover / Checklist+Settings+docs.
