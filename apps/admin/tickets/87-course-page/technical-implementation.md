# Technical implementation

## Route
Registered in 83 as `courses/:courseId` under the Academics layout. The page hides the section menu (full width) so the two-column grades area has room: `AcademicsLayout` reads a `hideMenu` flag from the matched route handle.

## Service additions (`apps/admin/src/services/courses/`)
- `getCourse(courseId)`: course + `course_grades` rows + linked document names (draft-merged).
- `addCourseGrade`, `removeCourseGrade` (child create/delete through drafts), `updateCourseGradeField(id, field, value)` for `book_list` and `curriculum_document_id`.
- `copyCourseMaterials({ fromId, toIds })`: one batch of field updates.
- `duplicateCourse(courseId)`: creates the course (new slug from `slugify("<name> copy")`, `show_on_site = false`) and its `course_grades` rows in one batch.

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
    CurriculumField/            # linked document row or "Link a document" + DocumentPicker
  index.ts
```
- Sheets use `SheetList`'s container style from 85 (white, `rounded-2xl`, 24px padding) rather than `CardSection`, matching the rest of Academics.
- Top-bar actions: `Tooltip` + `Button type="text"` with lucide `Copy`, `Archive`, `Trash2`, per the edit-page rule in `CLAUDE.md`.
- Book list: shared-components `Input.TextArea` equivalent (check the package), autosaved on blur with `useAutosaveField` against the selected `course_grades` row. Switching grade flushes the pending save first.
- Grade panel background `var(--color-tint-2)`, `rounded-2xl`.
- Grade chips: 32px `rounded-lg`; selected tint background with `Check` icon; keyboard toggles with Space.
- Untick confirm: antd `Modal.confirm` only when the row has a book list or curriculum.
- Not found / archived course: show the standard not-found state with a link back to Courses.

## Copy
"Course"; "Course name"; "Category"; "Description"; "Show on website"; "Hidden courses stay here but leave the Academics page."; "Photo"; "(optional)"; "Shown at the top of the course page."; "Grades and materials"; "Pick the grades this course is taught in, then set each grade's books and curriculum."; "Taught in"; "No grades yet"; "Copy to other grades"; "Book list"; "One book per line. The website lists them exactly as typed."; "Curriculum"; "Link a document"; "Change"; "Remove curriculum"; "The website offers a download only for grades that have one."; "Remove {grade}? Its book list and curriculum link are removed too."; "{name} (copy)".

## Checks
Typecheck, lint with zero warnings, check at 390px and 1280px.
