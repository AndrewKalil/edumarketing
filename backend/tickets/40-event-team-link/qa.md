# QA — backend/40-event-team-link

- [ ] `pnpm db:reset` applies the migration with no errors
- [ ] `events.team_id` exists and is null for every seeded event
- [ ] Linking a team from the same school to an athletics event succeeds
- [ ] Linking a team from another school is rejected
- [ ] Linking a team to a `school` category event is rejected at commit
- [ ] Changing the category to `school` and clearing `team_id` in one transaction succeeds
- [ ] Changing the category to `school` while leaving `team_id` set fails at commit
- [ ] Deleting a team sets `team_id` to null on its events
- [ ] The public API returns `team_id` for a linked, visible event
- [ ] The public API returns a null `team_id` when the team is archived
- [ ] `pnpm db:types` adds `team_id` to the events types
