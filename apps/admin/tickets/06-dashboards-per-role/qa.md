# Ticket 06 — QA checklist

Items marked (deferred) cannot be walked until the named backend ticket exists.

- [ ] Each of the five PDFs (`02`–`06` in `03_admin`) matches the corresponding role's dashboard, for the cards that have data today
- [ ] School admin: "Needs attention" shows at most 5 items, each linking to the right screen
- [ ] A submitted draft shows in "Drafts waiting for approval"
- [ ] An open draft older than 7 days shows in "Drafts older than 7 days"
- [ ] Storage above 80% shows the storage item; below does not
- [ ] No current school year, or one that ended, shows "Year rollover due"
- [ ] Platform admin sees schools count, plans and storage per school; a failed call shows "Unknown", the page still renders
- [ ] Platform admin inside a school sees the Platform card above that school's dashboard
- [ ] A section editor with one section lands directly on that section (domain rule, no dashboard)
- [ ] A section editor with several sections sees large tiles at 390px
- [ ] The dashboard loads with a handful of small queries (Network tab)
- [ ] (deferred, backend 09) On Thursday (school time) with no next-week menu the lunch item appears; on Wednesday it does not
- [ ] (deferred, backend 09) Canteen manager sees This week / Next week cards and the copy action
- [ ] (deferred, backend 10) Coach sees Teams summary, athletics events and quick actions
- [ ] (deferred, backend 16) Unread messages item shows the count
- [ ] (deferred, backend 10) Students without consent item shows
- [ ] (deferred, backend 26/28) Platform card shows health and last backup
