# Ticket 16 — Announcements screen

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The most-used screen: staff post news, schedule it, pin it, attach a document, and share it to Facebook. It is also the reference implementation of the **List + Edit** pattern on top of autosave; later screens copy its structure.

## What you will have at the end
- **List:** columns Title (+ Pinned badge), Status badge, Visible from → to, Updated; filters Current (default) / Expired / Archived; empty state
- **Edit** (autosaved): cards "Announcement" (title, address/slug, body Markdown), "When it shows" (show from, remove on, pin), "Extras" (photo, link, attachment), "Share" (Facebook)
- Visibility sentence, status badges, archive/restore/delete, duplicate
- The 30-day default expiry shown after publish date is set

## What this builds on
Tickets 03, 08–10, 14, 15; backend 08, 18, 19; `packages/domain` visibility and dates.

## Key concepts
**Status is derived** (design §10.1): Draft (item exists only in drafts), Live, Scheduled (future `publishAt`), Expired, Archived. List rows combine live rows and the overlay (`useOverlayRows`); an item that exists only as a draft `create` is "Draft", and an item with pending edits shows a small "Changed" dot.

**Expiry default.** Leaving "Remove automatically on" empty is allowed; the draft engine records `expires_at = publish_at + 30 days` and the form shows it with help text: "Optional. If left empty, this announcement expires 30 days after it's published." Editing "Show from" moves a defaulted expiry along with it; a hand-set expiry stays.

**Slug.** Auto-generated from the title until edited manually ("Reset from title" link); collisions show "This address is already used by another announcement. Try '…-2'." (checked against live + draft rows); the database uniqueness is the final guard.

**Pinned warning:** if another announcement is pinned and live, a note says this one will replace it on the home page while both are live.

**Share to Facebook** only for live announcements (published, not scheduled/expired), opens `https://www.facebook.com/sharer/sharer.php?u=…`; blocked popup → "Copy link" fallback. For items that are not live yet: disabled with "Publish first to share it."

**Differences from the PDF caused by drafts.** No Save draft / Publish buttons on the edit screen; the status bar shows autosave and **Review changes**. The "Publish" action in the old design is now the review screen.

## Affected files
`src/pages/{AnnouncementsPage,AnnouncementEditPage}/*` and subcomponents (`AnnouncementsTable`, `AnnouncementForm` cards), `src/services/announcements/*`, `src/hooks/useAnnouncementOverlay.ts`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.4, §11.5, §8.2, §8.3, §10, §13.2
- `sunland-design-pdfs/03_admin/08_announcements-list.pdf`, `09_announcement-edit.pdf`, `02_public-states/08`–`12`
- Backend `08-announcements-documents`

## As built
- Pages: `AnnouncementsPage` (list, filters in the URL) and `AnnouncementEditPage` with `AnnouncementCard`, `ScheduleCard`, `ExtrasCard` (+ `AttachmentPicker`), `ShareCard`, `AnnouncementActions`.
- `useAnnouncementOverlay` also mirrors the database rule that a defaulted expiry moves with "show from", so the form shows the date the site will use.
- "Attach a document" lets you pick an existing document or create one in the draft (`documents` row with type `announcement_attachment`, a name and the PDF), linked by `document_id`.
- Review screen: row titles ("Announcement: Sports day"), field labels, a media thumbnail renderer and a document-name renderer were added (`useLiveRowNames`, `ValueKind.Media`, `ValueKind.Reference`). Still missing: "Moved to position N" (no ordered content yet).
- Date pickers use the browser time zone, not the school time zone. Staff in another zone would enter times shifted.
- Facebook sharing opens the sharer with `WEB_URL/announcements/<slug>`; the public site does not exist yet, so the link is not testable end to end.
- Backend work this needed: `backend/tickets/34-publish-fold-create`.
