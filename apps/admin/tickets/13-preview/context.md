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

## Affected files
`src/pages/PreviewPage/*`, `src/components/{PreviewToolbar,WidthSwitch,PreviewFrame}/*`, `src/constants/previewTargets.ts`, `src/providers/DraftProvider` (emit `draftChanged`)

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.22
- `sunland-design-pdfs/03_admin/21_preview-mode.pdf`
- `apps/web/tickets/16-preview-mode`, `backend/tickets/32-edge-preview-snapshot`
