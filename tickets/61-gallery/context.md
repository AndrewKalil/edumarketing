# 61 — Gallery: admin photo uploads, home mosaic, public gallery page

## Summary
The home "Life at <school>" mosaic is five hardcoded photos (`apps/sites/sunland/src/constants/copy/home.ts`, files in `apps/sites/sunland/public/images/home/`). Staff cannot change it and the site has no photo gallery.

This ticket adds a **Gallery** section:

- **Admin Gallery page**: staff drop many photos at once, sort them into categories, and pin up to five to show on the home mosaic.
- **Home mosaic** reads the pinned photos. A **View gallery** link under it opens a new public page.
- **Public gallery page** (`/gallery`): every visible photo, filtered by category chips, with a lightbox.
- **School year**: a photo belongs to one school year or is evergreen. The public site shows the current year plus evergreen photos. The year rollover wizard decides what carries over.

## Why
A school's life changes every year. The home page should not need a developer to swap photos, and families expect to browse more than five pictures.

## Design
Owner decisions (2026-12-09):
- **Mosaic**: staff pin up to 5 photos ("Show on home") and drag to set their order. When fewer than 5 are pinned, the newest visible photos fill the gaps. When there are no photos, the mosaic section is hidden.
- **Year**: each photo has a school year, or none (evergreen). The public site shows photos from the current year plus evergreen photos. Older years drop off unless carried over. The rollover wizard offers Keep (move to the new year), Evergreen, or Leave behind.
- **Categories**: an admin-managed list (create, rename, reorder, archive). One category per photo. The public page shows category chips.
- **Bulk upload**: drop many photos at once. Each saves as "Needs a description" (alt text pending). Such a photo is hidden from the public site and cannot be published until alt text (or "decorative") is set.
- Gallery is a normal draft section: autosave into the draft, Review & publish, one editor per school. No Save buttons.

## Goals
- Staff manage every gallery photo, category and the home pins without developer help.
- The alt-text rule (`media_alt_required`) still holds for anything on the public site.
- Nothing school-specific in code: category names, titles and captions are data.
- The five current home photos move into the seed as pinned, evergreen photos with their existing captions.

## Scope
In: the children below. Out: multiple categories per photo, albums, video, photo comments, download buttons, EXIF reading.

## Order
backend 54 → domain 24 → admin 89 → admin 90 → site 25.

## Children
| # | Status | Ticket | Folder |
|---|---|---|---|
| 1 | done | Gallery tables, alt-pending media, publish guard, public views, rollover option | `backend/tickets/54-gallery` |
| 2 | done | Gallery section key, types, pin limit constant | `packages/domain/tickets/24-gallery` |
| 3 | partial | Gallery admin page: bulk upload, categories, pins, photo dialog (browser-tested; Review thumbnails and publish-blocked message left) | `apps/admin/tickets/89-gallery-page` |
| 4 | partial | Gallery step in the year rollover wizard | `apps/admin/tickets/90-rollover-gallery-step` (built, typecheck and lint pass; not browser-tested) |
| 5 | partial | Home mosaic from data, View gallery link, public gallery page, seed | `apps/sites/sunland/tickets/25-gallery` (built, typecheck, lint and build pass, pre-rendered HTML checked; lightbox, filters and mobile not browser-tested; seed not loaded on dev DB) |

## References
- `docs/schema.md` §2.5 (Media), §2.11 (Drafts)
- `tickets/59-rollover-carry-over/context.md`
- `apps/admin/tickets/88-google-apps-restyle` (sheet look)
