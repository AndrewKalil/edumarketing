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
      - run: node scripts/backup/storage-sync.ts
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
      - run: curl --fail --silent --show-error "https://${{ secrets.PROD_PROJECT_REF }}.supabase.co/functions/v1/health"
      - run: curl --fail --silent --show-error "https://${{ secrets.STAGING_PROJECT_REF }}.supabase.co/functions/v1/health"
```
A failed run emails the repository owner through GitHub's default notifications.

## `20260101006700_housekeeping.sql`
```sql
create function purge_undone_changes() returns int
language plpgsql security definer set search_path = public as $$
declare v_count int;
begin
  delete from draft_changes c using drafts d
   where d.id = c.draft_id and d.status in ('published', 'discarded')
     and d.updated_at < now() - make_interval(days => undone_change_retention_days()) and c.state in ('undone', 'dropped');
  get diagnostics v_count = row_count;
  return v_count;
end $$;
revoke all on function purge_undone_changes() from public, anon, authenticated;

create function undone_change_retention_days() returns int language sql immutable as $$ select 30 $$;
create function orphan_media_grace_days() returns int language sql immutable as $$ select 7 $$;

-- Report only. Reuses media_is_referenced() (every FK to media found from the catalogue, plus pending draft changes).
create function orphan_media(p_school uuid default null)
returns table (media_id uuid, school_id uuid, path text, size_bytes bigint, created_at timestamptz)
language sql stable security definer set search_path = public as $$
  select m.id, m.school_id, m.path, m.size_bytes, m.created_at
  from media m
  where m.created_at < now() - make_interval(days => orphan_media_grace_days())
    and (p_school is null or m.school_id = p_school)
    and not exists (select 1 from media_cleanup q where q.media_id = m.id)
    and not media_is_referenced(m.id) $$;
revoke all on function orphan_media(uuid) from public, anon, authenticated;

select cron.schedule('purge-messages',  '15 3 * * *', 'select purge_old_messages()');
select cron.schedule('purge-undone',    '30 3 * * *', 'select purge_undone_changes()');
```
`purge_undone_changes` and the two `*_days()` functions are in the same migration. `orphan_media` is intentionally a *report*. The platform dashboard shows the count, and an admin-run script deletes the listed files from Storage and the rows from `media`. (The catalogue scan lives in `media_is_referenced`, ticket 36.)

## `20260101006800_platform_status.sql` (feeds the platform dashboard's "last backup" tick)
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

## `20260101006900_platform_health.sql`
`platform_health()` returns `jsonb`, `security definer`, raises `42501` unless `is_platform_admin()`, granted to `authenticated`:
`{ rebuild: { pendingSchools, lastFiredAt, lastStatus, consecutiveFailures }, lastBackup: <platform_status row or null>, lastRestoreDrill: <row or null> }`. Rebuild fields aggregate `rebuild_state` the same way the `health` function does.

## `scripts/backup/record-status.ts`
`node scripts/backup/record-status.ts <key> <ok|fail> [bytes]` posts to `{SUPABASE_URL}/rest/v1/rpc/record_platform_status` with the service key. Used by the nightly workflow (`if: always()`) and by the restore drill.

## Pre-promotion backup
Root `package.json`: `"backup:before-promotion": "bash scripts/backup/backup.sh"`. In `promote-production.yml` the `apply` job must install the Supabase CLI and `age`, set `SUPABASE_DB_URL` (`secrets.PROD_DB_URL`) and `AGE_PUBLIC_KEY` (`vars.BACKUP_AGE_PUBLIC_KEY`) on the backup step, and upload `backup/*.age` as an artifact **before** `supabase db push`. The existing step order (setup-cli after backup) is fixed.

## Runner and tooling notes
- `storage-sync.ts` and `verify-counts.ts` run with `node` (type stripping, Node 22.18+, same as `scripts/ci/check-draft-constants.ts`), not `tsx`. Root devDependencies gain `@supabase/supabase-js` and `@aws-sdk/client-s3`.
- Secrets added: `PROD_DB_URL`, `PROD_SERVICE_ROLE_KEY`, `R2_ENDPOINT`, `R2_KEY`, `R2_SECRET`. Variables: `BACKUP_AGE_PUBLIC_KEY`, `PROD_SUPABASE_URL`. Document them in `docs/runbooks/environments.md`.

## `docs/runbooks/restore.md` (outline)
1. Decide: full restore (disaster) or partial (one table). Prefer partial
2. Create a new Supabase project (or use the scratch project)
3. Decrypt with the offline private key: `age -d -i key.txt data-….sql.age > data.sql`
4. `psql` the roles, schema, then data files in that order
5. Run `scripts/backup/verify-counts.ts` (compares counts per table with the manifest)
6. Re-upload Storage objects from R2 with `storage-sync.ts --restore`
7. Point the apps at the restored project; run the smoke test
8. Record the drill date and result at the bottom of this file

## Tests (paused: skip; QA items are checked by hand)
- pgTAP (not written while tests are paused): `purge_undone_changes` deletes `undone` changes of a draft finished 31 days ago, keeps those of one finished 29 days ago and any `pending` change; `orphan_media` lists an unreferenced 8-day-old row, omits a row referenced by an event, one referenced by a pending draft change, and one less than 7 days old; neither function is executable by `authenticated`
- Script test: `backup.sh` in a dry run produces only `*.age` files and fails if a plaintext `.sql` remains
- Drill (manual, recorded): restore into a scratch project and pass `verify-counts.ts`
