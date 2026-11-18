# Ticket 21 — Seed data

## Parent
`tickets/02-content-schema/context.md`

## Why this ticket exists
Local development, tests and the first staging deployment need realistic content. The handoff ships `sunland-seed.json` with Sunland's real structure (and `[bracketed]` placeholders for facts the school must confirm). This ticket turns it into SQL for the new schema and adds development users for every role.

## What you will have at the end
- `scripts/generate-seed.ts`: reads `sunland-website-project/content/sunland-seed.json` and writes `backend/supabase/seed.sql` (deterministic, committed, idempotent)
- `backend/supabase/seed.dev.sql`: development-only auth users and memberships (never run outside local)
- `scripts/seed-media.ts`: uploads the images from `sunland-website-project/design-reference/assets/img/` to local Storage and inserts their `media` rows
- `config.toml` lists both seed files for `supabase db reset`
- A mapping table (below) that documents where every JSON field went

## What this builds on
Tickets 02–16, 20.

## Key concepts
**Seeds write live tables directly** (as `postgres`), bypassing drafts; rows are born published. Audit columns are null.

**Stable ids.** The JSON already contains uuids; reuse them so re-running is idempotent (`insert … on conflict (id) do update`).

**Never invent facts.** Anything in `[square brackets]` is copied verbatim. If the new schema needs a value the JSON lacks (alt text for a photo, say), the generator fails loudly rather than guessing, and the gap is added to a list for the school to confirm (see `sunland-website-project/docs/06_OPEN_QUESTIONS.md`).

**Dev users never reach staging/prod.** `db push` never runs seeds. `seed.dev.sql` is referenced only by the local `config.toml`. Staging gets content through `pnpm seed:staging`, which runs `seed.sql` only.

## Mapping (old → new)
| JSON | New tables |
|---|---|
| `school` | `schools`, `school_profiles`, `school_branding`, `school_years` (theme text/reference/hero) |
| image paths (`hero_image_path`, `crest_path`, photos) | `media` rows + `*_media_id` |
| `events`, `terms` | `events`, `terms` (+ `school_year_id` resolved by label) |
| `announcements`, `documents` | `announcements`, `documents` (+ `media` for files) |
| `lunch_weeks` (nested) | `lunch_weeks` → `lunch_days` → `lunch_items` |
| `people`, `teams`, `honours` | `people` (consent timestamp from `consent_recorded`), `teams`, `honours` |
| `uniform_groups` (nested options) | `uniform_groups`, `uniform_options` |
| `admissions.{steps,dates,fees,required_documents}` | the four admissions tables |
| `courses.columns/rows` | `course_levels`, `course_subjects` (first cell), `course_cells` |
| `timetable` | `timetable_slots` |
| `about.{reasons,history,principles}` | the three About tables |
| `page_content` (39 blocks) | `page_sections` + `page_section_items` per the mapping in ticket 15 |

## Affected files
- `scripts/generate-seed.ts` (+ `.types.ts`, `.utils.ts`, `.test.ts` per file-separation rules)
- `backend/supabase/seed.sql` (generated), `backend/supabase/seed.dev.sql`
- `scripts/seed-media.ts`
- `backend/supabase/config.toml` (`[db.seed].sql_paths`)

## References
- `sunland-website-project/content/sunland-seed.json`, `content-model.ts`
- `sunland-website-project/design-reference/assets/img/` (photos, crest, uniform images)
- `sunland-website-project/docs/06_OPEN_QUESTIONS.md`
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §10.1 (the old import script this replaces)
