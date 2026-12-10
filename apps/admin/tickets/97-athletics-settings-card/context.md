# 97 — Athletics card on Settings (admin)

## Parent
`tickets/68-athletics-requirements-setting`

## End state
- Settings has a new card, **Athletics**, after Contact details. Description: "Choose whether the Joining a team section appears on the athletics page."
- A switch **Show requirements** (autosaves on change). Off by default.
- When the switch is on (including a switch turned on in my own draft), a **Requirements** Markdown field appears below it. Turning it off hides the field but keeps the text, so turning it on again brings it back.
- Fields are read-only for people who cannot edit settings, as the other cards.
- Sentence case, label on top, no hex values, no Save button.

## Builds on
`apps/admin/tickets/75-settings-bank-details`, `07-admin-draft-workflow`, backend 61, domain 28

## References
`apps/admin/src/pages/SettingsPage/BankDetailsCard/`, `components/fields/SwitchField/`, `components/fields/MarkdownField/`, `hooks/useSchoolDetails/`

## As built
- Typecheck and eslint pass. Browser QA (autosave, review page, publish, read-only, 390px) not yet done.
