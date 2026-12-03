# Sunland site 20 — Technical implementation

## Files (under `apps/sites/sunland/`)
| File | Holds |
|---|---|
| `functions/calendar.ics.ts` | Pages Function: parse, read, build, respond. The route handler export Cloudflare requires |
| `functions/_shared/calendarFeed.ts` | Reads school, current-year terms and events |
| `functions/_shared/calendarFeed.constants.ts`, `.types.ts` | |
| `functions/tsconfig.json` | Typechecked by `pnpm typecheck` |
| `src/pages/CalendarPage/CalendarActions/` | Split button and subscribe dialog (native `<dialog>`, no antd) |
| `src/pages/CalendarPage/CalendarActions/CalendarActions.utils.ts` | Link builders |
| `src/constants/copy/calendar.ts` | New copy; remove `download` |
| `scripts/check-calendar-feed.mjs` | Live check |
| `docs/runbooks/calendar-go-live.md` (repo root) | Go-live steps |

Also: remove `calendarDocument` and the documents read from `CalendarPage`; remove the calendar PDF from `backend/seed-assets/documents/{documents.sql,documents-files.json}` and delete the file. Add `wrangler` as a dev dependency and a `preview:functions` script (`wrangler pages dev dist --port=3000`). Add `apps/sites/sunland/functions` to the ESLint run, with a default-export override for the route file only if needed.

## Function
- `onRequestGet` and `onRequestHead`.
- Environment: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (the same values the build uses; set for Production and Preview in the Pages project). Client uses schema `public_api`.
- Slug: `SCHOOL_SLUG`. `hostname` for UIDs: from `VITE_SITE_URL`, so preview addresses do not create second copies.
- 200: `Content-Type: text/calendar; charset=utf-8`, `Content-Disposition: inline; filename="calendar.ics"`, `Cache-Control: public, max-age=3600` (`FEED_CACHE_SECONDS`).
- Any read error, or no school row: 503, `Cache-Control: no-store`.
- More rows than the API's 1000-row limit: events are read from the year range start, ordered by start.

## Links
```ts
const feedUrl = `${SITE_URL}/calendar.ics`;
const webcalUrl = feedUrl.replace(/^https?:/, "webcal:");
// Apple:   webcalUrl
// Google:  https://calendar.google.com/calendar/r?cid=<encoded webcalUrl>
// Outlook: https://outlook.live.com/calendar/0/addfromweb?url=<encoded feedUrl>&name=<encoded school name>
// Copy:    feedUrl
```
The dialog says: dates update by themselves, which can take a day or more; on Android, add it with Google from a computer if the phone button does not work; work or school Outlook accounts use Copy link.

If `VITE_SITE_URL` is empty or not `https` (outside local development), the button is not shown.

## Check script
`node scripts/check-calendar-feed.mjs https://<domain>` exits non-zero unless: status 200; content type `text/calendar` (catches the site's HTML fallback being served instead); body starts `BEGIN:VCALENDAR` and ends `END:VCALENDAR`; at least one `VEVENT`; every `UID` unique; no redirect to a login or challenge page.

## Runbook: `docs/runbooks/calendar-go-live.md`
1. Production Supabase: migrations applied; `public_api` listed under exposed schemas in API settings.
2. Pages project: root `apps/sites/sunland` so `functions/` is picked up; the three `VITE_` variables set.
3. School domain connected with HTTPS; `VITE_SITE_URL` equals it exactly. Changing this address later breaks every existing subscription.
4. Cloudflare bot protection or challenges do not apply to `/calendar.ics`.
5. The production Supabase project cannot pause for inactivity (paid plan, or the keep-alive from `backend/tickets/28-backups-and-keepalive`).
6. Run the check script; then the "Live" boxes in `qa.md`.
7. Only then announce it to parents.

## Gates
`pnpm -r typecheck && pnpm -r lint && pnpm --filter sunland build`

## As built
- The function also stores a good answer in Cloudflare's cache (`caches.default`) for `FEED_CACHE_SECONDS`; query strings are ignored.
- Events are read from the school year's first day, plus any not yet past.
- Local check: copy `.dev.vars.example` to `.dev.vars`.

## Split button (owner change)
One button on `/calendar`. Pressing it opens the subscribe dialog; the arrow beside it opens a menu with "Download printable calendar". Without a usable `VITE_SITE_URL` only the download button shows. Built without antd, which the public site does not use.
