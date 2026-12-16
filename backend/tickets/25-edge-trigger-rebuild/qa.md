# Ticket 25 — QA checklist

- [x] After a publish, `rebuild_state.pending` is true for the school
- [x] Five publishes within five minutes produce exactly one deploy-hook call
- [x] A publish after the quiet period fires on the next tick
- [x] A failing deploy hook leaves `pending = true` and the next tick retries
- [x] The daily job fires at 09:00 UTC even with nothing pending
- [x] A request without the service-role token is rejected
- [x] `authenticated` cannot read `rebuild_state` or execute `request_rebuild`
- [x] No secret or hook URL appears in logs
- [x] Locally, resetting the database never calls an external URL
- [ ] `deno check` passes on the function (tests paused)
