# Admin ticket 45 — Storage warning links

## Parent
`tickets/38-documents-redesign/context.md`

## Why
Design §12.4 says storage warnings send school admins to "Documents sorted by size". Today the dashboard storage item has its own 80% constant and the upload "storage full" error has no link. Both should lead to the Documents page with the meter's type filter and size sort applied, and share one set of thresholds.

## End state
- One source for the thresholds (`STORAGE_WARNING_PERCENT = 80`, `STORAGE_DANGER_PERCENT = 95`) from the `storage` service constants; the dashboard's `STORAGE_WARNING_RATIO` is removed.
- Dashboard "Needs attention" storage item (school admins) says "Storage is {n}% full" and links to `documents?sort=size`; it turns danger styling at 95%.
- `FileField` and `ImageField` "storage full" errors show a "Manage documents" link to `documents?sort=size` for school admins only; other roles keep the text "Ask your school admin to free up space."
- A shared `getDocumentsSortedBySizePath(schoolSlug)` helper builds the link (uses `generatePath` from `@kalortech/shared-logic`).

## Builds on
- `apps/admin/tickets/19-documents` (`sort=size` URL param, storage constants)
- `apps/admin/tickets/15-document-field-upload`, `14-image-field-upload`
- Dashboard ticket (`NeedsAttention`)

## References
- `apps/admin/src/pages/DashboardPage/NeedsAttention/NeedsAttention.constants.ts`
- `apps/admin/src/components/FileField/FileField.constants.ts`
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §12.4
