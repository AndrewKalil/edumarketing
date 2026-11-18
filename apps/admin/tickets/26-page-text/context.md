# Ticket 26 — Page text

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The fixed pages have editable text blocks (headings, paragraphs, a photo, buttons, small lists). The editor sees them in website order, edits them with the fields each block allows, and previews the section.

## What you will have at the end
Left: list of pages; right: blocks of the selected page **in the order they appear on the website**, each a card named by its location ("Home: Principal's welcome") with the fields its definition allows; "See on website" per block (preview scrolled to it); warnings for empty required blocks; the Home mosaic editor (5 image slots).

## What this builds on
Tickets 08–10, 13, 14, 23; backend 15 (definitions).

## Key concepts
**Rendered from definitions.** The form for each block is generated from `page_section_definitions` (which fields exist, labels, max items, item field labels, required fields). Adding a block later is a data change, not a UI change. Blocks cannot be added or removed.

**Autosave per field** (the old "each block has its own Save" is replaced by autosave). Items (quick links, mosaic photos, groups, methods, quote) use the repeater with `page_section_items`.

**Empty required block** shows "Empty. This section is hidden on the website." (or "…shows a note", for promised sections per §6.1; the message depends on whether the block is promised).

**Home mosaic:** five slots in the mosaic layout, each with image (+ description), bold lead-in, caption; the layout note explains the fallbacks.

## Affected files
`src/pages/PageTextPage/*`, subcomponents `PageList`, `SectionCard`, `SectionFields`, `SectionItems`, `MosaicEditor`; services `pageSections`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.17, §6.1, §5.4
- `sunland-website-project/docs/03_DESIGN_SPEC.md` §4.11 (section to data mapping)
- Backend `15-page-sections`
