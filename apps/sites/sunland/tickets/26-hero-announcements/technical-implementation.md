# Technical implementation

## Files (`apps/sites/sunland/src/pages/HomePage/`)
```
Hero/
  Hero.tsx                 # now composes the slides; keeps current markup as the first slide
  HeroIntroSlide/          # moved from the inline JSX in Hero.tsx
  HeroAnnouncementSlide/   # label, date, title, excerpt, button, photo card
  HeroControls/            # dots + prev/next
  Hero.hooks.ts            # useHeroSlides(announcements): current index, go, pause handlers
  Hero.constants.ts        # HERO_AUTOPLAY_MS = 3000
```
- Move `useCarousel` from `AnnouncementsCarousel/` into `Hero/hooks/` and delete `AnnouncementsCarousel/` and `NoticeStrip/` after nothing imports them.
- `HomePage.tsx`: remove both usages; `useHomePage` returns `heroAnnouncements = getHeroAnnouncements(live, { now })` instead of `announcements` and `pinned`. Hero receives `announcements`.
- Hero height stays `calc(100svh - var(--hero-offset))`; slides are absolutely positioned and cross-fade over 300ms (hero only; the "no animations" rule in CLAUDE.md covers the admin).
- Text slides use the shade `linear-gradient(90deg, deep 0.92 30%, deep 0.55 100%)`, written with the existing `--color-primary-deep-rgb` token; button uses `--color-accent` with `--color-primary-deep` text. No hex literals.
- `useNow` / `useIsHydrated` already exist: start the timer only when hydrated.
- Button is a react-router `Link` to `AppRoute.Announcements`.
- Remove the `home` seed band `announcements` copy from `HomePage.constants.ts` and the admin-editable band list only if no school edits it; if the admin has a band editor for it, hide that row (check `HomeSectionId`).
- `npx eslint --fix`, `pnpm --filter sunland typecheck`, prerender build (`pnpm --filter sunland build`) and check `dist/index.html` has no slide beyond the first.
