# Site 33 — Teachers page

## Parent
`tickets/69-teachers-page/context.md`

## Why
Show current teachers, appreciated by name, with a bio the school wrote.

## End state
- `/about/teachers`, pre-rendered, in the About menu and linked from the Leadership section ("Meet our teachers").
- One flat grid of cards for people with role Teacher or Lead teacher: circle photo or initials, name, bio (Markdown, which includes the subjects).
- Empty state when no teacher is visible. No sideways scroll at 390px.

## Builds on
`StaffCard` and `StaffInitials` (About), `getPeople`, `AppRoute`, `routes.tsx`, `constants/navigation.ts`.
