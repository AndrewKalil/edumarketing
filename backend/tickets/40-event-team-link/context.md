# Backend ticket 40 — Event team link

## Parent

`tickets/43-event-team-link`

## Why

The event edit page needs to store which team an athletics event belongs to, and the public site needs to read it.

## End state

- `events.team_id uuid` references `teams(id)`, `on delete set null`.
- A linked team must belong to the same school as the event.
- A team may only be linked while the event's category is `athletics`. Checked at commit (deferred), so publish can apply a category change and a team clear as two steps.
- The public API exposes `team_id` for visible events, and a team link is only valid for a team that is live and not archived.

## Builds on

- `backend/tickets/38-athletics-tables`
- `backend/supabase/migrations/20260101002150_events_link_document.sql` (same-school guard pattern)
- `backend/supabase/migrations/20260101003700_athletics_tables.sql` (deferred constraint trigger pattern, `coach_either`)

## References

- `docs/schema.md` §2.11
- `backend/tickets/19-public-api/technical-implementation.md`
