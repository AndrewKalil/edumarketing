# Ticket 09 — Lunch

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
The canteen manager posts a Monday–Friday menu each week. The structure is `lunch_weeks → lunch_days → lunch_items`, and it is the strictest part of the model: a week must start on a Monday, have exactly five days, and carry at least one meal or a "no lunch" day.

## What you will have at the end
Migration `0009_lunch.sql`:
- `lunch_weeks`, `lunch_days`, `lunch_items` (days and items are children with no lifecycle of their own)
- Monday check, unique week per school, `copied_from_week_id`
- Deferred constraint: every week has exactly weekdays 1–5, and at least one item or no-lunch day
- Child policies via `apply_child_policies`

## What this builds on
Tickets 04–06.

## Key concepts
**No trigger auto-creates days.** The handoff had a trigger creating five days when a week is inserted. With drafts, that would duplicate the five day rows the draft already contains. Instead, days are created as ordinary draft changes (by the admin or by `copy_lunch_week_to_draft` in ticket 18), and a **deferred constraint trigger** verifies completeness at commit time. One path, one rule.

**Children follow the parent.** Days and items have no `archived_at`; archiving the week hides them all. They carry `school_id` so RLS stays a single-column check.

**Copying.** "Copy this week to next week" is `copy_lunch_week_to_draft(source_week, target_monday)` in ticket 18: it writes the creates into the caller's draft, so the copy is reviewable and undoable like any edit.

## Affected files
- `backend/supabase/migrations/0009_lunch.sql`
- `backend/supabase/tests/database/0009_lunch.test.sql`

## References
- `docs/schema.md` §2.7
- `sunland-website-project/supabase/schema.sql` lines 177–217, 513–549
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §4 (current-week rule), §5.8
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §6.9, §11.9, §10.3 (lunch publish rule)
- `sunland-design-pdfs/03_admin/12_lunch-week.pdf`, `13_lunch-week-not-started.pdf`
