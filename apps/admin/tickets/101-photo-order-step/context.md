# Admin 101 — Choose the page order of the photos

## Parent
`tickets/77-photos-to-pdf/context.md`

## Why
Ticket 100 puts photos in the order the computer hands them over, which is often not the order staff want (file names such as IMG_2041 give no hint).

## End state
- When a drop will be combined (2+ photos, or a PDF and photos), a dialog "Put the pages in order" opens **before** anything is created or uploaded.
- It shows the PDF first, if there is one, as a fixed row ("Your PDF's pages"), then one card per photo with a thumbnail and file name. Cards drag to reorder and have up and down buttons for keyboard use. A card can be removed. At least 2 pages must remain when there is no PDF; with a PDF, at least 1 photo.
- "Combine and upload" runs the ticket 100 flow in the chosen order; "Cancel" drops everything (nothing was created).
- A drop that is not combined (PDFs only, or one photo) skips the dialog.
- Thumbnails are local previews of the selected files; they are released when the dialog closes.

## Builds on
`apps/admin/tickets/100-combine-photos-into-pdf`

## References
- `apps/admin/src/components/DocumentUploadPanel/`
- `@kalortech/shared-components` `DragSortCardList` (check its props first; use it if it fits)
