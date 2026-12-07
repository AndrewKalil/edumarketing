# Ticket 25 — Technical implementation

> Updated before build: migration uses the repo timestamp naming; claim/record are RPCs (the original text named them but did not define them); cron calls go through a guarded function so a local reset never calls out; tests removed (paused, see CLAUDE.md).

## `20260101006600_rebuild_state.sql`
- Extensions `pg_cron`, `pg_net`.
- Table `rebuild_state(school_id pk, pending, requested_at, last_fired_at, last_status, consecutive_failures)`, RLS on, no policies.
- `request_rebuild(p_school)`: upsert `pending = true, requested_at = now()`.
- Trigger `site_version_rebuild` after insert on `site_versions` calls `request_rebuild`.
- `rebuild_claim_due(p_quiet_minutes int) returns setof uuid`: `update … set pending = false, last_fired_at = now() where pending and (last_fired_at is null or last_fired_at < now() - quiet) returning school_id`. Atomic, so overlapping ticks cannot both fire. A publish that lands while the hook runs sets `pending` again and is kept.
- `rebuild_claim_all() returns setof uuid`: daily; upserts every active school with `pending = false, last_fired_at = now()` and returns the ids.
- `rebuild_record_result(p_schools uuid[], p_status int)`: success (`< 400`) sets `last_status`, `consecutive_failures = 0`. Failure sets `pending = true, last_fired_at = null` (next tick retries), `last_status`, `consecutive_failures + 1`.
- `call_trigger_rebuild(p_mode text)`: reads `app.functions_url` and `app.service_role_key`; **returns without doing anything when either is unset**; otherwise `net.http_post` to `/trigger-rebuild` with `{"mode": p_mode}`.
- `cron.schedule('rebuild-tick', '* * * * *', …call_trigger_rebuild('tick'))`, `cron.schedule('rebuild-daily', '0 9 * * *', …call_trigger_rebuild('daily'))`.
- All functions revoked from `public, anon, authenticated`.

## Handler
`POST { mode: 'tick' | 'daily' }`, `verify_jwt = true` plus `assertServiceRole` (bearer token must equal `SUPABASE_SERVICE_ROLE_KEY`). `tick` → `claimDue(REBUILD_QUIET_PERIOD_MINUTES)`; `daily` → `claimAll()`. Nothing due → `{ ok: true, fired: 0 }`. Otherwise POST `CF_DEPLOY_HOOK_URL` once, then `recordResult(ids, status)`. Network error or missing env counts as failure (status 500). The hook URL is never logged. `REBUILD_QUIET_PERIOD_MINUTES = 5`. After 5 consecutive failures `health` reports degraded (ticket 26 reads `consecutive_failures`).
