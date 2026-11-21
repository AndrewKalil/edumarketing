# Ticket 47 — QA checklist

- [ ] The topbar plus opens a dialog where I can drop or choose PDFs
- [ ] Dropping 6 files is refused with "You can upload up to 5 files at a time." and nothing uploads
- [ ] Dropping files bigger than the free storage is refused before anything uploads, and the message says how much more space is needed
- [ ] A non-PDF and a file over 10 MB are listed with the standard error and a way to remove them; the valid files still upload
- [ ] A failed upload shows "Try again"; retrying creates the document when it succeeds
- [ ] Each uploaded file becomes a draft document named after the file, with no type
- [ ] A file named "Grade 4 books.pdf" gets type Book list and grade Grade 4; "Pre-K list.pdf" gets Pre-K
- [ ] When uploads finish, the setup modal opens on the first new document
- [ ] With no documents in the school the page shows the drop zone instead of a list, and dropping files there runs the same flow
- [ ] The drop zone and dialog work with the keyboard (Enter or Space opens the file picker)
- [ ] The dialog fits at 390px
