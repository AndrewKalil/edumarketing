# Technical implementation

## Enum and permissions
- `packages/domain/src/enums/enums.ts`: add `Gallery = "gallery"` to `SectionKey` and to its `ENUM_PARITY` entry.
- `packages/domain/src/permissions/permissions.constants.ts`: add `SectionKey.Gallery` to `SECTION_KEYS`; add a `NAVIGATION_ITEMS` entry in the content group, after Events. Editors get it like other content sections; check `COACH_SECTIONS` stays unchanged (coaches do not get gallery).

## `packages/domain/src/gallery/` (module, own folder with `index.ts`)
- `gallery.constants.ts`: `GALLERY_HOME_PIN_LIMIT = 5`, `GALLERY_MOSAIC_TILE_COUNT = 5`, `GALLERY_UNCATEGORISED_LABEL` is **not** added (labels come from data; the UI owns the "All" chip text).
- `gallery.types.ts`: `GalleryPhoto` (camelCase: `id, schoolId, imageMediaId, categoryId, schoolYearId, title, caption, takenOn, homeSortOrder, sortOrder, archivedAt, publishedAt`), `GalleryCategory` (`id, name, sortOrder, archivedAt`), `GalleryPhotoSource` (the public view shape: adds `imagePath, imageAlt, imagePosition, width, height, isPinned`), `MosaicPhotoInput`.
- `gallery.utils.ts` (pure):
  - `pickMosaicPhotos(photos: MosaicPhotoInput[], limit?: number)`: pinned photos sorted by `homeSortOrder`, then the newest unpinned (`takenOn` desc, then `sortOrder`) until `limit` (default `GALLERY_MOSAIC_TILE_COUNT`).
  - `isGalleryPhotoYearVisible(photo, currentYearId)`: evergreen or current year. Used for the admin "visible on site" hint.
  - `nextPinOrder(photos)`: next free `homeSortOrder`.
- `index.ts` exports all three.
- Export the module from `packages/domain/src/index.ts`.

## Checks
- `pnpm --filter domain typecheck` and `pnpm -r typecheck` pass.
- `GALLERY_HOME_PIN_LIMIT` is listed in backend 54 QA as the mirrored constant.

## Admin type fixes (added during build)
Adding `SectionKey.Gallery` broke admin typecheck, so these minimal entries landed here; admin 89 builds the page on top:
- `apps/admin/src/constants/routes.ts`: `SchoolRoutePath.Gallery = "gallery"`.
- `apps/admin/src/constants/navigation.ts`: `NAVIGATION_ITEM_META` Gallery entry (lucide `Images`).
- `apps/admin/src/services/memberships/memberships.constants.ts`: `SECTION_LABELS.gallery`.
- Gallery sits in the School group, after About (moved from News by owner request, 2026-12-09).
