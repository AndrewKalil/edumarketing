# Ticket 28 — QA checklist

- [ ] List matches `19_users-and-invite.pdf` (statuses, chips, last sign-in)
- [x] Inviting a new email creates an "Invited" row and sends the email (Inbucket locally) (API-verified: row appears as Invited; the email in Inbucket was not checked)
- [x] Inviting an existing account adds them and the confirmation says so (API-verified: edge function returns `added`; the UI message was not seen)
- [x] A section editor invite needs at least one section (server and form schema both reject it)
- [x] The only school admin cannot be demoted or turned off (disabled with the reason) (DB guard verified through `update_member` and `deactivate-user`; the disabled button and reason come from `getUserRowActions`, not seen in a browser)
- [ ] "Turn off account" ends that person's session; they see the turned-off message on their next action
- [x] "Resend invite" works for Invited and Invite expired (API-verified for Invited; Invite expired shares the same path)
- [ ] Changing a person's sections changes their navigation on their next navigation
- [x] Editors and section editors cannot open Users (route wrapped in `RequireScreen capability=ManageUsers`; not tried in a browser)
- [ ] Empty state "It's just you so far" appears for a new school
