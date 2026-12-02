# Ticket 67 — About tabs

## Parent
`tickets/47-about-tabs`

## Why this ticket exists
The three About lists are stacked on one page. With Markdown editors in every row the page gets long, and Principles sits far below the fold.

## What you will have at the end

- The page description and info strip stay at the top, above the tab bar.
- Three tabs: **Why us?**, **History**, **Principles**. Each shows its existing card, unchanged.
- **Why us?** is the default tab.
- The active tab is in the URL (`?tab=history`, `?tab=principles`). An unknown or missing value shows **Why us?**.
- A tab whose list holds unconfirmed text shows an amber count beside its label.
- Topbar tags still show totals for all three lists.
- The tab bar sticks under the topbar while the list scrolls.

## What this builds on
Admin 25 (About page), 61 (`RepeaterCard`).

## References
- `apps/admin/src/pages/AboutPage/`
- `apps/admin/src/pages/PeoplePage/hooks/usePeopleParams.ts`
