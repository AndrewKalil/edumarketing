# Ticket 45 — Technical implementation

`backend/supabase/migrations/20260101005200_admissions_year.sql`:

```sql
alter table school_profiles
  add column admissions_year_label text
  check (admissions_year_label is null or char_length(admissions_year_label) between 1 and 20);
```

`school_profiles` is already registered with the draft engine (`admin` permission). Seed Sunland with `2027–28` in `backend/seed-assets/`, alongside the existing profile data. Run `pnpm db:reset` and `pnpm db:types`.
