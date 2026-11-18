# Ticket 24 — QA checklist

- [ ] `curl` a valid POST to the local function → `{ ok: true }`; a row appears in `messages`; an email appears in Inbucket addressed to the school with `reply-to` = sender
- [ ] Posting with `company` filled returns 200 and stores nothing
- [ ] Invalid email returns 422 with `errors.email` using the design-system copy
- [ ] A topic not in the school's list returns 422
- [ ] The sixth post within an hour from the same IP returns 429
- [ ] With the email service unreachable: the response is still `{ ok: true }` and the row has `was_emailed = false`
- [ ] `<script>alert(1)</script>` in the message is escaped in the email
- [ ] The stored `ip_hash` is not the raw IP
- [ ] A request from a non-allowed `Origin` gets no CORS allow header
- [ ] `authenticated` cannot execute `contact_recent_count` or `unsent_messages`
- [ ] `deno test` passes
- [ ] `pnpm db:test` passes
