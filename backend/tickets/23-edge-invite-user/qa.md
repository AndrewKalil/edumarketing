# Ticket 23 — QA checklist

Run `pnpm functions:serve` and `pnpm db:start` first. Local mail appears at the Inbucket URL printed by `pnpm db:start`.

- [ ] As an editor, `POST /invite-user` returns 403
- [ ] As a school admin, inviting a new email returns `{ ok: true, status: 'invited' }` and an email arrives in Inbucket
- [ ] Clicking the invite link signs the person in; their invitation shows `accepted_at`
- [ ] Inviting an email that already has an account returns `status: 'added'` and sends the "added" email
- [ ] Inviting the same pending email twice returns 409 with "Already invited"
- [ ] A `section_editor` invite with no sections returns 422
- [ ] Resend sends a new email and resets the invitation expiry
- [ ] The response never includes a token or action link
- [ ] `deactivate-user` sets `is_active = false` and the person's next request is refused
- [ ] Deactivating the last active school admin is rejected with "Every school needs at least one admin"
- [x] `authenticated` cannot execute `add_member`, `find_user_by_email` or `end_user_sessions`
- [x] `deno check` passes for `_shared` and both functions
- [ ] `pnpm db:reset` applies the new migration cleanly
