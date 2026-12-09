# QA

- [x] `supabase migration up` applies all ten migrations in order on the local database.
- [x] `section_key` includes `gallery`.
- [x] Inserting an image `media` row with no alt text, not decorative and `alt_pending = false` is rejected; with `alt_pending = true` it is accepted.
- [x] A member with the `gallery` section permission can read gallery rows; a user from another school cannot.
- [x] `record_change` on `gallery_photos` and `gallery_categories` writes drafts; the live tables change only on `publish_changes`.
- [x] A photo whose media is `alt_pending` cannot be published; the message names the missing description.
- [x] After alt text is set in the same draft, the same photo publishes and `alt_pending` is false.
- [x] Pinning a 6th photo in one school fails at publish; pinning 5 works; another school is unaffected.
- [x] `gallery_home_pin_limit()` returns the same number as `GALLERY_HOME_PIN_LIMIT` in `packages/domain`.
- [x] A photo with `image_media_id` from another school is rejected.
- [x] `public_api.gallery_photos` omits: unpublished, archived, alt-pending, and past-year photos. It includes evergreen and current-year photos.
- [x] A decorative photo shows an empty `image_alt` in the view.
- [x] `start_school_year_to_draft` with `gallery.keep` moves those photos to the new year, with `gallery.evergreen` clears their year, and leaves the rest alone.
- [x] `start_school_year_to_draft` rejects a gallery id from another school.
- [x] `pnpm db:types` leaves `backend/types/database.types.ts` with the new tables and `alt_pending`.
- [x] `docs/schema.md` describes the gallery.
