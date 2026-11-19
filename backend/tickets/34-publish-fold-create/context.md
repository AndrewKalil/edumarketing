# Ticket 34 — Publish folds a create's edits and skips superseded edits

## Parent
`tickets/03-draft-engine/context.md`

## Why this ticket exists
Building the announcements screen (admin 16) against ticket 18's `publish_changes` exposed three gaps. Ticket 18's migrations are merged, so these are fixed forward.

1. **A bare `create` cannot be inserted.** "Post an announcement" creates the row with an empty title and text, and the person fills them in with field updates. `NOT NULL` and `CHECK` constraints are immediate, so `insert … (title '', body_md '')` fails at the create, before the updates run. The same applies to `year_dates` on a school-year create.
2. **A typo fixed later still fails the publish.** Updates apply in order; an earlier value that breaks a constraint (a bad link, replaced by a good one) fails even though the final value is valid.
3. **Noisy errors.** When a create fails, every later edit of that row reports "Row … no longer exists".

## What you will have at the end
Migration `20260101001900_publish_fold_create.sql`:
- `fold_updates_into_create(create_change, selected_ids)` returns the latest selected update of each field of the created row.
- `publish_changes` merges that into the create's `new_value` before inserting.
- An update replaced by a later selected update of the same field is skipped.
- Later changes of a row whose create failed are skipped, so the summary lists the real cause once.

## What this builds on
Tickets 17, 18 and 33.

## Key concepts
**Fold only what is safe.** Updates whose own dependencies include another row created in this draft (an attachment link to a new document) are not folded: that row may not exist at the create's position. They still apply afterwards, in order.
**Same end state.** Folding and skipping never change the final row, only whether publishing can reach it.
**Partial selection stays honest.** If the person unselects the edits that fill a required field, the create alone is inserted and fails with the real constraint message.

## Affected files
`backend/supabase/migrations/20260101001900_publish_fold_create.sql`
