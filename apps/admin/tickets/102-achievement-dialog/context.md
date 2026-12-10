# Admin 102 — Achievement dialog

## Parent
`tickets/71-achievements/context.md`

## Why
Staff add and edit one achievement in a dialog, like the other item dialogs.

## End state
- `--radius-dialog` dialog, 22px title "New achievement" / "Edit achievement", footer "Changes save to your draft as you type." next to **Done** (`DialogDoneFooter`). No Save button; fields autosave (`useAutosaveField`).
- Fields, label on top (`FormControlLabel`): **Title** (required), **Year** (free text, required) with suggestion chips, **Description** (optional, multi-line), **Photo** (`ImageField`, alt text required on upload as for teams), **Feature on the website** switch.
- Year suggestions: the school's current year label (from school years) and the labels already used by achievements and honours, newest first. Helper text: "Type any label, such as 2018–19. Achievements with the same label group together." No `school_years` row is ever created.
- The switch is disabled when 3 are already featured and this one is not, with a `DisabledReason` "3 of 3 featured. Turn one off first." The helper shows "2 of 3 used".
- A new achievement is created in the draft when Title and Year are both filled, then autosaves.
- Archive and Restore live in the dialog header as icon buttons, as on other item dialogs.

## Builds on
`apps/admin/tickets/39-lunch-item-drawer` is *not* the pattern (this dialog autosaves). Use `pages/AthleticsPage/TeamDialog` (photo field, autosave), `HonourRow` (year label field), `components/DialogDoneFooter`, `DisabledReason`, `fields/`, `ImageField`. Needs admin 101.
