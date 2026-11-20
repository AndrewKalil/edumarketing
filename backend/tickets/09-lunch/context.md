# Ticket 09 — Lunch

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The canteen manager posts a Monday–Friday menu each week. The structure is `lunch_weeks → lunch_days → lunch_items`, and it is the strictest part of the model: a week must start on a Monday, have exactly five days, and carry at least one meal or a "no lunch" day. Nothing of this exists in the database yet (only the `lunch_item_kind` enum), so this ticket builds all of it, plus the two RPCs the admin Lunch screen needs: copy one week, and repeat a week forward until a date.

## What you will have at the end
Six migrations (timestamped like the rest of `backend/supabase/migrations/`, next free prefix `20260101002200`), one concern each:
- `lunch_weeks`, `lunch_days`, `lunch_items` (days and items are children with no lifecycle of their own)
- Child policies, same-school guards and the media same-school guard
- A deferred constraint: every week has exactly weekdays 1–5, and at least one item or no-lunch day
- Registration of the three tables in `editable_tables`
- `copy_lunch_week_to_draft(source, target_monday)`
- `repeat_lunch_week_to_draft(source, until)`: copies a week into every following week up to a date, skipping weeks that already have a menu

## What this builds on
Tickets 04–06, 18 (draft engine RPCs: `record_changes`, `link_dependencies`).

## Key concepts
**No trigger auto-creates days.** With drafts, a trigger creating five days on week insert would duplicate the five day rows the draft already contains. Days are created as ordinary draft changes (by the admin or by the copy RPCs), and a **deferred constraint trigger** verifies completeness at commit time. One path, one rule.

**Children follow the parent.** Days and items have no `archived_at`; archiving the week hides them all. They carry `school_id` so RLS stays a single-column check.

**Copy and repeat write drafts.** Both RPCs write `create` changes into the caller's draft, so the result is reviewable and undoable like any edit. The source may be a published week or a week that only exists as a pending create in the caller's draft (so "copy to next week" works on a menu that is not live yet).

**Repeat skips, never overwrites.** `repeat_lunch_week_to_draft` returns which Mondays it created and which it skipped because a menu already existed (live or pending in the draft). It stops at `LUNCH_REPEAT_MAX_WEEKS` weeks (named constant; mirrored in `packages/domain` lunch constants).

## Affected files
- `backend/supabase/migrations/20260101002200_lunch_tables.sql`
- `backend/supabase/migrations/20260101002300_lunch_policies.sql`
- `backend/supabase/migrations/20260101002400_lunch_week_complete.sql`
- `backend/supabase/migrations/20260101002500_lunch_editable_tables.sql`
- `backend/supabase/migrations/20260101002600_lunch_copy_week.sql`
- `backend/supabase/migrations/20260101002700_lunch_repeat_week.sql`
- `backend/types/database.types.ts` (regenerated with `pnpm db:types`, never by hand)

## References
- `docs/schema.md` §2.7
- `sunland-website-project/supabase/schema.sql` lines 177–217, 513–549
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4 (current-week rule), §5.8
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.9, §11.9, §10.3 (lunch publish rule)
- `sunland-design-pdfs/03_admin/12_lunch-week.pdf`, `13_lunch-week-not-started.pdf`
- `backend/supabase/migrations/20260101001000_draft_record.sql` (how `record_changes` and pending creates work)

## Note
Tests are paused project-wide, so there is no pgTAP file for this ticket. The QA checklist is manual.

## As built
Six migrations `20260101002200` to `20260101002700`, applied to the local database and checked with a rolled-back smoke run: copy keeps pending renames and drops pending deletes, repeat reports created and skipped Mondays, copying a week that exists only in the draft works, bad inputs are rejected, and a copied or repeated week publishes cleanly with `kind = main`. Two things differ from the plan:
- The same-school trigger has one branch per table: plpgsql resolves `NEW`'s fields when it compiles each expression, so `new.day_id` in a condition that also runs for days fails.
- Items created in the draft carry only the columns they were created with, so the copy gives `kind` the column default (`main`); otherwise it wrote an explicit `null` and the publish failed. Found by the publish check in the admin.
`pnpm db:types` was run. `LUNCH_REPEAT_MAX_WEEKS` lives in `packages/domain/src/draft/draft.constants.ts` and in `contracts/draft-constants.json` so `pnpm check:draft-constants` checks it against `lunch_repeat_max_weeks()`.

Note: two migration files share the prefix `20260101002100` (`defer_date_order_checks` and the uncommitted `events_link_document`). That blocks `supabase migration up` and `db reset` until one is renumbered; it is not part of this ticket.
