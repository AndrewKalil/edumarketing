# Admin 84 — Divisions chart and division dialog

## Parent
`tickets/60-academics-structure/context.md`

## Why
Staff need to see and shape how the school is led: add a division above, beside or under another, set its leader and describe it for the website.

## End state
- **Divisions** section: one white rounded sheet titled "Leadership chart" with the division tree drawn as a pyramid (connector lines, cards with the leader's round photo or initials, division name, leader title, leader name).
- A division with no leader shows an empty photo circle and an amber "Needs a leader" note. A subdivision led by the same person as its parent shows "Led by <name>" and the grade range instead of repeating the photo.
- Every card is the same size; text that does not fit ends in an ellipsis.
- Hovering a card (or keyboard focus inside it) shows four round plus buttons; on a touch screen they always show: above (new parent between it and its parent), left and right (new sibling before/after), below (new subdivision). Each creates "New division" in the draft and opens its dialog.
- Clicking a card (or pressing Enter) opens the **division dialog**, and the card stays highlighted while it is open: Division name, Sits under (tree select, excluding itself and its descendants), Leader's title, Leader (people select, "No leader"), "Also leads …" note, Description, a Grades link row ("Grades 7 to 12, through its subdivisions" → Grades section), an "On the About page" preview (photo, name, title), "Use a different photo" (override upload), Show on website switch, header Archive and Delete icon buttons, Done.
- Archive and Delete are disabled with a tooltip "Move or archive its subdivisions and grades first" while it has any (the database enforces the same rule).
- On a phone (390px) the chart becomes an indented list; each row's ⋯ menu offers Add above, Add beside, Add under, Edit; a floating round button adds a top-level division.
- Count of divisions in the title badge; the top-bar plus adds a top-level division.

## Builds on
- `apps/admin/tickets/83-academics-sections` (layout, `services/divisions`)
- `backend/tickets/52-academics-structure`, `packages/domain/tickets/23-academics-structure`
- `apps/admin/src/pages/PeoplePage/PersonDialog/` (modal pattern, `WebsitePreview`, autosave, header icon actions)
- `apps/admin/src/hooks/useAutosaveField`, `useAutosaveRow`, `components/ImageField`

## References
- Canvas boards "Admin · Divisions", "Admin · Division dialog", "Admin · Phone, section menu open": https://claude.ai/artifact/TBPFvuhVrw3zpGNRvyD71q
