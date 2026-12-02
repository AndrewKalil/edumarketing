# Sunland site 12 — Empty states, error states and 404

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
Page tickets handle their own states. This one makes the shared state components consistent, adds the 404 page, and checks the whole site against the state list.

## What you will have at the end
- Shared `EmptyNote`, `NoticeStrip`, `FallbackHero`, `Skeleton`, `ErrorBlock`, `PhotoPlaceholder`
- A friendly 404 inside the site shell, marked `noindex`, emitted as `404.html`

## What this builds on
Tickets 03–11.

## Key concepts
**State model** (design system §4): promised sections show an Empty note, optional sections disappear, failures never remove built content.

**Image fallbacks** (§5.4): no image means the designed placeholder, never a broken `<img>`.

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3–§6, §13.1
- `sunland-design-pdfs/02_public-states/`
