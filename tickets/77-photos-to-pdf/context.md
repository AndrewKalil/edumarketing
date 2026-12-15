# 77 — Photos merged into one PDF

## Summary
In Admin > Documents, photos dropped together (or with a PDF) become **one PDF**, so a family downloads a single file. A PDF dropped alone stays exactly as it is.

## Why
The Uniform guide had two documents (`uniform_1`, `uniform_2`) while the site's "Full uniform guide (PDF)" link points at one document, so families only got half of it. Ticket 96 let staff upload photos, but each photo is its own document.

## Owner decisions
- Photos only (two or more): merged into one new PDF, one page per photo.
- One PDF + photos: the photos are added as pages **after** the PDF's own pages; the PDF's pages are not changed.
- PDF only: stored as is. Several PDFs dropped together stay separate documents, as today.

## Decisions taken here (change them if wrong)
- **One photo alone stays a photo** (not turned into a PDF). Ticket 67 shows a Lunch menu photo on the site as a picture, and the type is chosen after the drop, so a lone photo must stay one.
- **Several PDFs together with photos is refused** ("Add photos to one PDF at a time."): it is unclear which PDF they belong to.
- Merging happens **in the admin, in the browser**, before upload. The stored file is the finished PDF; files stay immutable. No backend, no Edge Function, no site change.
- Photos are shrunk (longest side 1600px, JPEG) so the result fits the 10 MB document limit.
- Photo order is the order of selection; the order step is a separate, later child (101).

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
