# Ticket 05 — School identity

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The handoff `schools` table has about 40 mixed columns (contact info, colours, theme of the year, hero image). Here it is split by what changes together: contact details, branding, and the school year (with its theme). School years become real rows so terms, students and book lists link to them and year rollover is one action.

## What you will have at the end
Migration **`0006_school_identity.sql`** (note: `0005` is media from ticket 06, because branding and years reference `media`):
- `school_profiles` (singleton per school: motto, tagline, athletics name, address, phone, email, hours, Facebook, map URL, contact topics)
- `school_branding` (singleton: primary/accent colours, `theme_overrides`, `theme_tokens`, crest, wordmark lines, share image)
- `school_years` (label, dates, `is_current`, theme text/reference, hero image)
- `apply_singleton_policies()` for one-row-per-school tables
- Helper `school_year_label_for(date)` and view `current_school_year`

## What this builds on
Tickets 02–04 and ticket 06 (media).

## Key concepts
**Singleton tables.** `school_profiles` and `school_branding` have `school_id` as primary key (no separate `id`), so `apply_content_policies` (which expects `id`) does not fit. `apply_singleton_policies` gives them the member read policy and an `updated_at/updated_by` stamp, and logs activity with `row_id = school_id`.

**Who edits what.** These screens are school-admin-only (design system §9.2, "Settings-level screens"). In the draft engine they are registered in `editable_fields` with `section = null`, which `record_change` treats as "requires school admin". `theme_overrides` is platform-admin-only (`platform_only = true`).

**`theme_tokens` is derived, not typed.** `deriveTheme()` (in `packages/domain`) runs in the admin when the brand changes; the admin records `brand_primary`, `brand_accent` and `theme_tokens` together in one batch change. SQL only checks hex format and that tokens are a JSON object; it cannot recompute them.

**Exactly one current school year**, enforced by a partial unique index. Year ranges cannot overlap (exclusion constraint). A school with no current year falls back to deriving the year from the date (August to July), per the handoff.

## Affected files
- `backend/supabase/migrations/0006_school_identity.sql`
- `backend/supabase/tests/database/0006_school_identity.test.sql`

## References
- `docs/schema.md` §2.4
- `sunland-website-project/supabase/schema.sql` lines 31–68 (original `schools`)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.18 (settings), §16.2 (theme inputs), §16.5
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4 (current school year), §7b
- `sunland-website-project/content/sunland-seed.json` (`school` object)
