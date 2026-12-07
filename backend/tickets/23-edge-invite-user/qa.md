# Ticket 23 — QA checklist

Run `pnpm functions:serve` and `pnpm db:start` first. Local mail appears at the Inbucket URL printed by `pnpm db:start`.
Verified 2026-12-07 by script against the local stack (API on :54421, mail on :54424). Note: the dev seed password hashes did not log in until reset by hand; `db:reset` re-seeds them.

- [x] As an editor, `POST /invite-user` returns 403
- [x] As a school admin, inviting a new email returns `{ ok: true, status: 'invited' }` and an email arrives in Inbucket
- [x] Clicking the invite link signs the person in; their invitation shows `accepted_at`
- [x] Inviting an email that already has an account returns `status: 'added'` and sends the "added" email
- [x] Inviting the same pending email twice returns 409 with "Already invited"
- [x] A `section_editor` invite with no sections returns 422
- [x] Resend sends a new email and resets the invitation expiry
- [x] The response never includes a token or action link
- [x] `deactivate-user` sets `is_active = false` and the person's next request is refused
- [x] Deactivating the last active school admin is rejected with "Every school needs at least one admin"
- [x] `authenticated` cannot execute `add_member`, `find_user_by_email` or `end_user_sessions`
- [x] `deno check` passes for `_shared` and both functions
- [x] `pnpm db:reset` applies the new migration cleanly
