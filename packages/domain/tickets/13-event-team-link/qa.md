# QA — packages/domain/13-event-team-link

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] `getEventTeamLink` returns `/athletics#team-<id>` and the team name for a linked athletics event
- [ ] It returns `null` when `teamId` is null
- [ ] It returns `null` when the category is not athletics
- [ ] It returns `null` when the team is archived
- [ ] It returns `null` when the team is not in the list
- [ ] `getTeamAnchorId` output matches the id on the public team box
- [ ] The snapshot route map lists `teams` for `/calendar` and `/`
