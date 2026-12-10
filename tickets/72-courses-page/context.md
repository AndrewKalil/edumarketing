# 72 — Courses page and subject-area tiles

## Summary
The course catalogue (filters + list, today a section of `/academics`) moves to its own page, `/academics/courses`, reached from the Academics menu. The Academics page keeps a short, visual **subject areas** section: "We teach courses across these subject areas", one tile per category with an icon and a colour chosen in the admin. Each tile links into the Courses page filtered to that category.

## Why
The catalogue can grow to dozens of courses and drowns the rest of Academics (divisions, grades, school day). A plain text list of categories on Academics would be dull; icon + colour makes the overview scannable and on brand.

## Owner decisions (2026-12-10)
- Courses get their own route and a menu entry under Academics. The route is `/academics/courses`; course detail pages stay at `/academics/courses/:slug`.
- Academics shows only the subject areas (name, icon, colour, course count), each linking to the Courses page filtered by that subject.
- Staff pick an **icon** and a **colour** per course category in the admin (Academics › Courses › category dialog).
- The grade rows' "Courses for Grade N" link keeps filtering by grade, now landing on the Courses page.
- The admin keeps its single Courses section; only the public site is split.

## Design decisions (Claude, for owner to veto)
- **Icon picker**: not the shared-components `IconInput`. A small curated picker (about 60 school-relevant lucide icons, search box, keyboard grid) in the admin. The list lives in `packages/domain`; the DB stores only the icon *name*. Each app maps name → component from the same list, so the site bundles only the curated icons, never all of lucide.
- **Colour**: a fixed set of 12 swatches, not a free hex picker. Two follow the school's brand (`Brand` = primary, `Accent` = accent, so a rebrand recolours them); ten are fixed hues. Every swatch has a tint background and a dark foreground tuned for contrast. The DB stores the swatch key. The earlier suggestion to take all swatches from `deriveTheme` was wrong: it only derives primary and accent families, so the ten hues live as named tokens in each app's theme file (hex is allowed there by lint).
- **Defaults**: icon and colour are nullable. Null renders as `BookOpen` + `Brand`. Existing categories need no migration of data.

## Everything that depends on the Courses section today (all handled in the children)
| Dependent | Today | After |
|---|---|---|
| Grade row link "Courses for Grade N" (`GradeRow.tsx`) | `/academics?grade=ID#courses` | `/academics/courses?grade=ID` (site 36) |
| Academics menu "Courses" link (`constants/navigation.ts`) | `/academics#courses` | `/academics/courses` (site 36) |
| Course page breadcrumb "Courses" (`CoursePage.tsx`) | `/academics#courses` | `/academics/courses`, keeps `?grade` (site 36) |
| `AcademicsSectionId.Courses` and `RESERVED_ANCHORS` (`utils/topDivisions`) | reserves anchor `courses` on Academics | enum member removed; a division called "Courses" may now use that anchor (site 36) |
| Old bookmarks and shared links `/academics#courses`, `/academics?grade=..#courses` | work | redirect on hydration to the new page, params kept (site 37) |
| Academics data loader (`getAcademicsPageData`) | loads grades, categories, courses, courseGrades | Academics loads only what the subject tiles need; Courses page has its own loader and query key (site 36, 37) |
| Pre-render list (`routes.tsx` `FIXED_PATHS`) | no Courses page | `/academics/courses` added (site 36) |
| Nav active state (`NavMenu` uses `startsWith`) | `/academics` | already covers `/academics/courses`; verified (site 36) |
| Course list group headings and subject filter list | text only | show the category badge (site 36) |
| Course page "Subject area" and "More in X" | text, no link | subject links to the filtered list (site 36) |
| Teachers page course links, Resources book lists | link to course pages / own data | unaffected; checked (site 36) |
| Public view `public_api.course_categories` and admin category service/dialog/list | name only | `icon`, `colour` added (backend 66, admin 103-104) |

## Scope
In: the children below. Out: tests (paused); splitting the admin Courses section; per-course icons; category descriptions; a site-wide redesign of course cards.

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| partial | Backend | `icon` and `colour` columns on `course_categories`, public view | `backend/tickets/66-course-category-style` |
| done | Domain | Icon list, colour keys, defaults, search and next-colour helpers | `packages/domain/tickets/31-category-style` |
| partial | Admin | Reusable icon picker and swatch fields | `apps/admin/tickets/103-icon-and-swatch-fields` |
| partial | Admin | Icon and colour in the category dialog and category lists | `apps/admin/tickets/104-category-icon-colour` |
| partial | Site | `/academics/courses` page, menu, rewired links, badge | `apps/sites/sunland/tickets/36-courses-page` |
| partial | Site | Subject-area tiles on Academics, legacy-link redirect | `apps/sites/sunland/tickets/37-academics-subject-areas` |

## Order
backend 66 → domain 31 → admin 103 → admin 104. Site 36 needs backend 66 and domain 31; site 37 needs site 36. **Ship site 36 and 37 together**: after 36 alone, Academics has no course section.
