# Admin ticket 60 — Event team link

## Parent

`tickets/43-event-team-link`

## Why

Staff who add a fixture should be able to say which team plays, so families can jump from the event to the team. The edit page already holds every event field; the team belongs next to the category it depends on.

## End state

- On the event edit page, the **Event** card shows a **Team** select directly under Category, **only while Category is Athletics**.
- Options are the school's active teams, in website order (`sort_order`), labelled with the team name. A teams that is still unnamed shows "Untitled team". An empty choice reads "No team".
- Choosing a team autosaves `team_id` (on change). Clearing it saves `null`.
- **Changing Category away from Athletics** clears the team in the same save (one atomic batch), so the database never sees a team on another category.
- If the linked team is archived or gone, the field shows a warning line "This team is archived. The event won't link to it." and keeps the value until changed.
- Teams made in my own draft appear in the list (read through the draft overlay).
- With no teams yet the field reads "No teams yet" and shows a link "Add a team" that opens `/athletics`. The select is disabled.
- Review shows the change as "Event: {title}, team".
- The event list and calendar views are unchanged.

## Builds on

- Backend 40, domain 13, `tickets/42-athletics-redesign` (teams service, overlay)
- `apps/admin/tickets/38-event-edit-link-doc` (field cards on the edit page)

## References

- `apps/admin/src/pages/EventEditPage/EventCard/`
- `apps/admin/src/components/fields/SelectField/`
- `apps/admin/src/pages/AthleticsPage/hooks/useAthleticsPage.ts` (teams overlay and coach options)
- `CLAUDE.md` → "No Save buttons", "Typography rules (admin)"
