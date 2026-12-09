# 60 — Academics structure: divisions, grades, courses

## Summary
The admin Academics page today is a course grid (subject × level → text) plus the school day (`apps/admin/src/pages/AcademicsPage/`). This ticket replaces the grid with real structure:

- **Divisions**: how the school is led, as a tree. Each division has a leader (a person from People), a leader's title, a description and an optional photo override. One person can lead several divisions.
- **Grades**: each belongs to one division. Title, description, photo.
- **Courses**: each in one category ("Languages", "Sciences"). Name, description, optional photo, the grades it is taught in, and **per grade** a book list and a linked curriculum document.
- **People** moves under Academics (the sidebar link stays as a shortcut) and each person gets a division.
- **School day** becomes its own section.

Academics gets an in-page section menu: on the right of the content on desktop, behind a button (bottom sheet) on phones.

The website reads the new data: the Academics page shows each division with its grades and a filterable course list, each course gets its own page, and About shows the leadership list.

## Why
The grid cannot say which grades a course is taught in, has no place for books or curricula, and the website's division text and leaders are hard-coded copy plus a fixed `person_division` enum. Schools need to describe their own structure.

## Design
Canvas: https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q (boards "Admin · …" and "Website · …").

Owner decisions (2026-12-08):
- Start empty. The course grid is **not** converted; it is retired.
- One category per course. Book lists are free text, one book per line.
- Books **and** curriculum are set per grade. Stored only per grade; the website hides the grade tabs when every grade has the same books and curriculum. The admin offers "Copy to other grades".
- A course is edited on its own page (`/academics/courses/:id`), not in a dialog.
- Curriculum is a link to a row in Documents. The website offers a download only when one is linked.
- The leadership list lives on the About page. Grades on the Academics page filter the course list; there is no grade page.
- The admin look of these screens follows the cleaner "Google apps" direction on the canvas. Applying that look to the rest of the admin is its own ticket (88), so Academics may differ from older pages until it ships.

## Goals
- Staff build the division tree visually and assign leaders.
- Grades and courses are lists with drag ordering, autosave into the draft, Review & publish as everywhere else.
- Nothing school-specific in code: division names, titles, grade names and categories are data.
- The website's Academics menu, division sections, course list and leadership list come from data.

## Scope
In: the children below. Out: timetable changes (School day only moves to its own tab); grouping the same subject across grades (later); student enrolment.

## Order
52 → 23 (domain) → 83 → 84 → 85 → 86 → 87 → site 23 → site 24 → 53. Ticket 88 is independent.

## Children
| Status | Ticket | Folder |
|---|---|---|
| done | Divisions, grades, courses tables, people.division_id, public views | `backend/tickets/52-academics-structure` |
| partial | Retire the course grid and the person_division enum. Both migrations applied locally (guards checked with a rolled-back pending change), types regenerated, domain/admin/site code and seeds cleaned, lint and typecheck clean, site pre-render checked. Ticket fixed first (People page, activity title map, seeds, narrower people guard, history deleted). 2 QA items need a browser on the running admin, left unticked | `backend/tickets/53-retire-course-grid` |
| done | Shared types, labels and helpers | `packages/domain/tickets/23-academics-structure` |
| partial | Academics sections, section menu, School day and People tabs. Built; lint, typecheck and `vite build` clean. 13 QA items need a browser on the running admin (not connected this session), left unticked | `apps/admin/tickets/83-academics-sections` |
| partial | Divisions chart and division dialog. Built (chart, phone list, dialog, read-only grades service + `useGrades`, `SelectField` `normalize`); lint, typecheck and `vite build` clean. 20 QA items need a browser on the running admin, left unticked | `apps/admin/tickets/84-divisions-chart` |
| partial | Grades list and grade dialog. Built (grouped sheet, rows with hover tools, grade dialog, `courseGrades` service, shared `SheetGroup`, `ListRowStatus`, `SortableList` row variant, `useDivisionLeaders`); lint, typecheck and `vite build` clean. 13 QA items need a browser on the running admin, left unticked | `apps/admin/tickets/85-grades` |
| partial | Course list and categories. Built (filters, category groups with drag, category dialog, course rows with materials icons, shared `useCourses`/`useCourseCategories`/`useCourseGrades`, `getUniqueSlug`, `SheetGroup` tools slot, `--color-success`); lint, typecheck and `vite build` clean. 13 QA items need a browser on the running admin, left unticked. "Add course" opens the course page route, still a placeholder until 87 | `apps/admin/tickets/86-course-catalog` |
| partial | Course page with per-grade books and curriculum. Built (`CourseEditPage`: details sheet, "Taught in" chips, grade list, materials panel with book list and `DocumentPicker` curriculum, copy-to-grades dialog, Duplicate/Archive/Delete top bar, slug follows name until published, layout hides the section menu; `CourseField`/`CourseGradeField` enums; 83 placeholder section removed); lint, typecheck and `vite build` clean. Ticket fixed first (no route handles, two-level breadcrumb, `DocumentPicker` is inline, writes via draft hooks, delete only for draft-made courses). 16 QA items need a browser on the running admin, left unticked | `apps/admin/tickets/87-course-page` |
| partial | Cleaner admin look. Done: tokens (radius, control height, pill buttons, 24px dialogs, row/elevation vars), top bar (page background, chevrons, count badge, cloud status), CLAUDE.md standards. Left: sheet containers, row hover tools, FilterChip/SearchBar, dialogs, per-page migration, mobile add button | `apps/admin/tickets/88-google-apps-restyle` |
| partial | Academics page from data, course pages. Built (data-driven division sections with subdivision columns and grade rows, course filters in `?grade`/`?subject`, course list, course page with per-grade tabs and pre-rendering, Academics menu from `School.divisions`; `slugify`/`getUniqueSlug` moved to `packages/domain`). Typecheck, lint and build clean; checked in the pre-rendered output with local data. 10 QA items need a browser, left unticked | `apps/sites/sunland/tickets/23-academics-catalog` |
| partial | About leadership list from divisions. Built (ruled rows per led division in tree order, same-leader subdivisions folded into "With …", gold-ruled indent, `StaffCard` takes the division leader and title, `getStaffLeaders` removed). Typecheck, lint and build clean; checked in the pre-rendered output with local data and the fold/indent/empty logic with a scratch script. 5 QA items need a browser or admin edits, left unticked | `apps/sites/sunland/tickets/24-about-leadership-chart` |
