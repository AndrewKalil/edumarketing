# Ticket 24 — Edge function: contact

## Parent
`tickets/09-edge-functions-storage/context.md`

## Why this ticket exists
The public contact form must validate input, resist spam, store every message (so none is lost if email fails) and email the school. A browser cannot be trusted to do any of that, and anonymous visitors have no database rights, so it runs as an edge function using the service role.

## What you will have at the end
- `functions/contact/` with handler, schema, tests
- Honeypot, per-IP rate limit, salted IP hashing, CORS allowlist
- Message stored in `messages` (ticket 16), email sent to the school's address with `reply-to` set to the sender
- Failure behaviour that never loses a message
- A retry path for unsent emails (used by the cron in ticket 28)

## What this builds on
Tickets 16, 19, 23 (`_shared`).

## Key concepts
**Order of operations matters.** Validate → honeypot → rate limit → **store** → email. If email fails the message is still stored (`was_emailed = false`) and the visitor sees success, because the school will see it in the admin and the retry job resends it. Only a failed *store* returns an error.

**Honeypot.** A hidden `company` field. If filled, respond 200 silently and store nothing.

**Rate limit without a KV store.** Count rows in `messages` with the same `ip_hash` and school in the last hour; five or more → 429. `ip_hash = sha256(ip + CONTACT_IP_SALT)`; the raw IP is never stored.

**School resolution.** The web app sends its `schoolSlug`; the function verifies the slug exists and is active through `public_api`, and uses `school_profiles.email` as the recipient. Falls back to `CONTACT_TO` only if the school has no email set.

**Topics.** Must be one of the school's `contact_topics`.

## Affected files
- `backend/supabase/functions/contact/{index.ts,handler.ts,schema.ts,handler.test.ts}`
- `backend/supabase/migrations/0022_contact_support.sql` (RPC `contact_recent_count`, RPC `unsent_messages`)

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §8
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.10, §13.1 (copy), §11.20
- `sunland-design-pdfs/02_public-states/13_contact-form-states.pdf`
