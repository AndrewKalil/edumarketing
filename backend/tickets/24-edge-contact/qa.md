# Ticket 24 — QA checklist

- [ ] `curl` a valid POST to the local function → `{ ok: true }`; a row appears in `messages`; an email appears in Inbucket addressed to the school with `reply-to` = sender (row verified; email not: local stack has no Resend key or Inbucket route)
- [x] Posting with `contactHpField` filled returns 200 and stores nothing
- [x] Invalid email returns 422 with `errors.email` using the design-system copy
- [x] A topic not in the school's list returns 422
- [x] The sixth post within an hour from the same IP returns 429
- [x] With the email service unreachable: the response is still `{ ok: true }` and the row has `was_emailed = false`
- [x] `<script>alert(1)</script>` in the message is escaped in the email
- [x] The stored `ip_hash` is not the raw IP
- [x] A request from a non-allowed `Origin` gets no CORS allow header
- [x] `authenticated` cannot execute `contact_recent_count` or `unsent_messages`
