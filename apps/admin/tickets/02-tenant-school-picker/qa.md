# Ticket 02 — QA checklist

- [ ] As `canteen@dev.local` (one school) I land directly in the app
- [ ] As a user with two memberships I see the picker; my choice is remembered next login
- [ ] The switcher in the sidebar header changes school and swaps the theme
- [ ] As `platform@dev.local` I can open any school and see inactive schools labelled
- [ ] Removing my section while signed in: the next navigation hides it; a save shows the "no longer have access" message
- [ ] The URL contains the school slug; a pasted link for a school I can't access shows Forbidden
- [ ] Blocking `localStorage` does not break the picker
