# Ticket 26 — Edge function: health

## Parent
`tickets/09-edge-functions-storage/context.md`

## Why this ticket exists
The Supabase free plan pauses a project after seven days without activity. A tiny scheduled call keeps it awake, and the same endpoint feeds the platform admin's dashboard ("health ping status").

## What you will have at the end
- `functions/health/` returning `{ ok, time }` publicly and, for the service role, `{ pendingSchools, lastFiredAt, lastStatus, consecutiveFailures, degraded }` aggregated over `rebuild_state`, after running one small query
- No authentication required for the basic ping; richer detail only for the service role
- Used by the keep-alive workflow (ticket 28) and the platform dashboard

## What this builds on
Tickets 23 (`_shared`), 25.

## Key concepts
**Cheap and honest.** The function runs `select 1` and reads two tiny tables. It must fail (503) if the database does not answer, so a monitor sees real outages.

**Public ping, private detail.** Anyone may call `/health` and get `{ ok, time }`. Only a service-role token receives rebuild state, so nothing about content or schools leaks.

## Affected files
- `backend/supabase/functions/health/{index.ts,handler.ts,handler.types.ts,constants.ts}`
- `backend/supabase/functions/_shared/{auth.ts,guard.ts,cors.ts,constants.ts}` (add `isServiceRole`, `assertGet`, GET in CORS, 503 constant)
- `backend/supabase/config.toml`

## Scope change (checked against code)
`platform_health()` needs `platform_status`, which ticket 28 creates (a later row). It moves to ticket 28 and is not built here. Tests are paused (CLAUDE.md), so no `handler.test.ts`.

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.6, §7
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.5 (platform dashboard card)
