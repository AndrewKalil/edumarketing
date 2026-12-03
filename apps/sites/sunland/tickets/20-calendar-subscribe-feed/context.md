# Sunland site 20 — Calendar subscribe feed

## Parent
`tickets/54-calendar-subscribe-pdf/context.md`

## Why this ticket exists
Parents add the school calendar to their phone once and it keeps up with the school's changes.

## What you will have at the end
- `https://<school domain>/calendar.ics`, always current
- A "Subscribe to calendar" button on `/calendar` with Apple, Google, Outlook and Copy link choices
- The uploaded-file download gone
- A runbook and a check script for proving it on the live site

## Builds on
`06-calendar`; `packages/domain/tickets/22-calendar-export`.

## Key concepts
**A failure must never look like an empty calendar.** If the database cannot be read, the feed answers with an error. A calendar app keeps what it has. An empty `200` would wipe every parent's dates.

**Same data as the website.** The function reads the `public_api` views with the anon key, so drafts, hidden and archived rows cannot appear.

## References
- `apps/sites/sunland/src/integrations/supabase`
- `apps/sites/sunland/tickets/14-seo-and-rebuild` (also uses `functions/`)
