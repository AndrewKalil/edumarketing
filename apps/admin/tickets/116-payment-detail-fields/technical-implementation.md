# Technical implementation

## Service
- `services/schoolProfile/schoolProfile.constants.ts`: `SchoolProfileField` gains `BankCode = "bank_code"`, `BankBranch = "bank_branch"`, `BankBranchCode = "bank_branch_code"`, `BankAccountName = "bank_account_name"`, `BusinessOfficeHours = "business_office_hours"`, `BusinessOfficeEmail = "business_office_email"`.
- `services/schoolProfile/schoolProfile.ts`: add the six columns to the select list.

## Hooks
- `hooks/useSchoolDetails/useSchoolDetails.ts`: read the six values from the profile (`?? null`) and add them to `details`.
- `hooks/useDetailUsage/useDetailUsage.constants.ts` (`DETAIL_FIELD_KEYS`) and `useDetailUsage.utils.ts` (`countDetailUsage`): map and count the six new keys.

## Settings
- Rename `SettingsPage/BankDetailsSection` to `SettingsPage/BusinessOfficeSection` (`BusinessOfficeSection.tsx`, `index.ts`); page title "Business office". Update `SettingsPage/index.ts` and the lazy import in `routes/AppRoutes/AppRoutes.tsx`.
- `constants/routes.ts`: `SettingsSection.Bank = "bank"` becomes `BusinessOffice = "business-office"`; update `SETTINGS_SECTIONS` in `SettingsPage.constants.ts` (label "Business office", same icon) and every use.
- New `SettingsPage/BusinessOfficeCard/` (`.tsx`, `.constants.ts`, `.types.ts`, `index.ts`): `CardSection` titled "Business office", description "Where and when families pay. Anyone can see these once published. List rows can link to them.", two `TextField`s: "Business office hours" (placeholder "Monday to Friday, ...") and "Business office email" (placeholder "accounts@yourschool.org").
- `SettingsPage/BankDetailsCard`: add `TextField`s Bank code, Branch, Branch code, Account name, in the order bank name, bank code, branch, branch code, account name, account number. Title stays "Bank details".
- The section renders the Business office card, then the Bank details card.

## Help
`pages/HelpPage/guides/manageSchool.constants.ts`: "Choose Contact details, Business office, Athletics or Portals." and tip "Business office and bank details are public once published." Update the title and keywords of that guide ("business office"). The screenshot is not retaken: its alt text names only Contact details.

## Tickets that name the old section
Leave closed tickets as written.

## Commands
`npx eslint --fix <file>` on every touched file; `pnpm -r typecheck`.
