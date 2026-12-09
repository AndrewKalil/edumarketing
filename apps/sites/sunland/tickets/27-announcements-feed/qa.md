# QA

- [ ] `/announcements` shows posts in one column, pinned first then newest.
- [ ] A text and photo post, a text-only post, a photo-only post and an attachment post each render correctly (seed has all four).
- [ ] The photo-only post shows no headline, text or empty gap.
- [ ] The first 10 posts are in the built HTML; scrolling reveals the next batch with no network request.
- [ ] **Show older announcements** reveals the next batch by keyboard; it hides when all are shown.
- [ ] Copy link copies the `/announcements/:slug` URL and shows "Link copied".
- [ ] Share opens the system sheet where supported; elsewhere it copies.
- [ ] `/announcements/:slug` shows the same card with a back link; a headline-less post has "Announcement from <date>" as title.
- [ ] An expired or unknown slug still shows the gone/not-found page.
- [ ] `?page=2` no longer matters and does not error.
- [ ] No announcements: empty note.
- [ ] 390px: no sideways scroll; photos fill the card width.
