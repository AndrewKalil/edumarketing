# Admin 87 — Course page with per-grade books and curriculum

## Parent
`tickets/60-academics-structure/context.md`

## Why
A course has general details plus, for each grade it is taught in, its own book list and curriculum. That is too much for a dialog, so a course gets its own page, like announcements and events.

## End state
- Route `/academics/courses/:courseId` using the `EditPage` pattern. Breadcrumb "Academics / <course name>" (the breadcrumb has two levels) and a "Courses" back link at the top of the page. Top bar: Duplicate, Archive, Delete icon buttons (each with a tooltip), plus the usual Saved / Review changes.
- **Course** sheet: Course name, Category, Description, Show on website (switch with "Hidden courses stay here but leave the Academics page."), optional Photo ("Shown at the top of the course page.").
- **Grades and materials** sheet:
  - "Taught in": grade chips grouped by division ("Junior high school: Grade 7, Grade 8, Grade 9"). Selected chips are tinted with a tick. Ticking adds a `course_grades` row; unticking a grade that has books or a curriculum asks first ("Remove Grade 12? Its book list and curriculum link are removed too.").
  - Below, a two-column area: on the left the taught grades as a list, each with a book and document icon (green when set); on the right the selected grade's panel:
    - title "Grade 10" and a "Copy to other grades" text button (copies this grade's books and curriculum to the grades the user ticks in a small dialog, all ticked by default);
    - Book list: textarea, "One book per line. The website lists them exactly as typed.";
    - Curriculum: the existing `DocumentPicker` (pick a document from Documents, upload a new one, or Remove); help text "The website offers a download only for grades that have one."
- Duplicate creates "<name> (copy)" with the same category, grades, books and curricula, hidden from the website, and opens it.
- Delete (school admins, a course made in this draft only; a live course is archived instead) asks to confirm and returns to Courses. Archive returns to Courses.
- At 390px the sheets stack; the grade list becomes a horizontal chip row above the grade panel.

## Builds on
- `apps/admin/tickets/86-course-catalog` (services, slug rule)
- `apps/admin/src/components/pagePatterns/EditPage`, `components/DocumentPicker`, `components/ImageField`, `hooks/useAutosaveField`, `hooks/useSetTopBarActions`
- `apps/admin/src/pages/AnnouncementEditPage/` and `EventEditPage/` (edit-page examples)
- `backend/tickets/52-academics-structure`, `packages/domain/tickets/23-academics-structure`

## References
- Canvas boards "Admin · Course page" and "Website · Course detail": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
