# Sunland site 11 — Athletics ("Stingers")

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
`/athletics` (route fixed; the visible name comes from the school's `athleticsName`): hero photo, teams with hover photo, honours list, how to join with the permission form.

## What you will have at the end
Anchors `#teams`, `#honours`, `#join` (promised), team boxes with hover/focus photo, honours by year, and the join section with the `athletics_form` document.

## What this builds on
Tickets 00–04, 06 (team link), 07 (`EmptyNote`, `documents` service); backend 46, 47.

## Key concepts
**Route vs label.** The menu, page title and breadcrumb use `school.athleticsName`; the path stays `/athletics`.

**Team box hover photo** must also work on keyboard focus and on touch (tap to reveal) — design spec §3.17; no hover-only information.

## Affected files
`src/pages/AthleticsPage/*`; subcomponents `AthleticsHero/`, `TeamBox/`, `HonoursList/`, `JoinSection/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.5, §3.17
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.7, §13.1
- `sunland-design-pdfs/01_public-site/07_stingers.pdf`

## Arriving from an event
Each team box has the anchor `getTeamAnchorId(team.id)`. When the address names it, the box shows revealed and receives focus. An unknown anchor loads the top of the section. Hero photo, intro and how-to-join text are fixed copy.
