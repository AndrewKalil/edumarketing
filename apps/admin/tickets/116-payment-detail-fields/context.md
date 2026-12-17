# Admin 116 — Business office section and fields

## Parent
`tickets/82-payment-details`

## Why
Admins need to keep the new payment details, and the Settings section called "Bank details" now holds more than the bank.

## End state
- The Settings section "Bank details" is called "Business office" (route `business-office`).
- It has a "Business office" card (hours, email) and the "Bank details" card, which now also holds bank code, branch, branch code and account name.
- Fields autosave into the draft, appear on Review & publish with the usage note, and rows offer the new links.
- The Help guide and its screenshot description use the new name.

## Builds on
Admin 75, 114; domain 34; backend 71.

## References
`apps/admin/src/pages/SettingsPage/`, `apps/admin/src/hooks/useSchoolDetails/`, `apps/admin/src/hooks/useDetailUsage/`, `apps/admin/src/services/schoolProfile/`
