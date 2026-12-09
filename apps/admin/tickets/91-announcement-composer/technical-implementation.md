# Technical implementation

## Files (all under `apps/admin/src/`)
```
components/AnnouncementComposer/
  AnnouncementComposer.tsx          # Modal, two columns
  AnnouncementComposer.hooks.ts     # open/close, create-on-open, discard-if-empty
  AnnouncementComposer.types.ts
  ComposerFields/                   # author row, headline, text, schedule fields
  ComposerPhoto/                    # dropzone, photo, alt text
  ComposerAddBar/                   # photo, link, document, pin icon buttons (Tooltip each)
  PostPreview/                      # feed card + hero slide, toggle
  index.ts
```
- Preview is **presentational and shared in look only**: it mirrors the site's `PostCard` markup in admin tokens. Do not import site code.
- Reuse `AttachmentPicker` from `pages/AnnouncementEditPage/` (move to `components/` if the page is deleted).
- Photo upload: `useImageUpload`; alt text required before publish, drives `alt_pending` through media draft like the gallery does.
- Icon buttons in the add bar are `Tooltip`-wrapped `Button type="text"`, 44px targets.
- Colours only from tokens (`var(--color-*)`); the green avatar is the school crest from data, not a literal.
- Dates: Publish defaults to now; Hide after defaults to publish + `ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS` (already in domain).

## Routes
- `/announcements/new` and `/announcements/:id` both render the list page with the dialog open. Delete `AnnouncementEditPage` once nothing imports it.

## Commands
`npx eslint --fix <each new file>`, `pnpm --filter admin typecheck`.
