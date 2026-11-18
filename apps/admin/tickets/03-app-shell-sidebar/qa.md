# Ticket 03 — QA checklist

- [ ] Matches the shell in `02_dashboard-platform-admin.pdf` at 1440 and `24_phone-gallery.pdf` at 390
- [ ] With many menu items (platform admin, small window) only the menu scrolls; header and footer stay pinned
- [ ] Soft edge shadows appear when the menu can scroll
- [ ] The active item is in view after a page load deep in the menu
- [ ] Mobile drawer: opens from the menu button, traps focus, closes with Esc, returns focus
- [ ] Status bar shows Saving → Saved → idle during an edit; Offline when the network is off
- [ ] "Review changes (N)" shows the pending count and is hidden at 0
- [ ] There is no Save, Save draft or "Leave without saving?" anywhere
- [ ] Document title follows the page
- [ ] axe clean; no horizontal scroll at 390px
