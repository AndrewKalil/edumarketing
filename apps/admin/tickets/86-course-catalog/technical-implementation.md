# Technical implementation

## Services
- `apps/admin/src/services/courseCategories/`: `courseCategories.ts` (read, create, rename, archive, reorder through drafts), `.types.ts`, `.constants.ts` (`COURSE_CATEGORIES_TABLE`, query keys), `index.ts`.
- `apps/admin/src/services/courses/`: `courses.ts` (read courses with their `course_grades` rows, create, update field, archive, delete, reorder), `.types.ts` (`CourseRow` = domain `Course` + `grades: CourseGradeRow[]`), `.constants.ts` (`COURSES_TABLE`, `COURSE_GRADES_TABLE`, query keys), `index.ts`.
- Re-export both from `services/index.ts`.

## Slug
`createCourse` sets `slug = slugify(name)`; if it exists in the school (draft-merged list), append `-2`, `-3`. Renaming a course in 87 updates the slug the same way **only while the course has never been published** (`publishedAt === null`), so published links do not break.

## Components: `apps/admin/src/pages/AcademicsPage/CoursesSection/`
```
CoursesSection/
  CoursesSection.tsx           # filters + sheet + "Add category"
  CoursesSection.hooks.ts      # data, filters state (search, categoryId, gradeId), handlers, badge, plus
  CoursesSection.utils.ts      # filterCourses, groupByCategory, materials summary (pure)
  CoursesSection.types.ts
  CoursesSection.constants.ts  # copy, MaterialsCoverage enum (All, Some, None)
  CourseFilters/               # search bar + two chip dropdowns
  CategoryGroup/               # header (drag, name, count, rename, add) + SortableList
  CategoryDialog/              # one-field modal for new/rename
  CourseRow/                   # name, grade range, materials icons, status, hover tools
  MaterialsIcons/              # BookOpen + FileText lucide icons with tooltips
  index.ts
```
- Search: case-insensitive match on course name, debounced with `useDebounce`.
- Grade filter: course has a `course_grades` row for that grade.
- `getMaterialsCoverage(rows, pick)` returns `MaterialsCoverage` + counts for the tooltip; green = All, muted grey otherwise. Icons carry `aria-label` with the tooltip text.
- Filter chips: antd `Dropdown` with a menu, styled as 32px `rounded-lg` outlined chips; selected = tint background, check icon. Search bar: 44px `rounded-full`, `var(--color-tint-2)`-family fill, lucide `Search`.
- Use `SheetList` and `ListRowStatus` from 85.

## Copy
"Search courses"; "Category"; "Grade"; "All categories"; "All grades"; "Add course"; "Add category"; "Rename category"; "No courses yet. Empty categories stay off the website."; "Books for all grades"; "Books for {n} of {total} grades"; "No books yet"; "Curriculum for all grades"; "Curriculum for {n} of {total} grades"; "No curriculum yet"; "New course".

## Checks
Typecheck, lint with zero warnings, 390px check: filters wrap, search full width.
