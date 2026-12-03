# Technical implementation

## `services/schoolProfile/`
- `SchoolProfileField`: add `BankName = "bank_name"`, `BankAccountNumber = "bank_account_number"`.
- `getSchoolProfile`: add both columns to the select.

## `hooks/useSchoolDetails/useSchoolDetails.ts`
Add `bankName` and `bankAccountNumber` to `details`.

## `hooks/useDetailUsage/useDetailUsage.constants.ts` and `.utils.ts`
Add both fields to `DETAIL_FIELD_KEYS` and both keys to the result of `countDetailUsage`.

## `pages/SettingsPage/BankDetailsCard/`
`CardSection` titled "Bank details", description "Anyone can see these once published. List rows can link to them."
Two `TextField`s: "Bank name" (placeholder "Name of the bank") and "Account number" (placeholder "Account number"). `tableName={SCHOOL_PROFILES_TABLE}`, `rowId={schoolId}`. No format check. Copy in `.constants.ts`.

Rendered in `SettingsPage` below `ContactDetailsCard`.

## Not changed
`DetailAssist` and `RepeaterRow` pick up the new keys from domain 21.

## Checks
`pnpm --filter admin typecheck`; `npx eslint --fix` on touched files.
