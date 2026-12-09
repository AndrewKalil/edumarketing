# QA

- [ ] `pnpm -r typecheck` passes after the type changes, with no cast added in either app.
- [ ] `ANNOUNCEMENT_HERO_LIMIT` is 6 and exported from the package root.
- [ ] `isAnnouncementPostValid` is false for blank title, blank body and no image; true for each alone.
- [ ] `getAnnouncementPostKind` returns the three kinds for the three combinations.
- [ ] `getHeroAnnouncements` returns at most 6, pinned first, newest first, and drops scheduled, expired and archived posts.
