# Ticket 24 — Edge function: contact

## Parent
`tickets/09-edge-functions-storage/context.md`

## Why this ticket exists
The public contact form must validate input, resist spam, store every message (so none is lost if email fails) and email the school. A browser cannot be trusted to do any of that, and anonymous visitors have no database rights, so it runs as an edge function using the service role.

## What you will have at the end
- `functions/contact/` with handler, schema (tests paused, see CLAUDE.md)
- Honeypot, per-IP rate limit, salted IP hashing, CORS allowlist
- Message stored in `messages` (ticket 16), email sent to the school's address with `reply-to` set to the sender
- Failure behaviour that never loses a message
- A retry path for unsent emails (used by the cron in ticket 28)

## What this builds on
Tickets 16 (`messages`, done), 23 (`_shared`).

## Key concepts
**Order of operations matters.** Validate → honeypot → rate limit → **store** → email. If email fails the message is still stored (`was_emailed = false`) and the visitor sees success, because the school will see it in the admin and the retry job resends it. Only a failed *store* returns an error.

**Honeypot.** A hidden `contactHpField` field (not `company`: browser autofill fills that name). If filled, respond 200 silently and store nothing.

**Rate limit without a KV store.** Count rows in `messages` with the same `ip_hash` and school in the last hour; five or more → 429. `ip_hash = sha256(ip + CONTACT_IP_SALT)`; the raw IP is never stored.

**School resolution.** The web app sends its `schoolSlug`; the function verifies the slug exists and is active (service role reads `schools` + `school_profiles`; `service_role` has no usage on `public_api`), and uses `school_profiles.email` as the recipient. Falls back to `CONTACT_TO` only if the school has no email set.

**Topics.** Must be one of the school's `contact_topics`.

## Affected files
- `backend/supabase/functions/contact/{index.ts,handler.ts,handler.types.ts,schema.ts,constants.ts,contact.utils.ts}`
- `backend/supabase/migrations/20260101006500_contact_support.sql` (RPC `contact_recent_count`, RPC `unsent_messages`)
- `backend/supabase/config.toml` (`[functions.contact] verify_jwt = false`)

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §8
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.10, §13.1 (copy), §11.20
- `sunland-design-pdfs/02_public-states/13_contact-form-states.pdf`

**Abuse limits (added 2026-12-15).** The free email plan allows 300 a day across all schools, so one visitor must not use it up. `contact_abuse_counts` (migration `20260101012100`) returns the last day's counts for one school; thresholds are constants in `contact/constants.ts`: 5 per IP per hour, 10 per IP per day, 3 per sender address per hour, 30 per school per hour (all answer 429). An identical message (same address and text) in 24 hours gets a normal success and is not stored. Past `SCHOOL_EMAILS_PER_DAY` (40) the message is stored but not emailed. The email retry job, when built, must respect that same daily cap.
