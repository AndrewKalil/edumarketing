# QA

- [ ] Dropping 3 photos opens "Put the pages in order" and creates nothing yet
- [ ] Each photo shows a thumbnail and its file name
- [ ] Dragging a card changes the order; the up and down buttons do the same with the keyboard
- [ ] "Combine and upload" produces a PDF whose pages follow the chosen order
- [ ] Removing a card leaves it out of the PDF
- [ ] With no PDF, confirm is disabled while fewer than 2 photos remain; with a PDF, while no photos remain
- [ ] A PDF and photos: the PDF shows as a fixed first row and its pages come first
- [ ] Cancel creates no document and uploads nothing
- [ ] A drop of PDFs only, or one photo, skips the dialog
- [ ] Preview URLs are released when the dialog closes
- [ ] Dialog at 390px: no sideways scroll, cards usable by touch
- [ ] `pnpm --filter admin typecheck` and eslint pass with zero warnings
