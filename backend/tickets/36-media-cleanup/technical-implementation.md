# Ticket 36 — Technical implementation

File: `backend/supabase/migrations/20260101002800_media_cleanup.sql` (one concern, never edited after merge).

```sql
create table media_cleanup (
  media_id  uuid primary key references media(id) on delete cascade,
  school_id uuid not null references schools(id) on delete cascade,
  queued_at timestamptz not null default now()
);
alter table media_cleanup enable row level security;   -- no policies
```

`media_is_referenced(p_media uuid) returns boolean` (plpgsql, security definer, `search_path = public`): loops over `pg_constraint` where `contype = 'f'` and `confrelid = 'public.media'::regclass` (skipping `media_cleanup`), runs `select exists (select 1 from <table> where <column> = $1)` for each, then checks `draft_changes` joined to `drafts` (status in `open`, `submitted`, `conflicted`; change state in `pending`, `conflicted`) for `new_value::text like '%' || p_media || '%'`.

`queue_document_media_cleanup()` trigger function (security definer): on delete queue `old.file_media_id`; on update where `file_media_id` changed queue the old value; `on conflict do nothing`. Trigger `documents_media_cleanup` after delete or update of `file_media_id` on `documents`, for each row.

`media_cleanup_pending(p_school uuid)` returns `table (media_id uuid, bucket media_bucket, path text)`: `can_publish` or raise `FORBIDDEN` (42501); delete queue rows of the school where `media_is_referenced`; return the rest joined to `media`.

`finish_media_cleanup(p_school uuid, p_media uuid[]) returns int`: `can_publish` or `FORBIDDEN`; `delete from media using media_cleanup` for the school's queued ids in `p_media` that are not referenced; the queue row goes with it (`on delete cascade`); return the count.

Grants: `revoke all ... from public; grant execute ... to authenticated` for the two RPCs. `media_is_referenced` is not granted.

## Commands

`supabase migration up` (does not wipe local data), then `pnpm db:types`.

## Tests

Paused project-wide.
