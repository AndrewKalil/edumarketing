# Ticket 25 — Technical implementation

## `0023_rebuild_state.sql`
```sql
create extension if not exists pg_cron;
create extension if not exists pg_net;

create table rebuild_state (
  school_id      uuid primary key references schools(id) on delete cascade,
  pending        boolean not null default false,
  requested_at   timestamptz,
  last_fired_at  timestamptz,
  last_status    int
);
alter table rebuild_state enable row level security;     -- no policies: service role only

create function request_rebuild(p_school uuid) returns void
language sql security definer set search_path = public as $$
  insert into rebuild_state (school_id, pending, requested_at) values (p_school, true, now())
  on conflict (school_id) do update set pending = true, requested_at = now() $$;
revoke all on function request_rebuild(uuid) from public, anon, authenticated;

-- every publish requests a rebuild (a plain trigger: no HTTP call inside a user transaction)
create function tg_request_rebuild() returns trigger language plpgsql security definer set search_path = public as $$
begin perform request_rebuild(new.school_id); return new; end $$;
create trigger site_version_rebuild after insert on site_versions
  for each row execute function tg_request_rebuild();

-- tick every minute; daily forced rebuild at 09:00 UTC (05:00 Nassau during daylight time)
select cron.schedule('rebuild-tick', '* * * * *', $$
  select net.http_post(url := current_setting('app.functions_url') || '/trigger-rebuild',
    headers := jsonb_build_object('Authorization', 'Bearer ' || current_setting('app.service_role_key'),
                                  'Content-Type', 'application/json'),
    body := '{"mode":"tick"}'::jsonb) $$);
select cron.schedule('rebuild-daily', '0 9 * * *', $$
  select net.http_post(url := current_setting('app.functions_url') || '/trigger-rebuild',
    headers := jsonb_build_object('Authorization', 'Bearer ' || current_setting('app.service_role_key'),
                                  'Content-Type', 'application/json'),
    body := '{"mode":"daily"}'::jsonb) $$);
```
`app.functions_url` and `app.service_role_key` are database settings configured per environment (`alter database postgres set …` in the environment setup runbook, not committed). Local dev: leave cron unscheduled unless `pnpm db:start` sets the settings, so local resets never call out.

## Handler
```ts
// POST { mode: 'tick' | 'daily' }  (service role JWT required: verify_jwt = true and role check)
const handler = async (request: Request, deps: RebuildDeps): Promise<Response> => {
  assertServiceRole(request);
  const { mode } = await parseJson(request);
  const due = mode === 'daily'
    ? await deps.markAllPending()                         // sets pending for every active school
    : await deps.claimDue(REBUILD_QUIET_PERIOD_MINUTES);  // pending and last_fired_at older than the quiet period, atomically
  if (due.length === 0) return json({ ok: true, fired: 0 });
  const status = await deps.callDeployHook();             // POST CF_DEPLOY_HOOK_URL
  await deps.recordFired(due, status);                    // pending=false, last_fired_at=now(), last_status
  return json({ ok: status < 400, fired: due.length, status });
};
```
`claimDue` is an RPC using `update … where pending and (last_fired_at is null or last_fired_at < now() - interval) returning school_id` so two overlapping ticks cannot both fire. `REBUILD_QUIET_PERIOD_MINUTES = 5` is a constant. A failed hook sets `pending = true` again so the next tick retries; after 5 consecutive failures the `health` function reports degraded (ticket 26).

## Tests
- **Deno:** `tick` with nothing pending fires nothing; pending + quiet period elapsed fires once; pending but fired 2 minutes ago fires nothing; two concurrent ticks fire once (fake `claimDue` atomicity); hook failure leaves `pending = true`; `daily` fires even with nothing pending; request without the service role is rejected
- **pgTAP (`0023_rebuild_state.test.sql`):** inserting a `site_versions` row sets `pending = true`; five inserts leave one row; no role except the service role can read or execute anything here; `claim_due` returns each school once
