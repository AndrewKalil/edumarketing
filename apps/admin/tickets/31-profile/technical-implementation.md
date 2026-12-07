# Ticket 31 — Technical implementation

Forms with `useFormik` + yup. Services: `updateProfileName({ userId, name })` (update `profiles` where `user_id` = me, then `auth.updateUser({ data: { full_name } })` so the sidebar updates), `changePassword({ email, currentPassword, newPassword })` (first re-checks the current password with `signInWithPassword`, so an unlocked computer cannot be used to take over the account; then `auth.updateUser`, then `signOut({ scope: "others" })` because `secure_password_change` is off), `changeEmail(email)`, `signOutEverywhere()` (`auth.signOut({ scope: "global" })`). Folder: `src/pages/ProfilePage/` with sibling card folders (NameCard, EmailCard, PasswordCard, AccessCard, SessionsCard); route replaces the Profile placeholder in `AppRoutes`. Role and sections come from `useMembership()` shown as chips; copy says "Ask your school admin to change your role."

## Tests
Name update persists and shows in Activity/Users; password policy validation and success; email change shows the confirmation message and keeps the old email until confirmed; role/sections read-only; sign out everywhere redirects to login; axe; 390px.
