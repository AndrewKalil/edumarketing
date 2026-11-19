# Ticket 11 — QA checklist

Dev users: `canteen@dev.local` (lunch only), `editor@dev.local`, `admin@dev.local`. Lunch has no screen or table yet, so create the edits with scratchpad SQL (`record_change` on `school_branding`, which the seed has, as a user who can edit it, or as `editor@` where the table allows `any_editor`; note `school_profiles` has no seeded row, so it cannot be published).

- [ ] As an editor with pending changes, **Submit for approval** with a note: toast "Sent for approval."
- [ ] My screens turn read-only with the "waiting for approval" banner; **Recall** brings editing back
- [ ] Submit is disabled with a reason when my draft has no changes
- [ ] As the school admin, the dashboard shows "Drafts waiting for approval" and the TopBar Approvals button shows 1; both lead to the Approvals page
- [ ] The Approvals page lists the draft with author, areas, change count and time; the dialog from the button links to the same review
- [ ] Opening it shows the editor's changes and note; Undo/Restore are not offered; I can publish a subset and the rest stays submitted
- [ ] **Send back** requires a note; the editor then sees the note and can edit again; **Dismiss** clears it
- [ ] Re-submitting a sent-back draft clears the previous note
- [ ] **Discard** asks for confirmation (with the count) and removes the draft from the list
- [ ] An editor (non-admin) cannot publish even by calling `/review?draft=<id>` directly (sees only their own draft)
- [ ] While my draft is submitted I cannot start a second draft (inputs read-only; no `23505` error appears)
- [ ] A draft marked conflicted (SQL) shows the clash banner, read-only, and **Start from scratch** discards it after confirmation
- [ ] Open drafts older than 7 days appear on the Approvals page without a Review link
- [ ] axe clean
