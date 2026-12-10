# 61 — Athletics requirements columns (backend)

## Parent
`tickets/68-athletics-requirements-setting`

## End state
- `school_profiles.show_athletics_requirements boolean not null default false`.
- `school_profiles.athletics_requirements_md text` (nullable, no length rule beyond the app's own).
- `public_api.schools` exposes both, appended at the end (a replaced view may only append).
- Both columns are editable through the draft engine like the other profile columns (the table is already in `editable_tables`; check nothing else lists columns).

## Builds on
`20260101006000_school_bank_columns.sql`, `20260101006100_public_api_school_bank.sql` (latest view body; re-check it is still the latest before copying)

## References
`docs/schema.md` §2.11
