# Sunland 26 — Hero announcements carousel

## Parent
`tickets/62-announcements-feed/context.md`

## Why
Announcements should be the first thing visitors see, not a section at the bottom.

## End state
- The home hero opens exactly as today (brand colour, faded photo, crest, title, subtitle).
- After 3 seconds it advances through up to 6 announcements (`getHeroAnnouncements`, domain 25), then loops back to the hero.
- Announcement slide: gold label chip ("Pinned" or "Announcement"), date, headline, two-line excerpt, gold button **See it in announcements** to `/announcements`, and the post photo at its own proportions, centred, its edges fading into the hero background like fog (text sits at the bottom over a shade). Without a photo the slide uses the hero background, text centred. A photo-only post shows only the photo and the button.
- Controls: dots (hero + one per post) and previous/next buttons, 44px targets. Pauses on keyboard focus and while the tab is hidden (not on hover). `prefers-reduced-motion`: no autoplay.
- Pre-rendered HTML contains only the hero slide and the controls; autoplay starts after hydration, so the first paint is identical to today.
- With no live announcements: no controls, no motion.
- Removed from the home page: `AnnouncementsCarousel` section, `NoticeStrip` and the `HomeSectionId.Announcements` band.
- Screen readers: the carousel is a labelled region, slides announce on manual change only (not on autoplay), inactive slides are `inert`.
- 390px: stacked layout, photo above text, no sideways scroll.

## Builds on
- `packages/domain/tickets/25-announcement-posts`
- `apps/sites/sunland/tickets/04-home` (hero), `apps/sites/sunland/tickets/58-hero-background` if present (hero photo)

## References
- Canvas board "1 · Sunland home: hero carousel"
- `apps/sites/sunland/src/pages/HomePage/Hero/`, `HomePage/AnnouncementsCarousel/useCarousel/` (reuse the hook)
