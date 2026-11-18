# Ticket 31 — Technical implementation

Forms with `useFormik` + yup. Services: `updateProfileName(name)` (update `profiles` where `user_id = auth.uid()`), `changePassword(password)` (`auth.updateUser`), `changeEmail(email)`, `signOutEverywhere()` (`auth.signOut({ scope: "global" })`). Role and sections come from `useMembership()` shown as chips; copy says "Ask your school admin to change your role."

## Tests
Name update persists and shows in Activity/Users; password policy validation and success; email change shows the confirmation message and keeps the old email until confirmed; role/sections read-only; sign out everywhere redirects to login; axe; 390px.
