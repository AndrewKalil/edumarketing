# Ticket 13 — Preview

## Parent
`tickets/07-admin-draft-workflow/context.md`

## Why this ticket exists
Staff want to see exactly how a change will look on the public site before it is published, updating in real time as they edit. The preview shows the **real public pages** with the draft applied, at phone, tablet and desktop widths.

## What you will have at the end
A full-screen preview route `/s/:school/preview?draftId=…&page=/calendar&section=events` with the toolbar from the design (dark primary bar, item title, width switch 390 / 768 / 1440, Close), an iframe pointing at the web app's `/__preview?draftId=…&path=…`, the credential handshake, change nudges after every autosave, and "This item won't appear on the website" explanations.

## What this builds on
Ticket 08 (draft events), 10/11 (reviewer mode); `apps/web/16-preview-mode`; backend `32-edge-preview-snapshot`.

## Key concepts
**The preview is addressed by draft.** `draftId` selects which draft to render; omit it to preview the current published state as a member sees it. An admin reviewing a submitted draft (ticket 11) opens the same URL with that draft's id.

**The admin only supplies credentials and nudges.** It does not build any snapshot. On `preview:ready` it replies with the current access token (`supabase.auth.getSession()`), re-sends on `preview:token-expired`, and posts `preview:changed` after every successful autosave (`DraftProvider` emits a `draftChanged` event). No data tables are fetched for the preview.

**Which page and section.** Each screen's "Preview" action maps its item to a public path and anchor via one table in `~constants/previewTargets.ts` (event → `/calendar#events`, lunch → `/resources#lunch`, announcement → `/announcements/<slug>`, student → `/about#leadership`, …).

**Items with no public page.** Hidden event, archived item, scheduled announcement, expired, student without consent: the toolbar shows the explanation from §11.22 ("This item won't appear on the website." + reason; scheduled ones add "It will appear on {date}"). These reasons are computed from the item's overlay row with the domain visibility rules, so they match what the snapshot shows.

**Preview equals publish.** The snapshot applies the same visibility rules as the public views (contract-tested), so what you see is what visitors will see after publishing.

## Reality checks (verified 2026-11-19 against the repo)
Ticket 13 cannot be built or QA'd end to end yet. The iframe target and its data source do not exist:
- `apps/web/` holds only `tickets/`. No `src`, no `/__preview` route, no `PreviewDataProvider` (`apps/web/tickets/16-preview-mode` not started; it depends on web 00 to 12).
- `backend/supabase/functions/` does not exist. `preview-snapshot` (backend 32) is not built, and it depends on backend 23 and 25 plus `packages/domain/08-public-snapshot`.
- `packages/domain/src` has only `draft`, `enums`, `permissions`. No visibility rules (domain 02) and no `buildPublicSnapshot` (domain 08), so `getInvisibilityReason` has nothing to build on.
- The database has no content tables yet (events, announcements, terms, lunch, people, ...). Only identity, media, drafts and tenancy exist. There is no item to preview and no `PREVIEW_TABLES_BY_PAGE`.
- `DraftProvider` has no `draftChanged` event. `SaveQueue` only emits its own state. Adding it is admin-only and safe.
- `VITE_WEB_URL` exists in `src/constants/env.ts`; `WEB_ORIGIN` does not (derive it with `new URL(WEB_URL).origin`).

Build order that unblocks this ticket: domain 02 and 08, backend content migrations, backend 32, web 00 to 12 and 16. Then this ticket. The admin-only pieces (route, toolbar, width switch, handshake, `draftChanged`) could be built earlier, but cannot be verified without a web preview route.

## Affected files
`src/pages/PreviewPage/*`, `src/components/{PreviewToolbar,WidthSwitch,PreviewFrame}/*`, `src/constants/previewTargets.ts`, `src/providers/DraftProvider` (emit `draftChanged`)

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.22
- `sunland-design-pdfs/03_admin/21_preview-mode.pdf`
- `apps/web/tickets/16-preview-mode`, `backend/tickets/32-edge-preview-snapshot`
