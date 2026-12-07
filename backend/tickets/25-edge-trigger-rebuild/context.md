# Ticket 25 — Edge function: trigger-rebuild

## Parent
`tickets/09-edge-functions-storage/context.md`

## Why this ticket exists
The public site is pre-rendered. After a publish, the static HTML must be rebuilt so search engines and link previews see the new content. Rebuilds are rate-limited by Cloudflare (500 builds/month on the free plan), so they must be debounced. Time-based content (upcoming events, this week's lunch) also changes without a publish, so a daily rebuild is needed too.

## What you will have at the end
- `functions/trigger-rebuild/` calling the Cloudflare Pages deploy hook
- Table `rebuild_state` and the debounce rule: at most one rebuild per 5 minutes, never lose a request
- A database webhook that fires on every new `site_versions` row
- A `pg_cron` schedule: tick every minute (fires a pending rebuild once the quiet period has passed) and one daily rebuild at 05:00 America/Nassau

## What this builds on
Tickets 17–18 (`site_versions`), 23 (`_shared`), 24 (`contact` shows the function layout: `index.ts` wires deps, `handler.ts` holds logic, `constants.ts`, `handler.types.ts`).

## Key concepts
**Why not call it from the admin app.** A user could close the tab right after publishing. The webhook is database-driven, so it fires reliably for every publish regardless of the client.

**Debounce with state, not sleeps.** Edge functions cannot wait. The webhook only records `pending = true, requested_at`. A cron tick (every minute) fires the deploy hook if `pending` and `now() - last_fired_at ≥ 5 minutes`, then clears `pending`. Five publishes in two minutes cause one build.

**Per-school vs one build.** While there is one Pages project, a single hook rebuilds everything. Store `school_id` in `rebuild_state` anyway and keep the hook URL in a per-school setting later (`CF_DEPLOY_HOOK_URL` env for now), so adding a second school's own Pages project is configuration, not a rewrite.

**The site must work if the rebuild is late or fails**: pages refresh data on the client after hydration (public API reads in `apps/sites/sunland`).

## Affected files
- `backend/supabase/functions/trigger-rebuild/{index.ts,handler.ts,handler.types.ts,constants.ts,deploy.ts}`
- `backend/supabase/functions/_shared/auth.ts` (adds `assertServiceRole`), `_shared/constants.ts`
- `backend/supabase/config.toml` (`[functions.trigger-rebuild] verify_jwt = true`)
- `backend/supabase/migrations/20260101006600_rebuild_state.sql` (table, claim/record RPCs, publish trigger, guarded cron)

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §3 (rebuild rules), §7 (Cloudflare limits), §13
- `docs/schema.md` §2.12
