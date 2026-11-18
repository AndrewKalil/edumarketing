# Ticket 32 — Edge function: preview-snapshot

## Parent
`tickets/09-edge-functions-storage/context.md`

## Why this ticket exists
The admin preview renders the real public pages with a **draft applied**, addressed by a URL (`/__preview?draftId=…`) so it updates in real time and works at any width, on any device where the person is signed in. The public site reads only `public_api` (anonymous), which cannot see drafts. This function returns the public-shaped content **with a draft applied**, for a caller who is allowed to see that draft.

## What you will have at the end
`functions/preview-snapshot/` that, for a signed-in caller, returns a `PublicSnapshot` for one page (or "unchanged" when nothing moved since the caller's last fetch), built by the same pure function the admin tests against the real `public_api` views (`packages/domain/08-public-snapshot`).

## What this builds on
Tickets 17, 18, 19, 23 (`_shared`); `packages/domain/tickets/08-public-snapshot`.

## Key concepts
**No service key.** The function reads with the **caller's own JWT**, so row-level security decides what is visible: members read their school's rows (including archived and not-yet-live ones), and draft changes are readable only by the draft's owner or a school admin (`changes_read` policy, ticket 17). The function adds no permissions of its own.

**Same code as the tests.** The snapshot is produced by `buildPublicSnapshot` from `@edumarketing/domain`, which has a contract test against `public_api`. The function is a thin wrapper: parse → read tables for the page → read the draft's pending changes → build → respond.

**Per-page tables.** `PREVIEW_TABLES_BY_PAGE` (a constant in `packages/domain`) lists the tables each public page needs (calendar: `events`, `terms`, `school_years`, `page_sections`, `page_section_items`, `media`, …), so a preview of one page reads a handful of small tables, not the whole school.

**Cheap real time.** The response carries `seq` (highest pending change in the draft) and `siteVersion`. The web preview sends back `sinceSeq`/`sinceVersion`; if neither moved, the function answers `{ unchanged: true }` without building anything. The admin additionally nudges the iframe after each successful autosave, so changes appear within about a second; a 10-second poll is the fallback.

**Deno compatibility of the domain package.** `packages/domain` is plain TypeScript, but its extensionless relative imports and `ramda` bare import need configuration in Deno. **Spike first (half a day):** try `--unstable-sloppy-imports` plus an import map (`ramda` → `npm:ramda`). Fallback: bundle the domain package with esbuild in CI into `functions/_shared/domain.bundle.js` and import that. Record the decision in this ticket.

## Affected files
`backend/supabase/functions/preview-snapshot/{index.ts,handler.ts,schema.ts,handler.test.ts}`, `backend/supabase/functions/import_map.json` (or the bundle step), `packages/domain/src/snapshot/previewTables.constants.ts`

## References
- `docs/schema.md` §2.11, §2.12
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.22
- `packages/domain/tickets/08-public-snapshot`, `apps/web/tickets/16-preview-mode`, `apps/admin/tickets/13-preview`
