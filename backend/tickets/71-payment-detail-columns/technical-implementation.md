# Technical implementation

## Migrations (`backend/supabase/migrations/`)

`20260101012700_payment_detail_columns.sql`
```sql
-- Ticket 71-payment-detail-columns. Free text, so a [placeholder] works until the school confirms.
alter table school_profiles
  add column bank_code text,
  add column bank_branch text,
  add column bank_branch_code text,
  add column bank_account_name text,
  add column business_office_hours text,
  add column business_office_email text;
```

`20260101012800_public_api_school_payment_details.sql`: `create or replace view public_api.schools` with the definition from `20260101011800_public_api_portal_links.sql` unchanged and `p.bank_code, p.bank_branch, p.bank_branch_code, p.bank_account_name, p.business_office_hours, p.business_office_email` added as the **last** six columns. Grants carry over.

No policy or registry change: `school_profiles` is already admin-only and goes through drafts.

## Seed (local only, gitignored)
`backend/seed-assets/school/contact.sql`: Sunland values

| Column | Value |
|---|---|
| bank_name | `Bank of The Bahamas Limited` |
| bank_code | `001` |
| bank_branch | `Freeport` |
| bank_branch_code | `03159` |
| bank_account_name | `The Godfrey R. Williams Ministries` |
| bank_account_number | `1350000799` |
| business_office_hours | `8:00 am to 2:30 pm` |
| business_office_email | `accountsdept@jcaschool.org` |

`backend/seed-assets/admissions/admissions.sql`: payment rows rewritten from the flyer: school office (card only, no cash, `{business hours}`), bank deposit (all bank details, student's name on the slip), send your receipt (`{business email}`). Payment plans unchanged.

## Docs and types
- `docs/schema.md`: six columns on `school_profiles`.
- `pnpm db:types`.

## Local database
`supabase migration up` (never `db:reset` without asking). Then run both seed files with `psql`.

## Staging
`supabase db push` (additive only). Values go into the owner's platform-admin draft on Sunland through `record_change`; nothing is published.
