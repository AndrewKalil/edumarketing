-- Ticket 28-backups-and-keepalive. Last backup / restore drill, written by CI with the service key.

create table platform_status (
  key        text primary key,        -- 'last_backup', 'last_restore_drill'
  value      jsonb not null,          -- { "ok": true, "bytes": 123456 }
  updated_at timestamptz not null default now()
);
-- No policies: the service role writes, platform_health() reads.
alter table platform_status enable row level security;

create function record_platform_status(p_key text, p_value jsonb) returns void
language sql security definer set search_path = public as $$
  insert into platform_status (key, value, updated_at) values (p_key, p_value, now())
  on conflict (key) do update set value = excluded.value, updated_at = now() $$;
revoke all on function record_platform_status(text, jsonb) from public, anon, authenticated;
