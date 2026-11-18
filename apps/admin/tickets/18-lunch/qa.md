# Ticket 18 — QA checklist

- [ ] Board matches `12_lunch-week.pdf`; empty week matches `13_lunch-week-not-started.pdf`
- [ ] As `canteen@dev.local`: navigate weeks, start an empty week, add items, mark Friday No lunch
- [ ] "Start from last week's menu" creates a draft week with the same items
- [ ] Reordering items by drag saves on drop; keyboard Move up/down works
- [ ] A week with no items and no No-lunch day fails validation on the review screen with the catalogued message
- [ ] Publishing makes the Resources page show the week (current/next/last logic per weekend)
- [ ] A past week is read-only for the canteen manager and editable ("Edit anyway") for the school admin
- [ ] The holiday hint offers one-tap "Mark No lunch"
- [ ] Mobile: accordion with today open; item "More" opens inline
- [ ] Section editor with only Lunch lands directly on this screen
