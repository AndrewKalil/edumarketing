# Technical implementation

## Files (all under `apps/admin/src/`)
```
components/AnnouncementComposer/
  AnnouncementComposer.tsx          # Modal, two columns
  AnnouncementComposer.hooks.ts     # open/close, create-on-open, discard-if-empty
  AnnouncementComposer.types.ts
  ComposerAuthor/                   # school crest + name from data (also used by the feed preview)
  ComposerFields/                   # author row, headline, text
  ComposerPhoto/                    # ImageField: dropzone, photo, alt text
  ComposerAddBar/                   # photo, link, document, pin icon buttons (Tooltip each)
  ComposerExtras/                   # link field and AttachmentPicker, shown once opened or set
  ComposerSchedule/                 # Publish, Hide after, pin warning
  ComposerActions/                  # archive/restore, duplicate, delete icon buttons in the footer (was topbar)
  AttachmentPicker/                 # moved from pages/AnnouncementEditPage
  PostPreview/                      # toggle + PostPreviewFeed, PostPreviewHero, PostPreviewPhoto
  index.ts
```
- Preview is **presentational and shared in look only**: it mirrors the site's `PostCard` markup in admin tokens. Do not import site code.
- Reuse `AttachmentPicker` from `pages/AnnouncementEditPage/` (move to `components/` if the page is deleted).
- Photo upload: `useImageUpload`; alt text required before publish, drives `alt_pending` through media draft like the gallery does.
- Icon buttons in the add bar are `Tooltip`-wrapped `Button type="text"`, 44px targets.
- Colours only from tokens (`var(--color-*)`); the green avatar is the school crest from data, not a literal.
- Dates: Publish defaults to now; Hide after defaults to publish + `ANNOUNCEMENT_DEFAULT_EXPIRY_DAYS` (already in domain).

## Routes
- One nested route: `announcements` renders the list page, child `:announcementId` renders nothing and the page reads the param. `/announcements/new` creates the row and replaces itself with `/announcements/<id>`. `?filter=` is kept when opening and closing.
- `AnnouncementEditPage` and its `ShareCard` are deleted (the site link needs no admin card).
- The draft row is created with only `publishAt`; title, body and slug stay unset (backend 55 fills the slug).

## Commands
`npx eslint --fix <each new file>`, `pnpm --filter admin typecheck`.
