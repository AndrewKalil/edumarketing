# Sunland site 20 — QA checklist

## Local (`pnpm --filter sunland build && pnpm --filter sunland preview:functions`)
- [ ] `/calendar.ics` returns the year's events, holidays and term first and last days
- [ ] A hidden, archived or draft-only event is not in the feed
- [ ] With the database stopped, the feed returns an error, not an empty calendar
- [ ] The Calendar page shows one split button, "Subscribe to calendar", and no uploaded-file download
- [ ] The arrow opens a menu with "Download printable calendar"; Escape or a press elsewhere closes it
- [ ] The dialog opens and closes by keyboard and is usable at 390 px wide
- [ ] "Copy link" puts the feed address on the clipboard and says so

## Live (production address; ticket 54 is not done until all are ticked)
- [ ] The check script passes against the production address
- [ ] iPhone: tapping Apple offers to subscribe, and school events appear
- [ ] Google Calendar on a computer: the Google button adds the calendar, and it also shows on the same account's Android or iPhone app
- [ ] Google button tapped on an Android phone: result recorded here, and the dialog's wording matches it
- [ ] Outlook.com: the Outlook button adds the calendar with events
- [ ] An all-day holiday shows on the correct day, and a timed event at the correct time, in all three
- [ ] An event moved and published in the production admin moves in each subscribed calendar without duplicating (record how long each took)
- [ ] A cancelled (archived) event disappears from each subscribed calendar
- [ ] The production database still answers the feed after a week without staff activity
