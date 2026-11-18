# Ticket 02 — Content schema

## Why this ticket exists
All the content a school edits: identity and branding, media, calendar, announcements, documents, lunch, people, athletics, uniforms, admissions, academics, about, page text, messages and the activity log. Plus the public read surface (`public_api`), storage buckets and the Sunland seed.

## Goals
- One migration per domain, each applying `apply_content_policies()` explicitly
- Invariants as DB constraints (alt text, consent, date ordering, unique slug, Monday check)
- Computed-state views: nothing like "expired" or "past" is stored
- `public_api` views and RPCs that apply visibility rules for anonymous reads
- Storage buckets and path policies
- Seed generator from `sunland-seed.json`

## Scope
In: migrations `0005`–`0016`, `0019`, `0020`, seed. Out: drafts (ticket 03), edge functions (ticket 09).

## What this builds on
Ticket 01. Live tables here hold **published** content only; the draft engine in ticket 03 is what writes to them.

## Children (all under `backend/tickets/`)
`05-school-identity` (migration 0006), `06-media` (migration 0005, runs first), `07-calendar`, `08-announcements-documents`, `09-lunch`, `10-people-athletics`, `11-uniforms`, `12-admissions`, `13-academics`, `14-about`, `15-page-sections`, `16-messages-activity` (messages only; `activity_log` lives in ticket 04), `19-public-api`, `20-storage`, `21-seed`

## References
- `docs/schema.md` §2.4–§2.10 (tables), §2.13 (what changed from the original)
- `sunland-website-project/supabase/schema.sql` (original, for column and constraint intent)
- `sunland-website-project/content/content-model.ts`, `content/sunland-seed.json`
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4 (visibility rules)
