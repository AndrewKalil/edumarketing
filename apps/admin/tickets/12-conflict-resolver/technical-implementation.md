# Ticket 12 — Technical implementation

`ConflictRow` shows: item label, field label, the **published** value (live now), the **draft** value, who published (from `site_versions` + draft), and two radio options (`RadioGroup` from shared-components). Values render via `describeValue(field, value)` in `~utils` (dates, booleans, media thumbnails, markdown excerpts).

`useConflicts(draftId)`: conflicted changes + live values for the same fields (one query per table, batched by table). `onResolveHandler` calls `resolve_conflict` per change as chosen; "Resolve all" is a sequence with progress; when none remain, invalidate the draft and the banner disappears.

Owner without admin rights: `ConflictBanner` only, with **Start from scratch** (confirmation modal: "This discards all {n} changes in this draft.") → `discard_draft`.

## Tests
- Owner sees banner + read-only list; admin sees resolver
- Choices per row incl. deleted-underneath (only one option)
- Resolving all returns the draft to its prior status (open/submitted) and re-enables editing/submitting
- "Redundant change removed" note shown when drops occurred
- Start from scratch confirmation and discard
- axe
