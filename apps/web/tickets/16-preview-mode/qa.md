# Ticket 16 — QA checklist

- [ ] Opening `/__preview?draftId=…` directly (not inside the admin) shows "Open previews from the admin." and makes no network calls
- [ ] Inside the admin iframe, every public page renders from the snapshot with no `public_api` requests
- [ ] The access token never appears in the URL, `localStorage`, `sessionStorage` or cookies
- [ ] A message from another origin is ignored
- [ ] Editing a field in the admin updates the preview within about a second, without reloading
- [ ] With no edits, the 10-second poll shows `unchanged` responses and no flicker
- [ ] Clicking a link inside the preview opens the other page, still in preview, still with the draft applied
- [ ] After the token expires (use a short-lived test session) the preview recovers without user action
- [ ] Another editor's draft shows "You can't preview this draft."
- [ ] `#events`-style hashes scroll to the section
- [ ] `sitemap.xml` does not list `/__preview`; the page has `noindex,nofollow`
- [ ] Phone, tablet and desktop widths (set by the admin) lay out correctly
