# Ticket 11 — Technical implementation

Tests are paused (project `CLAUDE.md`): no test files. The behaviour list at the end is what QA walks by hand.

## Reality checks (what the DB and code actually do)
Verified against `20260101001200_draft_lifecycle.sql`, `…001300_draft_publish.sql`, `…001400_draft_merge.sql` and the ticket 06/08 code.

1. **`recall_draft` already exists** (ticket 18). The "backend note" in the first plan is obsolete. It only flips `submitted → open`; it does **not** take the lock (backend 18's wording was wrong, fixed in backend 33).
2. **`submit_draft(p_draft)` has no note and `drafts` has no note column.** Backend 33 adds `drafts.submit_note`, `submit_draft(p_draft, p_note default null)` (also clears the old `review_note`) and `dismiss_review_note(p_draft)`. `send_back_draft` stores the admin's note in `review_note` and returns the draft to `open`; the lock is not touched.
3. **Submit deletes the owner's lock; a draft with no pending changes or with conflicted changes is refused** (`22023 'Draft has no changes'` / `'Draft has conflicts'`). The submit button is disabled when `pendingCount === 0`; the server messages map to short copy anyway.
4. **The unique index is `(school_id, owner_id) where status in (open, submitted, conflicted)`.** While submitted, `record_change` would try to insert a second draft and fail with `23505` (untyped). The UI prevents it: ticket 09's `useIsReadOnly()` is true for `Submitted`.
5. **Publishing someone's submitted draft needs only `can_publish`** (no lock, no ownership). Partial publish keeps the draft `submitted` with the rest pending. Undo/Restore are the owner's tools (they need the lock and ownership), so reviewer mode hides them; `publish_changes`, `send_back_draft` and `discard_draft` are the reviewer's.
6. **`discard_draft` is allowed for the owner (any non-published state) and for `can_publish`.** It marks pending and conflicted changes `undone`.
7. **The Approvals button and dashboard counts already read submitted drafts.** `ApprovalsButton`/`ApprovalsDialog` exist (ticket 06) over the provisional `SubmittedDraft` type and the stub `useSubmittedDrafts()`. The dashboard's "Drafts waiting for approval" and "Drafts older than 7 days" items link to `SchoolRoutePath.Review`, which for an admin means *their own* draft, not the approvals list. Fix: add `SchoolRoutePath.Approvals = "approvals"` (`ApprovalsPage`) and point both items there. "Nav badge" in the first plan is the TopBar Approvals button (there is no sidebar badge); it stays and shows the real count.
8. **No table → section map exists in the domain** (the first plan assumed one). Registered tables today are `school_profiles`, `school_branding`, `school_years`, `media` (admin / any-editor tables, no section). `SubmittedDraft.sections: SectionKey[]` becomes `areas: string[]`, built from `CHANGE_TABLE_LABELS` (ticket 10) over the distinct `table_name`s of the draft's pending changes. Content tickets add their tables to that map.
9. **Reading other people's drafts is allowed for school admins** (`drafts_read`, `changes_read`), and `profiles_read` lets them read co-members' names. `owner_id` points to `auth.users`, so names come from a second `profiles` query.
10. **A merge can turn a submitted draft `conflicted` after another publish.** The owner then sees the conflict banner (below) and the draft leaves the approvals list.
11. **Open drafts of other people cannot be published by an admin** (only `submitted` ones). The approvals page lists open drafts older than 7 days as information only (matches the dashboard item), with no review link.
12. **Conflicted drafts of others also appear on the approvals page**, tagged "Clash", so an admin can find them. Their **Resolve** link points to ticket 12's route and is not rendered until that route exists.

## Service additions (`~services/drafts/`)
```
drafts.ts            + submitDraft, recallDraft, sendBackDraft, discardDraft, dismissReviewNote, getApprovalDrafts
drafts.constants.ts  + DraftRpc.SubmitDraft | RecallDraft | SendBackDraft | DiscardDraft | DismissReviewNote; DRAFT_QUERY_KEYS.approvals(schoolId)
drafts.types.ts      + ApprovalDraft ({ id, ownerId, ownerName, status, submittedAt, createdAt, note, changeCount, areas })
```
RPCs use `supabase.rpc` and throw `DraftRpcError`. `getApprovalDrafts(schoolId)`: `drafts where school_id and owner_id <> me and status in (submitted, open, conflicted)` with embedded pending `draft_changes(table_name, state)` (counts and areas computed in `drafts.utils.ts`), plus the `profiles` read. `useSubmittedDrafts()` keeps its name and returns `ApprovalDraft[]` filtered to `submitted`, for admins only (`enabled: can.publish()`), `refetchInterval` 30 s, focus refetch. `~types/drafts.ts` `SubmittedDraft` is replaced by the service type.

## Submit flow
`SubmitModal` (antd `Modal`, `destroyOnHidden`, shared `Input` as textarea, optional note, max length constant) opened from the `PublishBar` for non-admins. Confirm → `submitDraft(draftId, note)` → toast "Sent for approval." → invalidate `DRAFT_QUERY_KEYS.all`, approvals, dashboard. The provider then reports `draftStatus === Submitted` and the screens go read-only.

## States (banners, via ticket 09's `DraftBanners`)
| Draft status | Owner sees | Admin sees |
|---|---|---|
| `open` | normal editing | nothing special |
| `submitted` | `AwaitingApprovalBanner`: "Your changes are waiting for approval. A school admin will review them." + **Recall**, read-only | in Approvals |
| `open` + `reviewNote` | `SentBackBanner` with the note and **Dismiss** (`dismiss_review_note`) | — |
| `conflicted` | `ConflictBanner`: "This draft clashes with changes published on {date}. Ask a school admin for help, or start from scratch." + **Start from scratch** (confirm modal, `discard_draft`). Read-only. The admin resolver is ticket 12 (not built here) | — |

`{date}` = `drafts.updated_at` (set when the merge marked it). Banner priority is in ticket 09.

## Approvals page (`~pages/ApprovalsPage/`)
Route `SchoolRoutePath.Approvals`, requires `Capability.PublishDraft` (`RequireScreen` with that capability, entry in `SCHOOL_SCREEN_ROUTES`). Table/list of `getApprovalDrafts`: author, areas, changes, submitted time, status tag; **Review** link (`/review?draft=<id>`) only for `submitted`. The TopBar `ApprovalsDialog` stays as the quick inbox and links to the same URL.

## Reviewer mode on the review screen (data path built in ticket 10)
- Header: "Changes from {ownerName}" and their `submitNote`
- Undo and Restore hidden
- Actions: **Publish selected**, **Send back** (modal, note required, `send_back_draft`), **Discard** (confirm modal with the count, `discard_draft`). After send back / discard: toast, invalidate, navigate to Approvals
- A draft that is no longer `submitted` (recalled, conflicted, published meanwhile) shows "This draft is no longer waiting for approval." with a link back to Approvals
- No editing inside someone else's draft

## Verification (no tests)
`pnpm --filter admin typecheck`, `pnpm --filter admin lint` (zero warnings), then walk `qa.md` as `canteen@`/`editor@` and `admin@`.

## Behaviour list (walked in QA)
- Non-admin sees Submit; admin sees Publish
- Submit with and without a note; empty draft: button disabled with reason; server messages mapped if reached
- Awaiting state is read-only; Recall returns to editing; no second draft can start while submitted
- Approvals page and TopBar button show the real count for admins only; dashboard links land on the Approvals page
- Reviewer mode hides Undo/Restore; Send back requires a note; Discard confirms; the editor sees the note and can Dismiss it; resubmitting clears it
- Partial publish leaves the rest submitted
- Conflicted draft: read-only with Start from scratch
- axe
