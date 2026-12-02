# Sunland site 03 — Site shell

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
The frame around every page: the scroll-away top bar, the sticky masthead with wordmark, menu, dropdowns and the Admissions button, the mobile menu, and the footer. It must work without JavaScript for reading and navigating.

## What you will have at the end
`TopBar`, `Masthead` (with `Wordmark` and `NavMenu`), `DropdownPanel`, `MobileMenu`, `Footer`, `SkipLink`, `PageLayout`; all content-driven (school name, phone, email, Facebook, motto, athletics name), all edge cases from design system §6.2.

## What this builds on
Tickets 00–02; backend 19.

## Key concepts
**Data and copy.** Wordmark lines, athletics label, motto and contact details come from the school row. Menu labels, top-bar location text and top-bar links are this site's fixed copy.

**Behaviours** (design spec §3, §5): top bar scrolls away; masthead is sticky; dropdowns open on hover/focus and close on Escape with arrow-key navigation; mobile menu (≤ 960px) uses `<details>` so it works without JS; skip link first in tab order; focus rings use the accent.

**Missing data rules** (design system §6.2): hide phone/email/Facebook/crest/motto parts cleanly; if both phone and email are missing the top bar shows only location and its two links.

**Announcements link** is always shown in the Events dropdown and mobile menu (its page has its own empty state).

## Affected files
`src/components/{TopBar,Masthead,Wordmark,NavMenu,DropdownPanel,MobileMenu,Footer,SkipLink,PageLayout}/…` (each a folder with `.tsx`, `.module.scss`, `.types.ts`, `index.ts`)

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §3.1–3.5, §3.20, §5
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.2
- `sunland-design-pdfs/01_public-site/01_home.pdf`, `02_home-dropdown-open.pdf`, `03_home-mobile-menu-open.pdf`, `02_public-states/01_home-empty.pdf`
- `sunland-website-project/design-reference/home.html`, `home-drop.html`, `home-mobmenu.html`
