# QA

- [ ] "New announcement" opens the dialog; a draft row exists after the first keystroke.
- [ ] Closing with nothing entered leaves no new row in the list.
- [ ] Typing a headline and text updates the Feed preview as you type.
- [ ] Adding a photo shows it in the preview; removing it returns the preview to text only.
- [ ] Clearing headline and text with a photo kept shows a photo-only preview with no text.
- [ ] Hero toggle shows the slide layout, including the no-photo layout when there is no photo.
- [ ] A photo with no alt text blocks Review & publish and the message names the post.
- [ ] A post with no headline, text or photo cannot be published and says why.
- [ ] Publish defaults to now and Hide after to 30 days later; changing Publish moves Hide after until it is edited.
- [ ] Pin from the add bar marks the post Pinned in the list.
- [x] There is no Save button; "Changes save to your draft as you type." is shown next to Done.
- [ ] As a read-only user (no lock) every field is disabled. (n/a today: `useIsReadOnly` is a no-op since ticket 35 removed the edit lock; untick or drop when read-only returns)
- [x] `/announcements/<id>` opens the dialog; the old edit route no longer exists. (code: one nested route, edit page deleted; not yet opened in a browser)
- [ ] At 390px the dialog stacks, preview below, no sideways scroll.
