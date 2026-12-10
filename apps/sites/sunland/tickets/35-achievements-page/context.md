# Site 35 — Achievements page

## Parent
`tickets/71-achievements/context.md`

## Why
Families should see academic and athletic accomplishments in one place.

## End state
- New page `/achievements` (`AppRoute.Achievements`), pre-rendered like the other pages, with an **Achievements** item in the main menu (and mobile menu) and the page title in the metadata.
- `PageHead`: breadcrumb "Home / Achievements", h1 "Achievements", lede "What our students and teams have accomplished, in the classroom and on the field."
- **Recent highlights** (`Section` tint band): up to 3 featured academic achievements with a photo (`pickFeatured`), as cards: photo, "Academic · year", title, description. Hidden when there are none.
- **Year by year** (`ui.split48`, like `HonoursSection`): left, heading, one-line intro and filter chips All / Academic / Athletics; right, year groups from `groupByYearLabel` over `mergeAchievementFeed`, each row a kind label, title and optional description. The chips filter on the page without a reload and are plain links or buttons that work by keyboard.
- Empty state (`EmptyNote`) when both lists are empty. If only one list has items, the chips for the empty kind are still shown and give the empty state for that kind.
- The **Athletics** page keeps its Honours section and gains a link "See all achievements" (to `/achievements`) in `HONOURS_COPY`.
- Colours from theme tokens only; no hex literals. Gold only on the year rail (decorative). Works at 390px.

## Builds on
`pages/AthleticsPage/HonoursSection`, `components/PageHead`, `Section`, `EmptyNote`, `Photo`/`SmartImage`, `services/athletics/` (honours fetch), `constants/copy/athletics.ts`, `TopBar`/`NavMenu`/`MobileMenu`, `routes.tsx`, pre-render route list. Needs backend 64 and domain 30.
