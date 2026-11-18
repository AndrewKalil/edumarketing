# Ticket 28 — Technical implementation

## `backup-nightly.yml`
```yaml
on: { schedule: [{ cron: '30 7 * * *' }], workflow_dispatch: {} }
jobs:
  backup:
    runs-on: ubuntu-latest
    environment: production-backup
    steps:
      - uses: actions/checkout@v4
      - uses: supabase/setup-cli@v1
      - run: bash scripts/backup/backup.sh
        env:
          SUPABASE_DB_URL: ${{ secrets.PROD_DB_URL }}            # pooled connection string, read-only role preferred
          AGE_PUBLIC_KEY: ${{ vars.BACKUP_AGE_PUBLIC_KEY }}
      - run: pnpm tsx scripts/backup/storage-sync.ts
        env: { SUPABASE_URL: ${{ vars.PROD_SUPABASE_URL }}, SERVICE_ROLE_KEY: ${{ secrets.PROD_SERVICE_ROLE_KEY }},
               R2_ENDPOINT: ${{ secrets.R2_ENDPOINT }}, R2_KEY: ${{ secrets.R2_KEY }}, R2_SECRET: ${{ secrets.R2_SECRET }} }
      - uses: actions/upload-artifact@v4
        with: { name: db-backup-${{ github.run_id }}, path: backup/*.age, retention-days: 30 }
```

## `scripts/backup/backup.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail
mkdir -p backup
ts=$(date -u +%Y%m%dT%H%M%SZ)
supabase db dump --db-url "$SUPABASE_DB_URL" -f "backup/schema-$ts.sql"
supabase db dump --db-url "$SUPABASE_DB_URL" --data-only --use-copy -f "backup/data-$ts.sql"
supabase db dump --db-url "$SUPABASE_DB_URL" --role-only -f "backup/roles-$ts.sql"
for f in backup/*-"$ts".sql; do age -r "$AGE_PUBLIC_KEY" -o "$f.age" "$f" && rm "$f"; done
```
No unencrypted dump is ever written to an artifact. The script fails if a `.sql` file remains in `backup/`.

## `storage-sync.ts`
Lists every object in the `images` and `documents` buckets (paginated), copies objects that are not already in R2 (key = bucket/path), and writes a manifest `manifest-$ts.json` (path, size, etag). Existing objects are never overwritten; deletions in Supabase are **not** propagated (R2 keeps them for 30 days via a lifecycle rule).

## `keepalive.yml`
```yaml
on: { schedule: [{ cron: '0 12 */3 * *' }], workflow_dispatch: {} }
jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - run: curl --fail --silent --show-error "${{ vars.PROD_FUNCTIONS_URL }}/health"
      - run: curl --fail --silent --show-error "${{ vars.STAGING_FUNCTIONS_URL }}/health"
```
A failed run emails the repository owner through GitHub's default notifications.

## `0024_housekeeping.sql`
```sql
create function purge_undone_changes() returns int
language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  delete from draft_changes c using drafts d
   where d.id = c.draft_id and d.status in ('published', 'discarded')
     and d.updated_at < now() - interval '30 days' and c.state in ('undone', 'dropped');
  get diagnostics v_count = row_count;
  return v_count;
end $$;
revoke all on function purge_undone_changes() from public, anon, authenticated;

create function orphan_media(p_school uuid default null)
returns table (media_id uuid, school_id uuid, path text, size_bytes bigint, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare r record; v_sql text := 'select m.id, m.school_id, m.path, m.size_bytes, m.created_at from media m
  where m.created_at < now() - interval ''7 days'' and ($1 is null or m.school_id = $1)
    and not exists (select 1 from draft_changes c where c.state = ''pending'' and c.new_value::text like ''%'' || m.id::text || ''%'')';
begin
  -- every foreign key that points at media(id), discovered from the catalog so new tables are covered automatically
  for r in select conrelid::regclass as tbl, a.attname as col
           from pg_constraint k join pg_attribute a on a.attrelid = k.conrelid and a.attnum = k.conkey[1]
           where k.confrelid = 'media'::regclass and k.contype = 'f' loop
    v_sql := v_sql || format(' and not exists (select 1 from %s t where t.%I = m.id)', r.tbl, r.col);
  end loop;
  return query execute v_sql using p_school;
end $$;
revoke all on function orphan_media(uuid) from public, anon, authenticated;

select cron.schedule('purge-messages',  '15 3 * * *', 'select purge_old_messages()');
select cron.schedule('purge-undone',    '30 3 * * *', 'select purge_undone_changes()');
```
`orphan_media` is intentionally a *report*. The platform dashboard shows the count, and an admin-run script deletes the listed files from Storage and the rows from `media`. (The catalog-driven scan is the one place dynamic SQL reads `pg_constraint`; it is read-only and covered by a test.)

## `platform_status` (feeds the platform dashboard's "last backup" tick)
```sql
create table platform_status (
  key         text primary key,                      -- 'last_backup', 'last_restore_drill'
  value       jsonb not null,                        -- { "ok": true, "bytes": 123456 }
  updated_at  timestamptz not null default now()
);
alter table platform_status enable row level security;     -- no policies: service role writes, platform_health() reads

create function record_platform_status(p_key text, p_value jsonb) returns void
language sql security definer set search_path = public as $$
  insert into platform_status (key, value, updated_at) values (p_key, p_value, now())
  on conflict (key) do update set value = excluded.value, updated_at = now() $$;
revoke all on function record_platform_status(text, jsonb) from public, anon, authenticated;   -- service role only
```
The nightly backup workflow ends with a step that calls `record_platform_status('last_backup', ...)` through PostgREST with the service key (success or failure, so a failed backup shows red). The restore drill records `last_restore_drill` the same way.

## `docs/runbooks/restore.md` (outline)
1. Decide: full restore (disaster) or partial (one table). Prefer partial
2. Create a new Supabase project (or use the scratch project)
3. Decrypt with the offline private key: `age -d -i key.txt data-….sql.age > data.sql`
4. `psql` the roles, schema, then data files in that order
5. Run `scripts/backup/verify-counts.ts` (compares counts per table with the manifest)
6. Re-upload Storage objects from R2 with `storage-sync.ts --restore`
7. Point the apps at the restored project; run the smoke test
8. Record the drill date and result at the bottom of this file

## Tests
- pgTAP: `purge_undone_changes` deletes `undone` changes of a draft finished 31 days ago, keeps those of one finished 29 days ago and any `pending` change; `orphan_media` lists an unreferenced 8-day-old row, omits a row referenced by an event, one referenced by a pending draft change, and one less than 7 days old; neither function is executable by `authenticated`
- Script test: `backup.sh` in a dry run produces only `*.age` files and fails if a plaintext `.sql` remains
- Drill (manual, recorded): restore into a scratch project and pass `verify-counts.ts`
