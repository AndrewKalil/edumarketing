# Sunland 23 — Academics page from data, and course pages

## Parent
`tickets/60-academics-structure/context.md`

## Why
The Academics page's division text, grade groups and leaders are fixed copy plus the old `person_division` enum, and the course list is the retired grid. The school now edits divisions, grades and courses in the admin.

## End state
- **Academics page** (`/academics`), same page head as today:
  - One section per top-level division (children of the root when there is one root; otherwise each root), in tree order, alternating white and tint bands. Section: division name (h2), "<grade range>. Led by <title> <name>." when it has a leader, the division description, and its grades.
  - A division with subdivisions shows them side by side, each with its name, leader line and grade list. One without shows its own grades.
  - Grades are ruled rows: 72px square thumbnail when the grade has a photo, title, description, and a "Courses for <grade>" link (gold underline) to `?grade=<id>#courses`.
  - The first section keeps the site's existing photo beside it (`ELEMENTARY_PHOTO`, renamed `ACADEMICS_PHOTO`).
  - **Courses** section (split layout): on the left a Grade select ("All grades") and the subject areas (categories with at least one visible course) as a list with a gold bar on the selected one; on the right the courses grouped by category, each a ruled row with name, grade range and a "Details" link. The grade comes from the `grade` query parameter and updates it.
  - **The school day** is unchanged.
- **Course page** (`/academics/courses/:slug`, pre-rendered for every visible course): page head with the course name and description as lede; details list (Subject area, Taught in); optional photo; **Books and curriculum** with one tab per grade (gold underline on the selected tab). Each tab shows that grade's curriculum download "<document name> (PDF)" when linked, then the books as ruled rows, or "No books listed for Grade 12 yet." When every grade has the same books and curriculum, the tabs are left out. "More in <category>" links to the other courses in the category. The page opens on the grade in its `grade` query parameter, if any.
- **Navigation**: the Academics submenu lists the top-level divisions from data (anchors by division slug, e.g. `#elementary`), then "Courses" and "The school day".
- Phone (390px): grade lists stack, the course filters become two selects (Grade, Subject area), course rows are full-width links.

## Builds on
- `apps/sites/sunland/src/pages/AcademicsPage/` (DivisionSection, CoursesSection, CourseTable, SchoolDaySection)
- `apps/sites/sunland/src/services/academics/`, `services/people/`, `constants/navigation.ts`, `constants/copy/academics.ts`, `routes.tsx`, `constants/routes.ts`, `scripts/prerender.js`
- `backend/tickets/52-academics-structure` (public views), `packages/domain/tickets/23-academics-structure`

## References
- Canvas boards "Website · Academics", "Website · Course detail", "Website · Phone", "Component · Website header": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
