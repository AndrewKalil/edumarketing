# Sunland site 12 — Technical implementation

## Files
`src/components/{EmptyNote,NoticeStrip,FallbackHero,Skeleton,ErrorBlock,PhotoPlaceholder}/`, `src/pages/NotFoundPage/`, `src/constants/copy/states.ts`

## Rules
- Move components already created by earlier tickets into `~components` instead of duplicating them
- 404 links (Home, Admissions, Calendar, Contact) come from the `NAVIGATION` constant; show the school phone when set
- State copy is taken verbatim from design system §13.1
