## Files
- `backend/supabase/migrations/<next>_honours_photo_featured.sql` (columns, media school check, featured-cap trigger)
- `backend/supabase/migrations/<next+1>_public_api_honours_photo.sql` (replace the view)
- `pnpm db:reset && pnpm db:types`

## Rules
- One concern per migration; never edit after merge. Copy the achievements featured-cap trigger and rename it `assert_honours_featured_max`.
- Do not touch `team_id`.
