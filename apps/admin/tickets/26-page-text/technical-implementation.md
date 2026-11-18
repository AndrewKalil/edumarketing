# Ticket 26 — Technical implementation

`useSectionDefinitions()` loads `page_section_definitions` ordered by `sort_order` (reference data, cached long). `SectionCard` takes `{ definition, section, items }`:
- renders only the fields enabled by the definition (`has_heading`, `has_subheading`, `has_body`, `has_note`, `has_caption`, `has_image`, `cta_count`)
- CTA pairs validate together (label + URL both or neither) with a soft inline hint
- items repeater when `max_items > 0`, with labels from `item_title_label` / `item_subtitle_label`, optional URL/image per definition, add disabled at `max_items` with the reason
- a section row may not exist yet: first edit records a `create` for `page_sections` (`page_key`, `section_key`) then the field update

`getSectionCompleteness(definition, section)` (pure) returns missing required fields to show the "Empty…" warning. "See on website" uses the preview targets table (anchor per block).

## Tests
Definition-driven fields for several blocks (hero, intro with two CTAs, mosaic with 5 image items, about.head with the quote item); first-edit creates the section row; item limits; CTA pair hint; completeness warnings (promised vs optional wording); preview deep link; autosave per field; axe; 390px.
