# Ticket 01 — Domain types

## Parent
`tickets/04-domain-package/context.md`

## Why this ticket exists
Both apps need the same camelCase shapes for content. The database types are generated and snake_case; hand-writing parallel interfaces would drift. This ticket derives the domain types from the generated `Database` type, so a column change in a migration changes the types everywhere, and adds the few TypeScript enums the rules need.

## What you will have at the end
- `Camelize<T>` utility type (deep, handles arrays and `Json`)
- Row types per table and per `public_api` view, camelized: `Event`, `Announcement`, `Person`, `LunchWeek`…, plus `Public*` variants for the views
- TypeScript enums mirroring the database enums (`SectionKey`, `MemberRole`, `ContentKind`…), each with a **compile-time exhaustiveness check** against the generated enum type
- Draft types: `Draft`, `DraftChange`, `ChangeOp`, `ChangeState`

## What this builds on
Ticket 00; backend ticket 00 (`db:types`) and the migrations that define the tables.

## Key concepts
**Why enums here.** Project standard: enums, not string unions, for domain values (`SectionKey.Lunch`). The SQL side is the source of truth; a type-level assertion fails compilation if the TS enum and the DB enum differ in either direction.

**Derive, don't write.** Use `Database["public"]["Tables"]["events"]["Row"]` and `Camelize` it. Hand-written fields only where the app adds meaning (e.g. `isPast` on public events comes from the view).

**Domain vs service types.** Services (in the apps) map rows to these types; components import from `@edumarketing/domain`.

## Affected files
`packages/domain/src/types/{types.ts,camelize.ts,camelize.types.ts,enums.ts,rows.ts,public.ts,draft.ts,index.ts}` and tests

## References
- `docs/schema.md` §2.3–§2.11
- `sunland-website-project/content/content-model.ts` (original shapes, for intent only)
- `~/.claude/knowledge_center/general/04-typescript.md`, `frontend/06-services.md` (type derivation)
