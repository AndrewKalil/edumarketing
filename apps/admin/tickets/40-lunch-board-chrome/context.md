# Admin ticket 40 — Lunch board chrome

## Parent

`tickets/37-lunch-ux-polish`

## Why

Seen in the browser:

- The breadcrumb reads "Lunch menus / **Dashboard**". `LunchPage` never calls `useSetPageTitle`, so the leaf keeps the previous page's title.
- The topbar shows "Week of Mon 16 Nov" and, next to it, a picker showing "2026-11-16": the same information twice, one in ISO format.
- The Today column's header is about 4 px taller than the other four (a second "Today" line), so its switch and first card sit lower.
- Every day repeats a "No lunch" label and a switch for a rare state.
- Long item names (Thursday's pork chop) wrap to four lines.

## End state

- Breadcrumb leaf is the week label ("Week of Mon 16 Nov"). The topbar no longer prints the label.
- Topbar: Today, previous, next, then one calendar icon button that opens the date picker. Copy and Repeat keep their icons.
- Day header is one fixed-height row: date, a small filled "Today" pill when it is today, then icon buttons. All five headers line up.
- "No lunch" is an icon button (`Ban`) with a tooltip, beside the add (`+`) button. It toggles the state, shows pressed, and hides `+` when on (existing behaviour). The switch row is removed.
- Item names are cropped to one line and "Special" sits on the meta line, so every card is the same height; the full name is the `title` attribute.

## Builds on

- `apps/admin/tickets/39-lunch-item-drawer`
- `apps/admin/tickets/34-list-sticky-and-icon-actions` (topbar icon-action convention)

## References

- `apps/admin/src/hooks/useSetPageTitle.ts`
- `apps/admin/src/pages/LunchPage/{LunchPage.tsx,LunchTopBarActions/,LunchDay/,LunchItemCard/}`
- `apps/admin/src/pages/LunchPage/LunchPage.utils.ts` (`formatWeekLabel`)
