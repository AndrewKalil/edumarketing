# Admin ticket 41 — Lunch item drawer layout

## Parent

`tickets/37-lunch-ux-polish`

## Why

Seen in the browser at 1440×900: the photo area is about 225 px tall, so Name, Kind and Price start mid-screen and Dietary tags are below the fold. Every field is full width, one per row. The title says "New item" / "Edit item" without the day, and the board behind is half covered, so the user loses track of which day they are editing.

## End state

- Photo is a compact row: 96×54 thumbnail on the left, Replace / Remove (and Set focus point, edit mode) beside it. An empty photo is a compact dashed drop target of the same height with the "Add a photo" text.
- Field order: Photo, Name, Kind and Price side by side, Day, Special, Dietary tags, Description. Name, Kind, Price and Day are visible without scrolling at 900 px height.
- Title carries the day: "New item · Mon 16 Nov" / "Edit item · Mon 16 Nov". When the Day select changes, the title follows.
- Nothing else changes: Save stays the only write, Delete and the discard prompt stay as in ticket 39.

## Builds on

- `apps/admin/tickets/39-lunch-item-drawer`

## References

- `apps/admin/src/pages/LunchPage/LunchItemDrawer/`
- `apps/admin/src/pages/LunchPage/LunchItemFormFields/`
- `apps/admin/src/components/ImageField/` (`ImageInput`)
