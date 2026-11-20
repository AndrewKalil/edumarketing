# Admin ticket 39 — Lunch item drawer

## Parent

`tickets/34-admin-edit-ux`

## Why

The Lunch page squeezes five day cards beside a 20rem side panel, wraps every item card in a bordered row (a card inside a card), adds items through an inline "Add item" input, and autosaves each field. Owner wants a roomier board and a deliberate, single-save item form. The next-week warning banner also reads as neutral grey, so it does not warn.

## End state

- Day cards span the full width of the content container (1 / 2 / 3 / 5 columns by breakpoint).
- Clicking an item, or the "+" next to a day's date, opens a right-side drawer. It starts at the topbar line, reaches the bottom of the page, has a sticky header, an internally scrolling body and a sticky footer.
- Drawer footer: Delete (left, edit mode only, with confirm popup), Cancel and Save (right). **Nothing is written to the draft until Save.** One Save = one atomic batch. This is a deliberate exception to "No Save buttons" for this drawer.
- Item cards have no surrounding border: photo + label + drag handle only. A trash button appears on hover, with a confirm popup.
- The inline "Add item" input is gone.
- The next-week banner is light orange with an orange border, a warning icon and a solid orange button.

## Builds on

- `apps/admin/tickets/18-lunch` — the Lunch page
- `apps/admin/tickets/34-list-sticky-and-icon-actions` — `--topbar-height`, topbar icon-action conventions

## References

- `apps/admin/src/pages/LunchPage/` — page, board, day, cards, panel
- `apps/admin/src/hooks/useAutosaveList/` — `commitAll` batch writer
- `apps/admin/src/hooks/useAutosaveRow/` — `createRow`, `deleteRow`
- `apps/admin/src/components/SortableList/SortableItem/SortableItem.tsx`
- `apps/admin/src/components/ImageField/`
- `apps/admin/src/styles/theme-defaults.scss`
