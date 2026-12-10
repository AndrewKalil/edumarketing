# 31 — Lunch menu photo fallback (Sunland site)

## Parent
`tickets/67-lunch-menu-photo`

## Why
Until a week menu is posted, the Lunch section shows "This week's menu hasn't been posted yet". The school wants its menu photo there instead. The "Lunch costs [$]..." line is placeholder copy; prices are on the photo and in the lunch table.

## End state
- Resources > Lunch, no lunch week and a current Lunch menu document that is an image: the photo is shown full width in the right column, in place of the empty note. Click opens the full-size file in a new tab. Alt text: the document name.
- A lunch week exists: the week table shows, the photo is hidden (not even as a link).
- No lunch week and no photo: unchanged empty note.
- The Lunch menu document is a PDF: behaviour unchanged (download link under the note).
- `LUNCH_COPY.price` and its paragraph are deleted. The left column keeps only the PDF link when there is one; on mobile it collapses cleanly with no empty gap.
- The Footer and navigation Lunch links are untouched.

## Builds on
`apps/sites/sunland/tickets/07-resources`, `30-books-from-courses`, backend 60

## References
`apps/sites/sunland/src/pages/ResourcesPage/LunchSection/`, `src/constants/copy/resources.ts`, `src/services/documents/`

## As built
- `LunchMenuPhoto` is a sibling folder; the left column only exists when a PDF menu does. Typecheck and eslint pass; browser QA not yet done.
- Photo is capped at 340px wide (full width on narrow screens).
