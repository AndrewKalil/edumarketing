# Ticket 26 — QA checklist

- [ ] `curl <functions-url>/health` returns `{ ok: true, time }` and no rebuild detail
- [ ] With the service-role token it also returns rebuild detail
- [ ] Stop the database (`pnpm db:stop` the DB container only) → returns 503
- [ ] Five failed rebuilds in a row → `degraded: true`
- [ ] POST returns 405
- [ ] `platform_health()` works for a platform admin and is refused for a school admin
- [ ] `deno test` passes
