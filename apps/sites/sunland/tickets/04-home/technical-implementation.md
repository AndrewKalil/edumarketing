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
