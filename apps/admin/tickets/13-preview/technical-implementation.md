# Ticket 13 — Technical implementation

## PreviewFrame
```tsx
export const PreviewFrame = (props: PreviewFrameProps) => {
  const { draftId, path, width } = props;
  const frameRef = useRef<HTMLIFrameElement>(null);
  const src = `${WEB_URL}/__preview?draftId=${encodeURIComponent(draftId)}&path=${encodeURIComponent(path)}`;

  const sendAuth = useCallback(async () => {
    const { data } = await supabase.auth.getSession();
    if (!data.session) return;
    frameRef.current?.contentWindow?.postMessage(
      { type: "preview:auth", accessToken: data.session.access_token, expiresAt: data.session.expires_at }, WEB_ORIGIN);
  }, []);

  const onMessageHandler = useCallback((event: MessageEvent) => {
    if (event.origin !== WEB_ORIGIN || event.source !== frameRef.current?.contentWindow) return;
    if (event.data?.type === "preview:ready" || event.data?.type === "preview:token-expired") void sendAuth();
  }, [sendAuth]);

  useEffect(() => { window.addEventListener("message", onMessageHandler); return () => window.removeEventListener("message", onMessageHandler); }, [onMessageHandler]);
  useDraftChanged(() => frameRef.current?.contentWindow?.postMessage({ type: "preview:changed" }, WEB_ORIGIN));   // after each saved change
  return <iframe ref={frameRef} src={src} title="Website preview" style={{ width }} />;
};
```
The `event.source` check ensures only **our** iframe can request credentials. `sandbox` attributes: `allow-scripts allow-same-origin allow-forms allow-popups` (no top navigation).

## Width switch
Sets the iframe width (390 / 768 / 1440) with `max-width: 100%`; when the viewport is narrower than the chosen width the frame is scaled with a CSS transform (a 1440 preview on a laptop scales down, never scrolls horizontally).

## URL state
`/s/:school/preview?draftId=…&page=/calendar&section=events&width=390`: all in the URL so a preview can be bookmarked (it still requires signing in). Opening it with no `draftId` previews the published state.

## Reasons an item is invisible (`getInvisibilityReason(row, kind, context)` in `~utils`, using domain rules)
Hidden, archived, scheduled (`publishAt` future), expired, past, student without consent, not in the current school year; each maps to the catalogue copy.

## Tests
- Replies to `preview:ready` and `preview:token-expired` with the current token; ignores requests from other origins or other windows
- Posts `preview:changed` after a saved change and not after a failed one
- URL ↔ state (width, page, draft) round trip; no `draftId` → published preview
- Reviewer mode: an admin opens another person's submitted draft by id
- Invisible-item messages for each reason
- Width switch sizes and scaling
- Playwright: edit an event title in the admin → the preview iframe shows it within 2 seconds while the public site still shows the old title
- Close returns to the screen where Preview was opened
