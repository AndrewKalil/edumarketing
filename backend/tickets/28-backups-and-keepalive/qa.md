# Ticket 28 — QA checklist

- [ ] Running `backup-nightly` manually produces encrypted `.age` files and no plaintext `.sql`
- [ ] Decrypting with the private key yields a dump that restores into an empty local database
- [ ] The storage sync copies new objects, skips existing ones and writes a manifest
- [ ] The keep-alive workflow succeeds against staging and production
- [ ] **Restore drill done:** latest dump restored into a scratch project, `verify-counts.ts` passes, 5 random files open; the date is recorded in `restore.md`
- [x] `purge_undone_changes()` keeps recent and pending changes and deletes only old `undone`/`dropped` ones
- [x] `orphan_media()` lists only unreferenced media older than 7 days and ignores media in pending drafts
- [x] `authenticated` cannot execute either function
- [x] The `purge-messages` and `purge-undone` cron jobs exist (`select * from cron.job`)
- [ ] A pre-promotion backup runs from the promotion workflow
- [ ] `pnpm db:test` passes

## Notes from the build
- Checked against the local stack: both cron jobs scheduled; purge keeps a 29-day-old draft's undone change and pending changes, deletes a 31-day-old one; `orphan_media()` lists an 8-day-old unreferenced row, skips a 1-day-old one and one referenced by a pending draft change; `authenticated` and `anon` cannot execute `purge_undone_changes`, `orphan_media`, `record_platform_status`; `platform_health()` works for a platform admin and raises `FORBIDDEN` otherwise; `record-status.ts` writes a row with the service key; `verify-counts.ts` matches 49 tables; `backup.sh` dry run (with a stand-in `age`) leaves only `.age` files and refuses to run without its env.
- Not checked (need `age` installed, a GitHub remote, R2 and real projects): the workflow items, decrypt/restore, storage sync, restore drill.
- `pnpm db:test` skipped: tests are paused and `backend/supabase/tests/` does not exist.
