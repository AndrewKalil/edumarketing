# Ticket 11 — Submit for approval

## Parent
`tickets/07-admin-draft-workflow/context.md`

## Why this ticket exists
Only school admins and platform admins publish. Everyone else finishes their work and sends it for approval; the admin reviews it on the same screen and publishes, sends it back with a note, or discards it.

## What you will have at the end
- **Submit for approval** (with optional note) for non-admins; the "waiting for approval" state with **Recall** and read-only editing
- An **Approvals** queue for admins (dashboard item, nav badge) and the reviewer view of someone else's submitted draft (same review screen, "Send back" and "Discard" actions)
- The "sent back" state for the editor with the admin's note

## What this builds on
Tickets 03, 09, 10; backend 18 (`submit_draft`, `send_back_draft`, `discard_draft`, plus the `recall_draft` RPC added to ticket 18 by this ticket's backend note).

## Key concepts
**One draft per person.** A submitted draft is theirs until published, sent back or discarded; they cannot start another meanwhile (unique index). While `submitted`, their editing is read-only with a banner: "Your changes are waiting for approval. A school admin will review them." and **Recall** (returns the draft to `open` so they can keep editing).

**Reviewer view.** An admin opens a submitted draft on the review screen; they see the editor's changes (not undoable by the admin: Undo/Restore are the owner's tools); they choose which to publish, or **Send back** (note required) or **Discard**. Publishing a subset leaves the rest in the draft, still submitted.

**Backend note.** Add `recall_draft(p_draft uuid)` to backend ticket 18 (owner only; `submitted → open`; the owner must be able to take the lock). Add its pgTAP test there.

**Notification.** In-app only: the admin's dashboard item and Approvals badge; the editor's banner on next load. (Email notification is out of scope; note for later.)

## Affected files
`src/pages/{ApprovalsPage,ReviewPage}/*` (reviewer mode), `src/components/{SubmitModal,SentBackBanner,AwaitingApprovalBanner}/*`, nav badge wiring

## References
- `docs/schema.md` §2.11 (draft lifecycle diagram)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.1 (no approver role in the original scope; this project adds admin-only publish by the owner's decision), §10
- Backend `18-draft-engine-rpcs`
