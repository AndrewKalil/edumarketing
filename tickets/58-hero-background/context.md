# 58 — Hero fills the screen, with an optional background photo

## Summary
The home hero is a fixed 640px (520px on narrow screens) block, so on most screens its bottom edge and the theme reference fall below the fold. The hero should end exactly at the bottom of the viewport on every device, with the theme, reference and crest raised a little. School admins can also add a background photo, shown faded behind the theme and crest so both stay readable.

## Why
The theme of the year is the first thing a visitor should read, and today the reference line is cut off. Ticket 57 left the hero photo out of scope; this ticket adds it.

## Goals
- The hero's height equals the visible viewport minus whatever sits above it (top bar, masthead, pinned notice strip), with a minimum height for short landscape screens.
- The theme block sits higher in the hero than it does now.
- A "Background photo" field on the Theme of the year card in Settings (autosave into the draft, published like any other change).
- On the site, the photo renders at low opacity over the brand colour. The crest watermark and the text are still visible over it.

## Scope
In: the two children below. Out: an admin control for photo opacity (fixed in the site for now); copying the photo to the next year at rollover.

## Checked
- Backend: `school_years.hero_media_id` already exists with `apply_content_policies` and the same-school media trigger (`backend/supabase/migrations/20260101000600_school_identity.sql`). The public API already returns `hero_image_path`, `hero_image_alt` and `hero_image_position` (`20260101006100_public_api_school_bank.sql`). No backend child.
- Review & publish already treats `hero_media_id` as a media field (`apps/admin/src/pages/ReviewPage/ChangeRow/ChangeValue/ChangeValue.constants.ts`).

## Children
| Ticket | Folder |
|---|---|
| Background photo field on Theme of the year card | `apps/admin/tickets/81-hero-background` |
| Hero fills the viewport, faded photo backdrop | `apps/sites/sunland/tickets/22-hero-fill-and-backdrop` |
