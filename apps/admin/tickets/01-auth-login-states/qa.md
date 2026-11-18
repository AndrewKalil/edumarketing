# Ticket 01 — QA checklist

- [ ] Every state in `01_login-states.pdf` is reachable and matches
- [ ] Wrong password shows the catalogued message; the form keeps the email
- [ ] Magic link and password reset give the same response for existing and unknown emails
- [ ] An invite email link opens `/accept`, lets me set a password, and signs me in (local Inbucket)
- [ ] An expired invite link shows the expired state
- [ ] After a school admin deactivates me, my next request shows "Your account has been turned off. Contact your school admin."
- [ ] A user with no membership sees the "No access yet" screen with Sign out
- [ ] Token expiry mid-edit shows the re-login modal; after sign-in the edit continues and queued saves replay
- [ ] There is no sign-up link or route
- [ ] axe clean on all auth pages at 390 and 1440
