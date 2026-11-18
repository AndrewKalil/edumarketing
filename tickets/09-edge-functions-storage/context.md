# Ticket 09 — Edge functions and storage

## Why this ticket exists
Work a browser must never do: inviting users, sending email, rate-limiting a public form, triggering rebuilds. These run as Supabase Edge Functions, the only place the service-role key exists.

## Goals
- `invite-user`, `contact`, `trigger-rebuild`, `health`, `preview-snapshot`
- `functions/_shared/` (cors, auth guard, typed errors, schemas, email client), each function with Deno tests

## Scope
In: `backend/supabase/functions`. Storage buckets and policies live in ticket 02 (`20-storage`); the browser upload pipeline in ticket 08.

## What this builds on
Tickets 01–03.

## Children (all under `backend/tickets/`)
`23-edge-invite-user`, `24-edge-contact`, `25-edge-trigger-rebuild`, `26-edge-health`, `32-edge-preview-snapshot`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.6, §7, §8
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.4 (account edge cases), §11.19 (users), §11.20 (messages)
