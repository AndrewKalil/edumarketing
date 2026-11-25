# 43 — Event team link

## Summary

An event with category **Athletics** can be linked to one team. On the public site the event card then shows a "Team info" link that jumps to that team's box on the Athletics page. A fixture for the basketball team points families straight at the basketball team, its coach and photo.

## Decisions

| Question | Decision |
|---|---|
| One team or many per event | One. Matches a fixture (one team plays). Many can be a later ticket |
| Which categories | Athletics only. The field is hidden for other categories, and the database refuses a team on a non-athletics event |
| Category changed away from Athletics | The admin clears the team in the same save. The database check is deferred (checked at commit) because publish applies draft changes one at a time |
| Team archived or deleted | The link disappears on the public site (no dead link). In the admin, the event shows a warning "This team is archived. The event won't link to it." Deleting a team sets `team_id` to null |
| Where the link goes | `/athletics#team-<teamId>`. The Athletics page gives each team box that id; the shared anchor format lives in `packages/domain` so admin and web cannot disagree |
| Link label | "Team info" (aria-label "About the {team name} team") |
| Who can link | Anyone who can edit the event. Teams are listed read-only; editing teams still needs the athletics section |
| Existing events | No team; nothing changes until someone links one |

## Goals

- Linking takes one choice on the event edit page.
- The public card never shows a link that leads nowhere.
- Changing the category cannot leave a stale team behind.

## Scope

In scope: `events.team_id` column and guards, public API exposure, domain helper and anchor id, the Team field on the event edit page, the public link and the team anchor.

Out of scope:
- Linking to honours or people.
- Several teams per event.
- Public site code that does not exist yet (the web app has tickets only; this ticket extends its Calendar and Athletics tickets).
- Tests (paused project-wide).

## Children

| Ticket | Folder | Description |
|---|---|---|
| 40-event-team-link | `backend/tickets/40-event-team-link` | `team_id` column, same-school and category guards, public API view |
| 13-event-team-link | `packages/domain/tickets/13-event-team-link` | `Event.teamId`, `getTeamAnchorId`, `getEventTeamLink`, snapshot data needs |
| 60-event-team-link | `apps/admin/tickets/60-event-team-link` | Team field on the event edit page, clear on category change, archived warning |
| 18-event-team-link | `apps/web/tickets/18-event-team-link` | "Team info" link on event cards, `id` on team boxes, scroll and focus target |

## Order

Backend 40 → `pnpm db:types` → domain 13 → admin 60 → web 18 (web waits for the web app to exist).

## References

- `tickets/42-athletics-redesign` (teams table and Athletics page)
- `apps/admin/tickets/38-event-edit-link-doc`, `backend/supabase/migrations/20260101002150_events_link_document.sql` (precedent: an optional link column on events)
- `apps/web/tickets/08-athletics`, `apps/web/tickets/09-calendar`
- `backend/tickets/19-public-api/technical-implementation.md` (events view)
- `CLAUDE.md` → "Never invent facts", "No school-specific values in components"
