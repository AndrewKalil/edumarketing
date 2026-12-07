# Ticket 26 — QA checklist

- [x] `curl <functions-url>/health` returns `{ ok: true, time }` and no rebuild detail
- [x] With the service-role token it also returns rebuild detail
- [x] Stop the database (`pnpm db:stop` the DB container only) → returns 503
- [x] Five failed rebuilds in a row → `degraded: true`
- [x] POST returns 405
- [x] `OPTIONS` preflight returns 204 with CORS headers for an allowed origin

Moved out: `platform_health()` checks go to ticket 28 (needs `platform_status`). `deno test` dropped while tests are paused.
