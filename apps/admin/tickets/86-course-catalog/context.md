# Admin 86 — Course list and categories

## Parent
`tickets/60-academics-structure/context.md`

## Why
Staff need one place to see every course, grouped by category, check which ones still lack books or a curriculum, and reorder them for the website.

## End state
- **Courses** section:
  - Filters above the list: a rounded search bar ("Search courses"), a Category chip and a Grade chip (dropdowns; a chip with a value shows a tick and is tinted).
  - One white rounded sheet with a group per category: name, course count, rename icon button, "Add course" text button.
  - Rows (60px): course name, grade range ("Grades 7 to 12"), a book icon and a document icon that turn green when **every** grade has books / a curriculum (tooltips: "Books for all grades", "Books for 4 of 6 grades", "No books yet"; the same for curriculum). Amber "Needs a description" when empty; "Hidden" when not on the website. Drag handle and Archive on hover.
  - An empty category: "No courses yet. Empty categories stay off the website."
  - No "Add category" button in the sheet (owner decision 2026-12-08): categories are added from the top-bar plus; each category has its own "Add course". A category can be renamed inline (dialog with one field) and archived when empty.
- Clicking a course opens its page (`/academics/courses/:courseId`, ticket 87). "Add course" creates the course in the draft (name "New course", unique slug) and opens its page.
- Title badge counts courses; the top-bar plus is "Add category" and opens the category dialog. With no categories the sheet shows an empty state: "No categories yet", a hint that courses sit in categories, and an "Add category" button.
- Drag reorders courses within a category and categories among themselves (category drag handle in the group header).

## Builds on
- `apps/admin/tickets/83-academics-sections`, `apps/admin/tickets/85-grades` (shared `SheetGroup`, `ListRowStatus`, `services/courseGrades`)
- `apps/admin/src/utils/slugify.ts`, `components/SortableList`, `useAutosaveList`
- `backend/tickets/52-academics-structure`, `packages/domain/tickets/23-academics-structure`

## References
- Canvas board "Admin · Courses": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
