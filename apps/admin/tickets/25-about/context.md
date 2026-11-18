# Ticket 25 — About

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
Three ordered lists on the About page: why families choose the school, the history timeline, the principles.

## What you will have at the end
A board with three `RepeaterCard`s: Reasons (title + text), History (year + text), Principles (title + text), with Markdown text fields and the placeholder allowance for years.

## What this builds on
Tickets 08–10, 23; backend 14.

## Key concepts
**Markdown text** uses `MdEditor` (shared) inside rows, with the allowed elements only (design §8.6); long text collapses to a summary row until focused.

**Year labels** accept placeholders (`[year to confirm]`).

## Affected files
`src/pages/AboutPage/*`, services `about`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.16, §8.6, §6.4
- Backend `14-about`
