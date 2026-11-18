# Ticket 13 — QA checklist

- [ ] Preview opens full screen with the toolbar matching `21_preview-mode.pdf`
- [ ] The URL contains `draftId`, page and width; reloading the URL restores the same preview (after sign-in)
- [ ] A draft title change shows in the preview within about a second and not on the live site
- [ ] Width switch: Phone 390, Tablet 768, Desktop 1440 render correctly without horizontal scroll
- [ ] The preview scrolls to the right section for each content type
- [ ] Following a link inside the preview stays in preview with the draft applied
- [ ] A hidden event shows "This item won't appear on the website." with the reason
- [ ] A scheduled announcement says when it will appear
- [ ] A student without consent is absent and explained
- [ ] A school admin can preview another editor's submitted draft by its id
- [ ] A different iframe or origin cannot obtain the access token (test with a stub page)
- [ ] The access token is not visible in any URL
- [ ] Close returns to where I was
