# Admin 113 — Share an announcement to Facebook

## Parent
`tickets/56-tier-two-launch/context.md`

## Why
The Tier 2 proposal promises that "each announcement can be shared to the school's Facebook page in one step". Ticket 16 built this as `ShareCard` on the edit page. Commit `c0cebe8` (ticket 91, composer) removed it with that page and nothing replaced it.

## End state
- Every announcement card on `/announcements` has a **Share to Facebook** icon button, and the composer footer has the same button.
- It works only when the announcement is **Live**. Otherwise it is disabled with the tooltip "Publish first to share it."
- It opens Facebook's share window with the post's address on the school's own website. Staff choose the school page there.
- If the browser blocks the window, a message offers **Copy link**.

## Not included
Automatic posting through the Facebook API (Tier 3).

## Builds on
- `apps/admin/tickets/16-announcements` (removed code: `git show c0cebe8^:apps/admin/src/pages/AnnouncementEditPage/ShareCard/<file>`)
- `apps/admin/tickets/91-announcement-composer`, `92-announcements-post-list`
- `apps/sites/sunland/tickets/44-announcement-link-preview` (title, text and photo in the Facebook preview)

## References
- `sunland-website-project/docs/02_DECISIONS.md` D9
- `apps/admin/src/pages/AnnouncementsPage/PostCard/`, `apps/admin/src/components/AnnouncementComposer/`
