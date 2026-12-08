# 59 — Year rollover: choose what carries over

## Summary
The year rollover wizard (`apps/admin/src/pages/YearRolloverPage/`) already has a "Theme of the year" step with empty Theme and Reference fields, and the rollover RPC already accepts `hero_media_id` (`backend/supabase/migrations/20260101007000_year_rollover.sql`). Nothing sends it, so a new year starts with no background photo. This ticket lets the admin choose, for each per-year item, to keep this year's value, replace it, or leave it empty.

## Why
Ticket 58 added the hero background photo to the school year. Schools often keep the same photo, and sometimes the same theme, across years. Today they have to set them again after rollover.

## Goals
- Step 3 of the wizard becomes "Home page for <new year>". For each item (theme + reference as one, background photo) the admin picks **Keep** (prefilled with this year's value), **Replace** (enter or upload a new one) or **None**.
- The Confirm step lists each choice.
- Defaults: photo = Keep, theme = Replace (empty), since a theme is usually new each year.

## Scope
In: the admin child. Out: backend changes (the RPC already takes all three values); other per-year data (calendar, terms: covered by the existing steps).

## Children
| Ticket | Folder |
|---|---|
| Carry-over choices in the rollover wizard | `apps/admin/tickets/82-rollover-carry-over` |
