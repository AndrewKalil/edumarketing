# Admin 98 — Teacher bio field

## Parent
`tickets/69-teachers-page/context.md`

## Why
Staff need somewhere to write a teacher's bio and subjects.

## End state
In the person dialog, a Markdown **About** field for staff whose role is Teacher or Lead teacher. It autosaves on blur into the draft, like other Markdown fields. No other change to the dialog. No Save button.

## Builds on
`apps/admin/src/pages/PeoplePage/PersonDialog/StaffFields/`, `apps/admin/src/components/fields/MarkdownField/MarkdownField.tsx`, `apps/admin/src/services/people/`.
