-- Ticket 25-edge-trigger-rebuild. Debounced rebuild of the public site after a publish.
-- Everything here is service role only. Cron calls out only when the environment
-- sets app.functions_url and app.service_role_key, so a local reset never calls out.

create extension if not exists pg_cron;
create extension if not exists pg_net;

create table rebuild_state (
  school_id            uuid primary key references schools(id) on delete cascade,
  pending              boolean not null default false,
  requested_at         timestamptz,
  last_fired_at        timestamptz,
  last_status          int,
  consecutive_failures int not null default 0
);
alter table rebuild_state enable row level security; -- no policies: service role only

create function request_rebuild(p_school uuid) returns void
language sql security definer set search_path = public as $$
  insert into rebuild_state (school_id, pending, requested_at)
  values (p_school, true, now())
  on conflict (school_id) do update set pending = true, requested_at = now()
$$;

-- A plain trigger: no HTTP call inside a user transaction.
create function tg_request_rebuild() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform request_rebuild(new.school_id);
  return new;
end $$;

create trigger site_version_rebuild after insert on site_versions
  for each row execute function tg_request_rebuild();

-- Atomic claim: two overlapping ticks cannot both fire.
create function rebuild_claim_due(p_quiet_minutes int) returns setof uuid
language sql security definer set search_path = public as $$
  update rebuild_state
  set pending = false, last_fired_at = now()
  where pending
    and (last_fired_at is null or last_fired_at < now() - make_interval(mins => p_quiet_minutes))
  returning school_id
$$;

-- Daily rebuild: every active school, regardless of pending or the quiet period.
create function rebuild_claim_all() returns setof uuid
language sql security definer set search_path = public as $$
  insert into rebuild_state (school_id, pending, requested_at, last_fired_at)
  select id, false, now(), now() from schools where is_active
  on conflict (school_id) do update set pending = false, last_fired_at = now()
  returning school_id
$$;

-- A failure re-opens the request and clears last_fired_at so the next tick retries.
create function rebuild_record_result(p_schools uuid[], p_status int) returns void
language sql security definer set search_path = public as $$
  update rebuild_state
  set last_status = p_status,
      pending = case when p_status < 400 then pending else true end,
      last_fired_at = case when p_status < 400 then last_fired_at else null end,
      consecutive_failures = case when p_status < 400 then 0 else consecutive_failures + 1 end
  where school_id = any(p_schools)
$$;

create function call_trigger_rebuild(p_mode text) returns void
language plpgsql security definer set search_path = public as $$
declare
  v_url text := current_setting('app.functions_url', true);
  v_key text := current_setting('app.service_role_key', true);
begin
  if coalesce(v_url, '') = '' or coalesce(v_key, '') = '' then
    return;
  end if;
  perform net.http_post(
    url := v_url || '/trigger-rebuild',
    headers := jsonb_build_object(
      'Authorization', 'Bearer ' || v_key,
      'Content-Type', 'application/json'
    ),
    body := jsonb_build_object('mode', p_mode)
  );
end $$;

revoke all on function
  request_rebuild(uuid), tg_request_rebuild(), rebuild_claim_due(int), rebuild_claim_all(),
  rebuild_record_result(uuid[], int), call_trigger_rebuild(text)
  from public, anon, authenticated;

-- Tick every minute; daily forced rebuild at 09:00 UTC (05:00 Nassau in daylight time).
select cron.schedule('rebuild-tick', '* * * * *', $$select call_trigger_rebuild('tick')$$);
select cron.schedule('rebuild-daily', '0 9 * * *', $$select call_trigger_rebuild('daily')$$);
