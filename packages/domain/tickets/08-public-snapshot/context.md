# Ticket 08 — Public snapshot builder

## Parent
`tickets/04-domain-package/context.md` (used by backend `32-edge-preview-snapshot`; listed in `tickets/56-tier-two-launch` as row 11b)

## Why this ticket exists
The admin **Preview** must show exactly what visitors will see once a draft is published. The real site reads `public_api` views; a preview has raw rows plus pending draft changes. A pure function that turns "rows with the draft applied" into the same shape the views return lets the `preview-snapshot` edge function (backend ticket 32) feed the real public pages, and a contract test proves it matches the SQL views. The function runs in Deno, so this package must stay portable: no Node APIs, no `~` aliases, no browser APIs.

## What you will have at the end
- `buildPublicSnapshot({ rows, changes, now, timezone })` returning `PublicSnapshot`: the same data the public hooks load (school, events, announcements, people, lunch week, …) with draft changes applied, visibility rules applied, media resolved
- `resolveMedia(mediaRows, mediaId)` giving `imagePath` / `imageAlt` / `imagePosition` like the views
- `PREVIEW_TABLES_BY_PAGE` (public path → tables the page needs) and `getPreviewTables(path)`, used by the edge function so a client can never request an arbitrary table
- A contract test: for the seed (no draft) the snapshot equals the real `public_api` output (captured as JSON from the local database)

## What this builds on
Tickets 01, 02, 04, 07 (overlay: `applyDraftChanges` in `src/draft`, built), `src/visibility`, `src/lunch`, `src/media`.

## Scope as of 2026-12 (re-checked against the code)
- Mirror targets are the **25 views and 4 functions** in `backend/supabase/migrations/*public_api*`: views `schools, events, announcements, documents, people, terms, honours, teams, fees, principles, history_items, about_reasons, admission_steps, admission_dates, required_documents, course_levels, course_subjects, course_cells, timetable_schedules, timetable_slots, uniform_groups, uniform_options, payment_methods`; functions `get_current_lunch_week, get_upcoming_events, get_school_by_hostname, get_site_version`. The old ticket text (lunch tables, "pageSections") predates these; the views are the source of truth.
- Output shape is the **camelized rows the site's `~services` layer already receives** (`apps/sites/sunland/src/services/*`), so the site can swap its data source with no component change. Read those services before writing `PublicSnapshot`.
- Consumer ticket moved: `apps/sites/sunland/tickets/15-preview-mode` (was `apps/web/tickets/16-preview-mode`).
- Split if it grows: row 11b may land as two commits (core views, then parents/pages views).
- Deno is not installed on this machine; the Deno portability test stays unticked until it is.

## Key concepts
**Same rules, one implementation each side.** Visibility is already mirrored (ticket 02); this ticket adds the join/shape mirroring. If a view changes (backend ticket 19), the contract test fails until the snapshot builder follows.

**Reads live + overlay.** `applyDraftChanges` (ticket 07) runs per table, then each public rule filters, then joins resolve media and parents.

**Pure.** No fetch, no clock; `now` and `timezone` are inputs.

## Affected files
`packages/domain/src/snapshot/{snapshot.ts,snapshot.types.ts,snapshot.utils.ts,snapshot.test.ts,index.ts}`, `packages/domain/contracts/public-api-seed.json` (generated from the local DB by `scripts/capture-public-api.ts`)

## References
- Backend `19-public-api` (view definitions to mirror)
- `docs/schema.md` §2.12
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.22 (preview)
