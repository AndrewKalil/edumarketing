# Ticket 14 — QA checklist

- [ ] Empty zone matches the design; drag-and-drop and "choose a file" both work; on a phone it offers camera/library
- [ ] A 6000×4000 JPEG becomes a ≤ 2000 px WebP well under 5 MB; a portrait becomes ≤ 1200 px
- [ ] Both `…-2000` and `…-1200` variants appear in Storage
- [ ] A photo with GPS EXIF has none after upload (inspect the stored file)
- [ ] The alt text field is required (unless decorative is allowed and ticked)
- [ ] Progress and **Cancel** work; cancelling leaves no media row
- [ ] A `.gif`/`.pdf` shows "That file isn't a photo."
- [ ] An undecodable HEIC shows the iPhone settings message
- [ ] A 640×480 photo shows the "small photo" warning
- [ ] Replace and Remove appear in the Review screen as changes and can be undone
- [ ] Focus point dialog shows live crops and persists
- [ ] At the storage limit, upload is blocked with the catalogued message
- [ ] The live site shows the old image until the draft is published
