# 77 — Photos merged into one PDF

## Summary
In Admin > Documents, when photos are dropped together (or with one PDF), staff are asked whether to **combine them into one Uniform guide PDF** or keep each file as its own document. Only a Uniform guide is ever combined; every other drop stays as it is.

## Why
The Uniform guide had two documents (`uniform_1`, `uniform_2`) while the site's "Full uniform guide (PDF)" link points at one document, so families only got half of it. Ticket 96 let staff upload photos, but each photo is its own document.

## Owner decisions
- Merging happens only for a **Uniform guide**. Photos stay photos for any other type (lunch menus, forms, ...), and the type is not known at drop time, so staff choose in a dialog before anything is created.
- Combine, photos only (two or more): one new Uniform guide PDF, one page per photo.
- Combine, one PDF + photos: the photos are added as pages **after** the PDF's own pages; the PDF's pages are not changed.
- PDF only, or one photo alone: no dialog; stored as is.

## Decisions taken here (change them if wrong)
- The dialog offers **Combine into a Uniform guide** or **Keep as separate files**. Combining sets the document type to Uniform guide; keeping separate leaves the type for the setup dialog, as before.
- A drop with a preset type (the Lunch page) never offers combining.
- Several PDFs together with photos: no dialog, every file stays its own document.
- Merging happens **in the admin, in the browser**, before upload. The stored file is the finished PDF; files stay immutable. No backend, no Edge Function, no site change.
- Photos are shrunk (longest side 1600px, JPEG) so the result fits the 10 MB document limit.
- Photo order is chosen in the same dialog (ticket 101).

## Scope
In: admin Documents drop zone (`DocumentUploadPanel`, used by the upload dialog and the empty Documents page); Replace in the setup dialog (`FileField`) is unchanged. Out: backend, the Sunland site and `packages/domain`; the Lunch page strip (`TermMenuStrip`, one photo, unchanged); editing or reordering pages of an already stored PDF; tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| partial: built, browser QA pending | Admin | combine photos into one PDF on drop | `apps/admin/tickets/100-combine-photos-into-pdf` |
| partial: built, browser QA pending | Admin | choose the page order of the photos | `apps/admin/tickets/101-photo-order-step` |

## Order
100 → 101. 100 is useful on its own (photos go in selection order).

## Builds on
`apps/admin/tickets/47-document-upload-modal`, `96-document-photo-upload`, `tickets/67-lunch-menu-photo`.
