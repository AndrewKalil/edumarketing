# Admin ticket 49 — Media cleanup after publish

## Parent
`tickets/39-document-cleanup-and-lunch-menu/context.md`

## Why
Backend ticket 36 queues the files of deleted or replaced documents. A school admin's browser has to remove them from Storage and finish the job, so the storage meter really goes down.

## End state
- After a successful publish by a school admin, the admin app asks the database which files are queued, removes them from the `documents` and `images` buckets, then finishes the cleanup. The storage numbers and document lists refresh.
- The same cleanup also runs once when a school admin opens the Documents page, so anything left from an interrupted run (or published elsewhere) is picked up.
- It is silent when it works. If it fails, nothing is lost: the queue stays and the next run retries. A failure shows no error to the user.

## Builds on
Backend 36; `apps/admin/tickets/10-review-publish-screen`.

## References
- `apps/admin/src/pages/ReviewPage/hooks/useReviewActions.ts` (`onPublishHandler`)
- `apps/admin/src/services/media`

## As built
- `getPendingMediaCleanup`, `removeStorageFiles`, `finishMediaCleanup` in `src/services/media`; `useMediaCleanup` in `src/hooks`. It runs after a successful publish (`useReviewActions`) and once when an admin opens the Documents page.
- Not done: manual run against the app (delete, publish, watch the meter drop).
