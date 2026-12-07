# Ticket 26 — Technical implementation

```ts
// health/handler.ts
const handler = async (request: Request, deps: HealthDeps): Promise<Response> => {
  try {
    await deps.pingDatabase();                         // select 1
  } catch (error) {
    deps.log('health: database unreachable', error);
    return json({ ok: false }, 503);
  }
  const base = { ok: true, time: deps.now().toISOString() };
  if (!isServiceRole(request)) return json(base);
  const detail = await deps.getRebuildDetail();        // pending, last_fired_at, last_status, consecutive_failures
  return json({ ...base, ...detail, degraded: detail.consecutiveFailures >= REBUILD_FAILURE_ALERT_THRESHOLD });
};
```
```toml
[functions.health]
verify_jwt = false
```
Constants: `REBUILD_FAILURE_ALERT_THRESHOLD = 5`. The platform dashboard (ticket `apps/admin/06-dashboards-per-role`) calls this with the platform admin's session through a thin proxy RPC `platform_health()` (security definer, `is_platform_admin()` only) so the service-role token never reaches a browser.

## `platform_health()` RPC — moved to ticket 28
Depends on `platform_status` (ticket 28). Build it there, in its own migration, using the SQL previously drafted here (rebuild_state rows + last_backup + last_restore_drill, `where is_platform_admin()`, granted to `authenticated`).

## Notes from the build
- `rebuild_state` is one row per school. Detail aggregates: `pendingSchools` = count where pending, `lastFiredAt` = max, `lastStatus` = status of the most recently fired row, `consecutiveFailures` = max.
- Ping = a head select on `rebuild_state` through the service client (supabase-js has no raw SQL). A DB error returns 503.
- `_shared` gains `isServiceRole(request)` (non-throwing; `assertServiceRole` uses it), `assertGet`, and `GET` in the CORS allow-methods.
- Tests paused: no Deno test file.
