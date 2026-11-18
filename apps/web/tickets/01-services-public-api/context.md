# Ticket 01 — Services over public_api

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
Pages must never talk to Supabase directly. A services layer reads from the `public_api` views and RPCs and returns domain types, so components stay data-source-agnostic (and a future backend swap touches only this folder).

## What you will have at the end
- One service module per data set: `school`, `events`, `terms`, `announcements`, `documents`, `people`, `lunch`, `athletics`, `uniforms`, `admissions`, `academics`, `about`, `pageSections`
- Query keys as constants, react-query hooks per page (not per table: pages ask for what they need)
- A `SchoolProvider` exposing the resolved school to the tree
- Quiet failure behaviour: if the live database is unreachable, built content stays and the console gets a warning

## What this builds on
Tickets 00; backend 19 (`public_api`); `packages/domain` types and rules.

## Key concepts
**Resolved image columns.** The views return `imagePath`, `imageAlt`, `imagePosition` already; services pass them straight through. A helper turns a storage path into a public URL and `srcset` (`getResponsiveVariantPath`, backend ticket 20).

**Visibility is already applied in SQL.** Services do not re-filter published/expired, only sort with domain helpers (`sortEvents`, `sortAnnouncements`) and recompute time-based states after hydration (`isEventPast`), because pre-rendered HTML can be hours old.

**Initial data and refresh.** At build time the route loader fetches and the HTML contains the content. On the client, react-query is seeded with that data (`initialData`) and refetches in the background (`staleTime` short for events/lunch, long for static copy).

**School resolution.** `VITE_SCHOOL_SLUG` now; later `get_school_by_hostname(window.location.hostname)` (kept behind one function `resolveSchoolSlug`).

## Affected files
`src/services/<entity>/{<entity>.ts,<entity>.types.ts,<entity>.constants.ts,index.ts}`, `src/providers/SchoolProvider/*`, `src/hooks/*`

## References
- `~/.claude/knowledge_center/frontend/06-services.md`, `04-state-management.md`
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §2.2, §3
- Backend ticket `19-public-api`
