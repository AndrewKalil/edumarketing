# Ticket 39 — Real document deletion and the lunch term menu

## Summary

1. **Deleting a document should free its storage.** Today publishing a deleted document removes the `documents` row but leaves the PDF in Storage and its `media` row, so the storage meter never goes down. Replacing a document's file has the same leak (the old file stays).
2. **Upload the term lunch menu from the Lunch page.** A person on the Lunch page can upload a PDF as a lunch menu document; it is a normal `documents` row of type `lunch_menu` and shows on the Documents page.

## Goals

- When a delete or a file replacement is published, the old file is removed from Storage and its `media` row is deleted, so `school_storage_usage` drops.
- Nothing still in use is ever removed: a duplicated document that shares the file, or a file another open draft points at, stays.
- The Lunch page has an upload button for the term menu; the result opens the same setup modal and appears on the Documents page under "Lunch menus".

## Scope

In scope: backend cleanup queue and RPCs, the admin call that runs the cleanup after publish, the Lunch page upload.

Out of scope:
- Cleaning up files that were never attached to a document (abandoned uploads) and photos of other content types; the queue is fed by documents only for now.
- Showing the term menu on the public site.
- Tests (paused project-wide).

## Children

| Ticket | Folder | Description |
|---|---|---|
| 36-media-cleanup | `backend/tickets/36-media-cleanup` | Cleanup queue, trigger on documents, `media_cleanup_pending` and `finish_media_cleanup` RPCs |
| 49-media-cleanup-after-publish | `apps/admin/tickets/49-media-cleanup-after-publish` | The admin removes the files from Storage and finishes the cleanup after a publish, and when an admin opens Documents |
| 50-lunch-term-menu | `apps/admin/tickets/50-lunch-term-menu` | Upload button and term menu strip on the Lunch page, shared upload flow |
