# Sunland 25 — Home mosaic from data, View gallery, public gallery page

## Parent
`tickets/61-gallery/context.md`

## Why
The home mosaic shows five fixed photos and families cannot browse more. The photos must come from what the school publishes in the admin Gallery.

## End state
- `PhotoMosaic` shows the school's pinned photos in pin order, topped up with the newest visible photos to five. With no photos, the whole "Life at Sunland" section is hidden.
- A **View gallery** link under the mosaic goes to `/gallery`.
- `/gallery` lists every visible photo with category chips, a responsive grid and a keyboard-accessible lightbox showing title and caption.
- The five current home photos move into the seed as pinned, evergreen gallery photos with the captions they have today. `MOSAIC_COPY` photo items and unused files in `public/images/home/` are removed.
- Pre-rendered like the other pages.

## Builds on
- `backend/tickets/54-gallery`, `packages/domain/tickets/24-gallery`
- `apps/sites/sunland/src/pages/HomePage/PhotoMosaic/`
- `apps/sites/sunland/src/constants/copy/home.ts`

## References
- `apps/sites/sunland/src/pages/AboutPage/StaffCard/StaffCard.tsx` (`getImageUrl`, `getImageSrcSet`)
- `sunland-design-pdfs/` for the visual language of public pages
