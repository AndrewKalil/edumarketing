# Admin 101 — Choose the page order of the photos

## Parent
`tickets/77-photos-to-pdf/context.md`

## Why
Ticket 100 puts photos in the order the computer hands them over, which is often not the order staff want (file names such as IMG_2041 give no hint).

## End state
- When a drop holds 2+ photos, or one PDF and photos, and the screen has no preset type, a dialog "Make a uniform guide PDF?" opens **before** anything is created or uploaded.
- It explains that only a Uniform guide is combined. It shows the PDF first, if any, as a fixed row ("Your PDF's pages"), then one card per photo with a thumbnail and file name. Cards drag to reorder, have up and down buttons for keyboard use, and can be removed.
- **Combine into a Uniform guide** runs the ticket 100 merge in the chosen order and creates one document of type Uniform guide. It needs at least 2 photos with no PDF, or 1 photo with a PDF.
- **Keep as separate files** creates one document per remaining file, as before the merge existed (type left for the setup dialog).
- **Cancel** drops everything; nothing was created.
- A drop that is not a candidate (PDFs only, one photo, several PDFs with photos, a preset type) skips the dialog.
- Thumbnails are local previews; they are released when the dialog closes.

## Builds on
`apps/admin/tickets/100-combine-photos-into-pdf`

## References
- `apps/admin/src/components/DocumentUploadPanel/`
- `@kalortech/shared-components` `DragSortCardList` (check its props first; use it if it fits)
