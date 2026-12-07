# Ticket 29 — Start a new school year (RPC)

## Parent
`tickets/03-draft-engine/context.md`

## Why this ticket exists
Each August a school starts a new year: archive last year's student leaders and book lists, copy the terms (dates left blank), set the new theme. The design (§11.23) makes this a four-step wizard. The multi-row logic belongs in the database so it is one reviewable operation and shares the draft engine's undo/restore.

## What you will have at the end
Migration `20260101007000_year_rollover.sql`:
- `preview_school_year_rollover(school, options jsonb)` returning the counts the wizard shows in step 2
- `start_school_year_to_draft(school, label, starts_on, ends_on, options jsonb)` writing the whole rollover into the caller's draft as ordinary changes
- Terms may have blank dates (already nullable since backend 07)

## What this builds on
Tickets 05, 07, 08, 10, 17, 18.

## Key concepts
**It writes a draft, not live rows.** The admin reviews the 20-odd changes on the normal review screen and can undo or restore them like any edit; only publish makes the new year live. School admins only (`can_publish`).

**What it records**
| Option (each untickable) | Changes recorded |
|---|---|
| Create the year | `create school_years` (`is_current = false`) |
| Archive student leaders of the current year | `archive` for each `people` row where `category = 'student'` and `school_year_id` = current |
| Archive book lists | `archive` for `documents` where `type = 'book_list'` and `school_year_id` = current |
| Copy terms with blank dates | `create terms` for the new year with the same names and `starts_on/ends_on = null` |
| Theme of the year | `update school_years` `theme_text`, `theme_reference`, `hero_media_id` (all optional) |
| Make it the current year | `update` old year `is_current = false` **then** new year `is_current = true` (ordered so the unique index never sees two) |
| Staff, teams, uniforms, admissions | left untouched |

**Options are one jsonb object** (`archive_students`, `archive_book_lists`, `copy_terms`, `make_current`, `theme_text`, `theme_reference`, `hero_media_id`); PostgREST passes composite types poorly. Missing booleans count as false.

**Order matters.** Publish folds a created row's later field updates into its insert, so the old year's `is_current = false` is recorded **first**, before the year `create`; the new year's `is_current = true` is last.

**Blank term dates.** The calendar page already has a "dates to be confirmed" state (design system §6.8), so `terms.starts_on` and `ends_on` become nullable, with a check that both are null or both set and ordered.

## Affected files
- `backend/supabase/migrations/20260101007000_year_rollover.sql`
- pgTAP test file: paused (CLAUDE.md, tests paused)
- Nothing to alter on `terms`: backend 07 already made the dates nullable

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.23, §6.8
- `sunland-design-pdfs/03_admin/` (year rollover flow is specified in the design system; no PDF)
- `docs/schema.md` §2.11
