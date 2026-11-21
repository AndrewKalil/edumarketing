# Ticket 49 — Technical implementation

## Services (`src/services/media`)

- Constants: `MEDIA_CLEANUP_PENDING_RPC = "media_cleanup_pending"`, `MEDIA_CLEANUP_FINISH_RPC = "finish_media_cleanup"`.
- `getPendingMediaCleanup(schoolId)` returns `{ mediaId, bucket, path }[]` (camelized with `executeQuery`).
- `removeStorageFiles(options)` calls `supabase.storage.from(bucket).remove(paths)` and throws on error.
- `finishMediaCleanup({ schoolId, mediaIds })` returns the number removed.
- Types in `media.types.ts` (`PendingMediaCleanup`, `RemoveStorageFilesOptions`, `FinishMediaCleanupOptions`).

## Hook `useMediaCleanup` (`src/hooks/useMediaCleanup`)

Returns `runMediaCleanup(): Promise<void>`: for the current school, `getPendingMediaCleanup`; stop when empty; group paths by bucket and `removeStorageFiles` each; `finishMediaCleanup`; then invalidate `DASHBOARD_QUERY_KEYS.storage(schoolId)`, `DOCUMENTS_QUERY_KEYS.all` and `MEDIA_QUERY_KEYS.all`. Any error is caught and ignored (the queue retries next time). Only runs when `usePermissions().can.publish()`.

## Wiring

- `useReviewActions.onPublishHandler`: after `invalidate()` on success, `void runMediaCleanup()`.
- `DocumentsPage.hooks.ts`: a `useEffect` that calls `runMediaCleanup` once when the school and permissions are known.

## Commands

`pnpm --filter admin exec tsc -p tsconfig.app.json --noEmit`, `npx eslint --fix <file>`.

## Tests

Paused project-wide.
