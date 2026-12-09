# QA

- [x] `SectionKey.Gallery` exists and `pnpm -r typecheck` passes with the new `database.types.ts`.
- [x] `SECTION_KEYS` and `NAVIGATION_ITEMS` include Gallery; a coach role does not get it.
- [x] `GALLERY_HOME_PIN_LIMIT` equals the value returned by `gallery_home_pin_limit()` in the database.
- [x] `pickMosaicPhotos` returns pinned photos in `homeSortOrder` order, then fills with the newest unpinned up to 5.
- [x] `pickMosaicPhotos` returns fewer than 5 when fewer photos exist, and an empty list for no photos.
- [x] `pickMosaicPhotos` never returns the same photo twice.
- [x] `nextPinOrder` returns the first number after the highest pinned order, and 0 when none are pinned.
- [x] Lint passes with zero warnings; no hex literals or school names in the module.
