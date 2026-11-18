# Ticket 04 — Home

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
The front door: hero with the theme of the year, introduction, quick links, leadership strip, welcome message, photo mosaic, coming-up events, admissions teaser, and an optional pinned announcement strip.

## What you will have at the end
`/` renders the page from data with every state in design system §6.3 (missing hero photo, no events, no pinned notice, partial sections).

## What this builds on
Tickets 00–03; backend 05, 07, 08, 10, 15, 19.

## Key concepts
**Data mapping** (design spec §4.11, backend ticket 15): hero title/subtitle from the current school year (`themeText`, `themeReference`) plus `home.hero`; `home.intro` (heading, body, two buttons); `home.quick_links` (4 items); leadership from `people` (staff, category roles); `home.welcome` (heading, body, photo, link); `home.mosaic` (≤ 5 photos); upcoming events via `get_upcoming_events`; pinned announcement from `announcements`; `home.admissions_teaser`.

**Hidden vs promised.** Home has no promised sections; every empty section disappears with its heading and band. Adjacent same-colour bands are avoided with the alternating-background helper (§6.1).

**Hero fallback.** No hero photo → solid primary-deep gradient hero with the same text (§5.3 of the design system).

**Time-based content recomputed after hydration.** "Coming up" is recalculated with `isEventPast` so a stale build never shows a past event.

## Affected files
`src/pages/HomePage/{HomePage.tsx,HomePage.hooks.ts,HomePage.types.ts,HomePage.utils.ts,index.ts}` and sibling subcomponents `Hero/`, `IntroSection/`, `QuickLinks/`, `LeadershipStrip/`, `WelcomeSection/`, `PhotoMosaic/`, `ComingUp/`, `AdmissionsTeaser/`, `NoticeStrip/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.1, §3.13–3.16
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §5.2 (notice strip), §5.3 (fallback hero), §6.1, §6.3
- `sunland-design-pdfs/01_public-site/01_home.pdf`, `02_public-states/01_home-empty.pdf`, `02_home-pinned-notice.pdf`
