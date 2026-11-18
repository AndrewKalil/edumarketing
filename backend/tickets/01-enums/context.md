# Ticket 01 — Enums

## Parent
`tickets/01-db-core/context.md`

## Why this ticket exists
Fixed vocabularies (roles, sections, categories) are enums so the database rejects bad values and the generated types give the apps exact unions. One migration owns them all, so a section key can never be defined twice.

## What you will have at the end
Migration `0001_enums.sql` creating every enum used by tickets 02–16 and 19. Draft-engine enums (`draft_status`, `change_op`, `change_state`) are **not** here; they live in ticket 17 next to their tables.

## What this builds on
Ticket 00.

## Key concepts
**Why `section_key` is an enum and not text.** Permissions are keyed by section. A typo in a `text[]` silently grants nothing; an enum fails loudly. `member_sections` (ticket 02) is a join table over this enum.

**Neutral roles.** `person_role` stores `head_prefect`, not "Head girl". The gendered label is derived in `packages/domain` (ticket `packages/domain/05-people-labels`).

**Adding a value later.** `alter type … add value` is allowed in its own migration. Removing is not; plan values carefully.

## Affected files
- `backend/supabase/migrations/0001_enums.sql`
- `backend/supabase/tests/database/0001_enums.test.sql`

## References
- `docs/schema.md` §2.3 (section keys), §2.8 (people)
- `sunland-website-project/supabase/schema.sql` lines 13–26
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.2 (section keys)
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.9
