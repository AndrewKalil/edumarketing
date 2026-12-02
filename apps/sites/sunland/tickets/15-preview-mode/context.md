# Sunland site 15 — Preview mode (web side)

## Parent
`tickets/49-sunland-site/context.md`

Consumed by `apps/admin/tickets/13-preview`.

## Why this ticket exists
The admin Preview shows the **real public pages** with a draft applied. The web app therefore needs a mode, addressed by URL, where pages render from a draft-applied snapshot instead of the anonymous `public_api` data.

## What you will have at the end
- A `/__preview?draftId=<id>&path=/calendar#events` entry (noindex, excluded from the sitemap) that renders any public page inside the site shell
- A `PreviewDataProvider` that gets the signed-in admin's access token from the parent window, calls the `preview-snapshot` edge function, and supplies the page hooks with the returned `PublicSnapshot`
- Live updates: refetch when the admin signals a change, plus a 10-second fallback poll that costs almost nothing (`unchanged` replies)
- Origin checks so only the configured admin origin can provide credentials

## What this builds on
Tickets 01–12; backend `32-edge-preview-snapshot`; `packages/domain/08-public-snapshot`. None of these two are built yet.

## Key concepts
**The URL names the draft; the admin supplies the credentials.** The URL contains no secret. The iframe asks its parent (`preview:ready`), the admin replies with the user's access token (`preview:auth`), and the site keeps it **in memory only**. Opened directly without an admin parent, the page shows "Open previews from the admin." and fetches nothing.

**Hooks stay the single source.** Page hooks (`useHomeContent`, …) first check `usePreviewData()`; when preview is active they read from the snapshot, otherwise they query `public_api`. Components never know the difference.

**In-iframe navigation.** Clicking a link inside the preview changes `path`; the provider refetches for the new page (the function returns only the tables that page needs). Links keep `draftId` in the URL.

**Token refresh.** When the token is within 60 seconds of expiring, or a request returns 401, the page posts `preview:token-expired`; the admin replies with a fresh `preview:auth`.

**Security.** Messages are accepted only from `VITE_ADMIN_ORIGIN`; the token is never written to storage or the URL; the route is `noindex,nofollow`; a fixed "Preview: not visible to the public" bar shows only inside an iframe.

## Affected files
`src/preview/{PreviewDataProvider.tsx,PreviewDataProvider.hooks.ts,PreviewDataProvider.types.ts,PreviewRoute.tsx,previewService.ts,index.ts}`, the page hooks from tickets 04–12 (small change each, via a shared `usePageData` helper), `src/constants/env.ts` (`ADMIN_ORIGIN`, `FUNCTIONS_URL`)

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.22
- `sunland-design-pdfs/03_admin/21_preview-mode.pdf`
- Backend `32-edge-preview-snapshot`
