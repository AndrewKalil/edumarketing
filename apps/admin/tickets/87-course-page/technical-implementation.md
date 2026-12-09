# Technical implementation

## Route
Registered in 83 as `courses/:courseId` under the Academics layout (the 83 placeholder element is replaced by `CourseEditPage`). The page hides the section menu (full width) so the two-column grades area has room. The app uses `<Routes>`, not a data router, so there are no route handles: `AcademicsLayout` checks the path with `isCoursePagePath(pathname)` (in `AcademicsPage.utils.ts`: the segment after `academics` is `courses` and another segment follows). On the course page the phone title menu is not registered either.

## Breadcrumb
The top-bar breadcrumb has two levels (menu section / page title), so it reads "Academics / <course name>". The page starts with a small "Courses" back link to `../courses`.

## Data and writes (no new service functions)
Services are read-only; every write goes through the draft hooks, like 85 and 86.
- Read: `useCourses` (course, `takenSlugs`, `newRowIds`), `useCourseGrades`, `useGrades`, `useDivisions`, `useCourseCategories`.
- Add `CourseField` (`services/courses/courses.constants.ts`) and `CourseGradeField` (`services/courseGrades/courseGrades.constants.ts`) enums of snake_case columns.
- Tick / untick: `useAutosaveRow().createRow` / `deleteRow` on `course_grades` (a child table: editors may delete).
- Copy to other grades: `useAutosaveList().commitAll` with `book_list` and `curriculum_document_id` for each ticked grade (one batch).
- Duplicate: one `enqueue({ changes, isBatch: true })` with a Create for the course (`slug` from `getUniqueSlug("<name> copy", takenSlugs)`, `show_on_site = false`, last in its category) and a Create per `course_grades` row.
- Slug: while the course was never published (`publishedAt === null`), a rename records `slug = getUniqueSlug(name, takenSlugs without its own slug)` (same effect pattern as the announcement slug).

## Page: `apps/admin/src/pages/AcademicsPage/CourseEditPage/`
```
CourseEditPage/
  CourseEditPage.tsx            # EditPage + two sheets
  CourseEditPage.hooks.ts       # data, page title, top-bar actions (Duplicate/Archive/Delete), not-found
  CourseEditPage.constants.ts   # copy
  CourseDetailsCard/            # name, category, description, show on site, photo
  CourseGradesCard/
    CourseGradesCard.tsx
    CourseGradesCard.hooks.ts   # selected grade state, tick/untick with confirm
    GradeChips/                 # "Taught in", grouped by division
    GradeList/                  # left list with MaterialsIcons (from 86); chip row under md
    GradeMaterialsPanel/        # title, copy button, book list, curriculum
    CopyMaterialsDialog/        # checkbox list of other taught grades
    CurriculumField/            # the shared DocumentPicker bound to course_grades.curriculum_document_id, plus help text
  index.ts
```
- Sheets use `SheetList`'s container style from 85 (white, `rounded-2xl`, 24px padding) rather than `CardSection`, matching the rest of Academics.
- Top-bar actions: `Tooltip` + `Button type="text"` with lucide `Copy`, `Archive`, `Trash2`, per the edit-page rule in `CLAUDE.md`. Delete follows the Events rule: shown to school admins only (`can.deleteContent()`), enabled only for a course made in this draft (deleted with its draft grade rows); a live course is archived instead (disabled tooltip "Delete (archive it first)"). Archived courses are not opened here (not-found state).
- Curriculum: `DocumentPicker` is an inline select with "Upload new" and "Remove", not a dialog. It lists every document type; a document uploaded from here gets type `other`.
- Book list: shared-components `Input.TextArea` equivalent (check the package), autosaved on blur with `useAutosaveField` against the selected `course_grades` row. Switching grade flushes the pending save first.
- Grade panel background `var(--color-tint-2)`, `rounded-2xl`.
- Grade chips: 32px `rounded-lg`; selected tint background with `Check` icon; keyboard toggles with Space.
- Untick confirm: antd `Modal.confirm` only when the row has a book list or curriculum.
- Not found / archived course: show the standard not-found state with a link back to Courses.

## Copy
"Course"; "Course name"; "Category"; "Description"; "Show on website"; "Hidden courses stay here but leave the Academics page."; "Photo"; "(optional)"; "Shown at the top of the course page."; "Grades and materials"; "Pick the grades this course is taught in, then set each grade's books and curriculum."; "Taught in"; "No grades yet"; "Copy to other grades"; "Book list"; "One book per line. The website lists them exactly as typed."; "Curriculum"; "Link a document"; "Change"; "Remove curriculum"; "The website offers a download only for grades that have one."; "Remove {grade}? Its book list and curriculum link are removed too."; "{name} (copy)".

## Checks
Typecheck, lint with zero warnings, check at 390px and 1280px.

## Owner fix (2026-12-08)
- The Academics section menu stays on the course page (Courses active); `isCoursePagePath` and the layout's full-width mode are removed.
- The "Courses" back link sits in `~components/StickyBar`, so it stays under the top bar, level with the section menu, while the page scrolls.
