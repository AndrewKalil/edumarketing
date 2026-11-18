# Ticket 01 — QA checklist

- [ ] `pnpm db:types` followed by `pnpm --filter @edumarketing/domain typecheck` passes
- [ ] Adding a value to a DB enum (try it locally, then revert) makes typecheck fail until the TS enum is updated
- [ ] Removing a TS enum member makes typecheck fail
- [ ] `Event`, `Announcement`, `Person`, `LunchWeek`, `PublicEvent` exist and have camelCase keys
- [ ] A jsonb column such as `themeTokens` keeps its original inner keys
- [ ] No hand-written interface duplicates a table's columns (reviewed)
- [ ] `lint` and `test` pass; every export is named
