# Ticket 23 — Edge functions: invite-user and deactivate-user

## Parent
`tickets/09-edge-functions-storage/context.md`

## Why this ticket exists
Inviting a person means creating an auth user and sending an email, which needs the service-role key and must never run in the browser. Deactivating a person must also end their sessions immediately ("Your account has been turned off").

## What you will have at the end
- `functions/_shared/` (cors, auth guard, typed errors, schema helpers, email client; reused by tickets 24–26)
- `functions/invite-user/` handling **invite** and **resend**
- `functions/deactivate-user/`
- (Tests paused per CLAUDE.md: no Deno or pgTAP files in this ticket. Handlers still take injected deps so tests can be added later.)
- A DB trigger that marks an invitation accepted on first sign-in

## What this builds on
Tickets 02, 03.

## Key concepts
**Thin handlers.** Each function: parse → guard → call → respond. The guard calls `can_publish(school)` through the caller's own JWT (the database decides; the function does not re-implement the role check).

**Cases (design system §9.4).**
| Case | Behaviour |
|---|---|
| New email | create invitation, `auth.admin.inviteUserByEmail`, membership + sections created, invitation pending |
| Email already has an account | add membership, send "You've been added to {school}" email, invitation marked accepted |
| Pending invite to the same email | rejected (unique index) with "Already invited. Resend instead." |
| Resend | new link, `expires_at` reset |
| Last school admin | cannot be demoted or deactivated (DB guard from ticket 02) |

**Link lifetime = 24 hours (owner decision).** The design said seven days, but Supabase email links can live at most 24 hours (`otp_expiry` ≤ 86400). Set `otp_expiry = 86400`, `invitations.expires_at` defaults to 24 hours so the status matches the real link, and "Resend invite" always works.

**No secrets in responses.** Never return the action link or tokens to the browser.

## Affected files
- `backend/supabase/functions/_shared/{cors,auth,errors,schema,email}.ts`
- `backend/supabase/functions/invite-user/{index.ts,handler.ts,schema.ts}`
- `backend/supabase/functions/deactivate-user/{index.ts,handler.ts,schema.ts}`
- `backend/supabase/migrations/20260101006200_invitation_accept.sql (migrations use timestamp names, next after 20260101006100)
- `backend/supabase/config.toml`: `otp_expiry = 86400` (currently 3600), `[functions.*]` entries not needed`

## References
- `sunland-website-project/docs/04_TECHNICAL_DESIGN.md` §5.3, §5.6
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §9.3, §9.4, §11.19
- `sunland-design-pdfs/03_admin/19_users-and-invite.pdf`, `01_login-states.pdf`
