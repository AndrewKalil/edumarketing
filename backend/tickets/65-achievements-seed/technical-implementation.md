# Technical implementation

- `backend/seed-assets/achievements/achievements.sql`: deletes the school's achievements and the seed media, inserts 7 media rows (alt text required) and 8 achievements. Ids are uuid v5, stable across resets.
- `backend/seed-assets/achievements/*.webp` (+ `-1200.webp` copies) and `achievements-files.json`: images cropped to 16:9 from the Facebook screenshots, kept at native size (no upscaling). Two portraits (TeShanna Wilson, Amira Anderson) sit on a blurred 16:9 backdrop.
- `backend/seed-assets/athletics/athletics.sql`: 3 honours added (`team_id` set).
- `backend/supabase/config.toml`: `achievements.sql` listed after `academics.sql`.
- `backend/seed-assets/upload-seed-files.mjs`: `achievements` folder added.

```
pnpm db:reset
pnpm seed:files
```

## Sources
- School Facebook posts supplied by the owner (2026-12-10): all 2025–2026 and 2026–2027 items.
- Samaiya Lundy, 2015 Bahamas Primary School Student of the Year: Bahamas Press, 8 June 2015, https://bahamaspress.com/?p=90446
- 2015 senior boys league title: The Tribune, May 2015, https://tribune242.com/news/2015/may/14/wilchcombe-praises-sunland-baptist-senior-boys-cha
