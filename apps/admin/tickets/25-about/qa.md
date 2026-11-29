# Ticket 25 — QA checklist

- [ ] About opens from the sidebar and shows the three cards, not the placeholder
- [ ] The info strip links to Page text
- [ ] Topbar shows "N items" and, when bracketed text exists, an amber "N need confirming" (hidden at zero)
- [ ] The three cards are stacked and full width at desktop, tablet and phone widths
- [ ] Add (plus in the card header) creates a row and focuses its first field, in each card
- [ ] Edit, reorder by drag, reorder by menu, duplicate and remove (6 s Undo) work in each card
- [ ] `[Year]` is accepted as a history year and shows the chip; the Year field is 110 px and the text field sits below it at full width
- [ ] Chip is on its own line above the first label; row height does not change when it appears
- [ ] Text fields are Markdown editors with only the allowed toolbar items, and save on blur
- [ ] The note under Principles matches how pasted text really behaves
- [ ] A blank title or blank History text is reported on the review screen
- [ ] After publishing, the public About page matches, including the empty-note state when a list is emptied
- [ ] A user without the About section gets the forbidden page
- [ ] No horizontal scroll at 390 px
- [ ] `pnpm --filter admin typecheck` and `npx eslint --fix` on touched files: zero warnings
