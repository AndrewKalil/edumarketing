# Ticket 17 — Home page announcements carousel

## Parent
`tickets/35-announcements-canvas/context.md`

## Why this ticket exists
The home page has no announcements section today. A carousel lets visitors see the latest news without navigating to `/announcements`, and the auto-advance keeps the page feeling alive when there is more than one item.

## What you will have at the end
A new section on the home page that:
- Shows live, non-expired announcements ordered by pinned first, then newest.
- Auto-advances every few seconds; pauses on hover / focus.
- Shows dot or pill navigation at the bottom center; clicking a dot jumps to that item.
- Each card shows: date, optional "Pinned" badge, title, excerpt (truncated to ~2 lines), and a "Read more" link to `/announcements/<slug>`.
- Empty state: section is hidden entirely when there are no live announcements.
- Respects `prefers-reduced-motion`: no auto-advance, navigation dots only.

## What this builds on
`apps/web/tickets/00-04` (site foundation and home page), `apps/web/tickets/01-services-public-api` (announcements service), `apps/admin/tickets/16-announcements` (data must be published before it appears here).

## Key concepts
**Data source.** Same `public_api` RPC used by the announcements list page — filter to `is_live = true`, `expires_at > now()`. Fetch at build time for SSG; Cloudflare cache for freshness.

**Carousel.** No external library — a simple CSS scroll-snap strip with JS dot sync is enough. The auto-advance timer lives in a `useCarousel` hook so it is easy to pause on interaction.

**Relationship to the pinned notice banner.** The pinned banner (thin strip below the nav) and the carousel can coexist: the banner is a quick inline alert, the carousel is a richer section lower on the page. If there are no announcements, neither renders.

## Affected files
`src/pages/HomePage/AnnouncementsCarousel/*` (new subcomponent), `src/pages/HomePage/HomePage.tsx` (add section), `src/services/announcements/*` (reuse existing).

## Status
**Backlog.**
