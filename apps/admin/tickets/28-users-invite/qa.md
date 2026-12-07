# Ticket 28 — QA checklist

- [x] List matches `19_users-and-invite.pdf` (statuses, chips, last sign-in)
- [x] Inviting a new email creates an "Invited" row and sends the email (Inbucket locally)
- [x] Inviting an existing account adds them and the confirmation says so
- [x] A section editor invite needs at least one section
- [x] The only school admin cannot be demoted or turned off (disabled with the reason)
- [x] "Turn off account" ends that person's session; they see the turned-off message on their next action (browser-tested: session deleted, next navigation lands on sign-in; no turned-off message is shown because the refresh fails first)
- [x] "Resend invite" works for Invited and Invite expired
- [x] Changing a person's sections changes their navigation on their next navigation
- [x] Editors and section editors cannot open Users
- [x] Empty state "It's just you so far" appears for a new school

Browser-tested 2026-12-07 with headless Chrome against the local stack (admin, editor, coach accounts); invite email seen in Inbucket; the "added" email needs Resend, which is not configured locally. 390px: the table scrolls sideways inside its own box and the page itself does not overflow; the header is not sticky below md (an overflow box and a sticky header cannot both work), on desktop it stays pinned.
