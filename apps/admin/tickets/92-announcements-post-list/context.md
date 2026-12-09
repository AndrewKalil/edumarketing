# Admin 92 — Announcements list as posts

## Parent
`tickets/62-announcements-feed/context.md`

## Why
The admin list should look like the thing it publishes, so staff see photos and text as families will.

## End state
- `/announcements` shows, in the sheet look: a **"What is the news, <school>?"** prompt bar (opens the composer, with a photo shortcut), filter chips (All, Live, Scheduled, Expired), then posts in a centred 680px column.
- Each post card matches the public card: crest + school name, date, chips (**Pinned**, **Live**, **Scheduled**, **Expired**, **Changed**, **New**, **Needs a photo description**), headline, text, photo or attachment row. Photo-only posts show only the photo.
- Edit and Archive/Restore are icon buttons visible on hover and focus (Delete for rows that exist only in the draft). Clicking the card opens the composer.
- Topbar keeps the count badge, "Saved to your draft" and the plus button (themed primary, icon-only, 8px).
- Empty state with prompt bar only. Works at 390px.

## Builds on
- `apps/admin/tickets/91-announcement-composer`
- `apps/admin/tickets/16-announcements` (overlay hook `useAnnouncementOverlay`, status badge)

## References
- Canvas board "4 · Admin: announcements as posts"
- `apps/admin/src/pages/AnnouncementsPage/`, `apps/admin/src/components/AnnouncementStatusBadge/`

## Built differently from the plan
- An **Archived** chip was added after Expired: without it an archived post could not be reached to Restore it.
- The photo shortcut in the prompt bar opens the same composer as the bar (no photo-first flow yet).
- The crest was split out of `ComposerAuthor` into `ComposerAuthorCrest` so the prompt bar and cards share it.
