# Admin 106 — Athletics sections

## Parent
`tickets/73-section-menus/context.md`

## Why
Athletics becomes two routes under one layout.

## End state
- Routes `/athletics/teams` and `/athletics/honours`; `/athletics` redirects to Teams. Menu items Teams (users icon) and Honours (trophy icon).
- `AthleticsPage` splits: `TeamsSection` (the current teams list in the sheet look, filters, archived group) and `HonoursSection` (ticket 107).
- Topbar plus: "Add team" on Teams, "Add honour" on Honours. Count badge per section.
- `useAthleticsParams` deep links (team dialog, issue focus) keep working under the Teams route.
- Old links to `/athletics` still land on Teams.

## Builds on
Admin 105, `pages/AthleticsPage`, `AppRoutes.tsx`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
