# 54 — Calendar subscribe and printable PDF

## Summary
The school stops uploading a calendar file. The website builds the calendar from published term dates, events and holidays, and offers two choices: subscribe in the parent's own calendar app, or download a printable PDF with one month per page.

## Why
- An uploaded file goes out of date and has to be re-made by hand.
- The same dates are already in the database.

## Decisions
| Question | Answer |
|---|---|
| What can a parent do? | One split button: "Subscribe to calendar", with "Download printable calendar" under its arrow. No zip, no one-time `.ics` download |
| One feed or one per app? | One standard `.ics` feed for Apple, Google, Outlook and others |
| Date range | The whole current school year, past months included, plus anything still to come |
| Where is the feed served? | A Cloudflare Pages Function on the school's own site, at `/calendar.ics`. It reads `public_api` with the anon key. No Supabase Edge Function, no service key, no migration |
| Where is the PDF made? | In the parent's browser, only when asked for. Nothing is stored |
| Disclaimer | Foot of every PDF page: dates may change and the printed copy will not update |
| Uploaded calendar documents | Removed from the website and no longer offered as a new upload in the admin |
| Mid-term break | It is free text on a term, not a date. It appears as text (feed description, PDF term list), never as a marked day |

## Goals
- A parent who subscribes sees a date the school changes, without doing anything, once their app next refreshes.
- It works on the live site, proven there before parents are told about it.

## Scope
In: shared calendar rules, feed function, subscribe choices, PDF, admin upload choice, go-live runbook and check script.

Out: instant updates or notifications, private or per-grade feeds, subscriber counts, setting up hosting itself (`backend/tickets/27-ci-and-environments`), tests.

## Children, in build order
| # | Ticket | Folder |
|---|---|---|
| 1 | Calendar export rules | `packages/domain/tickets/22-calendar-export` |
| 2 | Subscribe feed, buttons and go-live check | `apps/sites/sunland/tickets/20-calendar-subscribe-feed` |
| 3 | Printable PDF | `apps/sites/sunland/tickets/21-calendar-pdf` |
| 4 | Retire the calendar upload | `apps/admin/tickets/76-retire-calendar-document` |

## Not done until it works live
Local checks cannot prove that Google, Apple and Outlook can read the feed. This ticket stays open until every box under "Live" in `apps/sites/sunland/tickets/20-calendar-subscribe-feed/qa.md` is ticked on the production address.

Needed first, and not part of this ticket: a production Supabase project, a Cloudflare Pages project for the Sunland site, and the school's public domain.

## What parents should expect
- Updates are not immediate. Each calendar app refreshes on its own schedule, from hours to more than a day.
- Same-day changes such as a closure still need an announcement.

## References
- `apps/sites/sunland/tickets/06-calendar`
- `docs/architecture.md` (the "three doors")
- `backend/tickets/28-backups-and-keepalive`
