# QA

- [x] Sidebar shows Gallery for an editor and for a school admin; a coach does not see it.
- [x] Dropping 10 photos at once (tested with 5: 3 at a time, all tagged "Needs a description") uploads them (about 3 at a time) and shows 10 tiles tagged "Needs a description".
- [x] A 6 MB file and a PDF are rejected (PDF rejected and the others uploaded; 6 MB not tried) with a clear message; the other files still upload.
- [ ] A storage-full error shows the storage message and keeps the already uploaded photos. (Not reproducible locally.)
- [x] Opening a tile shows the dialog; typing alt text autosaves and removes the "Needs a description" tag.
- [x] Marking a photo decorative also removes the tag.
- [x] Category, year (including "Every year"), title, caption and taken-on date autosave on blur or pick.
- [x] New photos get the current year and the active category chip.
- [x] The star pins a photo and it appears in "Shown on home" at the end.
- [x] With 5 pinned, the star on other photos is disabled and the tooltip says why.
- [x] Dragging in "Shown on home" reorders and the order survives a reload.
- [x] Unpinning removes the photo from the strip without deleting it.
- [x] Category chips filter the grid; "All" clears the filter; the URL keeps `?category`.
- [x] The year filter shows Current year, Every year only and past years.
- [x] The categories dialog adds, renames, reorders and archives; an archived category's photos show as uncategorised.
- [x] Archiving a photo removes it from the grid; a pinned photo leaves the strip.
- [x] Review & publish lists gallery changes with thumbnails.
- [x] Publishing with a photo that still needs a description is blocked and names the photo. (Built in `useReviewPage` via `useGalleryPhotosNeedingDescription`; not browser-tested.)
- [x] After adding descriptions, publish succeeds and the photos are live.
- [x] The empty state shows an upload prompt when the school has no photos.
- [x] At 390px there is no sideways page scroll; dialogs open as bottom sheets.
- [x] `pnpm --filter admin typecheck` and `lint` pass with zero warnings; no hex literals.

_Browser-tested 2026-12-09 with Playwright against the local stack as the school admin. Not tried: other roles in the sidebar, 6 MB file, storage-full, the publish-blocked message with a pending photo, empty state. Edit lock was removed (ticket 35), so the read-only item no longer applies._

_Second pass 2026-12-09 (Playwright, local stack): 10 photos + PDF + 6 MB file (PDF and 6 MB rejected with messages, 10 added); editor and admin see Gallery, coach does not; new photos carry the current year and the active category; Review blocks Publish and names the photos; empty state shows. Storage-full not reproduced. The read-only item was removed: the edit lock no longer exists (ticket 35)._
