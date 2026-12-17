# Backend 71 — Payment detail columns

## Parent
`tickets/82-payment-details`

## Why
There is nowhere to keep the bank code, branch, branch code, account name, business office hours or business office email.

## End state
`school_profiles` has six new text columns, `public_api.schools` returns them, and Sunland holds the values from the flyer (local seed) and in a draft on staging.

## Builds on
Backend 51, 69.

## References
`backend/supabase/migrations/20260101006000_school_bank_columns.sql`, `backend/supabase/migrations/20260101011800_public_api_portal_links.sql`
