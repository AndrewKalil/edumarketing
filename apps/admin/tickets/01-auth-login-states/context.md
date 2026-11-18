# Ticket 01 — Auth and login states

## Parent
`tickets/06-admin-foundation/context.md`

## Why this ticket exists
People get into the admin by invitation only. Login must handle every real situation clearly: wrong password, account turned off, link expired, forgotten password, first sign-in from an invitation, session expiring while working.

## What you will have at the end
`AuthProvider` + `useSession`, routes `/login`, `/forgot-password`, `/accept` (set password after invite), `/reset-password`; sign-in by email + password and by magic link; all the states in `01_login-states.pdf`; automatic sign-out message for deactivated users.

## What this builds on
Ticket 00; backend 00 (auth settings: sign-ups off, redirect URLs, SMTP), 23 (invite link target `/accept`).

## Key concepts
**No public sign-up.** `enable_signup = false`; magic link uses `signInWithOtp({ shouldCreateUser: false })` so an unknown email gets the same neutral response as a known one (no account enumeration).

**Deactivation.** When the backend refuses (RLS returns nothing, `is_member` false) or the session is revoked, the app shows "Your account has been turned off. Contact your school admin." and returns to login.

**Session handling.** Supabase refreshes tokens automatically; on `SIGNED_OUT` or refresh failure mid-edit, show a re-login modal that preserves the route; pending autosaves stay queued (ticket 08) and replay after sign-in.

**Copy** from design system §11.1 verbatim.

## Affected files
`src/providers/AuthProvider/*`, `src/pages/{LoginPage,ForgotPasswordPage,AcceptInvitePage,ResetPasswordPage}/*`, `src/services/auth/*`, `src/routes/RequireAuth.tsx`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.3, §9.4, §11.1, §11.2
- `sunland-design-pdfs/03_admin/01_login-states.pdf`, `23_system-states.pdf`
- Backend tickets `00-supabase-init`, `23-edge-invite-user`
