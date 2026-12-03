# Technical implementation

## Migrations (`backend/supabase/migrations/`)

`20260101006000_school_bank_columns.sql`
```sql
-- Ticket 51-school-bank-columns. Free text, so a [placeholder] works until the school confirms.
alter table school_profiles
  add column bank_name text,
  add column bank_account_number text;
```

`20260101006100_public_api_school_bank.sql`: `create or replace view public_api.schools` with the definition from `20260101005300_public_api_core.sql` unchanged, and `p.bank_name, p.bank_account_number` added as the **last** two columns (a replaced view may only append). Grants carry over.

No policy or registry change: `school_profiles` is already admin-only and goes through drafts.

## Seed
`backend/seed-assets/school/contact.sql` (local only, gitignored): add for Sunland
| Column | Value |
|---|---|
| bank_name | `[Bank]` |
| bank_account_number | `[number]` |

These are the placeholders already in the seeded payment method. Payment rows are not edited.

## Docs and types
- `docs/schema.md`: add the two columns to `school_profiles`.
- `pnpm db:types`.

## Local database
Apply with `supabase migration up` (keeps data and drafts; never `db:reset` without asking). Then run the two new seed values with `psql` after checking both columns are empty.
