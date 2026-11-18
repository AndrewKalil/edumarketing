# Ticket 02 — Visibility rules

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
"What does a visitor see right now" is decided in SQL (`public_api` views, ticket 19) and mirrored in TypeScript for two reasons: the pre-rendered site must recompute time-sensitive things after hydration, and the admin shows the same badges (Scheduled, Expired, Past, Hidden, Needs consent) next to each item. Two implementations of one rule are only safe if one test suite checks both.

## What you will have at the end
Pure functions, 100% covered:
- `isEventPast`, `isEventUpcoming`, `sortEvents`
- `isAnnouncementVisible`, `getAnnouncementStatus` (`scheduled | live | expired | archived`), `sortAnnouncements` (pinned first, then newest)
- `isPersonVisible` (staff vs student rules, current year, consent)
- `pickCurrentLunchWeek(weeks, now, timezone)` (current / next / last / none)
- `getContentStatus(row)` for admin lists (`draft`-ness is a draft-engine concept; this is about live rows)
- `contracts/visibility-cases.json` shared with pgTAP

## What this builds on
Tickets 00, 01, 04 (dates).

## Key concepts
**Time is always passed in.** Every function takes `now: Date` and `timezone: string`; none reads the clock or a global timezone. That is what makes them testable and DST-safe.

**One truth table.** `contracts/visibility-cases.json` lists cases like `{ "rule": "event_is_past", "timezone": "America/Nassau", "now": "...", "input": {...}, "expected": true }`. Vitest runs every case against the TS function. A script `scripts/gen-visibility-pgtap.ts` generates `backend/supabase/tests/database/0100_visibility_contract.test.sql` that runs the same cases against the SQL functions/views. CI fails if the generated file is out of date.

**Rules (from `04_TECHNICAL_DESIGN.md` §4).**
| Rule | Definition |
|---|---|
| Event upcoming | not hidden and `coalesce(endsAt, startsAt)` not yet passed; all-day events last through the end of their (last) day in the school's timezone |
| Announcement visible | not archived, `publishAt ≤ now`, and no `expiresAt` or `expiresAt > now` |
| Student visible | not archived, `showOnSite`, has consent, school year is the current year |
| Staff visible | not archived, `showOnSite` |
| Lunch week | Mon–Fri: this week's Monday; Sat/Sun: next week if present, else this week (`last`); none → `null` |

## Affected files
`packages/domain/src/visibility/*`, `packages/domain/contracts/visibility-cases.json`, `scripts/gen-visibility-pgtap.ts`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3.6 (ordering), §6.3, §6.8, §6.9, §10.1
- Backend tickets `07-calendar`, `08-announcements-documents`, `09-lunch`, `10-people-athletics`, `19-public-api`
