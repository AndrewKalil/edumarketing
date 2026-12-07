# Ticket 25 — QA checklist

- [ ] After a publish, `rebuild_state.pending` is true for the school
- [ ] Five publishes within five minutes produce exactly one deploy-hook call
- [ ] A publish after the quiet period fires on the next tick
- [ ] A failing deploy hook leaves `pending = true` and the next tick retries
- [ ] The daily job fires at 09:00 UTC even with nothing pending
- [ ] A request without the service-role token is rejected
- [x] `authenticated` cannot read `rebuild_state` or execute `request_rebuild`
- [x] No secret or hook URL appears in logs
- [x] Locally, resetting the database never calls an external URL
- [ ] `deno check` passes on the function (tests paused)
