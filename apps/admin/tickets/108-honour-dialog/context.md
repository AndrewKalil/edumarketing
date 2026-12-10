# Admin 108 — Honour dialog

## Parent
`tickets/73-section-menus/context.md`

## Why
Add and edit one honour, with a photo.

## End state
- Dialog like achievements: title "New honour" / "Edit honour", footer "Changes save to your draft as you type." and **Done**. Fields autosave.
- Fields: **Title** (required), **Year** (free text, required, suggestion chips from used labels and the current year), **Description** (optional), **Photo** (alt text required), **Feature on the website** switch.
- Switch disabled when 3 are featured, with `DisabledReason`; helper "2 of 3 used".
- **No team field.**
- Archive, Restore, Delete as header icon buttons.
- A new honour is created in the draft when Title and Year are filled.

## Builds on
`AchievementDialog` and its photo, featured and year fields, `ImageField`, `DisabledReason`.

Design reference: artifact "Admin section redesign: Athletics, Admissions, About, Settings" (guide only; use existing components and tokens).
