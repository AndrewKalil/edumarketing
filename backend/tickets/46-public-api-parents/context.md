# Ticket 46 — Public API: calendar and parent resources

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
The Calendar and Parent Resources pages need terms, documents, uniforms and this week's lunch.

## What you will have at the end
Views `terms`, `documents`, `uniform_groups`, `uniform_options`, and RPC `get_current_lunch_week`.

## What this builds on
Ticket 19.

## Key concepts
**Lunch "current week".** Monday to Friday: this week. Weekend: next week if published, else this week labelled `last`. Computed in the school's timezone, returned as one JSON document.

**Attachments belong to their announcement.** `announcement_attachment` documents are not listed.

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.8, §6.9
- `backend/supabase/migrations/20260101002200_lunch_tables.sql`
