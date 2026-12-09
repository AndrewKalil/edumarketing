# Sunland 28 — Welcome block on home

## Parent
`tickets/63-welcome-announcement/context.md`

## Why
The Welcome block is fixed copy. It should show the announcement staff marked as the home welcome.

## End state
- Home, after the student leadership strip: the welcome announcement in the welcome layout (portrait photo left, headline as h2, subtitle as the large lede, body as markdown, photo caption = photo description).
- Links in the body (for example "Meet our leadership team") are green with the gold underline used by `ui.more`. Links are plain `<a>` as in all site markdown (internal paths are a normal page load on the pre-rendered site).
- No welcome announcement: no block, and the surrounding bands re-alternate (as today).
- No photo: text column only, readable measure (as today).
- The welcome announcement is not a hero slide. It still appears in the feed.
- Feed post cards show the subtitle under the headline.
- `WELCOME_COPY` and the principal-based welcome are removed. If `principal` has no other use in `useHomePage`, drop it and its query.

## Builds on
- `packages/domain/tickets/26-welcome-announcement`, `backend/tickets/56-announcement-subtitle-welcome`
- `apps/sites/sunland/tickets/26-hero-announcements`, `27-announcements-feed`

## References
- `apps/sites/sunland/src/pages/HomePage/WelcomeSection/` (layout and styles to keep)
- `apps/sites/sunland/src/components/Markdown/`
