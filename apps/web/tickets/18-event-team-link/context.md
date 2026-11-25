# Web ticket 18 — Event team link

## Parent

`tickets/43-event-team-link`

## Why

A family reading an athletics fixture wants to know about the team. The link on the event card takes them to that team's box on the Athletics page. This extends the Calendar (09) and Athletics (08) tickets; the web app code does not exist yet, so build it as part of those pages.

## End state

- **Event card** (Calendar `#events`, and the home "Coming up" band): when `getEventTeamLink(event, teams)` returns a link, show a text link "Team info" (accessible name "About the {teamName} team") that goes to `/athletics#team-<id>`. No link otherwise; no placeholder, no disabled state.
- The link sits with the event's other links (the existing event link and document) and uses the same link style. It is not a new button.
- **Team box** (`TeamBox`, Athletics `#teams`) carries `id={getTeamAnchorId(team.id)}` and `scroll-margin-top` equal to the sticky header height, so the heading is not hidden.
- **Arrival:** when the URL hash matches a team, that box is shown in its revealed state (photo and details visible, the same as hover or focus) and keyboard focus moves to the box. Reduced motion: no scroll animation.
- **Archived or unknown team:** hash does not match any box; the page loads at the top of `#teams` with no error.
- **Static pages:** the pages are pre-rendered, so the link is built at build time from the snapshot (`events` + `teams`).
- No school names or team names in components; everything comes from data.

## Builds on

- Backend 40, domain 13, admin 60
- `apps/web/tickets/08-athletics` (TeamBox), `apps/web/tickets/09-calendar` (event cards), `apps/web/tickets/04-home` (Coming up)

## References

- `sunland-website-project/design-reference/stingers.html`
- `packages/domain/src/athletics` (`getTeamAnchorId`, `getEventTeamLink`)
