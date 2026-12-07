# Restore from backup

Backups: `backup-nightly` (07:30 UTC) and `backup:before-promotion` produce `roles-`, `schema-` and `data-<timestamp>.sql.age` (encrypted with `age`) plus a Storage `manifest-<timestamp>.json`. Artifacts are kept 30 days; Storage objects are copied to R2. The private key is held offline by the owner.

A backup you have not restored is not a backup. Run the drill quarterly and after any major schema change.

## Steps
1. Decide: full restore (disaster) or partial (one table). Prefer partial.
2. Create a new Supabase project, or use the scratch project. The database must be empty.
3. Download the artifact from the Actions run. Decrypt with the offline key: `age -d -i key.txt data-<ts>.sql.age > data.sql` (do the same for roles and schema; delete the plaintext afterwards).
4. Apply with `psql "$SCRATCH_DB_URL" -v ON_ERROR_STOP=1 -f` in this order: roles, schema, data.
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
| _none yet_ | | | |
