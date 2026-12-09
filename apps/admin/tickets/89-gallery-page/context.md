# Admin 89 — Gallery page

## Parent
`tickets/61-gallery/context.md`

## Why
Staff need to upload many photos, describe and categorise them, and choose the five shown on the home page.

## End state
- Sidebar item **Gallery** (content group) opens `/gallery`.
- The page, in the sheet look (ticket 88), has: a **Shown on home** strip with the pinned photos (drag to reorder), category chips and a year filter, and the photo grid.
- A dropzone takes many photos at once. Each uploads, becomes a draft photo with "Needs a description", and appears in the grid.
- A photo dialog edits alt text, focus point, title, caption, category, year (including "Every year") and taken-on date. Fields autosave; no Save button.
- A categories dialog creates, renames, reorders and archives categories.
- The star on a tile pins or unpins; it is disabled with a tooltip at 5 pins.
- Review & publish blocks photos that still need a description and says which.
- Works at 390px with no sideways scroll.

## Builds on
- `backend/tickets/54-gallery`, `packages/domain/tickets/24-gallery`
- `apps/admin/tickets/88-google-apps-restyle` (sheet, rows, chips, dialogs)
- `apps/admin/tickets/08-use-autosave-field`

## References
- `apps/admin/src/pages/AthleticsPage/` (list, dialog, hover tools)
- `apps/admin/src/components/ImageField/`, `apps/admin/src/hooks/useImageUpload/`
- `apps/admin/src/services/media/media.ts`
