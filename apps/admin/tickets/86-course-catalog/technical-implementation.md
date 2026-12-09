# Technical implementation

## Services (read only)
Writes never go through a service: they go into the draft with `useAutosaveRow` (create, archive, delete), `useAutosaveList` (`commitAll` for rename, `reorder`), as on every other screen.
- `apps/admin/src/services/courseCategories/`: `courseCategories.ts` (`getCourseCategories`, archived included), `.types.ts` (domain `CourseCategory`), `.constants.ts` (`COURSE_CATEGORIES_TABLE`, query keys, `CourseCategoryField`), `index.ts`.
- `apps/admin/src/services/courses/`: `courses.ts` (`getCourses`, archived included), `.types.ts` (domain `Course`), `.constants.ts` (`COURSES_TABLE`, query keys), `index.ts`.
- `services/courseGrades/` already exists (ticket 85, read only). Courses and their grade rows are overlaid separately and joined in the section utils; there is no combined `CourseRow` type.
- Re-export both new services from `services/index.ts`.

## Shared hooks (87 reuses them)
- `hooks/useCourseCategories`, `hooks/useCourses`: `useOverlayTable` like `useGrades`, with a `normalize` util.
- `hooks/useCourseGrades`: live query + `useOverlayRows` (the table has no `archived_at`/`sort_order`), normalized. `GradesSection` switches to it.
- `useOverlayTable` also returns `allRows` (archived included), so slug checks see archived courses (the unique index covers them).

## Slug
`utils/getUniqueSlug.ts`: `getUniqueSlug(name, takenSlugs)`. Adding a course sets `slug = slugify(name)`; if it exists in the school (draft-merged list), append `-2`, `-3`. Renaming a course in 87 updates the slug the same way **only while the course has never been published** (`publishedAt === null`), so published links do not break.

## Components: `apps/admin/src/pages/AcademicsPage/CoursesSection/`
```
CoursesSection/
  CoursesSection.tsx           # filters + sheet, or CoursesEmptyState with no categories
  CoursesEmptyState/           # "No categories yet" + hint + "Add category" button
  CoursesSection.hooks.ts      # data, filters state (search, categoryId, gradeId), handlers, badge; the top-bar plus opens the category dialog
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
- Use `SheetGroup` and `ListRowStatus` from 85. `SheetGroup` gains an optional `tools` slot (rename / archive icon buttons, before the text button).
- Categories are an outer `SortableList` (variant `plain`, handle at the group header); each group holds an inner `SortableList` of courses (variant `row`). Dragging is off while any filter is set, since the list is partial then.
- Archiving a course made in this draft deletes it and its draft `course_grades` rows; a live course is archived. Same for categories (only offered when it has no courses).
- Green = new status token `--color-success` in `theme-defaults.scss` (fixed, not brand, like `--color-warning`).
- With a search or grade filter set, groups with no matching course are hidden; the Category filter alone keeps its group even when empty.

## Copy
"Search courses"; "Category"; "Grade"; "All categories"; "All grades"; "Add course"; "Add category"; "Rename category"; "No courses yet. Empty categories stay off the website."; "Books for all grades"; "Books for {n} of {total} grades"; "No books yet"; "Curriculum for all grades"; "Curriculum for {n} of {total} grades"; "No curriculum yet"; "New course".

## Checks
Typecheck, lint with zero warnings, 390px check: filters wrap, search full width.

## Owner fix (2026-12-08)
- The search bar is a plain `Input`: the shared `Input` puts `className` on its wrapper, so the tint/rounded classes drew a green pill behind the real input. Only layout classes go on it now.
- The filter row sits in `~components/StickyBar`: sticky under the top bar (`top: var(--topbar-height)`, tint-2 background, pulled up over the page's top padding) so it stays in view while the course list scrolls.
