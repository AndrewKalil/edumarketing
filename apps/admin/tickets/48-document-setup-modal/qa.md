# Ticket 48 — QA checklist

- [ ] After uploading 3 files the modal opens on "Document 1 of 3"; Next goes to 2 and 3; Done on the last closes it
- [ ] Back goes to the previous task and keeps what I typed
- [ ] Fields autosave; there is no Save button
- [ ] The type select starts empty ("Choose a type") and lists only the types I may create
- [ ] Choosing Book list shows a required Grade; a "Grade 4" file arrives with Book list and Grade 4 already set
- [ ] I can skip a task or close the modal; documents still missing details show the warning icon on their card with a tooltip naming what is missing
- [ ] "Remove this upload" asks first, says the file keeps using storage until cleanup, then removes the draft document
- [ ] Clicking a card opens `?edit=<id>` with the same form, plus a "Used by" list and no stepper
- [ ] Review's missing-detail links open the modal on that document
- [ ] Archive, Duplicate and Delete work from the modal footer and from the card menu; both show the same labels and tooltips
- [ ] Archiving a document that an announcement uses warns and names the announcement
- [ ] Delete is only offered to school admins and only on archived or draft-made documents
- [ ] The old `documents/:id` page no longer exists and does not cause an update-depth error
- [ ] The modal works at 390px (fields stack, footer buttons wrap)
