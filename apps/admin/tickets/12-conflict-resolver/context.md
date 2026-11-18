# Ticket 12 — Conflict resolver

## Parent
`tickets/07-admin-draft-workflow/context.md`

## Why this ticket exists
When one draft is published while another is open and they touched the same field differently, the database marks the second draft **conflicted**. The owner must be told plainly, and an admin needs a tool to resolve it; otherwise the only options are "ask an admin" or "start from scratch".

## Scope note (decided while planning 09–11)
The owner-side **conflict banner** with **Start from scratch** and the read-only state are built in ticket 11 (`ConflictBanner`), because a conflicted draft must not look editable. This ticket is left with the admin **Resolve conflicts** view and the "already published" note; skip the owner banner below.

## What you will have at the end
- (Built in ticket 11) The conflicted state for the draft owner: banner "This draft clashes with changes published on {date}. Ask a school admin for help, or start from scratch." with **Start from scratch** (discard)
- For admins: a **Resolve conflicts** view listing each clashing field with "Published" vs "Draft" values and a choice per field
- Draft returns to `open`/`submitted` once all conflicts are resolved

## What this builds on
Tickets 09–11; backend 18 (`merge_open_drafts`, `resolve_conflict`).

## Key concepts
**What counts as a conflict.** Same field changed differently, or the row was deleted/archived underneath. Different fields of the same row merge silently; identical values are dropped as redundant (the owner sees a small note "1 change was already published and was removed from your draft").

**Choices** (admin only): **Use published value** (drop my change) or **Keep draft value** (overwrite on publish). For a row deleted underneath, only **Use published** (drop) is available.

**Not silent.** The owner sees which items clashed (read-only list) so they can re-enter anything that matters after discarding.

## Affected files
`src/pages/ConflictsPage/*`, `src/components/ConflictRow/*`, services `drafts` (`resolveConflict`, `getConflictedChanges`, `getDroppedChanges`), `SchoolRoutePath.Conflicts` + route. (`ConflictBanner` comes from ticket 11.)

## References
- `docs/schema.md` §2.11 (merge table)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §12.3
- Backend `18-draft-engine-rpcs`
- `tickets/07-admin-draft-workflow/context.md` "Shared decisions" (wins over anything in this ticket that disagrees)
