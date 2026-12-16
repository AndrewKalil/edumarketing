# Restore from backup

Backups: `backup-nightly` (07:30 UTC) and `backup:before-promotion` produce `roles-`, `schema-` and `data-<timestamp>.sql.age` (encrypted with `age`) plus a Storage `manifest-<timestamp>.json`. Artifacts are kept 30 days; Storage objects are copied to R2. The private key is held offline by the owner.

A backup you have not restored is not a backup. Run the drill quarterly and after any major schema change.

## Steps
1. Decide: full restore (disaster) or partial (one table). Prefer partial.
2. Create a new Supabase project, or use a scratch one. The database must be empty, and its Postgres, Auth and Storage versions must be at least those of the backed-up project (older ones fail on unknown columns). Locally, copy `backend/supabase/.temp/{gotrue,postgres,storage}-version` and `storage-migration` into the scratch project first.
3. Download the artifact from the Actions run. Decrypt with the offline key: `age -d -i key.txt data-<ts>.sql.age > data.sql` (do the same for roles and schema; delete the plaintext afterwards).
4. Apply with `psql "$SCRATCH_DB_URL" -v ON_ERROR_STOP=1 -f` in this order: roles, schema, data, then `scripts/backup/after-restore.sql` (cron jobs, auth triggers and Storage policies are not in the dump). On a local stack connect as `supabase_admin`; on a hosted project, if roles fails on a `GRANT SET ON PARAMETER` line, delete that line.
5. Compare counts: `node scripts/backup/verify-counts.ts "$SOURCE_DB_URL" "$SCRATCH_DB_URL"`. It exits 1 on any difference.
6. Re-upload Storage objects from R2: `node scripts/backup/storage-sync.ts --restore backup/manifest-<ts>.json` with `SUPABASE_URL` and `SERVICE_ROLE_KEY` of the target project and the R2 variables.
7. Open 5 random files from `images` and `documents` in the target project.
8. Point the apps at the restored project and run `scripts/ci/smoke.sh`.
9. Record the drill date and result in the table below.

`scripts/backup/restore-drill.sh <backup-dir> <key-file> <scratch-url> <source-url>` runs steps 3–5 in one go and records `last_restore_drill` when `SUPABASE_URL` and `SERVICE_ROLE_KEY` are set.

## Housekeeping jobs (pg_cron)
| Job | Schedule (UTC) | Rule |
|---|---|---|
| `purge-messages` | 03:15 daily | messages older than 12 months |
| `purge-undone` | 03:30 daily | `undone`/`dropped` draft changes of drafts published or discarded more than 30 days ago |

`select * from orphan_media()` (service role / SQL editor) lists media nothing uses, older than 7 days. It deletes nothing.

## Drill log
| Date | Dump used | Result | Who |
|---|---|---|---|
| 2026-12-16 | `db-backup-49838919579` (staging) into a local scratch stack | Passed: 55 tables match; `after-restore.sql` applied. Storage files not covered (no R2 yet). | Claude |
