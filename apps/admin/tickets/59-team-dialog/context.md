# Admin ticket 59 — Team dialog

## Parent

`tickets/42-athletics-redesign`

## Why

Staff add and fix a team (name, groups, coach, photo) in one place and want to see how it will look to families. People and Documents already edit in a modal with autosave; teams follow the same pattern instead of the old side panel.

## End state

- `?edit=<teamId>` opens the team modal on the Athletics page; closing removes the param. `?focus=name|groups|coach|photo` focuses and scrolls to that field.
- **Header:** team name (or "Untitled team"), status badge (Draft / Published / Archived), and icon buttons: Archive or Restore (Tooltip, `Button type="text"`), Delete (`PopConfirmButton`, only for a team created in this draft). Never an overflow menu.
- **Body** (two columns from 768px, preview first on mobile):
  - Card "Team": Name (required), Groups ("Senior boys, junior girls"), Coach.
  - Preview card "On the website": the public team box, live as fields change. **Its 16:9 photo is the upload control**, like the person card: hover (or the camera badge on touch) shows "Add photo" / "Change photo". Decorative toggle **on** by default (no description required while decorative). There is no separate photo field.
- **Coach picker:** a searchable list of active staff plus "Type a name instead". Choosing a staff member sets `coach_person_id` and clears `coach_name`; typing a name does the reverse; "Clear coach" empties both. Each choice is one atomic batch so both columns are never set at once. An archived staff coach shows a warning line "This person is archived. Choose another coach."
- **Footer:** single **Done** button.
- **Autosave:** text fields on blur; coach and photo on confirm; nothing needs a Save button.
- A new team opens with the Name field focused.
- Full screen below 640px.

## Builds on

- Backend 38 and 39, domain 12, admin 58
- `apps/admin/tickets/56-person-dialog` (modal, preview, header actions, `?edit=` pattern)

## References

- `apps/admin/src/pages/PeoplePage/PersonDialog` (structure to mirror)
- `apps/admin/src/components/ImageField` (photo, decorative toggle)
- `sunland-website-project/design-reference/stingers.html` (public team box)
- `CLAUDE.md` → "No Save buttons", "Topbar interaction model", "No brand colours in code"
