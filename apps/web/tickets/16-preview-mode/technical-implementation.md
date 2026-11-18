# Ticket 16 — Technical implementation

## Message protocol (`PreviewDataProvider.types.ts`)
```ts
export enum PreviewMessageType {
  Ready = "preview:ready",              // iframe → admin
  Auth = "preview:auth",                // admin → iframe   { accessToken, expiresAt }
  TokenExpired = "preview:token-expired", // iframe → admin
  Changed = "preview:changed",          // admin → iframe   (draft was autosaved)
}
```
All messages are validated by `parsePreviewMessage(data)` (shape check; anything else is ignored). The admin side is ticket `apps/admin/13-preview`.

## Service (`previewService.ts`)
```ts
export const fetchPreviewSnapshot = (input: FetchPreviewSnapshotInput): Promise<PreviewSnapshotResult> =>
  fetch(`${FUNCTIONS_URL}/preview-snapshot`, {
    method: "POST",
    headers: { Authorization: `Bearer ${input.accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({ schoolSlug: SCHOOL_SLUG, draftId: input.draftId, path: input.path,
                           sinceSeq: input.sinceSeq, sinceVersion: input.sinceVersion }),
  }).then(parsePreviewResponse);            // maps 401 → TokenExpired error, 403 → Forbidden error, others → typed failures
```

## Provider (state machine)
`WaitingForAdmin → Loading → Ready ⇄ Refreshing`, plus `Forbidden`, `TokenExpired`, `NoDraft`. It:
1. reads `draftId` and `path` from the URL
2. posts `Ready` to `window.parent` (`targetOrigin = ADMIN_ORIGIN`) and waits for `Auth`
3. fetches the snapshot; stores `{ snapshot, seq, siteVersion }`
4. on `Changed` or every 10 s: refetches with `sinceSeq/sinceVersion` (an `unchanged` result keeps state)
5. on `path` change (in-iframe navigation): refetches for the new page
6. on token expiry or 401: posts `TokenExpired`, waits for a new `Auth`, retries once

```tsx
const onMessageHandler = useCallback((event: MessageEvent) => {
  if (event.origin !== ADMIN_ORIGIN) return;
  const message = parsePreviewMessage(event.data);
  if (message?.type === PreviewMessageType.Auth) setToken(message.accessToken, message.expiresAt);
  if (message?.type === PreviewMessageType.Changed) void refetch();
}, [refetch]);
```
`usePageData(queryFn, selectFromSnapshot)` in `~hooks`: if `usePreviewData().isActive` it returns `selectFromSnapshot(snapshot)`; else it runs `queryFn` with react-query. Tickets 04–12 change only their hook bodies.

## Tests
- Waits for `Auth`; ignores messages from other origins and malformed payloads; never reads `localStorage` (assert no storage access)
- Renders the Home page from a snapshot with zero `public_api` calls (spy on the Supabase client)
- `Changed` triggers a refetch; `unchanged` keeps the DOM stable
- Poll uses `sinceSeq` (fake timers)
- In-iframe navigation refetches for the new path and keeps `draftId`
- 401 → posts `TokenExpired`, resumes after a new `Auth`; 403 → "You can't preview this draft."
- Direct open (no parent) shows the "Open previews from the admin" message and makes no request
- Preview route has `noindex`; the fixed bar shows only inside an iframe
