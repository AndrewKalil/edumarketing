# Ticket 36 — QA checklist

- [ ] Deleting an archived document and publishing queues its file in `media_cleanup`
- [ ] Replacing a document file and publishing queues the old file
- [ ] `media_cleanup_pending` returns the queued file for a school admin and fails with FORBIDDEN for an editor
- [ ] A file shared by a duplicated document is dropped from the queue, not removed
- [ ] A file named in a pending change of an open draft is dropped from the queue
- [ ] After the client removes the Storage file and calls `finish_media_cleanup`, the `media` row is gone and `school_storage_usage` drops by its size
