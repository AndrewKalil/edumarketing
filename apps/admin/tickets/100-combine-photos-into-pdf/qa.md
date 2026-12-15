# QA

- [ ] Drop 3 JPGs: one document appears; opening it shows a 3-page PDF in the order selected
- [ ] Drop 1 PDF and 2 photos: one document; the PDF's own pages come first and are unchanged, then 2 photo pages
- [ ] Drop 1 PDF alone: one document, byte-for-byte the same file
- [ ] Drop 2 PDFs: two documents, as before
- [ ] Drop 1 photo alone: one document that is still a photo (Lunch menu flow of ticket 96 still works)
- [ ] Drop 2 PDFs and 1 photo: nothing uploads and "Add photos to one PDF at a time." shows
- [ ] A wide photo gets a landscape page, a tall one a portrait page; neither is stretched
- [ ] A PNG with a transparent background shows on white, not black
- [ ] A WebP photo is included
- [ ] 12 photos dropped together are accepted; 21 are refused with the too-many-files message
- [ ] Photos that merge to over 10 MB are shrunk; if still over, the "combined PDF is … over the 10 MB limit" message shows and nothing uploads
- [ ] A password-protected PDF with photos shows the "can't add photos" message
- [ ] "Combining your files…" shows while merging
- [ ] The new document's name comes from the PDF, or from the first photo
- [ ] Storage check still blocks a drop that does not fit
- [ ] Uniform guide: dropping its photos once gives one document; the Sunland Uniforms page link downloads all pages
- [ ] Documents page at 390px: no sideways scroll
- [ ] `pnpm --filter admin typecheck` and eslint pass with zero warnings
