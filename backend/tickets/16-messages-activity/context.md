# Ticket 16 — Messages (contact form)

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Contact-form submissions are stored so the school can read them in the admin (and so a failed email is never a lost message). This is operational data, not published content: it never goes through drafts.

The `activity_log` table was moved into ticket 04 (the content-conventions migration), because `apply_content_policies` attaches the activity trigger to every content table. This ticket covers messages only; the filename keeps its original number.

## What you will have at the end
Migration `backend/supabase/migrations/20260101006400_messages.sql`:
- `messages` table (written only by the `contact` edge function using the service role)
- RPCs `mark_message_read`, `mark_message_unread`, `delete_message`
- Retention helper (`purge_old_messages`, 12 months) for the keep-alive/cron job

## What this builds on
Tickets 02–04; consumed by ticket 24 (edge-contact).

## Key concepts
**No client insert policy at all.** The public contact form posts to the edge function, which validates, honeypot-checks, rate-limits and then inserts with the service key. A browser can never insert directly.

**Read state through RPCs.** RLS cannot restrict which *columns* an update may touch, so `read_at` changes go through definer RPCs that check `has_role(school_admin, editor)` and touch only `read_at`.

**Who sees messages.** School admins and editors (design system §9.2 "Shared screens"). Section editors do not.

**Privacy.** `ip_hash` is a salted hash, never a raw IP. Messages older than 12 months are purged; the retention period is a named constant.

## Affected files
- `backend/supabase/migrations/20260101006400_messages.sql`
- `backend/types/database.types.ts` (regenerated)

## References
- `docs/schema.md` §2.10
- `sunland-website-project/supabase/schema.sql` lines 419–427
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §8
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.20
- `sunland-design-pdfs/02_public-states/13_contact-form-states.pdf`
