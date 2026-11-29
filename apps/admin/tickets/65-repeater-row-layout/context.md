# Admin ticket 65 — Repeater row layout

## Parent

`tickets/46-about-redesign`

## Why

The About mockup changes how a `RepeaterRow` is laid out. Today the "Needs confirming" chip sits beside the row menu and takes width from the fields; when it appears or goes, the row can reflow. The mockup reserves a line for it.

> **This changes every `RepeaterCard`, so it also changes Admissions (all four lists) and School day (every timetable card).** Rows there get about 26 px taller (the reserved line) and 6 px more bottom padding. The look of everything else in the row is unchanged.

## End state

- Each row has a **chip line** above its first label: a flex line, content right-aligned, `min-height` 22 px, **always rendered**, empty when the row needs no confirming. The chip sits at the right end of that line. Row height never changes when the chip appears or disappears.
- Bottom padding of the row is **16 px** (`pb-4`); top padding stays 10 px (`pt-2.5`); side padding stays 12 px.
- The chip no longer sits in the right-hand column. The right-hand column holds only the actions menu, top-aligned with the chip line.
- The fields no longer lose width to the chip. A multi-field row (History: Year at 110 px, then the text field on its own line at full width) uses the existing `className` on each column (`w-28 shrink-0`, `basis-full`); no new column option.
- The drag handle (`SortableItem`) and the number badge (`isNumbered`) are re-aligned to the first input, now lower by the chip line. The handle offset is a named constant used by `RepeaterCard`.

## Builds on

Admin 61 (`RepeaterCard`).

## Technical implementation

`apps/admin/src/components/RepeaterCard/`:

- `RepeaterRow/RepeaterRow.tsx`:
  - Row root: `flex items-start gap-3 rounded-lg border … px-3 pb-4 pt-2.5` (replaces `py-2.5`).
  - Middle block becomes `flex min-w-0 flex-1 flex-col gap-1`: first child the chip line `div.flex.min-h-[22px].justify-end` (chip when `needsConfirming`), second child the existing `flex flex-wrap gap-x-3 gap-y-2` fields block.
  - Right block keeps only the `Dropdown` (drop `pt-6` and the chip; the menu is top-aligned, `shrink-0`).
  - Number badge: replace `mt-1` with a margin that centres it on the first input (chip line + gap + label height). Use a constant, not a magic number.
- `RepeaterCard.constants.ts`: `REPEATER_CHIP_LINE_HEIGHT = 22` (px, used for `min-h`), `REPEATER_HANDLE_OFFSET_CLASS` (the margin-top class that centres the drag handle on the first input; set by eye against the rendered row). Tailwind arbitrary values must appear as literal strings in a constants file so they are not purged.
- `SortableList` / `SortableItem`: add an optional `handleClassName` prop on `SortableList`, forwarded to the handle button, so `RepeaterCard` can pass `REPEATER_HANDLE_OFFSET_CLASS` without `SortableItem` knowing about repeaters. (`RepeaterCard` still uses the plain vertical `SortableList`; the grid option from the first draft of the parent was dropped.) Other callers pass nothing and look the same.
- The chip keeps its current classes (warning tokens, `rounded-full`, `text-xs font-medium`); only its position changes. No hex literals.

## QA

- [ ] A row with `[square brackets]` text shows the chip at the right end of the line above the first label
- [ ] Removing the brackets removes the chip and the row height does not change
- [ ] A row without brackets has the same height as one with
- [ ] Bottom padding is 16 px (inspect)
- [ ] Menu button is at the top right of the row, beside the chip line, and opens with Move up, Move down, Duplicate, Remove
- [ ] Drag handle and number badge line up with the first input
- [ ] Admissions: all four lists render without clipped fields; Fees (label, amount, note) wraps as before
- [ ] School day: Time and Activity stay on one line at desktop width
- [ ] History-style row: a 110 px Year field, then the text field on its own line at full width
- [ ] At 390 px no row scrolls horizontally
- [ ] `pnpm --filter admin typecheck` and `npx eslint --fix` on touched files: zero warnings
