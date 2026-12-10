# Site 37 — Academics subject areas

## Parent
`tickets/72-courses-page/context.md`

## Why
With the catalogue on its own page, Academics keeps a short, visual summary of what is taught: the subject areas, each with the icon and colour staff chose.

## End state
- A **Courses** section on `/academics` between the division sections and The school day (where the catalogue used to be). `h2` "Courses", one line "We teach courses across these subject areas." and a link "See all courses" to `/academics/courses`.
- A responsive grid of **tiles**, one per category that has at least one visible course, in category order: badge (icon on tint, 48px), category name, "N courses" (singular for 1). Each tile is one link to `/academics/courses?subject=<categoryId>`. Hover is a tint change only; focus ring visible.
- Grid: 4 columns on wide screens, 2 at tablet, 1 on phones at 390px (tiles as a row: badge left, text right).
- No categories with courses: the section is hidden (the Courses page carries the empty state).
- Old links keep working: opening `/academics#courses`, or `/academics?grade=…#courses` or `?subject=…#courses`, redirects (replace, no history entry) to `/academics/courses` with the same query string. This happens after hydration (a static host cannot redirect on a hash), and only when the hash is exactly `#courses`.
- The Academics loader no longer fetches course grades; it fetches categories and courses only to build the tiles. Academics and Courses have separate query keys.

## Builds on
`pages/AcademicsPage`, `components/CategoryBadge` and tokens (site 36), `ui.*` classes and `Section` (`band` alternates after the last division, as `coursesBand` did), `useIsHydrated`. Needs site 36.
