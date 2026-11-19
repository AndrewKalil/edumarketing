# Ticket 17 — QA checklist

- [ ] Events list matches `10_events-list.pdf` (tabs, month groups, chips). Built to the ticket text and checked in the browser; the PDF itself was not compared
- [x] Setting an end before the start shows "The end must be after the start." and the review screen blocks publishing it
- [x] A new event dated in the past shows the "date has passed" warning
- [x] All-day toggle hides times and the preview sentence reads "Thu 12 Nov"
- [x] Times entered at 11 pm Nassau are saved as 04:00 UTC next day (browser in Auckland); the public calendar does not exist yet, so the display was not checked
- [x] Duplicate creates "(copy)" as a draft
- [x] Hidden event stays in the admin (Hidden badge). Absent from the site: not checked, the web app does not exist yet
- [x] Term board: add, reorder, remove with undo toast; blank dates allowed; overlapping terms warn
- [x] "Copy from previous year" creates terms with blank dates
- [x] Empty year shows "No term dates for 2026–27 yet" with both actions
- [x] Moved terms show "Moved to position N" on the review screen
- [x] A term with one date is blocked at publish with a friendly message
- [x] axe on all three screens: only `color-contrast` (antd defaults) and `svg-img-alt` (shared Markdown editor toolbar); 390px has no horizontal overflow
