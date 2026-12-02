# Sunland site 07 — Parent resources

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
`/resources`: the page parents use every week: uniforms by grade group, book lists by grade, this week's lunch menu, fees and payment methods, and forms.

## What you will have at the end
Anchors `#uniforms`, `#books`, `#lunch`, `#fees`, `#forms` (all promised), the lunch week rendering for current/next/last/none, book lists grouped by grade, uniform groups with captioned photos, payment methods, documents by type.

## What this builds on
Tickets 00–04; backend 19, 46. Creates the shared `EmptyNote` component.

## Key concepts
**Lunch states** (design system §6.9): current week; weekend showing next week; weekend with only the past week labelled "Last week's menu"; none → Empty note; days marked no lunch; items with price, specials and dietary tags; the whole menu is **one RPC call** (`get_current_lunch_week`), recomputed after hydration because "current" changes.

**Book lists** are `documents` of type `book_list` for the current school year, grouped by grade in grade order (Pre-K → Grade 12; `sortGrades` util).

**Fixed copy.** Supplier note, fees note, payment methods and section intros are written into the site. The full uniform guide is the `uniform_guide` document.

## Affected files
`src/pages/ResourcesPage/*`; subcomponents `UniformGroup/`, `BookLists/`, `LunchMenu/`, `LunchDay/`, `PaymentMethods/`, `FormsList/`

## References
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.7, §3.18
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.9, §13.1, §3.4 (counts/plurals)
- `sunland-design-pdfs/01_public-site/09_parent-resources.pdf`, `02_public-states/04_resources-empty.pdf`, `05_resources-partial.pdf`
