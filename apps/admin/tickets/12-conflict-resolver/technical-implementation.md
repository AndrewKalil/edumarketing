# Ticket 12 — Technical implementation

Tests are paused (project `CLAUDE.md`): no test files. The behaviour list at the end is what QA walks by hand.

## Reality checks
Verified against `20260101001400_draft_merge.sql`, `…001200_draft_lifecycle.sql`, and tickets 09–11 as aligned.

1. **The owner side is already built in ticket 11.** `ConflictBanner` (read-only state, "clashes with changes published on {date}", **Start from scratch** via `discard_draft`) ships with 11. This ticket adds only the admin resolver and the "already published" note.
2. **`resolve_conflict(p_change, p_choice)`** takes `'keep_mine'` or `'use_published'`, needs `can_publish`, and applies to **every** conflicted change of the same `(table, row, field, op)` in that draft. `keep_mine` is refused (`22023 'Row no longer exists'`) when the live row is gone, so a row deleted underneath offers only **Use published**. When the last conflicted change is resolved, the draft returns to `submitted` if `submitted_at` is set, else `open`.
3. **Conflicted changes are not loaded by `getCurrentDraft` or `getDraftForReview`** (both read `pending`/`undone`). This ticket adds `getConflictedChanges(draftId)` (`state = 'conflicted'`) to the drafts service and extends the review data with them where needed.
4. **Who can open it.** Admins reach conflicted drafts from the Approvals page (ticket 11 lists `conflicted` drafts with a **Resolve** link that this ticket enables; the link is hidden until the route exists). The owner of a conflicted draft who is not an admin sees the banner only.
5. **"Redundant change removed" has no stored marker.** `merge_open_drafts` sets such changes to `dropped`. The note is derived: the review data also reads `dropped` changes of the draft and shows "{n} change(s) were already published and removed from your draft." once, dismissed locally.
6. **Live values for the "Published" column** come from the live table by key (`~services` read per table, batched by table); `describeValue` for dates, booleans and text uses the domain `formatValue`. Media thumbnails and markdown excerpts wait for the content tickets (same rule as ticket 10, reality check 9).

## Service additions (`~services/drafts/`)
`resolveConflict({ changeId, choice })` (`DraftRpc.ResolveConflict`, typed error), `getConflictedChanges(draftId)`, `getDroppedChanges(draftId)`; `ConflictChoice` enum (`KeepMine = "keep_mine"`, `UsePublished = "use_published"`).

## Resolver (`~pages/ConflictsPage/`, route `SchoolRoutePath.Conflicts`, capability publish)
`ConflictRow` shows item label, field label, the **published** value, the **draft** value and two radio options (`RadioGroup` from shared-components); only **Use published** for a deleted row. `useConflicts(draftId)`: conflicted changes + live values. `onResolveHandler` calls `resolve_conflict` per chosen change; "Resolve all" is a sequence with progress; when none remain, invalidate `DRAFT_QUERY_KEYS.all` and the approvals list.

## As built (differs from the plan above)
- Route `conflicts` (`SchoolRoutePath.Conflicts`) is open to any member: an admin passes `?draft=<id>` and gets the choices; the owner of a conflicted draft opens it from `ConflictBanner` ("See what clashed") and gets a read-only list. No `~/components/ConflictRow`: `ConflictRow` is a sibling of `ConflictsPage`.
- "Resolve all" is the only submit: pick a choice on every row, then one button settles them in sequence ("Resolving 2 of 5").
- Published values come from `getLiveRows` (one `select *` per table, singleton tables keyed by `school_id`); shown with domain `formatValue`.
- The "already published" note is `DroppedChangesNote` on the Review screen (owner only), from `getDroppedChangeCount`; dismissed locally.

## Verification (no tests)
`pnpm --filter admin typecheck`, `pnpm --filter admin lint` (zero warnings), then QA with two drafts and scratchpad SQL.

## Behaviour list (walked in QA)
- Owner sees the banner (ticket 11) and a read-only list; admin sees the resolver
- Choices per row, including deleted-underneath (one option)
- Resolving all returns the draft to its prior status (open/submitted) and re-enables editing/submitting
- "Redundant change removed" note shown when drops occurred
- axe
