# Admin 110 — About sections

## Parent
`tickets/73-section-menus/context.md`

## Why
About uses tabs. Replace them with the section menu.

## End state
- Routes `/about/why-us`, `/about/history`, `/about/principles`; index redirects to Why us.
- Menu icons: heart, clock, book-open. Needs-confirming count shows beside the menu label, as the tab label did.
- Principles keeps its note about bold, italic, links and lists.
- Old `?tab=` links redirect to the matching route.

## Builds on
Admin 105, `pages/AboutPage` (`AboutTab`, `useAboutTab`).

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
