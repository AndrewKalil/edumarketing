# Admin 73 — Suggestions in list rows

## Parent
`tickets/52-linked-school-details`

## Why
Staff should get the link offered where they type, without learning the syntax.

## End state
- While a list-row field is focused and a suggestion applies, a line under it reads, for example, "Link office hours: Monday to Friday, 8 to 3 · press Tab".
- Tab or a click accepts it. Esc dismisses it.
- A field holding a reference shows "Shows as: ..." under it.
- A row whose resolved text still has a placeholder is marked "Needs confirming".

## Builds on
Admin 61, 65, 71, 72; domain 20.

## References
`apps/admin/src/components/RepeaterCard/`, `apps/admin/src/components/fields/`, `apps/admin/src/hooks/useAutosaveField/`
