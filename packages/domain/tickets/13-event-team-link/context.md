# Domain ticket 13 — Event team link

## Parent

`tickets/43-event-team-link`

## Why

The admin and the public site must agree on where an event's "Team info" link goes and when it exists. One helper decides both, so they cannot drift.

## End state

- `Event` type gains `teamId: string | null`.
- `getTeamAnchorId(teamId)` returns the element id a team box carries (`team-<id>`).
- `getEventTeamLink(event, teams)` returns `{ teamName, path }` (path is `/athletics#team-<id>`) or `null` when the event has no team, is not an athletics event, or its team is archived or missing.
- The public snapshot route map lists `teams` for `/calendar` and `/` (the home "Coming up" band also shows events).

## Builds on

- `packages/domain/tickets/12-athletics-helpers`
- `packages/domain/tickets/08-public-snapshot`

## References

- `packages/domain/src/athletics`, `packages/domain/src/calendar`
- `apps/web/tickets/08-athletics`, `apps/web/tickets/09-calendar`
