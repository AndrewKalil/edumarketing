# Calendar subscribe: going live

Parents' calendar apps read `https://<school domain>/calendar.ics`. Do these in order, once per school site, before telling parents.

## 1. Database (production Supabase project)
- All migrations are applied.
- Project settings, API: `public_api` is listed under exposed schemas.
- The project cannot pause for inactivity: use a paid plan, or set up the keep-alive in `backend/tickets/28-backups-and-keepalive`. A paused project means the feed fails for everyone.

## 2. Hosting (Cloudflare Pages project)
| Setting | Value |
|---|---|
| Root directory | `apps/sites/sunland` (so `functions/` is picked up) |
| Build command | `pnpm build` |
| Output directory | `dist` |
| `VITE_SUPABASE_URL` | production project URL |
| `VITE_SUPABASE_ANON_KEY` | production anon key |
| `VITE_SITE_URL` | `https://<school domain>`, no trailing slash |

Set the three variables for both Production and Preview. The build reads them, and so does the feed while the site runs.

## 3. Domain
- Connect the school's final domain with HTTPS.
- `VITE_SITE_URL` must match it exactly.
- **Treat the address as permanent.** Changing the domain, or the `/calendar.ics` path, breaks every existing subscription and parents must subscribe again.
- Make sure bot protection, challenges and access rules do not apply to `/calendar.ics`. Calendar apps cannot pass them.

## 4. Check
```
cd apps/sites/sunland
node scripts/check-calendar-feed.mjs https://<school domain>
```
Every line must say `PASS`.

## 5. Real devices
Tick every box under "Live" in `apps/sites/sunland/tickets/20-calendar-subscribe-feed/qa.md`, using an iPhone, a Google account and an Outlook.com account.

## 6. Announce
Only after step 5. Tell parents that changes can take a day or more to appear, and that same-day closures are announced separately.

## If parents report missing or old dates
1. Run the check script.
2. Failing with 503: the database cannot be read. Check the Supabase project is running and the variables are right. Parents keep their existing dates meanwhile.
3. Passing: open the feed and look for the date. If it is there, the parent's app has not refreshed yet.
4. If it is not there: confirm the change was published in the admin. The feed is cached for up to an hour.

## Trying it on your own machine
```
cd apps/sites/sunland
cp .dev.vars.example .dev.vars      # fill in the local anon key
pnpm build
pnpm preview:functions
node scripts/check-calendar-feed.mjs http://localhost:3000
```
