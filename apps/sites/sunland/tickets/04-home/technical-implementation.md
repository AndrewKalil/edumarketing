# Sunland site 04 — Technical implementation

## Files
- `src/pages/HomePage/{HomePage.tsx,HomePage.hooks.ts,HomePage.types.ts,HomePage.utils.ts,HomePage.constants.ts,index.ts}`
- Sibling subcomponents `NoticeStrip`, `Hero`, `IntroSection`, `QuickLinks`, `LeadershipStrip`, `WelcomeSection`, `PhotoMosaic`, `AnnouncementsCarousel` (with `useCarousel`), `ComingUp`, `AdmissionsTeaser`
- `src/components/EventCard/`, `src/constants/copy/home.ts`, `public/images/home/`

## Rules
- `HomePage` computes which sections show before `return`; `alternateBackgrounds()` in `~utils` assigns bands
- No hero photo: solid `--color-primary-deep` gradient with the same text
- Upcoming events: `getUpcomingEvents(3)`, filtered again with `isEventPast` after load
- Announcements sorted with `sortAnnouncements`; the notice strip takes the first pinned one
- Leadership ordering util in `~utils`; names and titles via `getPersonDisplayName`, `getPersonTitle`
- Routes not built yet render a simple placeholder until their ticket

## As built
- Section order follows `design-reference/home.html`: the quick links sit directly under the hero.
- The welcome section shows only while the published principal is Kellie Brown, because its fixed copy is written about that person.
- The announcements carousel sits between the photo mosaic and the closing band.
- Portraits without a focal point are anchored at `center 20%`, as in the design reference.
- Images load lazily except the hero.
