# Ticket 25 — About

## Parent
`tickets/46-about-redesign`

> Rewritten. The earlier plan (parent `tickets/08-admin-content-screens`) is superseded by the parent ticket and the mockup artifact. Tests are paused project-wide.

## Why this ticket exists
Wire the About page: services over the three tables, the page that composes three `RepeaterCard`s (Why families choose Sunland, Our history, Principles), the info strip, the topbar count and the route.

## What you will have at the end
A working About screen at the existing About route, replacing the placeholder, matching the mockup:

- Page description: "Drag to change the order each list appears in on the website. Everything saves to your draft as you type. Text shows exactly as typed."
- Info strip: "The page intro and headings are edited in **Page text**." (link) and "Text in [square brackets] shows as a placeholder on the website."
- Three cards stacked, each **full width**: **Why families choose Sunland**, **Our history**, **Principles** (owner decision, so the Markdown editor can use the whole row).
- Rows: Reasons = Title + Text; History = Year (110 px) with the text field on its own line at full width, year in semibold tabular numerals; Principles = Title + Text. Text fields are `MdEditor` (admin 66).
- A one-line card note under Principles about pasted text (see parent).
- Topbar tags: "N items" and, when bracketed text exists, an amber "N need confirming".

## What this builds on
Admin 08–10, 61, 65, 66; domain 16; backend 14, 44.

## Affected files
`src/pages/AboutPage/*`, `src/services/about/*`, `src/services/index.ts`, `src/hooks/useOverlayTable/*` (lifted, see technical notes), `src/pages/index.ts`, `src/routes/AppRoutes/AppRoutes.tsx`, `src/routes/AppRoutes/AppRoutes.constants.ts`

## References
- Mockup: https://claude.ai/artifact/YJBgYhs9WDUK5PtzV7Mef1
- `apps/admin/tickets/23-admissions`, `24-academics` (page precedents)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.16, §6.4
