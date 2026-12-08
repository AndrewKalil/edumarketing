# Admin 81 — Hero background photo

## Parent
`tickets/58-hero-background`

## Why
Admins must be able to set the home hero's background photo without a developer.

## End state
- The Theme of the year card in Settings has a third field, "Background photo", below Reference. It is an `ImageField` (wide 16:9) that edits the current school year's `hero_media_id`. Upload, alt text and focus point work as in every other image field.
- Removing the photo clears `hero_media_id`; the site falls back to the plain brand colour with the crest.
- Changes go to the draft and show on Review & publish as "background photo".
- The card description mentions that the photo is shown faded behind the theme.

## Builds on
Admin 80 (theme of the year card). `ImageField` (`apps/admin/src/components/ImageField`).

## References
`apps/admin/src/pages/SettingsPage/ThemeOfYearCard/`, `apps/admin/src/pages/EventEditPage/PhotoCard/PhotoCard.tsx`
