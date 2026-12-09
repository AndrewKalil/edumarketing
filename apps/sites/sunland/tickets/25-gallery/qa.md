# QA

- [x] Home shows the pinned photos in the admin's pin order.
- [x] With 3 pinned photos and more photos available, the mosaic fills to 5 with the newest visible ones, without repeats.
- [x] With 1, 2, 3 and 4 photos in total the mosaic layout stays tidy (no empty slots).
- [x] With no photos, the "Life at Sunland" section is not rendered.
- [x] A photo with no title or caption renders no empty caption block.
- [x] "View gallery" under the mosaic goes to `/gallery`.
- [x] `/gallery` shows evergreen and current-year photos; a photo from a past year, an archived photo and a photo that still needs a description are not shown.
- [x] Category chips list only categories with visible photos; choosing one filters the grid and sets `?category`; opening that URL directly shows the same filter.
- [x] The lightbox opens from a tile, shows title, caption and "n of N", and closes with Esc and with the close button.
- [x] Arrow keys move between photos; Tab stays inside the lightbox; focus returns to the tile on close.
- [x] A decorative photo has an empty alt; other photos use the alt text from the admin.
- [x] Focus point from the admin is applied to the tile and to the mosaic.
- [ ] The empty states read correctly for no photos and for an empty filter. (No-photos state verified. The empty-filter state cannot be reached from the page: an unknown `?category` shows all photos and chips only exist for categories with photos.)
- [x] The pre-rendered `/` and `/gallery` HTML contains the photos (no client-only fetch).
- [x] `/gallery` has no sideways scroll at 390px; grid is two columns on phones.
- [x] No hex literals, no school-specific strings outside `src/constants/copy/`.
- [x] `pnpm --filter sunland typecheck`, `lint` and `build` pass with zero warnings.
- [x] The five seeded photos and their existing captions show on Home after the seed runs; `MOSAIC_COPY` holds no photo items.
