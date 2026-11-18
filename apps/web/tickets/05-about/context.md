# Ticket 05 — About

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
`/about` tells the school's story: page head with the watchword quote, a wide photo, "why families choose us", leadership, history timeline, principles.

## What you will have at the end
The page with anchors `#why`, `#leadership`, `#history`, `#principles` (promised sections: never hidden, empty note when empty) and the partial-data states.

## What this builds on
Tickets 00–03; backend 10, 14, 15.

## Key concepts
**Data:** `about.head` (heading, body, quote item = quote + source), `about.photo` (image), `about_reasons`, `about.leadership` + staff `people`, `history_items` + `about.history`, `principles` + `about.principles`.

**Promised sections** show the **Empty note** component with the catalogued copy (design system §13.1) when empty; the page head without a quote uses the 12-column layout (§6.4).

## Affected files
`src/pages/AboutPage/*` + subcomponents `AboutHead/`, `WidePhoto/`, `ReasonsList/`, `LeadershipGrid/`, `HistoryTimeline/`, `PrinciplesList/`; shared `components/EmptyNote/` (created here, reused later)

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.2, §3.8, §3.14, §3.15
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §5.1 (EmptyNote), §6.4, §13.1
- `sunland-design-pdfs/01_public-site/04_about.pdf`, `02_public-states/03_about-partial.pdf`
