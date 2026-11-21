# Backend ticket 36 — Media cleanup

## Parent
`tickets/39-document-cleanup-and-lunch-menu/context.md`

## Why
`publish_changes` deletes a `documents` row but the PDF stays in Storage and in `media`, so storage never shrinks. The same happens when a document's file is replaced. SQL cannot remove the file itself (Supabase blocks direct deletes on `storage.objects`; files go through the Storage API), so the database queues what to clean and a school admin's client does the Storage step.

## What you will have at the end
Migration `20260101002800_media_cleanup.sql`:
- Table `media_cleanup` (the queue; no policies, only the functions below touch it)
- `media_is_referenced(media)`: true when any foreign key to `media`, or a pending change of an open draft, still points at it
- Trigger on `documents` (after delete, or after `file_media_id` changes) that queues the old media
- `media_cleanup_pending(school)`: school admins; drops queue rows that are in use again, returns `{ media_id, bucket, path }` still to clean
- `finish_media_cleanup(school, media_ids)`: school admins; deletes the `media` rows that are still unreferenced and returns how many

## What this builds on
Backend 06 (media), 08 (documents), 13 (publish), 20 (storage).

## Key concepts
**Order matters.** The client first removes the files with the Storage API (the existing admin-only delete policy allows it), then calls `finish_media_cleanup`. If the client stops in between, the queue rows stay and the next run finishes the job; removing a file that is already gone is harmless.

**Shared files.** Duplicating a document points two rows at one media row. Deleting one queues the media, but `media_is_referenced` is true, so it is dropped from the queue instead of removed.

**Open drafts.** A media id mentioned in a pending change of an open, submitted or conflicted draft counts as in use.

## References
- `backend/supabase/migrations/20260101000500_media.sql`, `20260101001800_storage.sql`, `20260101001300_draft_publish.sql`

## As built
- Migration `20260101002800_media_cleanup.sql` applied to the local database and `backend/types/database.types.ts` regenerated (only additions).
- Checked in a rolled-back transaction: a deleted document and a replaced file are queued; a file shared by two documents is dropped from the queue; `finish_media_cleanup` deletes the media rows and the storage usage drops.
- The local database is missing the older `events_link_document` migration: two migrations share the version `20260101002100`, so `supabase migration up` fails on the second. This was already the case and is not part of this ticket; the new migration was applied with psql and recorded by hand.
- Not done: pgTAP tests (paused).

## Follow-up: rows created and deleted in the same draft
- Removing a document that only exists in your draft (Remove this upload, or Delete on a new document) records a `delete` change. `publish_changes` applies a delete only to an archived row, so publishing such a draft failed with "no longer exists" and nothing was ever freed.
- Migration `20260101002900_publish_skip_discarded_rows.sql` replaces `publish_changes`: when a row has both a create and a delete in the published selection, all of its changes are skipped, and for documents the files named in its create and `file_media_id` updates are queued in `media_cleanup`.
- Checked on the local draft that was blocked (rolled back): the dry run went from several errors to `ok: true`; a full publish queued 7 files and storage usage dropped from about 14.3 MB to 6.1 MB.
- The storage meter only changes after a publish. Deleting is a draft change until then.
