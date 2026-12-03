# Technical implementation

New `backend/seed-assets/school/contact.sql`: header comment naming the source, then one `update school_profiles set address, phone, email, office_hours` for Sunland (`10000000-0000-0000-0000-000000000001`), copied exactly from `sunland-seed.json` → `school`:

| Column | Value |
|---|---|
| address | `[Street address], Freeport, Grand Bahama` |
| phone | `[242-XXX-XXXX]` |
| email | `[office@email]` |
| office_hours | `Monday to Friday, [7:30 am to 3:30 pm]` |

`backend/supabase/config.toml`: add `"../seed-assets/school/contact.sql"` to `[db.seed].sql_paths`.

The payment method rows keep their bracket placeholders; staff accept the suggestions themselves.

Local database: run the file with `psql` after checking the four columns are still empty. `pnpm db:reset` wipes drafts, so ask the owner first.
