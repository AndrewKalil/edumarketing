# Ticket 08 — Technical implementation

Honours grouped by `yearLabel` descending (`groupHonoursByYear` util); teams ordered by `sortOrder`; coach shown from `coachPersonId` (linked person's display name) or `coachName`. `TeamBox` uses a button-less pattern: the photo is decorative-with-caption on hover/focus-within and always visible on touch viewports via `@media (hover: none)`.

## Tests
No teams/honours/join → Empty notes; coach resolution both ways; hover/focus reveal; touch layout; honours grouping; permission-form link present/absent; axe.
