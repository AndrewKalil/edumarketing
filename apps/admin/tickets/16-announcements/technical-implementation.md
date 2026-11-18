# Ticket 16 — Technical implementation

## Table and fields
Table `announcements`. Field wiring (mode in brackets): `title` [blur], `slug` [blur], `body_md` [blur], `publish_at` [change], `expires_at` [change], `is_pinned` [change], `image_media_id` [confirm via ImageField], `link_url` [blur], `document_id` [confirm via document picker].

## Page structure (no logic in JSX; handlers `on…Handler`)
```
AnnouncementEditPage
  PageHeader (title, StatusBadge, VisibilitySentence, overflow: Archive/Restore/Duplicate/Delete)
  AnnouncementCard      (title, slug with preview, body via MdEditor)
  ScheduleCard          (publishAt, expiresAt with default note, pin + pinned warning)
  ExtrasCard            (ImageField 16:9, link URL + label preview, AttachmentPicker)
  ShareCard             (Facebook button / disabled reason / copy link)
```
`AnnouncementEditPage.hooks.ts` owns: row from overlay, field hooks (`useAutosaveField` ×N), derived status (`getAnnouncementStatus` from domain), visibility sentence (`getVisibilitySentence(status, dates, timezone)` in `~utils` using the catalogue), slug suggestion (`slugify` util + collision check against overlay rows).

## Create flow
"Post an announcement" → `useAutosaveRow().createRow("announcements", { title: "", slug: <temp>, body_md: "", publish_at: now })` → navigate to `/announcements/:id`. An announcement with an empty title is allowed in the draft; the review screen's validation reports it at publish.

## Archive / delete
Archive: `archiveRow` (op `archive`). Delete: only school admins, only on archived or draft-created rows ("Archive before deleting" text in the menu); confirmation dialog from §12.5; `deleteRow`.

## List
`useOverlayRows("announcements", liveRows)` → `getAnnouncementStatus` per row → filters (Current/Expired/Archived via URL query `?filter=`); sort pinned first then newest; relative "Updated … by …" from audit columns (live rows) or the latest pending change (draft rows).

## Tests
- Status derivation for every state, including draft-created and edited rows
- Slug auto-generation, manual edit stops auto, "Reset from title", collision hint
- Expiry help text and the 30-day default appears after setting a publish date; hand-set expiry unchanged when publish date moves
- Pinned warning appears only when another live pinned item exists
- Share button states (live / draft / scheduled / popup blocked → copy link)
- Archive/restore/duplicate/delete permission rules (editor cannot delete)
- Autosave: title blur creates a change; nothing live changes
- List filters in the URL; empty state copy
- axe; 390px layout
