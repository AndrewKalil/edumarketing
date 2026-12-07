# Ticket 26 — QA checklist

- [ ] `curl <functions-url>/health` returns `{ ok: true, time }` and no rebuild detail
- [ ] With the service-role token it also returns rebuild detail
- [ ] Stop the database (`pnpm db:stop` the DB container only) → returns 503
- [ ] Five failed rebuilds in a row → `degraded: true`
- [ ] POST returns 405
- [ ] `OPTIONS` preflight returns 204 with CORS headers for an allowed origin

Moved out: `platform_health()` checks go to ticket 28 (needs `platform_status`). `deno test` dropped while tests are paused.
