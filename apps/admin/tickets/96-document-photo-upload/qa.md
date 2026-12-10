# QA

- [ ] Drop a JPG on the Documents page: a draft document appears and the setup dialog opens
- [ ] Setup dialog: type can be set to Lunch menus; the name comes from the file name without the extension
- [ ] PNG and WebP upload the same way
- [ ] A `.exe` renamed `menu.jpg` is rejected with "Only PDF, JPG, PNG or WebP files can be uploaded."
- [ ] A photo over 10 MB is rejected with the size message and no "Reduce file size" tip
- [ ] A PDF still uploads, and a PDF over 10 MB still shows the "Reduce file size" tip
- [ ] Card for a photo shows an image icon; Open shows the photo
- [ ] Replace a PDF with a photo (and back) works after publish
- [ ] Lunch page menu strip accepts a photo
- [ ] Documents page and dialogs at 390px: no sideways scroll
- [ ] `pnpm --filter admin typecheck` and eslint pass with zero warnings
