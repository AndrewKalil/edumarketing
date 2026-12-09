# Admin 91 — Announcement post composer

## Parent
`tickets/62-announcements-feed/context.md`

## Why
Staff should write an announcement the way they write a post: pick a photo, type, see how it looks. The current edit page with four cards (`AnnouncementCard`, `ScheduleCard`, `ExtrasCard`, `ShareCard`) feels like a form.

## End state
- "New announcement" and "Edit" open a **dialog** (`--radius-dialog`, 22px title) with two columns (stacked below 768px):
  - Left: author row (school crest + name, from data), optional headline, "What is the news?" textarea, photo area (dropzone, then photo with remove button and alt-text field), an "Add to your post" bar (photo, link, document, pin), Publish and Hide-after fields, footer "Changes save to your draft as you type." and **Done**.
  - Right: **As families will see it** preview with a Feed / Home hero toggle. Feed shows the post card; Home hero shows the slide. Photo-only and text-only render as they will publicly.
- Opening "New" creates the draft row right away (autosave needs a row); closing an empty untouched row removes it. Row is valid only when headline, text or photo exists (domain 25); Review & publish names invalid or alt-less posts.
- Fields autosave through `useAutosaveField`. No Save button.
- Slug is no longer shown or typed; backend generates it.
- The old edit page route redirects to the list and opens the dialog for that id.
- Lock state, read-only mode and mobile (390px, no sideways scroll) behave as on other pages.

## Builds on
- `backend/tickets/55-announcement-posts`, `packages/domain/tickets/25-announcement-posts`
- `apps/admin/tickets/08-use-autosave-field`, `apps/admin/tickets/88-google-apps-restyle`
- `apps/admin/tickets/47-document-upload-modal` (dialog with autosave, no Save)

## References
- Canvas board "3 · Admin: post composer"
- `apps/admin/src/pages/AnnouncementEditPage/` (fields and attachment picker to reuse)
- `apps/admin/src/components/ImageField/`, `apps/admin/src/hooks/useImageUpload/`
