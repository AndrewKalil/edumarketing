# Ticket 30 — Technical implementation

Query: `activity_log` joined with `profiles` (name) ordered by `created_at desc`, paginated (cursor by id), filters: section, person, date range (`from`/`to` in school time converted to UTC). Row titles resolved in a second batched query per table for the visible page (`resolveActivityTitles(rows)`), cached.

`buildActivitySentence(entry, labels)` pure util: names the person (or "Someone" when the profile is gone), the verb, the item title in quotes, the section label, relative time; no pronouns.

## Tests
Sentence building for each action; deleted item fallback; filter-to-query mapping incl. timezone; section-editor scoping (only their sections returned, as enforced by RLS in an integration test against the local DB); pagination; empty state; axe; 390px.
