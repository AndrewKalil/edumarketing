# Ticket 10 — People and athletics

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Staff and student leaders (people), teams and honours (athletics). People carry the platform's strictest safeguarding rule: **a student cannot be live without recorded parental consent**, enforced in the database (decision D14).

## What you will have at the end
Migration `0010_people_athletics.sql`:
- `people` with category/role consistency, consent fields and `show_on_site`
- `teams` (optional link to a staff coach) and `honours` (optional link to a team)
- Constraints: students need a school year and a leadership role; staff cannot hold a leadership role; students need consent unless archived
- Trigger recording who recorded consent

## What this builds on
Tickets 04–06, 05 (school years).

## Key concepts
**Neutral roles, derived titles.** The row stores `head_prefect` + `gender`; the label ("Head girl") is derived in `packages/domain` (`05-people-labels`). `display_title` overrides it.

**Consent is a timestamp and an author**, not a boolean: `consent_recorded_at` + `consent_recorded_by` + free-text `consent_note` (who/when; no documents stored). Clearing consent requires archiving the student first; the constraint allows `consent_recorded_at` to be null only when `archived_at` is set.

**Because live tables hold only published rows**, the constraint is simply "students always have consent (unless archived)". A student *draft* without consent is fine; it fails at publish with the message the admin shows in the error summary.

**Needs-consent is computed**: students in a draft or archived with no consent drive the dashboard "students needing consent" item; no flag is stored.

## Affected files
- `backend/supabase/migrations/0010_people_athletics.sql`
- `backend/supabase/tests/database/0010_people_athletics.test.sql`

## References
- `docs/schema.md` §2.8
- `sunland-website-project/supabase/schema.sql` lines 219–273
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.9 (labels), §4 (person visibility)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11, §11.12, §6.7
- `sunland-design-pdfs/03_admin/16_people-staff-list.pdf`, `17_people-student-consent.pdf`
