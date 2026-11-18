# Ticket 16 — Technical implementation

## `0016_messages.sql`

```sql
create table messages (
  id          uuid primary key default gen_random_uuid(),
  school_id   uuid not null references schools(id) on delete cascade,
  name        text not null check (trim(name) <> ''),
  email       text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone       text,
  topic       text not null,
  body        text not null check (char_length(body) between 1 and 5000),
  ip_hash     text,
  was_emailed boolean not null default false,
  read_at     timestamptz,
  created_at  timestamptz not null default now()
);
create index on messages (school_id, created_at desc);
alter table messages enable row level security;

create policy messages_read on messages for select to authenticated
  using (has_role(school_id, array['school_admin','editor']::member_role[]));
-- no insert/update/delete policies: service role inserts, RPCs below update

create function mark_message_read(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update messages set read_at = coalesce(read_at, now())
  where id = p_id and has_role(school_id, array['school_admin','editor']::member_role[]);
  if not found then raise exception 'Message not found' using errcode = 'P0002'; end if;
end $$;

create function mark_message_unread(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update messages set read_at = null
  where id = p_id and has_role(school_id, array['school_admin','editor']::member_role[]);
  if not found then raise exception 'Message not found' using errcode = 'P0002'; end if;
end $$;

create function delete_message(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  delete from messages where id = p_id and can_publish(school_id);
  if not found then raise exception 'Message not found' using errcode = 'P0002'; end if;
end $$;

create function message_retention_months() returns int language sql immutable as $$ select 12 $$;

create function purge_old_messages() returns int
language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  delete from messages where created_at < now() - make_interval(months => message_retention_months());
  get diagnostics v_count = row_count;
  return v_count;
end $$;
revoke all on function purge_old_messages() from public, anon, authenticated;   -- called by the service role only

grant execute on function mark_message_read(uuid), mark_message_unread(uuid), delete_message(uuid) to authenticated;
```
Unread count for the dashboard: `select count(*) from messages where read_at is null` (RLS-filtered), exposed through the admin service.

## Tests
- Authenticated insert denied for everyone; service role (superuser in tests) can insert
- `editor_a` reads A's messages; `lunch_a` reads none; `admin_b` reads none of A's
- `mark_message_read` sets `read_at` once (second call keeps the first timestamp); `lunch_a` cannot call it successfully
- `delete_message` works for `admin_a` only (editor cannot)
- `purge_old_messages()` removes a 13-month-old row and keeps an 11-month-old one; not executable by `authenticated`
- Invalid email and 5001-character body rejected
