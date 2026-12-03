# Backend 51 — School bank columns

## Parent
`tickets/53-linked-bank-details`

## Why
There is nowhere to keep the school's bank name and account number.

## End state
`school_profiles` has `bank_name` and `bank_account_number`, `public_api.schools` returns them, and the local Sunland data holds the handoff placeholders.

## Builds on
Backend 05, 45, 47, 50.

## References
`backend/supabase/migrations/20260101005200_admissions_year.sql`, `backend/supabase/migrations/20260101005300_public_api_core.sql`
