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

## `platform_health()` RPC (migration `0023`/`0024` companion; depends on tickets 25 and 28)
```sql
create function platform_health() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'rebuild', (select coalesce(jsonb_agg(jsonb_build_object('school_id', school_id, 'pending', pending,
                 'last_fired_at', last_fired_at, 'last_status', last_status)), '[]') from rebuild_state),
    'last_backup', (select value || jsonb_build_object('at', updated_at) from platform_status where key = 'last_backup'),
    'last_restore_drill', (select value || jsonb_build_object('at', updated_at) from platform_status where key = 'last_restore_drill'))
  where is_platform_admin() $$;
grant execute on function platform_health() to authenticated;
```
Returns null for non-platform admins. The live "ping" is the browser calling `/health` (public, ticket above); this RPC carries the stored status. Put this function in its own migration after `rebuild_state` (0023) and `platform_status` (0024) exist: `0024b_platform_health.sql` (renumber per the repo's rule that migrations are immutable and ordered).

## Tests (Deno)
- Database answers → 200 `{ ok: true, time }`; no rebuild fields without the service role
- Database throws → 503 `{ ok: false }`
- Service role → includes rebuild detail; 5 consecutive failures → `degraded: true`
- Method other than GET → 405
