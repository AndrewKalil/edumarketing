# Sunland site 12 — Technical implementation

## Files
`src/components/{EmptyNote,NoticeStrip,FallbackHero,Skeleton,ErrorBlock,PhotoPlaceholder}/`, `src/pages/NotFoundPage/`, `src/constants/copy/states.ts`

## Rules
- Move components already created by earlier tickets into `~components` instead of duplicating them
- 404 links (Home, Admissions, Calendar, Contact) come from the `NAVIGATION` constant; show the school phone when set
- State copy is taken verbatim from design system §13.1

## As built
- `EmptyNote`, `ErrorBlock` and `PhotoPlaceholder` were already shared. The notice strip, hero fallback and skeletons are each used by one page, so they stay with that page.
- Empty note copy lives in each page's copy file; there is no `states.ts`.
- 404: `NotFoundPage` on the `*` route, inside the shell, with a `noindex` tag, pre-rendered as `404.html`. Its links are `NOT_FOUND_LINKS`. The host must serve that file with status 404.
- A page with nothing to show that fails to load, or that crashes while rendering, shows `PageError` inside the shell. The boundary is per page, not per section as design system 6.12 asks.
