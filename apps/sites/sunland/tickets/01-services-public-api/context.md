# Sunland site 01 — Services over public_api

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
Pages never talk to Supabase directly. A services layer reads `public_api` and returns typed data.

## What you will have at the end
- Services `school`, `announcements`, `events`, `people` (later tickets add their own)
- Query keys as constants
- A `SchoolProvider` with the school row
- Built content that stays on screen if a later refetch fails

## What this builds on
Ticket 00; backend 19.

## Key concepts
**Visibility is done in SQL.** Services do not re-filter published or expired rows. They sort with domain helpers, and time-based states are recalculated after load because built HTML can be hours old.

**Seed then refresh.** Route loaders fetch at build time; react-query takes the result as `initialData` and refetches in the browser.

## References
- `~/.claude/knowledge_center/frontend/06-services.md`, `04-state-management.md`
