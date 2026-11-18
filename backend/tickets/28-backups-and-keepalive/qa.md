# Ticket 28 — QA checklist

- [ ] Running `backup-nightly` manually produces encrypted `.age` files and no plaintext `.sql`
- [ ] Decrypting with the private key yields a dump that restores into an empty local database
- [ ] The storage sync copies new objects, skips existing ones and writes a manifest
- [ ] The keep-alive workflow succeeds against staging and production
- [ ] **Restore drill done:** latest dump restored into a scratch project, `verify-counts.ts` passes, 5 random files open; the date is recorded in `restore.md`
- [ ] `purge_undone_changes()` keeps recent and pending changes and deletes only old `undone`/`dropped` ones
- [ ] `orphan_media()` lists only unreferenced media older than 7 days and ignores media in pending drafts
- [ ] `authenticated` cannot execute either function
- [ ] The `purge-messages` and `purge-undone` cron jobs exist (`select * from cron.job`)
- [ ] A pre-promotion backup runs from the promotion workflow
- [ ] `pnpm db:test` passes
