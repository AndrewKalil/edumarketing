# 32 — Joining a team from Settings (Sunland site)

## Parent
`tickets/68-athletics-requirements-setting`

## End state
- `School` gains `showAthleticsRequirements` and `athleticsRequirementsMd` (from `public_api.schools`).
- Athletics page: the Joining a team section renders only when `showAthleticsRequirements` is true **and** the text is not empty. It shows the heading, the Markdown text (same `Markdown` component the announcements use) and, as today, the athletics permission form link when that document exists.
- Otherwise the section is absent, and the "Joining a team" menu link (`#join`) is absent too.
- `JOIN_COPY.body` (the fixed paragraphs, including "[C] average") is deleted. `JOIN_COPY.heading` and `form` stay.

## Builds on
`apps/sites/sunland/tickets/11-athletics`, backend 61

## References
`src/pages/AthleticsPage/JoinSection/`, `src/pages/AthleticsPage/AthleticsPage.tsx`, `src/constants/navigation.ts`, `src/constants/copy/athletics.ts`, `src/services/school/school.types.ts`, `src/components/Markdown/`

## As built
- `getAthleticsRequirements` (util) decides on/off for both the section and the menu link. A published change reaches the site through the existing publish-triggered rebuild (`trigger-rebuild`).
- Also in this ticket (owner request, 2026-12-10): when the Teams section has exactly four teams it is a 2 by 2 grid (`TeamsSection.module.scss` `.square`; one column on narrow screens).
- Typecheck and eslint pass. Browser QA not yet done.
- Also (owner request, 2026-12-10): team boxes show their photo all the time as a faint "fog" behind the text (25% opacity with a white fade from the left), 40% on hover, focus or when linked to. Boxes without a photo are unchanged.
